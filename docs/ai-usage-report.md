# AI Usage Report

SWE 363 Assignment 4, Asim Asiri. This report covers only what happened while building Assignment 4. Every bug and result listed here really happened and was found the way described. Nothing is made up. The full conversation is in the AI evidence ZIP submitted on Blackboard.

## 1. Tools used and use cases

| Tool | What it was used for |
| --- | --- |
| Claude Code (Anthropic), running the Claude Opus 5.5 model | Reading Assignments 1 to 3 and the brief, asking me the decisions, writing the language feature (HTML, CSS, JavaScript), writing the Arabic text, testing, running Lighthouse, writing these docs and the slides, making the commits, creating the repository and turning on GitHub Pages |
| Playwright, driven by Claude Code | Opening the page in real browsers: Chromium through Claude Code's browser tool, and a test script for Chrome, Edge, Firefox and WebKit. Clicking, typing, screenshots, width sweeps, forcing API failures, blocking files, JavaScript off, `file://` |
| Lighthouse 12.8.2, run by Claude Code | Performance, accessibility, best practices and SEO, on the live site and locally against Assignment 3 |
| Git, the GitHub CLI and GitHub Pages, run by Claude Code | Branches, commits, creating the public repository from my account, pushing, and turning on Pages |
| Python and Node.js, run by Claude Code | A local test server, the test scripts, and summarising Lighthouse reports |

Playwright, Lighthouse, Git, Python and Node.js are not AI tools, but Claude Code ran all of them. All the work was done in one Claude Code session (C01 in section 9).

## 2. What the AI did and what I did

**What I did**

- Asked Claude Code to read Assignments 1 to 3 first, then gave it the Assignment 4 brief, and asked it to work through the whole assignment on its own and ask me only what it needed.
- Made the decisions it asked for:
  - **Original feature:** from four options (an Arabic and English switch, a keyboard command menu, prayer times in the Today panel, a hidden terminal mode) I chose the Arabic and English switch.
  - **Hosting:** GitHub Pages, created and pushed from my own GitHub account.
  - **Testing:** I approved downloading Firefox and WebKit for Playwright, and Lighthouse.
  - **Presentation:** I asked for the slides and a script for the video. I did not have time to write the motivation slide myself, so I asked Claude Code to draft it.
- After reading the first version, I found that the wording sounded machine-made and the Arabic was not natural. I asked for all of it, on the page and in the slides, to be rewritten using published style guides.
- My own parts: reviewing the Arabic text, recording the demo video, and writing the Learning Outcomes (section 6).

**What the AI did**

- Wrote all the new code and its comments: `js/i18n.js`, `js/strings.js`, the language part of `js/ui.js`, the Arabic fields in `js/data.js`, the changes to every feature script, the HTML keys, and the right-to-left CSS.
- Wrote the Arabic text for the whole page.
- Chose the design: English stays where it is written and Arabic lives in one file, so a missing file falls back to English; validators return codes instead of sentences; counts are phrased to avoid Arabic plurals; logical CSS properties instead of a second stylesheet; hiding the page briefly for an Arabic start.
- Tested every feature in four browsers and fixed what the tests found.
- Ran Lighthouse on the live site, and on Assignment 3 and Assignment 4 side by side on the same day.
- Wrote the README, both docs, the slides (including the motivation slide) and the video script, and kept a session log in a working notes file (`CLAUDE.md`, not part of the repository).
- Made the commits on feature branches, each with an `Assisted-by` line, created the repository, pushed it and turned on GitHub Pages.

## 3. How the work was tested

- **Both languages, every feature.** Switching while an error was on screen (name and contact form), Arabic search by name and by description, the Arabic empty state, sorting, the theme, the greeting with a name, the contact confirmation, and a reload keeping the choice.
- **Forced failures in Arabic.** A GitHub rate limit with its reset time, an offline GitHub with a two-hour-old saved copy, and a Hijri server error, each then switched to English.
- **Missing files.** `js/strings.js` and then `js/i18n.js` were blocked with Arabic saved, to check the page falls back to English and never stays hidden.
- **Starting language.** A browser set to `ar-SA` and one set to English.
- **Width sweep.** 12 widths from 320 to 1440px, both languages, both themes: 48 combinations, no sideways scrolling.
- **Four browsers.** One script with 7 checks at each of phone, tablet and desktop sizes, plus a check for JavaScript errors, run in Chrome, Edge, Firefox and WebKit: 22 of 22 in each. Screenshots of the Arabic page from each browser were checked by eye.
- **JavaScript off and `file://`.**
- **Lighthouse** on the live site, mobile and desktop, plus three runs each of Assignment 3 and Assignment 4 locally on the same day, to compare fairly.

