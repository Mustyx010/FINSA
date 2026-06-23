// DATA
const PLAYERS = [
  { id:1,  name:"Abdullahi Musa",  number:1,  position:"Goalkeeper", age:22, height:"1.88m", weight:"82kg",  goals:0,  assists:0, appearances:12, cleanSheets:7,    captain:false, bio:"Commanding presence between the sticks. Known for his shot-stopping reflexes and vocal leadership that organises the entire back line." },
  { id:2,  name:"Femi Olawale",    number:2,  position:"Defender",   age:20, height:"1.77m", weight:"74kg",  goals:1,  assists:4, appearances:12, cleanSheets:null, captain:false, bio:"Versatile and composed defender equally comfortable at centre-back or right back. Reads the game beyond his years." },
  { id:3,  name:"Segun Bello",     number:3,  position:"Defender",   age:20, height:"1.75m", weight:"72kg",  goals:0,  assists:2, appearances:11, cleanSheets:null, captain:false, bio:"Energetic right back with blistering pace down the flank. His recovery tackles have saved Finsa on countless occasions." },
  { id:4,  name:"Tunde Adeyemi",   number:4,  position:"Defender",   age:21, height:"1.82m", weight:"78kg",  goals:2,  assists:1, appearances:14, cleanSheets:null, captain:false, bio:"Solid centre-back with excellent aerial ability and an imposing presence. A rock at the heart of the Finsa defence." },
  { id:5,  name:"Emeka Okafor",    number:5,  position:"Defender",   age:23, height:"1.80m", weight:"76kg",  goals:1,  assists:3, appearances:13, cleanSheets:null, captain:false, bio:"Left-footed defender who loves to join attacks. His deliveries from set pieces are a constant threat to opposition keepers." },
  { id:6,  name:"Yusuf Ibrahim",   number:6,  position:"Midfielder", age:22, height:"1.76m", weight:"74kg",  goals:3,  assists:6, appearances:15, cleanSheets:null, captain:false, bio:"The engine room of Finsa FC. Dictates tempo from deep midfield with precise short passing and excellent positional awareness." },
  { id:7,  name:"Daniel Akin",     number:7,  position:"Forward",    age:20, height:"1.70m", weight:"67kg",  goals:9,  assists:5, appearances:15, cleanSheets:null, captain:false, bio:"Pacy winger with dribbling skills that leave defenders flat-footed. His direct running stretches backlines and creates space." },
  { id:8,  name:"Chukwudi Eze",    number:8,  position:"Midfielder", age:21, height:"1.74m", weight:"70kg",  goals:5,  assists:4, appearances:14, cleanSheets:null, captain:false, bio:"Box-to-box midfielder with a powerful shot and relentless work rate. Wins the ball and immediately sets the team in motion." },
  { id:9,  name:"Samson Dada",     number:9,  position:"Forward",    age:21, height:"1.76m", weight:"73kg",  goals:8,  assists:6, appearances:14, cleanSheets:null, captain:false, bio:"Powerful target striker who holds up play brilliantly. His link-up play brings teammates into the game at crucial moments." },
  { id:10, name:"Rasheed Lawal",   number:10, position:"Midfielder", age:22, height:"1.72m", weight:"68kg",  goals:7,  assists:9, appearances:15, cleanSheets:null, captain:false, bio:"The creative heartbeat of Finsa FC. Sees passes others miss, and is a constant threat from set pieces and open play alike." },
  { id:11, name:"Kelvin Obi",      number:11, position:"Forward",    age:23, height:"1.78m", weight:"75kg",  goals:12, assists:3, appearances:15, cleanSheets:null, captain:true,  bio:"Captain and top scorer. Clinical in front of goal with both feet. His leadership on and off the pitch defines the Finsa spirit." },
  { id:12, name:"Ahmed Sule",      number:17, position:"Forward",    age:19, height:"1.71m", weight:"66kg",  goals:4,  assists:2, appearances:10, cleanSheets:null, captain:false, bio:"The brightest young talent in the squad. Electric off the bench with pace and an eye for goal that belies his young age." },
];

