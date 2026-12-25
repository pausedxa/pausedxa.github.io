# pause.dxa website: instructions for Claude

This is the website of **pause.dxa**, the Dhrupad and electronic soundscapes duo of Sahitya and Harsh, based in Auroville, India. It's live at **https://pausedxa.in** (custom domain; pausedxa.github.io redirects there), served by GitHub Pages from the `main` branch of this repo. Anything pushed to `main` goes live in about a minute.

Sahitya and Harsh edit the site by chatting with Claude. They aren't web developers, so explain changes in plain language, show them what changed, and confirm before publishing anything big.

## How the site is built
- Since 24 Dec 2026 the site is **eight pages** in the style of khojstudios.org/events: `index.html` (Home), `about.html`, `projects.html`, `cymatics.html`, `performances.html`, `listen.html`, `features.html`, `contact.html` (Work with us). Each page is an empty shell; **`site.js`** builds it and **`style.css`** styles it. Images, audio and video are in `assets/`. There's no build step.
- **Layout:** a dark panel on the left (title, intro, buttons, lists of rows: date | title | category) and a light pane on the right that shows the hovered or clicked row (photo or video, text, link button). On a computer the page itself doesn't scroll; on phones (≤900px) it scrolls and the item opens under its row. Top: pill tabs and the wordmark. Left edge: menu button. Bottom: a slow ticker (next show, links, email).
- **Home opening:** a black-and-white cymatics sand screen with "pause.dxa" that closes into the dark panel. It plays when someone arrives from outside the site (or with `?intro`); click, key or scroll skips it. Home also has "press to listen" (velvet loop) and "press to watch live set" (Omnivoid ed.005 in a small YouTube player, bottom right). On every page the right side keeps the last hovered row; Home's upcoming shows never change it. Features, Noctambule and Celestial Awe open in the same corner player (`yt:` on an item).
- **Editable text lives in `content/site.json`**, and the **performances list in `content/gigs.json`** (newest first). Each page definition in `PAGES` in `site.js` reads them. Some text is still written in `site.js` (features, sets, remixes, collaborations Noctambule and Celestial Awe, the elements of the performance on About, Work with us photos); edit it there. Formatting in the JSON: `*word*` = italic, `**word**` = bold.
- **Performances:** a show counts as upcoming automatically if its date is today or later. Optional `image` (a file name in `assets/`) shows that picture whole; with no image the date is shown in big letters. Never add stand-in photos to shows.
- Sahitya and Harsh also edit the two JSON files without Claude, through **Pages CMS** (https://app.pagescms.org, signed in with the pausedxa GitHub account). Its form layout is defined in `.pages.yml`. Some fields there belong to the old single page and are no longer shown.
- Lists in `site.js`: `NAV` (tabs), `TRACKS` (SoundCloud tracks, names lowercase).
- The old single-page site is archived in git (commit 5704e0d) and locally in `iterations/iteration-44-single-page/`.
- To preview, run `python3 -m http.server 8765` in this folder and open http://127.0.0.1:8765. After changing `site.js` or `style.css`, bump the `?v=` number in all eight HTML files so browsers load the new version.

## Rules (agreed by Sahitya and Harsh)
- **"pause.dxa" is always lowercase**, everywhere, even inside uppercase labels. Use the `.brand` class, which sets `text-transform:none`.
- **Tone:** simple, professional, artistic and realistic. No hype or boasting, no stat counters, no lines like "24 cities, one drone". Use short factual sentences and plain headings.
- **Dhrupad:** describe it respectfully and accurately. Spell it "alaap", not "ālāp", because the headline font renders ā badly. Hedge anything uncertain about the tradition.
- **No flag emojis.** Don't use emojis as icons generally; use photos instead.
- **No links** to Sahitya's or Harsh's personal Instagram profiles. Link only the pause.dxa accounts.
- **No photos showing identifiable strangers' faces**, especially audience members lying down at immersions. Prefer photos of the two of them, instruments, venues or cymatics.
- **Contact is email only:** pause.dxa@gmail.com. Never add phone numbers.
- **Journey map:** Harsh removed the map from the site on 24 Dec 2026. If it comes back, use the existing illustrated image `assets/journey-map-2026.jpg` (not a generated or live map).
- **Design:** palette ink #1d1e1c, paper #f4f3f0, Pigeon grey #898b86; **white instead of the neon Acid Lime** (Harsh, 24 Dec 2026). Font Hanken Grotesk, with Fraunces only for the opening wordmark. Calm pace (slow motion, no tilts). Email always lowercase. For bigger design changes, show options side by side before changing anything.
- **Images:** download them into `assets/` rather than linking to Instagram, because Instagram image links expire. Resize large photos to about 1600px and save them as JPG at about 80% quality.

## Publishing
1. **Before editing,** get the latest version with `git pull`, since two people (and Pages CMS) edit this site.
2. **Make the change,** check it in a browser preview, and make sure every image the page uses exists in `assets/`.
3. **Commit** with a short, clear message, then `git push` to `main`.
4. **Wait for GitHub Pages** to finish building, about a minute, and check the live site.
5. **Tell the person** what changed, and that they may need Cmd + Shift + R to see it.

Every published version is kept in the git history, so anything can be rolled back.

## Things to remember
- Upcoming shows are worked out from the dates in `gigs.json`, so nothing needs switching off after a show. Old "upcoming" words in a subtitle are hidden automatically, but it's cleaner to remove them.
- Kalabhumi Music Studio (2 Jan 2027) is waiting for its KM studio logo from Harsh.
- The `desk/` folder is a separate internal tool (the pause desk), built in another session. Don't change it as part of website work.

## Domain
- **pausedxa.in** is registered at GoDaddy. DNS has four A records for `@` (185.199.108–111.153) and `www` CNAME → pausedxa.github.io. The `CNAME` file in this repo must stay (it holds `pausedxa.in`). HTTPS is enforced in the GitHub Pages settings. og:url and og:image use https://pausedxa.in/.
