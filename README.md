# CSS Niffler

Learn CSS **Flexbox** and **Grid** by helping a gold-loving niffler collect coins.

**Live site:** https://kmmehedihassan.github.io/css-niffler/

## Features

- **24 playable levels**: 14 Flexbox and 10 Grid. The board updates live as you type CSS, and a level is solved when every niffler sits on its numbered coin.
- **Accounts**: register, log in and log out. You can edit your name and phone on the profile page.
- **Profile**: avatar, account details, Flexbox and Grid progress bars, links to every level, a progress reset, and a feedback box.
- **Guest play**: progress is kept while you play as a guest and is merged into your account when you log in.
- **Pages**: Home, Games, About and Contact. Every page is responsive from phone to desktop.

It is a static site (HTML, CSS and vanilla JavaScript), so it runs free on GitHub Pages with no server or database.
Accounts, progress and feedback are stored in the visitor's browser (`localStorage`).

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Deploying (free)

The workflow in `.github/workflows/pages.yml` publishes the site to GitHub Pages on every push to `master`.
One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
(Alternatively choose **Deploy from a branch → master / (root)**, which works too.)

## Project structure

```
index.html  games.html  play.html  about.html  contact.html
login.html  register.html  profile.html
assets/css/style.css
assets/js/app.js       storage, accounts, progress, header/footer
assets/js/levels.js    level data
assets/js/game.js      game engine
assets/js/topics.js    topic cards
assets/js/profile.js   profile page
assets/img/            optimized images
css niffler/           original PHP + MySQL version (needs XAMPP)
```

Made by Team El-Mayarah, IUT CSE.
