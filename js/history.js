/* VP_VERSION=9 */
// History tab. Loaded BEFORE app.js, so it only defines things here; app.js calls
// histInit() (History page) and histHome() (home page) once it is ready.
// It reuses HIST_TIMELINE, HIST_FACTS, DATA, seg, placeCard, onSave, esc and $ from app.js.

const FLAGS = [
  ["Spain", "#c9a227", "1559–1561, 1698–1719, 1722–1763, 1781–1821",
    "Tristán de Luna’s 1559 colony failed after a hurricane, but Spain returned in 1698, built Fort San Carlos de Austria and held Pensacola, with gaps, for most of its first 260 years.",
    "Fort Barrancas, Historic Pensacola Village"],
  ["France", "#2a4f9e", "1719–1722",
    "French forces captured Pensacola during a war with Spain, burned it, then handed it back. It is the shortest chapter, but it earns the city its fifth flag.",
    "A short chapter: see 1719–1722 on the timeline."],
  ["Britain", "#b3202a", "1763–1781",
    "Spain traded Florida to Britain and Pensacola became the capital of British West Florida. In 1764 a British engineer laid out the downtown street grid.",
    "Downtown’s street grid, which Palafox Street still follows."],
  ["Confederacy", "#6b7078", "1861–1862",
    "Florida left the Union. Confederate troops took the lighthouse and Forts Barrancas and McRee, but Union soldiers kept Fort Pickens. The Union regained Pensacola in 1862.",
    "Pensacola Lighthouse & Maritime Museum, Fort Barrancas"],
  ["United States", "#12365a", "1821–1861, 1862–today",
    "After Spain sold Florida, the Navy built a yard and the Army built forts. In 1914 the Navy opened its first air station here, and the city has been a naval town ever since.",
    "Fort Pickens, National Naval Aviation Museum"],
];

// [what shaped it, how it began, what it means today, places to visit]
const FORCES = [
  ["A protected harbor", "Pensacola Bay opens to the Gulf of Mexico and gave sailors a sheltered port. It drew Spain in 1559 and later led the United States to ring it with forts and build a Navy Yard.",
    "The same bay is now where people kayak, paddleboard and watch dolphins from the shore.", ["Fort Pickens", "Fort Barrancas", "Kayak or paddleboard"]],
  ["The Navy and naval aviation", "The 1800s Navy Yard became the first U.S. Naval Air Station in 1914, and the base trained thousands of aviators during World War II. The Blue Angels have been based here since the mid-1950s.",
    "The Navy is still one of the area’s biggest employers, and the aviation museum is free.", ["National Naval Aviation Museum", "Pensacola Lighthouse & Maritime Museum"]],
  ["Pine, snapper and the port", "By about 1880, Pensacola was shipping out yellow pine lumber and red snapper from the Gulf, which made the waterfront a working harbor.",
    "Gulf seafood is still the heart of local menus, from fish markets to waterfront dining.", ["Joe Patti's Seafood Market", "The Fish House"]],
  ["Many cultures at one table", "Native peoples, Spanish, French, British, Creole, African American and American communities each left something behind, from buildings to festivals. Julee Panton’s early-1800s home is now a Black history museum.",
    "You can taste and see it in Mardi Gras (since 1874), Fiesta Pensacola and Historic Pensacola Village.", ["Historic Pensacola Village", "Historic Downtown Pensacola"]],
  ["Sugar-white sand", "The sand is nearly pure quartz, carried down from the Appalachian Mountains by rivers over thousands of years.",
    "It built the beaches that now bring most visitors. In dry areas the sand squeaks underfoot.", ["Pensacola Beach", "Gulf Islands National Seashore"]],
  ["Storms and rebuilding", "A hurricane wrecked Luna’s fleet in 1559. Ivan (2004) and Sally (2020) flooded and battered the area, and each time the city rebuilt.",
    "Hurricane season runs June 1 to November 30, so check the forecast and cancellation policies if you travel late in the year.", []],
  ["Learning and the arts", "Pensacola Junior College opened in 1948 and the University of West Florida in 1967. The Saenger Theatre has hosted shows on Palafox Street since 1925.",
    "Downtown now has theaters, galleries and live music within walking distance of each other.", ["Saenger Theatre show", "Pensacola Museum of Art"]],
];

const PASSPORT = ["Historic Pensacola Village", "Historic Downtown Pensacola", "Fort Pickens", "Fort Barrancas", "Pensacola Lighthouse & Maritime Museum", "National Naval Aviation Museum", "Saenger Theatre show", "Gulf Islands National Seashore"];

