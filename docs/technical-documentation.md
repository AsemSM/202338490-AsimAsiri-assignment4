# Technical Documentation

SWE 363 Assignment 4, Asim Asiri. How the portfolio is built and why. For setup and a feature walkthrough, see the [README](../README.md).

**Live site:** https://asemsm.github.io/202338490-AsimAsiri-assignment4/

## 1. Overview

A single page: header, hero, Skills, Projects, GitHub, Today, Contact and footer, in English or Arabic. Plain HTML, CSS and JavaScript, about 4,100 lines across thirteen files. No frameworks, no libraries, no build step, nothing to install.

The main constraint since Assignment 2: the page must work when `index.html` is opened straight from disk (`file://`) as well as from a web server. Several decisions below come from that.

What each assignment added:

| Assignment | Added |
| --- | --- |
| 1 | The page, its design, the responsive layout, a time-based greeting |
| 2 | Project search, filters and sort; light and dark themes; saved visitor name; contact form checks; Hijri date from the Aladhan API |
| 3 | GitHub repositories from the GitHub API with a cache; one shared request function; visit timer; performance pass |
| 4 | **English and Arabic** with a right-to-left layout; deployment to GitHub Pages; testing in Chrome, Edge, Firefox and WebKit; Lighthouse on the live site; presentation |

## 2. Architecture

### Separate plain scripts, not modules

The JavaScript is split into eleven files with one job each, loaded in this order:

| File | Lines | Job |
| --- | --- | --- |
| `js/data.js` | 171 | `PROJECTS` (9 entries, each with its Arabic text) and `PROJECT_TOPICS` |
| `js/strings.js` | 166 | `STRINGS_AR`: every Arabic string on the page, by key |
| `js/ui.js` | 344 | Shared helpers on one `UI` object: start-up, storage, `debounce`, `fetchJSON`, language lookups, toasts, scroll reveal |
| `js/i18n.js` | 135 | Starting language, swapping the HTML text, `lang` and `dir`, the language button |
| `js/theme.js` | 99 | Theme toggle, saving the choice, following the device setting |
| `js/greeting.js` | 155 | Time-based greeting, visitor name form and saved-name line |
| `js/projects.js` | 326 | Project cards, search, filters, sorting, count, empty and error states |
| `js/contact.js` | 149 | Contact form validation and confirmation |
| `js/github.js` | 379 | GitHub repositories: loading rules, cache, rate limit, cards |
| `js/hijri.js` | 181 | Hijri date: reply check, two-language display, three-state panel |
| `js/timer.js` | 130 | Time on this page |

They are plain `<script defer>` tags at the end of `index.html`. `defer` keeps the order and runs them after the HTML is parsed.

**Why not ES modules:** browsers block module scripts on `file://`. **Why the data and the Arabic text are `.js` files:** fetching a local `.json` file is blocked on `file://` too.

**Cost of plain scripts:** every top-level name is shared across files. All shared helpers live on the single `UI` object, and each feature uses its own prefix for constants (`GITHUB_*`, `HIJRI_*`, `TIMER_*`).

### One feature cannot stop another

Each feature registers through `UI.init(name, setup)`, which runs it on `DOMContentLoaded` inside a `try/catch`. A syntax error in one file only stops that file's own `<script>`. The language switch follows the same rule: `UI.setLanguage` calls each feature's redraw inside its own `try/catch`, so one feature failing to switch does not stop the others.

### Fallbacks in the HTML

- The project grid, GitHub panel and Today panel each contain a "needs JavaScript" message that their script replaces. This covers JavaScript being off and one script failing to load.
- Both header buttons, the name form, project controls, timer and all API panel states start `hidden`, and their script reveals them, so no dead control ever shows.
- `[hidden] { display: none !important; }` so `hidden` always beats component rules such as `display: flex`.

## 3. English and Arabic

The Assignment 4 feature. A button in the header, next to the theme button, switches the whole page between English and Arabic. Arabic mirrors the layout right to left, uses Arabic-Indic digits, and is remembered between visits.