## 4. Bugs found and fixed

Each was in code the AI had just written in this session.

| # | Bug | How it was found | Fix |
| --- | --- | --- | --- |
| 1 | The Arabic greeting had a space before its comma: "مساء الخير ،" | First Arabic screenshot | The status line is a flex row with a gap, and splitting the sentence into two spans had made them two flex items. Both spans now sit in one wrapper. |
| 2 | Repository names starting with digits showed their parts in the wrong order in Arabic: "AsimAsiri-assignment3-202338490" | Screenshot of the GitHub section | `dir="ltr"` on each repository name, so it is laid out on its own |
| 3 | The saved-copy line read "نسخة محفوظة منذ قبل ساعتين", saying "since" and "ago" together | Forcing a two-hour-old copy with GitHub offline | The relative time from `Intl` already contains "ago" in Arabic, so the template no longer adds it |
| 4 | The header was 20px too wide at 320px with the new button | Width sweep | The wordmark is hidden under 360px. A first try at 340px still overflowed at 341px, so the cut-off was measured again. |
| 5 | "No description" on repository cards was slanted in Arabic | Screenshot | Italic turned off for Arabic |
| 6 | Every English start ran the whole language switch for nothing, restyling the page | Lighthouse long tasks | An English start now skips it |

**Problems in the process, not the page:**

- One shell command waited for input that never came and had to be stopped. The file edit it carried was redone a different way.
- The Arabic phone screenshot seemed to have no right margin. Measuring showed the margin was there: in right-to-left pages Chromium draws the scrollbar on the left, and the screenshot cut 15px off the right.
- The first full-page screenshots showed empty sections, because the scroll-reveal only runs when a section is scrolled to. The test scrolls through the page first now.
- The Playwright library version that matched the downloaded Firefox and WebKit wanted a different Chromium than the one installed. Instead of downloading another, the Chromium runs used the Chrome and Edge already on the machine.
- Lighthouse mobile showed blocking time that Assignment 3 had reported as 0 ms. Running Assignment 3 again the same day showed the same long tasks, so it came from the machine that day and not from the new code. Both are reported in the technical documentation.

## 5. Benefits and challenges

### Benefits

- **A feature I could not have finished alone in the time.** Every string on the page, every message a script builds, and the layout all had to work in two directions.
- **Testing at a scale I would not do by hand.** Four browsers times three sizes times two languages, 48 width combinations, files blocked on purpose.
- **Honest measurement.** When Lighthouse looked worse than Assignment 3, the AI measured Assignment 3 again instead of either hiding the number or blaming the new code.

### Challenges

- **Bidirectional text is easy to get wrong.** Bugs 1 to 3 all looked fine in code and were only visible on screen.
- **The Arabic needs a human.** The AI wrote correct Arabic, but word choice (for example the greeting for the afternoon) is a judgement I had to make myself.
- **Lighthouse numbers move.** The same code scored 94, 98 and 99 in three runs, so one run proves little.
- **It still needs my decisions.** The feature, the hosting and the downloads were real choices with trade-offs.

## 6. Learning Outcomes

**Supporting two languages.** I learned that translation needs to be considered during design, rather than added at the end. Leaving English text in place and storing Arabic translations in one file allows missing translations to fall back to English without breaking the page. Validators also needed to return codes such as `"empty"` instead of complete sentences, allowing visible error messages to change with the selected language. Since Arabic has more plural forms than English, I reworded counts to avoid complicated plural rules ("المستودعات العامة: ٥").

**Right to left.** CSS handled most of the layout mirroring. Using logical properties such as `inset-inline-start` instead of `left` and `right` allowed `dir="rtl"` to flip the layout while keeping a single stylesheet. Mixed text caused the trickier issues: a repository name beginning with numbers appeared out of order inside an Arabic heading until I added `dir="ltr"`. I also learned that `Intl` supports Arabic digits, dates and relative time expressions such as "3 weeks ago". However, `ar-SA` defaults to the Hijri calendar, so I needed to specify `ca-gregory`.

**Deploying and testing.** Publishing the static site through GitHub Pages was straightforward because it required no build step. Compression also reduced the page size from 182 KiB to 83 KiB. Running the same test script in Chrome, Edge, Firefox and WebKit confirmed consistent behaviour across all four. Lighthouse showed me why one result is not enough: identical code received scores of both 94 and 99. Retesting Assignment 3 on the same day helped establish that the slowdown came from the machine rather than the code.

