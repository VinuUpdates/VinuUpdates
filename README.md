# VinuUpdates v4 — VS Code Website Project

Created by **Vinayak Bommakanti © 2026–2029**

Student-made JNTUH / School SSC / Intermediate / Diploma updates website.
**Not official JNTUH, BSE, TGBIE or SBTET.** Always confirm results, syllabus
and timetables on official portals / your college.

- Live website (GitHub Pages): https://vinuupdates.github.io/VinuUpdates/
- GitHub code: https://github.com/VinuUpdates/VinuUpdates
- Black background, white letters, own white-V-on-black VinuUpdates logo.

---

## What is new in v4 (26 Dec 2026)

### 1. Logo big problem FIXED
Logo sizes are now fixed small everywhere, with width/height in the HTML
and max-width/max-height in CSS, so the logo can never come big on
GitHub Pages / phone:
- Top header logo: 40px (36px on phone)
- Hero (main) logo: 72px (56px on phone)
- Footer logo: 32px
- App icons (192/512) are only for Add to Home Screen, never shown big in page.

### 2. 🔔 JNTUH Results Announced — automatic check
New section at the top of the website:
- **Latest Announced Results** — real announcements from the official
  JNTUH results portal, with date, NEW badge (last 7 days) and
  "Check on Official Portal" button.
- **Upcoming / Watching** — e.g. BTech 4-1 (Nov/Dec 2026) Regular:
  "Waiting — not announced yet." No date is promised.
- **Last checked** time is shown on the website.

How it works (real automation, not fake):
- `scripts/check_jntuh_results.py` reads the official portal
  announcements page and updates `data/results.json`.
- `.github/workflows/check-jntuh-results.yml` runs it automatically
  **every 6 hours** on GitHub and commits only if a new result came.
- GitHub Pages then shows the new announcement on VinuUpdates.
- Honest limit: announcement shows after the next 6-hour check, not
  instantly. Always confirm marks on https://results.jntuh.ac.in
- If the portal cannot be reached, old data stays — nothing is invented.

### Update your GitHub website to v4 — one by one
1. Download and extract `VinuUpdates-VSCode-Code-v4.zip`.
2. Open extracted `VinuUpdates-v4` folder. Copy **everything inside it**.
   IMPORTANT: also copy the hidden **`.github`** folder — if you do not
   see it, in File Explorer tick View → Show → Hidden items.
3. Paste into your old laptop **VinuUpdates** repo folder → Replace.
4. Open that folder in VS Code → Terminal → New Terminal, one by one:

```
git add .
```

```
git commit -m "VinuUpdates v4 small logo JNTUH results announced auto check"
```

```
git push
```

5. Wait 2–3 minutes. Open https://vinuupdates.github.io/VinuUpdates/
   in Chrome address bar. Logo will be small, 🔔 section at top.

### Turn ON automatic results check — one time only
1. Open https://github.com/VinuUpdates/VinuUpdates in Chrome.
2. Click **Settings** → **Actions** → **General**.
3. Scroll to **Workflow permissions** → select
   **Read and write permissions** → **Save**.
4. Click **Actions** tab → **Check JNTUH Results Announced** →
   **Run workflow** → **Run workflow** (green button).
5. Wait 1 minute. Green tick = working. After that it runs
   automatically every 6 hours. No password/token needed.

### Run on laptop
```
pip install -r requirements.txt
python app.py
```
Open http://127.0.0.1:5000 — Python runs on laptop only;
GitHub Pages serves HTML/CSS/JS + data/results.json.

New v4 files: `data/results.json`, `scripts/check_jntuh_results.py`,
`.github/workflows/check-jntuh-results.yml`.

---

## What was new in v3

1. **Global search** — type subject / course / regulation (e.g. Machine
   Learning, R22, SSC); matching subjects and sections show live, tap to open.
2. **Branch + semester filter** — course tabs plus a Semester dropdown.
   CSE (AI & ML) and BPharmacy subject lists are shown; other branches /
   MTech / MCA / MBA / MPharmacy / PharmD honestly link out to the official
   syllabus instead of showing a copied list.