const GALLERY = [
  { id:1, category:"Match Day",  emoji:"&#127967;", bg:"linear-gradient(135deg,#1a0533,#3b0764)", title:"Pre-match Warmup",      date:"Mar 2025", desc:"The squad warming up before the big departmental clash." },
  { id:2, category:"Training",   emoji:"&#9917;",   bg:"linear-gradient(135deg,#0c2340,#1e3a5f)", title:"Tactical Drills",        date:"Feb 2025", desc:"Coach running the squad through set-piece routines." },
  { id:3, category:"Match Day",  emoji:"&#127881;", bg:"linear-gradient(135deg,#14532d,#166534)", title:"Victory Celebration",    date:"Mar 2025", desc:"Finsa FC celebrate a hard-fought 3-1 win." },
  { id:4, category:"Team Photo", emoji:"&#128248;", bg:"linear-gradient(135deg,#3b0764,#6d28d9)", title:"2024/25 Squad Photo",    date:"Jan 2025", desc:"The full Finsa FC squad ahead of the new season." },
  { id:5, category:"Training",   emoji:"&#127939;", bg:"linear-gradient(135deg,#1c1917,#292524)", title:"Fitness Session",        date:"Feb 2025", desc:"Pre-season conditioning - building endurance for the grind." },
  { id:6, category:"Match Day",  emoji:"&#9889;",   bg:"linear-gradient(135deg,#7c2d12,#c2410c)", title:"Goal of the Season",     date:"Mar 2025", desc:"Kelvin Obi's stunning volley - the whole campus talked." },
  { id:7, category:"Team Photo", emoji:"&#129309;", bg:"linear-gradient(135deg,#0c4a6e,#0369a1)", title:"Post-match Handshakes",  date:"Mar 2025", desc:"Finsa players exchanging respect with their opponents." },
  { id:8, category:"Training",   emoji:"&#129349;", bg:"linear-gradient(135deg,#422006,#713f12)", title:"Goalkeeper Training",    date:"Jan 2025", desc:"Abdullahi Musa putting in the extra work to stay sharp." },
  { id:9, category:"Match Day",  emoji:"&#127942;", bg:"linear-gradient(135deg,#713f12,#a16207)", title:"Trophy Lift",            date:"Apr 2025", desc:"Captain Kelvin Obi lifts the Finance Cup - what a moment." },
];

const POS_ACCENT = {
  Goalkeeper: { color:"#F59E0B", bg:"rgba(245,158,11,0.15)", border:"rgba(245,158,11,0.4)" },
  Defender:   { color:"#3B82F6", bg:"rgba(59,130,246,0.15)",  border:"rgba(59,130,246,0.4)"  },
  Midfielder: { color:"#10B981", bg:"rgba(16,185,129,0.15)",  border:"rgba(16,185,129,0.4)"  },
  Forward:    { color:"#EF4444", bg:"rgba(239,68,68,0.15)",   border:"rgba(239,68,68,0.4)"   },
};
const POS_ORDER = { Goalkeeper:0, Defender:1, Midfielder:2, Forward:3 };

function initials(name) { return name.split(" ").map(w=>w[0]).join("").slice(0,2); }

// HERO STATS
const totalGoals   = PLAYERS.reduce((s,p)=>s+p.goals,0);
const totalAssists = PLAYERS.reduce((s,p)=>s+p.assists,0);
const topScorer    = [...PLAYERS].sort((a,b)=>b.goals-a.goals)[0];
const heroStats    = [
  { val: PLAYERS.length, label:"Players" },
  { val: totalGoals,     label:"Goals"   },
  { val: totalAssists,   label:"Assists" },
  { val: topScorer.name.split(" ")[0], label:"Top Scorer" },
];
document.getElementById("hero-stats").innerHTML = heroStats.map(s=>`
  <div class="stat-box"><div class="val">${s.val}</div><div class="lbl">${s.label}</div></div>
`).join("");

// SQUAD FILTER & RENDER
let activeFilter = "All";
const positions   = ["All","Goalkeeper","Defender","Midfielder","Forward"];

function renderFilters() {
  document.getElementById("filter-row").innerHTML = positions.map(pos=>`
    <button class="filter-btn ${activeFilter===pos?'active':''}" data-pos="${pos}" onclick="setFilter('${pos}')">${pos}</button>
  `).join("");
}

function setFilter(pos) {
  activeFilter = pos;
  renderFilters();
  renderSquad();
}

