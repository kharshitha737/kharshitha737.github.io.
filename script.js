// ===== YOUR FILES AND DETAILS =====
const INTERNSHIP_CERTIFICATE = "certificates/excelsoft-internship.pdf";
const AWARD_PHOTO = "images/award"; // no extension needed
const ADVERSITY_CERTIFICATE = "certificates/adversity-internship.pdf";
const ANURVA_CERTIFICATE = "certificates/anurva-internship.pdf";
const SILVER_MEDAL_PHOTO = "images/silver-medal"; // no extension needed
const LOCATION = ""; // e.g. "City, India"
const FORM_ENDPOINT = "https://formspree.io/f/xaejldbp"; // your Formspree URL

// ===== YOUR CONTENT: edit these lists =====
const work = [
  ["22 June – 17 August 2026","AI & Data Engineering Intern","ExcelSoft Technologies",
   `<ul><li>Developed an AI-powered Excel Assistant using Python and Streamlit.</li><li>Integrated LLMs so users can query Excel datasets in natural language.</li><li>Implemented RAG concepts using Sentence Transformers and FAISS.</li><li>Processed and analysed Excel data with Pandas and OpenPyXL.</li><li>Made complex dataset interactions simpler through AI-powered automation.</li><li>Achieved about 85% reduction in processing time.</li><li>Built a one-to-one audio calling app with Flask, WebRTC and Socket.IO.</li></ul><a class="button" id="certificate" target="_blank" rel="noopener">View Internship Certificate</a>`,
   ["Python","Streamlit","FAISS","Pandas","OpenPyXL","Flask","WebRTC"]],
  ["October – November 2025","AI Automation Engineer Intern","Adversity Solutions",
   `<ul><li>Built Python workflows that automate bid and tender processing and replace repetitive manual steps.</li><li>Created document-parsing pipelines that pull key information out of complex documents and turn unstructured content into organised, usable data.</li><li>Used n8n to connect steps and automate end-to-end workflows.</li><li>Focused on cutting manual effort and speeding up document handling.</li></ul><a class="button" id="adversity" target="_blank" rel="noopener">View Internship Certificate</a>`,
   ["Python","n8n","Document parsing","Automation"]],
  ["September – October 2024","Full Stack Developer Intern","Anurva Advanced Techserve Pvt. Ltd.",
   `<ul><li>Built responsive web interfaces with HTML, CSS and JavaScript.</li><li>Integrated MongoDB for application data storage.</li><li>Designed data schemas for structured database interactions.</li><li>Connected frontend components to backend data so pages show real data.</li><li>Gained hands-on exposure to full-stack work from interface to database.</li></ul><a class="button" id="anurva" target="_blank" rel="noopener">View Internship Certificate</a>`,
   ["HTML","CSS","JavaScript","MongoDB"]]
];
// [category, icon from lucide.dev, skill names]
const skills = [
  ["AI & ML","brain",["Scikit-learn","Decision Tree","Random Forest","Predictive Modelling","RAG","FAISS","Sentence Transformers","Prompt Engineering","OpenCV"]],
  ["Data","bar-chart-3",["Pandas","NumPy","Matplotlib","Seaborn","Power BI","OpenPyXL","Jupyter","Tesseract OCR","Statistics","EDA"]],
  ["Frontend","palette",["HTML","CSS","JavaScript"]],
  ["Backend","server",["Flask","Streamlit","REST APIs","WebSockets","Socket.IO","WebRTC","MongoDB","SQLite"]],
  ["Languages","code",["Python","SQL","C++","C"]],
  ["Tools","wrench",["Git","GitHub","n8n"]]
];
const GH = "https://github.com/kharshitha737"; // replace with each repository link
// [name, image file, short text, tags, link, long description, key features]
const projects = [
  ["Excel AI Assistant","excel-ai","Ask spreadsheet questions in everyday language. About 85% faster processing.",["Python","Streamlit","OpenRouter","Pandas","OpenPyXL","FAISS","Sentence Transformers"],GH,
   "An AI-powered application that makes spreadsheet analysis simpler and faster. Instead of navigating large workbooks or writing complex formulas, users ask questions in everyday language and get relevant answers.",
   ["Natural-language questions answered by an LLM through the OpenRouter API","Excel data processing and calculations with Pandas and OpenPyXL","Semantic retrieval with FAISS and Sentence Transformers (RAG)","Interactive Streamlit interface","Processing time reduced from 30–40 minutes to under 5, about 85% faster"]],
  ["Vendor Pulse","vendor-pulse","Sales analysis of 10,692 records: $441.4M sales, 38.7% margin, $2.71M slow-moving stock.",["Python","SQL","SQLite","Pandas","Seaborn","Power BI","Statistics"],GH,
   "A data analytics project that uncovers vendor performance, purchasing patterns, profitability and inventory risk, then communicates them in an interactive dashboard.",
   ["Analysed $441.4M in sales and $134.1M gross profit, a 38.7% margin","Top 10 vendors account for 65.7% of purchases, showing supplier concentration risk","Found $2.71M tied up in slow-moving inventory","Flagged 198 low-sales, high-margin brands for pricing and promotion","Bulk orders gave a 72% lower unit cost","Hypothesis testing and 95% confidence intervals on vendor margins","Interactive Power BI dashboard"]],
  ["Real-Time Chat Translation","chat-translation","Multilingual chat with language detection and about 85% translation accuracy.",["Python","Flask","Socket.IO","Translation APIs"],GH,
   "A multilingual messaging app that helps people who speak different languages talk to each other in real time.",
   ["Real-time messaging with Socket.IO","Automatic language detection","Message translation through translation APIs","Database synchronisation of conversation records","About 85% translation accuracy"]],
  ["Self Health Diagnosis","health","Educational symptom-based prediction. Not a clinical tool.",["Python","Flask","Scikit-learn","Decision Tree","Random Forest"],GH,
   "A machine learning project that explores symptom-based disease prediction. It is educational and not a clinically validated diagnostic tool.",
   ["Decision Tree and Random Forest classifiers","Processes user-reported symptoms into predictions","Shows general preventive guidance with each result","Flask interface"]],
  ["EV Market Analysis","ev","Electric vehicle sales trends and adoption dashboards.",["Python","Pandas","NumPy","Power BI"],GH,
   "An exploratory data analytics project on electric vehicle market trends, sales patterns and consumer adoption.",
   ["Data cleaning and preparation with Pandas and NumPy","Sales trend and market growth analysis","Segmentation to find meaningful patterns","Interactive Power BI dashboards of key indicators","Findings translated into clear business insights"]]
];
// [name, issuer, certificate image or link, short description]
// [name, issuer, image (no extension) or link, description, icon]
const certs = [
  ["Artificial Intelligence Fundamentals","IBM SkillsBuild","certificates/ibm-ai-fundamentals","Completed the IBM SkillsBuild AI Fundamentals credential course on 31 July 2024.","brain"],
  ["Placement Assistance Program 2024-2025","IBM SkillsBuild","certificates/ibm-placement-assistance","Completed IBM's placement preparation programme on 31 July 2024.","rocket"],
  ["Create a Chatbot with IBM watsonx Assistant","IBM SkillsBuild","certificates/ibm-watsonx-chatbot","Completed a hands-on lab (2 learning hours) on building a chatbot with IBM watsonx Assistant, 19 December 2026.","bot"],
  ["EY-Microsoft AI Skills Passport","EY and Microsoft","certificates/ey-microsoft-ai-skills-passport","Completed the general and employability sections of the AI Skills Passport offered by EY and Microsoft.","sparkles"],
  ["Python Programming","SkillVex","certificates/skillvex-python","Covered Python basics, OOP, data structures and algorithms, and problem solving. Completed 25 October 2026.","devicon:python"],
  ["Barrier Buster Bot (Centrado Kit)","Infosys Springboard","certificates/infosys-barrier-buster-bot","Completed Experiment 8 of the Infosys Springboard programme on 5 March 2024.","cpu"]
];

