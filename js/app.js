const subjects = {
  btech: [
    ["Data Structures", "CSE AI & ML • R22/R25"],
    ["Operating Systems", "CSE AI & ML • R22/R25"],
    ["Machine Learning", "CSE AI & ML • R22/R25"],
    ["Deep Learning", "CSE AI & ML • R22/R25"],
    ["Python Programming Lab", "CSE AI & ML • Lab"],
    ["Design and Analysis of Algorithms", "CSE AI & ML • R22/R25"]
  ],
  bpharm: [
    ["Pharmaceutics", "BPharmacy • R22/R25"],
    ["Pharmaceutical Chemistry", "BPharmacy • R22/R25"],
    ["Pharmacology", "BPharmacy • R22/R25"],
    ["Pharmacognosy", "BPharmacy • R22/R25"],
    ["Human Anatomy and Physiology", "BPharmacy • R22/R25"]
  ],
  other: [
    ["MBA Subjects", "MBA • Regulations"],
    ["MCA Subjects", "MCA • Regulations"],
    ["MTech Subjects", "MTech • Regulations"],
    ["MPharmacy Subjects", "MPharmacy • Regulations"],
    ["PharmD Subjects", "PharmD • Regulations"]
  ]
};

const subjectList = document.getElementById("subjectList");
function showSubjects(course) {
  subjectList.innerHTML = subjects[course].map(([name, info]) =>
    `<article class="card"><h3>${name}</h3><p>${info}</p><p>Syllabus, notes and previous papers section.</p></article>`
  ).join("");
}
showSubjects("btech");

document.querySelectorAll(".tab").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    showSubjects(btn.dataset.course);
  });
});

// Search filter
const search = document.getElementById("globalSearch");
search.addEventListener("input", () => {
  const q = search.value.toLowerCase().trim();
  document.querySelectorAll(".searchable .card").forEach(card => {
    card.style.display = card.textContent.toLowerCase().includes(q) ? "" : "none";
  });
});

// Hall ticket decoder (simple student helper, not official)
document.getElementById("decodeBtn").addEventListener("click", () => {
  const ht = document.getElementById("hallTicket").value.trim().toUpperCase();
  const box = document.getElementById("decodeResult");
  if (ht.length < 8) {
    box.textContent = "Please enter a valid hall ticket number.";
    return;
  }
  const year = "20" + ht.slice(0, 2);
  const regulation = Number(ht.slice(0, 2)) >= 25 ? "Likely R25" :
                     Number(ht.slice(0, 2)) >= 22 ? "Likely R22" : "Likely R18";
  const searchWords = `JNTUH BTech BPharmacy results ${regulation} hall ticket ${ht}`;
  box.textContent =
`Hall Ticket: ${ht}
Admission Year: ${year}
Regulation: ${regulation}

Google search words:
${searchWords}

Check real result only on official JNTUH results portal.`;
});
