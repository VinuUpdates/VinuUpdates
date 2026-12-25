// VinuUpdates v4 — Created by Vinayak Bommakanti © 2026-2029
// Student-made, not official. Favourites/recent/font stay in this browser only.
// Hall-ticket memo details are never sent or saved.

const LIVE_URL = "https://vinuupdates.github.io/VinuUpdates/";

// CSE (AI & ML) and BPharmacy: subject lists shown here.
// Other branches/courses: honest link-out cards to official syllabus (no fake lists).
const COURSES = {
  "BTech CSE (AI & ML)": [
    {name:"Data Structures", reg:"R22/R25", sem:"2-1", credits:3, units:["Stacks & Queues","Linked Lists","Trees & Graphs","Sorting & Searching","Hashing"]},
    {name:"Operating Systems", reg:"R22/R25", sem:"3-1", credits:3, units:["Processes & Threads","CPU Scheduling","Memory Management","File Systems","Deadlocks"]},
    {name:"Design & Analysis of Algorithms", reg:"R22/R25", sem:"3-1", credits:3, units:["Divide & Conquer","Greedy","Dynamic Programming","Backtracking","NP Problems"]},
    {name:"Machine Learning", reg:"R22/R25", sem:"3-2", credits:3, units:["Regression","Classification","Clustering","Neural Networks Basics","Model Evaluation"]},
    {name:"Deep Learning", reg:"R22/R25", sem:"4-1", credits:3, units:["CNN","RNN & LSTM","Transformers Basics","Transfer Learning","Applications"]},
    {name:"Python Programming Lab", reg:"R22/R25", sem:"Lab", credits:1.5, units:["Basics & Functions","OOP","Files","Modules","Mini Project"]}
  ],
  "BPharmacy": [
    {name:"Pharmaceutics", reg:"R22/R25", sem:"1-1", credits:4, units:["Dosage Forms","Powders & Liquids","Semisolids","Sterile Products"]},
    {name:"Pharmaceutical Chemistry", reg:"R22/R25", sem:"1-2", credits:4, units:["Inorganic Chemistry","Organic Chemistry","Analysis","Medicinal Chemistry Basics"]},
    {name:"Pharmacognosy", reg:"R22/R25", sem:"2-1", credits:4, units:["Crude Drugs","Alkaloids","Glycosides","Quality Control"]},
    {name:"Pharmacology", reg:"R22/R25", sem:"2-2", credits:4, units:["General Pharmacology","Autonomic Drugs","CNS Drugs","Cardiovascular Drugs"]}
  ],
  "BTech Other Branches": [
    {name:"ECE Branch Subjects", reg:"R22/R25", sem:"All", credits:"Official PDF", linkOut:true, units:[]},
    {name:"EEE Branch Subjects", reg:"R22/R25", sem:"All", credits:"Official PDF", linkOut:true, units:[]},
    {name:"Mechanical Branch Subjects", reg:"R22/R25", sem:"All", credits:"Official PDF", linkOut:true, units:[]},
    {name:"Civil Branch Subjects", reg:"R22/R25", sem:"All", credits:"Official PDF", linkOut:true, units:[]},
    {name:"CSE / IT / Other Branches", reg:"R22/R25", sem:"All", credits:"Official PDF", linkOut:true, units:[]}
  ],
  "MTech / MCA / MBA / MPharmacy / PharmD": [
    {name:"MTech Subjects", reg:"PG Regulation", sem:"All", credits:"Official PDF", linkOut:true, units:[]},
    {name:"MCA Subjects", reg:"PG Regulation", sem:"All", credits:"Official PDF", linkOut:true, units:[]},
    {name:"MBA Subjects", reg:"PG Regulation", sem:"All", credits:"Official PDF", linkOut:true, units:[]},
    {name:"MPharmacy / PharmD Subjects", reg:"PG Regulation", sem:"All", credits:"Official PDF", linkOut:true, units:[]}
  ],
  "School SSC / Inter / Diploma": [
    {name:"SSC Mathematics", reg:"Telangana SSC", sem:"10th", credits:"—", units:["Real Numbers","Polynomials","Triangles","Trigonometry","Statistics & Probability"]},
    {name:"SSC Science", reg:"Telangana SSC", sem:"10th", credits:"—", units:["Physics","Chemistry","Biology","Environment"]},
    {name:"Inter MPC — Maths, Physics, Chemistry", reg:"TGBIE", sem:"1st & 2nd Year", credits:"—", units:["Algebra & Calculus","Mechanics & Optics","Organic & Inorganic Chemistry"]},
    {name:"Inter BiPC — Biology, Physics, Chemistry", reg:"TGBIE", sem:"1st & 2nd Year", credits:"—", units:["Botany","Zoology","Physics","Chemistry"]},
    {name:"Diploma CSE (SBTET)", reg:"C24/C21/C18", sem:"Semester Wise", credits:"Scheme Wise", units:["Programming","Data Structures","DBMS","Computer Networks","Project"]}
  ]
};