// ===== BUILD THE PAGE =====
const $ = id => document.getElementById(id);
// Pictures are saved without an extension in the code: this finds the real one
const EXT = ["png","jpg","jpeg","webp","PNG","JPG","JPEG"];
function loadImg(img, base, fail) {
  let i = 0;
  img.onerror = () => { if (++i < EXT.length) img.src = `${base}.${EXT[i]}`; else fail(); };
  img.src = `${base}.${EXT[0]}`;
}
function loadAll(root = document) {
  root.querySelectorAll("img[data-base]").forEach(img =>
    loadImg(img, img.dataset.base, () => (img.closest(".ring, .shot") || img).remove()));
}
async function findPicture(base) {
  for (const ext of EXT) {
    try { if ((await fetch(`${base}.${ext}`, { method: "HEAD" })).ok) return `${base}.${ext}`; } catch {}
  }
  return null;
}
const tags = list => `<div class="tags">${list.map(t => `<span>${t}</span>`).join("")}</div>`;
const timeline = (list, icon) => list.map(([date,title,place,text,tech]) =>
  `<div class="item card"><span class="node"><i data-lucide="${icon}"></i></span><p class="date">${date}</p><h3>${title}</h3><p class="place">${place}</p><p>${text}</p>${tags(tech)}</div>`).join("");
