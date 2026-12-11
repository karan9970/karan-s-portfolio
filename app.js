"use strict";
/* ============================================================
   PORTFOLIO_DATA: edit everything here. Items in [ADD_...] are placeholders.
   ============================================================ */
const PORTFOLIO_DATA = {
  name: "Karan Desai",
  role: "AI/ML Engineer",
  availability: "Open to AI/ML & GenAI roles",
  email: "karansd00@gmail.com",
  phone: "9970843464",
  github: "https://github.com/karan9970",
  linkedin: "https://www.linkedin.com/in/karan-desai-54a85424a/",
  portfolio: "https://karansporto.onrender.com",
  resumePath: "./resume.pdf",
  summary: "AI/ML Engineer with hands-on experience building RAG pipelines, agentic LLM workflows, and computer vision systems using Python, TensorFlow, PyTorch, LangChain, LangGraph, and AWS. Delivered projects in adaptive multi-model RAG, video question answering, and road-scene perception, with a focus on retrieval accuracy, privacy-aware local inference, and reliable model evaluation.",
  philosophy: [
    "Retrieval quality first: good chunking, embeddings and reranking beat a bigger model.",
    "Keep sensitive data local; route to the cloud only when confidence is low.",
    "Evaluate with Precision, Recall and F1 before calling anything done.",
    "Ship prototypes as working apps people can actually use."
  ],
  focus: ["RAG & semantic retrieval", "Agentic LLM workflows", "Computer vision & road-scene perception", "Privacy-aware local inference"],
  experience: [
    { company: "Zensar Technologies", role: "DE&AI Engineer, ADAS & Road Scene Perception (AI/ML)", period: "Oct 2025 – Present", bullets: [
      "Built RAG and agentic AI workflows with LangChain, LangGraph, and LangSmith, applying semantic chunking and reranking to improve document retrieval and LLM reasoning.",
      "Prepared and validated annotated datasets for ADAS and road-scene perception, including preprocessing and train/validation/test splits.",
      "Developed and tested proof-of-concept object detection and classification models with Python, TensorFlow, and OpenCV, evaluated with Precision, Recall, and F1.",
      "Built a road-scene reasoning prototype with NVIDIA Alpamayo 10B for autonomous driving scenarios."] },
    { company: "ResoluteAI", role: "Generative AI Intern", period: "Jun 2025 – Sep 2025", bullets: [
      "Built an Agentic Video QA system for offline and silent videos using the Gemini API and Hugging Face models.",
      "Developed a document processing pipeline with LayoutLMv3 for structured information extraction.",
      "Implemented real-time multilingual speech transcription for Indian languages using AI4Bharat models.",
      "Developed and evaluated an ML regression model for color-tint prediction, designed for secure offline/local inference."] }
  ],
  education: [
    { school: "Sharad Institute of Technology College of Engineering", degree: "B.Tech, Computer Engineering", period: "Feb 2021 – Oct 2024", note: "CGPA: 7.6 / 10" },
    { school: "A.N.N. Junior College", degree: "Higher Secondary Certificate (HSC)", period: "", note: "" }
  ],
  certifications: [
    "AWS Academy: Machine Learning Foundations", "AWS Academy: Cloud Foundations",
    "Deep Learning using AI: NVIDIA Jetson Nano", "Certified Cyber Security Analyst (C3SA), CyberWarFare Labs",
    "ROCm Certified Associate", "Agentic AI, DeepLearning.AI (Andrew Ng)"
  ],
  publication: "Decentralized File System Using Blockchain, IRJMETS (e-ISSN: 2582-5208), DOI: 10.56726/IRJMETS45522",
  projects: [
    { id: "adaptive-rag", name: "Adaptive RAG", subtitle: "Multi-Model Document Q&A System", icon: "🧠", tags: ["RAG", "Agentic"],
      problem: "Teams need answers from PDF, DOCX and TXT files, but sensitive documents should not be sent to cloud LLMs by default, and cloud calls cost money.",
      approach: "A FAISS semantic retrieval pipeline (chunking, embeddings, reranking) orchestrated with LangChain and LangGraph. Gemma 2B runs locally for sensitive documents. A confidence-threshold router escalates to cloud LLMs (Gemini, GLM 5.1 via NVIDIA) with automatic fallback on low-confidence answers.",
      impact: "Keeps sensitive content on local inference and reduces cloud API usage by escalating only low-confidence answers.",
      stack: ["Python", "FAISS", "LangChain", "LangGraph", "Gemma 2B", "Gemini API", "NVIDIA GLM 5.1"], repo: "https://github.com/karan9970/adaptive-rag", demo: "[ADD_DEMO_URL]",
      pipeline: ["Ingest PDF / DOCX / TXT files", "Semantic chunking", "Embed chunks and index in FAISS", "Retrieve top-k and rerank", "Answer with local Gemma 2B", "Confidence below threshold? Route to Gemini / GLM 5.1", "Return answer with source passages"] },
    { id: "video-qa", name: "Agentic Video QA", subtitle: "Offline & Silent Videos", icon: "🎬", tags: ["Agentic", "Vision"],
      problem: "Questions about videos are hard when audio is missing, or when the video must be processed offline.",
      approach: "A hybrid agentic app: FFmpeg extracts audio, Whisper transcribes it, and BLIP-2 OPT captions frames. Captions and transcripts feed a local LLM for QA, with the Gemini API available for richer generative responses.",
      impact: "Answers questions on videos with or without audio, with a local-first path for offline use.",
      stack: ["Python", "FFmpeg", "Whisper", "BLIP-2 OPT", "Hugging Face", "Gemini API"], repo: "https://github.com/karan9970/video-qa", demo: "[ADD_DEMO_URL]",
      pipeline: ["Load video", "Extract audio with FFmpeg (if present)", "Transcribe with Whisper", "Sample frames and caption with BLIP-2", "Merge transcript and captions into context", "Local LLM answers the question", "Optional Gemini pass for a richer response"] },
    { id: "road-scene", name: "Road Scene Perception", subtitle: "YOLO + NVIDIA Alpamayo", icon: "🚗", tags: ["Vision"],
      problem: "Driving scenes need both fast object detection and higher-level reasoning about what is happening.",
      approach: "A real-time perception system: YOLO detects objects and NVIDIA Alpamayo provides vision-language reasoning. Detected objects, traffic context and scene data are combined into context-aware scene descriptions.",
      impact: "Generates context-aware descriptions for complex road environments.",
      stack: ["Python", "YOLO", "OpenCV", "NVIDIA Alpamayo", "TensorFlow"], repo: "https://github.com/karan9970/road-scene-perception", demo: "[ADD_DEMO_URL]",
      pipeline: ["Read video frame", "Detect objects with YOLO", "Collect traffic context and scene data", "Vision-language reasoning with Alpamayo", "Compose scene description", "Overlay detections and output"] }
  ],
  /* Proficiency levels are self-assessed estimates. Adjust to your own view. */
  skills: [
    { cat: "ML & AI", name: "Deep Learning", level: 82, tools: ["TensorFlow", "Keras", "PyTorch", "CNNs", "RNNs", "Transformers", "ViTs", "LoRA", "QLoRA"] },
    { cat: "ML & AI", name: "Classical ML & Evaluation", level: 80, tools: ["Scikit-learn", "Logistic Regression", "SVM", "Decision Trees", "Precision / Recall / F1", "ROC-AUC"] },
    { cat: "ML & AI", name: "NLP", level: 78, tools: ["Hugging Face", "SpaCy", "NLTK", "Whisper", "LayoutLMv3"] },
    { cat: "Agentic Workflows", name: "LLM Orchestration", level: 85, tools: ["LangChain", "LangGraph", "LangSmith", "Tool Calling", "Prompt Engineering", "Gemini API"] },
    { cat: "Agentic Workflows", name: "RAG & Retrieval", level: 85, tools: ["FAISS", "Pinecone", "ChromaDB", "Embeddings", "Semantic Chunking", "Reranking"] },
    { cat: "Computer Vision", name: "Detection & Perception", level: 80, tools: ["OpenCV", "YOLOv5", "ResNet", "BLIP-2"] },
    { cat: "Computer Vision", name: "Document Vision / OCR", level: 74, tools: ["PaddleOCR", "LayoutLMv3"] },
    { cat: "Backend & Infra", name: "Python & Services", level: 85, tools: ["Python", "FastAPI", "Flask", "Streamlit", "REST APIs", "SQL (MySQL)", "C++"] },
    { cat: "Backend & Infra", name: "Cloud & Tooling", level: 72, tools: ["AWS EC2", "Lambda", "SageMaker", "Docker", "Git", "GitHub", "FFmpeg"] }
  ]
};