### Where the text lives

| Text | English | Arabic |
| --- | --- | --- |
| Written in the HTML (headings, labels, buttons, hero) | `index.html`, on elements marked `data-i18n="key"`, or `data-i18n-attr="placeholder:key"` for attributes | `STRINGS_AR[key]` in `js/strings.js` |
| Built by a script (counts, errors, messages, cards) | The second argument of `UI.t(key, english, vars)`, where it is used | `STRINGS_AR[key]` |
| Project event, result and description | `PROJECTS[i].event` and so on | `PROJECTS[i].ar.event` and so on |

English is written once, in the place it is used. `js/i18n.js` reads the English text of every `data-i18n` element from the page before the first switch, so switching back restores exactly what the HTML says. Nothing English is copied into a dictionary.

### How a lookup works

```js
UI.t("projects.count", "Showing {shown} of {total} projects",
     { shown: UI.number(3), total: UI.number(9) });
// English page: "Showing 3 of 9 projects"
// Arabic page:  "المشاريع المعروضة: ٣ من ٩"
```

`UI.t` returns the Arabic only when the page is in Arabic and the key exists. Otherwise it returns the English given, so a missing translation shows English, never a key name. `UI.number` formats with `Intl.NumberFormat` in the page's locale. The Arabic locale is `ar-SA-u-ca-gregory-nu-arab`. The `ca-gregory` part matters: `ar-SA` alone uses the Hijri calendar, so a Gregorian date formatted with it would come out wrong.

### How a switch works

1. `UI.setLanguage("ar")` sets the language and calls every listener registered with `UI.onLanguageChange`.
2. The first listener, in `js/i18n.js`, sets `lang="ar"` and `dir="rtl"` on `<html>` and swaps the text of every `data-i18n` element and attribute, plus the page title.
3. Each feature's listener redraws what it built itself, from saved state rather than from the screen:
   - **Projects:** relabels the filter buttons and calls `render()`.
   - **GitHub and Hijri:** keep the last result or error and redraw it without a new request. A load still running uses the new language when it finishes.
   - **Greeting and contact:** the validators return codes (`"empty"`, `"long"`, `"invalid"`, `"short"`) instead of sentences, so an error already on screen is rewritten in the new language.
   - **Theme button:** its label. **Timer:** repaints at once.

### Plurals and word order

Arabic has more plural forms than English (one, two, few, many). Rather than guess them, every Arabic string with a count is written so the number stands alone: "المستودعات العامة: ٥" ("public repositories: 5"). Relative times ("3 weeks ago") come from `Intl.RelativeTimeFormat`, which handles Arabic plurals correctly. Sentences that contain a link (the notes under GitHub and Today, the contact confirmation) are split into spans around the link, and the Arabic was worded so the link falls in the same place.

### Right to left

- **One stylesheet for both directions.** Every left or right in `css/styles.css` became a logical property: `inset-inline-start`, `padding-inline-end`, `border-inline-start`, `margin-inline-start`. With `dir="rtl"` the browser mirrors the header, the two-column bands, the search clear button, the warning edges and the notifications on its own. Grid and flexbox already follow the direction.
- **English inside Arabic.** Repository names and descriptions, and project technologies, stay English and carry `lang="en"`. Repository names also carry `dir="ltr"`. Without it, the bidirectional algorithm displayed `202338490-AsimAsiri-assignment3` as `AsimAsiri-assignment3-202338490` inside an Arabic heading. This was caught in a screenshot.
- **Hijri panel.** The large line is the page's language and the smaller line the other language, each with its own `lang` and `dir`. The smaller line is aligned to the same edge as the large one.
- **Arabic type.** Arabic letters join, so the negative letter spacing on headings is set to 0 for `:lang(ar)`. The 1.03 line height of the main heading becomes 1.3 so dots below the line are not clipped. Small uppercase labels are larger in Arabic, which has no capitals to carry them. Italic is turned off for Arabic, because browsers fake it by slanting the letters. No web font is loaded: Windows, macOS, iOS and Android all ship system fonts with Arabic.

