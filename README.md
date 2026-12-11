# 🌴 Visit Pensacola

A tourism guide website for Pensacola, Florida: events, things to do, places to stay, food and shopping, plus a personal trip planner with accounts, favorites, an itinerary, and a rewards check-in.

It's a plain HTML, CSS and JavaScript site with **no build step and no server**, so it runs free on GitHub Pages.

> **Live site:** `https://YOUR-USERNAME.github.io/YOUR-REPO/` (replace after you turn on Pages)

> **Disclaimer:** This is an independent demo guide. It is not affiliated with any government or official tourism organization. Business info and event dates must be verified with each business or organizer.

---

## Features

**For visitors**
- **7 tabs:** Home, Things to Do, Places to Stay, Eat & Shop, History, About Pensacola, My Trip
- **Events:** Coming up, Every year, and Past views, with websites and photos
- **Everyday things to do:** beaches, parks, history, music and nightlife
- **History** (its own tab):
  - **Timeline:** searchable, with era filters, from the first peoples to Hurricane Sally
  - **Five Flags:** Spain, France, Britain, the Confederacy and the U.S., with dates and where to see each one
  - **What shaped Pensacola:** the harbor, the Navy, pine and snapper, many cultures, the sand, storms, and learning and the arts, each with "how it began," "today," and places to visit
  - **History passport:** check off historic sites as you visit (saved on the device, no login needed)
  - **Quiz:** eight questions with explanations and a saved best score
- **"Did you know?"** box on the home page with a new history fact on every click
- **About Pensacola** (its own tab): overview and quick facts, culture and heritage, and visitor basics with trip ideas that link to real places
- **Search and filter** across food, shopping and lodging
- **My Trip** (log in to use):
  - ♥ **Saved** places
  - 🗓️ **Itinerary** builder you can reorder and print
  - ⭐ **Rewards:** daily check-in with points and streak bonuses
  - 💬 **Help:** send a question and read replies
- Mobile-friendly layout with a bottom tab bar, keyboard navigation, and reduced-motion support

**For the admin** (`/admin.html`)
- **Tickets:** read and answer visitor questions
- **Accounts:** view accounts, promote or remove them
- **Events:** add, edit, publish/unpublish, delete, with photo upload
- **Photos:** upload a real photo for any place

---

## How it works

GitHub Pages only serves static files, so there is no Python or database behind this site. Instead, `store.js` acts as the backend and saves data in the visitor's own browser (`localStorage`). The pages call the same `api()` function as before, so the design and features are unchanged.

| Data | Saved in | Visible to |
|---|---|---|
| Accounts, hashed passwords, points, streaks | the visitor's browser | only that browser |
| Favorites, itinerary, support tickets | the visitor's browser | only that browser |
| Admin edits to events, uploaded photos, replies | the admin's browser | only that browser |
| The shared event list | `SEED_EVENTS` in `js/store.js` | everyone |

---

## Project structure

Everything lives in one flat folder, so it uploads to GitHub with a simple drag and drop (no sub-folders to get wrong).

```
index.html                  Home
things-to-do.html           Events + everyday things to do
history.html                History: timeline, Five Flags, what shaped Pensacola, passport, quiz
about-pensacola.html        About Pensacola: overview, culture, visit basics
places-to-stay.html         Lodging
food-and-drink.html         Food & Drink + Shopping
plan-your-trip.html         My Trip (plan, saved, itinerary, rewards, help)
login.html, signup.html     Accounts
admin.html                  Admin panel
privacy.html, terms.html    Legal pages
check.html                  Site check: shows which files are missing or out of date
events.html, explore.html, shopping.html, favorites.html,
my-itinerary.html, rewards.html, support.html     Old links that redirect to the tabs above
.nojekyll                   Tells GitHub Pages to serve the files as-is

css/
  style.css                 Styles
js/
  app.js                    Pages, listings, event date logic, and the DATA list of places
  history.js                History tab (flags, forces, passport, quiz, home fact box)
  store.js                  Browser backend + shared event list
  admin.js                  Admin panel
images/
  *.jpg                     Photos
  PHOTO-NAMES.txt           What each photo file should be called
```

