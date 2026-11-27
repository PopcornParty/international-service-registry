const countries = {
  us: {
    name: "United States",
    flag: "🇺🇸",
    agency: "United States Strategic Service Corps (USSSC)",
    color: "#002868",
    accent: "#bf0a30",
    branches: ["Ground Forces Division", "Naval Operations Command", "Air Superiority Wing", "Special Operations Unit"],
    pathway: "Standard Enlistment Pathway Alpha",
    confirmation: "Application received by USSSC simulation desk. Provisional acceptance issued under international registry protocols.",
    grade: "Provisional Candidate Grade P-3",
    nextStep: "Await simulated orientation packet (fictional)."
  },
  ru: {
    name: "Russia",
    flag: "🇷🇺",
    agency: "Russian Federation Service Directorate (RFSD)",
    color: "#0033a0",
    accent: "#d52b1e",
    branches: ["Ground Forces Directorate", "Aerospace Forces", "Naval Fleet Command", "Strategic Rocket Forces"],
    pathway: "Federal Service Pathway Beta",
    confirmation: "RFSD simulation registry has logged your candidacy. Provisional status confirmed.",
    grade: "Provisional Rank Candidate III",
    nextStep: "Simulated briefing package preparation."
  },
  ir: {
    name: "Iran",
    flag: "🇮🇷",
    agency: "Islamic Republic Service Authority (IRSA)",
    color: "#239f40",
    accent: "#da0000",
    branches: ["Ground Forces Authority", "Aerospace Force", "Naval Force", "IRGC Simulation Unit"],
    pathway: "National Service Pathway",
    confirmation: "IRSA fictional registration complete. Candidate status provisional.",
    grade: "Provisional Service Grade S-2",
    nextStep: "Await simulated assignment notice."
  },
  uk: {
    name: "United Kingdom",
    flag: "🇬🇧",
    agency: "United Kingdom Crown Service Registry (UKCSR)",
    color: "#012169",
    accent: "#c8102e",
    branches: ["Army Command", "Royal Navy", "Royal Air Force", "Special Forces Registry"],
    pathway: "Crown Enlistment Pathway",
    confirmation: "UKCSR has recorded your simulated application. Provisional acceptance granted.",
    grade: "Provisional Cadet Grade C-4",
    nextStep: "Simulated induction instructions forthcoming."
  },
  cn: {
    name: "China",
    flag: "🇨🇳",
    agency: "People's Republic Service Bureau (PRSB)",
    color: "#de2910",
    accent: "#ffde00",
    branches: ["Ground Force Bureau", "Navy Bureau", "Air Force Bureau", "Rocket Force"],
    pathway: "National Service Pathway Gamma",
    confirmation: "PRSB simulation system confirms registration. Provisional status active.",
    grade: "Provisional Candidate Level 3",
    nextStep: "Simulated orientation module available."
  },
  fr: {
    name: "France",
    flag: "🇫🇷",
    agency: "République Service Nationale (RSN)",
    color: "#002395",
    accent: "#ed2939",
    branches: ["Armée de Terre", "Marine Nationale", "Armée de l'Air", "Forces Spéciales"],
    pathway: "Service National Pathway",
    confirmation: "RSN fictional registry has accepted your candidacy provisionally.",
    grade: "Grade Provisoire G-3",
    nextStep: "Paquet d'orientation simulé en préparation."
  },
  de: {
    name: "Germany",
    flag: "🇩🇪",
    agency: "Bundesrepublik Dienstregister (BDR)",
    color: "#000000",
    accent: "#ffcc00",
    branches: ["Heer", "Marine", "Luftwaffe", "Spezialkräfte"],
    pathway: "Bundeswehr Simulation Pathway",
    confirmation: "BDR has finalized simulated registration. Provisional grade assigned.",
    grade: "Vorläufiger Kandidat Grad 3",
    nextStep: "Simulierte Einweisung steht bevor."
  },
  kp: {
    name: "North Korea",
    flag: "🇰🇵",
    agency: "Democratic People's Service Commission (DPSC)",
    color: "#024fa2",
    accent: "#ed1c27",
    branches: ["Ground Force Commission", "Navy Commission", "Air Force Commission", "Strategic Force"],
    pathway: "People's Service Pathway",
    confirmation: "DPSC simulation desk confirms provisional registration.",
    grade: "Provisional Service Grade IV",
    nextStep: "Simulated assignment review complete."
  },
  kr: {
    name: "South Korea",
    flag: "🇰🇷",
    agency: "Republic of Korea Service Agency (ROKSA)",
    color: "#003478",
    accent: "#c60c30",
    branches: ["Army Agency", "Navy Agency", "Air Force Agency", "Marine Corps"],
    pathway: "National Defense Pathway",
    confirmation: "ROKSA has processed your simulated application successfully.",
    grade: "Provisional Candidate Grade K-3",
    nextStep: "Simulated next-step briefing scheduled."
  },
  il: {
    name: "Israel",
    flag: "🇮🇱",
    agency: "State of Israel Defense Registry (SIDR)",
    color: "#0038b8",
    accent: "#ffffff",
    branches: ["Ground Forces", "Navy", "Air Force", "Intelligence Unit"],
    pathway: "IDF Simulation Pathway",
    confirmation: "SIDR provisional acceptance recorded in fictional registry.",
    grade: "Provisional Grade P-2",
    nextStep: "Simulated orientation packet ready."
  },
  ua: {
    name: "Ukraine",
    flag: "🇺🇦",
    agency: "Ukraine National Service Portal (UNSP)",
    color: "#0057b8",
    accent: "#ffd700",
    branches: ["Ground Forces", "Naval Forces", "Air Force", "Special Operations"],
    pathway: "National Resistance Pathway",
    confirmation: "UNSP simulation confirms your provisional registration.",
    grade: "Provisional Candidate Grade U-3",
    nextStep: "Simulated assignment notification pending."
  },
  ca: {
    name: "Canada",
    flag: "🇨🇦",
    agency: "Canadian Forces Registry Service (CFRS)",
    color: "#ff0000",
    accent: "#ffffff",
    branches: ["Canadian Army", "Royal Canadian Navy", "Royal Canadian Air Force", "Special Operations"],
    pathway: "Canadian Forces Pathway",
    confirmation: "CFRS has logged your simulated candidacy. Provisional status granted.",
    grade: "Provisional Grade CF-3",
    nextStep: "Simulated joining instructions available."
  },
  au: {
    name: "Australia",
    flag: "🇦🇺",
    agency: "Australian Defence Registration Authority (ADRA)",
    color: "#00008b",
    accent: "#ff0000",
    branches: ["Australian Army", "Royal Australian Navy", "Royal Australian Air Force", "Special Forces"],
    pathway: "Defence Force Pathway",
    confirmation: "ADRA simulation registry confirms provisional acceptance.",
    grade: "Provisional Candidate Grade A-3",
    nextStep: "Simulated induction package in preparation."
  },
  in: {
    name: "India",
    flag: "🇮🇳",
    agency: "Bharat Service Commission (BSC)",
    color: "#ff9933",
    accent: "#138808",
    branches: ["Army Commission", "Navy Commission", "Air Force Commission", "Special Forces"],
    pathway: "National Service Pathway",
    confirmation: "BSC fictional system has registered your candidacy provisionally.",
    grade: "Provisional Grade B-3",
    nextStep: "Simulated orientation details forthcoming."
  },
  tr: {
    name: "Turkey",
    flag: "🇹🇷",
    agency: "Türkiye Service Coordination Office (TSCO)",
    color: "#e30a17",
    accent: "#ffffff",
    branches: ["Land Forces", "Naval Forces", "Air Force", "Special Forces Command"],
    pathway: "National Coordination Pathway",
    confirmation: "TSCO simulation desk has finalized your provisional registration.",
    grade: "Provisional Candidate Grade T-3",
    nextStep: "Simulated next-step instructions available."
  }
};