### Starting language and no flash

A saved choice wins. Otherwise the page starts in Arabic if the browser's first language is Arabic, and in English otherwise. The inline script in the `<head>`, which already picks the theme before first paint, makes the same choice. If it will be Arabic it adds `lang-pending` to `<html>`, which sets the body's opacity to 0 until `js/i18n.js` has swapped the text, so an Arabic visitor never sees the English page flash first. A 2-second timeout removes the class anyway, so the page cannot stay hidden if `js/i18n.js` fails.

An English start does no switching work at all, because the HTML is already English. An earlier version called the switch for English too. It rewrote every text element and set `dir` on `<html>`, which restyles the whole page during start-up for nothing.

### Failure cases, all tested

| Case | Result |
| --- | --- |
| `js/strings.js` fails to load, Arabic saved | Page stays English and left to right, the language button stays hidden, one console error names the missing file |
| `js/i18n.js` fails to load, Arabic saved | Page hidden for 2 seconds, then shown in English with no language button. Every feature still works, because `UI.t` falls back to English |
| JavaScript off | English, as before. The button never appears |
| Storage blocked | The switch works for the visit; the notification says it could not be saved |

## 4. State management

Every piece of state has one owner and one function that updates the page from it.

| State | Where it lives | Lifetime | Owner |
| --- | --- | --- | --- |
| Language | `localStorage` `lang`, plus a variable in `UI` | Across visits | `js/i18n.js`, and the inline script in `<head>` |
| Theme | `localStorage` `theme`, plus a variable | Across visits | `js/theme.js`, and the inline script in `<head>` |
| Visitor name | `localStorage` `visitorName`, plus a variable | Across visits | `js/greeting.js` |
| GitHub repositories | `localStorage` `github-repos`: `{ savedAt, repos }` | Fresh for 10 minutes, kept as a fallback after that | `js/github.js` |
| Time on this page | `sessionStorage` `visit-seconds` | Until the tab is closed | `js/timer.js` |
| Project view (topic, query, sort) | One `state` object | The visit | `js/projects.js` |
| Last GitHub and Hijri result or error | A `last` variable in each | The visit | `js/github.js`, `js/hijri.js` |
| Errors on screen | Error codes per field | Until fixed | `js/greeting.js`, `js/contact.js` |

**Storage that fails.** Every read and write goes through `UI.load`, `UI.save` and `UI.remove`, which catch exceptions. Each feature also keeps its value in a variable, so it works for the visit when nothing can be saved.

**Values are checked when read back.** A saved name is validated again, a saved GitHub copy goes through the same check as a live reply, a bad saved visit time counts as zero, and a saved language other than `en` or `ar` is ignored.

### Projects

```js
const state = { topic: "All", query: "", sort: "featured" };
```

Every control writes to `state` and calls `render()`, which calls the pure `visibleProjects(projects, state)` and rebuilds the grid, count, filter buttons, clear button and empty state. Search matches every word of the query against the name, Arabic name, both descriptions, the Arabic event and the technologies, so `رصد`, `لوحة معلومات` and `dashboard` all find RASD in either language. It waits 180 ms after typing stops. Featured keeps the data order (stable sort), Newest sorts by year then name, A to Z by name.

### Rendering safely

Text from data, the visitor or an API is written with `textContent` and `createElement`, never `innerHTML`, including all translated text. Repository links must start with `https://github.com/`, so a tampered saved copy cannot become a `javascript:` link.

## 5. The request layer

Both APIs go through `UI.fetchJSON(url, timeout)` in `js/ui.js`. It resolves with the parsed body or rejects with a `UI.RequestError` that has a `kind`:

