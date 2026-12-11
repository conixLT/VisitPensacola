/* VP_VERSION=9 */
// If anything on a page fails, say so on screen instead of leaving a blank page.
(function () {
  let shown = false;
  const show = (m) => {
    if (shown || !document.body) return;
    shown = true;
    const d = document.createElement("div");
    d.setAttribute("role", "alert");
    d.style.cssText = "position:fixed;left:0;right:0;bottom:0;z-index:99;background:#7a1f1f;color:#fff;padding:.7rem 1rem;font:14px/1.4 system-ui,sans-serif";
    d.innerHTML = "This page hit a problem (" + String(m).replace(/[<>&]/g, "") + "). Try a hard refresh (Ctrl+Shift+R). If it keeps happening, open <a href=\"check.html\" style=\"color:#fff\">check.html</a> to see which site files are missing or out of date.";
    document.body.append(d);
  };
  window.vpFail = show;
  addEventListener("error", (e) => show(e.message || "script error"));
  addEventListener("unhandledrejection", (e) => show((e.reason && e.reason.message) || e.reason));
})();
// The 5 visitor tabs. (Admins also get an "Admin" link in the top-right account area.)
const NAV = [
  ["index.html", "Home", "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z\"/></svg>"],
  ["things-to-do.html", "Things to Do", "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M15.5 8.5l-2 5-5 2 2-5z\"/></svg>"],
  ["places-to-stay.html", "Places to Stay", "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 19V6M3 15h18v4M21 15v-2a3 3 0 0 0-3-3h-7v5\"/><circle cx=\"7\" cy=\"12\" r=\"1.5\"/></svg>"],
  ["food-and-drink.html", "Eat & Shop", "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M7 3v7M4 3v4a3 3 0 0 0 6 0V3M7 10v11M17 21V3c-2.5 1.5-4 4.5-4 8h4\"/></svg>"],
  ["history.html", "History", "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3.5 2\"/></svg>"],
  ["about-pensacola.html", "About Pensacola", "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 11v5M12 7.8h.01\"/></svg>"],
  ["plan-your-trip.html", "My Trip", "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z\"/><circle cx=\"12\" cy=\"10\" r=\"2.5\"/></svg>"],
];
// Short keys: p=page group, cat=category, n=name, d=description, u=official website,
// u2=official info page (used when the business has no site of its own),
// a=address (used for the Maps link), img=bundled fallback photo (a .jpg in the images folder),
// sp=1 means the fallback photo is a generic sample (not that exact place),
// o=1 outdoor / 0 indoor, f=featured.
// p "explore" + "things" are shown together on the Things to Do tab (Everyday section).
// A photo named <slug-of-name>.jpg in the images folder always wins (admin > Photos can upload it).
const DATA = [
  /* ---------------- Everyday: places to explore ---------------- */
  { p: "explore", cat: "Beaches", n: "Pensacola Beach", d: "Gulf-front shoreline on Santa Rosa Island.", u: "https://visitpensacolabeach.com", img: "images/pensacola-beach.jpg", o: 1, f: 1 },
  { p: "explore", cat: "Parks", n: "Gulf Islands National Seashore", d: "Protected barrier islands, trails and beaches.", u: "https://www.nps.gov/guis/index.htm", img: "images/gulf-islands-national-seashore.jpg", o: 1, f: 1 },
  { p: "explore", cat: "Parks", n: "Fort Pickens", d: "Historic fort at the western tip of Santa Rosa Island.", u: "https://www.nps.gov/guis/learn/historyculture/fort-pickens.htm", img: "images/fort-pickens.jpg", o: 1, f: 1 },
  { p: "explore", cat: "Museums", n: "National Naval Aviation Museum", d: "Naval aviation history at NAS Pensacola.", u: "https://www.navalaviationmuseum.org/", img: "images/national-naval-aviation-museum.jpg", o: 0, f: 1 },
  { p: "explore", cat: "Historic Downtown", n: "Historic Downtown Pensacola", d: "Walkable streets, galleries and waterfront views.", u: "https://historicpensacola.org", img: "images/historic-downtown-pensacola.jpg", o: 1, f: 1 },
  { p: "explore", cat: "Historic Downtown", n: "Historic Pensacola Village", d: "Walk through preserved homes and museums that tell Pensacola's multi-flag story.", u: "https://historicpensacola.org", img: "images/historic-downtown.jpg", sp: 1, a: "205 E Zaragoza St, Pensacola, FL", o: 1 },
  { p: "explore", cat: "Museums", n: "Pensacola Museum of Art", d: "Regional art museum in the old city jail building downtown.", u: "http://www.pensacolamuseum.org", img: "images/sample-art-gallery.jpg", sp: 1, a: "407 S Jefferson St, Pensacola, FL", o: 0 },
  { p: "explore", cat: "Museums", n: "Pensacola Lighthouse & Maritime Museum", d: "Climb the 1859 lighthouse at NAS Pensacola for harbor views.", u: "https://www.pensacolalighthouse.org", a: "2081 Radford Blvd, Pensacola, FL", o: 1 },
  { p: "explore", cat: "Parks", n: "Fort Barrancas", d: "Spanish and American fortifications overlooking Pensacola Bay, part of the National Seashore.", u: "https://www.nps.gov/guis/index.htm", img: "images/fort-tour.jpg", sp: 1, a: "Fort Barrancas, NAS Pensacola, FL", o: 1 },
  { p: "explore", cat: "Parks", n: "Big Lagoon State Park", d: "Paddling, birding, nature trails and a quiet beach on Perdido Key.", u: "https://www.floridastateparks.org/parks-and-trails/big-lagoon-state-park", img: "images/gulf-islands-national-seashore.jpg", sp: 1, a: "12301 Gulf Beach Hwy, Pensacola, FL", o: 1 },
  { p: "explore", cat: "Parks", n: "Tarkiln Bayou Preserve State Park", d: "Boardwalk trails through pitcher-plant bogs and bayou.", u: "https://www.floridastateparks.org/parks-and-trails/tarkiln-bayou-preserve-state-park", img: "images/kayak-or-paddleboard-sample.jpg", sp: 1, a: "Tarkiln Bayou Preserve State Park, Pensacola, FL", o: 1 },
  { p: "explore", cat: "Beaches", n: "Johnson Beach (Perdido Key)", d: "Quiet, undeveloped Gulf beach inside the National Seashore.", u: "https://www.nps.gov/guis/index.htm", img: "images/beach-day-on-santa-rosa-island.jpg", sp: 1, a: "Johnson Beach, Perdido Key, FL", o: 1 },
  { p: "explore", cat: "Beaches", n: "Quietwater Beach Boardwalk", d: "Sound-side boardwalk with shops, dining, watersports and sunset views.", u: "https://visitpensacolabeach.com", img: "images/waterfront-activities.jpg", sp: 1, a: "400 Quietwater Beach Rd, Pensacola Beach, FL", o: 1 },
  { p: "explore", cat: "Beaches", n: "Pensacola Beach Gulf Pier", d: "A long fishing pier with Gulf sunrises and sunsets.", u: "https://visitpensacolabeach.com", img: "images/hero.jpg", sp: 1, a: "Pensacola Beach Gulf Pier, FL", o: 1 },

  /* ---------------- Everyday: activities ---------------- */
  { p: "things", cat: "Beach", n: "Beach day on Santa Rosa Island", d: "Swim, walk and watch the sunset.", u: "https://visitpensacolabeach.com", img: "images/beach-day-on-santa-rosa-island.jpg", o: 1, f: 1 },
  { p: "things", cat: "Water", n: "Kayak or paddleboard", d: "Paddle the bay and bayous, or try a glow-in-the-dark night paddle.", u: "https://glowpaddle.com", img: "images/kayak-or-paddleboard-sample.jpg", o: 1, f: 1 },
  { p: "things", cat: "Sports", n: "Blue Wahoos baseball game", d: "Minor-league baseball at the waterfront ballpark in Maritime Park.", u: "https://www.bluewahoos.com", a: "351 W Cedar St, Pensacola, FL", o: 1 },
  { p: "things", cat: "Rainy day", n: "Saenger Theatre show", d: "Historic downtown theater hosting concerts, ballet, comedy and touring shows.", u: "https://www.pensacolasaenger.com", a: "118 S Palafox Pl, Pensacola, FL", o: 0 },
  { p: "things", cat: "Family", n: "Gulf Breeze Zoo", d: "Safari-style zoo with feeding experiences and a botanical garden.", u: "https://www.gbzoo.com", a: "5701 Gulf Breeze Pkwy, Gulf Breeze, FL", o: 1 },
  { p: "things", cat: "Music", n: "Bands on the Beach", d: "Free concerts on Tuesday nights at the Gulfside Pavilion (spring through fall).", u: "https://visitpensacolabeach.com/whats-happening-calendar/", img: "images/pensacola-beach.jpg", sp: 1, a: "Gulfside Pavilion, Pensacola Beach, FL", o: 1 },
  { p: "things", cat: "Nightlife", n: "Seville Quarter", d: "Downtown entertainment complex with multiple bars, live music and late-night fun.", u: "https://www.sevillequarter.com", a: "130 E Government St, Pensacola, FL", o: 0 },
  { p: "things", cat: "Water", n: "Dolphin watching from the shore", d: "Walk the Gulf Pier or the Quietwater boardwalk early morning for dolphin sightings.", u: "https://visitpensacolabeach.com", img: "images/waterfront-activities.jpg", sp: 1, o: 1 },

  /* ---------------- Places to stay ---------------- */
  { p: "stay", cat: "Beachfront", n: "Hilton Pensacola Beach", d: "Gulf-front resort hotel with pools right on the sand.", u: "https://hiltonpensacolabeach.com", img: "images/sample-beachfront-hotel.jpg", sp: 1, a: "Pensacola Beach, FL" },
  { p: "stay", cat: "Beachfront", n: "Portofino Island Resort", d: "Upscale Mediterranean-style condo towers with a spa and pools.", u: "https://portofinoisland.com/", img: "images/sample-beachfront-hotel.jpg", sp: 1, a: "10 Portofino Dr, Pensacola Beach, FL" },
  { p: "stay", cat: "Beachfront", n: "The Pensacola Beach Resort", d: "Gulf-front resort on Pensacola Beach, formerly the Margaritaville Beach Hotel (rebranded in 2023).", u: "https://www.thepensacolabeachresort.com/", img: "images/sample-beachfront-hotel.jpg", sp: 1, a: "165 Fort Pickens Rd, Pensacola Beach, FL" },
  { p: "stay", cat: "Beachfront", n: "Holiday Inn Resort Pensacola Beach", d: "Gulf-front family resort hotel (IHG).", u: "https://www.ihg.com/holidayinnresorts/hotels/us/en/pensacola-beach/pnspb/hoteldetail", img: "images/sample-beachfront-hotel.jpg", sp: 1, a: "Pensacola Beach, FL" },
  { p: "stay", cat: "Beachfront", n: "Surf & Sand Hotel", d: "Budget-friendlier hotel near the Gulf Pier.", u: "https://surfandsandhotelpensacola.com/", img: "images/sample-beachfront-hotel.jpg", sp: 1, a: "40 Fort Pickens Rd, Pensacola Beach, FL" },
  { p: "stay", cat: "Beachfront", n: "Hampton Inn Pensacola Beach", d: "Reliable chain hotel steps from the beach.", u: "https://www.hilton.com/en/hotels/pnsflhx-hampton-pensacola-beach/", img: "images/sample-beachfront-hotel.jpg", sp: 1, a: "Pensacola Beach, FL" },
  { p: "stay", cat: "Downtown", n: "Holiday Inn Express Pensacola Downtown", d: "In the Historic Downtown District, minutes from Palafox Street.", u: "https://www.ihg.com/holidayinnexpress/hotels/us/en/pensacola/pnsdt/hoteldetail", img: "images/sample-downtown-hotel.jpg", sp: 1, a: "101 E Main St, Pensacola, FL" },
  { p: "stay", cat: "Downtown", n: "Hilton Garden Inn Pensacola Downtown", d: "Downtown base for Maritime Park and the Palafox district.", u: "https://www.hilton.com/en/hotels/pnsdngi-hilton-garden-inn-pensacola-downtown", img: "images/sample-downtown-hotel.jpg", sp: 1, a: "Hilton Garden Inn Pensacola Downtown, FL" },
  { p: "stay", cat: "Downtown", n: "Residence Inn Pensacola Downtown", d: "Suite-style rooms with kitchens, good for longer stays.", u: "https://www.marriott.com/en-us/hotels/pnsdt-residence-inn-pensacola-downtown/overview/", img: "images/sample-downtown-hotel.jpg", sp: 1, a: "Residence Inn Pensacola Downtown, FL" },
  { p: "stay", cat: "Downtown", n: "Courtyard Pensacola Downtown", d: "Renovated Marriott hotel near the waterfront and historic district.", u: "https://www.marriott.com/en-us/hotels/pnspc-courtyard-pensacola-downtown/overview", img: "images/sample-downtown-hotel.jpg", sp: 1, a: "Courtyard Pensacola Downtown, FL" },
  { p: "stay", cat: "Boutique", n: "Lily Hall Boutique Hotel", d: "Small boutique hotel in downtown Pensacola.", u: "https://www.lilyhall.com/", img: "images/sample-downtown-hotel.jpg", sp: 1, a: "Lily Hall Boutique Hotel, Pensacola, FL" },
  { p: "stay", cat: "Camping", n: "Fort Pickens Campground", d: "Camp inside the National Seashore, reservations through the National Park Service.", u: "https://www.nps.gov/guis/index.htm", img: "images/sample-campground.jpg", sp: 1, a: "Fort Pickens Campground, Pensacola Beach, FL" },
  { p: "stay", cat: "Camping", n: "Big Lagoon State Park Campground", d: "Wooded campsites close to the water on Perdido Key.", u: "https://www.floridastateparks.org/parks-and-trails/big-lagoon-state-park", img: "images/sample-campground.jpg", sp: 1, a: "12301 Gulf Beach Hwy, Pensacola, FL" },

  /* ---------------- Food & drink ---------------- */
  { p: "food", cat: "Seafood", n: "Peg Leg Pete's", d: "Pirate-themed oyster bar and seafood spot on Pensacola Beach since 1991. Kid-friendly, live music.", u: "https://peglegpetes.com/", img: "images/sample-gulf-seafood-restaurant.jpg", sp: 1, a: "1010 Fort Pickens Rd, Pensacola Beach, FL" },
  { p: "food", cat: "Seafood", n: "Joe Patti's Seafood", d: "Iconic fish market with a sushi counter and fresh Gulf catch.", u: "https://www.joepattis.com", img: "images/seafood-dining.jpg", sp: 1, a: "524 S B St, Pensacola, FL" },
  { p: "food", cat: "Seafood", n: "Captain Joey Patti's Seafood Restaurant", d: "Casual fried and grilled seafood from the Patti family.", img: "images/sample-gulf-seafood-restaurant.jpg", sp: 1, a: "1124 W Garden St, Pensacola, FL" },
  { p: "food", cat: "Waterfront", n: "The Fish House", d: "Upscale waterfront seafood downtown, with an Atlas Oyster House next door.", u2: "https://www.visitpensacola.com/directory/fish-house/", img: "images/fish-house-atlas.jpg", a: "600 S Barracks St, Pensacola, FL" },
  { p: "food", cat: "Waterfront", n: "Flounder's Chowder House", d: "Sound-side restaurant known for seafood nachos and po'boys, with live music.", u: "https://www.flounderschowderhouse.com", img: "images/sample-waterfront-dining.jpg", sp: 1, a: "800 Quietwater Beach Rd, Pensacola Beach, FL" },
  { p: "food", cat: "Waterfront", n: "The Grand Marlin", d: "Big waterfront dining room and deck on Santa Rosa Sound.", u: "https://www.thegrandmarlin.com", img: "images/sample-waterfront-dining.jpg", sp: 1, a: "400 Pensacola Beach Blvd, Pensacola Beach, FL" },
  { p: "food", cat: "Waterfront", n: "Casino Beach Bar & Grille", d: "Modern beach restaurant steps from the sand with live entertainment.", u: "http://www.casinobeachbar.com", img: "images/sample-waterfront-dining.jpg", sp: 1, a: "Casino Beach Bar & Grille, Pensacola Beach, FL" },
  { p: "food", cat: "Waterfront", n: "Red Fish Blue Fish", d: "Southern seafood classics: catfish and grits, gumbo, fried shrimp.", u: "http://redfishbluefishpensacolabeach.com", img: "images/sample-waterfront-dining.jpg", sp: 1, a: "5 Via De Luna Dr, Pensacola Beach, FL" },
  { p: "food", cat: "BBQ", n: "Water Pig BBQ", d: "Covered outdoor seating on the bay, ribs and smoked meats.", img: "images/sample-waterfront-dining.jpg", sp: 1, a: "5 Via De Luna Dr, Pensacola Beach, FL" },
  { p: "food", cat: "Pub", n: "McGuire's Irish Pub", d: "Pensacola institution for steaks, Irish fare and a lively pub atmosphere.", u: "https://www.mcguiresirishpub.com", a: "600 E Gregory St, Pensacola, FL" },
  { p: "food", cat: "Brunch", n: "Dharma Blue", d: "Downtown spot known for one of the area's best brunches.", u: "https://www.dharmablue.com", a: "300 S Alcaniz St, Pensacola, FL" },
  { p: "food", cat: "Cafe", n: "Native Cafe", d: "Crab cake Benedict and a Sunday Irish-coffee brunch.", u: "http://www.thenativecafe.com/", img: "images/sample-coffee-shop.jpg", sp: 1, a: "400 Quietwater Beach Blvd, Pensacola Beach, FL" },
  { p: "food", cat: "Cafe", n: "End of the Line Cafe", d: "Vegetarian and vegan-friendly coffee and cafe fare near Maritime Park.", u: "https://www.eotlcafe.com/", img: "images/sample-coffee-shop.jpg", sp: 1, a: "610 E Wright St, Pensacola, FL" },
  { p: "food", cat: "Tacos", n: "Z-Taco", d: "Downtown tacos on Palafox Street.", a: "501 S Palafox St, Pensacola, FL" },

  /* ---------------- Shopping ---------------- */
  { p: "shop", cat: "Markets", n: "Palafox Market", d: "A Saturday farmers market in downtown Pensacola, 9am-2pm rain or shine, with vendors selling produce, plants, baked goods, handmade art and prepared food; named Florida's Best Farmers Market by Southern Living.", u: "https://downtownpensacola.com/palafox/palafox-market", img: "images/shopping-markets.jpg", sp: 1, a: "121 N Palafox St, Pensacola, FL 32502" },
  { p: "shop", cat: "Galleries", n: "Quayside Art Gallery", d: "The largest co-op gallery in the Southeast, featuring work by local artists.", u: "https://www.quaysidegallery.com/", img: "images/sample-art-gallery.jpg", sp: 1, a: "17 E Zaragoza St, Pensacola, FL 32502" },
  { p: "shop", cat: "Galleries", n: "Blue Morning Gallery", d: "A cooperative of local artists opened in 1997, showing work from more than 50 members in painting, photography, ceramics, jewelry and glass.", u: "http://bluemorninggallery.com/", img: "images/sample-art-gallery.jpg", sp: 1, a: "21 S. Palafox Pl, Pensacola, FL 32502" },
  { p: "shop", cat: "Specialty", n: "Joe Patti's Seafood Market", d: "A Pensacola seafood market that began in 1931 and is known for fresh and frozen seafood, with an attached gourmet wine shop.", u: "https://www.joepattis.com/", img: "images/seafood-dining.jpg", sp: 1, a: "524 S B St, Pensacola, FL 32502" },
  { p: "shop", cat: "Specialty", n: "Bodacious Bookstore & Cafe", d: "A local independent bookstore and cafe in downtown Pensacola with a curated selection of books and gifts and a Young Readers section.", u: "https://www.bodaciousbookstore.com", img: "images/sample-coffee-shop.jpg", sp: 1, a: "110 E Intendencia St, Pensacola, FL 32502" },
  { p: "shop", cat: "Boutiques", n: "Artesana", d: "A locally owned homeware and gift boutique open since 1967, known as the Southeast's largest importer of wooden dinnerware.", u: "https://artesanaimports.com/", img: "images/sample-downtown-boutique.jpg", sp: 1, a: "242 W Garden St, Pensacola, FL 32502" },
  { p: "shop", cat: "Specialty", n: "J.W. Renfroe Pecan Co.", d: "A family-owned Pensacola shop with over 60 years in business selling pecans, fudge, toffee and New Orleans-style pralines.", u: "https://renfroepecan.com/", img: "images/shopping-markets.jpg", sp: 1, a: "794 W Main St, Pensacola, FL 32502" },
  { p: "shop", cat: "Souvenirs", n: "Rusted Arrow Mercantile", d: "A family-owned home decor, gift and lifestyle boutique on the corner of Intendencia and Palafox Place, offering Pensacola souvenirs and gifts.", u: "https://www.rustedarrowmercantile.com/", img: "images/sample-souvenir-shop.jpg", sp: 1, a: "130 Palafox Pl, Pensacola, FL 32502" },
];

