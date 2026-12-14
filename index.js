(() => {
  "use strict";

  const EVENT_DATE = new Date("2026-12-25T11:00:00+02:00");
  const WHATSAPP_NUMBER = "27795366870";
  const AUDIO_PATH = "./public/assets/audio.mp3";
  const byId = (id) => document.getElementById(id);

  function initCountdown() {
    const units = {
      days: document.querySelector('[data-unit="days"]'),
      hours: document.querySelector('[data-unit="hours"]'),
      minutes: document.querySelector('[data-unit="minutes"]'),
      seconds: document.querySelector('[data-unit="seconds"]'),
    };
    const countNote = byId("countNote");
    if (!countNote || Object.values(units).some((element) => !element)) return;

    let timer = null;

    const update = () => {
      const remaining = EVENT_DATE.getTime() - Date.now();
      if (remaining <= 0) {
        Object.values(units).forEach((element) => {
          element.textContent = "00";
        });
        countNote.textContent =
          window.SihleInvitationI18n?.translations[
            window.SihleInvitationI18n.language
          ]?.countdownToday || "The celebration day is here. Siyavuyisana!";
        if (timer) window.clearInterval(timer);
        return;
      }
      const seconds = Math.floor(remaining / 1000);
      units.days.textContent = String(Math.floor(seconds / 86400)).padStart(
        2,
        "0",
      );
      units.hours.textContent = String(
        Math.floor((seconds % 86400) / 3600),
      ).padStart(2, "0");
      units.minutes.textContent = String(
        Math.floor((seconds % 3600) / 60),
      ).padStart(2, "0");
      units.seconds.textContent = String(seconds % 60).padStart(2, "0");
    };

    update();
    timer = window.setInterval(update, 1000);
  }

  function initMusic() {
    const music = byId("invitationMusic");
    const button = byId("musicButton");
    const status = byId("audioStatus");
    if (!music || !button || !status) return;

    music.src = AUDIO_PATH;

    const languageStrings = () =>
      window.SihleInvitationI18n?.translations[
        window.SihleInvitationI18n.language
      ];

    const setState = (playing) => {
      const strings = languageStrings();
      button.textContent = strings
        ? playing
          ? strings.audioPauseText
          : strings.audioPlayText
        : playing
          ? "♫  Pause music"
          : "♫  Play music";
      button.setAttribute(
        "aria-label",
        strings
          ? playing
            ? strings.audioPause
            : strings.audioPlay
          : playing
            ? "Pause invitation music"
            : "Play invitation music",
      );
      button.setAttribute("aria-pressed", String(playing));
    };

    const playMusic = async () => {
      try {
        await music.play();
        status.hidden = true;
        setState(true);
      } catch {
        // Autoplay may be restricted by browser until explicit user interaction
        setState(false);
      }
    };

    const pauseMusic = () => {
      music.pause();
      setState(false);
    };

    const toggleMusic = () => {
      if (!music.paused) {
        pauseMusic();
      } else {
        playMusic();
      }
    };

    button.addEventListener("click", toggleMusic);

    music.addEventListener("play", () => setState(true));
    music.addEventListener("pause", () => setState(false));
    music.addEventListener("error", () => {
      status.textContent =
        languageStrings()?.audioError ||
        "Music could not be loaded. Check that assets/audio.mp3 is available.";
      status.hidden = false;
      setState(false);
    });

    // Pause music when tab is hidden, resume when returning
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && !music.paused) {
        music.dataset.resume = "true";
        pauseMusic();
      } else if (!document.hidden && music.dataset.resume === "true") {
        delete music.dataset.resume;
        playMusic();
      }
    });

    window.addEventListener("sihle:languagechange", () => {
      setState(!music.paused);
    });

    window.SihleInvitationAudio = {
      playMusic,
      pauseMusic,
      toggleMusic,
      get isPlaying() {
        return !music.paused;
      },
    };
  }

  function initImagePlaceholders() {
    document
      .querySelectorAll(".portrait-slot img, .secondary-photo img")
      .forEach((image) => {
        const showPlaceholder = () =>
          image.parentElement?.classList.add("image-missing");
        image.addEventListener("error", showPlaceholder, { once: true });
        if (image.complete && image.naturalWidth === 0) showPlaceholder();
      });
  }

  function initSectionReveals() {
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12 },
    );

    document.querySelectorAll("main section").forEach((section) => {
      section.classList.add("reveal");
      observer.observe(section);
    });
  }

  function initRsvp() {
    const form = byId("rsvpForm");
    const success = byId("success");
    if (!form || !success) return;

    const guestCountField = byId("guestCountField");
    let rsvpMessage = "";

    const syncAttendanceFields = () => {
      const selected = form.querySelector('input[name="attendance"]:checked');
      if (guestCountField) {
        guestCountField.hidden = selected?.value !== "Joyfully accepting";
      }
    };

    byId("guestName")?.addEventListener("input", (event) => {
      event.target.setCustomValidity("");
    });

    form.querySelectorAll('input[name="attendance"]').forEach((option) => {
      option.addEventListener("change", syncAttendanceFields);
    });
    syncAttendanceFields();

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const name = String(data.get("name") || "").trim();
      const nameField = byId("guestName");
      if (!name) {
        const strings =
          window.SihleInvitationI18n?.translations[
            window.SihleInvitationI18n.language
          ];
        nameField?.setCustomValidity(
          strings?.nameRequired || "Please enter your full name.",
        );
        nameField?.reportValidity();
        return;
      }
      nameField?.setCustomValidity("");
      const attending = data.get("attendance") === "Joyfully accepting";
      const note = String(data.get("message") || "").trim();
      const strings =
        window.SihleInvitationI18n?.translations[
          window.SihleInvitationI18n.language
        ];
      rsvpMessage = [
        "RSVP — Sihle Nkoyi Umgidi Celebration",
        "Clan: Mgcina",
        "Date: 25 December 2026",
        `Name: ${name}`,
        `${strings?.attendanceLabel || "Response"}: ${attending ? strings?.accept || "Attending" : strings?.decline || "Unable to attend"}`,
        ...(attending
          ? [`${strings?.guests || "Guests"}: ${data.get("guests")}`]
          : []),
        ...(note ? [`${strings?.message || "Message"}: ${note}`] : []),
      ].join("\n");

      const title = byId("successTitle");
      if (title) {
        title.textContent = attending
          ? window.SihleInvitationI18n?.language === "xh"
            ? `${name}, sijonge phambili ekuboneni.`
            : `We look forward to seeing you, ${name}.`
          : window.SihleInvitationI18n?.language === "xh"
            ? `Enkosi, ${name}. Siza kukukhumbula.`
            : `Thank you, ${name}. You’ll be missed.`;
      }

      const whatsapp = byId("whatsappLink");
      if (whatsapp) {
        whatsapp.href = WHATSAPP_NUMBER
          ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(rsvpMessage)}`
          : `https://api.whatsapp.com/send?text=${encodeURIComponent(rsvpMessage)}`;
      }

      const successCopy = byId("successText");
      if (successCopy) {
        successCopy.textContent =
          window.SihleInvitationI18n?.language === "xh"
            ? "Umyalezo wakho ulungile. Nceda uwuthumele kusapho kuWhatsApp ukuze luqinisekise impendulo yakho."
            : "Your RSVP message is ready. Send it to the family to confirm your response.";
      }

      form.hidden = true;
      success.style.display = "block";
      success.setAttribute("tabindex", "-1");
      success.scrollIntoView({ behavior: "smooth", block: "center" });
      success.focus({ preventScroll: true });
    });

    byId("copyBtn")?.addEventListener("click", async () => {
      const status = byId("copyStatus");
      if (!status) return;
      try {
        if (!navigator.clipboard?.writeText)
          throw new Error("Clipboard API unavailable");
        await navigator.clipboard.writeText(rsvpMessage);
        status.textContent =
          window.SihleInvitationI18n?.translations[
            window.SihleInvitationI18n.language
          ]?.copied || "RSVP copied. You can now paste it into WhatsApp.";
      } catch {
        const fallback = document.createElement("textarea");
        fallback.value = rsvpMessage;
        fallback.setAttribute("readonly", "");
        fallback.style.position = "fixed";
        fallback.style.opacity = "0";
        document.body.append(fallback);
        fallback.select();
        const copied = document.execCommand("copy");
        fallback.remove();
        const strings =
          window.SihleInvitationI18n?.translations[
            window.SihleInvitationI18n.language
          ];
        status.textContent = copied
          ? strings?.copied ||
            "RSVP copied. You can now paste it into WhatsApp."
          : strings?.copyUnavailable ||
            "Copy is unavailable in this browser. Use the Open WhatsApp button instead.";
      }
    });
  }

  // Initialize scripts on DOM ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      initCountdown();
      initMusic();
      initImagePlaceholders();
      initSectionReveals();
      initRsvp();
    });
  } else {
    initCountdown();
    initMusic();
    initImagePlaceholders();
    initSectionReveals();
    initRsvp();
  }
})();