let selectedCountry = null;
let formData = {};

function showView(viewId) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.getElementById(viewId).classList.add('active');
  window.scrollTo(0, 0);
}

function initCountries() {
  const grid = document.getElementById('country-grid');
  grid.innerHTML = '';
  Object.entries(countries).forEach(([code, data]) => {
    const card = document.createElement('div');
    card.className = 'country-card';
    card.innerHTML = `
      <div class="flag">${data.flag}</div>
      <h3>${data.name}</h3>
      <div class="agency">${data.agency}</div>
    `;
    card.onclick = () => selectCountry(code);
    grid.appendChild(card);
  });
}

function selectCountry(code) {
  selectedCountry = countries[code];
  selectedCountry.code = code;
  document.getElementById('selected-country-name').textContent = selectedCountry.name;
  document.getElementById('selected-agency').textContent = selectedCountry.agency;
  
  const branchSelect = document.getElementById('service-area');
  branchSelect.innerHTML = '<option value="">Select preferred service area</option>';
  selectedCountry.branches.forEach(b => {
    const opt = document.createElement('option');
    opt.value = b;
    opt.textContent = b;
    branchSelect.appendChild(opt);
  });
  
  showView('form-view');
}

function submitForm(e) {
  e.preventDefault();
  formData = {
    nickname: document.getElementById('nickname').value,
    ageBracket: document.getElementById('age-bracket').value,
    region: document.getElementById('region').value,
    experience: document.getElementById('experience').value,
    serviceArea: document.getElementById('service-area').value
  };
  
  if (!formData.nickname || !formData.ageBracket || !formData.region || !formData.experience || !formData.serviceArea) {
    alert('Please complete all fields for the simulation.');
    return;
  }
  
  showView('processing-view');
  runProcessing();
}