const slug = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
// Friendly groups used for the filter chips.
const GROUP = {
  Beaches: "Beach & Water", Beach: "Beach & Water", Water: "Beach & Water",
  Parks: "Parks & Nature", Nature: "Parks & Nature",
  Museums: "History & Museums", History: "History & Museums", "Historic Downtown": "History & Museums",
  "Rainy day": "Music & Nightlife", Music: "Music & Nightlife", Nightlife: "Music & Nightlife",
  Sports: "Family & Sports", Family: "Family & Sports",
  Brunch: "Cafes & Brunch", Cafe: "Cafes & Brunch",
  BBQ: "Pubs, BBQ & Tacos", Pub: "Pubs, BBQ & Tacos", Tacos: "Pubs, BBQ & Tacos",
};
const grp = (x) => GROUP[x.cat] || x.cat;
const safeUrl = (u) => (/^https?:\/\/\S+$/i.test(u || "") ? u : "");
const mapsUrl = (x) =>
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(x.n + " " + (x.a || "Pensacola, FL"));
const siteSearch = (x) =>
  "https://www.google.com/search?q=" + encodeURIComponent(x.n + " Pensacola official website");
// Photo chain: uploaded/exact photo -> bundled fallback -> gradient + emoji.
function photo(x) {
  const fb = x.img ? x.img : "";
  const first = (window.vpPhoto && vpPhoto(slug(x.n))) || "images/" + slug(x.n) + ".jpg";
  const sample = x.sp ? '<span class="sp">Sample photo</span>' : "";
  return `<div class="ph"><img src="${esc(first)}" data-fb="${esc(fb)}" data-sp="${x.sp ? 1 : 0}" alt="${esc(x.n)}" loading="lazy" onerror="imgFb(this)">${sample}</div>`;
}
function imgFb(i) {
  const fb = i.dataset.fb;
  i.dataset.fb = "";
  if (fb) i.src = fb;
  else {
    i.parentNode.querySelector(".sp")?.remove();
    i.remove();
  }
}
// If the exact photo loaded (first try), hide the "Sample photo" badge.
document.addEventListener(
  "load",
  (e) => {
    const i = e.target;
    if (i.tagName == "IMG" && i.dataset.sp == "1" && i.dataset.fb !== "") i.parentNode.querySelector(".sp")?.remove();
  },
  true,
);
const $ = (s) => document.querySelector(s),
  esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
