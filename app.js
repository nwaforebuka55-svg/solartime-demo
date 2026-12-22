const CERTIFICATIONS = [
  ["./assets/tesla-powerwall.png", "Tesla Powerwall Certified"],
  ["./assets/tesla-energy.png", "Tesla Energy Certified"],
  ["./assets/enphase-silver.png", "Enphase Silver Installer"],
  ["./assets/bbb-aplus.png", "BBB A+ Accredited"],
  ["./assets/energysage.png", "EnergySage Elite"],
  ["./assets/span.png", "SPAN Certified"],
  ["./assets/rec.png", "REC Solar Partner"]
];

const TEAM_MEMBERS = [
  ["./assets/martyna.jpg", "Martyna Kowalczyk", "Founder & CEO", "Leading DFW solar engineering standards and transparent homeowner education."],
  ["./assets/dorotha.jpg", "Dorotha Mierzwa", "Business Partner", "Overseeing client operations, quality assurance, and long-term customer care."],
  ["./assets/pawel.jpg", "Pawel Mierzwa", "Co-Founder, COO", "Directing field execution, permitting workflows, and commercial system delivery."]
];

const DFW_CITIES = [
  "Addison","Allen","Argyle","Arlington","Bedford","Carrollton","Cedar Hill","Cleburne","Colleyville",
  "Coppell","Corinth","Dallas","Denton","DeSoto","Duncanville","Ennis","Euless","Fairview","Farmers Branch",
  "Fate","Flower Mound","Forney","Fort Worth","Frisco","Garland","Grand Prairie","Grapevine","Heath",
  "Highland Park","Hurst","Hutchins","Irving","Justin","Kaufman","Keller","Lewisville","Little Elm","Lucas",
  "Mansfield","McKinney","Melissa","Mesquite","Midlothian","North Richland Hills","Ovilla","Plano","Prosper",
  "Richardson","Rockwall","Rowlett","Sachse","Saginaw","Seagoville","Southlake","Terrell","The Colony",
  "University Park","Waxahachie","Wylie"
];

/* Mobile Navigation */
const burgerBtn = document.getElementById("burgerBtn");
const mobileDrawer = document.getElementById("mobileDrawer");
if (burgerBtn && mobileDrawer) {
  burgerBtn.addEventListener("click", () => {
    const isOpen = mobileDrawer.classList.toggle("open");
    burgerBtn.setAttribute("aria-expanded", String(isOpen));
  });
}

/* Demo Modal Helper */
const demoDialog = document.getElementById("demoDialog");
const dialogTitle = document.getElementById("dialogTitle");
const dialogBody = document.getElementById("dialogBody");
const dialogSummary = document.getElementById("dialogSummary");
const dialogClose = document.getElementById("dialogClose");

function openDemoModal(title, bodyText, summaryText) {
  if (!demoDialog) return;
  if (dialogTitle) dialogTitle.textContent = title;
  if (dialogBody) dialogBody.textContent = bodyText;
  if (dialogSummary) {
    if (summaryText) {
      dialogSummary.textContent = summaryText;
      dialogSummary.style.display = "block";
    } else {
      dialogSummary.style.display = "none";
    }
  }
  try { demoDialog.showModal(); } catch { demoDialog.setAttribute("open", ""); }
}

if (dialogClose && demoDialog) {
  dialogClose.addEventListener("click", () => {
    try { demoDialog.close(); } catch { demoDialog.removeAttribute("open"); }
  });
  demoDialog.addEventListener("click", (e) => {
    if (e.target === demoDialog) {
      try { demoDialog.close(); } catch { demoDialog.removeAttribute("open"); }
    }
  });
}

document.querySelectorAll("[data-demo-trigger]").forEach((btn) => {
  btn.addEventListener("click", () => {
    openDemoModal(
      "Interactive Preview Mode",
      "Direct dispatch, live SMS webhooks, and CRM quote routing are paused in this architectural preview. Upon launch, this connects directly to Solartime USA's Richardson engineering desk.",
      "Richardson Desk: +1 (972) 675-7725 • Texas Lic. #37586"
    );
  });
});

/* Certifications Strip */
const certGrid = document.getElementById("certGrid");
if (certGrid) {
  CERTIFICATIONS.forEach(([src, label]) => {
    const item = document.createElement("div");
    item.className = "cert-item";
    const img = document.createElement("img");
    img.src = src;
    img.alt = label;
    img.addEventListener("error", () => {
      const span = document.createElement("span");
      span.className = "mono";
      span.textContent = label;
      img.replaceWith(span);
    });
    item.appendChild(img);
    certGrid.appendChild(item);
  });
}

/* Team Cards */
const teamGrid = document.getElementById("teamGrid");
if (teamGrid) {
  TEAM_MEMBERS.forEach(([src, name, role, bio]) => {
    const card = document.createElement("article");
    card.className = "card";

    const img = document.createElement("img");
    img.className = "team-photo";
    img.src = src;
    img.alt = name;
    img.addEventListener("error", () => {
      const box = document.createElement("div");
      box.className = "team-initials";
      box.textContent = name.split(" ").map((p) => p[0]).join("");
      img.replaceWith(box);
    });

    const roleTag = document.createElement("span");
    roleTag.className = "eyebrow mono";
    roleTag.style.marginBottom = "0.35rem";
    roleTag.textContent = role;

    const h3 = document.createElement("h3");
    h3.textContent = name;

    const p = document.createElement("p");
    p.textContent = bio;

    card.append(img, roleTag, h3, p);
    teamGrid.appendChild(card);
  });
}

