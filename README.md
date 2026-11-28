# Asim Asiri Portfolio, SWE 363 Assignment 4

My personal portfolio, finished. It started in Assignment 1 as a static page and grew through Assignments 2 and 3. For Assignment 4 it now works in **English and Arabic**, with a full right-to-left layout, and it is **deployed** so anyone can open it. It is plain HTML, CSS and JavaScript: no frameworks, no libraries, no build step and nothing to install.

**Live site:** https://asemsm.github.io/202338490-AsimAsiri-assignment4/
**Repository:** https://github.com/AsemSM/202338490-AsimAsiri-assignment4

## Documentation

- [Technical documentation](docs/technical-documentation.md): architecture, how the two languages work, state, the request layer, deployment, performance and Lighthouse, testing, limitations
- [AI usage report](docs/ai-usage-report.md): tools used, who did what, bugs found, learning outcomes, usage log and declaration
- [Presentation slides](presentation/slides.pdf) and the [demo video](the demo video (submitted on Blackboard; 373 MB, over GitHub's 100 MB file limit))

## What the site does

| Section | What you get |
| --- | --- |
| Header | Links to each section, a language button (ع / EN) and a light/dark theme button |
| About | A greeting for your time of day that can remember your name, a short introduction, my CV to download |
| Skills | Languages, frameworks, AI and machine learning, design and tools |
| Projects | 9 projects you can search, filter by topic and sort |
| GitHub | My public repositories, live from the GitHub API, saved for 10 minutes |
| Today | Today's date in the Hijri calendar, in Arabic and English, from the Aladhan API |
| Contact | A form that checks what you type, and my email |
| Footer | How long you have spent on the page |

## What is new in Assignment 4

| Area | Assignment 3 | Assignment 4 |
| --- | --- | --- |
| Language | English only | **English and Arabic.** One button switches every word on the page, including error messages, project details, counts, dates and the timer. Arabic mirrors the layout right to left and uses Arabic digits. Your choice is remembered, and a browser set to Arabic starts in Arabic. |
| Search | English text | Matches both languages, so `رصد` and `dashboard` both find RASD |
| Deployment | Not deployed | Live on GitHub Pages |
| Browsers tested | Chromium only | Chrome, Edge, Firefox and WebKit (Safari's engine), each at phone, tablet and desktop sizes |
| Lighthouse | Local server only | Run on the live site too: 98 / 100 / 100 / 100 on mobile and desktop |
| Small screens | 320px fitted with one button | The header fits two buttons down to 320px |
| Presentation | None | Slides and a demo video in `presentation/` |

## How it meets the requirements

| Requirement | Where it is met |
| --- | --- |
| Complete, deployed application | Every section from Assignments 1 to 3, now in two languages, live at the address above |
| Responsive and polished | Layouts for desktop, tablet and phone; checked at 12 widths from 320 to 1440px in both languages and both themes with no sideways scrolling |
| Errors handled gracefully | Every API failure (offline, timeout, rate limit, server error, bad reply) shows a plain message in the page's language with a Try again button. If the Arabic file fails to load, the page simply stays in English. |
| Performance | Compressed WebP photo, saved GitHub replies, no web fonts, no frameworks. 83 KiB transferred on a phone. Lighthouse 98 to 100. |
| Cross-browser | One test script, 22 checks per browser, all passed in all four browsers |
| Innovation | The English and Arabic switch with a mirrored layout, built without any library |
| Code quality | One file per job, commented, one set of colour and spacing tokens, feature branches merged into `main` |
| AI integration | [AI usage report](docs/ai-usage-report.md), with the usage log and declaration |
| Documentation | This README and the two documents linked above |

## Setup

### Option 1: open the live site

Go to https://asemsm.github.io/202338490-AsimAsiri-assignment4/. Nothing else is needed.

### Option 2: open the file directly

1. Download or clone the repository:
   ```
   git clone https://github.com/AsemSM/202338490-AsimAsiri-assignment4.git
   ```
   Or on GitHub press **Code**, then **Download ZIP**, and unzip it.
2. Open the folder and double-click `index.html`.

That is all: no install and no server. It works because the page uses plain `<script>` tags rather than ES modules, and its data and Arabic text are `.js` files rather than `.json` files. Browsers block both modules and local `.json` requests when a page is opened from a file, so both were avoided on purpose. You need an internet connection only for the GitHub and Today sections.

### Option 3: run a local server

Not needed, but either of these works:

- **VS Code Live Server:** install the Live Server extension, right-click `index.html`, choose "Open with Live Server".
- **Python:** in the project folder run `python -m http.server 8000`, then open http://localhost:8000.

### Deploying your own copy

The site is served by GitHub Pages straight from the `main` branch. To do the same with a fork: on GitHub open **Settings**, then **Pages**, set **Source** to "Deploy from a branch", choose `main` and `/ (root)`, and save. The site appears at `https://<your-username>.github.io/<repository-name>/` about a minute later. There is nothing to build.

## User guide: try every feature

### English and Arabic (new)

| Try this | What you should see |
| --- | --- |
| Press **ع** at the top of the page, next to the moon or sun | The whole page switches to Arabic and flips right to left: the menu, headings, your greeting, the projects, the GitHub list, the dates and the timer. The button now reads **EN**. A green notice confirms the change. |
| Reload the page | It stays in Arabic. |
| Press **EN** | Back to English, exactly as before. |
| In Arabic, search `رصد` or `لوحة معلومات`, then switch to English and search `dashboard` | RASD in each case. Search covers both languages, whichever one is showing. |
| In Arabic, press **إرسال الرسالة** (Send message) with the form empty, then press **EN** | Arabic errors under each field, then the same errors in English. Messages already on screen change language too. |
| Look at **اليوم** (Today) in Arabic, then in English | The Hijri date in the page's language on top and the other language below it, with the Gregorian date underneath. |
| Use a browser whose language is Arabic, or clear site data and set Arabic first in your browser's language settings | The page opens in Arabic without showing the English version first. |

### Carried over from Assignments 2 and 3

| Feature | What to do | What you should see |
| --- | --- | --- |
| Theme | Press the sun or moon button. Reload. | The theme switches with a short fade and stays after the reload. Until you press it, the page follows your device's light or dark setting. |
| Greeting | Type your name under the greeting and press Save. Reload. | "Good evening, Sara" (or morning or afternoon), kept after a reload. "Not Sara? Clear name" removes it. Empty or over 32 characters shows a red message. |
| Project search | Type `godot`, `leaflet` or `python`. | The list filters after a short pause and the count updates. |
| Filters and sort | Press Games, then search `godot`. Change Sort. | Only Abra-Ca-Burger. Featured keeps my order, Newest puts 2026 first, A to Z sorts by name. |
| Empty state | Search `xyz`. | "No projects match "xyz"." and a button to show all projects. |
| GitHub | Scroll to GitHub. | A card per public repository with its description, language and when it was last updated. Press a card to open it. |
| GitHub saved copy | Reload within 10 minutes. | The list appears at once: "This is a copy saved 2 minutes ago.". No request is sent to GitHub. |
| GitHub offline | After it has loaded once, open DevTools (F12), Network tab, choose Offline, press Refresh. | The saved list stays, with a red-edged line saying how old it is and why it could not be updated. |
| Today | Scroll to Today. | Today's Hijri date in both languages. |
| Contact | Press Send message empty, then with `abc` as the email and `hi` as the message. | A message under each wrong field, the cursor on the first one, and a notice saying how many need fixing. A valid form says thank you and that nothing was actually sent. |
| Timer | Look at the footer, switch tabs for a while, come back. | The time counts only while the page is visible, and continues after a reload in the same tab. |
| Keyboard | Press Tab from the top. | "Skip to content" appears first, then every control gets an amber outline. |
| Reduced motion | DevTools, Rendering panel, emulate `prefers-reduced-motion: reduce`, reload. | Everything shows at once, without fades. |

## File structure

```
202338490-AsimAsiri-assignment4/
├── index.html                  page markup, inline favicon, inline theme and language start-up script
├── css/
│   └── styles.css              all styles, 17 numbered sections with a contents list at the top
├── js/                         plain scripts, loaded in this order
│   ├── data.js                 the 9 projects, with their Arabic text, and the filter topics
│   ├── strings.js              all Arabic text for the page
│   ├── ui.js                   shared helpers: start-up, storage, requests, language lookups, notifications, scroll reveal
│   ├── i18n.js                 the language button, swapping the page text, right to left
│   ├── theme.js                light and dark toggle
│   ├── greeting.js             time-based greeting and saved visitor name
│   ├── projects.js             project cards, search, filters, sorting
│   ├── contact.js              contact form checks and confirmation
│   ├── github.js               GitHub repositories: request, cache, rate limit, cards
│   ├── hijri.js                Hijri date from the Aladhan API
│   └── timer.js                time on this page
├── assets/
│   ├── Asim-CV.pdf
│   └── images/                 profile.jpg (fallback), profile.webp (900px), profile-600.webp
├── docs/
│   ├── technical-documentation.md
│   └── ai-usage-report.md
├── presentation/
│   ├── slides.html             the slides' source; open it in Chrome and print to PDF to rebuild slides.pdf
│   ├── slides.pdf
│   ├── images/                 screenshots of the live site used in the slides
│   └── demo-video.mp4
├── .gitignore
└── README.md
```

Each feature script starts on its own, so if one fails the others keep working. The brief's suggested single `js/script.js` is split into one file per feature for that reason.

## Responsive breakpoints

| Width | Layout |
| --- | --- |
| Above 900px | Two columns: section name at the start, content beside it. Hero text beside a square photo. Two cards per row. |
| 900px and below | One column. Photo first, as a landscape crop. Section names above their content. |
| 560px and below | Phone layout: 16px text and fields, search and sort stacked, one card per row, full-width notices. |
| 380px and below | Narrower menu padding. |
| Under 360px | The "Asim" wordmark is hidden so the menu and both buttons fit. |

"Start" is the left in English and the right in Arabic; the layout mirrors itself.

## Lighthouse

Lighthouse 12.8.2 on the live site:

| Run | Performance | Accessibility | Best practices | SEO | FCP | LCP | TBT | CLS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Mobile | 98 | 100 | 100 | 100 | 1.6 s | 2.2 s | 50 ms | 0 |
| Desktop | 98 | 100 | 100 | 100 | 0.7 s | 1.1 s | 0 ms | 0.036 |

Measured against Assignment 3 on the same machine on the same day, Assignment 4 costs about one performance point on a simulated slow phone, from the two extra scripts the Arabic needs. The comparison, and the notes that were left as they are, are in the [technical documentation](docs/technical-documentation.md#10-performance).

## Browser support

**Tested** with one Playwright script in Chrome, Edge, Firefox and WebKit (the engine behind Safari), at phone, tablet and desktop sizes, in both languages: 22 of 22 checks passed in each, 88 in total. Also tested from `file://`, with JavaScript turned off, and with storage blocked.

**Not tested:** real phones and Safari itself on a Mac or iPhone.

The page uses CSS Grid, Flexbox, custom properties, logical properties (`inset-inline-start` and similar), `clamp()`, `aspect-ratio`, `:focus-visible`, `:lang()` and `<picture>` with WebP, plus `fetch`, `AbortController`, `async`/`await`, `IntersectionObserver`, the Page Visibility API and `Intl` in JavaScript. All are supported by current Chrome, Edge, Firefox and Safari.

## AI usage summary

I built Assignment 4 with Claude Code (Anthropic, Claude Opus 5.5) in one session, as in Assignment 3. I chose the Arabic and English switch as the original feature from four options, chose GitHub Pages for hosting, approved downloading the test browsers, and had the repository created and pushed from my own GitHub account. Claude Code wrote the code, the Arabic text, the docs and the slides, worked on feature branches, and tested everything in real browsers: it found and fixed six bugs, listed in the [technical documentation](docs/technical-documentation.md#bugs-found-by-testing). Reviewing the Arabic, the demo video and the learning outcomes are my own work. Details, the usage log and my declaration are in the [AI usage report](docs/ai-usage-report.md). Every AI-assisted commit has an `Assisted-by` line.

## Limitations

- The contact form is a front-end demo. Nothing is sent.
- The GitHub and Today sections need an internet connection. GitHub allows 60 requests an hour from one network without signing in; the 10-minute saved copy keeps normal visitors far below that.
- The GitHub list shows everything public on my account, in English only.
- With JavaScript off, the page is English and dark, and the projects and repositories do not show.
- Not tested on real phones or on Safari itself.
