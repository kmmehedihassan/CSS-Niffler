<p align="center">
  <img src="assets/img/niffler.png" alt="CSS Niffler" width="140">
</p>

<h1 align="center">CSS Niffler</h1>

<p align="center">
  Learn CSS <b>Flexbox</b>, <b>Grid</b>, <b>Positioning</b> and <b>Transforms</b> by helping a gold-loving niffler collect coins.<br>
  <a href="https://kmmehedihassan.github.io/CSS-Niffler/"><b>▶ Play it live</b></a>
</p>

<p align="center">
  <img src="assets/screenshots/home.webp" alt="Home page" width="900">
</p>

## About

CSS Niffler is a browser game for learning CSS. Each level shows a pond with numbered gold coins.
You write real CSS in the editor, the nifflers move as you type, and the level is solved when every niffler sits on the coin with its number.
There is also a **CSS Lab** with visual generators and a live HTML/CSS playground.

## Features

| | |
|---|---|
| 🎮 **39 levels in 4 topics** | Flexbox (14), Grid (10), Positioning (7) and Transforms (8) |
| 🎨 **CSS Lab** | Gradient maker, box-shadow builder, blob shaper and animation studio, each with one-click "Copy CSS" |
| 🧪 **Live playground** | Edit HTML and CSS side by side with a live preview and ready-made examples (glass card, neon button, spinner, 3D flip card, navbar, gallery) |
| ⚡ **Live preview** | The board updates on every keystroke |
| 👤 **Accounts** | Register, log in, log out and edit your profile |
| 📈 **Progress tracking** | Solved levels and progress bars for each topic on your profile |
| 💬 **Feedback & contact** | Feedback box on the profile and a contact form |
| 📱 **Responsive** | Works on phones, tablets and desktops |

## Screenshots

### Flexbox levels
<img src="assets/screenshots/game-flexbox.webp" alt="Flexbox level" width="900">

### Grid levels
<img src="assets/screenshots/game-grid.webp" alt="Grid level" width="900">

### Positioning levels
<img src="assets/screenshots/game-position.webp" alt="Positioning level" width="900">

### Transform levels
<img src="assets/screenshots/game-transform.webp" alt="Transform level" width="900">

### CSS Lab: blob shaper
<img src="assets/screenshots/lab-shape.webp" alt="CSS Lab blob shaper" width="900">

### CSS Lab: animation studio
<img src="assets/screenshots/lab-animation.webp" alt="CSS Lab animation studio" width="900">

### CSS Lab: live playground
<img src="assets/screenshots/lab-playground.webp" alt="CSS Lab playground" width="900">

### Choose a topic
<img src="assets/screenshots/games.webp" alt="Topic chooser" width="900">

### Profile and progress
<img src="assets/screenshots/profile.webp" alt="Profile page" width="900">

### Login
<img src="assets/screenshots/login.webp" alt="Login page" width="900">

### About the team
<img src="assets/screenshots/about.webp" alt="About page" width="900">

### On mobile
<p>
  <img src="assets/screenshots/mobile-home.webp" alt="Mobile home" width="260">
  <img src="assets/screenshots/mobile-game.webp" alt="Mobile game" width="260">
  <img src="assets/screenshots/mobile-contact.webp" alt="Mobile contact" width="260">
</p>

## Tech stack

Plain **HTML**, **CSS** and **JavaScript**, with no frameworks and no build step.
Accounts, progress and feedback are saved in the browser with `localStorage`, so the site runs on free static hosting.

## Project structure

```
├── index.html          Home
├── games.html          Topic and level chooser
├── play.html           Game
├── lab.html            CSS Lab (generators and playground)
├── about.html          About the project and team
├── contact.html        Contact form
├── login.html          Login
├── register.html       Register
├── profile.html        Profile, progress and feedback
├── assets/
│   ├── css/style.css
│   ├── js/
│   │   ├── app.js      Storage, accounts, progress, header and footer
│   │   ├── levels.js   Level data
│   │   ├── game.js     Game engine
│   │   ├── topics.js   Topic cards
│   │   ├── profile.js  Profile page
│   │   └── lab.js      CSS Lab tools
│   ├── img/            Site images
│   └── screenshots/    README images (not deployed)
└── .github/workflows/pages.yml   Deploys to GitHub Pages
```

## Run locally

```bash
git clone https://github.com/kmmehedihassan/css-niffler.git
```

```bash
cd css-niffler && python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deploy

Every push to `master` publishes the site to GitHub Pages through the included workflow.
One-time setup: **Settings → Pages → Source: GitHub Actions**.

## Team

Made by **Team El-Mayarah** (Rifa, Mehedi, Eleen and Lamia), CSE, Islamic University of Technology.
