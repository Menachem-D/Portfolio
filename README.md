# TaryagNotes — portfolio site

Source for the public page for **TaryagNotes**, a Torah study desk for Windows and Android. The app shows
Chumash, Shas, Rambam, Tur and Shulchan Aruch in their real structure, sets the rishonim beside the Gemara
words they explain, traces each sugya from the Gemara to the Shulchan Aruch with its machlokes laid out, and
keeps notes (ha'aros) tied to the exact place they were written on. Built with .NET + Avalonia; the library
and notes stay on the device, with no account and no cloud.

**Live site:** https://menachem-d.github.io/Portfolio/ *(GitHub Pages, served from `main`)*

## What's in here

A static site: plain HTML, CSS and JavaScript, no build step, no framework.

```
index.html          the page: hero, shelf, numbers, three chapters, the rooms, principle, status
css/style.css       all styling and motion (scroll-driven animations via animation-timeline)
js/site.js          reveal fallback, room tabs, screenshot lightbox
assets/screens/     real screenshots of the app (WebP, 1596x996), no mockups
assets/             favicon and resume PDF
```

## Screenshots

Every image is a capture of the running desktop app at 1600x1000. To refresh one, capture the app
window, crop the 2px border, and save it as WebP over the same name in `assets/screens/`.

## Copy

Everything the page says about the app should match what the app actually does. Check a claim against the
app before adding it. Counts (613 mitzvos, 2,611 sugyos, 172 klalim) come from
`TaryagNotes.ReferenceData/Sugyos/sugyos.json`.

## Local preview

Open `index.html` directly, or serve the folder (e.g. `npx serve .`).
