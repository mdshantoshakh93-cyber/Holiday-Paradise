/* ==========================================================================
   Holiday Paradise — Interactive Logic, Effects & Routing
   ========================================================================== */

/* ============ এখানে সহজেই বদলাতে পারবেন ============ */
const WHATSAPP = "8801908822664";
const ADDRESS = ""; // অফিসের ঠিকানা লিখলে যোগাযোগ পেজে দেখাবে

/* চারটি ভিডিও: mp4 ফাইল (videos/ ফোল্ডারে রেখে নাম লিখুন) অথবা YouTube আইডি দিন।
   খালি থাকলে ছবির সিনেমাটিক স্লাইড-প্রিভিউ চলবে। */
const VIDEOS = [
  { t: "মালদ্বীপ", s: "রিসোর্ট ও নীল লেগুন", file: "", yt: "", th: 4 },
  { t: "শ্রীলঙ্কা", s: "সিগিরিয়া ও পাহাড়ি পথ", file: "", yt: "", th: 3 },
  { t: "থাইল্যান্ড", s: "ব্যাংকক ও পাতায়া", file: "", yt: "", th: 10 },
  { t: "নেপাল", s: "কাঠমান্ডু ও নাগরকোট", file: "", yt: "", th: 8 }
];
/* ==================================================== */

const PK = [
  {
    t: "শ্রীলঙ্কা ও মালয়েশিয়া",
    c: "শ্রীলঙ্কা ও মালয়েশিয়া",
    d: "৪ রাত ৫ দিন",
    p: 75000,
    i: 0,
    tag: "জনপ্রিয় কম্বো",
    crop: 0,
    x: ["এয়ার টিকেট", "হোটেল", "পিক-ড্রপ"],
    days: [
      { day: "দিন ১", text: "ঢাকা থেকে কলম্বো ফ্লাইট, এয়ারপোর্ট পিকআপ ও হোটেল চেক-ইন।" },
      { day: "দিন ২", text: "কলম্বো সিটি ট্যুর, সমুদ্রসৈকত ও ঐতিহাসিক স্থান পরিদর্শন।" },
      { day: "দিন ৩", text: "কুয়ালালামপুর যাত্রা, পেট্রোনাস টুইন টাওয়ার ও শহরের রাতের সৌন্দর্য।" },
      { day: "দিন ৪–৫", text: "পুত্রজায়া ও শপিং শেষে এয়ারপোর্ট ড্রপ এবং ঢাকায় ফেরা।" }
    ]
  },
  {
    t: "মালদ্বীপ ও শ্রীলঙ্কা",
    c: "মালদ্বীপ ও শ্রীলঙ্কা",
    d: "৬ রাত ৭ দিন",
    p: 90000,
    i: 1,
    tag: "বেস্টসেলার",
    crop: 4,
    x: ["এয়ার টিকেট", "পিক-ড্রপ", "হোটেল", "ব্রেকফাস্ট"],
    days: [
      { day: "দিন ১–২", text: "মালে আগমন, স্পিডবোট ট্রান্সফার ও নীল লেগুনে রিসোর্ট উপভোগ।" },
      { day: "দিন ৩", text: "স্নরকেলিং, সাদা বালির সৈকত ও সূর্যাস্তের স্মরণীয় সন্ধ্যা।" },
      { day: "দিন ৪–৫", text: "শ্রীলঙ্কা আগমন, ক্যান্ডি ও পাহাড়ি চা-বাগান ভ্রমণ।" },
      { day: "দিন ৬–৭", text: "কলম্বো সিটি ট্যুর ও শপিং শেষে এয়ারপোর্ট ড্রপ।" }
    ]
  },
  {
    t: "থাইল্যান্ড: ব্যাংকক ও পাতায়া",
    c: "থাইল্যান্ড",
    d: "৩ রাত ৪ দিন",
    p: 60000,
    i: 2,
    tag: "ফ্যামিলি ফেভারিট",
    crop: 10,
    x: ["কোরাল আইল্যান্ড ট্যুর", "হোটেল"],
    days: [
      { day: "দিন ১", text: "ব্যাংকক আগমন ও সরাসরি পাতায়া হোটেলে ট্রান্সফার।" },
      { day: "দিন ২", text: "স্পিডবোটে কোরাল আইল্যান্ড ভ্রমণ ও দুপুরের খাবার।" },
      { day: "দিন ৩", text: "ব্যাংকক ফেরা, ওয়াট অরুণ ও শহরের জনপ্রিয় মার্কেট ঘুরে দেখা।" },
      { day: "দিন ৪", text: "ব্রেকফাস্ট শেষে এয়ারপোর্ট ড্রপ ও দেশে ফেরা।" }
    ]
  },
  {
    t: "নেপাল: কাঠমান্ডু–নাগরকোট",
    c: "নেপাল",
    d: "৩ রাত ৪ দিন",
    p: 54999,
    i: 3,
    tag: "বাজেট ফ্রেন্ডলি",
    crop: 8,
    x: ["কাঠমান্ডু", "নাগরকোট", "হোটেল"],
    days: [
      { day: "দিন ১", text: "কাঠমান্ডু এয়ারপোর্ট পিকআপ ও থামেল এলাকায় চেক-ইন।" },
      { day: "দিন ২", text: "ঐতিহাসিক স্তূপা দর্শন শেষে পাহাড়ি নাগরকোট যাত্রা।" },
      { day: "দিন ৩", text: "নাগরকোট থেকে হিমালয়ের সূর্যোদয় উপভোগ ও কাঠমান্ডু ফেরা।" },
      { day: "দিন ৪", text: "সকালের নাশতা শেষে এয়ারপোর্ট ড্রপ।" }
    ]
  },
  {
    t: "শীতকালীন মালদ্বীপ ও শ্রীলঙ্কা",
    c: "মালদ্বীপ ও শ্রীলঙ্কা",
    d: "৬ রাত ৭ দিন",
    p: 90000,
    i: 4,
    tag: "ভিসা ঝামেলা নেই",
    crop: 5,
    x: ["ভিসার ঝামেলা নেই", "হোটেল"],
    days: [
      { day: "দিন ১–৩", text: "শীতকালীন মনোরম আবহাওয়ায় মালদ্বীপের দ্বীপ ও সমুদ্র ভ্রমণ।" },
      { day: "দিন ৪–৬", text: "শ্রীলঙ্কার উপকূলীয় সৈকত, বৌদ্ধ মন্দির ও প্রাকৃতিক সৌন্দর্য।" },
      { day: "দিন ৭", text: "স্মরণীয় ছবি ও অভিজ্ঞতা নিয়ে ঢাকায় প্রত্যাবর্তন।" }
    ]
  },
  {
    t: "মালদ্বীপ ও শ্রীলঙ্কা স্পেশাল",
    c: "মালদ্বীপ ও শ্রীলঙ্কা",
    d: "৬ রাত ৭ দিন",
    p: 88000,
    i: 5,
    tag: "বিশেষ অফার",
    crop: 3,
    x: ["বিশেষ অফার", "হোটেল"],
    days: [
      { day: "দিন ১–৩", text: "মালদ্বীপে আরামদায়ক অবস্থান, বিচ ওয়াক ও আইল্যান্ড এক্সপ্লোর।" },
      { day: "দিন ৪–৬", text: "শ্রীলঙ্কার ঐতিহ্যবাহী শহর, সিগিরিয়া ভিউ ও স্থানীয় খাবার।" },
      { day: "দিন ৭", text: "হোটেল চেক-আউট ও এয়ারপোর্ট ট্রান্সফার।" }
    ]
  }
];