// [question, [correct answer, wrong, wrong, wrong], explanation]
const QUIZ = [
  ["In what year did Tristán de Luna land in Pensacola Bay?", ["1559", "1492", "1565", "1607"], "Luna landed in 1559, six years before St. Augustine and 48 years before Jamestown."],
  ["Which of these has NOT flown over Pensacola?", ["The Netherlands", "Spain", "France", "Britain"], "Spain, France, Britain, the Confederacy and the United States have each governed the city."],
  ["When was the first U.S. Naval Air Station established in Pensacola?", ["1914", "1898", "1925", "1946"], "The Navy’s aviation unit arrived in January 1914, earning Pensacola the name “Cradle of Naval Aviation.”"],
  ["Fort Pickens stayed in Union hands through the Civil War. Which island is it on?", ["Santa Rosa Island", "Perdido Key", "Gulf Breeze Peninsula", "Dauphin Island"], "The Army built Fort Pickens on Santa Rosa Island using more than 21 million bricks."],
  ["How many steps lead to the top of the Pensacola Lighthouse?", ["177", "88", "212", "301"], "The lighthouse was first lit on January 1, 1859, and the climb is 177 steps."],
  ["Which famous Apache leader was imprisoned at Fort Pickens in 1886?", ["Geronimo", "Cochise", "Sitting Bull", "Red Cloud"], "Geronimo and other Apache prisoners arrived in October 1886, and tourists came to see them."],
  ["Where does Pensacola’s sugar-white sand come from?", ["Quartz carried down from the Appalachians", "Crushed seashells", "Sahara dust", "Volcanic rock"], "The sand is nearly pure quartz that rivers carried from the Appalachian Mountains."],
  ["In what year did Pensacola hold its first Mardi Gras?", ["1874", "1559", "1950", "1977"], "The first Mardi Gras was in 1874. It paused for about 50 years and returned in 1977."],
];

const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
};

function histInit() {
  seg($("#hub"), [
    ["timeline", "Timeline", histTimeline],
    ["flags", "Five Flags", histFlags],
    ["shaped", "What shaped Pensacola", histShaped],
    ["passport", "History passport", histPassport],
    ["quiz", "Quiz", histQuiz],
  ], "timeline");
}

function histTimeline(box) {
  const eras = HIST_TIMELINE.map((e) => e[0]);
  let era = "";
  box.innerHTML = `<p class="lead">From the first peoples on the bay to the storms of the 2000s. Filter by era or search for a place, a year or a topic.</p>
    <div class="bar"><input class="q" type="search" aria-label="Search the timeline" placeholder="Search: fort, Navy, hurricane, 1859…"></div>
    <div class="chips" role="group" aria-label="Era">${["", ...eras].map((c) => `<button class="chip" data-g="${esc(c)}" aria-pressed="${c == ""}">${c ? esc(c) : "All eras"}</button>`).join("")}</div>
    <p class="count" aria-live="polite"></p><div class="tlbox"></div>${SOURCES}`;
  const Q = box.querySelector(".q");
  const draw = () => {
    const q = Q.value.toLowerCase().trim();
    let n = 0;
    const html = HIST_TIMELINE.filter(([e]) => !era || e == era).map(([e, items]) => {
      const rows = items.filter(([y, t, d]) => !q || (y + " " + t + " " + d).toLowerCase().includes(q));
      n += rows.length;
      return rows.length ? `<h2 class="mh">${esc(e)}</h2><ol class="tl">${rows.map(([y, t, d]) => `<li><span class="yr">${esc(y)}</span><div><h3>${esc(t)}</h3><p>${esc(d)}</p></div></li>`).join("")}</ol>` : "";
    }).join("");
    box.querySelector(".count").textContent = n + (n == 1 ? " event" : " events");
    box.querySelector(".tlbox").innerHTML = html || "<p>No matches. Try a different word or clear the filters.</p>";
  };
  Q.oninput = draw;
  box.onclick = (e) => {
    const c = e.target.closest(".chip");
    if (!c) return;
    era = c.dataset.g;
    box.querySelectorAll(".chip").forEach((b) => b.setAttribute("aria-pressed", b == c));
    draw();
  };
  draw();
}

function histFlags(box) {
  box.innerHTML = `<p class="lead">Pensacola is called the City of Five Flags because five governments have ruled it. Here is each one, and what it left behind.</p>
    <div class="flags">${FLAGS.map(([n, c, yrs, d, see]) => `<article class="flag" style="border-top-color:${c}"><h3>${esc(n)}</h3><p class="yrs">${esc(yrs)}</p><p>${esc(d)}</p><p class="see"><b>See it:</b> ${esc(see)}</p></article>`).join("")}</div>
    <p class="lead">The heritage festival Fiesta Pensacola, first held in 1950, celebrates Luna’s 1559 landing and these five flags. See it on the <a href="things-to-do.html#events">Events</a> tab.</p>${SOURCES}`;
}

function histShaped(box) {
  box.innerHTML = `<p class="lead">Pensacola’s character comes from a few forces that kept repeating. Each one below shows where it started and where you can still feel it today.</p>
    ${FORCES.map(([t, then, now, ps]) => {
      const cards = ps.map((n) => DATA.find((x) => x.n == n)).filter(Boolean).map(placeCard).join("");
      return `<section class="force"><h2 class="mh">${esc(t)}</h2><div class="thennow"><div><h3>How it began</h3><p>${esc(then)}</p></div><div><h3>Today</h3><p>${esc(now)}</p></div></div>${cards ? `<div class="grid">${cards}</div>` : ""}</section>`;
    }).join("")}${SOURCES}`;
  box.onclick = onSave;
}

