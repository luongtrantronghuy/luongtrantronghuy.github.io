# MyPortfolio

Jack Luong's personal portfolio website, live at https://luongtrantronghuy.github.io/.

It's a static site (plain HTML, CSS and JavaScript, no build step) hosted on GitHub Pages.

## Run it locally

You need a local web server: opening `index.html` straight from Finder shows only the header, home and footer, because the browser won't load the files in `sections/` from your disk.

### Option 1: Python (already installed on macOS)

From the project folder:

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000 in your browser. Press `Ctrl+C` in the terminal to stop the server.

### Option 2: VS Code Live Server

1. Install the **Live Server** extension (by Ritwick Dey).
2. Open `index.html`, right-click in the editor and choose **Open with Live Server**.

The page reloads by itself every time you save a file.

### Seeing your changes

- After editing, refresh the browser. If a CSS, JS or image change doesn't show up, do a hard refresh (`Cmd+Shift+R`).
- The "See My Resume" button asks GitHub which PDF is in `assets/PDF/` **in the pushed repo**, not on your computer. So if you swap the PDF locally, the button may point to the old file name until you push. The link written in `sections/About.html` is only used when GitHub can't be reached.

## Project layout

```
index.html            header, home, footer; loads the sections below
sections/             About, Skills, Qualification, Projects, Contact
assets/CSS/style.css  styles, including the dark theme
assets/JS/main.js     menu, skills, tabs, project pop-ups, theme toggle, resume link
assets/img/           profile and About photos
assets/PDF/           resume (keep one PDF here)
```

## Updating content

- **Resume:** replace the PDF in `assets/PDF/` (keep only one) and update the `href` on the `resume-link` button in `sections/About.html`, so the backup link matches.
- **Photos:** replace the file in `assets/img/`, then change the `?v=` tag on its link (for example to today's date) so visitors' browsers fetch the new photo. The profile photo link is in `index.html`, the About photo link in `sections/About.html`.

## Publishing

Commit and push to `main`. GitHub Pages rebuilds the site automatically, usually within a minute or two.
