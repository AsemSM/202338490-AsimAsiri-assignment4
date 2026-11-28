// English and Arabic. Picks the starting language, swaps the text written
// in the HTML, flips the page to right-to-left for Arabic, and runs the
// language button in the header.
//
// The HTML is the English source. Each element with text to translate has
// a data-i18n key, and attributes are listed in data-i18n-attr as
// "attribute:key" pairs. The English is read from the page once, before
// the first switch, so it is written in one place only. The Arabic for
// each key is in STRINGS_AR (js/strings.js).
//
// Text built by a script (project cards, error messages, the timer) is not
// handled here: each feature redraws its own text through
// UI.onLanguageChange.
//
// Starting language: a saved choice wins; otherwise Arabic if the browser's
// first language is Arabic; otherwise English. The inline script in the
// <head> makes the same choice and hides the page for that moment, so an
// Arabic visitor never sees the English page flash first.

(function () {
  const KEY = "lang";
  const root = document.documentElement;

  /** @returns {"en"|"ar"} the language to start in */
  function startingLanguage() {
    const saved = UI.load(KEY, null);
    if (saved === "en" || saved === "ar") return saved;
    const first = (navigator.languages && navigator.languages[0]) || navigator.language || "";
    return first.toLowerCase().indexOf("ar") === 0 ? "ar" : "en";
  }

  // English read from the page, keyed by element, so switching back to
  // English restores exactly what the HTML says.
  const englishText = new Map();
  const englishAttrs = new Map();

  /** Parses data-i18n-attr="placeholder:search.placeholder,aria-label:x". */
  function attrPairs(element) {
    return element.getAttribute("data-i18n-attr").split(",").map(function (pair) {
      const parts = pair.split(":");
      return { attr: parts[0].trim(), key: parts[1].trim() };
    });
  }

  /** Stores the English text of every translatable element, once. */
  function captureEnglish() {
    document.querySelectorAll("[data-i18n]").forEach(function (element) {
      englishText.set(element, element.textContent);
    });
    document.querySelectorAll("[data-i18n-attr]").forEach(function (element) {
      const values = {};
      attrPairs(element).forEach(function (pair) {
        values[pair.attr] = element.getAttribute(pair.attr) || "";
      });
      englishAttrs.set(element, values);
    });
    englishText.set("title", document.title);
  }

  /** Puts the HTML text into the current language. */
  function applyStatic() {
    englishText.forEach(function (english, element) {
      if (element === "title") return;
      element.textContent = UI.t(element.getAttribute("data-i18n"), english);
    });
    englishAttrs.forEach(function (values, element) {
      attrPairs(element).forEach(function (pair) {
        element.setAttribute(pair.attr, UI.t(pair.key, values[pair.attr]));
      });
    });
    document.title = UI.t("meta.title", englishText.get("title"));
  }

  /** Sets lang and dir on <html>. dir="rtl" mirrors the whole layout. */
  function applyDirection(lang) {
    root.setAttribute("lang", lang);
    root.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
  }

  /**
   * The button shows the language a press switches to, written in that
   * language: "ع" while English is on, "EN" while Arabic is on. Its label
   * says the same in the current language.
   */
  function updateButton(button, lang) {
    const target = lang === "ar" ? "en" : "ar";
    button.textContent = target === "ar" ? "ع" : "EN";
    button.lang = target;
    const label = UI.t("lang.switch", "View this page in Arabic");
    button.setAttribute("aria-label", label);
    button.title = label;
  }

  UI.init("language", function () {
    const button = document.getElementById("lang-toggle");

    // Without the Arabic text there is nothing to switch to: stay in
    // English and leave the button hidden.
    if (!UI.hasArabic()) {
      console.error("[language] STRINGS_AR is missing. Check that js/strings.js loads before js/i18n.js.");
      root.classList.remove("lang-pending");
      return;
    }

    captureEnglish();
    UI.onLanguageChange(function (lang) {
      applyDirection(lang);
      applyStatic();
      if (button) updateButton(button, lang);
    });

    // The HTML is already English, so an English start changes nothing.
    // Skipping the switch then avoids rewriting every text element and
    // restyling the page during start-up (Lighthouse measured it as a
    // long task on a slow phone).
    if (startingLanguage() === "ar") UI.setLanguage("ar");
    root.classList.remove("lang-pending");

    if (!button) return;
    updateButton(button, UI.lang());
    button.hidden = false;

    button.addEventListener("click", function () {
      const next = UI.lang() === "ar" ? "en" : "ar";
      UI.setLanguage(next);
      if (UI.save(KEY, next)) {
        UI.toast(UI.t("lang.on", "The page is now in English."), "success");
      } else {
        UI.toast(UI.t("lang.notSaved",
          "The page is now in English, but your browser is blocking storage, so this choice will reset when you reload the page."), "error");
      }
    });
  });

})();