**Working with AI.** I used AI to help with coding and draft translations, while I handled testing, reviewed the implementation, and rewrote much of the wording to make it clearer and more natural. I also checked the Arabic myself and made the decisions about features and hosting. Testing changes in a real browser and reviewing screenshots helped me identify six bugs that needed fixing. This taught me the importance of reviewing AI suggestions and understanding the code well enough to explain it. Next time, I would plan for the second language from the start, since sentences built from separate pieces were the hardest to translate.

## 7. Responsible use and modifications

### Responsible use

- **No invented data.** The Arabic is a translation of the existing English content; no new claims about projects were added. The GitHub section shows exactly what GitHub returns.
- **No secrets.** Neither API needs a key. No password, token or `.env` content was shared with the AI or put in the repository. The repository was created through the GitHub CLI already signed in on my machine; no token was pasted anywhere.
- **No invented results.** Every test and number in this report and the technical documentation was produced in the C01 session, and the conversation shows each one.
- **Honest limits.** The docs say what was not tested (real phones, Safari itself) and report the Lighthouse comparison with Assignment 3 as measured.
- **Evidence kept out of the repository.** The conversation and intermediate files are in the AI evidence ZIP. `.gitignore` excludes `conversations/`, `artifacts/` and the ZIP.
- **Credit in the history.** Every commit with AI-assisted code has an `Assisted-by: Claude Code (Claude Opus 5.5)` line.

### Modifications to the AI's output

- The six bug fixes in section 4.
- The scope was cut to what I chose: only the language switch was built of the four features offered.
- All the English and Arabic wording was rewritten after I judged the first version machine-sounding and the Arabic unnatural. The rewrite followed the Microsoft Arabic localization style guide and Google's voice and tone guide, and kept every fact the same.

## 8. Code I need to understand before submitting

- `UI.t`, `UI.number` and `UI.setLanguage` in `js/ui.js`: the English fallback, and why each listener runs inside its own `try/catch`.
- `captureEnglish()` and `applyStatic()` in `js/i18n.js`: why the English is read from the page instead of being copied into a dictionary.
- The inline script in `index.html` and `.lang-pending`: how an Arabic start avoids flashing English, and why there is a 2-second timeout.
- `validateName()` and `validateContact()`: why they return codes now.
- `showResult(view)` in `js/github.js`: why it stores `{ repos, origin, savedAt, failure }` instead of a sentence.
- `hijriLine()` and `showResult()` in `js/hijri.js`: which language goes on which line, and why each line gets its own `dir`.
- The logical properties in `css/styles.css`, and `dir="ltr"` on repository names.

## 9. Usage Log

| ID | Tool (model) | Date | Purpose | Files affected | What I changed and how I verified it |
| --- | --- | --- | --- | --- | --- |
| C01 | Claude Code (Claude Opus 5.5) | 2026-11-28 | Read Assignments 1 to 3, create the Assignment 4 folder from my Assignment 3 repository, then build Assignment 4: English and Arabic switch, cross-browser testing, deployment to GitHub Pages, Lighthouse, documentation, slides and video script | `index.html`, `css/styles.css`, every file in `js/`, `js/i18n.js` and `js/strings.js` (new), `README.md`, `docs/technical-documentation.md`, `docs/ai-usage-report.md`, `presentation/slides.html` and `slides.pdf` (new) | I chose the feature, the hosting and the downloads. I asked for the wording to be rewritten and for the motivation slide to be drafted. Reviewing the Arabic, the learning outcomes and the video are mine. Verified in Chrome, Edge, Firefox and WebKit at three sizes in both languages (22 checks each), 48 width combinations, forced API failures in Arabic, missing-file cases, JavaScript off, `file://`, and Lighthouse on the live site. Six bugs found and fixed, listed in section 4 |
| A01 | Claude Code (Claude Opus 5.5) | 2026-11-28 | The project files as the AI produced them at the end of C01, before any edits of mine | Every file in the repository | Included in the AI evidence ZIP under `artifacts/` |
| A02 | Lighthouse 12.8.2, run by Claude Code | 2026-11-28 | Lighthouse reports: live site mobile and desktop | None (reports only) | Included in the AI evidence ZIP under `artifacts/`. The scores are in the README and the technical documentation |
| A03 | Playwright, run by Claude Code | 2026-11-28 | The cross-browser test script, its output and the screenshots from each browser | None (test output only) | Included in the AI evidence ZIP under `artifacts/` |

## 10. Declaration

I declare that this report and the attached evidence document all of my AI use in this assignment, with complete and unedited conversations, and that I understand and can explain all the code I submitted after it was generated. I understand that undeclared AI use or a false declaration will be treated as plagiarism according to KFUPM regulations if i did not read the code before submiting.

**Name:** Asim Asiri
**Student ID:** 202338490
**Date:** 2026-11-28