const tabsEl = document.getElementById("courseTabs");
const listEl = document.getElementById("subjectList");
const detailEl = document.getElementById("subjectDetail");
const semFilter = document.getElementById("semFilter");
let currentCourse = Object.keys(COURSES)[0];

function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function subjectId(course,s){return course+"|"+s.name;}
function load(key,fallback){try{const v=JSON.parse(localStorage.getItem(key));return v==null?fallback:v;}catch(e){return fallback;}}
function save(key,val){try{localStorage.setItem(key,JSON.stringify(val));}catch(e){}}
let favourites = load("vinu_favs",[]);       // [{course,name}]
let recent = load("vinu_recent",[]);          // [{course,name}] newest first
function isFav(course,name){return favourites.some(f=>f.course===course&&f.name===name);}
function findSubject(course,name){return (COURSES[course]||[]).find(s=>s.name===name);}

function favButton(course,s){
  const on=isFav(course,s.name);
  return `<button type="button" class="favbtn${on?" on":""}" data-fav-course="${esc(course)}" data-fav-name="${esc(s.name)}" aria-label="${on?"Remove from":"Add to"} favourites" title="Favourite">${on?"★":"☆"}</button>`;
}
function subjectCard(course,s){
  const body = s.linkOut
    ? `<p>${esc(course)} • ${esc(s.reg)}</p><p>Subject list opens on the <strong>official syllabus</strong> — tap to see official links.</p>`
    : `<p>${esc(course)} • ${esc(s.reg)} • Sem ${esc(s.sem)}</p><p><strong>Credits: ${esc(s.credits)}</strong> — tap to open subject-wise syllabus</p>`;
  return `<article class="card subject-card" data-course="${esc(course)}" data-name="${esc(s.name)}" tabindex="0" role="button" aria-label="Open ${esc(s.name)}">${favButton(course,s)}<h3>${esc(s.name)}</h3>${body}</article>`;
}
function bindCards(container){
  container.querySelectorAll(".subject-card").forEach(card=>{
    const open=()=>{const s=findSubject(card.dataset.course,card.dataset.name);if(s)openSubject(card.dataset.course,s);};
    card.addEventListener("click",e=>{if(e.target.closest(".favbtn"))return;open();});
    card.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();open();}});
  });
  container.querySelectorAll(".favbtn").forEach(btn=>{
    btn.addEventListener("click",e=>{
      e.stopPropagation();
      const course=btn.dataset.favCourse,name=btn.dataset.favName;
      if(isFav(course,name)) favourites=favourites.filter(f=>!(f.course===course&&f.name===name));
      else favourites.push({course,name});
      save("vinu_favs",favourites);
      renderFavs(); showSubjects(currentCourse,false);
    });
  });
}

function buildSemFilter(course){
  const sems=["All Semesters",...new Set(COURSES[course].map(s=>s.sem))];
  semFilter.innerHTML=sems.map(s=>`<option value="${esc(s)}">${esc(s)}</option>`).join("");
}
function showSubjects(course,resetSem=true){
  currentCourse=course;
  document.querySelectorAll("#courseTabs .tab").forEach(b=>b.classList.toggle("active",b.dataset.course===course));
  if(resetSem) buildSemFilter(course);
  const sem=semFilter.value||"All Semesters";
  const items=COURSES[course].filter(s=>sem==="All Semesters"||s.sem===sem);
  listEl.innerHTML=items.length?items.map(s=>subjectCard(course,s)).join(""):`<p class="note">No subjects for this semester filter.</p>`;
  bindCards(listEl);
}
semFilter.addEventListener("change",()=>showSubjects(currentCourse,false));

