// Admin menu: Tickets, Accounts, Events, Photos. Loaded after app.js.
READY.then(async () => {
  const msg = $("#msg");
  if (!USER) { msg.innerHTML = 'Please <a href="login.html">log in</a>.'; return; }
  if (USER.role != "admin") { msg.textContent = "Admins only."; return; }
  msg.hidden = true;
  $("#adm").hidden = false;

  const panels = ["tickets", "accounts", "events", "photos"];
  const once = {};
  function show(t) {
    panels.forEach((p) => ($("#p-" + p).hidden = p != t));
    document.querySelectorAll("#atabs .tab").forEach((b) => b.setAttribute("aria-selected", b.dataset.t == t));
    location.hash = t;
    if (t == "tickets") tickets();
    else if (t == "accounts") accounts();
    else if (!once[t]) { once[t] = 1; t == "events" ? eventsAdmin() : photos(); }
  }
  $("#atabs").onclick = (e) => { const t = e.target.closest("[data-t]"); if (t) show(t.dataset.t); };

  /* ---------------- Tickets ---------------- */
  let tfilter = "open";
  const tOpen = new Set();
  async function tickets() {
    const P = $("#p-tickets");
    try {
      const all = (await api("admin_tickets")).tickets;
      const needs = all.filter((t) => t.status == "open").length;
      $("#tc").textContent = needs ? needs + " new" : "";
      const list = all.filter((t) => tfilter == "all" || t.status == tfilter);
      P.innerHTML = `<div class="bar"><select id="tf" aria-label="Filter"><option value="open">Needs reply</option><option value="answered">Answered</option><option value="closed">Closed</option><option value="all">All</option></select></div>` +
        (list.map((t) => `<details class="tk" data-id="${t.id}" ${tOpen.has(String(t.id)) ? "open" : ""}><summary><span class="st ${t.status}">${t.status}</span> <b>${esc(t.subject)}</b> <small>from ${esc(t.user_name)} (${esc(t.user_email)}) · ${esc(fmtT(t.updated_at))}</small></summary>${thread(t)}<form class="rp" data-id="${t.id}"><textarea required maxlength="4000" placeholder="Write your answer" style="width:100%"></textarea><p><button class="btn">Send answer</button> <button type="button" class="btn alt" data-s="${t.status == "closed" ? "open" : "closed"}" data-id="${t.id}">${t.status == "closed" ? "Reopen" : "Close ticket"}</button></p></form></details>`).join("") || "<p>No tickets in this view.</p>");
      $("#tf").value = tfilter;
    } catch (x) { toast(x.message); }
  }
  $("#p-tickets").addEventListener("toggle", (e) => { const d = e.target; if (d.dataset?.id) d.open ? tOpen.add(d.dataset.id) : tOpen.delete(d.dataset.id); }, true);
  $("#p-tickets").onchange = (e) => { if (e.target.id == "tf") { tfilter = e.target.value; tickets(); } };
  $("#p-tickets").onsubmit = async (e) => {
    const f = e.target.closest(".rp"); if (!f) return;
    e.preventDefault();
    try { await api("ticket_reply", { id: f.dataset.id, message: f.querySelector("textarea").value }); toast("Answer sent"); tOpen.delete(f.dataset.id); tickets(); } catch (x) { toast(x.message); }
  };
  $("#p-tickets").onclick = async (e) => {
    const b = e.target.closest("[data-s]"); if (!b) return;
    try { await api("ticket_status", { id: b.dataset.id, status: b.dataset.s }); tickets(); } catch (x) { toast(x.message); }
  };

  /* ---------------- Accounts ---------------- */
  async function accounts() {
    const P = $("#p-accounts");
    try {
      const us = (await api("admin_users")).users;
      $("#ac").textContent = us.length;
      P.innerHTML = `<div class="tw"><table><thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Points</th><th>Streak</th><th>Saved</th><th>Tickets</th><th>Joined</th><th></th></tr></thead><tbody>${us.map((u) => `<tr><td>${esc(u.name)}${u.id == USER.id ? " <small>(you)</small>" : ""}</td><td>${esc(u.email)}</td><td><span class="st ${u.role == "admin" ? "answered" : "closed"}">${u.role}</span></td><td>${u.points}</td><td>${u.streak}</td><td>${u.favs}</td><td>${u.tickets}${u.open_tickets ? ` <span class="st open">${u.open_tickets} open</span>` : ""}</td><td>${u.created_at ? esc(fmtT(u.created_at)) : "-"}</td><td class="act">${u.id == USER.id ? "" : `<button class="btn alt" data-role="${u.role == "admin" ? "user" : "admin"}" data-id="${u.id}">${u.role == "admin" ? "Make user" : "Make admin"}</button> <button class="btn alt" data-del="${u.id}" data-n="${esc(u.name)}">Delete</button>`}</td></tr>`).join("")}</tbody></table></div><p><small>Passwords are stored as salted hashes and cannot be viewed.</small></p>`;
    } catch (x) { toast(x.message); }
  }
  $("#p-accounts").onclick = async (e) => {
    const t = e.target.dataset;
    try {
      if (t.role) await api("admin_role", { id: t.id, role: t.role });
      else if (t.del && confirm(`Delete the account for ${t.n}? Their favorites, itinerary and tickets are deleted too.`)) await api("admin_user_del", { id: t.del });
      else return;
      accounts();
    } catch (x) { toast(x.message); }
  };

  /* ---------------- Photo helper (resize to JPEG in the browser) ---------------- */
  function toJpeg(file, max = 1000) {
    return new Promise((ok, bad) => {
      const img = new Image(), url = URL.createObjectURL(file);
      img.onload = () => {
        const k = Math.min(1, max / Math.max(img.width, img.height)), c = document.createElement("canvas");
        c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
        const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url); ok(c.toDataURL("image/jpeg", 0.8));
      };
      img.onerror = () => bad(new Error("That file isn't an image the browser can read"));
      img.src = url;
    });
  }

  /* ---------------- Events ---------------- */
  const dtl = (v) => (v ? String(v).replace(" ", "T").slice(0, 16) : "");
  async function eventsAdmin() {
    const P = $("#p-events");
    P.innerHTML = `<form class="box wide" id="af"><h2 style="margin-top:0" id="aft">Add an event</h2><input type="hidden" name="id"><input type="hidden" name="image">
      <label>Title<input name="title" required style="width:100%"></label>
      <label>Location<input name="location" style="width:100%"></label>
      <div class="two"><label>Starts<input name="starts_at" type="datetime-local" required></label><label>Ends (optional)<input name="ends_at" type="datetime-local"></label></div>
      <label class="chk"><input type="checkbox" name="recurs"> Happens every year</label>
      <label>When it usually happens (shown in "Every year"), e.g. "First weekend of November"<input name="typical" maxlength="200" style="width:100%"></label>
      <label>Event website (or phone / note)<input name="url" maxlength="500" placeholder="https://..." style="width:100%"></label>
      <label>Description<textarea name="description" style="width:100%"></textarea></label>
      <label>Photo<input type="file" id="evf" accept="image/*"></label><div id="evp" class="evp"></div>
      <label>Status<select name="status"><option value="published">published</option><option value="draft">draft</option></select></label>
      <p><button class="btn">Save event</button> <button type="button" class="btn alt" id="rs">Clear form</button></p></form>
      <div id="ae" class="grid"></div>`;
    const af = $("#af");
    const pv = () => ($("#evp").innerHTML = af.image.value ? `<img src="${esc(af.image.value)}" alt="Event photo preview"> <button type="button" class="btn alt" id="rmp">Remove photo</button>` : "");
    const reset = () => { af.reset(); af.id.value = ""; af.image.value = ""; $("#aft").textContent = "Add an event"; pv(); };
    $("#rs").onclick = reset;
    $("#evp").onclick = (e) => { if (e.target.id == "rmp") { af.image.value = ""; pv(); } };
    $("#evf").onchange = async (e) => {
      const f = e.target.files[0]; if (!f) return;
      try { const r = await api("admin_photo", { target: "event", data: await toJpeg(f) }); af.image.value = r.path; pv(); toast("Photo uploaded. Save the event to attach it."); } catch (x) { toast(x.message); }
    };
    let cache = [];
    const L = async () => {
      cache = (await api("admin_events")).events;
      $("#ae").innerHTML = cache.map((e) => `<div class="card"><div class="b"><b>${esc(e.title)}</b><span>${e.status}${e.recurs ? " · every year" : ""} · ${esc(e.starts_at)}</span><span class="links"><button class="btn alt" data-ed="${e.id}">Edit</button> <button class="btn alt" data-id="${e.id}" data-s="${e.status == "published" ? "draft" : "published"}">${e.status == "published" ? "Unpublish" : "Publish"}</button> <button class="btn alt" data-del="${e.id}">Delete</button></span></div></div>`).join("");
    };
    af.onsubmit = async (e) => {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(af)); d.recurs = af.recurs.checked ? "1" : "";
      try { await api("event_save", d); toast("Saved"); reset(); L(); } catch (x) { toast(x.message); }
    };
    $("#ae").onclick = async (e) => {
      const t = e.target.dataset;
      try {
        if (t.ed) {
          const ev = cache.find((x) => x.id == t.ed);
          af.id.value = ev.id; af.title.value = ev.title; af.location.value = ev.location || ""; af.starts_at.value = dtl(ev.starts_at); af.ends_at.value = dtl(ev.ends_at);
          af.recurs.checked = !!ev.recurs; af.typical.value = ev.typical || ""; af.url.value = ev.url || ""; af.description.value = ev.description || ""; af.image.value = ev.image || ""; af.status.value = ev.status;
          $("#aft").textContent = "Edit event"; pv(); af.scrollIntoView({ behavior: "smooth" }); return;
        }
        if (t.del && confirm("Delete this event?")) await api("event_del", { id: t.del });
        else if (t.id) await api("event_status", { id: t.id, status: t.s });
        else return;
        L();
      } catch (x) { toast(x.message); }
    };
    L();
  }

  /* ---------------- Place photos ---------------- */
  function photos() {
    const P = $("#p-photos");
    const secs = { explore: "Explore", things: "Things to do", stay: "Places to stay", food: "Food & drink", shop: "Shopping" };
    P.innerHTML = `<p>Upload a real photo for any place. It is resized in your browser and saved in this browser, replacing the sample photo (photos you upload here are only visible in this browser; to show a photo to everyone, add it to <code>assets/img/</code> in your GitHub repo with the file name listed in PHOTO-NAMES.txt). Only upload photos you own or are licensed to use.</p>` +
      Object.entries(secs).map(([k, t]) => `<h2>${t}</h2><div class="grid">${DATA.filter((x) => x.p == k).map((x) => `<div class="card">${photo(x, EMOJI[k])}<div class="b"><b>${esc(x.n)}</b><label class="btn alt up">Upload photo<input type="file" accept="image/*" hidden data-n="${esc(x.n)}"></label></div></div>`).join("")}</div>`).join("");
    P.onchange = async (e) => {
      const f = e.target.files?.[0], n = e.target.dataset.n; if (!f) return;
      try {
        const r = await api("admin_photo", { target: "place", slug: slug(n), data: await toJpeg(f) });
        const img = e.target.closest(".card").querySelector("img");
        if (img) { img.dataset.sp = "0"; img.src = r.path + "?v=" + Date.now(); } else e.target.closest(".card").querySelector(".ph").insertAdjacentHTML("beforeend", `<img src="${r.path}?v=${Date.now()}" alt="">`);
        e.target.closest(".card").querySelector(".sp")?.remove();
        toast("Photo saved for " + n);
      } catch (x) { toast(x.message); }
    };
  }

  const start = location.hash.slice(1);
  show(panels.includes(start) ? start : "tickets");
  // fill the tab counters up front
  accounts(); tickets();
});
