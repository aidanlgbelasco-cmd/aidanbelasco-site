# AidanBelasco.com

The website for Aidan Belasco: Watch, Shop and Book.

Plain HTML, CSS and JavaScript. No build step.

- Settings (shop address, Cal.com booking link, phone, products, short films): `js/config.js`
- `book.html` is the Book tab (its calendar reads open times from Cal.com; picking a time opens Cal's booking form); `hire.html` only redirects old links to it
- After changing `css/site.css`, `js/site.js` or `js/config.js`, bump the `?v=` tag on their links in every page (book, index, shop, watch) so phones load the new files instead of an old saved copy
- `ufo/` is the game Get the Shot (aidanbelasco.com/ufo). Hidden on purpose: no page links to it and search engines are told to skip it
- `emily/` is the game Save Princess Emily (aidanbelasco.com/emily). Hidden on purpose, like `ufo/`
- Watch page videos: `js/videos.js`, rewritten daily by `tools/update_videos.py`

## Where the master copy lives

This GitHub repository (`aidanlgbelasco-cmd/aidanbelasco-site`) is the master copy.
The folder `ABHQ/00 HQ/Website/site` on the Mac is a backup and can fall behind:
the daily job commits here, and `.github/workflows/update-videos.yml` exists only here.
Start every edit from a fresh copy of this repository, never by uploading the ABHQ folder over it.

`CNAME` must stay in the repository root with `aidanbelasco.com` in it, or the domain disconnects.
The Shopify store lives at shop.aidanbelasco.com (DNS is managed in Shopify).
