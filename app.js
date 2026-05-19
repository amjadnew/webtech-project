// Malaysia Assistance Finder (Client-side demo)

const DATA = [
  // Core STR / SARA / eKasih / PERKESO / JKM
  {
    id: "str",
    name: "Sumbangan Tunai Rahmah (STR) – Cash Assistance",
    url: "https://bantuantunai.hasil.gov.my/2026/PermohonanSTR",
    states: ["All"],
    eligibility: {
      minAge: 21,
      citizenship: ["malaysian"],
      genders: ["female", "male", "other"],
    },
    tags: ["Cash", "B40", "Nationwide"],
    imageUrl: "https://images.unsplash.com/photo-1514492712974-8f8e1b7b4b1d?auto=format&fit=crop&w=800&q=60",
    description: "Cash assistance (STR). Demo rule uses age + citizenship + state.",
  },
  {
    id: "sara",
    name: "Sumbangan Asas Rahmah (SARA) – Grocery / Basic Necessities",
    url: "https://www.sara.gov.my/",
    states: ["All"],
    eligibility: {
      minAge: 18,
      citizenship: ["malaysian"],
      genders: ["female", "male", "other"],
    },
    tags: ["Basic Needs", "SARA", "Nationwide"],
    imageUrl: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=60",
    description: "Grocery/basic necessities assistance (SARA). Demo rule uses age + citizenship + state.",
  },
  {
    id: "ekasih",
    name: "eKasih – Poverty Aid Registration System",
    url: "https://manfaat.mof.gov.my/b2026/individu/ekasih",
    states: ["All"],
    eligibility: {
      minAge: 0,
      citizenship: ["malaysian"],
      genders: ["female", "male", "other"],
    },
    tags: ["Registration", "Poverty Aid", "All ages"],
    imageUrl: "https://images.unsplash.com/photo-1559523408-849c0d2b9f3a?auto=format&fit=crop&w=800&q=60",
    description: "eKasih registration for poor & hardcore poor households. Demo rule uses citizenship + state.",
  },
  {
    id: "perkeso_sip",
    name: "PERKESO SIP – Employment Insurance System (Unemployment Assistance)",
    url: "https://assist.perkeso.gov.my/ms_MY/web/guest/login",
    states: ["All"],
    eligibility: {
      minAge: 18,
      maxAge: 60,
      citizenship: ["malaysian"],
      genders: ["female", "male", "other"],
    },
    tags: ["Employment", "Unemployment", "Nationwide"],
    imageUrl: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=60",
    description: "Unemployment assistance (PERKESO SIP). Demo rule uses age + citizenship + state.",
  },
  {
    id: "jkm_ebantuan",
    name: "JKM eBantuan – Welfare Financial Aid",
    url: "https://ebantuanjkm.jkm.gov.my/spbk/login.jsp",
    states: ["All"],
    eligibility: {
      minAge: 0,
      citizenship: ["malaysian"],
      genders: ["female", "male", "other"],
    },
    tags: ["Welfare", "Financial Aid", "Nationwide"],
    imageUrl: "https://images.unsplash.com/photo-1584467735871-7c6f5b6b2b9e?auto=format&fit=crop&w=800&q=60",
    description: "Welfare financial aid (JKM eBantuan). Demo rule uses citizenship + state.",
  },

  // JKM / elderly / child / OKU
  {
    id: "bantuan_warga_emas",
    name: "Bantuan Warga Emas – Elderly Monthly Support",
    url: "https://www.jkm.gov.my/",
    states: ["All"],
    eligibility: {
      minAge: 60,
      citizenship: ["malaysian"],
      genders: ["female", "male", "other"],
    },
    tags: ["Elderly", "Monthly Support", "Nationwide"],
    description: "Monthly support for elderly (60+). Demo rule uses age + citizenship + state.",
  },
  {
    id: "bkk",
    name: "Bantuan Kanak-Kanak (BKK) – Child Assistance",
    url: "https://www.jkm.gov.my/",
    states: ["All"],
    eligibility: {
      minAge: 18,
      citizenship: ["malaysian"],
      genders: ["female", "male", "other"],
    },
    tags: ["Children", "Family", "Nationwide"],
    description: "Child assistance (BKK). Demo rule uses parent/guardian age + citizenship + state.",
  },
  {
    id: "oku",
    name: "Skim Bantuan OKU – Disabled Persons Allowance",
    url: "https://www.jkm.gov.my/",
    states: ["All"],
    eligibility: {
      minAge: 0,
      citizenship: ["malaysian"],
      genders: ["female", "male", "other"],
    },
    tags: ["Disability", "Allowance", "All ages"],
    description: "Allowance for registered OKU. Demo rule uses citizenship + state.",
  },

  // Health protection
  {
    id: "mysalam",
    name: "MySalam – Health Protection Scheme",
    url: "https://www.mysalam.com.my/",
    states: ["All"],
    eligibility: {
      minAge: 18,
      maxAge: 65,
      citizenship: ["malaysian"],
      genders: ["female", "male", "other"],
    },
    tags: ["Health", "Protection", "Nationwide"],
    description: "Health protection scheme for eligible recipients (age 18–65). Demo uses age + citizenship + state.",
  },
  {
    id: "madani_clinic",
    name: "Skim Perubatan MADANI – Free Clinic Treatment",
    url: "https://www.protecthealth.com.my/",
    states: ["All"],
    eligibility: {
      minAge: 18,
      citizenship: ["malaysian"],
      genders: ["female", "male", "other"],
    },
    tags: ["Health", "Clinic", "B40"],
    description: "Free clinic treatment (MADANI). Demo uses adult age + citizenship + state.",
  },

  // EPF / Education / Housing / Business
  {
    id: "i_suri",
    name: "i-Suri KWSP – EPF Incentives for Housewives / Informal Workers",
    url: "https://www.kwsp.gov.my/",
    states: ["All"],
    eligibility: {
      minAge: 18,
      maxAge: 60,
      citizenship: ["malaysian"],
      genders: ["female"],
    },
    tags: ["EPF", "Women", "Housewives"],
    description: "EPF incentives (i-Suri). Demo uses age range + female + citizenship.",
  },
  {
    id: "ptptn",
    name: "PTPTN – Education Loan",
    url: "https://www.ptptn.gov.my/",
    states: ["All"],
    eligibility: {
      minAge: 18,
      citizenship: ["malaysian"],
      genders: ["female", "male", "other"],
    },
    tags: ["Education", "Loan", "Nationwide"],
    description: "Education loan (PTPTN). Demo uses adult age + citizenship + state.",
  },
  {
    id: "rmr",
    name: "Rumah Mesra Rakyat (RMR) – Affordable Housing Assistance",
    url: "https://spnb.com.my/en/rumah-mesra-rakyat/",
    states: ["All"],
    eligibility: {
      minAge: 18,
      maxAge: 65,
      citizenship: ["malaysian"],
      genders: ["female", "male", "other"],
    },
    tags: ["Housing", "Affordable", "RMR"],
    description: "Affordable housing assistance (RMR). Demo uses age + citizenship + state.",
  },
  {
    id: "prr",
    name: "Program Residensi Rakyat (PRR) – Affordable Housing Program",
    url: "https://eperumahan.pahang.gov.my/scheme-detail/9",
    states: ["All"],
    eligibility: {
      minAge: 18,
      citizenship: ["malaysian"],
      genders: ["female", "male", "other"],
    },
    tags: ["Housing", "PRR", "Nationwide"],
    description: "Affordable housing program (PRR). Demo uses adult age + citizenship + state.",
  },
  {
    id: "tekun",
    name: "TEKUN Nasional – Small Business Financing",
    url: "https://www.tekun.gov.my/",
    states: ["All"],
    eligibility: {
      minAge: 18,
      citizenship: ["malaysian"],
      genders: ["female", "male", "other"],
    },
    tags: ["Business", "Financing", "TEKUN"],
    description: "Small business financing (TEKUN). Demo uses adult age + citizenship + state.",
  },

  // Scholarships / foundations (state-specific)
  {
    id: "yp_pahang",
    name: "Yayasan Pahang Assistance – Scholarship & Student Aid",
    url: "https://www.yp.org.my/",
    states: ["Other"],
    eligibility: {
      minAge: 16,
      citizenship: ["malaysian"],
      genders: ["female", "male", "other"],
    },
    tags: ["Education", "Scholarship", "Pahang"],
    description: "Scholarship & student aid (Pahang). Demo uses adult/teen age + citizenship.",
  },
  {
    id: "yayasan_sarawak",
    name: "Yayasan Sarawak – Education Aid & Scholarships",
    url: "https://www.yayasansarawak.org.my/",
    states: ["Sarawak"],
    eligibility: {
      minAge: 16,
      citizenship: ["malaysian"],
      genders: ["female", "male", "other"],
    },
    tags: ["Education", "Scholarship", "Sarawak"],
    description: "Education aid & scholarships (Sarawak). Demo uses age + citizenship + state.",
  },

  // Zakat / welfare (state-specific)
  {
    id: "maiwp",
    name: "MAIWP Zakat Assistance – Zakat & Welfare Aid",
    url: "https://www.maiwp.gov.my/",
    states: ["Kuala Lumpur"],
    eligibility: {
      minAge: 0,
      citizenship: ["malaysian"],
      genders: ["female", "male", "other"],
    },
    tags: ["Zakat", "Welfare", "KL/Putrajaya/Labuan"],
    description: "Zakat assistance (MAIWP). Demo uses citizenship + state.",
  },
  {
    id: "lzs",
    name: "Lembaga Zakat Selangor (LZS) – Financial & Emergency Zakat Aid",
    url: "https://www.zakatselangor.com.my/",
    states: ["Selangor"],
    eligibility: {
      minAge: 0,
      citizenship: ["malaysian"],
      genders: ["female", "male", "other"],
    },
    tags: ["Zakat", "Emergency", "Selangor"],
    description: "Zakat aid (LZS). Demo uses citizenship + state.",
  },
  {
    id: "zakat_kedah",
    name: "Lembaga Zakat Kedah – Welfare & Education Aid",
    url: "https://www.zakatkedah.com.my/",
    states: ["Other"],
    eligibility: {
      minAge: 0,
      citizenship: ["malaysian"],
      genders: ["female", "male", "other"],
    },
    tags: ["Zakat", "Kedah", "Welfare"],
    description: "Zakat aid (Kedah). Demo uses citizenship + state.",
  },
  {
    id: "tbs_sarawak",
    name: "Tabung Baitulmal Sarawak – Welfare & Educational Support",
    url: "https://www.tbs.org.my/",
    states: ["Sarawak"],
    eligibility: {
      minAge: 0,
      citizenship: ["malaysian"],
      genders: ["female", "male", "other"],
    },
    tags: ["Zakat", "Baitulmal", "Sarawak"],
    description: "Welfare & educational support (Tabung Baitulmal Sarawak). Demo uses citizenship + state.",
  },

  // Youth / licensing
  {
    id: "lesen_memandu_keluarga_malaysia",
    name: "Bantuan Lesen Memandu Keluarga Malaysia – Driving License Assistance",
    url: "https://www.jpj.gov.my/",
    states: ["All"],
    eligibility: {
      minAge: 16,
      maxAge: 35,
      citizenship: ["malaysian"],
      genders: ["female", "male", "other"],
    },
    tags: ["Driving License", "Youth", "B40"],
    description: "Driving license assistance (B40 youth). Demo uses age + citizenship + state.",
  },
];

