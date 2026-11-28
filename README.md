# Visit Pensacola (GitHub Pages version)

Same site as the local version, but it needs **no Python and no server**.
`assets/store.js` does the job `server.py` + `local.db` used to do, saving data in the visitor's browser.

## Put it online (GitHub Pages)
1. Create a new repository on github.com (public, e.g. `visit-pensacola`).
2. Upload **everything in this folder** (index.html, assets/, .nojekyll, etc.) to the repo root.
   Tip: on the repo page choose **Add file > Upload files**, drag the contents in, and commit.
3. Repo **Settings > Pages**. Under "Build and deployment" set Source to **Deploy from a branch**,
   Branch **main**, folder **/ (root)**, then Save.
4. After about a minute your site is at `https://YOUR-USERNAME.github.io/visit-pensacola/`.

To test on your own computer first: open a terminal in this folder and run `python3 -m http.server 8000`,
then go to http://localhost:8000. (Opening index.html by double-click can block logins.)

## What gets saved, and where
| Thing | Saved in | Who can see it |
|---|---|---|
| Accounts, passwords (hashed), points, streaks | visitor's browser | only that browser |
| Favorites, itinerary, support tickets | visitor's browser | only that browser |
| Admin edits to events, uploaded photos, ticket replies | **your** browser | only you, on that device |
| The event list everyone sees | `SEED_EVENTS` in `assets/store.js` | everyone |

**Admin login:** username `ConnorLemaster` + your password, then open `/admin.html`.
The old "first signup becomes admin" rule was removed so visitors can't make themselves admin.

## Changing things for EVERYONE
- **Events:** edit the `SEED_EVENTS` list at the top of `assets/store.js`, then raise `SEED_VERSION` by 1
  (1 -> 2). Visitors get any new events the next time they load the site. Their own data is untouched.
- **Places** (restaurants, hotels...): edit the `DATA` list at the top of `assets/app.js`.
- **Photos:** add `.jpg` files to `assets/img/` using the names in `assets/img/PHOTO-NAMES.txt`.
  (Photos uploaded through the Admin > Photos tab only show in your own browser.)

## Limits to know about
- Clearing browser data (or switching phone/computer) wipes a visitor's account and favorites.
- Browsers allow roughly 5 MB of saved data, so only a handful of admin-uploaded photos fit.
- There is no real security. Anyone can edit their own browser's data, and the admin check only
  protects your own browser. That's fine for a demo, not for real customer accounts.

## Going further (real shared accounts / tickets)
If you want visitors' tickets to reach you, or accounts that work on any device, you need a hosted
backend (for example Supabase or Firebase). Only the `api()` function in `assets/app.js` would need to change.
