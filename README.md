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
index.html        the page: the scroll film, the feature list, the app screens, status
css/style.css      all styling (black, ivory and one gold; Cormorant Garamond, Frank Ruhl Libre, Inter)
js/film.js         the scroll film, plus the reveals and the screen tabs
mockup/            HTML/CSS reconstructions of four app screens, with placeholder data
  shell.html, today.html, learn.html, reader.html, mockup.css
assets/            favicon and resume PDF
```

## The scroll film

The top of the page is a pinned stage (`.film`, 900vh tall) that plays like a short silent film. Every frame
is computed from scroll position alone, so scrolling forward plays it and scrolling back rewinds it.

Each `.scene` carries `data-from` / `data-to`, its share of the film from 0 to 1, and fades in and out at
the edges of that range. In order:

1. A gold ת draws itself, then the title.
2. A silent-film title card.
3. A counter runs 1 → 613, then תורה · ש״ס · רמב״ם · טור · שו״ע.
4. The book. The cover opens and four leaves turn, one per chapter: Reader, Sugya, Ha'aros, Desk. The
   scroll range of each turn is in `TURNS` in `js/film.js`, and the typing on the Ha'aros page in `TYPE`.
   The chapter list beside the book checks each chapter off as its page turns, and clicking one scrolls to it.
5. The Reader screen rises into view.

To change timing, edit the `data-from` / `data-to` values together with `TURNS` and `TYPE`. To change the
copy, edit the `.pg` pages in `index.html`. Each leaf's front is the right-hand page of one chapter and its
back is the title page of the next.

## Copy

Everything the page says about the app should match what the app actually does. Check a claim against the
app before adding it.

## Local preview

Open `index.html` directly, or serve the folder (e.g. `npx serve .`) so the mockup `<iframe>`s load over
`http://`.