const $ = (id) => document.getElementById(id);

// Safe encoding to prevent HTML issues.
const escapeHtml = (value) => {
  const div = document.createElement("div");
  div.textContent = String(value);
  return div.innerHTML;
};

function getFormData() {
  const fd = new FormData($("eligibilityForm"));
  const data = Object.fromEntries(fd.entries());

  data.age = data.age === "" ? null : Number(data.age);
  data.income = data.income === "" ? null : Number(data.income);

  return data;
}

function matchesState(programStates, selectedState) {
  if (!Array.isArray(programStates) || programStates.length === 0) return true;
  if (programStates.includes("All")) return true;

  if (selectedState === "Other") {
    return programStates.includes("Other") || programStates.includes("All");
  }

  return programStates.includes(selectedState) || programStates.includes("Other");
}

function isEligible(program, input) {
  const e = program.eligibility || {};

  if (!matchesState(program.states, input.state)) return false;

  if (typeof e.minAge === "number" && input.age != null && input.age < e.minAge) return false;
  if (typeof e.maxAge === "number" && input.age != null && input.age > e.maxAge) return false;

  if (Array.isArray(e.citizenship) && !e.citizenship.includes(input.citizenship)) return false;
  if (typeof e.incomeMax === "number" && input.income != null && input.income > e.incomeMax) return false;

  if (Array.isArray(e.genders) && !e.genders.includes(input.gender)) return false;

  return true;
}