const DEST = [
  { n: "মালদ্বীপ", en: "MALDIVES", c: 4, k: 1, d: "নীল লেগুন, ওভারওয়াটার ভিলা আর সাদা বালির সৈকত। বিশ্রাম ও সমুদ্র যাঁদের প্রিয়, তাঁদের জন্য সেরা গন্তব্য।", h: ["ওভারওয়াটার রিসোর্ট", "লেগুন ও সৈকত", "স্নরকেলিং"], b: "নভেম্বর থেকে এপ্রিল" },
  { n: "শ্রীলঙ্কা", en: "SRI LANKA", c: 3, k: 0, d: "প্রাচীন সিগিরিয়া রক ফোর্ট, সবুজ পাহাড়, বৌদ্ধ মন্দির আর শান্ত সৈকতের দেশ।", h: ["সিগিরিয়া রক", "বৌদ্ধ মন্দির", "উপকূলের সৈকত"], b: "ডিসেম্বর থেকে মার্চ" },
  { n: "মালয়েশিয়া", en: "MALAYSIA", c: 0, k: 0, d: "আধুনিক শহর কুয়ালালামপুর, পেট্রোনাস টাওয়ার আর পুত্রজায়ার অনন্য স্থাপত্য।", h: ["পেট্রোনাস টাওয়ার", "পুত্রজায়া", "শহর ভ্রমণ"], b: "সারা বছর ভ্রমণযোগ্য" },
  { n: "থাইল্যান্ড", en: "THAILAND", c: 10, k: 2, d: "ব্যাংককের মন্দির ও প্রাণবন্ত শহর, সঙ্গে পাতায়ার সৈকত আর কোরাল আইল্যান্ড।", h: ["ওয়াট অরুণ", "পাতায়া", "কোরাল আইল্যান্ড"], b: "নভেম্বর থেকে ফেব্রুয়ারি" },
  { n: "নেপাল", en: "NEPAL", c: 8, k: 3, d: "কাঠমান্ডুর ঐতিহ্যবাহী স্তূপা ও পুরনো এলাকা, আর নাগরকোট থেকে হিমালয়ের দৃশ্য।", h: ["কাঠমান্ডু", "নাগরকোট", "হিমালয়ের দৃশ্য"], b: "অক্টোবর–নভেম্বর ও মার্চ–এপ্রিল" }
];