| Kind | How it is detected |
| --- | --- |
| offline | `navigator.onLine` is false before the request, or after a failed one |
| timeout | An `AbortController` aborts after the given time, including while reading the body |
| network | `fetch` rejects with a `TypeError`: blocked, DNS failure, connection dropped |
| http | `response.ok` is false. The response is kept so the caller can read its status and headers |
| data | The body is not valid JSON |

Each feature adds its own checks on the reply's shape and turns each kind into a plain message in the page's language. Browser strings such as "Failed to fetch" go to `console.warn` only.

## 6. Features

### 6.1 Themes

Dark values on `:root`, light on `:root[data-theme="light"]`. The inline `<head>` script sets `data-theme` before first paint from the saved choice or the device setting. `theme.js` follows live device changes until the visitor presses the button.

### 6.2 GitHub repositories

`js/github.js` requests `https://api.github.com/users/AsemSM/repos?per_page=100&sort=pushed`. Public endpoint, no key, any origin allowed. Without signing in, GitHub allows 60 requests an hour per network, so replies are saved and loading follows four steps:

1. A saved copy under 10 minutes old is shown, with no request.
2. Otherwise GitHub is asked, and on success the copy is replaced.
3. If that fails and an older copy exists, it is shown with a warning saying how old it is and why it could not be updated.
4. With nothing saved, the error is shown with a Try again button.

The rate limit is detected from a 403 or 429 status with `x-ratelimit-remaining: 0`, and the message gives the reset time from `x-ratelimit-reset`, formatted in the page's language. In Assignment 4 the panel keeps what it showed (`{ repos, origin: "live" | "fresh" | "stale", savedAt, failure }`) instead of a finished sentence, so the line under the list can be rewritten in the other language.

### 6.3 Hijri date

`js/hijri.js` calls `https://api.aladhan.com/v1/gToH/DD-MM-YYYY` with the visitor's local date (not `toISOString()`, which is UTC and gives the wrong day after midnight in Saudi Arabia). The reply's own fields are checked, because Aladhan returns HTTP 200 even for an impossible date. The date is shown in both languages, with the page's language on top, and the Gregorian date underneath in the page's language.

### 6.4 Visit timer

"Time on this page: 2m 05s" in the footer, or "١ د ٠٥ ث" in Arabic. Only visible time counts (`visibilitychange`), kept in `sessionStorage` so a reload continues, measured with `performance.now()` so a clock change does not affect it, and scheduled for each whole second rather than with `setInterval`, so it does not drift.

### 6.5 Contact form

`novalidate`, then `validateContact()` checks the name is not empty, the email looks like `x@y.z` with no spaces, and the message has at least 10 characters. Each error appears under its field with `aria-invalid`, focus goes to the first wrong field, and a notification says how many need fixing. A valid form shows a confirmation that says plainly nothing was sent.

### 6.6 Motion

Only `opacity` and `transform` animate. Sections fade in once with an `IntersectionObserver`, cards enter in a short stagger, and cards lift on hover or keyboard focus. Under reduced motion everything shows at once and the spinners slow down rather than stop.

## 7. Responsiveness

| Breakpoint | Changes |
| --- | --- |
| 900px | Bands become one column. The hero photo moves above the text as a 3:2 crop. |
| 560px | Body text and fields at 16px (iOS Safari zooms into smaller fields). Search and sort stack. One card per row. Notifications span the screen. |
| 380px | Narrower nav padding. |
| 359px | The wordmark is hidden, because the nav plus two buttons need the whole bar. It only links to About, which the nav also does. |

The last breakpoint is new. The language button made the header 20px too wide at 320px. Measuring showed the bar needs about 340px of content, plus 15px for a desktop scrollbar, so the cut-off is 359px and 360px Android phones keep the wordmark.

Checked at 320, 341, 359, 360, 375, 390, 414, 768, 900, 1024, 1280 and 1440px, in both languages and both themes (48 combinations): no sideways scrolling anywhere.

## 8. Accessibility

