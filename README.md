# Schatten werfen

Website for the book *Schatten werfen* by Markus Schatzl (Furniture Culture Publishing, Munich 2026, ISBN 978-3-912806-04-5).

Canonical site: https://schatzl.work/

https://schatzl.github.io/ is a copy that forwards visitors to the canonical site.

## Structure

The repository root is the complete static site and can be copied 1:1 to any webspace.

```
index.html             start page (German and English, switch via ?lang=en)
imprint.html           imprint
privacy.html           privacy statement
favicon.svg            source of the icon
favicon.ico, favicon-192.png, apple-touch-icon.png   rendered from favicon.svg
.nojekyll              serves the files as they are, without Jekyll
assets/css/site.css
assets/js/canonical-host.js   forwards schatzl.github.io to schatzl.work
assets/js/lang.js      language switch, stores nothing on the visitor's device
assets/js/fonts.js     loads the display typeface
assets/fonts/          self-hosted fonts
assets/images/preview.png   preview image for link sharing
downloads/             excerpt of the book as PDF
robots.txt             allows the excerpt, blocks all other files in downloads/
```

## Deployment

The server for schatzl.work holds a clone of this repository. To update the site, run `git pull --ff-only` there.

GitHub Pages also publishes the branch `main` from the repository root. `assets/js/canonical-host.js` forwards visitors of that copy to the same page on schatzl.work.

To move the site to another webspace, upload all files except `README.md` and `.nojekyll` unchanged. All paths are relative. When the host changes, update the hosting section in `privacy.html`, the canonical and Open Graph URLs in `index.html` and the target in `assets/js/canonical-host.js`.

## Fonts

- Display typeface: licensed to the author, not for reuse.
- Source Serif 4 (Adobe): SIL Open Font License, see `assets/fonts/OFL-source-serif-4.txt`.

## Rights

© 2026 Furniture Culture Publishing, Munich, for text and cover design. All rights reserved. The use of the work for text and data mining within the meaning of Section 44b UrhG is expressly reserved.