const GALLERY = [
  { src: CROPS[4], title: "মালদ্বীপ লেগুন রিসোর্ট", cat: "মালদ্বীপ", tall: true },
  { src: CROPS[3], title: "সিগিরিয়া ও শ্রীলঙ্কা প্রকৃতি", cat: "শ্রীলঙ্কা" },
  { src: CROPS[10], title: "ব্যাংকক ও পাতায়া সৈকত", cat: "থাইল্যান্ড" },
  { src: CROPS[0], title: "কুয়ালালামপুর সিটি স্কাইলাইন", cat: "মালয়েশিয়া" },
  { src: CROPS[8], title: "কাঠমান্ডু ও হিমালয়ের দৃশ্য", cat: "নেপাল", tall: true },
  { src: CROPS[5], title: "মালদ্বীপ সাদা বালির দ্বীপ", cat: "মালদ্বীপ" },
  { src: CROPS[1], title: "প্রিমিয়াম রিসোর্ট অভিজ্ঞতা", cat: "মালদ্বীপ" },
  { src: CROPS[2], title: "থাইল্যান্ড আইল্যান্ড ট্যুর", cat: "থাইল্যান্ড" },
  { src: CROPS[9], title: "শ্রীলঙ্কা ঐতিহ্য ও সংস্কৃতি", cat: "শ্রীলঙ্কা" },
  { src: POSTERS[1], title: "মালদ্বীপ ও শ্রীলঙ্কা প্যাকেজ", cat: "পোস্টার" },
  { src: POSTERS[2], title: "থাইল্যান্ড স্পেশাল প্যাকেজ", cat: "পোস্টার" },
  { src: POSTERS[3], title: "নেপাল ট্যুর প্যাকেজ", cat: "পোস্টার" }
];

const $ = id => document.getElementById(id);
const bn = n => n.toLocaleString("bn-BD");
const tk = n => bn(n) + " টাকা";
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

$("yr").textContent = bn(new Date().getFullYear());

/* ============ 1. Hero Photo Wall + Accessible Pause Control ============ */
const cols = [[0, 4, 8, 5], [10, 3, 2, 9], [1, 6, 7], [5, 2, 0, 4]];
$("wall").innerHTML = cols
  .map(c => `<div class="col">${[...c, ...c].map(k => `<img src="${CROPS[k]}" alt="">`).join("")}</div>`)
  .join("");

const wallBtn = $("wall-toggle");
if (reducedMotion) {
  wallBtn.hidden = true;
} else {
  wallBtn.onclick = () => {
    const paused = $("wall").classList.toggle("paused");
    wallBtn.textContent = paused ? "চালু করুন" : "বিরতি দিন";
  };
}

/* ============ 2. Selects, Tabs, Packages & Bento Destinations ============ */
const cats = [...new Set(PK.map(p => p.c))];
$("qd").innerHTML = '<option value="">সব গন্তব্য</option>' + cats.map(c => `<option>${c}</option>`).join("");
$("qp").innerHTML = [1, 2, 3, 4, 5, 6]
  .map(n => `<option value="${n}"${n === 2 ? " selected" : ""}>${bn(n)} জন</option>`)
  .join("");
const pkgOpts = PK.map((p, k) => `<option value="${k}">${p.t} (${p.d})</option>`).join("");
$("pkg").innerHTML = pkgOpts;
$("mpkg").innerHTML = pkgOpts;
$("tabs").innerHTML = ["সব", ...cats]
  .map((c, i) => `<button class="tab${i ? "" : " on"}" role="tab" aria-selected="${i ? "false" : "true"}" data-c="${i ? c : ""}">${c}</button>`)
  .join("");