- Skip link first in the tab order, translated.
- One amber focus ring for every control.
- `lang` on `<html>` changes with the language, and English islands carry `lang="en"`, so screen readers switch voice correctly.
- The language button's label says what a press does, in the current language ("View this page in Arabic" or "عرض الصفحة بالإنجليزية"). The button text itself is the target language and carries that `lang`.
- Filter buttons use `aria-pressed`. Project count, notifications and API panels are polite live regions; the timer is not, on purpose.
- Form errors use `aria-invalid` and `aria-describedby`.

Lighthouse accessibility is 100 on mobile and desktop, live. The colours are unchanged from Assignment 3, where the lowest text contrast measured was 4.84:1 in dark and 6.09:1 in light.

## 9. Deployment

The site is served by **GitHub Pages** from the `main` branch of the repository, root folder. Nothing is built: Pages serves the files as they are, which works because the site has no build step. Pushing to `main` redeploys it in about a minute.

Why GitHub Pages: it is free, it lives in the same repository as the code, it serves over HTTPS, and it compresses files and sets cache headers, which the local Python server does not. On the live site the whole page is **83 KiB** transferred on mobile, against 182 KiB uncompressed from the local server.

Both APIs allow requests from any origin, so they work from `asemsm.github.io` exactly as from `file://` and `localhost`. No key or secret is involved anywhere.

## 10. Performance

### What was done

- Kept from earlier assignments: responsive WebP photo (15 or 26 KB instead of a 50 KB JPEG), `fetchpriority="high"` on it, `width` and `height` to reserve its space, `preconnect` to both APIs, the GitHub cache, `defer` on every script, no web fonts, an inline SVG favicon, debounced search, animations on `transform` and `opacity` only, and the timer stopping while the tab is hidden.
- New: an English start skips the language switch entirely (section 3).
- New: compression and caching from GitHub Pages.
- The Arabic text adds 11.7 KB raw, 3.8 KB compressed.

### Lighthouse results

Lighthouse 12.8.2, headless Chrome, simulated mobile and desktop.

