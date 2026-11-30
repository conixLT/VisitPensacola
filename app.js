// The 5 visitor tabs. (Admins also get an "Admin" link in the top-right account area.)
const NAV = [
  ["index.html", "Home", "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z\"/></svg>"],
  ["things-to-do.html", "Things to Do", "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M15.5 8.5l-2 5-5 2 2-5z\"/></svg>"],
  ["places-to-stay.html", "Places to Stay", "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 19V6M3 15h18v4M21 15v-2a3 3 0 0 0-3-3h-7v5\"/><circle cx=\"7\" cy=\"12\" r=\"1.5\"/></svg>"],
  ["food-and-drink.html", "Eat & Shop", "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M7 3v7M4 3v4a3 3 0 0 0 6 0V3M7 10v11M17 21V3c-2.5 1.5-4 4.5-4 8h4\"/></svg>"],
  ["plan-your-trip.html", "My Trip", "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z\"/><circle cx=\"12\" cy=\"10\" r=\"2.5\"/></svg>"],
];
// Short keys: p=page group, cat=category, n=name, d=description, u=official website,
// u2=official info page (used when the business has no site of its own),
// a=address (used for the Maps link), img=bundled fallback photo (a .jpg in the main folder),
// sp=1 means the fallback photo is a generic sample (not that exact place),
// o=1 outdoor / 0 indoor, f=featured.
// p "explore" + "things" are shown together on the Things to Do tab (Everyday section).
// A photo named <slug-of-name>.jpg in the main folder always wins (admin > Photos can upload it).
const DATA = [
  /* ---------------- Everyday: places to explore ---------------- */
  { p: "explore", cat: "Beaches", n: "Pensacola Beach", d: "Gulf-front shoreline on Santa Rosa Island.", u: "https://visitpensacolabeach.com", img: "pensacola-beach.jpg", o: 1, f: 1 },
  { p: "explore", cat: "Parks", n: "Gulf Islands National Seashore", d: "Protected barrier islands, trails and beaches.", u: "https://www.nps.gov/guis/index.htm", img: "gulf-islands-national-seashore.jpg", o: 1, f: 1 },
  { p: "explore", cat: "Parks", n: "Fort Pickens", d: "Historic fort at the western tip of Santa Rosa Island.", u: "https://www.nps.gov/guis/learn/historyculture/fort-pickens.htm", img: "fort-pickens.jpg", o: 1, f: 1 },
  { p: "explore", cat: "Museums", n: "National Naval Aviation Museum", d: "Naval aviation history at NAS Pensacola.", u: "https://www.navalaviationmuseum.org/", img: "national-naval-aviation-museum.jpg", o: 0, f: 1 },
  { p: "explore", cat: "Historic Downtown", n: "Historic Downtown Pensacola", d: "Walkable streets, galleries and waterfront views.", u: "https://historicpensacola.org", img: "historic-downtown-pensacola.jpg", o: 1, f: 1 },
  { p: "explore", cat: "Historic Downtown", n: "Historic Pensacola Village", d: "Walk through preserved homes and museums that tell Pensacola's multi-flag story.", u: "https://historicpensacola.org", img: "historic-downtown.jpg", sp: 1, a: "205 E Zaragoza St, Pensacola, FL", o: 1 },
  { p: "explore", cat: "Museums", n: "Pensacola Museum of Art", d: "Regional art museum in the old city jail building downtown.", u: "http://www.pensacolamuseum.org", img: "sample-art-gallery.jpg", sp: 1, a: "407 S Jefferson St, Pensacola, FL", o: 0 },
  { p: "explore", cat: "Museums", n: "Pensacola Lighthouse & Maritime Museum", d: "Climb the 1859 lighthouse at NAS Pensacola for harbor views.", u: "https://www.pensacolalighthouse.org", a: "2081 Radford Blvd, Pensacola, FL", o: 1 },
  { p: "explore", cat: "Parks", n: "Fort Barrancas", d: "Spanish and American fortifications overlooking Pensacola Bay, part of the National Seashore.", u: "https://www.nps.gov/guis/index.htm", img: "fort-tour.jpg", sp: 1, a: "Fort Barrancas, NAS Pensacola, FL", o: 1 },
  { p: "explore", cat: "Parks", n: "Big Lagoon State Park", d: "Paddling, birding, nature trails and a quiet beach on Perdido Key.", u: "https://www.floridastateparks.org/parks-and-trails/big-lagoon-state-park", img: "gulf-islands-national-seashore.jpg", sp: 1, a: "12301 Gulf Beach Hwy, Pensacola, FL", o: 1 },
  { p: "explore", cat: "Parks", n: "Tarkiln Bayou Preserve State Park", d: "Boardwalk trails through pitcher-plant bogs and bayou.", u: "https://www.floridastateparks.org/parks-and-trails/tarkiln-bayou-preserve-state-park", img: "kayak-or-paddleboard-sample.jpg", sp: 1, a: "Tarkiln Bayou Preserve State Park, Pensacola, FL", o: 1 },
  { p: "explore", cat: "Beaches", n: "Johnson Beach (Perdido Key)", d: "Quiet, undeveloped Gulf beach inside the National Seashore.", u: "https://www.nps.gov/guis/index.htm", img: "beach-day-on-santa-rosa-island.jpg", sp: 1, a: "Johnson Beach, Perdido Key, FL", o: 1 },
  { p: "explore", cat: "Beaches", n: "Quietwater Beach Boardwalk", d: "Sound-side boardwalk with shops, dining, watersports and sunset views.", u: "https://visitpensacolabeach.com", img: "waterfront-activities.jpg", sp: 1, a: "400 Quietwater Beach Rd, Pensacola Beach, FL", o: 1 },
  { p: "explore", cat: "Beaches", n: "Pensacola Beach Gulf Pier", d: "A long fishing pier with Gulf sunrises and sunsets.", u: "https://visitpensacolabeach.com", img: "hero.jpg", sp: 1, a: "Pensacola Beach Gulf Pier, FL", o: 1 },

  /* ---------------- Everyday: activities ---------------- */
  { p: "things", cat: "Beach", n: "Beach day on Santa Rosa Island", d: "Swim, walk and watch the sunset.", u: "https://visitpensacolabeach.com", img: "beach-day-on-santa-rosa-island.jpg", o: 1, f: 1 },
  { p: "things", cat: "Water", n: "Kayak or paddleboard", d: "Paddle the bay and bayous, or try a glow-in-the-dark night paddle.", u: "https://glowpaddle.com", img: "kayak-or-paddleboard-sample.jpg", o: 1, f: 1 },
  { p: "things", cat: "Sports", n: "Blue Wahoos baseball game", d: "Minor-league baseball at the waterfront ballpark in Maritime Park.", u: "https://www.bluewahoos.com", a: "351 W Cedar St, Pensacola, FL", o: 1 },
  { p: "things", cat: "Rainy day", n: "Saenger Theatre show", d: "Historic downtown theater hosting concerts, ballet, comedy and touring shows.", u: "https://www.pensacolasaenger.com", a: "118 S Palafox Pl, Pensacola, FL", o: 0 },
  { p: "things", cat: "Family", n: "Gulf Breeze Zoo", d: "Safari-style zoo with feeding experiences and a botanical garden.", u: "https://www.gbzoo.com", a: "5701 Gulf Breeze Pkwy, Gulf Breeze, FL", o: 1 },
  { p: "things", cat: "Music", n: "Bands on the Beach", d: "Free concerts on Tuesday nights at the Gulfside Pavilion (spring through fall).", u: "https://visitpensacolabeach.com/whats-happening-calendar/", img: "pensacola-beach.jpg", sp: 1, a: "Gulfside Pavilion, Pensacola Beach, FL", o: 1 },
  { p: "things", cat: "Nightlife", n: "Seville Quarter", d: "Downtown entertainment complex with multiple bars, live music and late-night fun.", u: "https://www.sevillequarter.com", a: "130 E Government St, Pensacola, FL", o: 0 },
  { p: "things", cat: "Water", n: "Dolphin watching from the shore", d: "Walk the Gulf Pier or the Quietwater boardwalk early morning for dolphin sightings.", u: "https://visitpensacolabeach.com", img: "waterfront-activities.jpg", sp: 1, o: 1 },

  /* ---------------- Places to stay ---------------- */
  { p: "stay", cat: "Beachfront", n: "Hilton Pensacola Beach", d: "Gulf-front resort hotel with pools right on the sand.", u: "https://hiltonpensacolabeach.com", img: "sample-beachfront-hotel.jpg", sp: 1, a: "Pensacola Beach, FL" },
  { p: "stay", cat: "Beachfront", n: "Portofino Island Resort", d: "Upscale Mediterranean-style condo towers with a spa and pools.", u: "https://portofinoisland.com/", img: "sample-beachfront-hotel.jpg", sp: 1, a: "10 Portofino Dr, Pensacola Beach, FL" },
  { p: "stay", cat: "Beachfront", n: "The Pensacola Beach Resort", d: "Gulf-front resort on Pensacola Beach, formerly the Margaritaville Beach Hotel (rebranded in 2023).", u: "https://www.thepensacolabeachresort.com/", img: "sample-beachfront-hotel.jpg", sp: 1, a: "165 Fort Pickens Rd, Pensacola Beach, FL" },
  { p: "stay", cat: "Beachfront", n: "Holiday Inn Resort Pensacola Beach", d: "Gulf-front family resort hotel (IHG).", u: "https://www.ihg.com/holidayinnresorts/hotels/us/en/pensacola-beach/pnspb/hoteldetail", img: "sample-beachfront-hotel.jpg", sp: 1, a: "Pensacola Beach, FL" },
  { p: "stay", cat: "Beachfront", n: "Surf & Sand Hotel", d: "Budget-friendlier hotel near the Gulf Pier.", u: "https://surfandsandhotelpensacola.com/", img: "sample-beachfront-hotel.jpg", sp: 1, a: "40 Fort Pickens Rd, Pensacola Beach, FL" },
  { p: "stay", cat: "Beachfront", n: "Hampton Inn Pensacola Beach", d: "Reliable chain hotel steps from the beach.", u: "https://www.hilton.com/en/hotels/pnsflhx-hampton-pensacola-beach/", img: "sample-beachfront-hotel.jpg", sp: 1, a: "Pensacola Beach, FL" },
  { p: "stay", cat: "Downtown", n: "Holiday Inn Express Pensacola Downtown", d: "In the Historic Downtown District, minutes from Palafox Street.", u: "https://www.ihg.com/holidayinnexpress/hotels/us/en/pensacola/pnsdt/hoteldetail", img: "sample-downtown-hotel.jpg", sp: 1, a: "101 E Main St, Pensacola, FL" },
  { p: "stay", cat: "Downtown", n: "Hilton Garden Inn Pensacola Downtown", d: "Downtown base for Maritime Park and the Palafox district.", u: "https://www.hilton.com/en/hotels/pnsdngi-hilton-garden-inn-pensacola-downtown", img: "sample-downtown-hotel.jpg", sp: 1, a: "Hilton Garden Inn Pensacola Downtown, FL" },
  { p: "stay", cat: "Downtown", n: "Residence Inn Pensacola Downtown", d: "Suite-style rooms with kitchens, good for longer stays.", u: "https://www.marriott.com/en-us/hotels/pnsdt-residence-inn-pensacola-downtown/overview/", img: "sample-downtown-hotel.jpg", sp: 1, a: "Residence Inn Pensacola Downtown, FL" },
  { p: "stay", cat: "Downtown", n: "Courtyard Pensacola Downtown", d: "Renovated Marriott hotel near the waterfront and historic district.", u: "https://www.marriott.com/en-us/hotels/pnspc-courtyard-pensacola-downtown/overview", img: "sample-downtown-hotel.jpg", sp: 1, a: "Courtyard Pensacola Downtown, FL" },
  { p: "stay", cat: "Boutique", n: "Lily Hall Boutique Hotel", d: "Small boutique hotel in downtown Pensacola.", u: "https://www.lilyhall.com/", img: "sample-downtown-hotel.jpg", sp: 1, a: "Lily Hall Boutique Hotel, Pensacola, FL" },
  { p: "stay", cat: "Camping", n: "Fort Pickens Campground", d: "Camp inside the National Seashore, reservations through the National Park Service.", u: "https://www.nps.gov/guis/index.htm", img: "sample-campground.jpg", sp: 1, a: "Fort Pickens Campground, Pensacola Beach, FL" },
  { p: "stay", cat: "Camping", n: "Big Lagoon State Park Campground", d: "Wooded campsites close to the water on Perdido Key.", u: "https://www.floridastateparks.org/parks-and-trails/big-lagoon-state-park", img: "sample-campground.jpg", sp: 1, a: "12301 Gulf Beach Hwy, Pensacola, FL" },

  /* ---------------- Food & drink ---------------- */
  { p: "food", cat: "Seafood", n: "Peg Leg Pete's", d: "Pirate-themed oyster bar and seafood spot on Pensacola Beach since 1991. Kid-friendly, live music.", u: "https://peglegpetes.com/", img: "sample-gulf-seafood-restaurant.jpg", sp: 1, a: "1010 Fort Pickens Rd, Pensacola Beach, FL" },
  { p: "food", cat: "Seafood", n: "Joe Patti's Seafood", d: "Iconic fish market with a sushi counter and fresh Gulf catch.", u: "https://www.joepattis.com", img: "seafood-dining.jpg", sp: 1, a: "524 S B St, Pensacola, FL" },
  { p: "food", cat: "Seafood", n: "Captain Joey Patti's Seafood Restaurant", d: "Casual fried and grilled seafood from the Patti family.", img: "sample-gulf-seafood-restaurant.jpg", sp: 1, a: "1124 W Garden St, Pensacola, FL" },
  { p: "food", cat: "Waterfront", n: "The Fish House", d: "Upscale waterfront seafood downtown, with an Atlas Oyster House next door.", u2: "https://www.visitpensacola.com/directory/fish-house/", img: "fish-house-atlas.jpg", a: "600 S Barracks St, Pensacola, FL" },
  { p: "food", cat: "Waterfront", n: "Flounder's Chowder House", d: "Sound-side restaurant known for seafood nachos and po'boys, with live music.", u: "https://www.flounderschowderhouse.com", img: "sample-waterfront-dining.jpg", sp: 1, a: "800 Quietwater Beach Rd, Pensacola Beach, FL" },
  { p: "food", cat: "Waterfront", n: "The Grand Marlin", d: "Big waterfront dining room and deck on Santa Rosa Sound.", u: "https://www.thegrandmarlin.com", img: "sample-waterfront-dining.jpg", sp: 1, a: "400 Pensacola Beach Blvd, Pensacola Beach, FL" },
  { p: "food", cat: "Waterfront", n: "Casino Beach Bar & Grille", d: "Modern beach restaurant steps from the sand with live entertainment.", u: "http://www.casinobeachbar.com", img: "sample-waterfront-dining.jpg", sp: 1, a: "Casino Beach Bar & Grille, Pensacola Beach, FL" },
  { p: "food", cat: "Waterfront", n: "Red Fish Blue Fish", d: "Southern seafood classics: catfish and grits, gumbo, fried shrimp.", u: "http://redfishbluefishpensacolabeach.com", img: "sample-waterfront-dining.jpg", sp: 1, a: "5 Via De Luna Dr, Pensacola Beach, FL" },
  { p: "food", cat: "BBQ", n: "Water Pig BBQ", d: "Covered outdoor seating on the bay, ribs and smoked meats.", img: "sample-waterfront-dining.jpg", sp: 1, a: "5 Via De Luna Dr, Pensacola Beach, FL" },
  { p: "food", cat: "Pub", n: "McGuire's Irish Pub", d: "Pensacola institution for steaks, Irish fare and a lively pub atmosphere.", u: "https://www.mcguiresirishpub.com", a: "600 E Gregory St, Pensacola, FL" },
  { p: "food", cat: "Brunch", n: "Dharma Blue", d: "Downtown spot known for one of the area's best brunches.", u: "https://www.dharmablue.com", a: "300 S Alcaniz St, Pensacola, FL" },
  { p: "food", cat: "Cafe", n: "Native Cafe", d: "Crab cake Benedict and a Sunday Irish-coffee brunch.", u: "http://www.thenativecafe.com/", img: "sample-coffee-shop.jpg", sp: 1, a: "400 Quietwater Beach Blvd, Pensacola Beach, FL" },
  { p: "food", cat: "Cafe", n: "End of the Line Cafe", d: "Vegetarian and vegan-friendly coffee and cafe fare near Maritime Park.", u: "https://www.eotlcafe.com/", img: "sample-coffee-shop.jpg", sp: 1, a: "610 E Wright St, Pensacola, FL" },
  { p: "food", cat: "Tacos", n: "Z-Taco", d: "Downtown tacos on Palafox Street.", a: "501 S Palafox St, Pensacola, FL" },

  /* ---------------- Shopping ---------------- */
  { p: "shop", cat: "Markets", n: "Palafox Market", d: "A Saturday farmers market in downtown Pensacola, 9am-2pm rain or shine, with vendors selling produce, plants, baked goods, handmade art and prepared food; named Florida's Best Farmers Market by Southern Living.", u: "https://downtownpensacola.com/palafox/palafox-market", img: "shopping-markets.jpg", sp: 1, a: "121 N Palafox St, Pensacola, FL 32502" },
  { p: "shop", cat: "Galleries", n: "Quayside Art Gallery", d: "The largest co-op gallery in the Southeast, featuring work by local artists.", u: "https://www.quaysidegallery.com/", img: "sample-art-gallery.jpg", sp: 1, a: "17 E Zaragoza St, Pensacola, FL 32502" },
  { p: "shop", cat: "Galleries", n: "Blue Morning Gallery", d: "A cooperative of local artists opened in 1997, showing work from more than 50 members in painting, photography, ceramics, jewelry and glass.", u: "http://bluemorninggallery.com/", img: "sample-art-gallery.jpg", sp: 1, a: "21 S. Palafox Pl, Pensacola, FL 32502" },
  { p: "shop", cat: "Specialty", n: "Joe Patti's Seafood Market", d: "A Pensacola seafood market that began in 1931 and is known for fresh and frozen seafood, with an attached gourmet wine shop.", u: "https://www.joepattis.com/", img: "seafood-dining.jpg", sp: 1, a: "524 S B St, Pensacola, FL 32502" },
  { p: "shop", cat: "Specialty", n: "Bodacious Bookstore & Cafe", d: "A local independent bookstore and cafe in downtown Pensacola with a curated selection of books and gifts and a Young Readers section.", u: "https://www.bodaciousbookstore.com", img: "sample-coffee-shop.jpg", sp: 1, a: "110 E Intendencia St, Pensacola, FL 32502" },
  { p: "shop", cat: "Boutiques", n: "Artesana", d: "A locally owned homeware and gift boutique open since 1967, known as the Southeast's largest importer of wooden dinnerware.", u: "https://artesanaimports.com/", img: "sample-downtown-boutique.jpg", sp: 1, a: "242 W Garden St, Pensacola, FL 32502" },
  { p: "shop", cat: "Specialty", n: "J.W. Renfroe Pecan Co.", d: "A family-owned Pensacola shop with over 60 years in business selling pecans, fudge, toffee and New Orleans-style pralines.", u: "https://renfroepecan.com/", img: "shopping-markets.jpg", sp: 1, a: "794 W Main St, Pensacola, FL 32502" },
  { p: "shop", cat: "Souvenirs", n: "Rusted Arrow Mercantile", d: "A family-owned home decor, gift and lifestyle boutique on the corner of Intendencia and Palafox Place, offering Pensacola souvenirs and gifts.", u: "https://www.rustedarrowmercantile.com/", img: "sample-souvenir-shop.jpg", sp: 1, a: "130 Palafox Pl, Pensacola, FL 32502" },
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
  const first = (window.vpPhoto && vpPhoto(slug(x.n))) || slug(x.n) + ".jpg";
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
  if (!window.vpApi) throw new Error("store.js did not load. Make sure store.js is uploaded in the same folder as the .html pages.");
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
      )}</div><div><b>Legal</b><br><a href="privacy.html">Privacy</a> · <a href="terms.html">Terms</a> · Accessibility: keyboard navigable, reduced-motion aware.</div><div>Business info and availability must be verified with each business.</div></div></footer><nav class="tabbar" aria-label="Main (mobile)">${NAV.map(([h, t, e]) => `<a href="${h}" class="${h == cur ? "on" : ""}"><span aria-hidden="true">${e}</span>${t.replace("Places to Stay", "Stay").replace("Things to Do", "Do")}</a>`).join("")}</nav><div id="toast" role="status"></div>`,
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
    ? `<div class="ph"><img src="${esc(e.image)}" alt="${esc(e.title)}" loading="lazy" onerror="this.remove()"></div>`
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
      L.forEach((e) => (by[e._s.getMonth()] ||= []).push(e));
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
const READY = init();