$("grid").innerHTML = PK.map((p, k) => `
  <article class="card rv" data-c="${p.c}">
    <div class="card-glare" aria-hidden="true"></div>
    <button class="ph" type="button" data-poster="${p.i}" aria-label="${p.t} পোস্টার বড় করে দেখুন">
      <img loading="lazy" decoding="async" src="${POSTERS[p.i]}" alt="${p.t}">
      <span class="zoom-pill"><svg class="i" style="width:14px;height:14px"><use href="#zoom"/></svg>বড় করে দেখুন</span>
    </button>
    <div class="cb">
      <div class="cb-top">
        <span class="cb-cat">${p.c}</span>
        <div class="cb-badges">
          <span class="cb-tag">${p.tag}</span>
          <span class="cb-dur">${p.d}</span>
        </div>
      </div>
      <h3>${p.t}</h3>
      <div class="inc">${p.x.map(x => `<span>${x}</span>`).join("")}</div>
      <div class="buy">
        <div class="pr"><small>জনপ্রতি</small><b>${bn(p.p)}৳</b></div>
        <div class="card-acts">
          <button class="btn xs outline" type="button" data-itin="${k}">বিস্তারিত</button>
          <button class="btn sm" type="button" data-k="${k}">বুক করুন</button>
        </div>
      </div>
    </div>
  </article>
`).join("");

function filter(c) {
  document.querySelectorAll("#tabs .tab").forEach(t => {
    const active = t.dataset.c === c;
    t.classList.toggle("on", active);
    t.setAttribute("aria-selected", active ? "true" : "false");
  });
  document.querySelectorAll("#grid .card").forEach(x => {
    x.hidden = !!c && x.dataset.c !== c;
  });
}
$("tabs").onclick = e => {
  const t = e.target.closest(".tab");
  if (t) filter(t.dataset.c);
};

// Editorial Bento Grid on Home
$("tiles").innerHTML = DEST.map(d => `
  <a class="tile rv" href="#/destinations">
    <img loading="lazy" src="${CROPS[d.c]}" alt="${d.n}">
    <span class="tile-tag">${d.en}</span>
    <div class="tile-cap">
      <div>
        <h3>${d.n}</h3>
        <small>${bn(PK[d.k].p)}৳ থেকে • ${d.b}</small>
      </div>
      <span class="tile-arrow" aria-hidden="true"><svg class="i"><use href="#arw"/></svg></span>
    </div>
  </a>
`).join("");

// Destination Detail Rows
$("dest").innerHTML = DEST.map(d => `
  <div class="dr rv">
    <div class="di"><img loading="lazy" src="${CROPS[d.c]}" alt="${d.n}"></div>
    <div>
      <span class="eyebrow">${d.en}</span>
      <h2>${d.n}</h2>
      <p>${d.d}</p>
      <div class="mt">
        <div><b>ভ্রমণের সেরা সময়</b>${d.b}</div>
        <div><b>জনপ্রিয় প্যাকেজ</b>${PK[d.k].d}, জনপ্রতি ${bn(PK[d.k].p)}৳</div>
      </div>
      <div class="hl">${d.h.map(x => `<span>${x}</span>`).join("")}</div>
      <div style="margin-top:26px;display:flex;gap:10px;flex-wrap:wrap">
        <button class="btn dark" type="button" data-k="${d.k}">এই প্যাকেজ বুক করুন</button>
        <button class="btn outline" type="button" data-itin="${d.k}">ভ্রমণসূচি দেখুন</button>
      </div>
    </div>
  </div>
`).join("");