function runProcessing() {
  const stages = [
    'Application received by simulation desk',
    'Candidate details reviewed',
    'Eligibility cross-checked (fictional)',
    'Registration finalised',
    'Provisional acceptance issued'
  ];
  
  const stagesList = document.getElementById('stages-list');
  stagesList.innerHTML = stages.map(s => `<li>${s}</li>`).join('');
  
  const progress = document.getElementById('progress-fill');
  let current = 0;
  
  const interval = setInterval(() => {
    if (current > 0) {
      stagesList.children[current - 1].classList.remove('active');
      stagesList.children[current - 1].classList.add('done');
    }
    if (current < stages.length) {
      stagesList.children[current].classList.add('active');
      progress.style.width = ((current + 1) / stages.length * 100) + '%';
      current++;
    } else {
      clearInterval(interval);
      setTimeout(showResult, 800);
    }
  }, 1200);
}

function generateRef() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let ref = 'ISR-';
  for (let i = 0; i < 4; i++) ref += chars[Math.floor(Math.random() * chars.length)];
  ref += '-';
  for (let i = 0; i < 4; i++) ref += chars[Math.floor(Math.random() * chars.length)];
  return ref;
}

function showResult() {
  const ref = generateRef();
  document.getElementById('ref-number').textContent = ref;
  document.getElementById('result-country').textContent = selectedCountry.name;
  document.getElementById('result-agency').textContent = selectedCountry.agency;
  document.getElementById('result-pathway').textContent = selectedCountry.pathway;
  document.getElementById('result-grade').textContent = selectedCountry.grade;
  document.getElementById('result-nickname').textContent = formData.nickname;
  document.getElementById('result-service').textContent = formData.serviceArea;
  document.getElementById('result-confirmation').textContent = selectedCountry.confirmation;
  document.getElementById('result-next').textContent = selectedCountry.nextStep;
  
  showView('result-view');
}

function restart() {
  selectedCountry = null;
  formData = {};
  document.getElementById('reg-form').reset();
  showView('landing-view');
}

document.addEventListener('DOMContentLoaded', () => {
  initCountries();
  document.getElementById('register-btn').onclick = () => showView('country-view');
  document.getElementById('reg-form').onsubmit = submitForm;
  document.getElementById('restart-btn').onclick = restart;
  document.getElementById('back-to-countries').onclick = () => showView('country-view');
});
