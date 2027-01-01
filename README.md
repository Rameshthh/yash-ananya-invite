# Yash & Ananya: wedding invitation

A plain website with no build step. `index.html` is the page.

- **Words, dates, venues, phone numbers:** `js/content.js`. If a date or time changes, also change `start`/`end` there and the matching file in `assets/cal/`.
- **Song:** `song` in `js/content.js` (YouTube id and start second). `assets/music.mp3` is the backup tune when YouTube can't play.
- **Couple pictures:** `assets/path.webp`, `mehndi.webp`, `cocktail.webp`, `wedding.webp`.
- **Logo:** `assets/logo.webp`. **WhatsApp preview picture:** `assets/share.jpg`.
- **Greeting a guest by name:** add `?to=Sharma%20Family` to the link.

## Publish with GitHub Pages
Settings > Pages > Deploy from a branch > `main`, folder `/ (root)`.
Live address: https://rameshthh.github.io/yash-ananya-invite/