const getAppliedSet = () => {
  try {
    const raw = localStorage.getItem("maf_applied_assistance");
    if (!raw) return new Set();
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr)) return new Set();
    return new Set(arr);
  } catch {
    return new Set();
  }
};

const setAppliedSet = (set) => {
  try {
    localStorage.setItem("maf_applied_assistance", JSON.stringify(Array.from(set)));
  } catch {
    // ignore
  }
};

function toggleApplied(id) {
  const applied = getAppliedSet();
  if (applied.has(id)) applied.delete(id);
  else applied.add(id);
  setAppliedSet(applied);
};

function renderAssistance(list, meta) {
  const resultsEl = $("results");
  const emptyEl = $("emptyState");
  const resultsMeta = $("resultsMeta");

  const applied = getAppliedSet();

  resultsEl.innerHTML = "";
  emptyEl.hidden = true;

  if (!list.length) {
    emptyEl.hidden = false;
    return;
  }

  resultsMeta.textContent = meta || "";

  for (const p of list) {
    const badge = p._eligible
      ? '<span class="badge ok">Eligible</span>'
      : '<span class="badge no">Not eligible</span>';

    const card = document.createElement("div");
    card.className = "assistance";

    const isApplied = applied.has(p.id);
    const applyChecked = isApplied ? "checked" : "";

    card.innerHTML = `
      <div class="badges">
        ${badge}
        ${p.tags
          .slice(0, 3)
          .map((t) => `<span class="badge">${escapeHtml(t)}</span>`)
          .join("")}
      </div>

      <div class="apply-row">
        <label class="apply">
          <input type="checkbox" class="applyCheckbox" data-program-id="${escapeHtml(p.id)}" ${applyChecked} />
          <span>Applied</span>
        </label>
      </div>

      <h3>${escapeHtml(p.name)}</h3>
      <p class="desc">${escapeHtml(p.description)}</p>
      <a href="${escapeHtml(p.url)}" target="_blank" rel="noopener">View details →</a>
    `; 

    const checkbox = card.querySelector(".applyCheckbox");
    if (checkbox) {
      checkbox.addEventListener("change", (e) => {
        const programId = String(e.target.getAttribute("data-program-id") || "");
        if (!programId) return;
        toggleApplied(programId);
        const showAppliedOnly = $("showAppliedOnly")?.checked;
        const currentList = showAppliedOnly ? list.filter((x) => getAppliedSet().has(x.id)) : list;
        renderAssistance(currentList, meta);
      });
    }

    resultsEl.appendChild(card);
  }
}