function toast(m) {
  let t = $("#toast");
  t.textContent = m;
  t.className = "show";
  setTimeout(() => (t.className = ""), 3000);
}
// GitHub Pages version: no server. All requests are answered in the browser by store.js.
async function api(a, body) {
  if (!window.vpApi) {
    if (window.vpFail) vpFail("store.js did not load");
    throw new Error("store.js did not load. Make sure store.js is uploaded in the same folder as the .html pages.");
  }
  return window.vpApi(a, body);
}
let USER = null,
  FAV = new Set();
const needLogin = (what) =>
  `<div class="box"><h3 style="margin-top:0">Log in to ${what}</h3><p>It's free and takes a minute.</p><p><a class="btn" href="login.html">Log in</a> <a class="btn alt" href="signup.html">Create account</a></p></div>`;

async function init() {
  const pg = document.body.dataset.page,
    cur = location.pathname.split("/").pop() || "index.html";
  document.body.insertAdjacentHTML(
    "afterbegin",
    `<a href="#main" class="skip">Skip to content</a><header><a class="logo" href="index.html">VISIT <span>PENSACOLA</span></a><nav id="nav" aria-label="Main">${NAV.map(([h, t, e]) => `<a href="${h}" class="${h == cur ? "on" : ""}">${t}</a>`).join("")}</nav><span id="acct"><a href="login.html">Log in</a><a class="btn sm" href="signup.html">Sign up</a></span></header>`,
  );
  document.body.insertAdjacentHTML(
    "beforeend",
    `<footer><div class="in"><div><b>Visit Pensacola</b><br>Independent demo guide. Not affiliated with any government or official tourism organization.</div><div><b>Explore</b><br>${NAV.slice(1)
      .map(([h, t]) => `<a href="${h}">${t}</a>`)
      .join(
        " · ",
      )}</div><div><b>Legal</b><br><a href="privacy.html">Privacy</a> · <a href="terms.html">Terms</a> · Accessibility: keyboard navigable, reduced-motion aware.</div><div>Business info and availability must be verified with each business.</div></div></footer><nav class="tabbar" aria-label="Main (mobile)">${NAV.map(([h, t, e]) => `<a href="${h}" class="${h == cur ? "on" : ""}"><span aria-hidden="true">${e}</span>${t.replace("Places to Stay", "Stay").replace("Things to Do", "Do").replace("About Pensacola", "About")}</a>`).join("")}</nav><div id="toast" role="status"></div>`,
  );
  try {
    USER = (await api("me")).user;
  } catch (e) {}
  if (USER) {
    $("#acct").innerHTML =
      `<a href="plan-your-trip.html#rewards">${esc(USER.name)}</a><a href="#" id="out">Log out</a>${USER.role == "admin" ? '<a href="admin.html">Admin</a>' : ""}`;
    $("#out").onclick = async (e) => {
      e.preventDefault();
      await api("logout", {});
      location = "index.html";
    };
    try {
      FAV = new Set((await api("favs")).favs);
    } catch (e) {}
  }
  if (pg == "index") home();
  if ((pg == "things-to-do" || pg == "about") && location.hash == "#history") return location.replace("history.html");
  if (pg == "history") histInit();
  if (pg == "about")
    seg($("#hub"), [
      ["overview", "Overview", aboutOverview],
      ["culture", "Culture & heritage", aboutCulture],
      ["visit", "Plan your visit", aboutVisit],
    ], "overview");
  if (pg == "things-to-do")
    seg($("#hub"), [
      ["events", "Events", (b) => events(b)],
      ["everyday", "Everyday things to do", (b) => listing(b, ["explore", "things"], { setting: 1, ph: "beaches, museums, parks…" })],
    ], "events");
  if (pg == "places-to-stay") listing($("#hub"), ["stay"], { ph: "hotels, camping…" });
  if (pg == "food-and-drink")
    seg($("#hub"), [
      ["food", "Food & Drink", (b) => listing(b, ["food"], { ph: "seafood, brunch…" })],
      ["shopping", "Shopping", (b) => listing(b, ["shop"], { ph: "galleries, markets…" })],
    ], "food");
  if (pg == "plan-your-trip")
    seg($("#hub"), [
      ["plan", "Plan", planPane],
      ["saved", "Saved", favs],
      ["itinerary", "Itinerary", itin],
      ["rewards", "Rewards", rewards],
      ["help", "Help", support],
    ], "plan");
  document.querySelectorAll("form[data-a]").forEach(
    (f) =>
      (f.onsubmit = async (e) => {
        e.preventDefault();
        const b = f.querySelector("button");
        b.disabled = 1;
        try {
          const r = await api(f.dataset.a, Object.fromEntries(new FormData(f)));
          toast(r.msg || "Done");
          if (f.dataset.go) location = f.dataset.go;
        } catch (x) {
          toast(x.message);
        }
        b.disabled = 0;
      }),
  );
}