function openSubject(course,s){
  currentCourse=course;
  recent=[{course,name:s.name},...recent.filter(r=>!(r.course===course&&r.name===s.name))].slice(0,6);
  save("vinu_recent",recent); renderRecent();
  detailEl.hidden=false;
  const units = s.linkOut
    ? `<p>This branch/course subject list is <strong>not copied here</strong> — open the official syllabus PDF so subjects, credits and units are always correct for your regulation and batch.</p>`
    : `<h4>Subject-wise syllabus units</h4><ol>${s.units.map(u=>`<li>${esc(u)}</li>`).join("")}</ol>
       <p>Confirm exact syllabus PDF, credits and marks pattern on official JNTUH / board / your college (autonomous colleges follow own syllabus).</p>`;
  detailEl.innerHTML=`<h3>${esc(s.name)}</h3>
    <p><strong>Course:</strong> ${esc(course)} &nbsp; <strong>Regulation:</strong> ${esc(s.reg)} &nbsp; <strong>Semester:</strong> ${esc(s.sem)} &nbsp; <strong>Credits:</strong> ${esc(s.credits)}</p>
    ${units}
    <p><a href="https://jntuh.ac.in" target="_blank" rel="noopener">Official JNTUH</a> • <a href="https://results.jntuh.ac.in" target="_blank" rel="noopener">Official Results</a></p>`;
  document.getElementById("subjects").scrollIntoView({behavior:"smooth",block:"start"});
}

function renderFavs(){
  const el=document.getElementById("favList");
  const items=favourites.map(f=>({course:f.course,s:findSubject(f.course,f.name)})).filter(x=>x.s);
  el.innerHTML=items.length?items.map(x=>subjectCard(x.course,x.s)).join(""):`<p class="note">No favourites yet — tap ☆ on a subject below.</p>`;
  bindCards(el);
}
function renderRecent(){
  const el=document.getElementById("recentList");
  const items=recent.map(r=>({course:r.course,s:findSubject(r.course,r.name)})).filter(x=>x.s);
  el.innerHTML=items.length?items.map(x=>subjectCard(x.course,x.s)).join(""):`<p class="note">Subjects you open will show here.</p>`;
  bindCards(el);
}

Object.keys(COURSES).forEach(course=>{
  const b=document.createElement("button");
  b.type="button";b.className="tab";b.dataset.course=course;b.textContent=course;
  b.addEventListener("click",()=>{detailEl.hidden=true;showSubjects(course);});
  tabsEl.appendChild(b);
});
showSubjects(currentCourse);
renderFavs(); renderRecent();