function setLoading(isLoading) {
  $("loading").hidden = !isLoading;
}

function updateMeta(showEligibleOnly, total, eligibleCount) {
  if (showEligibleOnly) return `Showing eligible assistance only: ${eligibleCount} of ${total}`;
  return `Showing all assistance: ${total} (Eligible: ${eligibleCount})`;
}

function run() {
  // Save latest profile for the checklist page
  try {
    const profile = getFormData();
    localStorage.setItem("maf_last_profile", JSON.stringify(profile));
  } catch {}

  const showEligibleOnly = $("showEligibleOnly").checked;
  const input = getFormData();
  const formHint = $("formHint");
  formHint.textContent = "";

  const issues = [];
  if (!input.fullName || input.fullName.trim().length < 2) issues.push("Please enter your full name.");
  if (input.age == null || Number.isNaN(input.age)) issues.push("Please enter a valid age.");
  if (input.income == null || Number.isNaN(input.income)) issues.push("Please enter a valid household income.");
  if (!input.gender) issues.push("Please select gender.");
  if (!input.state) issues.push("Please select state.");
  if (!input.citizenship) issues.push("Please select citizenship.");

  if (issues.length) {
    formHint.textContent = issues[0];
    return;
  }

  setLoading(true);

  setTimeout(() => {
    const withElig = DATA.map((p) => ({ ...p, _eligible: isEligible(p, input) }));
    const eligibleCount = withElig.filter((p) => p._eligible).length;

    const list = showEligibleOnly ? withElig.filter((p) => p._eligible) : withElig;
    renderAssistance(list, updateMeta(showEligibleOnly, withElig.length, eligibleCount));

    setLoading(false);
  }, 450);
}