function renderSquad() {
  const sorted  = [...PLAYERS].sort((a,b)=>POS_ORDER[a.position]-POS_ORDER[b.position]);
  const visible = activeFilter==="All" ? sorted : sorted.filter(p=>p.position===activeFilter);
  document.getElementById("sq-label").textContent = activeFilter==="All" ? "Full Squad" : `${activeFilter}s`;
  document.getElementById("sq-count").textContent = `${visible.length} players`;
  document.getElementById("squad-grid").innerHTML = visible.map(p=>{
    const pa = POS_ACCENT[p.position];
    return `
    <div class="player-card" onclick="openProfile(${p.id})">
      <div class="card-accent" style="background:linear-gradient(90deg,${pa.color},transparent)"></div>
      <div class="card-body">
        <div class="card-top">
          <div class="avatar">
            <span class="av-num">#${p.number}</span>
            <span class="av-init">${initials(p.name)}</span>
          </div>
          <div class="card-info" style="flex:1;min-width:0">
            <div class="name-row">
              <span class="player-name">${p.name}</span>
              ${p.captain ? '<span class="captain-badge">CAPTAIN</span>' : ''}
            </div>
            <span class="pos-pill" style="background:${pa.bg};color:${pa.color};border:1px solid ${pa.border}">${p.position}</span>
          </div>
        </div>
        <div class="card-stats">
          <div class="stat-pill"><div class="sp-icon">&#9917;</div><div class="sp-val">${p.goals}</div><div class="sp-label">Goals</div></div>
          <div class="stat-pill"><div class="sp-icon">&#127919;</div><div class="sp-val">${p.assists}</div><div class="sp-label">Assists</div></div>
          <div class="stat-pill"><div class="sp-icon">&#128203;</div><div class="sp-val">${p.appearances}</div><div class="sp-label">Apps</div></div>
        </div>
        <div class="card-footer">
          <span class="cf-meta">Age ${p.age} &middot; ${p.height}</span>
          <span class="cf-view" style="color:${pa.color}">View Profile &rarr;</span>
        </div>
      </div>
    </div>`;
  }).join("");
}

// PROFILE
function openProfile(id) {
  const p  = PLAYERS.find(x=>x.id===id);
  const pa = POS_ACCENT[p.position];
  const topG = Math.max(...PLAYERS.map(x=>x.goals));
  const topA = Math.max(...PLAYERS.map(x=>x.assists));

  document.getElementById("profile-accent").style.background = `linear-gradient(90deg,${pa.color},#7C3AED,transparent)`;
  document.getElementById("pav-num").textContent  = `#${p.number}`;
  document.getElementById("pav-init").textContent = initials(p.name);
  document.getElementById("capt-label").style.display = p.captain ? "block" : "none";
  document.getElementById("profile-name").textContent = p.name;
  document.getElementById("profile-hero").style.border = `1px solid ${pa.color}44`;
  document.getElementById("profile-hero").style.boxShadow = `0 24px 64px ${pa.color}18`;

  const pill = document.getElementById("profile-pos-pill");
  pill.textContent = p.position;
  pill.style.cssText += `;background:${pa.bg};color:${pa.color};border:1px solid ${pa.border}`;

  document.getElementById("profile-meta").innerHTML = [
    ["Jersey", `#${p.number}`], ["Age", p.age], ["Height", p.height], ["Weight", p.weight]
  ].map(([l,v])=>`<div class="profile-meta-item"><div class="pm-label">${l}</div><div class="pm-val">${v}</div></div>`).join("");

  document.getElementById("profile-bio").textContent = p.bio;

  const statsData = [
    { icon:"&#9917;", val:p.goals,       label:"Goals"       },
    { icon:"&#127919;", val:p.assists,     label:"Assists"     },
    { icon:"&#128203;", val:p.appearances, label:"Appearances" },
    p.cleanSheets !== null
      ? { icon:"&#129508;", val:p.cleanSheets,       label:"Clean Sheets"  }
      : { icon:"&#128165;", val:p.goals+p.assists,   label:"Contributions" },
  ];
  document.getElementById("profile-stats-grid").innerHTML = statsData.map(s=>`
    <div class="big-stat" style="border:1px solid ${pa.color}22">
      <div class="bs-icon">${s.icon}</div>
      <div class="bs-val" style="color:${pa.color}">${s.val}</div>
      <div class="bs-lbl">${s.label}</div>
    </div>`).join("");

  document.getElementById("profile-bars").innerHTML = [
    { label:"Goals",   val:p.goals,   max:topG, color:pa.color  },
    { label:"Assists", val:p.assists, max:topA, color:"#7C3AED" },
  ].map(b=>`
    <div class="progress-row">
      <div class="progress-header"><span>${b.label}</span><span>${b.val} / ${b.max} team best</span></div>
      <div class="progress-track"><div class="progress-fill" style="width:${b.max>0?Math.round((b.val/b.max)*100):0}%;background:linear-gradient(90deg,${b.color},${b.color}88)"></div></div>
    </div>`).join("");

  document.getElementById("squad-list").style.display    = "none";
  document.getElementById("profile-page").style.display  = "block";
  window.scrollTo(0,0);
}

