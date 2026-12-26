# Personal website of Xiaoqi Liu

Based on the [PRISM](https://github.com/xyjoey/PRISM) template, version 1.3.4 (MIT license).

## Preview

Install [Node.js](https://nodejs.org) 22 or later, run these commands in this folder, and open http://localhost:3000.
The first command is needed only once.

```
npm install
npm run dev
```

## Edit

The text is in `content/` (English) and `content_zh/` (Chinese). The site uses the English file if a file is missing in
`content_zh/`.

| File | Content |
|---|---|
| `config.toml` | Name, title, links, pages of co-authors, menu, date of the last update, languages |
| `about.toml`, `bio.md`, `news.toml`, `education.toml` | Home page |
| `research.md` | Research page; a new project is a new `##` section at the end |
| `publications.bib` | Papers; the comment at the top explains the fields |
| `rya.md` | Summary of Rya on the home page |
| `teaching.toml`, `cv.md` | Teaching and CV pages |

The photo, the CVs (`cv.pdf` and `cv-zh.pdf`), and all figures are in `public/`. The colors are at the top of
`src/app/globals.css`. For a site in English only, set `enabled = false` under `[i18n]` in `content/config.toml`.

## Publish

1. Create a public GitHub repository named `<username>.github.io`.
2. In the repository, open *Settings → Pages* and set *Source* to *GitHub Actions*.
3. Push this folder to the `main` branch.

The site appears at `https://<username>.github.io` after a few minutes. Every later push to `main` updates it.

## Turn on the visitor map

`npm run dev` shows an empty map. The published site has no map until these steps are done:

1. Sign up at https://www.goatcounter.com and choose a code, e.g. `abc` for `abc.goatcounter.com`.
2. On GoatCounter, click your user name, then *API*, and create a token with only the permission *Read statistics*.
3. Set `goatcounter = "abc"` and `goatcounter_token = "<the token>"` in `content/config.toml`.
4. Push the change.

The browser of each visitor reads the numbers from GoatCounter when the home page is opened, so the map is always up to
date. For this reason, the token is public. Anybody can use it to read the visit statistics and the e-mail address of
the GoatCounter account, so do not give it any other permission. An ad blocker can hide the map.