3. **Favourites ⭐** — tap ☆ on any subject. Saved in your browser only.
4. **Recently Viewed** — last subjects you opened, browser only.
5. **Share buttons** — Copy Website Link + Share on WhatsApp.
6. **PWA / Add to Home Screen** — `manifest.json` + `sw.js` + icons.
   Opens like an app; pages already opened work offline. Relative paths,
   so it works on GitHub Pages under `/VinuUpdates/`.
7. **Large Text toggle (A+)** — easy reading, choice saved in browser.
8. **Mobile bottom navigation** — Home, Subjects, Results, Memo, More.
9. **Back-to-top button.**
10. **Updates category filter** — All / Results / Timetables /
    Notifications / Papers, with a dated snapshot note (not live alerts).
11. **Print-friendly memo** — Print / Save PDF prints only the memo.

Kept from v2: subject-wise syllabus, results with internal / external /
total / credits / grade / PASS-FAIL (SAMPLE table clearly labelled, real
results only on official portals), hall-ticket memo (name, father name,
batch year — browser only, nothing collected), hall-ticket decoder,
timetables, Telangana School / Intermediate / Diploma official links,
Autonomous vs Non-Autonomous guidance.

There is **no SGPA/CGPA calculator / calculation bar** in this website.

---

## Folder structure

```
VinuUpdates-v4/
├── index.html
├── manifest.json
├── sw.js
├── css/
│   └── style.css
├── js/
│   └── app.js
├── icons/
│   ├── icon-192.png
│   └── icon-512.png
├── app.py
├── requirements.txt
├── vercel.json
├── .gitignore
└── README.md
```

## Run on laptop (VS Code / CMD) — one by one

Open CMD inside the VinuUpdates folder, then enter one command at a time:

```
pip install -r requirements.txt
```

```
python app.py
```

Then open Chrome and paste in the address bar:

```
http://127.0.0.1:5000
```

Stop the server: press `Ctrl + C` in CMD.

Or open only the website files: double-click `index.html`.
(PWA offline / Add to Home Screen works on the live https website.)

## Update the live website with v3 — one by one

Your repo: https://github.com/VinuUpdates/VinuUpdates
Live site: https://vinuupdates.github.io/VinuUpdates/

1. Download `VinuUpdates-VSCode-Code-v3.zip` and extract it.
2. Open the extracted `VinuUpdates-v3` folder.
3. Copy **everything inside it** (index.html, manifest.json, sw.js, css,
   js, icons, app.py, requirements.txt, vercel.json, README.md).
4. Paste into your old **VinuUpdates** folder on the laptop (the folder
   you pushed to GitHub before). Choose **Replace** when Windows asks.
   Do not paste the `VinuUpdates-v3` folder itself inside — only its
   contents, so `index.html` stays at the top of your repo folder.
5. Open that VinuUpdates folder in VS Code, then Terminal → New Terminal.
6. Enter commands one by one:

```
git add .
```

```
git commit -m "VinuUpdates v3 search favourites PWA bottom navigation"
```

```
git push
```

7. Wait 2–3 minutes, then open in Chrome address bar:
   https://vinuupdates.github.io/VinuUpdates/

Note: GitHub Pages serves HTML/CSS/JS only. Python `app.py` runs on your
laptop only. Sending/receiving the ZIP changes nothing on GitHub by
itself — the live site updates only after your `git push` above.

## Deploy on Vercel (optional, free static website)

Install Node.js first from nodejs.org, then in CMD inside the folder:

```
npm i -g vercel
```

```
vercel login
```

```
vercel
```

```
vercel --prod
```

- `vercel` = first deploy (project name `vinuupdates`, root `./`).
- `vercel --prod` = publish final production link.
- Later updates: edit files, run `vercel --prod` again, or connect the
  GitHub repo in Vercel for auto-deploy on every `git push`.

## Security rules

- Never put GitHub/Vercel password, token, OTP or secret key in code,
  README or chat. Login only through official browser windows.
- Student name / father name / hall ticket typed on the website stays in
  that browser — this code does not collect, send or store it.
- Favourites, recently viewed and large-text choice are saved only in the
  visitor's own browser (localStorage).
- Real results only on official portals. This is a student-made website.

---

**Developer: Vinayak Bommakanti © 2026–2029**
