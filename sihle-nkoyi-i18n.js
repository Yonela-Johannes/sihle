(() => {
  "use strict";

  const translations = {
    en: {
      envelopeKicker: "A personal invitation",
      envelopePrompt: "Tap to open · Enter to open",
      envelopeAria: "Open Sihle Nkoyi’s Umgidi invitation",
      heroKicker: "An invitation to celebrate",
      celebrantName: "Sihle Nkoyi",
      heroSub: "Umgidi Celebration",
      explore: 'Explore Invitation <b aria-hidden="true">↓</b>',
      welcomeKicker: "Molweni · Siyanimema",
      welcomeTitle: "Rooted in family.<br /><em>Honoured in heritage.</em>",
      welcomeCopy: "With grateful hearts, we invite you to join us as we celebrate Sihle Nkoyi’s umgidi. It is a day to honour family, culture, belonging and the journey that brings us together.",
      welcomeCopyTwo: "Your presence will make this occasion even more meaningful. We look forward to sharing this special day with you.",
      familySignature: "With love, the family",
      countKicker: "The countdown",
      countTitle: "Until we gather together",
      days: "Days",
      hours: "Hours",
      minutes: "Minutes",
      seconds: "Seconds",
      countdownNote: "25 December 2026 · 11:00 SAST countdown target (event time to be confirmed)",
      countdownToday: "The celebration day is here. Siyavuyisana!",
      detailsKicker: "Make a note",
      detailsTitle: "The day, <em>the details.</em>",
      dateLabel: "Date",
      dateTitle: "Friday, 25 December 2026",
      dateCopy: "We look forward to celebrating Sihle Nkoyi’s Umgidi with you.",
      venueKicker: "Gather with us · Venue",
      venueTitle: "Bardale Village",
      mapLink: 'Open in Google Maps <span aria-hidden="true">↗</span>',
      infoKicker: "Guest Information",
      infoTitle: "A few things <em>to know.</em>",
      arrivalTitle: "Arrival & Time",
      arrivalCopy: "Please plan to arrive by 10:30 SAST before the main ceremony begins.",
      attireCardTitle: "Attire Recommendation",
      attireCardCopy: "Traditional Xhosa attire, umbhaco, beadwork, or smart formal wear is warmly welcomed.",
      photoTitle: "Photographs & Media",
      photoCopy: "Feel free to capture memories. Please be mindful during traditional family blessings.",
      giftsTitle: "Gifts & Well Wishes",
      giftsCopy: "Your presence is our greatest gift. Well wishes and traditional gifts for Sihle are warmly appreciated.",
      programmeKicker: "A day to remember",
      programmeTitle: "A celebration <em>of togetherness.</em>",
      programmeArrival: "10:00 · Arrival",
      programmeArrivalCopy: "Welcome, gathering of guests and family.",
      programmeUmgidi: "11:00 · Umgidi Ceremony",
      programmeUmgidiCopy: "Celebrating Sihle Nkoyi and welcoming him home.",
      programmeElders: "12:30 · Words of Wisdom",
      programmeEldersCopy: "Advice and blessings from elders and family.",
      programmeFeast: "14:00 · Celebratory Feast",
      programmeFeastCopy: "Sharing a festive traditional meal together.",
      programmeTogether: "15:30 · Song & Dance",
      programmeTogetherCopy: "Music, celebration, and sharing memories.",
      programmeNoteTitle: "Provisional programme — timings and details are to be confirmed by the family.",
      programmeNoteCopy: "This outline is a guide only; please check back for confirmed arrangements.",
      heritageKicker: "Isiduko · Mgcina",
      heritageTitle: "Our roots.<br /><em>Our story.</em>",
      heritageCopy: "We gather with pride in the traditions and connections that shape us. This celebration honours Sihle Nkoyi, the Mgcina name and the bonds that bring us together.",
      attireTitle: "Traditional attire is warmly welcomed.",
      attireCopy: "Wear what feels meaningful to you as we celebrate together.",
      closingKicker: "With love & gratitude",
      closingTitle: "Your presence<br />is our <em>greatest gift.</em>",
      closingCopy: "Thank you for being part of this special milestone. We look forward to welcoming you and celebrating as one.",
      rsvpKicker: "Kindly respond",
      rsvpIntro: "Please let the family know whether you’ll be joining us. Your response will help with the arrangements.",
      nameLabel: "Your full name",
      namePlaceholder: "Enter your name",
      attendanceLabel: "Will you be attending?",
      attendYes: "Joyfully accepting",
      attendNo: "Regretfully unable to attend",
      guestCountLabel: "How many people in your party?",
      guestOne: "1 guest",
      guestMany: "guests",
      messageLabel: "A message for the family · Optional",
      messagePlaceholder: "Share your well wishes...",
      prepareRsvp: "Prepare my RSVP ↗",
      rsvpNote: "Your RSVP will be prepared for you to send to the family on WhatsApp. It is not submitted automatically.",
      thanksKicker: "Enkosi",
      thanksTitle: "Thank you for responding.",
      thanksCopy: "Your RSVP message is ready. Send it to the family to confirm your response.",
      whatsappOpen: "Open WhatsApp ↗",
      copyRsvp: "Copy RSVP",
      footerLine: "Umgidi Celebration · Mgcina",
      footerBottom: "25 December 2026 · With pride, with love, together",
      languageLabel: "Choose language",
      mapTitle: "Map to 24 Sunflax Street, Bardale Village, Western Cape",
      nameRequired: "Please enter your full name.",
      accept: "Attending",
      decline: "Unable to attend",
      response: "Response",
      guests: "Guests",
      message: "Message",
      copied: "RSVP copied. You can now paste it into WhatsApp.",
      copyUnavailable: "Copy is unavailable in this browser. Use the Open WhatsApp button instead.",
      audioPlay: "Play invitation music",
      audioPause: "Pause invitation music",
      audioPlayText: "♫  Play music",
      audioPauseText: "♫  Pause music",
      audioError: "Music could not be played. Check that public/assets/audio.mp3 is available.",
      imagePortrait: "Portrait of Sihle Nkoyi",
      imageSecond: "Sihle Nkoyi, in a second portrait view",
    },
    xh: {
      envelopeKicker: "Isimemo esikhethekileyo",
      envelopePrompt: "Cofa ukuze uvule · Cofa u-Enter ukuze uvule",
      envelopeAria: "Vula isimemo sikaSihle Nkoyi somgidi",
      heroKicker: "Isimemo sokubhiyozela",
      celebrantName: "Sihle Nkoyi",
      heroSub: "Umgidi",
      explore: 'Jonga isimemo <b aria-hidden="true">↓</b>',
      welcomeKicker: "Molweni · Siyanimema",
      welcomeTitle: "Similiselwe kusapho.<br /><em>Sibhiyozela ilifa lethu.</em>",
      welcomeCopy: "Silusapho lamaGcina, ooTyhopho, ooNokwindla, siyanimema kumgidi womzukhulwana wethu uSihle Nkoyi. Lusuku lokuhlonipha usapho, inkcubeko, ubunye nohambo olusihlanganisayo.",
      welcomeCopyTwo: "Ubukho benu buya kwenza olu suku lubaluleke ngakumbi. Sijonge phambili ekwabelaneni nani ngolu suku lukhethekileyo.",
      familySignature: "Ngothando, usapho",
      countKicker: "Ukubala ukuya kusuku lomgidi",
      countTitle: "De sihlangane kunye",
      days: "Iintsuku",
      hours: "Iiyure",
      minutes: "Imizuzu",
      seconds: "Imizuzwana",
      countdownNote: "25 Disemba 2026 · 11:00 SAST (ixesha lomcimbi liza kuqinisekiswa)",
      countdownToday: "Lufikile usuku lomgidi. Siyavuyisana!",
      detailsKicker: "Gcina umhla",
      detailsTitle: "Usuku, <em>neenkcukacha.</em>",
      dateLabel: "Umhla",
      dateTitle: "NgoLwesihlanu, 25 Disemba 2026",
      dateCopy: "Sijonge phambili ekubhiyozeleni umgidi kaSihle Nkoyi nani.",
      venueKicker: "Hlanganani nathi · Indawo",
      venueTitle: "Bardale Village",
      mapLink: 'Vula kwiGoogle Maps <span aria-hidden="true">↗</span>',
      infoKicker: "Iinkcukacha ezigcinwayo",
      infoTitle: "Izinto zokuzazi <em>ngomcimbi.</em>",
      arrivalTitle: "Ukufika nexesha",
      arrivalCopy: "Nceda ulungiselele ukufika ngee-10:30 SAST ngaphambi kokuba umcimbi omkhulu uqalise.",
      attireCardTitle: "Isinxibo nempahla",
      attireCardCopy: "Isinxibo sesintu sikaXhosa, umbhaco, iintsimbi, okanye impahla entle entle yamkelekile kakhulu.",
      photoTitle: "Imifanekiso nemveliso",
      photoCopy: "Zive ukhululekile ukuthatha imifanekiso yeenkumbulo. Nceda ubonise intlonipho ngexesha lemithetho yesintu.",
      giftsTitle: "Izipho nezisikelelo",
      giftsCopy: "Ubukho benu sesona sipho sikhulu. Inqweno ezintle nezipho zesintu zokwamkela uSihle zamkelekile kakhulu.",
      programmeKicker: "Usuku olungasoze lulibaleke",
      programmeTitle: "Umbhiyozo <em>wokuba kunye.</em>",
      programmeArrival: "10:00 · Ukufika",
      programmeArrivalCopy: "Ukwamkelwa nokuhlanganisana kweendwendwe nosapho.",
      programmeUmgidi: "11:00 · Umcimbi wumgidi",
      programmeUmgidiCopy: "Ukubhiyozela uSihle Nkoyi nokumamkela ekhaya.",
      programmeElders: "12:30 · Ukuyalwa nezisikelelo",
      programmeEldersCopy: "Ukuyalwa nezisikelelo ezivela kubadala nosapho.",
      programmeFeast: "14:00 · Isidlo somgidi",
      programmeFeastCopy: "Kusabelwana ngesidlo sesintu nosapho nezihlobo.",
      programmeTogether: "15:30 · Iingoma nomdaniso",
      programmeTogetherCopy: "Umculo, umdaniso nokwabelana ngenkumbulo ezintle.",
      programmeNoteTitle: "Inkqubo yethutyana — amaxesha neenkcukacha ziya kuqinisekiswa lusapho.",
      programmeNoteCopy: "Esi sisikhokelo nje; nceda ujonge kwakhona ukuze ufumane iinkcukacha eziqinisekisiweyo.",
      heritageKicker: "Isiduko · Mgcina",
      heritageTitle: "Iingcambu zethu.<br /><em>Ibali lethu.</em>",
      heritageCopy: "Sihlanganisana sinebhongo ngezithethe namaqhina asibumbayo. Lo mbhiyozo uhlonipha uSihle Nkoyi, igama lakwaMgcina namaqhina asidibanisayo.",
      attireTitle: "Impahla yesintu yamkelekile kakhulu.",
      attireCopy: "Yambathani ngendlela enentsingiselo kuni njengoko sibhiyozela kunye.",
      closingKicker: "Ngothando nombulelo",
      closingTitle: "Ubukho benu<br /><em>sesona sipho sikhulu.</em>",
      closingCopy: "Enkosi ngokuba yinxalenye yesi siganeko sikhethekileyo. Sijonge phambili ukunamkela nokubhiyozela kunye.",
      rsvpKicker: "Nceda niphendule",
      rsvpIntro: "Nceda nazise usapho ukuba niza kuza na. Impendulo yenu iza kusinceda kumalungiselelo.",
      nameLabel: "Amagama akho apheleleyo",
      namePlaceholder: "Faka amagama akho",
      attendanceLabel: "Ngaba uza kubakho?",
      attendYes: "Ndiyavuma ukuza",
      attendNo: "Uxolo, andizukwazi ukuza",
      guestCountLabel: "Bangaphi abantu abaza kuza nawe?",
      guestOne: "Undwendwe olu-1",
      guestMany: "iindwendwe",
      messageLabel: "Umyalezo wosapho · Awunyanzelekanga",
      messagePlaceholder: "Bhala amazwi akho amahle...",
      prepareRsvp: "Lungisa impendulo yam ↗",
      rsvpNote: "Impendulo yakho iza kulungiswa ukuze uyithumele kusapho kuWhatsApp. Ayithunyelwa ngokuzenzekelayo.",
      thanksKicker: "Enkosi",
      thanksTitle: "Enkosi ngempendulo yakho.",
      thanksCopy: "Umyalezo wempendulo yakho ulungile. Uwuthumele kusapho ukuze luqinisekise impendulo yakho.",
      whatsappOpen: "Vula iWhatsApp ↗",
      copyRsvp: "Khuphela impendulo",
      footerLine: "Umgidi · Mgcina",
      footerBottom: "25 Disemba 2026 · Ngebhongo, ngothando, sikunye",
      languageLabel: "Khetha ulwimi",
      mapTitle: "Imephu eya ku-24 Sunflax Street, Bardale Village, eNtshona Koloni",
      nameRequired: "Nceda ufake amagama akho apheleleyo.",
      accept: "Ndiyavuma ukuza",
      decline: "Andizukwazi ukuza",
      response: "Impendulo",
      guests: "Iindwendwe",
      message: "Umyalezo",
      copied: "Impendulo ikotshiwe. Ungayincamathisela kuWhatsApp.",
      copyUnavailable: "Akukwazeki ukukopa apha. Sebenzisa iqhosha lokuvula iWhatsApp.",
      audioPlay: "Dlala umculo wesimemo",
      audioPause: "Misa umculo wesimemo",
      audioPlayText: "♫  Dlala umculo",
      audioPauseText: "♫  Misa umculo",
      audioError: "Umculo awukwazanga ukudlalwa. Jonga ukuba i-public/assets/audio.mp3 ikhona.",
      imagePortrait: "Umfanekiso kaSihle Nkoyi",
      imageSecond: "Omnye umfanekiso kaSihle Nkoyi",
    },
  };

  const getSavedLanguage = () => {
    try {
      return sessionStorage.getItem("sihle-invitation-language");
    } catch {
      return null;
    }
  };

  let currentLanguage = getSavedLanguage() === "xh" ? "xh" : "en";

  function setLanguage(language) {
    currentLanguage = translations[language] ? language : "en";
    const strings = translations[currentLanguage];
    document.documentElement.lang = currentLanguage;

    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const value = strings[element.dataset.i18n];
      if (value !== undefined) element.innerHTML = value;
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
      const value = strings[element.dataset.i18nPlaceholder];
      if (value !== undefined) element.setAttribute("placeholder", value);
    });

    document.querySelectorAll("option[data-i18n]").forEach((option) => {
      const value = strings[option.dataset.i18n];
      if (value === undefined) return;
      if (option.value === "1") {
        option.textContent = value;
      } else if (currentLanguage === "xh") {
        option.textContent = `${option.value === "6+" ? "6+" : option.value} ${value}`;
      } else {
        option.textContent = `${option.value === "6+" ? "6 or more" : option.value} ${value}`;
      }
    });

    document.querySelectorAll(".language-option").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.language === currentLanguage));
    });

    document.querySelector(".language-switch")?.setAttribute("aria-label", strings.languageLabel);
    document.getElementById("envelopeIntro")?.setAttribute("aria-label", strings.envelopeAria);

    const map = document.querySelector(".map-frame");
    if (map) map.title = strings.mapTitle;

    const mainPortrait = document.querySelector(".portrait-slot img");
    if (mainPortrait) mainPortrait.alt = strings.imagePortrait;

    const heritagePortrait = document.querySelector(".secondary-photo img");
    if (heritagePortrait) heritagePortrait.alt = strings.imageSecond;

    const note = document.getElementById("countNote");
    const eventHasPassed = Date.now() >= new Date("2026-12-25T11:00:00+02:00").getTime();
    if (note && (eventHasPassed || note.dataset.countdownInitialized !== "true")) {
      note.textContent = eventHasPassed ? strings.countdownToday : strings.countdownNote;
      note.dataset.countdownInitialized = "true";
    }

    const button = document.getElementById("musicButton");
    if (button) {
      const playing = button.getAttribute("aria-pressed") === "true";
      button.setAttribute("aria-label", playing ? strings.audioPause : strings.audioPlay);
      button.textContent = playing ? strings.audioPauseText : strings.audioPlayText;
    }

    try {
      sessionStorage.setItem("sihle-invitation-language", currentLanguage);
    } catch {
      /* optional session persistence */
    }

    window.dispatchEvent(new CustomEvent("sihle:languagechange", { detail: { language: currentLanguage } }));
  }

  document.querySelectorAll("[data-language]").forEach((button) => {
    button.addEventListener("click", () => setLanguage(button.dataset.language));
  });

  window.SihleInvitationI18n = {
    setLanguage,
    get language() {
      return currentLanguage;
    },
    translations,
  };

  // Initialize language on DOM ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => setLanguage(currentLanguage));
  } else {
    setLanguage(currentLanguage);
  }
})();