/* ============ 3. Subtle 3D Magnetic Tilt + Cursor Specular Glare ============ */
if (!reducedMotion && matchMedia("(pointer: fine)").matches) {
  document.querySelectorAll(".card").forEach(card => {
    card.addEventListener("pointerenter", () => card.classList.add("tilting"));
    card.addEventListener("pointermove", e => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const rx = (0.5 - py) * 5.5;
      const ry = (px - 0.5) * 6.5;
      card.style.setProperty("--gx", (px * 100).toFixed(1) + "%");
      card.style.setProperty("--gy", (py * 100).toFixed(1) + "%");
      card.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-6px)`;
    });
    card.addEventListener("pointerleave", () => {
      card.classList.remove("tilting");
      card.style.transform = "";
    });
  });
}

/* ============ 4. New Editorial Photo Gallery Page ============ */
const galCats = ["সব", ...new Set(GALLERY.map(g => g.cat))];
$("gal-tabs").innerHTML = galCats
  .map((c, i) => `<button class="tab${i ? "" : " on"}" role="tab" aria-selected="${i ? "false" : "true"}" data-gc="${i ? c : ""}">${c}</button>`)
  .join("");

$("gal-grid").innerHTML = GALLERY.map((g, idx) => `
  <button class="gal-item rv${g.tall ? " tall" : ""}" type="button" data-gc="${g.cat}" data-gal="${idx}" aria-label="${g.title} বড় করে দেখুন">
    <img loading="lazy" src="${g.src}" alt="${g.title}">
    <div class="gal-cap"><b>${g.title}</b><span>${g.cat}</span></div>
  </button>
`).join("");

$("gal-tabs").onclick = e => {
  const t = e.target.closest(".tab");
  if (!t) return;
  const c = t.dataset.gc;
  document.querySelectorAll("#gal-tabs .tab").forEach(b => {
    const on = b.dataset.gc === c;
    b.classList.toggle("on", on);
    b.setAttribute("aria-selected", on ? "true" : "false");
  });
  document.querySelectorAll("#gal-grid .gal-item").forEach(item => {
    item.hidden = !!c && item.dataset.gc !== c;
  });
};

/* ============ 5. Native <dialog> Modals + Safari Light-Dismiss Fallback ============ */
if (!("closedBy" in HTMLDialogElement.prototype)) {
  const outside = (e, dlg) => {
    const r = dlg.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  document.querySelectorAll('dialog[closedby="any"]').forEach(dlg => {
    let pressedOutside = false;
    dlg.addEventListener("pointerdown", e => { pressedOutside = outside(e, dlg); });
    dlg.addEventListener("pointerup", e => { if (pressedOutside && outside(e, dlg)) dlg.close(); });
  });
}

const lb = $("lb"), lbx = $("lbx");
let timer;

function openLB(html, init) {
  clearInterval(timer);
  lbx.innerHTML = html + '<button class="lbc" type="button" aria-label="বন্ধ করুন">×</button>';
  lbx.querySelector(".lbc").onclick = () => lb.close();
  if (!lb.open) lb.showModal();
  if (init) init();
}
lb.addEventListener("close", () => {
  clearInterval(timer);
  lbx.innerHTML = "";
  lb.returnValue = "";
});

// Itinerary Quick-View Dialog
const itinDlg = $("itin-dlg");
function openItinerary(k) {
  const p = PK[k];
  $("itin-content").innerHTML = `
    <div class="itin-hero">
      <img src="${CROPS[p.crop]}" alt="${p.t}">
      <button class="itin-close" type="button" aria-label="বন্ধ করুন">×</button>
      <div class="itin-head">
        <span>${p.d} • ${p.tag}</span>
        <h1 id="itin-title">${p.t}</h1>
      </div>
    </div>
    <div class="itin-body">
      <div>
        <h3 style="font-size:17px;color:var(--navy);margin-bottom:10px">প্যাকেজে যা অন্তর্ভুক্ত</h3>
        <div class="inc">${p.x.map(x => `<span>${x}</span>`).join("")}</div>
      </div>
      <div>
        <h3 style="font-size:17px;color:var(--navy);margin-bottom:10px">সম্ভাব্য ভ্রমণসূচি</h3>
        <div class="itin-days">
          ${p.days.map(d => `<div class="itin-day"><b>${d.day}</b><p>${d.text}</p></div>`).join("")}
        </div>
      </div>
      <div class="itin-foot">
        <div class="pr"><small>জনপ্রতি প্যাকেজ মূল্য</small><b>${bn(p.p)}৳</b></div>
        <div style="display:flex;gap:10px;flex-wrap:wrap">
          <button class="btn outline sm" type="button" data-poster="${p.i}">পোস্টার দেখুন</button>
          <button class="btn dark" type="button" data-book-from-itin="${k}">এই প্যাকেজ বুক করুন</button>
        </div>
      </div>
    </div>
  `;
  $("itin-content").querySelector(".itin-close").onclick = () => itinDlg.close();
  $("itin-content").querySelector("[data-book-from-itin]").onclick = () => {
    itinDlg.close();
    openBookingModal(k);
  };
  itinDlg.showModal();
}
itinDlg.addEventListener("close", () => { itinDlg.returnValue = ""; });

/* ============ 6. Videos Section ============ */
$("vg").innerHTML = VIDEOS.map((v, k) => `
  <button class="v rv" type="button" data-v="${k}" aria-label="${v.t} ভিডিও চালান">
    ${v.file ? `<video src="${v.file}" muted loop playsinline preload="metadata" poster="${CROPS[v.th]}"></video>` : `<img loading="lazy" src="${CROPS[v.th]}" alt="${v.t}">`}
    <span class="pl" aria-hidden="true"><svg class="i"><use href="#pp"/></svg></span>
    <span class="vt"><b>${v.t}</b><span>${v.s}</span></span>
  </button>
`).join("");

document.querySelectorAll(".v video").forEach(v => {
  const b = v.parentElement;
  b.onmouseenter = () => v.play().catch(() => {});
  b.onmouseleave = () => v.pause();
});

function playVideo(k) {
  const v = VIDEOS[k];
  if (v.yt) {
    return openLB(`<iframe src="https://www.youtube.com/embed/${v.yt}?autoplay=1&rel=0" allow="autoplay;fullscreen" allowfullscreen title="${v.t}"></iframe><p class="lb-cap">${v.t} — ${v.s}</p>`);
  }
  if (v.file) {
    return openLB(`<video src="${v.file}" controls autoplay playsinline></video><p class="lb-cap">${v.t} — ${v.s}</p>`);
  }
  const set = [v.th, ...CROPS.map((_, i) => i).filter(i => i !== v.th).slice(0, 3)];
  openLB(
    `<div class="kb">${set.map(i => `<img src="${CROPS[i]}" alt="${v.t}">`).join("")}</div><p class="lb-cap">${v.t} — ${v.s}</p>`,
    () => {
      const im = lbx.querySelectorAll(".kb img");
      let n = 0;
      const step = () => {
        im.forEach((x, i) => {
          x.classList.remove("on");
          if (i === n) { void x.offsetWidth; x.classList.add("on"); }
        });
        n = (n + 1) % im.length;
      };
      step();
      timer = setInterval(step, 4500);
    }
  );
}

/* ============ 7. Global Delegated Clicks ============ */
document.addEventListener("click", e => {
  const po = e.target.closest("[data-poster]");
  if (po) {
    if (itinDlg.open) itinDlg.close();
    openLB(`<img src="${POSTERS[po.dataset.poster]}" alt="প্যাকেজ পোস্টার">`);
    return;
  }
  const gal = e.target.closest("[data-gal]");
  if (gal) {
    const item = GALLERY[+gal.dataset.gal];
    openLB(`<img src="${item.src}" alt="${item.title}"><p class="lb-cap">${item.title} • ${item.cat}</p>`);
    return;
  }
  const it = e.target.closest("[data-itin]");
  if (it) {
    openItinerary(+it.dataset.itin);
    return;
  }
  const vv = e.target.closest("[data-v]");
  if (vv) {
    playVideo(+vv.dataset.v);
    return;
  }
  const bk = e.target.closest("[data-k]");
  if (bk) {
    openBookingModal(+bk.dataset.k);
    return;
  }
  const ob = e.target.closest("[data-open-book]");
  if (ob) {
    openBookingModal(+ob.dataset.openBook || 0);
  }
});

/* ============ 8. Quick Search & Booking Form ============ */
$("qs").onsubmit = e => {
  e.preventDefault();
  filter($("qd").value);
  if ($("qdate").value) $("date").value = $("qdate").value;
  pax = +$("qp").value;
  calc();
  $("packages").scrollIntoView({ behavior: "smooth" });
};

const today = new Date().toISOString().split("T")[0];
$("date").min = $("qdate").min = $("mdate").min = today;

let pax = 2;
function calc() {
  const p = PK[$("pkg").value];
  $("s1").textContent = p.t;
  $("s2").textContent = p.d;
  $("s3").textContent = tk(p.p);
  $("s4").textContent = bn(pax) + " জন";
  $("s5").textContent = tk(p.p * pax);
  $("pax").textContent = bn(pax);
}
$("pkg").onchange = calc;
$("pl").onclick = () => { pax = Math.min(30, pax + 1); calc(); };
$("mi").onclick = () => { pax = Math.max(1, pax - 1); calc(); };
calc();

/* Instant Booking Popup Modal Logic */
const bookDlg = $("book-dlg");
let mpax = 2;

function calcModal() {
  const p = PK[$("mpkg").value];
  $("ms1").textContent = p.t;
  $("ms2").textContent = `${p.d} • জনপ্রতি ${bn(p.p)}৳`;
  $("ms4").textContent = `${bn(mpax)} জন • আনুমানিক মোট`;
  $("ms5").textContent = tk(p.p * mpax);
  $("mpax").textContent = bn(mpax);
}

function setMenuOpen(open) {
  $("burger").classList.toggle("x", open);
  $("menu").classList.toggle("on", open);
  $("nav").classList.toggle("menu-open", open);
  $("burger").setAttribute("aria-expanded", open ? "true" : "false");
  document.body.style.overflow = open ? "hidden" : "";
}

function openBookingModal(k) {
  if ($("menu").classList.contains("on")) {
    setMenuOpen(false);
  }
  $("mpkg").value = String(k ?? 0);
  if ($("qdate").value && !$("mdate").value) $("mdate").value = $("qdate").value;
  mpax = pax;
  calcModal();
  if (!bookDlg.open) bookDlg.showModal();
}

$("mpkg").onchange = calcModal;
$("mpl").onclick = () => { mpax = Math.min(30, mpax + 1); calcModal(); };
$("mmi").onclick = () => { mpax = Math.max(1, mpax - 1); calcModal(); };
bookDlg.addEventListener("close", () => { bookDlg.returnValue = ""; });
calcModal();

function completeBooking(pkgIdx, nameVal, phoneVal, dateVal, paxCount, msgVal) {
  const p = PK[pkgIdx];
  const id = "HP-" + Date.now().toString(36).toUpperCase().slice(-6);
  const total = p.p * paxCount;
  const txt = encodeURIComponent(
    `বুকিং আইডি: ${id}\nপ্যাকেজ: ${p.t} (${p.d})\nনাম: ${nameVal}\nমোবাইল: ${phoneVal}\nতারিখ: ${dateVal}\nভ্রমণকারী: ${paxCount} জন\nমোট (আনুমানিক): ${total} টাকা\nঅনুরোধ: ${msgVal || "-"}`
  );
  try {
    const L = JSON.parse(localStorage.getItem("hp_bookings") || "[]");
    L.push({ id, pkg: p.t, name: nameVal, phone: phoneVal, date: dateVal, pax: paxCount, total });
    localStorage.setItem("hp_bookings", JSON.stringify(L));
  } catch (_) {}
  $("ti").textContent = id;
  $("tm").textContent = `ধন্যবাদ ${nameVal}। আনুমানিক মোট ${tk(total)}। আমাদের প্রতিনিধি শীঘ্রই কল করবেন।`;
  $("tw").href = `https://wa.me/${WHATSAPP}?text=${txt}`;
  toastDlg.showModal();
}

$("mform").onsubmit = e => {
  e.preventDefault();
  let ok = true;
  [
    ["mname", v => v.trim().length > 2],
    ["mphone", v => /^(\+?88)?01[3-9]\d{8}$/.test(v.replace(/[\s-]/g, ""))],
    ["mdate", v => !!v]
  ].forEach(([id, fn]) => {
    const valid = fn($(id).value);
    $(id).classList.toggle("bad", !valid);
    if (!valid) ok = false;
  });
  if (!ok) {
    document.querySelector("#mform .bad")?.focus();
    return;
  }
  const pkgIdx = $("mpkg").value;
  const nameVal = $("mname").value.trim();
  const phoneVal = $("mphone").value.trim();
  const dateVal = $("mdate").value;
  const msgVal = $("mmsg").value.trim();
  const count = mpax;
  bookDlg.close();
  $("mform").reset();
  mpax = 2;
  calcModal();
  completeBooking(pkgIdx, nameVal, phoneVal, dateVal, count, msgVal);
};

const toastDlg = $("toast");
toastDlg.addEventListener("close", () => { toastDlg.returnValue = ""; });

$("form").onsubmit = e => {
  e.preventDefault();
  let ok = true;
  [
    ["name", v => v.trim().length > 2],
    ["phone", v => /^(\+?88)?01[3-9]\d{8}$/.test(v.replace(/[\s-]/g, ""))],
    ["date", v => !!v]
  ].forEach(([id, fn]) => {
    const valid = fn($(id).value);
    $(id).classList.toggle("bad", !valid);
    if (!valid) ok = false;
  });
  if (!ok) {
    document.querySelector("#form .bad")?.focus();
    return;
  }
  const pkgIdx = $("pkg").value;
  const nameVal = $("name").value.trim();
  const phoneVal = $("phone").value.trim();
  const dateVal = $("date").value;
  const msgVal = $("msg").value.trim();
  const count = pax;
  $("form").reset();
  pax = 2;
  calc();
  completeBooking(pkgIdx, nameVal, phoneVal, dateVal, count, msgVal);
};

$("wa").href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent("হ্যালো, Holiday Paradise-এর ট্যুর প্যাকেজ সম্পর্কে জানতে চাই।")}`;

/* ============ 9. CTA Band, Images, Checklist & Contact Form ============ */
document.querySelectorAll("img[data-c]").forEach(i => { i.src = CROPS[+i.dataset.c]; });

const BAND = `
<section style="padding:0 0 88px">
  <div class="wrap">
    <div class="band rv grain">
      <div>
        <h2>নিজের মতো করে কাস্টম ট্যুর সাজাতে চান?</h2>
        <p>যাত্রার তারিখ, বাজেট আর ভ্রমণকারীর সংখ্যা বলুন—আমরা সেরা পরিকল্পনা তৈরি করে দেব।</p>
      </div>
      <div class="band-acts">
        <a class="btn" href="tel:01908822664">কল করুন: 01908-822664</a>
        <button class="btn line" type="button" data-open-book="0">অনলাইনে বুক করুন</button>
      </div>
    </div>
  </div>
</section>`;
document.querySelectorAll(".ctaslot").forEach(s => { s.innerHTML = BAND; });

if (ADDRESS) {
  $("addr").hidden = false;
  $("addrt").textContent = ADDRESS;
}

// Travel Checklist
(function () {
  const bx = [...document.querySelectorAll("#ck input")];
  let saved = [];
  try { saved = JSON.parse(localStorage.getItem("hp_ck") || "[]"); } catch (_) {}
  const update = () => {
    const n = bx.filter(b => b.checked).length;
    $("cbar").style.width = (n / bx.length) * 100 + "%";
    $("cpct").textContent = bn(n) + "/" + bn(bx.length) + " সম্পন্ন";
    try { localStorage.setItem("hp_ck", JSON.stringify(bx.map(b => b.checked))); } catch (_) {}
  };
  bx.forEach((b, i) => { b.checked = !!saved[i]; b.onchange = update; });
  update();
})();

// Contact Form
$("cf").onsubmit = e => {
  e.preventDefault();
  let ok = true;
  [
    ["cn", v => v.trim().length > 2],
    ["cp", v => /^(\+?88)?01[3-9]\d{8}$/.test(v.replace(/[\s-]/g, ""))],
    ["cm", v => v.trim().length > 3]
  ].forEach(([id, fn]) => {
    const valid = fn($(id).value);
    $(id).classList.toggle("bad", !valid);
    if (!valid) ok = false;
  });
  if (!ok) {
    document.querySelector("#cf .bad")?.focus();
    return;
  }
  open(
    `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`নাম: ${$("cn").value}\nমোবাইল: ${$("cp").value}\n${$("cm").value}`)}`,
    "_blank",
    "noopener"
  );
  $("cf").reset();
};

/* ============ 10. Navigation, Scroll Reveals, Animated Counters & Router ============ */
$("burger").onclick = () => {
  setMenuOpen(!$("menu").classList.contains("on"));
};
$("menu").onclick = e => {
  if (e.target.tagName === "A" || e.target.tagName === "BUTTON") {
    setMenuOpen(false);
  }
};

addEventListener("scroll", () => {
  $("nav").classList.toggle("sh", scrollY > 20);
  $("up").classList.toggle("on", scrollY > 700);
}, { passive: true });

$("up").onclick = () => scrollTo({ top: 0, behavior: "smooth" });

// Scroll Reveal Observer
const io = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in");
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });

document.querySelectorAll(".rv").forEach((el, i) => {
  el.style.transitionDelay = (i % 4) * 70 + "ms";
  io.observe(el);
});

// Animated Number Counters
if (!reducedMotion) {
  const countIO = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = +el.dataset.count;
      const suffix = el.dataset.suffix || "";
      const start = performance.now();
      const dur = 1100;
      const tick = now => {
        const p = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = bn(Math.round(target * eased)) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      countIO.unobserve(el);
    });
  }, { threshold: 0.4 });
  document.querySelectorAll("[data-count]").forEach(el => countIO.observe(el));
}

// Hash Router
const PAGES = {
  about: "আমাদের সম্পর্কে",
  services: "সেবাসমূহ",
  destinations: "গন্তব্য",
  gallery: "ভ্রমণ গ্যালারি",
  contact: "যোগাযোগ",
  terms: "শর্তাবলি"
};

function route() {
  const h = decodeURIComponent(location.hash);
  let name = "home", anchor = "";
  if (h.startsWith("#/")) {
    const n = h.slice(2).split("/")[0];
    if (PAGES[n]) name = n;
  } else if (h.length > 1) {
    anchor = h.slice(1);
  }
  document.querySelectorAll(".pg").forEach(p => { p.hidden = p.id !== "p-" + name; });
  document.title = (PAGES[name] ? PAGES[name] + " | " : "") + "Holiday Paradise | ট্যুর ও ট্রাভেল এজেন্সি";
  document.querySelectorAll(".menu a[data-p]").forEach(a => {
    a.classList.toggle("act", a.dataset.p === name && !anchor);
  });
  // Trigger reveals on newly shown page
  document.querySelectorAll(`#p-${name} .rv`).forEach(el => io.observe(el));
  const target = anchor && document.getElementById(anchor);
  requestAnimationFrame(() => (target ? target.scrollIntoView() : scrollTo(0, 0)));
}

function go(id) {
  location.hash === "#" + id ? route() : (location.hash = id);
}

addEventListener("hashchange", route);
route();

// Preloader dismiss
const off = () => $("pre").classList.add("off");
addEventListener("load", () => setTimeout(off, 320));
setTimeout(off, 2500);