// ---------- Global search: subjects + sections/cards, live ----------
const searchInput=document.getElementById("globalSearch");
const searchResults=document.getElementById("searchResults");
const SECTION_INDEX=[
  {title:"Results With Credits & Marks",hint:"JNTUH results, sample memo format",href:"#results"},
  {title:"Subjects, Regulations & Syllabus",hint:"R25 R22 R18 subject-wise",href:"#subjects"},
  {title:"Hall Ticket & Marks Memo",hint:"Name, father name, batch year, decoder",href:"#memo"},
  {title:"Updates, Timetables & Notifications",hint:"Exam timetables, papers, RC/RV",href:"#timetables"},
  {title:"School SSC / Intermediate / Diploma",hint:"Telangana boards, SBTET",href:"#school"},
  {title:"Autonomous & Non-Autonomous Colleges",hint:"Which portal to check",href:"#autonomous"},
  {title:"My Favourites & Recently Viewed",hint:"Saved subjects",href:"#favourites"}
];
searchInput.addEventListener("input",()=>{
  const q=searchInput.value.toLowerCase().trim();
  document.querySelectorAll(".searchable .card:not(.subject-card)").forEach(card=>{
    card.style.display=(!q||card.textContent.toLowerCase().includes(q))?"":"none";
  });
  if(q.length<2){searchResults.hidden=true;searchResults.innerHTML="";return;}
  const hits=[];
  Object.entries(COURSES).forEach(([course,subs])=>subs.forEach(s=>{
    if((s.name+" "+course+" "+s.reg+" "+s.sem).toLowerCase().includes(q))
      hits.push({label:s.name,sub:course+" • "+s.reg+" • Sem "+s.sem,action:()=>openSubject(course,s)});
  }));
  SECTION_INDEX.forEach(sec=>{
    if((sec.title+" "+sec.hint).toLowerCase().includes(q))
      hits.push({label:sec.title,sub:sec.hint,action:()=>{document.querySelector(sec.href).scrollIntoView({behavior:"smooth"});}});
  });
  searchResults.innerHTML=hits.length
    ? hits.slice(0,10).map((h,i)=>`<button type="button" data-hit="${i}">${esc(h.label)}<small>${esc(h.sub)}</small></button>`).join("")
    : `<button type="button" disabled>No match — try subject name, R22, SSC, memo…</button>`;
  searchResults.hidden=false;
  searchResults.querySelectorAll("[data-hit]").forEach(btn=>btn.addEventListener("click",()=>{
    searchResults.hidden=true; hits[Number(btn.dataset.hit)].action();
  }));
});
document.addEventListener("click",e=>{if(!e.target.closest(".searchbox"))searchResults.hidden=true;});

// ---------- Updates category chips ----------
document.querySelectorAll("#updateChips .tab").forEach(chip=>{
  chip.addEventListener("click",()=>{
    document.querySelectorAll("#updateChips .tab").forEach(c=>c.classList.toggle("active",c===chip));
    const cat=chip.dataset.cat;
    document.querySelectorAll(".update-card").forEach(card=>{
      card.style.display=(cat==="all"||(card.dataset.cat||"").split(" ").includes(cat))?"":"none";
    });
  });
});

// ---------- Share: copy link + WhatsApp ----------
const shareText="VinuUpdates — JNTUH / SSC / Inter / Diploma results, subjects, syllabus & timetables. Created by Vinayak Bommakanti: "+LIVE_URL;
["whatsShare","whatsShare2"].forEach(id=>{
  const a=document.getElementById(id);
  if(a) a.href="https://wa.me/?text="+encodeURIComponent(shareText);
});
function copyLink(btn){
  const done=()=>{const old=btn.textContent;btn.textContent="✅ Link Copied!";setTimeout(()=>btn.textContent=old,1800);};
  if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(LIVE_URL).then(done).catch(()=>prompt("Copy this link:",LIVE_URL));
  else prompt("Copy this link:",LIVE_URL);
}
["copyLinkBtn","copyLinkBtn2"].forEach(id=>{
  const b=document.getElementById(id);
  if(b) b.addEventListener("click",()=>copyLink(b));
});

// ---------- Font size toggle (saved in browser) ----------
function applyFont(large){document.body.classList.toggle("large-text",large);save("vinu_font",large?"large":"normal");}
applyFont(load("vinu_font","normal")==="large");
["fontToggle","fontToggle2"].forEach(id=>{
  const b=document.getElementById(id);
  if(b) b.addEventListener("click",()=>applyFont(!document.body.classList.contains("large-text")));
});

// ---------- Back to top ----------
const backTop=document.getElementById("backTop");
window.addEventListener("scroll",()=>{backTop.style.display=window.scrollY>600?"block":"none";},{passive:true});
backTop.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));

// ---------- Marks memo — local only, nothing sent/saved ----------
const markRows=document.getElementById("markRows");
function addMarkRow(subject="",internal="",external="",credits=""){
  const row=document.createElement("div");row.className="markrow";
  row.innerHTML=`<input placeholder="Subject name" value="${esc(subject)}" aria-label="Subject name">
    <input type="number" min="0" placeholder="Internal" value="${esc(internal)}" aria-label="Internal marks">
    <input type="number" min="0" placeholder="External" value="${esc(external)}" aria-label="External marks">
    <input type="number" min="0" step="0.5" placeholder="Credits" value="${esc(credits)}" aria-label="Credits">`;
  markRows.appendChild(row);
}
addMarkRow("Sample Subject 1",22,55,3);
addMarkRow("Sample Subject 2",20,48,4);
addMarkRow("","","","");
document.getElementById("addRow").addEventListener("click",()=>addMarkRow());

