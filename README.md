# Installation & Setup (Windows)

This repo contains a quick checklist to set up a basic web-dev environment on Windows:
- Git (version control)
- VS Code (editor)
- Five Server extension (Live Server alternative)
- Node.js + npm (JavaScript runtime + package manager)
- pnpm (fast package manager)

> Date: 2026-04-25

---

## Experiment files

This repo also includes a tiny webpage you can run locally:
- `index.html`
- `style.css`
- `script.js`

**Run it (Five Server):** open this folder in VS Code → right-click `index.html` → **Open with Five Server**.

---

## 1) Install Git

Download and install Git:
- https://git-scm.com/downloads

**Why Git?**
- Track changes in your code
- Collaborate with others
- Push your projects to GitHub

**Verify install (PowerShell):**
```powershell
git --version
```

---

## 2) Install Visual Studio Code

Download and install VS Code:
- https://code.visualstudio.com/

---

## 3) Install “Five Server” extension in VS Code

1. Open VS Code
2. Open Extensions (`Ctrl+Shift+X`)
3. Search for **Five Server**
4. Click **Install**

> Five Server is commonly used as an improved Live Server experience.

---

## 4) Install Node.js (includes npm)

Download and install Node.js:
- https://nodejs.org/

**What you get:**
- **Node.js**: JavaScript runtime (runs JS outside the browser)
- **npm**: Node Package Manager (installs/manages JS packages)

**Verify install (PowerShell):**
```powershell
node -v
npm -v
```

---

## 5) Install pnpm globally

In PowerShell or Command Prompt:
```powershell
npm i -g pnpm
```

**Command breakdown:**
- `npm` — Node Package Manager CLI
- `i` — short for `install`
- `-g` — install globally
- `pnpm` — performant package manager with a content-addressable store

**Verify install:**
```powershell
pnpm -v
```

---

## 6) (Windows only) Fix PowerShell execution policy if needed

If you see an execution policy error when running scripts, you can change the policy for **your user account only**.

**Option A (safer default for most dev setups):**
```powershell
Set-ExecutionPolicy RemoteSigned -Scope CurrentUser
```

**Option B (as provided in the original instructions):**
```powershell
Set-ExecutionPolicy Unrestricted -Scope CurrentUser
```

**Command breakdown:**
- `Set-ExecutionPolicy` — changes script execution policy
- `Unrestricted` — allows scripts to run (warns for internet-downloaded scripts)
- `-Scope CurrentUser` — applies only to your user

To see your current policy:
```powershell
Get-ExecutionPolicy -List
```

---

## 7) Push this repo to GitHub

1. Create a new repository on GitHub (empty repo; no README needed since we already have one)
2. Copy the repo URL (HTTPS or SSH)
3. In this folder, run:

```powershell
git init
git add -A
git commit -m "Add installation and setup guide"

git branch -M main
git remote add origin <YOUR_GITHUB_REPO_URL>
git push -u origin main
```

If you want, tell me your GitHub repo URL and whether you prefer HTTPS or SSH, and I’ll run the exact `git remote add` + `git push` commands for you.