function closeProfile() {
  document.getElementById("profile-page").style.display = "none";
  document.getElementById("squad-list").style.display   = "block";
}

// GALLERY
const galCats   = ["All","Match Day","Training","Team Photo"];
let activeGalCat = "All";
let lbIndex      = 0;
let lbFiltered   = [];

function renderGalleryFilters() {
  document.getElementById("gallery-filter-row").innerHTML = galCats.map(c=>`
    <button class="filter-btn ${activeGalCat===c?'active':''}" onclick="setGalFilter('${c}')">${c}</button>
  `).join("");
}

function setGalFilter(cat) {
  activeGalCat = cat;
  renderGalleryFilters();
  renderGallery();
}

function renderGallery() {
  lbFiltered = activeGalCat==="All" ? GALLERY : GALLERY.filter(g=>g.category===activeGalCat);
  document.getElementById("gal-label").textContent = activeGalCat==="All" ? "All Photos" : activeGalCat;
  document.getElementById("gal-count").textContent = `${lbFiltered.length} items`;
  document.getElementById("gallery-grid").innerHTML = lbFiltered.map((g,i)=>`
    <div class="gallery-card" style="background:${g.bg}" onclick="openLightbox(${i})">
      <div class="gallery-thumb">
        <span>${g.emoji}</span>
        <span class="gallery-cat">${g.category}</span>
      </div>
      <div class="gallery-caption">
        <div class="gc-title">${g.title}</div>
        <div class="gc-date">${g.date}</div>
      </div>
    </div>`).join("");
}

function openLightbox(i) {
  lbIndex = i;
  updateLightbox();
  document.getElementById("lightbox").classList.add("open");
}

function updateLightbox() {
  const g = lbFiltered[lbIndex];
  document.getElementById("lb-thumb").style.background = g.bg;
  document.getElementById("lb-thumb").querySelector("button.lb-close").insertAdjacentHTML("afterend",`<span style="font-size:5rem">${g.emoji}</span>`);
  // easier: just set innerHTML keeping buttons
  document.getElementById("lb-thumb").innerHTML = `
    ${g.emoji}
    <button class="lb-close" onclick="closeLightbox()">&times;</button>
    <button class="lb-prev"  onclick="lbNav(-1)">&lsaquo;</button>
    <button class="lb-next"  onclick="lbNav(1)">&rsaquo;</button>`;
  document.getElementById("lb-cat").textContent   = g.category;
  document.getElementById("lb-title").textContent = g.title;
  document.getElementById("lb-desc").textContent  = g.desc;
  document.getElementById("lb-date").textContent  = g.date;
  document.getElementById("lb-card").style.background = g.bg;
}

function lbNav(dir) {
  lbIndex = (lbIndex + dir + lbFiltered.length) % lbFiltered.length;
  updateLightbox();
}

function closeLightbox(e) {
  if (!e || e.target === document.getElementById("lightbox")) {
    document.getElementById("lightbox").classList.remove("open");
  }
}

// PAGE NAVIGATION
function showPage(page) {
  document.getElementById("squad-page").style.display   = page==="squad"   ? "block" : "none";
  document.getElementById("gallery-page").style.display = page==="gallery" ? "block" : "none";
  document.querySelectorAll(".nav-tab").forEach((btn,i)=>{
    btn.classList.toggle("active", (page==="squad"&&i===0)||(page==="gallery"&&i===1));
  });
  if (page==="gallery") { renderGalleryFilters(); renderGallery(); }
  window.scrollTo(0,0);
}

// INIT
renderFilters();
renderSquad();