function histPassport(box) {
  const stops = PASSPORT.map((n) => DATA.find((x) => x.n == n)).filter(Boolean);
  let got = new Set(store.get("vp_passport", []));
  const draw = () => {
    const n = stops.filter((x) => got.has(x.n)).length, pct = Math.round((n / stops.length) * 100);
    box.innerHTML = `<p class="lead">Check off each historic site as you visit it. Your stamps are saved on this device.</p>
      <div class="pp"><div class="ppbar" role="progressbar" aria-valuemin="0" aria-valuemax="${stops.length}" aria-valuenow="${n}" aria-label="Historic sites visited"><i style="width:${pct}%"></i></div><b>${n} of ${stops.length} visited</b></div>
      ${n == stops.length ? '<p class="callout"><b>Passport complete.</b> You have seen Pensacola’s history in person.</p>' : ""}
      <ul class="stops">${stops.map((x) => `<li><label><input type="checkbox" data-k="${esc(x.n)}" ${got.has(x.n) ? "checked" : ""}><span><b>${esc(x.n)}</b><br>${esc(x.d)}</span></label><a class="btn sm alt" href="${esc(mapsUrl(x))}" target="_blank" rel="noopener">Map</a></li>`).join("")}</ul>
      <p><button class="btn alt" id="ppreset">Clear my stamps</button></p>`;
    box.querySelector("#ppreset").onclick = () => { got = new Set(); store.set("vp_passport", []); draw(); };
  };
  box.onchange = (e) => {
    const c = e.target.closest("input[data-k]");
    if (!c) return;
    c.checked ? got.add(c.dataset.k) : got.delete(c.dataset.k);
    store.set("vp_passport", [...got]);
    draw();
    box.querySelector(`input[data-k="${CSS.escape(c.dataset.k)}"]`)?.focus();
  };
  draw();
}

function histQuiz(box) {
  const shuffle = (a) => a.map((v) => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map((p) => p[1]);
  const start = () => {
    const qs = shuffle(QUIZ).map(([q, a, why]) => ({ q, why, opts: shuffle(a.map((t, i) => ({ t, ok: i == 0 }))) }));
    let i = 0, score = 0;
    const ask = () => {
      const x = qs[i];
      box.innerHTML = `<p class="count">Question ${i + 1} of ${qs.length}</p><h2 class="mh" style="margin-top:.4rem">${esc(x.q)}</h2>
        <div class="opts">${x.opts.map((o, k) => `<button class="opt" data-k="${k}">${esc(o.t)}</button>`).join("")}</div><div id="qf" aria-live="polite"></div>`;
      box.querySelector(".opts").onclick = (e) => {
        const b = e.target.closest(".opt");
        if (!b || b.disabled) return;
        const ok = x.opts[+b.dataset.k].ok;
        if (ok) score++;
        box.querySelectorAll(".opt").forEach((el) => { el.disabled = true; el.classList.add(x.opts[+el.dataset.k].ok ? "right" : el == b ? "wrong" : "dim"); });
        box.querySelector("#qf").innerHTML = `<p class="callout"><b>${ok ? "Correct." : "Not quite."}</b> ${esc(x.why)}</p><p><button class="btn" id="nx">${i + 1 < qs.length ? "Next question" : "See my score"}</button></p>`;
        const nx = box.querySelector("#nx");
        nx.onclick = () => (++i < qs.length ? ask() : end());
        nx.focus();
      };
    };
    const end = () => {
      const best = Math.max(score, store.get("vp_quiz_best", 0));
      store.set("vp_quiz_best", best);
      const msg = score >= 7 ? "You could lead the walking tour." : score >= 4 ? "Solid. The timeline has the rest." : "Start with the timeline, then try again.";
      box.innerHTML = `<h2 class="mh" style="margin-top:0">You scored ${score} out of ${qs.length}</h2><p class="lead">${msg} Best score on this device: ${best}.</p><p><button class="btn" id="again">Play again</button> <a class="btn alt" href="history.html#timeline">Read the timeline</a></p>`;
      box.querySelector("#again").onclick = start;
    };
    ask();
  };
  const best = store.get("vp_quiz_best", null);
  box.innerHTML = `<p class="lead">Eight questions about Pensacola’s past. Every answer is explained.${best !== null ? ` Your best score so far: ${best} of ${QUIZ.length}.` : ""}</p><p><button class="btn" id="go">Start the quiz</button></p>`;
  box.querySelector("#go").onclick = start;
}

// Home page "Did you know?" box.
function histHome() {
  const out = $("#dyk"), btn = $("#dykb");
  if (!out || !btn) return;
  let last = -1;
  const show = () => {
    let k;
    do { k = Math.floor(Math.random() * HIST_FACTS.length); } while (k == last && HIST_FACTS.length > 1);
    last = k;
    out.innerHTML = `<b>${esc(HIST_FACTS[k][0])}.</b> ${esc(HIST_FACTS[k][1])}`;
  };
  btn.onclick = show;
  show();
}
