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