The `.html` pages stay in the main folder so every page URL (and `index.html`) works on GitHub Pages. Keep the three folders exactly as named; the pages look for `css/`, `js/` and `images/`.

---

## How events follow today's date

Events are judged against the visitor's own date every time the page loads:

- **Coming up:** events with a confirmed date that hasn't ended yet (including "Happening now"), plus yearly events expected in the next 90 days.
- **Annual:** every yearly event, in calendar order. If this year's date has passed, the card shows the next expected month and is tagged **Dates to be confirmed**.
- **Past:** events that already ended. One-time events stay as history. Yearly events appear only if they ended this year or in the last 120 days, so old placeholder dates are never shown as past events.

To confirm a yearly event's new date, edit it in `SEED_EVENTS` (see below) with the real dates.

---

## Run it locally

Any simple static server works. With Python installed:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

Don't open `index.html` by double-clicking it. Browsers can block logins on `file://` pages.

---

## Deploy to GitHub Pages

1. Create a repository and upload **all** the files (select everything in the unzipped folder and drag it onto the *Upload files* page). Keep `.nojekyll` if your computer shows hidden files.
2. Go to **Settings → Pages**.
3. Under *Build and deployment*, choose **Deploy from a branch**, select **main** and **/ (root)**, then **Save**.
4. Wait about a minute, then visit `https://YOUR-USERNAME.github.io/YOUR-REPO/`.

---

## Customizing

| To change... | Edit... |
|---|---|
| Events everyone sees | The `SEED_EVENTS` list at the top of `js/store.js`, then raise `SEED_VERSION` by 1 |
| Restaurants, hotels, attractions, shops | The `DATA` list at the top of `js/app.js` (`u:` is the website) |
| Timeline and facts | `HIST_FACTS` and `HIST_TIMELINE` in `js/app.js` |
| Five Flags, "What shaped Pensacola," passport stops, quiz | `FLAGS`, `FORCES`, `PASSPORT` and `QUIZ` at the top of `js/history.js` |
| About page text | `HIST_TRIPS` and the `aboutOverview`, `aboutCulture` and `aboutVisit` functions near the bottom of `js/app.js` |
| Photos | Add `.jpg` files to the `images/` folder using the names in `images/PHOTO-NAMES.txt` |
| Colors and layout | `css/style.css` (the "v4" block at the bottom controls the current look) |
| Page text | Edit the `.html` files directly |

**Admin access:** the built-in admin account is defined by `SEED_ADMIN` in `store.js` (only a salted password hash is stored). Log in on `login.html`, then open `/admin.html`.

---

## Troubleshooting

If a page looks broken, open `your-site-address/check.html`. It lists every file and flags any that are **missing** or **out of date**, which is the usual cause (for example, only some files got uploaded). Re-upload the flagged files, wait a minute, and hard refresh (Ctrl+Shift+R).

The pages load `style.css`, `store.js`, `app.js` and `admin.js` with a version tag (`?v=9`) so browsers never mix old and new copies. If you change those files later, you can raise the number (for example to `?v=10`) in the `.html` files and in `check.html`.

---

## Limitations

- **Data is per browser.** Clearing site data or switching devices removes a visitor's account and favorites.
- **Support tickets stay in the visitor's browser,** so the site owner can't receive them.
- **Admin edits only show in the admin's own browser.** Use the customizing steps above to publish changes to everyone.
- **Storage is about 5 MB** per browser, so only a few admin-uploaded photos fit.
- **There is no real security.** Anyone can edit their own browser's data. This is fine for a demo but not for real customer accounts.

---

## Roadmap ideas

- Move accounts, tickets, and events to a hosted backend (such as Supabase or Firebase) for shared data across devices. Only the `api()` function in `app.js` needs to change.
- Compress the largest photos for faster loading.
- Add real business photos and verified links where the site still shows "Sample photo" or "Find website."

---

## License

Add a license before sharing widely (for example MIT for the code). Photos in the repo may have their own usage terms. Only publish photos you own or are licensed to use.