$("work").innerHTML = timeline(work, "briefcase");

function showSkills(name) {
  $("skillGrid").innerHTML = skills.filter(s => name === "All" || s[0] === name)
    .flatMap(([, icon, list]) => list.map(s => `<div class="card"><i data-lucide="${icon}"></i>${s}</div>`)).join("");
  [...$("tabs").children].forEach(b => b.classList.toggle("on", b.textContent === name));
  window.lucide?.createIcons();
}
$("tabs").innerHTML = ["All", ...skills.map(s => s[0])].map(n => `<button>${n}</button>`).join("");
$("tabs").onclick = e => { if (e.target.tagName === "BUTTON") showSkills(e.target.textContent); };

$("projectGrid").innerHTML = projects.map(([name,img,text,tech,link], i) =>
  `<div class="card project"><div class="shot"><i data-lucide="image"></i><img data-base="images/${img}" alt="${name}"><button class="eye" data-p="${i}" aria-label="View ${name} overview"><i data-lucide="eye"></i></button></div><div class="body"><a href="${link}" target="_blank" aria-label="${name} on GitHub"><i data-lucide="github"></i></a><h3>${name}</h3><p>${text}</p>${tags(tech)}</div></div>`).join("");
$("certGrid").innerHTML = certs.map(([name,issuer,,,icon], i) => {
  const logo = icon.startsWith("devicon:")
    ? `<img src="https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/${icon.slice(8)}/${icon.slice(8)}-original.svg" alt="">`
    : `<i data-lucide="${icon}"></i>`;
  return `<div class="card cert"><span class="logo">${logo}</span><h3>${name}</h3><p>${issuer}</p><button class="verify" data-i="${i}"><i data-lucide="badge-check"></i> VIEW CERTIFICATE</button></div>`;
}).join("");
showSkills("All");
loadAll();
document.querySelectorAll(".stat b")[2].textContent = certs.length;

// ===== CLICK: light up, pop, open certificate =====
const detail = $("detail");
detail.addEventListener("click", e => { if (e.target === detail) detail.close(); });
const popup = $("popup"), picture = popup.querySelector("img"), note = popup.querySelector("p");
popup.querySelector("button").onclick = () => popup.close();
document.addEventListener("click", e => {
  const card = e.target.closest(".card");
  if (card) {
    document.querySelectorAll(".lit").forEach(c => c.classList.remove("lit"));
    card.classList.add("lit");
  }
  const eye = e.target.closest(".eye");
  if (eye) {
    const [name,img,, tech, link, about, features] = projects[eye.dataset.p];
    detail.innerHTML = `<div class="top"><button>Close</button></div><div class="shot"><img data-base="images/${img}" alt="${name}"></div><h3>${name}</h3><h4>Tech stack</h4>${tags(tech)}<h4>Description</h4><p>${about}</p><h4>Key features</h4><ul>${features.map(f => `<li>${f}</li>`).join("")}</ul><p><a class="button" href="${link}" target="_blank" rel="noopener">View on GitHub</a></p>`;
    loadAll(detail);
    detail.showModal();
    detail.querySelector("button").onclick = () => detail.close();
  }
  const button = e.target.closest(".verify");
  if (button) {
    const [name,, file, desc = ""] = certs[button.dataset.i];
    if (file.startsWith("http")) return window.open(file, "_blank");
    popup.querySelector("h3").textContent = name;
    note.textContent = desc; picture.hidden = false;
    loadImg(picture, file, () => { picture.hidden = true; note.textContent += " (Certificate image not added yet.)"; });
    popup.showModal();
  }
});