function gradeFor(total){return total>=90?"A+":total>=80?"A":total>=70?"B":total>=60?"C":total>=50?"D":total>=40?"E":"F";}

document.getElementById("makeMemo").addEventListener("click",()=>{
  const v=id=>document.getElementById(id).value.trim()||"—";
  let totalMarks=0,totalCredits=0,earnedCredits=0,rows="";
  markRows.querySelectorAll(".markrow").forEach(row=>{
    const [sub,inn,ext,cr]=[...row.querySelectorAll("input")].map(i=>i.value.trim());
    if(!sub)return;
    const i=Number(inn)||0,e=Number(ext)||0,c=Number(cr)||0,t=i+e;
    const pass=t>=40;
    totalMarks+=t;totalCredits+=c;if(pass)earnedCredits+=c;
    rows+=`<tr><td>${esc(sub)}</td><td>${i}</td><td>${e}</td><td>${t}</td><td>${c}</td><td>${gradeFor(t)}</td><td>${pass?"PASS":"FAIL"}</td></tr>`;
  });
  document.getElementById("memoOut").innerHTML=`
    <h3>VinuUpdates Marks Memo Format</h3>
    <p><strong>Name:</strong> ${esc(v("mName"))}<br><strong>Father Name:</strong> ${esc(v("mFather"))}<br>
    <strong>Hall Ticket No:</strong> ${esc(v("mHall"))}<br><strong>Batch Year:</strong> ${esc(v("mBatch"))}<br>
    <strong>Course / Branch:</strong> ${esc(v("mCourse"))}<br><strong>Regulation / Semester:</strong> ${esc(v("mReg"))}</p>
    <div class="tablewrap"><table><tr><th>Subject</th><th>Internal</th><th>External</th><th>Total</th><th>Credits</th><th>Grade</th><th>Result</th></tr>${rows||'<tr><td colspan="7">Add subjects and marks above.</td></tr>'}</table></div>
    <p><strong>Total Marks:</strong> ${totalMarks} &nbsp; <strong>Credits Earned:</strong> ${earnedCredits} / ${totalCredits}</p>
    <p class="note">Format made locally in your browser by VinuUpdates (Vinayak Bommakanti © 2026–2029). Not an official memo — real result only from official portal / college.</p>`;
});
document.getElementById("printMemo").addEventListener("click",()=>window.print());

// ---------- Hall ticket decoder (simple helper, not official) ----------
document.getElementById("decodeBtn").addEventListener("click",()=>{
  const ht=document.getElementById("hallTicket").value.trim().toUpperCase();
  const box=document.getElementById("decodeResult");
  if(ht.length<8){box.textContent="Please enter a valid hall ticket number.";return;}
  const yy=Number(ht.slice(0,2));
  const regulation=yy>=25?"Likely R25":yy>=22?"Likely R22":"Likely R18 / older";
  box.innerHTML=`<p><strong>Hall Ticket:</strong> ${esc(ht)}<br><strong>Admission Year:</strong> 20${esc(ht.slice(0,2))}<br><strong>Regulation:</strong> ${regulation}</p>
  <p>Search words: JNTUH results ${regulation} ${esc(ht)}</p>
  <p>Check real result only on <a href="https://results.jntuh.ac.in" target="_blank" rel="noopener">official JNTUH results portal</a>. Autonomous college students: check your college exam cell.</p>`;
});

// ---------- PWA: install prompt + service worker (relative paths, works under /VinuUpdates/) ----------
let deferredInstall=null;
window.addEventListener("beforeinstallprompt",e=>{
  e.preventDefault();deferredInstall=e;
  const b=document.getElementById("installBtn");if(b)b.hidden=false;
});
const installBtn=document.getElementById("installBtn");
if(installBtn) installBtn.addEventListener("click",async()=>{
  if(!deferredInstall)return;
  deferredInstall.prompt();
  await deferredInstall.userChoice;
  deferredInstall=null;installBtn.hidden=true;
});
if("serviceWorker" in navigator){
  window.addEventListener("load",()=>{
    navigator.serviceWorker.register("sw.js").catch(()=>{/* offline support is optional */});
  });
}


