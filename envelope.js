(() => {
  "use strict";

  const envelope = document.getElementById("envelopeIntro");
  if (!envelope) return;

  const storageKey = "sihle-invitation-envelope-opened";
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // Timings (ms) for a slow, deliberate physical envelope sequence:
  // 1. Flap rotates open (800ms)
  // 2. Letter card with Sihle's portrait rises out of pocket (1600ms transition)
  // 3. Pause so visitor can view the portrait image and invitation (1800ms hold)
  // 4. Smooth container fade out to main site (900ms)
  const FLAP_DELAY = 800;
  const CARD_RISING_DURATION = 1600;
  const CARD_HOLD_DELAY = 1800;
  const FADE_DELAY = 900;

  let isOpening = false;

  const playEnvelopeAudio = () => {
    // 1. Try global Audio helper
    if (window.SihleInvitationAudio?.playMusic) {
      window.SihleInvitationAudio.playMusic();
    }
    // 2. Directly trigger audio element as user gesture backup
    const music = document.getElementById("invitationMusic");
    if (music) {
      if (!music.src || music.getAttribute("src") === "") {
        music.src = "./public/assets/audio.mp3";
      }
      music.play().catch(() => {
        /* Autoplay fallback handling */
      });
    }
  };

  const readOpened = () => {
    try {
      return sessionStorage.getItem(storageKey) === "true";
    } catch {
      return false;
    }
  };

  const rememberOpened = () => {
    try {
      sessionStorage.setItem(storageKey, "true");
    } catch {
      /* Session storage fallback */
    }
  };

  const finishOpen = () => {
    document.body.classList.remove("invitation-locked");
    envelope.hidden = true;
    envelope.style.display = "none";
    envelope.classList.remove("is-opening", "is-card-rising", "is-open");
    window.scrollTo(0, 0);

    const main = document.getElementById("main-content");
    const hero = document.getElementById("top");
    const target = hero || main;
    if (target) {
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    }

    window.dispatchEvent(new CustomEvent("sihle:envelopeopened"));
  };

  if (readOpened()) {
    envelope.hidden = true;
    envelope.style.display = "none";
    document.body.classList.remove("invitation-locked");
    return;
  }

  document.body.classList.add("invitation-locked");

  const openInvitation = () => {
    if (isOpening || envelope.hidden) return;

    isOpening = true;
    envelope.setAttribute("aria-disabled", "true");
    rememberOpened();

    // Play invitation music immediately upon user gesture click/tap
    playEnvelopeAudio();

    if (reducedMotion) {
      finishOpen();
      return;
    }

    // Step 1: Flap rotates open (0ms)
    envelope.classList.add("is-opening");

    // Step 2: Letter card and Sihle's portrait slide out of envelope pocket (800ms)
    window.setTimeout(() => {
      envelope.classList.add("is-card-rising");

      // Step 3: Hold elevated card so visitor can admire the portrait (~3400ms)
      window.setTimeout(() => {
        envelope.classList.add("is-open");
        // Step 4: Fade container away and reveal main site (~4300ms)
        window.setTimeout(finishOpen, FADE_DELAY);
      }, CARD_RISING_DURATION + CARD_HOLD_DELAY);
    }, FLAP_DELAY);
  };

  envelope.addEventListener("click", openInvitation);
  envelope.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " " || event.key === "Spacebar") {
      event.preventDefault();
      openInvitation();
    }
  });

  // Stop propagation on language buttons if clicked while envelope is active
  document.querySelectorAll(".language-option").forEach((button) => {
    button.addEventListener("click", (event) => event.stopPropagation());
  });

  envelope.focus({ preventScroll: true });
})();
