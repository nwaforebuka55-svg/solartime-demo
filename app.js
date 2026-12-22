const CERTIFICATIONS = [
  ["./assets/tesla-powerwall.png", "TESLA POWERWALL"],
  ["./assets/tesla-energy.png", "TESLA ENERGY"],
  ["./assets/enphase-silver.png", "ENPHASE SILVER"],
  ["./assets/bbb-aplus.png", "BBB A+ RATED"],
  ["./assets/energysage.png", "ENERGYSAGE ELITE"],
  ["./assets/span.png", "SPAN CERTIFIED"],
  ["./assets/rec.png", "REC SOLAR"]
];

const TEAM_MEMBERS = [
  ["./assets/martyna.jpg", "Martyna Kowalczyk", "Founder & CEO", "Directing North Texas engineering standards, system transparency, and homeowner education."],
  ["./assets/dorotha.jpg", "Dorotha Mierzwa", "Business Partner", "Leading client operations, scheduling clarity, and long-term post-installation care."],
  ["./assets/pawel.jpg", "Pawel Mierzwa", "Co-Founder & COO", "Overseeing licensed in-house field crews, permitting compliance, and commercial delivery."]
];

const REVIEWS = [
  {
    name: "Stephen Shade",
    role: "DFW Homeowner • Solar + Battery",
    quote: "“Found Solartime through EnergySage. Kathryn kept me updated at every step. My panels are producing exactly as projected and my battery keeps the house running all night.”"
  },
  {
    name: "Roxanne Bogdan",
    role: "DFW Homeowner • 86-Panel Detach & Reset",
    quote: "“An immediate same-day quote that matched my insurance payout. They worked directly with my roofer to remove and reinstall all 86 panels—and a real person answered every call.”"
  },
  {
    name: "Sam Chacko",
    role: "DFW Homeowner • Full Residential Install",
    quote: "“When we discovered we needed a new roof mid-project, they worked patiently around our timeline without pressure and handled all city and utility coordination seamlessly.”"
  },
  {
    name: "David Dance",
    role: "DFW Homeowner • Orphan System Rescue",
    quote: "“My original installer filed bankruptcy. Solartime responded within 24 hours, dispatched a technician four days later, and replaced my inverter at the exact price quoted.”"
  }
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

/* Header Scroll State */
const header = document.querySelector(".site-header");
if (header) {
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 30);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* Mobile Drawer */
const burgerBtn = document.getElementById("burgerBtn");
const mobileDrawer = document.getElementById("mobileDrawer");
if (burgerBtn && mobileDrawer) {
  burgerBtn.addEventListener("click", () => {
    const open = mobileDrawer.classList.toggle("open");
    burgerBtn.setAttribute("aria-expanded", String(open));
    burgerBtn.textContent = open ? "✕" : "☰";
  });
  mobileDrawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileDrawer.classList.remove("open");
      burgerBtn.setAttribute("aria-expanded", "false");
      burgerBtn.textContent = "☰";
    });
  });
}

/* Scroll Reveal */
const reveals = document.querySelectorAll("[data-reveal]");
if (reveals.length && "IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add("revealed"));
}

/* Confirmation Modal */
const statusDialog = document.getElementById("statusDialog");
const statusTitle = document.getElementById("statusTitle");
const statusBody = document.getElementById("statusBody");
const statusSummary = document.getElementById("statusSummary");
const statusClose = document.getElementById("statusClose");

function showConfirmation(title, body, summary) {
  if (!statusDialog) return;
  if (statusTitle) statusTitle.textContent = title;
  if (statusBody) statusBody.textContent = body;
  if (statusSummary) {
    statusSummary.textContent = summary || "";
    statusSummary.style.display = summary ? "block" : "none";
  }
  try { statusDialog.showModal(); } catch { statusDialog.setAttribute("open", ""); }
}

if (statusClose && statusDialog) {
  const closeFn = () => {
    try { statusDialog.close(); } catch { statusDialog.removeAttribute("open"); }
  };
  statusClose.addEventListener("click", closeFn);
  statusDialog.addEventListener("click", (e) => {
    if (e.target === statusDialog) closeFn();
  });
}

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

/* Editorial Reviews Switcher */
const reviewQuote = document.getElementById("reviewQuote");
const reviewAuthor = document.getElementById("reviewAuthor");
const reviewRole = document.getElementById("reviewRole");
const reviewTabs = document.getElementById("reviewTabs");

if (reviewQuote && reviewTabs) {
  function selectReview(idx) {
    const r = REVIEWS[idx];
    reviewQuote.textContent = r.quote;
    if (reviewAuthor) reviewAuthor.textContent = r.name;
    if (reviewRole) reviewRole.textContent = r.role;
    reviewTabs.querySelectorAll(".review-tab").forEach((btn, i) => {
      btn.classList.toggle("active", i === idx);
    });
  }
  REVIEWS.forEach((r, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "review-tab" + (i === 0 ? " active" : "");
    btn.textContent = r.name;
    btn.addEventListener("click", () => selectReview(i));
    reviewTabs.appendChild(btn);
  });
  selectReview(0);
}

