(() => {
  "use strict";

  const EVENT_DATE = new Date("2026-12-26T12:00:00+02:00");
  const WHATSAPP_NUMBER = "27750155337";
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

    const update = () => {
      const remaining = EVENT_DATE.getTime() - Date.now();
      if (remaining <= 0) {
        Object.values(units).forEach((element) => { element.textContent = "00"; });
        countNote.textContent = "The celebration day is here. Siyavuyisana!";
        return;
      }
      const seconds = Math.floor(remaining / 1000);
      units.days.textContent = String(Math.floor(seconds / 86400)).padStart(2, "0");
      units.hours.textContent = String(Math.floor((seconds % 86400) / 3600)).padStart(2, "0");
      units.minutes.textContent = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
      units.seconds.textContent = String(seconds % 60).padStart(2, "0");
    };

    update();
    window.setInterval(update, 1000);
  }

  function initMusic() {
    const music = byId("invitationMusic");
    const button = byId("musicButton");
    const status = byId("audioStatus");
    if (!music || !button || !status) return;
    music.src = AUDIO_PATH;

    const setState = (playing) => {
      button.textContent = playing ? "♫  Pause music" : "♫  Play music";
      button.setAttribute("aria-label", playing ? "Pause invitation music" : "Play invitation music");
      button.setAttribute("aria-pressed", String(playing));
    };

    button.addEventListener("click", async () => {
      if (!music.paused) {
        music.pause();
        setState(false);
        return;
      }
      try {
        await music.play();
        status.hidden = true;
      } catch {
        status.textContent = "Music could not be played. Check that public/assets/audio.mp3 is available.";
        status.hidden = false;
      }
    });
    music.addEventListener("play", () => setState(true));
    music.addEventListener("pause", () => setState(false));
    music.addEventListener("error", () => {
      status.textContent = "Music could not be loaded. Check that public/assets/audio.mp3 is available.";
      status.hidden = false;
      setState(false);
    });
  }

  function initImagePlaceholders() {
    document.querySelectorAll(".portrait-slot img, .secondary-photo img").forEach((image) => {
      const showPlaceholder = () => image.parentElement?.classList.add("image-missing");
      image.addEventListener("error", showPlaceholder, { once: true });
      if (image.complete && image.naturalWidth === 0) showPlaceholder();
    });
  }

  function initSectionReveals() {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12 });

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
      if (guestCountField) guestCountField.hidden = selected?.value !== "Joyfully accepting";
    };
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
        nameField?.setCustomValidity("Please enter your full name.");
        nameField?.reportValidity();
        return;
      }
      nameField?.setCustomValidity("");
      const attending = data.get("attendance") === "Joyfully accepting";
      const note = String(data.get("message") || "").trim();
      rsvpMessage = [
        "RSVP — Sihle Nkoyi Umgidi Celebration",
        "Clan: Mgcina",
        "Date: 26 December 2026",
        `Name: ${name}`,
        `Response: ${attending ? "Attending" : "Unable to attend"}`,
        ...(attending ? [`Guests: ${data.get("guests")}`] : []),
        ...(note ? [`Message: ${note}`] : []),
      ].join("\n");

      const title = byId("successTitle");
      if (title) {
        title.textContent = attending
          ? `We look forward to seeing you, ${name}.`
          : `Thank you, ${name}. You’ll be missed.`;
      }
      const whatsapp = byId("whatsappLink");
      if (whatsapp) {
        whatsapp.href = WHATSAPP_NUMBER
          ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(rsvpMessage)}`
          : `https://api.whatsapp.com/send?text=${encodeURIComponent(rsvpMessage)}`;
      }
      form.hidden = true;
      success.style.display = "block";
      success.scrollIntoView({ behavior: "smooth", block: "center" });
    });

    byId("copyBtn")?.addEventListener("click", async () => {
      const status = byId("copyStatus");
      if (!status) return;
      try {
        if (!navigator.clipboard?.writeText) throw new Error("Clipboard API unavailable");
        await navigator.clipboard.writeText(rsvpMessage);
        status.textContent = "RSVP copied. You can now paste it into WhatsApp.";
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
        status.textContent = copied
          ? "RSVP copied. You can now paste it into WhatsApp."
          : "Copy is unavailable in this browser. Use the Open WhatsApp button instead.";
      }
    });
  }

  initCountdown();
  initMusic();
  initImagePlaceholders();
  initSectionReveals();
  initRsvp();
})();