// ---------- v4: JNTUH Results Announced (data/results.json, auto-checked every 6 hours) ----------
// Honest fallback snapshot if fetch fails (offline / file://). Dated 26 Dec 2026,
// copied from official portal announcements; watching items have NO promised date.
const RESULTS_FALLBACK = {
  last_checked: "26 Dec 2026 (snapshot — live list could not load)",
  source: "https://results.jntuh.ac.in",
  announced: [
    {title:"BPHARMACY II-I SUPPLEMENTARY, II-II REGULAR/SUPPLEMENTARY SEPTEMBER-2026 EXAMINATIONS RC/RV RESULTS PUBLISHED", date:"2026-12-11", url:"https://results.jntuh.ac.in"},
    {title:"BPHARMACY I-I SUPPLEMENTARY, I-II REGULAR/SUPPLEMENTARY SEPTEMBER-2026 EXAMINATIONS RC/RV RESULTS PUBLISHED", date:"2026-12-04", url:"https://results.jntuh.ac.in"},
    {title:"PHD COURSEWORK MPHARMACY RC/RV SEPTEMBER-2026 EXAMINATIONS RESULTS PUBLISHED", date:"2026-11-26", url:"https://results.jntuh.ac.in"}
  ],
  watching: [
    {title:"BTech 4-1 (Nov/Dec 2026) Regular Results", note:"Waiting — not announced yet. Check official portal."},
    {title:"Other JNTUH regular / supplementary / RC-RV results", note:"Watching official portal — announced results will appear above after the next check."}
  ]
};
function isRecentResult(item){
  const d = item.date || item.first_seen;
  if(!d) return false;
  const t = Date.parse(d);
  return !isNaN(t) && (Date.now() - t) <= 7*24*60*60*1000 && (Date.now() - t) >= -24*60*60*1000;
}
function renderResultsAnnounced(data){
  const lastEl=document.getElementById("resultsLastChecked");
  const listEl=document.getElementById("announcedList");
  const watchEl=document.getElementById("watchingList");
  if(!listEl || !watchEl) return;
  if(lastEl) lastEl.textContent = data.last_checked || "Not checked yet";
  const announced = Array.isArray(data.announced) ? data.announced : [];
  listEl.innerHTML = announced.length ? announced.map(item=>`
    <article class="card">
      <h3>${esc(item.title||"JNTUH Result")}${isRecentResult(item)?'<span class="new-badge">NEW</span>':''}</h3>
      ${item.date?`<p class="announced-date">Announced: ${esc(item.date)}</p>`:''}
      <p>Check your marks on the official portal with your hall ticket number.</p>
      <a class="btn" href="${esc(item.url||"https://results.jntuh.ac.in")}" target="_blank" rel="noopener">Check on Official Portal</a>
    </article>`).join("")
    : '<p class="note">No announced results in the list yet. Check the official portal directly.</p>';
  const watching = Array.isArray(data.watching) && data.watching.length ? data.watching : RESULTS_FALLBACK.watching;
  watchEl.innerHTML = watching.map(item=>`
    <article class="card">
      <h3>${esc(item.title||"Result")}<span class="waiting-badge">WAITING</span></h3>
      <p>${esc(item.note||"Waiting — not announced yet, check official portal.")}</p>
      <a class="btn ghost" href="https://results.jntuh.ac.in" target="_blank" rel="noopener">Official Portal</a>
    </article>`).join("");
}
(function loadResultsAnnounced(){
  if(!document.getElementById("announcedList")) return;
  // Relative path + cache-busting, so GitHub Pages /VinuUpdates/ subpath works
  // and a newly committed results.json is not stuck behind an old cache.
  fetch("data/results.json?v=" + Date.now(), {cache:"no-store"})
    .then(r=>{ if(!r.ok) throw new Error("results.json "+r.status); return r.json(); })
    .then(renderResultsAnnounced)
    .catch(()=>renderResultsAnnounced(RESULTS_FALLBACK));
})();