/* Team Cards */
const teamGrid = document.getElementById("teamGrid");
if (teamGrid) {
  TEAM_MEMBERS.forEach(([src, name, role, bio]) => {
    const card = document.createElement("article");
    card.className = "team-card";

    const wrap = document.createElement("div");
    wrap.className = "team-photo-wrap";
    const img = document.createElement("img");
    img.src = src;
    img.alt = name;
    img.addEventListener("error", () => {
      const box = document.createElement("div");
      box.className = "team-initials";
      box.textContent = name.split(" ").map((p) => p[0]).join("");
      img.replaceWith(box);
    });
    wrap.appendChild(img);

    const tag = document.createElement("span");
    tag.className = "eyebrow mono";
    tag.style.marginBottom = "0.4rem";
    tag.textContent = role;

    const h3 = document.createElement("h3");
    h3.style.marginBottom = "0.5rem";
    h3.textContent = name;

    const p = document.createElement("p");
    p.style.margin = "0";
    p.style.color = "var(--ink-muted)";
    p.style.fontSize = "0.92rem";
    p.textContent = bio;

    card.append(wrap, tag, h3, p);
    teamGrid.appendChild(card);
  });
}

/* Interactive System Configurator */
const calcForm = document.getElementById("energyConsole");
if (calcForm) {
  const zipEl = document.getElementById("cZip");
  const zipErr = document.getElementById("cZipErr");
  const billEl = document.getElementById("cBill");
  const billVal = document.getElementById("cBillVal");
  const backupEl = document.getElementById("cBackup");
  const outKw = document.getElementById("outKw");
  const outPanels = document.getElementById("outPanels");
  const outStorage = document.getElementById("outStorage");
  const outSavings = document.getElementById("outSavings");

  function compute() {
    const bill = Number(billEl.value);
    const backup = backupEl.value;
    if (billVal) billVal.textContent = `$${bill}/mo`;
    const kw = Math.max(5.2, Math.round(((bill * 12) / 1360) * 10) / 10);
    const panels = Math.ceil((kw * 1000) / 420);
    const yearly = Math.round(bill * 12 * 0.84);
    const storageLabels = {
      none: "Grid-Tied Ready",
      essential: "13.5 kWh (1x PW3)",
      whole: "27.0 kWh (2x PW3)"
    };
    if (outKw) outKw.textContent = `${kw.toFixed(1)} kW DC`;
    if (outPanels) outPanels.textContent = `${panels}x 420W Modules`;
    if (outStorage) outStorage.textContent = storageLabels[backup];
    if (outSavings) outSavings.textContent = `$${yearly.toLocaleString()}/yr`;
  }

  billEl.addEventListener("input", compute);
  backupEl.addEventListener("change", compute);
  if (zipEl) {
    zipEl.addEventListener("input", () => {
      zipEl.value = zipEl.value.replace(/\D/g, "").slice(0, 5);
    });
  }
  compute();

  calcForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const zip = zipEl ? zipEl.value.trim() : "75081";
    if (!/^\d{5}$/.test(zip)) {
      if (zipErr) zipErr.textContent = "Please enter a valid 5-digit Texas ZIP code.";
      return;
    }
    if (zipErr) zipErr.textContent = "";
    showConfirmation(
      "Engineering Profile Received",
      "Thank you. A Solartime USA solar engineer from our Richardson office will review your roof orientation and utility tariff and follow up within one business day.",
      `ZIP ${zip} • ${outKw.textContent} (${outPanels.textContent}) • Storage: ${outStorage.textContent} • Est. Offset: ${outSavings.textContent}`
    );
  });
}

/* Filterable Portfolio */
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
if (filterBtns.length && projectCards.length) {
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const cat = btn.dataset.filter;
      projectCards.forEach((card) => {
        card.classList.toggle("hidden", cat !== "all" && card.dataset.category !== cat);
      });
    });
  });
}

/* FAQ Accordion */
document.querySelectorAll(".faq-q").forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.closest(".faq-item");
    const open = item.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(open));
  });
});

/* DFW Cities Filter */
const citySearch = document.getElementById("citySearch");
const citiesWrap = document.getElementById("citiesWrap");
if (citiesWrap) {
  function renderCities() {
    const q = citySearch ? citySearch.value.toLowerCase().trim() : "";
    const filtered = DFW_CITIES.filter((c) => c.toLowerCase().includes(q));
    citiesWrap.innerHTML = "";
    if (!filtered.length) {
      const p = document.createElement("p");
      p.textContent = "No matching municipality found in our DFW directory.";
      p.style.color = "var(--ink-muted)";
      citiesWrap.appendChild(p);
      return;
    }
    filtered.forEach((city) => {
      const chip = document.createElement("span");
      chip.className = "city-chip";
      chip.textContent = city;
      citiesWrap.appendChild(chip);
    });
  }
  if (citySearch) citySearch.addEventListener("input", renderCities);
  renderCities();
}

/* Site Audit Intake Form */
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
    const email = document.getElementById("auditEmail").value.trim();
    const zip = auditZip.value.trim();
    const scope = document.getElementById("auditService").value;
    const err = document.getElementById("auditErr");

    if (!name || !email || !/^\d{5}$/.test(zip)) {
      err.textContent = "Please complete your name, email address, and a valid 5-digit ZIP code.";
      return;
    }
    err.textContent = "";
    showConfirmation(
      "Site Audit Request Confirmed",
      "Your request has been routed to our Richardson engineering desk. Expect a direct response from a project manager within 24 business hours.",
      `${name} • ZIP ${zip} • Scope: ${scope}`
    );
    auditForm.reset();
  });
}