// Big pill switch that shows one section at a time. Remembers the choice in the URL (#key).
function seg(host, tabs, def) {
  const keys = tabs.map((t) => t[0]);
  const bar = document.createElement("div");
  bar.className = "seg";
  bar.setAttribute("role", "tablist");
  bar.innerHTML = tabs.map(([k, l]) => `<button role="tab" class="segb" data-k="${k}">${l}</button>`).join("");
  host.replaceChildren(bar);
  let box = null;
  const show = (k) => {
    if (!keys.includes(k)) k = def;
    bar.querySelectorAll(".segb").forEach((b) => b.setAttribute("aria-selected", b.dataset.k == k));
    box?.remove();
    box = document.createElement("div");
    box.className = "pane";
    host.append(box);
    tabs.find((t) => t[0] == k)[2](box);
  };
  bar.onclick = (e) => {
    const b = e.target.closest("[data-k]");
    if (!b) return;
    history.replaceState(null, "", location.pathname + location.search + "#" + b.dataset.k);
    show(b.dataset.k);
  };
  window.addEventListener("hashchange", () => show(location.hash.slice(1)));
  show(location.hash.slice(1) || def);
}

function placeCard(x) {
  const saved = FAV.has(x.n);
  const site = safeUrl(x.u)
    ? `<a class="btn sm" href="${esc(x.u)}" rel="noopener" target="_blank">Website</a>`
    : safeUrl(x.u2)
      ? `<a class="btn sm" href="${esc(x.u2)}" rel="noopener" target="_blank">More info</a>`
      : `<a class="btn sm" href="${esc(siteSearch(x))}" rel="noopener" target="_blank">Find website</a>`;
  return `<article class="card">${photo(x)}<div class="b"><span class="tag">${esc(x.cat)}</span><h3 style="margin:0">${esc(x.n)}</h3><p style="margin:0">${esc(x.d)}</p>${x.a ? `<small class="addr">${esc(x.a)}</small>` : ""}<span class="links" style="margin-top:auto">${site}<a class="btn alt" href="${esc(mapsUrl(x))}" rel="noopener" target="_blank">Map</a><button class="btn alt save" data-k="${esc(x.n)}" aria-pressed="${saved}">${saved ? "Saved" : "Save"}</button></span></div></article>`;
}
function listing(box, ps, opt = {}) {
  const all = DATA.filter((x) => ps.includes(x.p)),
    groups = [...new Set(all.map(grp))];
  let g = "";
  box.innerHTML = `<div class="bar"><input class="q" type="search" aria-label="Search" placeholder="Search ${esc(opt.ph || "")}" value="${esc(new URLSearchParams(location.search).get("q") || "")}">${opt.setting ? '<select class="o" aria-label="Setting"><option value="">Indoor & outdoor</option><option value="1">Outdoor</option><option value="0">Indoor</option></select>' : ""}</div>${groups.length > 1 ? `<div class="chips" role="group" aria-label="Category">${["", ...groups].map((c) => `<button class="chip" data-g="${esc(c)}" aria-pressed="${c == ""}">${c ? esc(c) : "All"}</button>`).join("")}</div>` : ""}<p class="count" aria-live="polite"></p><div class="grid"></div>`;
  const L = box.querySelector(".grid"),
    Q = box.querySelector(".q"),
    O = box.querySelector(".o");
  const draw = () => {
    const q = Q.value.toLowerCase().trim(),
      o = O?.value ?? "";
    const r = all.filter(
      (x) => (!g || grp(x) == g) && (!q || (x.n + " " + x.d + " " + x.cat).toLowerCase().includes(q)) && (o === "" || String(x.o) === o),
    );
    box.querySelector(".count").textContent = r.length + (r.length == 1 ? " place" : " places");
    L.innerHTML = r.map(placeCard).join("") || "<p>No matches. Try clearing filters.</p>";
  };
  Q.oninput = draw;
  if (O) O.onchange = draw;
  box.onclick = async (e) => {
    const c = e.target.closest(".chip");
    if (c) {
      g = c.dataset.g;
      box.querySelectorAll(".chip").forEach((b) => b.setAttribute("aria-pressed", b == c));
      return draw();
    }
    const b = e.target.closest(".save");
    if (!b) return;
    const k = b.dataset.k;
    if (!USER) return toast("Log in to save favorites");
    try {
      const had = FAV.has(k);
      await api(had ? "fav_del" : "fav", { key: k });
      had ? FAV.delete(k) : FAV.add(k);
      b.textContent = had ? "Save" : "Saved";
      b.setAttribute("aria-pressed", !had);
      toast(had ? "Removed from favorites" : "Saved to favorites");
    } catch (x) {
      toast(x.message);
    }
  };
  draw();
}