window.addEventListener("DOMContentLoaded", () => {
  // Simple client-side auth guard (demo)
  const isLoggedIn = localStorage.getItem("maf_loggedIn") === "true";
  const navLoginLink = document.getElementById("navLoginLink");
  const navLogoutBtn = document.getElementById("navLogoutBtn");
  if (navLoginLink) navLoginLink.style.display = isLoggedIn ? "none" : "inline-flex";
  if (navLogoutBtn) navLogoutBtn.style.display = isLoggedIn ? "inline-flex" : "none";

  if (navLogoutBtn) {
    navLogoutBtn.addEventListener("click", () => {
      localStorage.removeItem("maf_loggedIn");
      localStorage.removeItem("maf_username");
      window.location.href = "login.html";
    });
  }

  if (!isLoggedIn) {
    window.location.href = "login.html";
    return;
  }

  const form = $("eligibilityForm");

  // Show all assistance immediately on first load (no eligibility calculation yet).
  // Eligible badge and eligibility filtering will apply only after user submits.
  const showEligibleOnly = $("showEligibleOnly").checked;
  const initialList = showEligibleOnly ? DATA : DATA.map((p) => ({ ...p, _eligible: false }));
  // renderAssistance expects p.tags, p.description, p.name, p.url; _eligible only affects badges.
  // If showEligibleOnly is enabled, we still show all items (per assignment requirement).
  // We'll keep _eligible false until user submits.
  const initial = DATA.map((p) => ({ ...p, _eligible: false }));
  renderAssistance(initial, "Showing all assistance (enter your details to see eligibility badges).");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    run();
  });

  $("showEligibleOnly").addEventListener("change", () => {
    const fd = new FormData(form);
    const hasCore =
      fd.get("age") &&
      fd.get("income") &&
      fd.get("gender") &&
      fd.get("state") &&
      fd.get("citizenship");

    if (hasCore) run();
    else {
      renderAssistance(DATA, "Showing all assistance (enter your details to see eligibility badges).");
    }
  });
});