// ===== TYPING, SCROLL REVEAL, ACTIVE MENU =====
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const roles = ["AI/ML Engineer","Generative AI Developer","Data Scientist","Intelligent Automation Engineer"];
let role = 0;
function showRole() {
  const span = document.createElement("span");
  span.textContent = roles[role];
  $("roles").replaceChildren(span);
  if (still) return;
  setTimeout(() => span.classList.add("out"), 2200);
  setTimeout(() => { role = (role + 1) % roles.length; showRole(); }, 2700);
}
showRole();

const reveal = new IntersectionObserver(list => list.forEach(x => x.isIntersecting && x.target.classList.remove("hidden")));
const spy = new IntersectionObserver(list => list.forEach(x => {
  if (x.isIntersecting) document.querySelectorAll("nav a").forEach(a => a.classList.toggle("active", a.hash === "#" + x.target.id));
}), { rootMargin: "-40% 0px -55% 0px" });
document.querySelectorAll("section").forEach(s => { s.classList.add("hidden"); reveal.observe(s); spy.observe(s); });

// ===== SPIDER-WEB BACKGROUND: moving dots joined by lines =====
const canvas = $("web"), ctx = canvas.getContext("2d");
let dots = [];
const mouse = { x: -999, y: -999 };
function resize() {
  canvas.width = innerWidth; canvas.height = innerHeight;
  dots = Array.from({ length: Math.min(90, innerWidth / 16) }, () => ({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, vx: Math.random() - .5, vy: Math.random() - .5 }));
}
function line(a, b, max) {
  const d = Math.hypot(a.x - b.x, a.y - b.y);
  if (d > max) return;
  ctx.strokeStyle = `rgba(235,5,140,${(1 - d / max) * .45})`;
  ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
}
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  dots.forEach((p, i) => {
    p.x += p.vx * .6; p.y += p.vy * .6;
    if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
    ctx.fillStyle = "#f82055"; ctx.fillRect(p.x - 1, p.y - 1, 2, 2);
    dots.slice(i + 1).forEach(q => line(p, q, 130));
    line(p, mouse, 180);
  });
  if (!still) requestAnimationFrame(draw);
}
addEventListener("resize", resize);
addEventListener("mousemove", e => { mouse.x = e.clientX; mouse.y = e.clientY; });
resize(); draw();

// ===== CERTIFICATE AND MEDAL BUTTONS =====
const notYet = link => { link.removeAttribute("href"); link.classList.add("off"); link.textContent += " (file not added yet)"; };
[["certificate", INTERNSHIP_CERTIFICATE], ["adversity", ADVERSITY_CERTIFICATE], ["anurva", ANURVA_CERTIFICATE]].forEach(([id, file]) => {
  const link = $(id);
  link.href = file;
  fetch(file, { method: "HEAD" }).then(r => { if (!r.ok) notYet(link); }).catch(() => {});
});
[["medal", SILVER_MEDAL_PHOTO], ["award", AWARD_PHOTO]].forEach(async ([id, base]) => {
  const link = $(id), found = await findPicture(base);
  if (found) link.href = found; else notYet(link);
});

// ===== CONTACT =====
if (LOCATION) { $("place").hidden = false; $("place").querySelector("span").textContent = LOCATION; }
$("form").onsubmit = async e => {
  e.preventDefault();
  const data = new FormData(e.target), status = $("status");
  if (!FORM_ENDPOINT) {
    const body = `${data.get("message")}\n\n${data.get("first_name")} ${data.get("last_name")} (${data.get("email")})`;
    location.href = `mailto:kharshitha737@gmail.com?subject=Portfolio enquiry&body=${encodeURIComponent(body)}`;
    status.textContent = "Opening your email app. Press send there to deliver the message.";
    return;
  }
  status.textContent = "Sending…";
  try {
    const r = await fetch(FORM_ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } });
    if (!r.ok) throw new Error();
    e.target.reset();
    status.textContent = "Message sent. Thank you!";
  } catch {
    status.textContent = "Could not send. Please email me directly.";
  }
};