**Live site** (https://asemsm.github.io/202338490-AsimAsiri-assignment4/):

| Run | Performance | Accessibility | Best practices | SEO | FCP | LCP | TBT | CLS | Transfer |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Mobile | 98 | 100 | 100 | 100 | 1.6 s | 2.2 s | 50 ms | 0 | 83 KiB |
| Desktop | 98 | 100 | 100 | 100 | 0.7 s | 1.1 s | 0 ms | 0.036 | 73 KiB |

**Assignment 3 and Assignment 4 side by side**, local Python server, same machine, same day, three runs each, median shown:

| Run | Performance | FCP | LCP | TBT | CLS | Size |
| --- | --- | --- | --- | --- | --- | --- |
| Assignment 3, mobile | 99 | 1.1 s | 1.9 s | 66 ms | 0.028 | 145 KiB |
| Assignment 4, mobile | 98 | 1.1 s | 2.1 s | 96 ms | 0.045 | 182 KiB |
| Assignment 3, desktop | 100 | 0.3 s | 0.4 s | 9 ms | 0.018 | 134 KiB |
| Assignment 4, desktop | 100 | 0.3 s | 0.4 s | 0 ms | 0.036 | 172 KiB |

Accessibility, best practices and SEO are 100 in every run.

**Reading these honestly.** Assignment 3's own report measured 0 ms of blocking time. Measured again on this day, the same Assignment 3 code showed 60 to 80 ms and a 226 to 252 ms long task during start-up. So the long task belongs to the machine's state that day, not to Assignment 4. Against that same-day baseline, Assignment 4 costs about 1 performance point and 0.2 s of LCP on a simulated slow phone, from two more scripts. One of the three mobile runs scored 94, with an extra 228 ms task that Lighthouse could not attribute to any file; the other two scored 99 and 98. CLS doubled because two header buttons now appear when the scripts start instead of one; 0.045 is well inside Lighthouse's "good" limit of 0.1. The live site, which is compressed, transfers 83 KiB.

### Lighthouse notes left as they are

| Note | Why it is left |
| --- | --- |
| Cache lifetimes | GitHub Pages sets a 10-minute cache on every file and does not allow changing it. |
| Minify CSS and JavaScript | Minifying needs a build step, which the project avoids so it opens from disk. Savings would be 8 KiB before compression. |
| Render-blocking stylesheet | One small local stylesheet. Inlining critical CSS needs a build step. |
| Image larger than displayed (mobile) | Lighthouse compares to the CSS size. Its phone has 1.75 times pixel density, so the 378px box needs about 660 real pixels and the browser correctly picks the 900px file. |

## 11. Testing

### Cross-browser

One Playwright script ran the same checks in four browsers: **Chrome** and **Edge** (installed on the machine), **Firefox** and **WebKit**, the engine of Safari. Each was run at phone (390×844), tablet (768×1024) and desktop (1280×800) sizes. For each size:

1. English loads with 9 projects, the repositories, the Hijri date, the timer and both buttons.
2. No sideways scrolling in English.
3. The language button switches `lang`, `dir`, the text and the digits, and saves the choice.
4. No sideways scrolling in Arabic.
5. An empty contact form shows three errors.
6. Games plus the search `godot` leaves only Abra-Ca-Burger.
7. The theme button works and is remembered after a reload.
8. No JavaScript errors.

Result: **22 of 22 checks passed in each browser** (7 checks at each of three sizes, plus no JavaScript errors), 88 in total. Full-page screenshots were taken in each browser and size in Arabic and checked by eye.

### Feature tests

In Chromium through Playwright, beyond the cross-browser script:

- Name errors and contact errors switched language while on screen, with counts in Arabic digits.
- Arabic search by name and by description, Arabic empty-state message with the topic name.
- GitHub rate limit, no-cache error, Try again and a two-hour-old copy with GitHub offline, all in Arabic.
- Hijri server error and recovery in Arabic, then switching to English with each line's `dir` correct.
- A browser set to Arabic (`ar-SA`) starts in Arabic; one set to English starts in English.
- The missing-file cases in section 3.
- `file://`, JavaScript off, and a clean console on a normal load.
- 48 width, language and theme combinations with no sideways scroll.
- Assignment 2 and 3 features still work in both languages: theme, name with extra spaces, filters, Newest sort, contact errors and confirmation, the GitHub saved copy, Hijri, and the timer.

### Bugs found by testing

| Bug | How it was found | Fix |
| --- | --- | --- |
| A stray space before the comma in the Arabic greeting ("مساء الخير ،") | Screenshot | The status line is a flex row with an 8px gap, so splitting the greeting into two spans made two flex items. Both spans now sit in one wrapper. |
| Repository names starting with digits shown in the wrong order in Arabic | Screenshot | `dir="ltr"` on the repository link |
| "نسخة محفوظة منذ قبل ساعتين" ("saved since ago two hours") | Forced a 2-hour-old copy with GitHub offline | `Intl.RelativeTimeFormat` already says "ago" in Arabic, so the template no longer adds "منذ" |
| Header 20px too wide at 320px | Width sweep | Wordmark hidden under 360px (section 7) |
| Slanted "No description" text in Arabic | Screenshot | Italic off for Arabic |
| Switch work running on every English start | Lighthouse long tasks | English start skips the switch (section 3) |

## 12. Limitations

- Not tested on real phones or on real Safari, only on WebKit through Playwright on Windows.
- The Arabic was drafted with an AI tool. It has not been reviewed by a professional translator.
- The contact form sends nothing.
- The GitHub and Today sections need an internet connection and depend on those APIs being up. A saved GitHub copy covers GitHub being down after the first visit.
- The GitHub list shows everything public on the account, including these assignments, in English only.
- With JavaScript off, the page is English and always dark, and the projects and repositories do not show.
- There is no header link to GitHub or Today, because there is no room for one on a small phone.
