DailyDoggos — Packaged website

This folder contains the DailyDoggos static site ready to upload to GitHub Pages or push to a repository.

Included:
- index.html
- data.js
- game.html
- photo/ (empty) — place `lizi.jpg` here

Important:
- The profile photo uses `photo/lizi.jpg`. Copy the original image from your workspace `photo/lizi.jpg` into this folder before publishing.
  Example (PowerShell):

  Copy-Item "F:\上学上学上学\DOG\photo\lizi.jpg" -Destination "F:\上学上学上学\DOG\daily-doggos-package\photo\lizi.jpg"

To publish to GitHub (quick steps):
1. `cd` to the package folder

```powershell
cd "F:\上学上学上学\DOG\daily-doggos-package"
```

2. Initialize a git repo, commit and push (replace `<remote-url>` with your GitHub repo URL):

```powershell
git init
git add .
git commit -m "Initial DailyDoggos site"
git branch -M main
git remote add origin <remote-url>
git push -u origin main
```

Preview locally:
- Open `index.html` in a browser (double-click or `Start-Process index.html` in PowerShell).

If you want, I can also:
- Copy the `lizi.jpg` into the package for you (requires permission to read binary files). 
- Create a ready `.zip` archive of this package.
- Initialize the git repo and push to your GitHub (if you provide the remote URL and credentials).