/* ============================================================
   Helpers
   ============================================================ */
const D = PORTFOLIO_DATA;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = v => String(v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const isPh = v => /^\[ADD_/.test(v);
const val = v => isPh(v) ? `<span class="ph">${esc(v)}</span>` : esc(v);
const link = (url, label, cls = "btn") => isPh(url) ? `<span class="ph" title="Fill in PORTFOLIO_DATA in app.js">${esc(label)} ${esc(url)}</span>` : `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`;
const store = {
  get(k, f) { try { const v = localStorage.getItem(k); return v === null ? f : JSON.parse(v); } catch { return f; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage unavailable */ } }
};
const toastEl = $("#toast"); let toastT;
function toast(msg) { clearTimeout(toastT); toastEl.textContent = msg; toastEl.classList.add("show"); toastT = setTimeout(() => toastEl.classList.remove("show"), 2300); }
async function copyText(text, okMsg = "Copied to clipboard") {
  try { await navigator.clipboard.writeText(text); }
  catch { const t = document.createElement("textarea"); t.value = text; t.style.position = "fixed"; t.style.opacity = "0"; document.body.append(t); t.select(); try { document.execCommand("copy"); } catch { /* ignore */ } t.remove(); }
  toast(okMsg);
}
const sleep = ms => new Promise(r => setTimeout(r, ms));

/* ============================================================
   Review state (localStorage-backed)
   ============================================================ */
const CHECKS = [
  { id: "summary", label: "Read the summary", hint: "Auto: open About_Me.txt" },
  { id: "projects", label: "Viewed every project", hint: "Auto: open all three case studies" },
  { id: "sim", label: "Ran a live pipeline simulation", hint: "Auto: press Run in a case study" },
  { id: "skills", label: "Checked the skills", hint: "Auto: open Skills_Monitor" },
  { id: "resume", label: "Opened Resume.pdf", hint: "Auto: open Resume.pdf" },
  { id: "contact", label: "Has a way to reach the candidate", hint: "Auto: copy the email or compose a draft" }
];
const review = { done: store.get("rv_done", {}), viewed: store.get("rv_viewed", []), notes: store.get("rv_notes", "") };
function mark(id) {
  if (!review.done[id]) { review.done[id] = true; store.set("rv_done", review.done); toast("Review checklist updated"); }
  refreshReview();
}
function viewProject(pid) {
  if (!review.viewed.includes(pid)) { review.viewed.push(pid); store.set("rv_viewed", review.viewed); }
  if (review.viewed.length >= D.projects.length) mark("projects"); else refreshReview();
}
function pct() { return Math.round(CHECKS.filter(c => review.done[c.id]).length / CHECKS.length * 100); }
function refreshReview() {
  const w = $('.win[data-id="review"]'); if (!w) return;
  const p = pct(), C = 2 * Math.PI * 54;
  $(".ring-fg", w).style.strokeDashoffset = C * (1 - p / 100);
  $(".ring b", w).textContent = p + "%";
  $$("input[type=checkbox]", w).forEach(cb => cb.checked = !!review.done[cb.dataset.c]);
}
function reviewSummary() {
  const lines = [`Candidate review: ${D.name} (${D.role})`, `Progress: ${pct()}%`, ""];
  CHECKS.forEach(c => lines.push(`[${review.done[c.id] ? "x" : " "}] ${c.label}`));
  lines.push("", "Projects viewed: " + (review.viewed.map(id => D.projects.find(p => p.id === id)?.name).filter(Boolean).join(", ") || "none"));
  lines.push("", "Notes:", review.notes || "(none)");
  return lines.join("\n");
}

/* ============================================================
   Window manager
   ============================================================ */
const layer = $("#windows"), taskbar = $("#taskbar");
const wins = new Map(); let zTop = 20, spawn = 0;

function openWindow(id, { title, icon, status = "Ready", html, init, w = 700, h = 480 }) {
  const ex = wins.get(id);
  if (ex) { restoreWin(id); focusWin(id); return ex.el; }
  const el = document.createElement("article");
  el.className = "win"; el.dataset.id = id; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", title);
  el.innerHTML = `<div class="titlebar"><div class="wtitle"><span aria-hidden="true">${icon}</span><span>${esc(title)}</span></div>
    <div class="wctl"><button type="button" data-act="min" title="Minimize" aria-label="Minimize">−</button><button type="button" data-act="max" title="Maximize" aria-label="Maximize">□</button><button type="button" data-act="close" title="Close" aria-label="Close">×</button></div></div>
    <div class="wbody">${html}</div><div class="wstatus">${esc(status)}</div><div class="rz" aria-hidden="true"></div>`;
  layer.append(el);
  const vw = layer.clientWidth, vh = layer.clientHeight;
  const width = Math.min(w, vw - 24), height = Math.min(h, vh - 80);
  el.style.width = width + "px"; el.style.height = height + "px";
  el.style.left = Math.max(8, Math.min(110 + spawn, vw - width - 8)) + "px";
  el.style.top = Math.max(8, Math.min(24 + spawn, vh - height - 70)) + "px";
  spawn = (spawn + 28) % 140;
  const tab = document.createElement("button");
  tab.type = "button"; tab.className = "task"; tab.dataset.id = id;
  tab.innerHTML = `<span aria-hidden="true">${icon}</span><span>${esc(title)}</span>`;
  tab.addEventListener("click", () => {
    const s = wins.get(id);
    if (s.min || !el.classList.contains("active")) { restoreWin(id); focusWin(id); } else minWin(id);
  });
  taskbar.append(tab);
  wins.set(id, { el, tab, min: false, max: false, prev: null });
  el.addEventListener("pointerdown", () => focusWin(id));
  $('[data-act="min"]', el).onclick = e => { e.stopPropagation(); minWin(id); };
  $('[data-act="max"]', el).onclick = e => { e.stopPropagation(); maxWin(id); };
  $('[data-act="close"]', el).onclick = e => { e.stopPropagation(); closeWin(id); };
  const bar = $(".titlebar", el);
  bar.addEventListener("dblclick", e => { if (!e.target.closest(".wctl")) maxWin(id); });
  dragify(id, el, bar); resizify(id, el, $(".rz", el));
  focusWin(id);
  if (init) init(el);
  return el;
}
function dragify(id, el, handle) {
  handle.addEventListener("pointerdown", e => {
    if (e.target.closest(".wctl") || wins.get(id).max || e.button > 0) return;
    const sx = e.clientX, sy = e.clientY, ox = el.offsetLeft, oy = el.offsetTop;
    handle.setPointerCapture(e.pointerId);
    const mv = ev => {
      el.style.left = Math.min(Math.max(-el.offsetWidth + 120, ox + ev.clientX - sx), layer.clientWidth - 80) + "px";
      el.style.top = Math.min(Math.max(0, oy + ev.clientY - sy), layer.clientHeight - 40) + "px";
    };
    const up = () => { handle.removeEventListener("pointermove", mv); handle.removeEventListener("pointerup", up); };
    handle.addEventListener("pointermove", mv); handle.addEventListener("pointerup", up);
  });
}
function resizify(id, el, grip) {
  grip.addEventListener("pointerdown", e => {
    e.stopPropagation(); focusWin(id);
    const sx = e.clientX, sy = e.clientY, sw = el.offsetWidth, sh = el.offsetHeight;
    grip.setPointerCapture(e.pointerId);
    const mv = ev => {
      el.style.width = Math.max(300, sw + ev.clientX - sx) + "px";
      el.style.height = Math.max(200, sh + ev.clientY - sy) + "px";
    };
    const up = () => { grip.removeEventListener("pointermove", mv); grip.removeEventListener("pointerup", up); };
    grip.addEventListener("pointermove", mv); grip.addEventListener("pointerup", up);
  });
}
function focusWin(id) {
  const s = wins.get(id); if (!s) return;
  wins.forEach(o => { o.el.classList.remove("active"); o.tab.classList.remove("active"); });
  s.el.style.zIndex = ++zTop; s.el.classList.add("active"); s.tab.classList.add("active");
}
function minWin(id) {
  const s = wins.get(id); if (!s) return;
  s.min = true; s.el.classList.add("min"); s.el.classList.remove("active"); s.tab.classList.add("min"); s.tab.classList.remove("active");
  const next = [...wins.entries()].filter(([, o]) => !o.min).sort((a, b) => b[1].el.style.zIndex - a[1].el.style.zIndex)[0];
  if (next) focusWin(next[0]);
}
function restoreWin(id) { const s = wins.get(id); if (!s) return; s.min = false; s.el.classList.remove("min"); s.tab.classList.remove("min"); }
function maxWin(id) {
  const s = wins.get(id); if (!s) return;
  if (!s.max) { s.prev = { l: s.el.style.left, t: s.el.style.top, w: s.el.style.width, h: s.el.style.height }; s.max = true; s.el.classList.add("max"); }
  else { s.max = false; s.el.classList.remove("max"); Object.assign(s.el.style, { left: s.prev.l, top: s.prev.t, width: s.prev.w, height: s.prev.h }); }
  focusWin(id);
}
function closeWin(id) {
  const s = wins.get(id); if (!s) return;
  s.el.remove(); s.tab.remove(); wins.delete(id);
  const next = [...wins.entries()].filter(([, o]) => !o.min).sort((a, b) => b[1].el.style.zIndex - a[1].el.style.zIndex)[0];
  if (next) focusWin(next[0]);
}
window.addEventListener("resize", () => wins.forEach(({ el, max }) => {
  if (max) return;
  el.style.left = Math.max(0, Math.min(el.offsetLeft, layer.clientWidth - 100)) + "px";
  el.style.top = Math.max(0, Math.min(el.offsetTop, layer.clientHeight - 40)) + "px";
}));

/* ============================================================
   Apps
   ============================================================ */
const contactRows = () => `<div class="row"><span class="muted">Email:</span> ${val(D.email)}</div>`;

function appWelcome() {
  openWindow("welcome", { title: "Welcome", icon: "👋", status: "Start here", w: 720, h: 500,
    html: `<div class="hero"><span class="badge">● ${esc(D.availability)}</span>
      <h1 style="margin-top:10px">${val(D.name)}</h1><p class="muted">${esc(D.role)}</p><p>${esc(D.summary)}</p>
      <div class="row"><button type="button" class="primary" data-a="tour">🧭 Start 90-second tour</button><button type="button" data-a="resume">📄 Open résumé</button><button type="button" data-a="contact">✉️ Contact</button></div></div>
      <div class="pad"><h3>Quick launch</h3></div>
      <div class="grid" style="padding-top:0">
        <button type="button" class="tile" data-a="projects"><b>📁 Projects</b><small>3 case studies with live simulations</small></button>
        <button type="button" class="tile" data-a="skills"><b>📊 Skills_Monitor</b><small>Filter by discipline</small></button>
        <button type="button" class="tile" data-a="review"><b>✅ Review_Me</b><small>Checklist and private notes</small></button>
        <button type="button" class="tile" data-a="terminal"><b>⌨️ Terminal</b><small>Type <code>help</code></small></button>
      </div>`,
    init(el) { el.addEventListener("click", e => { const b = e.target.closest("[data-a]"); if (!b) return; b.dataset.a === "tour" ? startTour() : launch(b.dataset.a); }); } });
}

function appAbout() {
  const text = `${D.name}, ${D.role}\n\n${D.summary}`;
  openWindow("about", { title: "About_Me.txt - Mousepad", icon: "📝", status: "Plain text · UTF-8", w: 680, h: 500,
    html: `<div class="bar"><button type="button" data-a="copy" class="primary">📋 Copy summary</button></div>
      <div class="mouse"><b>SUMMARY</b>\n${esc(D.summary)}\n\n<b>ENGINEERING PHILOSOPHY</b>\n${D.philosophy.map(p => "• " + esc(p)).join("\n")}\n\n<b>CORE FOCUS AREAS</b>\n${D.focus.map(p => "• " + esc(p)).join("\n")}\n\n<b>EXPERIENCE</b>\n${D.experience.map(x => `• ${esc(x.role)}, ${esc(x.company)} (${esc(x.period)})`).join("\n")}\n\n<b>PUBLICATION</b>\n${esc(D.publication)}</div>`,
    init(el) { $('[data-a="copy"]', el).onclick = () => copyText(text, "Summary copied"); } });
  mark("summary");
}

function appProjects() {
  openWindow("projects", { title: "Projects - Thunar", icon: "📁", status: `${D.projects.length} project folders · click a folder to open its case study`, w: 780, h: 500,
    html: `<div class="fm"><aside><button type="button" class="on" data-f="All">🗂 All</button><button type="button" data-f="RAG">RAG</button><button type="button" data-f="Agentic">Agentic</button><button type="button" data-f="Vision">Vision</button></aside><div class="folders"></div></div>`,
    init(el) {
      const box = $(".folders", el);
      const draw = f => {
        box.innerHTML = D.projects.filter(p => f === "All" || p.tags.includes(f)).map(p =>
          `<button type="button" class="folder" data-p="${p.id}"><span class="big" aria-hidden="true">${p.icon}</span><b>${esc(p.name)}</b><div class="muted">${esc(p.subtitle)}</div><div>${p.tags.map(t => `<span class="tag">${esc(t)}</span>`).join(" ")}</div>${review.viewed.includes(p.id) ? '<div class="viewed">✓ viewed</div>' : ""}</button>`).join("");
      };
      draw("All");
      $("aside", el).addEventListener("click", e => { const b = e.target.closest("[data-f]"); if (!b) return; $$("aside button", el).forEach(x => x.classList.toggle("on", x === b)); draw(b.dataset.f); });
      box.addEventListener("click", e => { const b = e.target.closest("[data-p]"); if (b) { openCaseStudy(b.dataset.p); setTimeout(() => draw($("aside .on", el).dataset.f), 50); } });
    } });
}

function openCaseStudy(pid) {
  const p = D.projects.find(x => x.id === pid); if (!p) return false;
  openWindow("cs-" + pid, { title: `${p.name} - Case Study`, icon: p.icon, status: p.subtitle, w: 700, h: 520,
    html: `<div class="pad cs"><h2>${p.icon} ${esc(p.name)} <span class="muted" style="font-weight:400">· ${esc(p.subtitle)}</span></h2>
      <h3>Problem</h3><p>${esc(p.problem)}</p><h3>Architecture / Approach</h3><p>${esc(p.approach)}</p><h3>Impact</h3><p>${esc(p.impact)}</p>
      <h3>Tech stack</h3><div class="row">${p.stack.map(t => `<span class="tag">${esc(t)}</span>`).join("")}</div>
      <h3>Links</h3><div class="row">${link(p.repo, "Repository")} ${link(p.demo, "Live demo")}</div>
      <h3>Live pipeline simulation</h3><div class="sim"><div class="sim-bar"><i></i></div><pre class="sim-log">Press Run to step through the pipeline.</pre></div>
      <div class="row" style="margin-top:8px"><button type="button" class="primary" data-a="run">▶ Run pipeline</button></div></div>`,
    init(el) {
      const log = $(".sim-log", el), bar = $(".sim-bar i", el), run = $('[data-a="run"]', el); let busy = false;
      run.onclick = async () => {
        if (busy) return; busy = true; run.disabled = true; log.textContent = "";
        for (let i = 0; i < p.pipeline.length; i++) {
          if (!el.isConnected) return;
          log.textContent += `[${String(i + 1).padStart(2, "0")}/${String(p.pipeline.length).padStart(2, "0")}] ${p.pipeline[i]} ... ok\n`;
          log.scrollTop = log.scrollHeight; bar.style.width = ((i + 1) / p.pipeline.length * 100) + "%"; await sleep(650);
        }
        log.textContent += "\nDone. (Illustrative simulation of the pipeline stages, not live model output.)"; busy = false; run.disabled = false; run.textContent = "↻ Run again"; mark("sim");
      };
    } });
  viewProject(pid); return true;
}

function appSkills() {
  const cats = ["All", "ML & AI", "Agentic Workflows", "Computer Vision", "Backend & Infra"];
  openWindow("skills", { title: "Skills_Monitor", icon: "📊", status: "Proficiency bars are self-assessed estimates", w: 700, h: 520,
    html: `<div class="bar">${cats.map((c, i) => `<button type="button" data-c="${esc(c)}" class="${i ? "" : "on"}">${esc(c)}</button>`).join("")}</div><div class="pad sk"></div>`,
    init(el) {
      const box = $(".sk", el);
      const draw = c => {
        box.innerHTML = D.skills.filter(s => c === "All" || s.cat === c).map(s =>
          `<div class="skill"><div class="skill-top"><b>${esc(s.name)}</b><span class="muted">${esc(s.cat)} · ${s.level}%</span></div><div class="meter"><i data-w="${s.level}"></i></div><div class="tags">${s.tools.map(t => `<span class="tag">${esc(t)}</span>`).join("")}</div></div>`).join("");
        requestAnimationFrame(() => requestAnimationFrame(() => $$(".meter i", box).forEach(i => i.style.width = i.dataset.w + "%")));
      };
      draw("All");
      $(".bar", el).addEventListener("click", e => { const b = e.target.closest("[data-c]"); if (!b) return; $$(".bar button", el).forEach(x => x.classList.toggle("on", x === b)); draw(b.dataset.c); });
    } });
  mark("skills");
}

function resumeFallback() {
  return `<div class="paper"><h1 style="margin:0;font-size:24px">${val(D.name)}</h1><p>${esc(D.role)} · ${val(D.email)} · ${val(D.phone)}</p>
    <h2>Professional summary</h2><p>${esc(D.summary)}</p>
    <h2>Experience</h2>${D.experience.map(x => `<h3>${esc(x.company)}: ${esc(x.role)} <span style="font-weight:400;color:#687780">(${esc(x.period)})</span></h3><ul>${x.bullets.map(b => `<li>${esc(b)}</li>`).join("")}</ul>`).join("")}
    <h2>Projects</h2>${D.projects.map(x => `<h3>${esc(x.name)}: ${esc(x.subtitle)}</h3><p>${esc(x.approach)}</p>`).join("")}
    <h2>Technical skills</h2><ul>${D.skills.map(s => `<li><b>${esc(s.name)}:</b> ${s.tools.map(esc).join(", ")}</li>`).join("")}</ul>
    <h2>Education</h2>${D.education.map(e => `<p><b>${esc(e.degree)}</b>, ${esc(e.school)} ${esc(e.period)} ${esc(e.note)}</p>`).join("")}
    <h2>Certifications &amp; publication</h2><ul>${D.certifications.map(c => `<li>${esc(c)}</li>`).join("")}<li>${esc(D.publication)}</li></ul></div>`;
}
function appResume() {
  openWindow("resume", { title: "Resume.pdf - Document Viewer", icon: "📄", status: "Checking for resume.pdf ...", w: 780, h: 580,
    html: `<div class="bar"><a class="btn primary" href="${esc(D.resumePath)}" download>⬇ Download PDF</a><a class="btn" href="${esc(D.resumePath)}" target="_blank" rel="noopener">↗ Open in new tab</a></div><div class="rbox" style="height:calc(100% - 45px);overflow:auto"></div>`,
    init(el) {
      const box = $(".rbox", el), st = $(".wstatus", el);
      fetch(D.resumePath, { method: "HEAD" }).then(r => {
        if (!r.ok) throw new Error("missing");
        box.innerHTML = `<object class="pdf" data="${esc(D.resumePath)}" type="application/pdf" aria-label="Resume PDF">${resumeFallback()}</object>`; st.textContent = "resume.pdf loaded";
      }).catch(() => { box.innerHTML = resumeFallback(); st.textContent = "resume.pdf not found next to index.html: showing built-in HTML version"; });
    } });
  mark("resume");
}

function appReview() {
  const C = 2 * Math.PI * 54;
  openWindow("review", { title: "Review_Me - Reviewer Workspace", icon: "✅", status: "Saved privately in this browser (localStorage)", w: 760, h: 540,
    html: `<div class="rv"><div><div class="ring"><svg width="130" height="130" viewBox="0 0 130 130"><circle cx="65" cy="65" r="54" fill="none" stroke="var(--line)" stroke-width="10"/><circle class="ring-fg" cx="65" cy="65" r="54" fill="none" stroke="var(--accent-2)" stroke-width="10" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C}" style="transition:stroke-dashoffset .6s"/></svg><b>0%</b></div>
      <p class="muted" style="text-align:center">Review progress</p><button type="button" class="primary" data-a="export" style="width:100%;justify-content:center">📋 Export review summary</button><button type="button" data-a="reset" style="width:100%;justify-content:center;margin-top:6px">Reset review</button></div>
      <div><h3>Hiring checklist</h3>${CHECKS.map(c => `<label class="check"><input type="checkbox" data-c="${c.id}"><span>${esc(c.label)}<small>${esc(c.hint)}</small></span></label>`).join("")}
      <h3 style="margin-top:14px">Private notes</h3><textarea aria-label="Recruiter notes" placeholder="Notes stay in your browser only."></textarea></div></div>`,
    init(el) {
      const ta = $("textarea", el); ta.value = review.notes;
      ta.addEventListener("input", () => { review.notes = ta.value; store.set("rv_notes", ta.value); });
      el.addEventListener("change", e => { const c = e.target.dataset?.c; if (!c) return; review.done[c] = e.target.checked; store.set("rv_done", review.done); refreshReview(); });
      $('[data-a="export"]', el).onclick = () => showModal("Review summary", reviewSummary());
      $('[data-a="reset"]', el).onclick = () => { review.done = {}; review.viewed = []; review.notes = ""; ta.value = ""; store.set("rv_done", {}); store.set("rv_viewed", []); store.set("rv_notes", ""); refreshReview(); toast("Review reset"); };
      refreshReview();
    } });
}

function appContact() {
  openWindow("contact", { title: "Contact.sh", icon: "⚙️", status: "Compose a draft or copy the email", w: 740, h: 500,
    html: `<div class="ct"><aside><h2>Start a conversation</h2><p>Compose a pre-filled email draft, or use a link below.</p>
      <button type="button" class="btn" data-a="copy">📋 Copy email</button>
      <div style="margin-bottom:8px">${link(D.github, "GitHub", "btn")}</div><div style="margin-bottom:8px">${link(D.linkedin, "LinkedIn", "btn")}</div><div style="margin-bottom:8px">${link(D.portfolio, "Live portfolio", "btn")}</div>
      <p style="font-size:12px;opacity:.8">Email: ${val(D.email)}<br>Phone: ${val(D.phone)}</p></aside>
      <form><div><label for="c-n">Your name</label><input id="c-n" name="n" type="text" required maxlength="80"></div>
      <div><label for="c-e">Your email</label><input id="c-e" name="e" type="email" required maxlength="120"></div>
      <div><label for="c-m">Message</label><textarea id="c-m" name="m" required maxlength="2000"></textarea></div>
      <button type="submit" class="primary" style="width:max-content">Compose email</button></form></div>`,
    init(el) {
      $('[data-a="copy"]', el).onclick = () => { if (isPh(D.email)) toast("Add your email in PORTFOLIO_DATA first"); copyText(D.email, "Email copied"); mark("contact"); };
      $("form", el).addEventListener("submit", e => {
        e.preventDefault(); const f = new FormData(e.target), n = f.get("n"), em = f.get("e"), m = f.get("m");
        location.href = `mailto:${D.email}?subject=${encodeURIComponent("Opportunity for " + D.role + " (from " + n + ")")}&body=${encodeURIComponent(`Name: ${n}\nEmail: ${em}\n\n${m}`)}`;
        toast("Your email app should open now"); mark("contact");
      });
    } });
}

/* ---------- Terminal ---------- */
function appTerminal() {
  openWindow("terminal", { title: "Terminal - visitor@portfolio", icon: "⌨️", status: "Type help for commands · ↑/↓ for history", w: 720, h: 440,
    html: `<div class="term-w"><div class="t-out" role="log" aria-live="polite"></div><form class="t-row" autocomplete="off"><span>visitor@portfolio:~$</span><input type="text" aria-label="Terminal command" spellcheck="false" autocomplete="off"></form></div>`,
    init(el) {
      const out = $(".t-out", el), input = $("input", el), hist = []; let hi = 0;
      const pr = (t = "", c = "") => { const d = document.createElement("div"); if (c) d.className = c; d.textContent = t; out.append(d); out.scrollTop = out.scrollHeight; };
      const findProject = q => { q = q.toLowerCase().replace(/\s+/g, "-"); return D.projects.find(p => p.id === q || p.id.includes(q) || p.name.toLowerCase().replace(/\s+/g, "-").includes(q)); };
      const cmds = {
        help() { pr("Commands:", "in"); ["help", "ls", "about", "projects", "open <project>", "skills", "resume", "review", "contact", "tour", "clear"].forEach(c => pr("  " + c)); },
        ls() { pr("about.txt  projects/  skills/  resume.pdf  review/  contact.sh", "ok"); },
        about() { pr(D.summary); },
        projects() { D.projects.forEach((p, i) => pr(`${i + 1}. ${p.id.padEnd(14)} ${p.name}: ${p.subtitle}`)); pr('Use "open <project>" for a case study.', "in"); },
        skills() { ["ML & AI", "Agentic Workflows", "Computer Vision", "Backend & Infra"].forEach(c => pr(`${c}: ${[...new Set(D.skills.filter(s => s.cat === c).flatMap(s => s.tools))].join(", ")}`)); appSkills(); },
        resume() { pr("Opening Resume.pdf ...", "ok"); appResume(); },
        review() { pr("Opening Review_Me ...", "ok"); appReview(); },
        contact() { pr(`Email: ${D.email}\nGitHub: ${D.github}\nLinkedIn: ${D.linkedin}\nPortfolio: ${D.portfolio}`); appContact(); },
        tour() { pr("Starting the guided tour ...", "ok"); startTour(); },
        clear() { out.replaceChildren(); },
        open(arg) {
          if (!arg) return pr("Usage: open <project>  (e.g. open adaptive-rag)", "er");
          const p = findProject(arg); if (p) { openCaseStudy(p.id); return pr(`Opening ${p.name} ...`, "ok"); }
          pr(`open: no project matches "${arg}". Try: ${D.projects.map(x => x.id).join(", ")}`, "er");
        }
      };
      $("form", el).addEventListener("submit", e => {
        e.preventDefault(); const v = input.value.trim(); input.value = ""; if (!v) return;
        hist.push(v); hi = hist.length; pr("visitor@portfolio:~$ " + v, "c");
        const [cmd, ...rest] = v.split(/\s+/);
        if (cmds[cmd.toLowerCase()]) cmds[cmd.toLowerCase()](rest.join(" ")); else pr(`${cmd}: command not found. Type "help".`, "er");
      });
      input.addEventListener("keydown", e => {
        if (e.key === "ArrowUp") { e.preventDefault(); if (hi > 0) input.value = hist[--hi]; }
        if (e.key === "ArrowDown") { e.preventDefault(); if (hi < hist.length - 1) input.value = hist[++hi]; else { hi = hist.length; input.value = ""; } }
      });
      el.addEventListener("pointerdown", e => { if (!e.target.closest(".titlebar")) setTimeout(() => input.focus(), 0); });
      pr(`${D.name} · ${D.role}`, "in"); pr('Welcome. Type "help" to see commands, or "tour" for a guided walkthrough.'); pr();
      setTimeout(() => input.focus(), 50);
    } });
}

/* ============================================================
   Launcher, modal, theme, clock, menu
   ============================================================ */
const APPS = { welcome: appWelcome, about: appAbout, projects: appProjects, skills: appSkills, resume: appResume, review: appReview, contact: appContact, terminal: appTerminal };
function launch(id) { if (APPS[id]) APPS[id](); closeMenu(); }

const modal = $("#modal");
function showModal(title, body) { $("#modal-title").textContent = title; $("#modal-body").textContent = body; modal.hidden = false; $("#modal-copy").focus(); }
$("#modal-close").onclick = () => modal.hidden = true;
$("#modal-copy").onclick = () => copyText($("#modal-body").textContent, "Review summary copied");
modal.addEventListener("pointerdown", e => { if (e.target === modal) modal.hidden = true; });

const menu = $("#app-menu"), menuBtn = $("#menu-btn");
function closeMenu() { menu.hidden = true; menuBtn.setAttribute("aria-expanded", "false"); }
menuBtn.onclick = () => { const open = menu.hidden; menu.hidden = !open; menuBtn.setAttribute("aria-expanded", String(open)); };
$("#menu-tour").onclick = () => { closeMenu(); startTour(); };
document.addEventListener("click", e => { const b = e.target.closest("[data-open]"); if (b) launch(b.dataset.open); });
document.addEventListener("pointerdown", e => { if (!e.target.closest("#app-menu,#menu-btn")) closeMenu(); });
document.addEventListener("keydown", e => {
  if (e.key === "Escape") { closeMenu(); modal.hidden = true; }
  if (e.altKey && e.key.toLowerCase() === "t") { e.preventDefault(); launch("terminal"); }
});

const THEMES = { kali: "Kali Dark", classic: "XFCE Classic Blue" };
function setTheme(t) { document.documentElement.dataset.theme = t; $("#theme-label").textContent = THEMES[t]; store.set("theme", t); }
$("#theme-btn").onclick = () => { const next = document.documentElement.dataset.theme === "kali" ? "classic" : "kali"; setTheme(next); toast("Theme: " + THEMES[next]); };
setTheme(store.get("theme", "kali") in THEMES ? store.get("theme", "kali") : "kali");

const clock = $("#clock");
const tick = () => { clock.textContent = new Date().toLocaleString([], { weekday: "short", hour: "2-digit", minute: "2-digit" }); };
tick(); setInterval(tick, 15000);

/* ============================================================
   90-second guided tour (9 steps x 10 s)
   ============================================================ */
const TOUR = [
  { app: () => appWelcome(), id: "welcome", text: "Welcome. This desktop is the portfolio: every window is a real, working app." },
  { app: () => appAbout(), id: "about", text: "About_Me.txt holds the summary, engineering philosophy and focus areas. Use Copy summary to take it with you." },
  { app: () => appProjects(), id: "projects", text: "Projects works like a file manager. Filter by RAG, Agentic or Vision, then click a folder." },
  { app: () => openCaseStudy("adaptive-rag"), id: "cs-adaptive-rag", text: "Each case study covers problem, approach, impact and stack, plus a pipeline simulation you can run." },
  { app: () => appSkills(), id: "skills", text: "Skills_Monitor filters tools by discipline, with proficiency bars." },
  { app: () => appResume(), id: "resume", text: "Resume.pdf embeds the real résumé, with download and open-in-new-tab buttons." },
  { app: () => appReview(), id: "review", text: "Review_Me tracks what you have seen, keeps private notes, and exports a summary to paste into your ATS." },
  { app: () => appContact(), id: "contact", text: "Contact.sh composes a pre-filled email draft or copies the address in one click." },
  { app: () => appTerminal(), id: "terminal", text: "Prefer the keyboard? Try help, projects or open adaptive-rag in the terminal. That is the tour. Thanks for visiting." }
];
const STEP_MS = 10000; let tourI = -1, tourT = null, tourStart = 0, tourRaf = 0;
const tourEl = $("#tour");
function showTour(i) {
  clearTimeout(tourT); cancelAnimationFrame(tourRaf);
  if (i < 0) i = 0;
  if (i >= TOUR.length) return stopTour(true);
  tourI = i; const s = TOUR[i];
  wins.forEach((o, k) => { if (k !== s.id && !o.min) minWin(k); });
  s.app(); restoreWin(s.id); focusWin(s.id);
  tourEl.hidden = false; $("#tour-title").textContent = "Guided tour"; $("#tour-step").textContent = `${i + 1} / ${TOUR.length}`; $("#tour-text").textContent = s.text;
  $("#tour-next").textContent = i === TOUR.length - 1 ? "Finish" : "Next";
  tourStart = performance.now();
  const bar = $("#tour-progress");
  const frame = now => { bar.style.width = Math.min(100, (now - tourStart) / STEP_MS * 100) + "%"; if (now - tourStart < STEP_MS) tourRaf = requestAnimationFrame(frame); };
  tourRaf = requestAnimationFrame(frame);
  tourT = setTimeout(() => showTour(i + 1), STEP_MS);
}
function startTour() { closeMenu(); showTour(0); }
function stopTour(done) { clearTimeout(tourT); cancelAnimationFrame(tourRaf); tourEl.hidden = true; tourI = -1; if (done) toast("Tour complete. Open Review_Me to log your notes."); }
$("#tour-next").onclick = () => showTour(tourI + 1);
$("#tour-prev").onclick = () => showTour(tourI - 1);
$("#tour-stop").onclick = () => stopTour(false);

/* ============================================================
   Boot
   ============================================================ */
appWelcome();