/* Interactive Solar & Load Calculator (Home & Systems pages) */
const calcForm = document.getElementById("solarCalcForm");
if (calcForm) {
  const billInput = document.getElementById("calcBill");
  const billDisplay = document.getElementById("calcBillVal");
  const batterySelect = document.getElementById("calcBattery");
  const zipInput = document.getElementById("calcZip");
  const zipErr = document.getElementById("calcZipErr");
  const outKw = document.getElementById("outKw");
  const outStorage = document.getElementById("outStorage");
  const outSavings = document.getElementById("outSavings");

  function updateCalc() {
    const bill = Number(billInput.value);
    const battery = batterySelect.value;
    if (billDisplay) billDisplay.textContent = `$${bill}/mo`;
    const kw = Math.max(4.8, Math.round(((bill * 12) / 1380) * 10) / 10);
    const annualSavings = Math.round(bill * 12 * 0.82);
    const storageMap = {
      none: "Grid-Tied",
      essential: "13.5 kWh (1x PW3)",
      whole: "27.0 kWh (2x PW3)"
    };
    if (outKw) outKw.textContent = `${kw.toFixed(1)} kW DC`;
    if (outStorage) outStorage.textContent = storageMap[battery] || "13.5 kWh";
    if (outSavings) outSavings.textContent = `~$${annualSavings.toLocaleString()}/yr`;
  }

  billInput.addEventListener("input", updateCalc);
  batterySelect.addEventListener("change", updateCalc);
  if (zipInput) {
    zipInput.addEventListener("input", () => {
      zipInput.value = zipInput.value.replace(/\D/g, "").slice(0, 5);
    });
  }
  updateCalc();

  calcForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const zip = zipInput ? zipInput.value.trim() : "75081";
    if (zipInput && !/^\d{5}$/.test(zip)) {
      if (zipErr) zipErr.textContent = "Enter a valid 5-digit DFW ZIP code.";
      return;
    }
    if (zipErr) zipErr.textContent = "";
    const summary = `DFW ZIP ${zip} | Est. Array: ${outKw.textContent} | Storage: ${outStorage.textContent} | Est. Offset: ${outSavings.textContent}`;
    openDemoModal(
      "Engineering Proposal Preview",
      "Your system sizing summary is ready. In the live production release, submitting this sends a pre-qualified engineering brief straight to Solartime USA's CRM.",
      summary
    );
  });
}

/* Filterable Portfolio (Projects page) */
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
if (filterBtns.length && projectCards.length) {
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const cat = btn.dataset.filter;
      projectCards.forEach((card) => {
        const match = cat === "all" || card.dataset.category === cat;
        card.classList.toggle("hidden", !match);
      });
    });
  });
}

/* Technical FAQ Accordion (Systems page) */
document.querySelectorAll(".faq-q").forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.closest(".faq-item");
    const isOpen = item.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(isOpen));
  });
});

/* Searchable DFW Cities (Projects page) */
const citySearch = document.getElementById("citySearch");
const cityWrap = document.getElementById("citiesWrap");
if (cityWrap) {
  function renderCities() {
    const q = citySearch ? citySearch.value.toLowerCase().trim() : "";
    const list = DFW_CITIES.filter((c) => c.toLowerCase().includes(q));
    cityWrap.innerHTML = "";
    if (!list.length) {
      const p = document.createElement("p");
      p.textContent = "No matching DFW municipality found.";
      p.style.color = "#525866";
      cityWrap.appendChild(p);
      return;
    }
    list.forEach((city) => {
      const chip = document.createElement("span");
      chip.className = "city-chip";
      chip.textContent = city;
      cityWrap.appendChild(chip);
    });
  }
  if (citySearch) citySearch.addEventListener("input", renderCities);
  renderCities();
}

/* Structured Site Audit Form (Contact page) */
const auditForm = document.getElementById("auditForm");
if (auditForm) {
  const auditZip = document.getElementById("auditZip");
  if (auditZip) {
    auditZip.addEventListener("input", () => {
      auditZip.value = auditZip.value.replace(/\D/g, "").slice(0, 5);
    });
  }
  auditForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("auditName").value.trim();
    const zip = auditZip.value.trim();
    const service = document.getElementById("auditService").value;
    const err = document.getElementById("auditErr");
    if (!name || !/^\d{5}$/.test(zip)) {
      err.textContent = "Please enter your name and a valid 5-digit DFW ZIP code.";
      return;
    }
    err.textContent = "";
    openDemoModal(
      "Site Audit Request Logged (Preview)",
      "Your structured site audit brief is formatted and validated. Live submission and SMS confirmation routing activate once Solartime USA approves production cutover.",
      `Applicant: ${name} | ZIP: ${zip} | Scope: ${service}`
    );
  });
}
