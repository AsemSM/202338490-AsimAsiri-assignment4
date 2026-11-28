// Today's date in the Hijri calendar, converted live by the Aladhan API
// (https://aladhan.com/islamic-calendar-api). No key or account needed, and
// the API allows cross-origin requests, so it works from file:// too.
//
// The panel has three states, loading, result and error, and setState() is
// the only code that shows or hides them, so exactly one is visible.
//
// The request itself, its time limit and its failure kinds come from
// UI.fetchJSON in js/ui.js. Every failure is turned into a plain message.
// The browser's own strings, such as "Failed to fetch", are never shown.

const HIJRI_API = "https://api.aladhan.com/v1/gToH/";
const HIJRI_TIMEOUT = 8000;   // ms before the request is abandoned

// English messages for each kind of failure. Keys are UI.RequestError
// kinds; the Arabic is under "hijri.<kind>" in js/strings.js.
const HIJRI_MESSAGES = {
  offline: "Your device is offline. Connect to the internet, then try again.",
  timeout: "The date service didn't respond within 8 seconds and may be busy. Try again in a moment.",
  network: "The date service couldn't be reached. Check your internet connection. If it works, your network may be blocking the service.",
  http: "The date service had a server problem. Try again in a moment.",
  data: "The date service sent a reply this page couldn't read, so no date is shown."
};

/**
 * Today's date on the visitor's device as DD-MM-YYYY, the format the API
 * wants. Built from local parts on purpose: toISOString() is UTC and would
 * give the wrong day for part of the day in Saudi Arabia (UTC+3).
 * @param {Date} date
 * @returns {string}
 */
function toApiDate(date) {
  const dd = String(date.getDate()).padStart(2, "0");
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  return dd + "-" + mm + "-" + date.getFullYear();
}

/**
 * Checks the reply has every field the panel shows. Throws a "data" error
 * otherwise, so a changed or broken API never prints "undefined".
 * @returns {object} the hijri part of the reply
 */
function readHijri(body) {
  const hijri = body && body.code === 200 && body.data && body.data.hijri;
  const ok = hijri &&
    hijri.day && hijri.year &&
    hijri.month && hijri.month.en && hijri.month.ar &&
    hijri.weekday && hijri.weekday.en && hijri.weekday.ar;
  if (!ok) throw new UI.RequestError("data", "Reply is missing expected fields");
  return hijri;
}

/** Writes a number with Arabic-Indic digits, for the Arabic line. */
function arabicDigits(value) {
  return new Intl.NumberFormat("ar-SA-u-nu-arab", { useGrouping: false }).format(Number(value));
}

/**
 * The Hijri date as one line in English or Arabic. English names and
 * spellings are the API's own transliterations. A no-break space keeps
 * the era marker on the year's line.
 * @param {object} hijri
 * @param {"en"|"ar"} lang
 * @returns {string}
 */
function hijriLine(hijri, lang) {
  if (lang === "ar") {
    return hijri.weekday.ar + "، " + arabicDigits(hijri.day) + " " +
      hijri.month.ar + " " + arabicDigits(hijri.year) + " هـ";
  }
  return hijri.weekday.en + ", " + hijri.day + " " + hijri.month.en + " " + hijri.year + " AH";
}

/**
 * Requests the conversion. Resolves with the hijri object or rejects with
 * a UI.RequestError.
 * @param {Date} date
 * @returns {Promise<object>}
 */
async function fetchHijri(date) {
  const body = await UI.fetchJSON(HIJRI_API + toApiDate(date), HIJRI_TIMEOUT);
  return readHijri(body);
}

UI.init("hijri", function () {
  const panel = document.getElementById("hijri-panel");
  if (!panel) return;

  // The script is running, so the "needs JavaScript" text no longer applies.
  const fallback = document.getElementById("hijri-fallback");
  if (fallback) fallback.hidden = true;

  const states = {
    loading: document.getElementById("hijri-loading"),
    result: document.getElementById("hijri-result"),
    error: document.getElementById("hijri-error")
  };
  const main = document.getElementById("hijri-main");
  const alt = document.getElementById("hijri-alt");
  const greg = document.getElementById("hijri-greg");
  const errorMessage = document.getElementById("hijri-error-message");
  const refresh = document.getElementById("hijri-refresh");
  const retry = document.getElementById("hijri-retry");

  // The last result or error, so the panel can be redrawn in the other
  // language without asking the API again.
  let last = null;

  /** Shows one state and hides the other two. */
  function setState(name) {
    Object.keys(states).forEach(function (key) {
      states[key].hidden = key !== name;
    });
    panel.setAttribute("aria-busy", String(name === "loading"));
  }

  /**
   * The page's language goes on the large line and the other language on
   * the smaller one, each marked with its own lang and dir so the browser
   * orders and pronounces it correctly.
   */
  function showResult(hijri, today) {
    last = { hijri: hijri, today: today };
    const lang = UI.lang();
    const other = lang === "ar" ? "en" : "ar";

    main.textContent = hijriLine(hijri, lang);
    main.lang = lang;
    main.dir = lang === "ar" ? "rtl" : "ltr";
    alt.textContent = hijriLine(hijri, other);
    alt.lang = other;
    alt.dir = other === "ar" ? "rtl" : "ltr";

    greg.textContent = today.toLocaleDateString(UI.locale(), {
      weekday: "long", day: "numeric", month: "long", year: "numeric"
    });
    setState("result");
  }

  function showError(err) {
    last = { error: err };
    errorMessage.textContent = UI.t("hijri." + err.kind, HIJRI_MESSAGES[err.kind] || HIJRI_MESSAGES.network);
    setState("error");
  }

  /**
   * Loads the date. `moveFocus` is set when a button started the load: the
   * button disappears with its state, so focus goes to the new state's
   * button instead of being lost.
   */
  function load(moveFocus) {
    setState("loading");
    const today = new Date();
    fetchHijri(today)
      .then(function (hijri) {
        showResult(hijri, today);
        if (moveFocus) refresh.focus();
      })
      .catch(function (err) {
        // fetchHijri only rejects with RequestError, so anything else came
        // from formatting the reply in showResult.
        const failure = err instanceof UI.RequestError ? err : new UI.RequestError("data", String(err));
        console.warn("[hijri] " + failure.detail);
        showError(failure);
        if (moveFocus) retry.focus();
      });
  }

  refresh.addEventListener("click", function () { load(true); });
  retry.addEventListener("click", function () { load(true); });

  // Redraws what is showing; a load still in progress uses the new
  // language when it finishes.
  UI.onLanguageChange(function () {
    if (!last || !states.loading.hidden) return;
    if (last.error) showError(last.error);
    else showResult(last.hijri, last.today);
  });

  load(false);
});