// Event photos: bare file names live in the images folder; uploads (data:) and full paths are used as-is.
const evImg = (v) => (/^(data:|https?:|\/|images\/)/.test(v || "") ? v : "images/" + v);
const info = (u) => {
  if (!u) return "";
  const l = /^https?:\/\/\S+$/i.test(u)
    ? u
    : /^(www\.)?[\w-]+(\.[\w-]+)+(\/\S*)?$/i.test(u)
      ? "https://" + u
      : null;
  return l
    ? `<a class="btn sm" href="${esc(l)}" rel="noopener" target="_blank">Event website</a>`
    : `<span>${esc(u)}</span>`;
};
const MON = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const pd = (v) => (v ? new Date(String(v).replace(" ", "T")) : null);
const hasTime = (d) => d && (d.getHours() || d.getMinutes());
const endOf = (e) => {
  const b = pd(e.ends_at) || pd(e.starts_at);
  return new Date(b.getFullYear(), b.getMonth(), b.getDate(), 23, 59, 59);
};
// ---------------------------------------------------------------------------
// Events are always judged against TODAY (the visitor's own clock).
//  - One-time events: upcoming until their last day ends, then they move to Past.
//  - Yearly events: if this year's date has passed, the card shows the NEXT
//    expected date (same month and day next year) marked "Dates to be confirmed",
//    so old placeholder dates never show up as "Past".
// ---------------------------------------------------------------------------
const endOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate(), 23, 59, 59);
const addYears = (d, n) => { const x = new Date(d); x.setFullYear(d.getFullYear() + n); return x; };
function when(a, b) {
  const day = (d) => d.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric", year: "numeric" });
  let t = day(a) + (hasTime(a) ? " · " + a.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) : "");
  if (b && b.toDateString() != a.toDateString()) t = day(a) + " – " + day(b);
  return t;
}
// The occurrence of event e that matters right now, as a copy with _s/_e (dates), _est, _state.
function occurrence(e, now = new Date(), rollForward = true) {
  let s = pd(e.starts_at), en = pd(e.ends_at) || s, est = false;
  const listedYear = s.getFullYear();
  if (rollForward && e.recurs) {
    for (let i = 0; i < 60 && endOfDay(en) < now; i++) { s = addYears(s, 1); en = addYears(en, 1); }
    est = s.getFullYear() != listedYear;
  }
  const state = est ? "Expected" : endOfDay(en) < now ? "Past event" : s <= now ? "Happening now" : "Upcoming";
  return { ...e, _s: s, _e: en, _est: est, _state: state };
}
function eventCard(e, mode) {
  const past = e._state == "Past event";
  const img = e.image
    ? `<div class="ph"><img src="${esc(evImg(e.image))}" alt="${esc(e.title)}" loading="lazy" onerror="this.remove()"></div>`
    : `<div class="ph"></div>`;
  const label = { "Expected": "Dates to be confirmed" }[e._state] || e._state;
  const cls = e._state == "Happening now" ? "now" : e._state == "Expected" ? "est" : past ? "pastt" : "";
  const typ = e.typical ? `Typically: ${esc(e.typical)}.` : "";
  const when2 = e._est
    ? `<b>Expected ${esc(MON[e._s.getMonth()])} ${e._s.getFullYear()}</b><span>${typ} ${e._s.getFullYear()} dates have not been announced here yet. Check the event website.</span>`
    : `<b>${esc(when(e._s, e._e))}</b>${mode == "yearly" && e.typical ? `<span>${typ}</span>` : ""}`;
  const map = e.location ? `<a class="btn alt" href="${esc("https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(e.location))}" rel="noopener" target="_blank">Map</a>` : "";
  return `<article class="card ev ${past ? "past" : ""}">${img}<div class="b"><span class="tags"><span class="tag ${cls}">${label}</span>${e.recurs ? '<span class="tag yr">Annual</span>' : ""}</span><h3 style="margin:0">${esc(e.title)}</h3>${when2}<span class="loc">${esc(e.location)}</span><p style="margin:0">${esc(e.description)}</p><span class="links" style="margin-top:auto">${info(e.url)}${map}</span></div></article>`;
}
async function loadEvents(now = new Date()) {
  const r = (await api("events")).events;
  const DAY = 86400000;
  // Coming up: every event with a confirmed current/future date, plus yearly events
  // expected within the next 90 days. (All yearly events are listed under "Annual".)
  const up = r
    .map((e) => occurrence(e, now))
    .filter((o) => o._state != "Past event" && (!o._est || o._s - now <= 90 * DAY))
    .sort((a, b) => a._s - b._s);
  // Past: events whose real listed date has passed. One-time events stay here as history.
  // Yearly events show only if they ended this calendar year or in the last 120 days,
  // so old placeholder dates are never shown as "Past".
  const past = r
    .map((e) => occurrence(e, now, false))
    .filter((o) => o._state == "Past event" && (!o.recurs || o._e.getFullYear() == now.getFullYear() || now - o._e <= 120 * DAY))
    .sort((a, b) => b._s - a._s);
  // Annual: one card per yearly event, in calendar order (January to December).
  const yearly = r
    .filter((e) => e.recurs)
    .map((e) => occurrence(e, now))
    .sort((x, y) => x._s.getMonth() - y._s.getMonth() || x._s.getDate() - y._s.getDate());
  return { all: r, up, past, yearly };
}
async function events(box) {
  box.innerHTML = '<p class="count">Loading events…</p>';
  let E;
  try {
    E = await loadEvents();
  } catch (x) {
    box.innerHTML = `<p>${esc(x.message)}</p>`;
    return;
  }
  const tabs = [
    ["up", "Coming up", E.up, "date"],
    ["yearly", "Annual", E.yearly, "yearly"],
    ["past", "Past", E.past, "date"],
  ];
  let cur = E.up.length ? "up" : "yearly";
  box.innerHTML = `<p class="lead">Dates and times can change, so always check the event website before you go.</p><div class="chips" role="group" aria-label="Event type">${tabs.map((t) => `<button class="chip" data-t="${t[0]}">${t[1]} <small>${t[2].length}</small></button>`).join("")}</div><div class="evl"></div>`;
  const draw = () => {
    const [, , L, mode] = tabs.find((t) => t[0] == cur);
    let html;
    if (mode == "yearly") {
      const by = {};
      L.forEach((e) => (by[e._s.getMonth()] = by[e._s.getMonth()] || []).push(e));
      html = Object.keys(by).map((m) => `<h2 class="mh">${MON[m]}</h2><div class="grid">${by[m].map((e) => eventCard(e, "yearly")).join("")}</div>`).join("");
    } else html = `<div class="grid">${L.map((e) => eventCard(e, "date")).join("")}</div>`;
    box.querySelector(".evl").innerHTML = L.length ? html : "<p>Nothing posted here yet. Try <b>Annual</b> for yearly favorites.</p>";
    box.querySelectorAll("[data-t]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.t == cur));
  };
  box.onclick = (e) => {
    const t = e.target.closest("[data-t]");
    if (t) {
      cur = t.dataset.t;
      draw();
    }
  };
  draw();
}

async function home() {
  const s = $("#sur");
  if (s)
    s.onclick = () => {
      const a = DATA.filter((x) => ["explore", "things", "food"].includes(x.p)),
        x = a[Math.floor(Math.random() * a.length)];
      const url = safeUrl(x.u) || safeUrl(x.u2) || mapsUrl(x);
      $("#sr").innerHTML = `<b>${esc(x.n)}</b> · <a href="${esc(url)}" target="_blank" rel="noopener">Check it out</a>`;
    };
  if (window.histHome) histHome();
  const W = $("#why");
  if (W) W.innerHTML = HIST_FACTS.slice(0, 3).map(factHtml).join("");
  const S = $("#soon");
  if (S)
    try {
      const L = (await loadEvents()).up,
        up = [...L.filter((e) => !e._est), ...L.filter((e) => e._est)].slice(0, 3);
      S.innerHTML = up.length
        ? `<div class="grid">${up.map((e) => eventCard(e, "date")).join("")}</div><p><a class="btn" href="things-to-do.html#events">See all events</a></p>`
        : '<p><a class="btn" href="things-to-do.html#events">Browse events</a></p>';
    } catch (e) {
      S.innerHTML = "";
    }
}

function planPane(box) {
  box.innerHTML = `<div class="two2"><form class="box" id="pf"><h3 style="margin-top:0">Find a place to stay</h3><p style="margin-top:0">Pick your dates and style, then browse matching stays on their official sites. This site does not check live availability or take bookings.</p><label for="a">Arrival</label><input id="a" type="date"><label for="d">Departure</label><input id="d" type="date"><label for="g">Guests</label><input id="g" type="number" min="1" value="2"><label for="t">Preferred stay type</label><input id="t" placeholder="Beachfront, downtown, camping…"><p><button class="btn">Find stays</button></p></form><div><h3 style="margin-top:0">Quick start</h3><div class="tiles one"><a class="tile" href="things-to-do.html#events"><b>Events</b><span>What's happening and yearly traditions</span></a><a class="tile" href="things-to-do.html#everyday"><b>Everyday things to do</b><span>Beaches, history, parks, music</span></a><a class="tile" href="food-and-drink.html"><b>Eat &amp; Shop</b><span>Seafood, brunch, galleries, markets</span></a></div></div></div>`;
  box.querySelector("#pf").onsubmit = (e) => {
    e.preventDefault();
    location = "places-to-stay.html?q=" + encodeURIComponent(box.querySelector("#t").value);
  };
}

const fmtT = (t) => new Date(String(t).replace(" ", "T")).toLocaleString([], { dateStyle: "medium", timeStyle: "short" });
const thread = (t) =>
  t.msgs.map((m) => `<div class="msg ${m.is_admin ? "adm" : "me"}"><b>${m.is_admin ? "Visit Pensacola team" : "You"}</b> <small>${esc(fmtT(m.created_at))}</small><p>${esc(m.body)}</p></div>`).join("");
async function support(S) {
  if (!USER) {
    S.innerHTML = needLogin("ask a question");
    return;
  }
  const open = new Set();
  const draw = async () => {
    const { tickets } = await api("tickets_mine");
    S.querySelector("#tl").innerHTML =
      tickets.map((t) => `<details class="tk" data-id="${t.id}" ${open.has(String(t.id)) || t.status == "answered" ? "open" : ""}><summary><span class="st ${t.status}">${t.status}</span> <b>${esc(t.subject)}</b> <small>${esc(fmtT(t.updated_at))}</small></summary>${thread(t)}${t.status == "closed" ? `<p><button class="btn alt" data-s="open" data-id="${t.id}">Reopen</button></p>` : `<form class="rp" data-id="${t.id}"><textarea required maxlength="4000" placeholder="Add a follow-up" style="width:100%"></textarea><p><button class="btn">Send</button> <button type="button" class="btn alt" data-s="closed" data-id="${t.id}">Mark solved</button></p></form>`}</details>`).join("") || "<p>No tickets yet.</p>";
  };
  S.innerHTML = `<p class="lead">Ask us anything about your trip. Your ticket and our answer both show up right here.</p><form class="box" id="nt"><h3 style="margin-top:0">Ask a question</h3><label for="ts">Subject</label><input id="ts" name="subject" required maxlength="120" style="width:100%"><label for="tm">Your question</label><textarea id="tm" name="message" required maxlength="4000" rows="5" style="width:100%"></textarea><p><button class="btn">Send ticket</button></p></form><h3>Your tickets</h3><div id="tl"></div>`;
  S.querySelector("#nt").onsubmit = async (e) => {
    e.preventDefault();
    try { toast((await api("ticket_create", Object.fromEntries(new FormData(e.target)))).msg); e.target.reset(); draw(); } catch (x) { toast(x.message); }
  };
  S.addEventListener("toggle", (e) => { const d = e.target; if (d.dataset?.id) d.open ? open.add(d.dataset.id) : open.delete(d.dataset.id); }, true);
  S.onsubmit = async (e) => {
    const f = e.target.closest(".rp"); if (!f) return;
    e.preventDefault();
    try { await api("ticket_reply", { id: f.dataset.id, message: f.querySelector("textarea").value }); open.add(f.dataset.id); draw(); } catch (x) { toast(x.message); }
  };
  S.onclick = async (e) => {
    const b = e.target.closest("[data-s]"); if (!b) return;
    try { await api("ticket_status", { id: b.dataset.id, status: b.dataset.s }); draw(); } catch (x) { toast(x.message); }
  };
  draw();
}
async function rewards(R) {
  if (!USER) {
    R.innerHTML = needLogin("start your Pensacola Daily Passport");
    return;
  }
  const draw = () =>
    (R.innerHTML = `<p class="lead">Welcome, ${esc(USER.name)}. This is your Pensacola Daily Passport.</p><div class="grid"><div class="box"><div class="stat" id="pts">${USER.points}</div>points</div><div class="box"><div class="stat">${USER.streak}</div>day streak</div></div><p><button class="btn" id="ci">Check in today</button></p><p>Points are virtual. 10 per daily check-in, +25 at a 3-day streak, +75 at 7 days. The server enforces one check-in per day.</p>`);
  draw();
  R.onclick = async (e) => {
    if (e.target.id != "ci") return;
    try {
      const r = await api("checkin", {});
      USER = r.user;
      draw();
      $("#pts").classList.add("pop");
      toast(r.msg);
    } catch (x) {
      toast(x.message);
    }
  };
}
async function favs(F) {
  if (!USER) {
    F.innerHTML = needLogin("see your saved places");
    return;
  }
  const draw = async () => {
    const r = await api("favs");
    FAV = new Set(r.favs);
    F.innerHTML = r.favs.length
      ? `<div class="grid">${r.favs
          .map((k) => {
            const x = DATA.find((d) => d.n == k);
            const links = x
              ? `<a class="btn sm" href="${esc(safeUrl(x.u) || safeUrl(x.u2) || siteSearch(x))}" rel="noopener" target="_blank">${safeUrl(x.u) ? "Website" : safeUrl(x.u2) ? "More info" : "Find website"}</a><a class="btn alt" href="${esc(mapsUrl(x))}" rel="noopener" target="_blank">Map</a>`
              : "";
            return `<div class="card"><div class="b">${x ? `<span class="tag">${esc(x.cat)}</span>` : ""}<h3 style="margin:0">${esc(k)}</h3>${x?.a ? `<small class="addr">${esc(x.a)}</small>` : ""}<span class="links" style="margin-top:auto">${links}<button class="btn alt" data-k="${esc(k)}">Remove</button></span></div></div>`;
          })
          .join("")}</div>`
      : '<p>No saved places yet. Tap Save on anything in <a href="things-to-do.html#everyday">Things to Do</a>, <a href="places-to-stay.html">Places to Stay</a> or <a href="food-and-drink.html">Eat &amp; Shop</a>.</p>';
  };
  draw();
  F.onclick = async (e) => {
    if (e.target.dataset.k) {
      await api("fav_del", { key: e.target.dataset.k });
      draw();
    }
  };
}
async function itin(I) {
  if (!USER) {
    I.innerHTML = needLogin("build an itinerary");
    return;
  }
  const fv = (await api("favs")).favs;
  let P = (await api("itin_get")).plan || {
    start: "",
    days: [
      { items: [], note: "" },
      { items: [], note: "" },
      { items: [], note: "" },
    ],
  };
  const draw = () => {
    I.innerHTML = `<p class="lead">Add saved places to each day, reorder, add notes, then save to your account. Use Print summary for a simple trip sheet.</p><label>Trip start<input type="date" id="st" value="${esc(P.start)}"></label><div class="grid">${P.days.map((d, i) => `<div class="box"><h3>Day ${i + 1}</h3>${d.items.map((x, j) => `<p>${esc(x)} <button data-a="up" data-i="${i}" data-j="${j}" aria-label="Move up">&uarr;</button><button data-a="rm" data-i="${i}" data-j="${j}" aria-label="Remove">&times;</button></p>`).join("") || "<p>Nothing planned yet.</p>"}<select data-add="${i}" aria-label="Add to day ${i + 1}"><option value="">Add a favorite...</option>${fv.map((k) => `<option>${esc(k)}</option>`).join("")}</select><label>Notes<textarea data-n="${i}" style="width:100%">${esc(d.note)}</textarea></label></div>`).join("")}</div><p><button class="btn" id="sv">Save itinerary</button> <button class="btn alt" id="pr">Print summary</button> <button class="btn alt" id="ad">Add day</button></p>`;
  };
  draw();
  I.onchange = (e) => {
    if (e.target.dataset.add != null && e.target.value) {
      P.days[e.target.dataset.add].items.push(e.target.value);
      draw();
    }
    if (e.target.id == "st") P.start = e.target.value;
  };
  I.oninput = (e) => {
    if (e.target.dataset.n != null) P.days[e.target.dataset.n].note = e.target.value;
  };
  I.onclick = async (e) => {
    const t = e.target,
      d = t.dataset;
    if (d.a == "rm") {
      P.days[d.i].items.splice(d.j, 1);
      draw();
    }
    if (d.a == "up" && d.j > 0) {
      const a = P.days[d.i].items;
      [a[d.j - 1], a[d.j]] = [a[d.j], a[d.j - 1]];
      draw();
    }
    if (t.id == "ad") {
      P.days.push({ items: [], note: "" });
      draw();
    }
    if (t.id == "pr") print();
    if (t.id == "sv") {
      try {
        toast((await api("itin_save", { plan: P })).msg);
      } catch (x) {
        toast(x.message);
      }
    }
  };
}
// ---------------------------------------------------------------------------
// History and facts. Every item below was checked against published sources
// (University of West Florida, National Park Service, U.S. Coast Guard, National
// Naval Aviation Museum, Visit Pensacola and others). Edit freely.
// ---------------------------------------------------------------------------
const HIST_FACTS = [
  ["Settled in 1559", "Spanish explorer Tristán de Luna landed in Pensacola Bay with about 1,500 people. It was the first multi-year European settlement in what is now the continental U.S., six years before St. Augustine and 48 years before Jamestown."],
  ["The City of Five Flags", "Spain, France, Britain, the Confederacy and the United States have each governed Pensacola. Historic Pensacola Village and downtown still show all four centuries of it."],
  ["Cradle of Naval Aviation", "The first U.S. Naval Air Station was established here in 1914. Today NAS Pensacola is the home base of the Blue Angels flight demonstration squadron."],
  ["Sugar-white sand", "The sand is nearly pure quartz, carried down from the Appalachian Mountains by rivers over thousands of years. In dry areas it squeaks when you walk on it."],
  ["A free aviation museum", "The National Naval Aviation Museum has free admission and free parking, with more than 150 restored aircraft and the chance to watch the Blue Angels practice."],
  ["A Union fort in the South", "Fort Pickens, on Santa Rosa Island, was one of only four Southern forts that stayed in Union hands for the whole Civil War. It is now part of Gulf Islands National Seashore."],
  ["Geronimo was held here", "The Apache leader Geronimo and other warriors were imprisoned at Fort Pickens beginning in October 1886. Crowds of tourists came to see them."],
  ["Climb a lighthouse", "The Pensacola Lighthouse was first lit on January 1, 1859. It is 177 steps to the top, with views of the Gulf and three historic forts."],
  ["Mardi Gras since 1874", "Pensacola has held its own Mardi Gras since 1874. After a pause of about 50 years it came back in 1977 and now has more than 90 krewes."],
];
const HIST_TIMELINE = [
  ["Early Pensacola (before 1821)", [
    ["Before 1559", "Native peoples", "Native American peoples lived around Pensacola Bay for thousands of years. The Pensacola people, who spoke a Muskogean language, gave the bay and the city their name."],
    ["1559", "Spanish settlement", "Tristán de Luna arrives on August 15 with about 1,500 people. A hurricane strikes in September and wrecks much of the fleet. The colony is abandoned by 1561."],
    ["1698", "Spain returns", "Spanish forces settle on Pensacola Bay again and build Fort San Carlos de Austria."],
    ["1719–1722", "French control", "France captures Pensacola during a war with Spain, then burns it before returning it."],
    ["1763–1781", "British rule", "Spain gives Florida to Britain and Pensacola becomes the capital of British West Florida. In 1764 a British engineer lays out the downtown street grid that Palafox Street still follows."],
    ["1781", "Spain retakes the city", "During the American Revolution, Spanish forces capture Pensacola from the British in the Battle of Pensacola."],
    ["Early 1800s", "Julee Panton’s home", "Julee Panton, a free woman of color who made her living baking and making candles, owns a small house near today’s Historic Pensacola Village. It is now Julee Cottage, a Black history museum."],
  ]],
  ["American Pensacola (1821–1913)", [
    ["1821", "Florida becomes American", "After Spain sells Florida to the United States, Andrew Jackson takes over at Pensacola. The federal government soon builds a Navy Yard here."],
    ["1830s", "Fort Pickens is built", "The Army builds Fort Pickens on Santa Rosa Island, using more than 21 million bricks."],
    ["1859", "The lighthouse is lit", "The current Pensacola Lighthouse shines for the first time on January 1."],
    ["1861–1865", "Civil War", "Florida joins the Confederacy. Confederate troops take the lighthouse and Forts Barrancas and McRee, but Union troops hold Fort Pickens. The Union blockades the bay and regains Pensacola in 1862."],
    ["1874", "Mardi Gras begins", "Pensacola holds its first Mardi Gras, inspired by the celebrations in nearby Mobile."],
    ["About 1880", "Timber and red snapper", "Pensacola becomes one of the Gulf Coast’s largest exporters of yellow pine lumber and red snapper."],
    ["1886", "Geronimo at Fort Pickens", "Geronimo and other Apache prisoners arrive in October. Tourists flock to the fort to see them."],
  ]],
  ["The naval city (1914–1999)", [
    ["1914", "Naval aviation begins", "In January the Navy’s new aviation unit arrives from Annapolis with seven aircraft to start a flight school. The first U.S. Naval Air Station earns the city its “Cradle of Naval Aviation” nickname."],
    ["1925", "The Saenger Theatre opens", "The Saenger opens on Palafox Street on April 2. It still hosts concerts, touring shows and films."],
    ["1940", "Training for war", "The Naval Air Technical Training Center opens, and Pensacola trains thousands of aviators and technicians during World War II."],
    ["1946–1955", "The Blue Angels", "The Navy’s Blue Angels form in 1946 and make Pensacola their home base in the mid-1950s."],
    ["1948–1967", "Colleges open", "Pensacola Junior College, now Pensacola State College, opens in 1948. The University of West Florida opens in 1967."],
    ["1950", "The first Fiesta of Five Flags", "The city holds its first Fiesta of Five Flags in June, a heritage festival built around Luna’s 1559 landing."],
    ["1971", "A national seashore", "Fort Pickens and nearby sites join the National Park Service’s Gulf Islands National Seashore."],
    ["1977", "Mardi Gras returns", "After about 50 years without official city-led celebrations, Mardi Gras returns with a new committee and a Grand Parade."],
    ["1992", "Luna’s ships are found", "Archaeologists begin recovering parts of a Spanish ship from Luna’s lost fleet in Pensacola Bay, the oldest shipwreck found in Florida waters."],
  ]],
  ["Storms and rediscovery (2000s to today)", [
    ["2004", "Hurricane Ivan", "Ivan strikes on September 16. It destroys hundreds of homes on Pensacola Beach and knocks sections of the Interstate 10 bridge over the bay into the water."],
    ["2015", "Luna’s settlement found", "A local historian and University of West Florida archaeologists locate the site of Luna’s 1559 colony in a Pensacola neighborhood."],
    ["2020", "Hurricane Sally", "Sally brings historic flooding to downtown on September 16 and damages the new Three Mile Bridge. The city rebuilds."],
  ]],
];
const HIST_TRIPS = [
  ["Colonial and Civil War history", "Start in the old city, then cross to Santa Rosa Island for the fort that held out through the Civil War.",
    ["Historic Pensacola Village", "Historic Downtown Pensacola", "Fort Pickens"],
    "Tip: America’s 1st Settlement Trail is a three-mile marked route through downtown with about 20 heritage stops."],
  ["On the Naval Air Station", "Three of the area’s biggest attractions are inside NAS Pensacola. The Blue Angels usually practice over the museum on Tuesday and Wednesday mornings from spring into fall, and watching is free.",
    ["National Naval Aviation Museum", "Pensacola Lighthouse & Maritime Museum", "Fort Barrancas"],
    "Tip: Base access rules and the Blue Angels schedule change, and entry can pause when parking fills. Check the museum’s website before you go."],
  ["Family fun beyond the sand", "Animals, baseball and time on the water.",
    ["Gulf Breeze Zoo", "Blue Wahoos baseball game", "Dolphin watching from the shore", "Kayak or paddleboard"], ""],
  ["Downtown evenings", "Live shows, local food and nightlife in the historic center.",
    ["Saenger Theatre show", "Seville Quarter", "McGuire's Irish Pub", "Palafox Market"], ""],
];
const factHtml = ([t, d]) => `<div class="fact"><h3>${t}</h3><p>${d}</p></div>`;
async function onSave(e) {
  const b = e.target.closest(".save");
  if (!b) return;
  const k = b.dataset.k;
  if (!USER) return toast("Log in to save favorites");
  try {
    const had = FAV.has(k);
    await api(had ? "fav_del" : "fav", { key: k });
    had ? FAV.delete(k) : FAV.add(k);
    b.textContent = had ? "Save" : "Saved";
    b.setAttribute("aria-pressed", !had);
    toast(had ? "Removed from favorites" : "Saved to favorites");
  } catch (x) {
    toast(x.message);
  }
}

// ---------------------------------------------------------------------------
// About Pensacola page (four tabs). All facts verified against published sources.
// ---------------------------------------------------------------------------
const kv = (rows) => `<dl class="kv">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>`;
const blocks = (rows) => rows.map(([h, p]) => `<div class="blk"><h3>${h}</h3><p>${p}</p></div>`).join("");
const SOURCES = `<p class="tip" style="margin-top:2rem">Facts on this page come from sources including the University of West Florida, the National Park Service, the U.S. Navy, the National Naval Aviation Museum, the U.S. Coast Guard, Florida Memory and Visit Pensacola. Hours, schedules and base-access rules change, so confirm details before you go.</p>`;

function aboutOverview(box) {
  box.innerHTML = `<p class="lead">Pensacola is the westernmost city in the Florida Panhandle, on a bay that opens to the Gulf of Mexico. It is known for sugar-white beaches, but its story is much bigger: a Spanish settlement from 1559, five flags, the Navy’s first air station, and a historic downtown that still follows a street grid laid out in 1764.</p>
    <h2 class="mh">Pensacola at a glance</h2>
    ${kv([
      ["Where it is", "The westernmost city in the Florida Panhandle, near the Alabama border. It is the county seat of Escambia County."],
      ["Who lives here", "About 54,000 people live in the city itself (54,312 in the 2020 census), and more than 450,000 live in the greater Pensacola area."],
      ["Nicknames", "The City of Five Flags, the Cradle of Naval Aviation, P-Cola and, more recently, “The Upside of Florida.”"],
      ["Landmarks", "Pensacola Bay, Santa Rosa Island (home of Pensacola Beach) and Gulf Islands National Seashore."],
      ["Big employers", "The U.S. Navy and Navy Federal Credit Union are among the largest, along with local hospitals and the University of West Florida."],
      ["The name", "It comes from the Pensacola people, a Muskogean-speaking Native American group. Spanish records spell it Panzacola, and its original meaning is uncertain."],
    ])}
    <h2 class="mh">What shaped Pensacola</h2>
    <div class="shape">${blocks([
      ["A protected harbor", "Pensacola Bay connects to the Gulf of Mexico and gave the city a sheltered port. It drew the Spanish in 1559, and it is why the United States later built Forts Pickens, Barrancas and McRee, plus a Navy Yard, to guard it."],
      ["The military", "The Navy Yard of the 1800s grew into Naval Air Station Pensacola, established in 1914 as the first U.S. naval air station and the Navy’s first pilot training center. The Blue Angels have been based here since the mid-1950s."],
      ["The sea and the timber trade", "By around 1880, Pensacola was shipping out yellow pine lumber and red snapper from the Gulf. Fishing and seafood are still part of the city’s food and festivals."],
      ["Many cultures", "Native peoples, Spanish, French, British, Creole, African American and American communities have all left their mark on the city’s food, buildings and festivals."],
      ["Storms and rebuilding", "Hurricanes have reshaped Pensacola again and again, from the 1559 storm that wrecked Luna’s fleet to Ivan in 2004 and Sally in 2020. The city has rebuilt each time."],
    ])}</div>
    <p class="lead">Want the full story? Read the <a href="history.html">History</a> tab: a searchable timeline, the Five Flags, a quiz and a history passport.</p>
    <h2 class="mh">Things that surprise visitors</h2><div class="facts">${HIST_FACTS.map(factHtml).join("")}</div>${SOURCES}`;
}
function aboutHistory(box) {
  box.innerHTML = `<p class="lead">Few American cities have changed hands as often as Pensacola. This timeline runs from the first people on the bay to the storms and rebuilding of the 2000s.</p>
    ${HIST_TIMELINE.map(([era, items]) => `<h2 class="mh">${era}</h2><ol class="tl">${items.map(([y, t, d]) => `<li><span class="yr">${y}</span><div><h3>${t}</h3><p>${d}</p></div></li>`).join("")}</ol>`).join("")}
    <p class="lead">Want to walk through it? <a href="about-pensacola.html#visit">Plan your visit</a> or browse <a href="things-to-do.html#everyday">everyday things to do</a>.</p>${SOURCES}`;
}
function aboutCulture(box) {
  box.innerHTML = `<p class="lead">Pensacola’s culture is a blend of Gulf Coast seafood, naval aviation, Southern hospitality and more than 450 years of layered history. Here is what to look for.</p>
    <div class="shape">${blocks([
      ["Mardi Gras (January and February)", "Pensacola has held its own Mardi Gras since 1874. It paused for about 50 years after 1930 and returned in 1977. The season kicks off in early January, around Twelfth Night, and the area now has more than 90 krewes."],
      ["Fiesta Pensacola (spring and June)", "Long known as the Fiesta of Five Flags, this heritage festival began in 1949 and held its first celebration in 1950. It honors Luna’s 1559 landing and the five flags, and the Fiesta group also organizes the Crawfish Festival and the Seafood Festival."],
      ["Gulf seafood", "Red snapper once made Pensacola a major fishing port, and Gulf seafood is still the heart of local menus, from fish markets to waterfront restaurants. See <a href='food-and-drink.html'>Eat &amp; Shop</a>."],
      ["Black history and heritage", "Julee Cottage, in Historic Pensacola Village, was the early-1800s home of Julee Panton, a free woman of color, and is now the Black History Museum of West Florida. In the early 1900s the Belmont-DeVilliers neighborhood grew into a thriving Black business and entertainment district, and the African-American Heritage Trail and the DeVilliers Cultural Heritage Museum tell more of the story."],
      ["Naval aviation", "The Blue Angels are based here, and they usually practice over the Naval Air Station on Tuesday and Wednesday mornings from spring into fall. The National Naval Aviation Museum is free, with more than 150 restored aircraft."],
      ["Downtown arts and nightlife", "The Saenger Theatre has hosted shows since 1925. Palafox Street, first laid out in 1764 as George Street, is the main downtown strip for restaurants, shops and events, including the weekly Palafox Market."],
    ])}</div>
    <p class="lead" style="margin-top:1.5rem">See what is happening now on the <a href="things-to-do.html#events">Events</a> tab.</p>${SOURCES}`;
}
function aboutVisit(box) {
  const trips = HIST_TRIPS.map(([t, d, names, tip]) => {
    const cards = names.map((n) => DATA.find((x) => x.n == n)).filter(Boolean).map(placeCard).join("");
    return `<section class="trip"><h3>${t}</h3><p>${d}</p>${tip ? `<p class="tip">${tip}</p>` : ""}<div class="grid">${cards}</div></section>`;
  }).join("");
  box.innerHTML = `<p class="lead">A few basics to help you plan, then trip ideas that tie the history to real places you can visit.</p>
    <h2 class="mh">Where things are</h2>
    ${kv([
      ["Downtown and the Historic District", "Palafox Street, Seville Square, Historic Pensacola Village, the Saenger Theatre and the waterfront."],
      ["Pensacola Beach", "On Santa Rosa Island, across the bay. Gulf Islands National Seashore bookends the beach, with Fort Pickens to the west and Opal Beach to the east."],
      ["Gulf Breeze", "Across Pensacola Bay on the Pensacola Bay Bridge (U.S. 98), known locally as the Three Mile Bridge."],
      ["Naval Air Station Pensacola", "Southwest of downtown. It is home to the National Naval Aviation Museum, the Pensacola Lighthouse and Fort Barrancas. Check current base-access rules before you go."],
      ["Perdido Key", "West of the city near the Alabama line, with Johnson Beach in Gulf Islands National Seashore."],
    ])}
    <h2 class="mh">Getting here and when to go</h2>
    ${kv([
      ["Getting here", "Pensacola International Airport (PNS) has commercial flights, and Interstate 10 runs through the area."],
      ["Beach season", "Peak season runs from late March through early September."],
      ["Hurricane season", "It runs from June 1 to November 30. If you travel in late summer or fall, watch the forecast and check cancellation policies."],
      ["Festivals", "Mardi Gras season starts in early January. Fiesta Pensacola is in spring and June. Blue Angels practices run from spring into fall."],
    ])}
    <h2 class="mh">Plan a trip around it</h2>${trips}${SOURCES}`;
  box.onclick = onSave;
}

const READY = init();
