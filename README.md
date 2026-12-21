# VinuUpdates — VS Code Website Project

Created by **Vinayak Bommakanti © 2026–2029**

JNTUH student updates website with:
- Results and results with marks format
- Subjects and syllabus sections
- Hall ticket number decoder
- Regulations **R25, R22, R18**
- BTech, BPharmacy, MBA, MCA, MTech, MPharmacy, PharmD
- Previous question papers and exam timetables sections
- Black background, white letters
- Search and filter using JavaScript

> Student-made website for education purpose. **Not official JNTUH.** Always confirm results on the official JNTUH portal.

---

## 1. Folder Structure

```text
VinuUpdates/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── app.js
├── app.py
├── requirements.txt
├── .gitignore
└── README.md
```

## 2. Create Folder on Laptop

### Windows
Open Command Prompt / PowerShell and enter:

```powershell
cd Desktop
mkdir VinuUpdates
cd VinuUpdates
mkdir css
mkdir js
code .
```

`code .` opens this folder in **Visual Studio Code (VS Code)**.

### Mac / Linux
Open Terminal and enter:

```bash
cd ~/Desktop
mkdir VinuUpdates
cd VinuUpdates
mkdir css js
code .
```

If `code .` does not work, open VS Code manually:
**File → Open Folder → select VinuUpdates folder**.

Then copy these project files into the folder:
- `index.html`
- `css/style.css`
- `js/app.js`
- `app.py`
- `requirements.txt`
- `.gitignore`
- `README.md`

## 3. Install Python

Check Python:

```bash
python --version
```

or

```bash
python3 --version
```

If Python is not installed, download from https://www.python.org/downloads/
On Windows, tick **Add Python to PATH** during installation.

## 4. Run Website with Python

Open VS Code Terminal:
**Terminal → New Terminal**

Enter commands one by one:

```bash
pip install -r requirements.txt
python app.py
```

If `python` does not work, try:

```bash
pip3 install -r requirements.txt
python3 app.py
```

Then open Chrome and paste:

```text
http://127.0.0.1:5000
```

To stop server, press:

```text
Ctrl + C
```

## 5. Run Without Python (Simple)

You can also double-click `index.html`, or in VS Code install **Live Server** extension and click **Go Live**.

Python method is better for learning backend development.

## 6. Edit Code in VS Code

- Change website text: `index.html`
- Change colours/design: `css/style.css`
- Change subjects/search/decoder: `js/app.js`
- Change Python server/API: `app.py`

Save file with **Ctrl + S**, then refresh Chrome.

## 7. GitHub Upload Commands

First create a new empty repository on GitHub named:

```text
VinuUpdates
```

Do **not** tick README while creating, because this project already has README.

Then in VS Code Terminal enter:

```bash
git init
git add .
git commit -m "First commit VinuUpdates website by Vinayak Bommakanti"
git branch -M main
git remote add origin https://github.com/YOUR-GITHUB-USERNAME/VinuUpdates.git
git push -u origin main
```

Replace `YOUR-GITHUB-USERNAME` with your real GitHub username.

For next updates:

```bash
git add .
git commit -m "Update VinuUpdates website"
git push
```

## 8. GitHub Authentication Security

- Never write GitHub password, token, OTP, or secret key inside code.
- Never upload `.env` file to GitHub.
- GitHub login should happen through browser / Git Credential Manager / VS Code sign-in.
- If GitHub asks for password in terminal, use browser authentication or a personal access token through the secure prompt — do not paste token into any file.
- Keep repository private if you do not want public to see code.

## 9. Future Development Ideas

- Add real syllabus PDF links
- Add result update cards daily
- Add branch-wise subjects for CSE, ECE, EEE, Mech, Civil, AIML
- Add SGPA/CGPA calculator
- Add student login with GitHub OAuth using backend
- Deploy free using GitHub Pages, Render, Railway, or PythonAnywhere
- Buy domain later only if you want, example `www.VinuUpdatesReg.com`

---

**Producer / Developer: Vinayak Bommakanti © 2026–2029**

---

# VinuUpdates v2 — New Features & Commands

## What is new in v2
- New **V logo** for VinuUpdates (own white-V-on-black logo, triangle-inspired like modern tech logos — not the Vercel logo).
- **Subject-wise opening:** tap any subject card to open its regulation, semester, credits and syllabus units.
- **Results with credits & marks:** internal, external, total, credits, grade, PASS/FAIL format for BTech, MTech, BPharmacy, MPharmacy, MBA, MCA, PharmD (sample table labelled SAMPLE — real results only on official portals).
- **Hall ticket & marks memo:** Name, Father Name, Hall Ticket No, Batch Year, Course/Branch, Regulation/Semester + subject marks. Typed details stay in the browser only — nothing is sent or saved.
- **Updates / timetables / notifications** section with official links.
- **School SSC, Intermediate, Diploma (Telangana)** results + syllabus sections with official board links:
  - SSC: https://bse.telangana.gov.in and https://results.bse.telangana.gov.in
  - Intermediate: https://tgbie.cgg.gov.in and https://results.cgg.gov.in
  - Diploma SBTET: https://sbtet.telangana.gov.in
- **Autonomous vs Non-Autonomous** colleges explanation: autonomous = college exam cell/website; non-autonomous = JNTUH portal https://results.jntuh.ac.in

## Run on laptop (VS Code / CMD)
```cmd
cd Downloads\VinuUpdates-VSCode-Code\VinuUpdates
pip install -r requirements.txt
python app.py
```
Open in Chrome address bar: `http://127.0.0.1:5000`
Stop server: press `Ctrl + C` in CMD.

Or open only the website files: double-click `index.html`.

## Update code on GitHub (after editing files)
Your repo: https://github.com/VinuUpdates/VinuUpdates
```cmd
git add .
git commit -m "VinuUpdates v2 subjects marks memo school inter diploma"
git push
```
GitHub Pages live site (HTML/CSS/JS): https://vinuupdates.github.io/VinuUpdates/
Settings → Pages → Deploy from a branch → `main` → `/(root)` → Save. Wait 2–3 minutes after push.
Note: GitHub Pages cannot run Python `app.py`; Python runs on your laptop only.

## Deploy on Vercel (free, static website)
Install Node.js first from nodejs.org, then in CMD inside the VinuUpdates folder:
```cmd
npm i -g vercel
vercel login
vercel
vercel --prod
```
- `vercel` = first deploy (answer questions: link to your account, project name `vinuupdates`, root directory `./`).
- `vercel --prod` = publish final production link.
- For later updates: edit files, then run `vercel --prod` again, or connect the GitHub repo in Vercel dashboard for auto-deploy on every `git push`.
- This deploys the HTML/CSS/JS website. Flask `app.py` is for local laptop running.

## Security rules
- Never put GitHub/Vercel password, token, OTP or secret key in code, README or chat.
- Login only through official browser windows.
- Student name / father name / hall ticket typed on the website stays in that browser — this code does not collect or store it.
