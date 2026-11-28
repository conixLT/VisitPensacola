/* =====================================================================
   Visit Pensacola - BROWSER BACKEND (for GitHub Pages / any static host)

   This file replaces server.py + local.db. It answers the same requests
   the pages used to send to api.php, but stores everything in this
   browser's localStorage. Nothing is sent to a server.

   IMPORTANT (read this once):
   - Data is saved PER BROWSER, PER DEVICE. A visitor's account, favorites,
     itinerary and tickets exist only in their own browser.
   - Admin changes (events, photos, ticket replies) are only visible in the
     browser where you made them. To change events for EVERYONE, edit the
     SEED list below and raise SEED_VERSION by 1 (see README.md).
   - There is no real security here. Anyone can open dev tools and edit
     their own browser data. That is fine for a demo; it is NOT fine for
     real customer accounts. See README.md ("Going further").
   ===================================================================== */
(() => {
  "use strict";

  /* ---------- Shared event list (edit me, then bump SEED_VERSION) ----------
     Each time SEED_VERSION goes up, any event below whose title a visitor's
     browser does not already have is added for them. Existing events and
     the admin's own edits are never overwritten. */
  const SEED_VERSION = 1;
  const SEED_EVENTS = [
      {
          "title": "Kids and Kritters Parade",
          "description": "The twelfth annual parade of kids, pets and critters on Pensacola Beach.",
          "location": "Casino Beach parking lot, Pensacola Beach",
          "starts_at": "2026-01-24 14:00:00",
          "ends_at": null,
          "url": "https://visitpensacolabeach.com/whats-happening-calendar/",
          "recurs": 1,
          "typical": "Late January",
          "image": "assets/img/pensacola-beach.jpg"
      },
      {
          "title": "Pensacola Beach Crawfish Festival",
          "description": "Mudbugs take over the Pensacola Beach Boardwalk with live music, hosted by Bamboo Willie's.",
          "location": "Pensacola Beach Boardwalk",
          "starts_at": "2026-04-17 00:00:00",
          "ends_at": "2026-04-19 00:00:00",
          "url": "https://visitpensacolabeach.com/whats-happening-calendar/",
          "recurs": 1,
          "typical": "Mid-April",
          "image": "assets/img/sample-gulf-seafood-restaurant.jpg"
      },
      {
          "title": "Fourth of July at Hunter Amphitheater",
          "description": "Independence Day tradition with the Pensacola Symphony Orchestra, military tributes and special guest performers.",
          "location": "Hunter Amphitheater, Downtown Pensacola",
          "starts_at": "2026-07-04 00:00:00",
          "ends_at": null,
          "url": "https://www.visitpensacola.com/events/",
          "recurs": 1,
          "typical": "July 4",
          "image": "assets/img/hero.jpg"
      },
      {
          "title": "Pensacola Beach Air Show",
          "description": "Blue Angels homecoming week with aerobatic performers over the Gulf. Dates per the Pensacola Beach calendar.",
          "location": "Pensacola Beach",
          "starts_at": "2026-07-15 00:00:00",
          "ends_at": "2026-07-18 00:00:00",
          "url": "https://visitpensacolabeach.com/whats-happening-calendar/",
          "recurs": 1,
          "typical": "Summer (July)",
          "image": "assets/img/national-naval-aviation-museum.jpg"
      },
      {
          "title": "Taste of the Beach",
          "description": "Four days of culinary experiences across Pensacola Beach.",
          "location": "Pensacola Beach",
          "starts_at": "2026-10-29 00:00:00",
          "ends_at": "2026-11-01 00:00:00",
          "url": "https://visitpensacolabeach.com/whats-happening-calendar/",
          "recurs": 1,
          "typical": "Late October / early November",
          "image": "assets/img/seafood-dining.jpg"
      },
      {
          "title": "Blue Angels Homecoming Airshow",
          "description": "The Blue Angels fly home over NAS Pensacola in a free airshow.",
          "location": "NAS Pensacola",
          "starts_at": "2026-11-06 00:00:00",
          "ends_at": "2026-11-07 00:00:00",
          "url": "https://www.blueangels.navy.mil/",
          "recurs": 1,
          "typical": "Early November",
          "image": "assets/img/aviation-museum-visit.jpg"
      },
      {
          "title": "Great Gulfcoast Arts Festival",
          "description": "200+ national artists, live music and food booths in historic Seville Square. Free admission; trolley from nearby lots is $5 round trip (ages 13+). No pets.",
          "location": "Seville Square, 311 E Government St, Pensacola",
          "starts_at": "2026-11-06 09:00:00",
          "ends_at": "2026-11-08 17:00:00",
          "url": "https://www.ggaf.org/visit",
          "recurs": 1,
          "typical": "First or second weekend of November",
          "image": "assets/img/sample-art-gallery.jpg"
      },
      {
          "title": "Frank Brown International Songwriters' Festival",
          "description": "200+ songwriters playing at 25+ venues along the Florida/Alabama Gulf Coast, including the Flora-Bama.",
          "location": "Venues across Pensacola and the Gulf Coast",
          "starts_at": "2026-11-06 12:00:00",
          "ends_at": "2026-11-15 20:00:00",
          "url": "https://www.visitpensacola.com/events/frank-brown-international-songwriters-festival1/",
          "recurs": 1,
          "typical": "Early to mid November",
          "image": "assets/img/historic-downtown.jpg"
      },
      {
          "title": "Winterfest",
          "description": "Elf parade, holiday shows, Santa visits and trolley tours with performances along a two-mile route through historic downtown. Select nights Nov 20, 22, 27, 28 and Dec 4, 5, 11, 13, 18-24. Elf Parade & Christmas Jubilee is Nov 27.",
          "location": "Historic Downtown Pensacola",
          "starts_at": "2026-11-20 00:00:00",
          "ends_at": "2026-12-24 00:00:00",
          "url": "https://www.pensacolawinterfest.org/",
          "recurs": 1,
          "typical": "Late November through Christmas Eve",
          "image": "assets/img/historic-downtown-pensacola.jpg"
      },
      {
          "title": "Snowball Derby",
          "description": "The 58th annual 300-lap super late model race, one of the biggest short-track events in the country.",
          "location": "Five Flags Speedway",
          "starts_at": "2026-12-03 00:00:00",
          "ends_at": "2026-12-06 00:00:00",
          "url": "https://www.snowballderby.com/",
          "recurs": 1,
          "typical": "First weekend of December",
          "image": ""
      },
      {
          "title": "Pensacola Christmas Parade",
          "description": "A decades-old downtown holiday parade. 2026 date not confirmed here - check the link.",
          "location": "Downtown Pensacola",
          "starts_at": "2025-12-05 17:30:00",
          "ends_at": null,
          "url": "https://visitpensacola.com/events/signature-events",
          "recurs": 1,
          "typical": "Early December",
          "image": "assets/img/historic-downtown.jpg"
      },
      {
          "title": "Holiday Lighted Boat Parade",
          "description": "Decorated, lighted boats parade past Pensacola Beach. 2026 date not confirmed here - check the link.",
          "location": "Pensacola Beach",
          "starts_at": "2025-12-04 00:00:00",
          "ends_at": null,
          "url": "https://visitpensacolabeach.com/whats-happening-calendar/",
          "recurs": 1,
          "typical": "Early December",
          "image": "assets/img/waterfront-activities.jpg"
      },
      {
          "title": "Pensacon",
          "description": "Pop culture and fan convention. 2026 date not confirmed here - check the link.",
          "location": "Downtown Pensacola",
          "starts_at": "2025-02-14 00:00:00",
          "ends_at": "2025-02-16 00:00:00",
          "url": "https://pensacon.com",
          "recurs": 1,
          "typical": "February",
          "image": ""
      },
      {
          "title": "Pensacola Mardi Gras",
          "description": "Signature parades include the Krewe of Lafitte Illuminated Parade, the Grand Mardi Gras Parade and the Krewe of Wrecks Pensacola Beach Parade.",
          "location": "Downtown Pensacola and Pensacola Beach",
          "starts_at": "2025-03-04 00:00:00",
          "ends_at": null,
          "url": "https://visitpensacola.com/events/signature-events",
          "recurs": 1,
          "typical": "Carnival season, ending on Fat Tuesday (Feb-Mar)",
          "image": "assets/img/historic-downtown-pensacola.jpg"
      },
      {
          "title": "Polar Bear Plunge",
          "description": "Start the year with a dip in the Gulf.",
          "location": "Pensacola Beach",
          "starts_at": "2025-01-01 00:00:00",
          "ends_at": null,
          "url": "https://visitpensacolabeach.com/whats-happening-calendar/",
          "recurs": 1,
          "typical": "January",
          "image": "assets/img/beach-day-on-santa-rosa-island.jpg"
      },
      {
          "title": "Pensacola Greek Festival",
          "description": "Annual fall festival of Greek food and culture.",
          "location": "Pensacola",
          "starts_at": "2025-11-01 00:00:00",
          "ends_at": null,
          "url": "https://visitpensacola.com/events/signature-events",
          "recurs": 1,
          "typical": "Fall",
          "image": ""
      },
      {
          "title": "Pensacola Seafood Festival",
          "description": "Gulf seafood, music and crafts. Check the link for current dates.",
          "location": "Downtown Pensacola",
          "starts_at": "2025-09-26 00:00:00",
          "ends_at": null,
          "url": "https://www.visitpensacola.com/events/",
          "recurs": 1,
          "typical": "Fall",
          "image": "assets/img/seafood-dining.jpg"
      },
      {
          "title": "Bands on the Beach",
          "description": "Free live concerts every Tuesday night at the Gulfside Pavilion.",
          "location": "Gulfside Pavilion, Pensacola Beach",
          "starts_at": "2025-04-08 00:00:00",
          "ends_at": null,
          "url": "https://visitpensacolabeach.com/whats-happening-calendar/",
          "recurs": 1,
          "typical": "Tuesday nights, spring through fall",
          "image": "assets/img/pensacola-beach.jpg"
      },
      {
          "title": "Blue Wahoos Baseball Season",
          "description": "Minor league baseball at the waterfront ballpark.",
          "location": "Blue Wahoos Stadium, Maritime Park",
          "starts_at": "2025-04-01 00:00:00",
          "ends_at": null,
          "url": "https://www.bluewahoos.com",
          "recurs": 1,
          "typical": "April through September",
          "image": ""
      }
  ];

  /* Built-in admin login: username ConnorLemaster. Only the salted hash is stored. */
  const SEED_ADMIN = {
    name: "ConnorLemaster",
    email: "connorlemaster",
    pass_hash:
      "ade2087851c37ea3bb3363dd9ccb3e4c:042def8772ab2a06f2710c47030c8382fcfe1b443132d5b0ca22496a8aa9510d",
  };

  const KEY = "vp_db_v1", SES = "vp_session_v1", PH = "vp_photos_v1", TZ = "America/Chicago";

  class Err extends Error {
    constructor(msg, code = 400) { super(msg); this.code = code; }
  }

  /* ---------- time (Pensacola / Central) ---------- */
  const now = () => new Date().toLocaleString("sv-SE", { timeZone: TZ }); // "YYYY-MM-DD HH:MM:SS"
  const today = () => now().slice(0, 10);
  const yesterday = (day) => {
    const d = new Date(day + "T12:00:00Z");
    d.setUTCDate(d.getUTCDate() - 1);
    return d.toISOString().slice(0, 10);
  };
  function parseDt(v) {
    const m = /^(\d{4}-\d{2}-\d{2})(?:[T ](\d{2}):(\d{2})(?::(\d{2}))?)?/.exec(String(v || "").trim());
    if (!m) return null;
    const out = `${m[1]} ${m[2] || "00"}:${m[3] || "00"}:${m[4] || "00"}`;
    return isNaN(new Date(out.replace(" ", "T") + "Z")) ? null : out;
  }

  /* ---------- storage ---------- */
  function load() {
    let d = null;
    try { d = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
    if (!d || typeof d !== "object") d = {};
    for (const t of ["users", "checkins", "favs", "events", "newsletter", "tickets", "msgs"]) d[t] = d[t] || [];
    d.itin = d.itin || {}; d.meta = d.meta || {}; d.seq = d.seq || {};
    return d;
  }
  function save(d) {
    try { localStorage.setItem(KEY, JSON.stringify(d)); }
    catch (e) { throw new Err("This browser couldn't save (storage is full or blocked). Remove a photo or allow site data.", 507); }
  }
  const nid = (d, t) => (d.seq[t] = (d.seq[t] || 0) + 1);

  function seed(d) {
    let dirty = false;
    if ((d.meta.seed_events_ver || 0) < SEED_VERSION) {
      const have = new Set(d.events.map((e) => e.title.toLowerCase()));
      for (const e of SEED_EVENTS) {
        if (have.has(e.title.toLowerCase())) continue;
        d.events.push({ id: nid(d, "events"), ...e, status: "published" });
      }
      d.meta.seed_events_ver = SEED_VERSION; dirty = true;
    }
    if (!d.meta.seed_admin_v1) {
      if (!d.users.some((u) => u.email === SEED_ADMIN.email))
        d.users.push({ id: nid(d, "users"), ...SEED_ADMIN, role: "admin", points: 0, streak: 0, last_checkin: null, created_at: now() });
      d.meta.seed_admin_v1 = 1; dirty = true;
    }
    if (dirty) save(d);
  }

  /* ---------- passwords (PBKDF2-SHA256, 200k rounds: same format as the old server) ---------- */
  const hex = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
  const unhex = (h) => new Uint8Array(h.match(/../g).map((x) => parseInt(x, 16)));
  async function pbkdf2(p, salt) {
    if (!(window.crypto && crypto.subtle)) throw new Err("Logging in needs a secure (https) connection.", 400);
    const k = await crypto.subtle.importKey("raw", new TextEncoder().encode(p), "PBKDF2", false, ["deriveBits"]);
    return hex(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt, iterations: 200000 }, k, 256));
  }
  async function hp(p) { const s = crypto.getRandomValues(new Uint8Array(16)); return hex(s) + ":" + (await pbkdf2(p, s)); }
  async function vp(p, stored) { const [s, h] = String(stored).split(":"); return (await pbkdf2(p, unhex(s))) === h; }

  /* ---------- photos uploaded for places (kept apart from the main data) ---------- */
  let phCache = null;
  const phLoad = () => { if (!phCache) { try { phCache = JSON.parse(localStorage.getItem(PH)) || {}; } catch (e) { phCache = {}; } } return phCache; };
  window.vpPhoto = (slug) => phLoad()[slug] || "";

  /* ---------- helpers ---------- */
  const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
  const clone = (x) => JSON.parse(JSON.stringify(x === undefined ? null : x));
  const pub = (u) => u && { id: u.id, name: u.name, email: u.email, role: u.role, points: u.points, streak: u.streak, last_checkin: u.last_checkin };
  const uid = () => { try { return parseInt(localStorage.getItem(SES), 10) || 0; } catch (e) { return 0; } };
  const me = (d) => { const u = d.users.find((x) => x.id === uid()); return u ? pub(u) : null; };
  function need(d, role) {
    const u = me(d);
    if (!u) throw new Err("Please log in", 401);
    if (role && u.role !== role) throw new Err("Not allowed", 403);
    return u;
  }
  const setSession = (id) => { try { localStorage.setItem(SES, String(id)); } catch (e) { throw new Err("This browser blocks saving a login.", 400); } };

  /* ---------- the "server" ---------- */
  async function route(d, a, i) {
    const s = (k) => String(i[k] == null ? "" : i[k]).trim();
    const int = (k) => parseInt(i[k], 10) || 0;

    if (a === "me") return { user: me(d) };

    if (a === "register") {
      const n = s("name"), e = s("email").toLowerCase(), pw = String(i.password || "");
      if (!n || n.length > 60 || !EMAIL.test(e) || pw.length < 8) throw new Err("Enter a name, a valid email and a password of 8+ characters", 422);
      if (d.users.some((u) => u.email === e)) throw new Err("An account with this email already exists", 409);
      const hash = await hp(pw);
      const u = { id: nid(d, "users"), name: n, email: e, pass_hash: hash, role: "user", points: 0, streak: 0, last_checkin: null, created_at: now() };
      d.users.push(u); save(d); setSession(u.id);
      return { msg: "Account created" };
    }
    if (a === "login") {
      const u = d.users.find((x) => x.email === s("email").toLowerCase());
      if (!u || !(await vp(String(i.password || ""), u.pass_hash))) throw new Err("Incorrect email or password", 401);
      setSession(u.id);
      return { msg: "Welcome back" };
    }
    if (a === "logout") { try { localStorage.removeItem(SES); } catch (e) {} return { msg: "Logged out" }; }

    if (a === "checkin") {
      const u = need(d), row = d.users.find((x) => x.id === u.id), t = today();
      const streak = row.last_checkin === yesterday(t) ? row.streak + 1 : 1;
      const pts = 10 + (streak === 3 ? 25 : 0) + (streak === 7 ? 75 : 0);
      if (d.checkins.some((c) => c.user_id === u.id && c.day === t)) throw new Err("You already checked in today. Come back tomorrow.", 409);
      d.checkins.push({ id: nid(d, "checkins"), user_id: u.id, day: t, points: pts });
      row.points += pts; row.streak = streak; row.last_checkin = t;
      save(d);
      return { msg: `+${pts} points! Streak: ${streak}`, user: me(d) };
    }

    if (a === "fav") {
      const u = need(d), k = s("key").slice(0, 190);
      if (!k) throw new Err("Missing item", 422);
      if (!d.favs.some((f) => f.user_id === u.id && f.item_key === k)) d.favs.push({ id: nid(d, "favs"), user_id: u.id, item_key: k });
      save(d); return { msg: "Saved to favorites" };
    }
    if (a === "favs") { const u = need(d); return { favs: d.favs.filter((f) => f.user_id === u.id).sort((x, y) => y.id - x.id).map((f) => f.item_key) }; }
    if (a === "fav_del") { const u = need(d); d.favs = d.favs.filter((f) => !(f.user_id === u.id && f.item_key === s("key"))); save(d); return { msg: "Removed" }; }

    if (a === "itin_get") { const u = need(d); return { plan: d.itin[u.id] || null }; }
    if (a === "itin_save") {
      const u = need(d), p = i.plan;
      if (!p || typeof p !== "object" || Array.isArray(p) || JSON.stringify(p).length > 20000) throw new Err("Invalid itinerary", 422);
      d.itin[u.id] = p; save(d); return { msg: "Itinerary saved" };
    }

    if (a === "newsletter") {
      const e = s("email").toLowerCase();
      if (!EMAIL.test(e)) throw new Err("Enter a valid email", 422);
      if (!d.newsletter.some((x) => x.email === e)) d.newsletter.push({ id: nid(d, "newsletter"), email: e });
      save(d); return { msg: "Subscribed" };
    }

    if (a === "events") {
      const keep = ["id", "title", "description", "location", "starts_at", "ends_at", "url", "recurs", "typical", "image"];
      return { events: d.events.filter((e) => e.status === "published").sort((x, y) => (x.starts_at < y.starts_at ? -1 : x.starts_at > y.starts_at ? 1 : 0))
        .map((e) => Object.fromEntries(keep.map((k) => [k, e[k] == null ? null : e[k]]))) };
    }
    if (a === "admin_events") { need(d, "admin"); return { events: d.events.slice().sort((x, y) => (x.starts_at < y.starts_at ? 1 : -1)).slice(0, 300) }; }
    if (a === "event_save") {
      need(d, "admin");
      const t = s("title"), url = s("url"), st = parseDt(s("starts_at")), en = parseDt(s("ends_at"));
      if (!t || !st) throw new Err("Title and a valid start date are required", 422);
      if (url.length > 500 || t.length > 200) throw new Err("Title (200) or website (500) is too long", 422);
      const img = s("image");
      if (img && !(/^assets\/img\/[\w./-]+$/.test(img) && !img.includes("..")) && !/^https:\/\/\S+$/.test(img) && !/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(img))
        throw new Err("Photo must be an uploaded photo or an https:// link", 422);
      const v = { title: t, description: s("description").slice(0, 4000), location: s("location").slice(0, 300), starts_at: st, ends_at: en, url,
        recurs: ["1", "true", "on"].includes(s("recurs")) ? 1 : 0, typical: s("typical").slice(0, 200), image: img, status: s("status") === "published" ? "published" : "draft" };
      const id = int("id"), row = id && d.events.find((e) => e.id === id);
      if (row) Object.assign(row, v); else d.events.push({ id: nid(d, "events"), ...v });
      save(d); return { msg: "Saved" };
    }
    if (a === "event_status") { need(d, "admin"); const e = d.events.find((x) => x.id === int("id")); if (e) e.status = s("status") === "published" ? "published" : "draft"; save(d); return { msg: "Updated" }; }
    if (a === "event_del") { need(d, "admin"); d.events = d.events.filter((e) => e.id !== int("id")); save(d); return { msg: "Deleted" }; }

    /* ----- support tickets ----- */
    if (a === "ticket_create") {
      const u = need(d), sub = s("subject"), body = s("message");
      if (!(sub.length >= 3 && sub.length <= 120) || !(body.length >= 5 && body.length <= 4000)) throw new Err("Add a subject (3-120 characters) and a message (5-4000 characters)", 422);
      if (d.tickets.filter((t) => t.user_id === u.id && t.status !== "closed").length >= 10) throw new Err("You have 10 open tickets. Please wait for answers or close some.", 429);
      const t = now(), tid = nid(d, "tickets");
      d.tickets.push({ id: tid, user_id: u.id, subject: sub, status: "open", created_at: t, updated_at: t });
      d.msgs.push({ id: nid(d, "msgs"), ticket_id: tid, user_id: u.id, is_admin: 0, body, created_at: t });
      save(d); return { msg: "Ticket sent. An admin will reply here." };
    }
    if (a === "tickets_mine" || a === "admin_tickets") {
      const u = need(d, a === "admin_tickets" ? "admin" : null), rank = { open: 0, answered: 1, closed: 2 };
      const list = d.tickets.filter((t) => a === "admin_tickets" || t.user_id === u.id)
        .sort((x, y) => (rank[x.status] - rank[y.status]) || (x.updated_at < y.updated_at ? 1 : x.updated_at > y.updated_at ? -1 : 0)).slice(0, 300)
        .map((t) => {
          const o = d.users.find((x) => x.id === t.user_id) || {};
          const r = { ...t, user_name: o.name || "(deleted)", msgs: d.msgs.filter((m) => m.ticket_id === t.id).sort((x, y) => x.id - y.id).map(({ id, is_admin, body, created_at }) => ({ id, is_admin, body, created_at })) };
          if (a === "admin_tickets") r.user_email = o.email || ""; return r;
        });
      return { tickets: list };
    }
    if (a === "ticket_reply") {
      const u = need(d), tk = d.tickets.find((t) => t.id === int("id")), body = s("message");
      if (!tk || (u.role !== "admin" && tk.user_id !== u.id)) throw new Err("Ticket not found", 404);
      if (!(body.length >= 1 && body.length <= 4000)) throw new Err("Write a reply (up to 4000 characters)", 422);
      const adm = u.role === "admin" ? 1 : 0, t = now();
      d.msgs.push({ id: nid(d, "msgs"), ticket_id: tk.id, user_id: u.id, is_admin: adm, body, created_at: t });
      tk.status = adm ? "answered" : "open"; tk.updated_at = t;
      save(d); return { msg: "Reply sent" };
    }
    if (a === "ticket_status") {
      const u = need(d), tk = d.tickets.find((t) => t.id === int("id")), st = s("status");
      if (!tk || (u.role !== "admin" && tk.user_id !== u.id) || !["open", "closed"].includes(st)) throw new Err("Ticket not found", 404);
      tk.status = st; tk.updated_at = now(); save(d); return { msg: "Ticket " + st };
    }

    /* ----- admin: accounts ----- */
    if (a === "admin_users") {
      need(d, "admin");
      return { users: d.users.slice().sort((x, y) => x.id - y.id).map((u) => ({ ...pub(u), created_at: u.created_at,
        tickets: d.tickets.filter((t) => t.user_id === u.id).length,
        open_tickets: d.tickets.filter((t) => t.user_id === u.id && t.status !== "closed").length,
        favs: d.favs.filter((f) => f.user_id === u.id).length })) };
    }
    if (a === "admin_role") {
      const m = need(d, "admin"), id = int("id"), role = s("role");
      if (!["user", "admin"].includes(role) || id === m.id) throw new Err("You can't change your own role", 422);
      const u = d.users.find((x) => x.id === id); if (u) u.role = role;
      save(d); return { msg: "Role updated" };
    }
    if (a === "admin_user_del") {
      const m = need(d, "admin"), id = int("id");
      if (id === m.id) throw new Err("You can't delete your own account here", 422);
      const tids = new Set(d.tickets.filter((t) => t.user_id === id).map((t) => t.id));
      d.users = d.users.filter((u) => u.id !== id); d.checkins = d.checkins.filter((c) => c.user_id !== id);
      d.favs = d.favs.filter((f) => f.user_id !== id); d.tickets = d.tickets.filter((t) => t.user_id !== id);
      d.msgs = d.msgs.filter((x) => !tids.has(x.ticket_id)); delete d.itin[id];
      save(d); return { msg: "Account deleted" };
    }

    /* ----- admin: photos (the browser sends a resized JPEG; we keep it in this browser) ----- */
    if (a === "admin_photo") {
      need(d, "admin");
      const url = String(i.data || "");
      if (!/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(url) || url.length > 1_400_000) throw new Err("Please upload a JPG or PNG (it is shrunk automatically). That one is too large.", 422);
      if (s("target") === "event") return { msg: "Photo saved", path: url };
      const slug = s("slug").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80);
      if (!slug) throw new Err("Missing place name", 422);
      const m = phLoad(); m[slug] = url;
      try { localStorage.setItem(PH, JSON.stringify(m)); }
      catch (e) { delete m[slug]; throw new Err("This browser's storage is full. Remove other photos first.", 507); }
      return { msg: "Photo saved", path: "assets/img/" + slug + ".jpg" };
    }
    throw new Err("Unknown action", 404);
  }

  window.vpApi = async function (a, body) {
    const d = load();
    seed(d);
    return clone(await route(d, a, body && typeof body === "object" ? body : {}));
  };
})();
