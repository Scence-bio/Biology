# BioGuide

200 laboratory slides in ten chapters of biology, in Kurdish, Arabic and English:
https://bioguide.biio.dev

Made by the BioNova team, students of the Biology Department of the University of Raparin.

## Changing the site

| What | Where |
|---|---|
| The slides: names, texts, kinds | `content/slides.json` |
| All other texts, in three languages | `content/site.mjs` |
| The pictures | `pictures/<chapter>/`, each three times: `<number>.webp` (at most 1800 pixels), `<number>-s.webp` (880) and `<number>-t.webp` (460) |
| Colours and layout | `src/style.css` |
| Search, large picture, test, printing | `src/app.js` |
| The pages themselves | `build.mjs` |

See the result on the computer (Node 20 or newer, nothing to install):

```bash
node build.mjs && node serve.mjs
```

It opens at http://localhost:5380. The build stops and says why when a picture, a
translation or a heading is missing.

A push to `main` builds the site and puts it online in about a minute.

## A new slide

1. Put the three sizes of the picture into `pictures/<chapter>/`.
2. Add one line to the chapter in `content/slides.json`:
   - `n`: the number, `title`: the name, `in`: the kinds it belongs to (`kinds` in `content/site.mjs`);
   - `picture`: width and height of the large picture, then of the `-s` one;
   - `source`, where a picture came from Wikimedia Commons: its page there.
   - `credit`, where the licence asks for a name (`by`, `licence`, `terms`): listed at the end of the about page;
   - `parts`: the headings with their lines. A new heading also needs its translation in `HEADINGS`.

## Addresses

The pages keep the addresses of the first version (`/histology.html`), with `/ar/` and `/en/`
before them for the other languages, and `#s5` after them for a slide. `images/` holds the
pictures under their first names, because other sites and search engines link to them.
