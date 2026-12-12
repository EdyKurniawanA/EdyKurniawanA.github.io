/**
 * QUICK CONFIGURATION — Update these fields whenever you're ready.
 * Leave any optional link as "" to keep that button hidden (zero broken links).
 */
const PORTFOLIO_CONFIG = {
  email: "edykurniawanelektronika@gmail.com",
  upworkUrl: "https://www.upwork.com/freelancers/~011f4b1a434345fafd",
  fiverrUrl: "", // Optional: add your Fiverr profile URL when gigs are published
  driveDemoFolderUrl: "https://drive.google.com/drive/folders/1QxLaQNnus46diHHplJTRjGXw7M42Tf07",
  sanitizedEtlRepoUrl: "", // Add public repo URL AFTER removing real client CSVs & passwords
  craneScreenshot: "" // Drop screenshot at "assets/crane-webapp.png" and set path here to replace preview SVG
};

const DEMOS = [
  {
    type: "video",
    src: "assets/drone-yolo-demo.mp4",
    poster: "assets/pothole-detection.png",
    metrics: "26–29 FPS • Pothole (0.78–0.86) + GPS",
    captionEn: "Unedited live DJI drone road-hazard tracking (pothole 0.78–0.86) with real-time FPS, CPU/RAM metrics & active GPS lock.",
    captionId: "Rekaman asli deteksi lubang jalan real-time dari drone DJI (pothole 0.78–0.86) beserta metrik FPS, CPU/RAM & GPS aktif."
  },
  {
    type: "image",
    src: "assets/pothole-detection.png",
    metrics: "29.4 FPS • Pothole (0.85)",
    captionEn: "Real-time pothole detection from drone street feed with live CPU/RAM metrics & GPS panel.",
    captionId: "Deteksi lubang jalan (pothole) real-time dari kamera drone lengkap dengan metrik CPU/RAM & panel GPS."
  },
  {
    type: "image",
    src: "assets/transverse-crack.png",
    metrics: "25.3 FPS • Transverse Crack (0.83, 0.61)",
    captionEn: "Multi-instance road crack detection with live class counter during active traffic.",
    captionId: "Deteksi retak melintang (multi-objek) beserta penghitung kelas otomatis di kondisi lalu lintas aktif."
  },
  {
    type: "image",
    src: "assets/aerial-inspection.png",
    metrics: "26.6 FPS • Transverse Crack (0.70)",
    captionEn: "Aerial angle road-surface inspection with live inference telemetry.",
    captionId: "Inspeksi permukaan jalan dari sudut udara dengan telemetri inferensi langsung."
  }
];

const COPY = {
  en: {
    nav_work: "Case Studies",
    nav_services: "Packages & Pricing",
    nav_stack: "Stack",
    nav_contact: "Contact",
    hero_status: "Available for Remote & Freelance Projects — Fast 2–7 Day Delivery",
    hero_eyebrow: "Computer Vision (YOLO) • Python Data Automation • Next.js Dashboards",
    hero_title: "I build production-ready YOLO vision apps, Python data pipelines, and real-time web dashboards.",
    hero_lead: "Electrical Engineering graduate helping startups, operations teams, and researchers turn camera feeds, spreadsheets, and IoT sensors into automated, working software—delivered in days, not months.",
    cta_work: "Inspect Case Studies",
    cta_hire: "View Packages & Pricing",
    stat_1_val: "25–30 FPS",
    stat_1_lbl: "Real-time YOLO/ONNX drone inference",
    stat_2_val: "4 Core Systems",
    stat_2_lbl: "CV apps, MySQL ETL, Next.js & IoT hardware",
    stat_3_val: "2–7 Days",
    stat_3_lbl: "Fixed milestones, clean code & video walkthrough",
    work_kicker: "Featured Case Study 01",
    work_title: "Drone Road-Damage Detection & Telemetry System",
    work_sub: "Watch the live inference clip or click any capture below to inspect real FPS telemetry, class counts, and GPS integration.",
    zoom_hint: "Click to zoom",
    video_hint: "Live loop • Controls enabled",
    drive_demo_link: "Full Unedited Flight Recordings (Google Drive)",
    proj_title: "Real-Time Road Hazard Detection (YOLO + ONNX + DJI Drone)",
    proj_desc: "End-to-end computer vision system detecting potholes and transverse cracks from live DJI RTMP streams across both a PySide6/Qt desktop monitor and a Next.js 15 TypeScript web interface.",
    feat_1: "Custom dataset curation & training pipeline (Roboflow + Ultralytics YOLO) with ONNX Runtime export for fast local inference.",
    feat_2: "PySide6/Qt desktop UI displaying live FPS, CPU/RAM/GPU metrics, per-class counters, and automated CSV detection logging.",
    feat_3: "Serial NMEA GPS telemetry sync (latitude, longitude, altitude, satellites, HDOP) with direct coordinate export & Google Maps links.",
    feat_4: "Tested on real Indonesian road footage at 25–30 FPS, paired with a Next.js 15 + React 19 monitoring frontend.",
    more_kicker: "Additional Engineering Case Studies",
    case2_title: "Sheets-to-MySQL ETL & Competitor Scraper",
    case2_desc: "Built for an education business to automate lead-to-enrollment syncing from Google Sheets into MySQL with phone-number deduplication, 60%+ fuzzy name matching, and automated competitor price scraping.",
    case2_note: "Production Client System",
    case2_cta: "Request Walkthrough →",
    case3_title: "Overhead Crane Real-Time IoT Dashboard",
    case3_desc: "Next.js 14 + TypeScript + Firebase Realtime DB dashboard visualizing live Load Cell weight, Temperature, Humidity, Vibration charts, and a 3D HC-SR04 X/Y/Z spatial grid with Light/Dark themes and Firebase Auth.",
    crane_pill: "REAL UI • CLICK TO ZOOM",
    crane_demo_cta: "Demo Videos ↗",
    case4_title: "Smart IoT Security Box & Wild Boar YOLOv5",
    case4_desc: "Full-stack Electrical Engineering proof: custom PCB & firmware combining Arduino Mega, ESP32-CAM live web/Telegram streaming, fingerprint auth, GPS & SMS fallback—plus custom-labeled YOLOv5 wild boar detection for local webcams.",
    pcb_pill: "REAL PCB • CLICK TO ZOOM",
    services_kicker: "Productized Engineering Packages",
    services_title: "Clear Scope, Fast Turnaround, Transparent Starting Rates",
    services_sub: "Remote-first delivery with fixed milestones, clean GitHub code, and a recorded walkthrough video—no unnecessary meetings.",
    srv_1_price: "From $150",
    srv_1_title: "Custom YOLO & Computer Vision",
    srv_1_desc: "End-to-end object detection models trained on your custom dataset and packaged into a ready-to-run desktop or webcam/CCTV inference app.",
    srv_1_d1: "Dataset cleaning, labeling & augmentation (Roboflow)",
    srv_1_d2: "Custom YOLOv8/v11 training + ONNX export & mAP report",
    srv_1_d3: "Python inference script or PySide6 desktop GUI + setup guide",
    srv_1_time: "Delivery: 3–5 days",
    srv_2_price: "From $120",
    srv_2_title: "Python Data Pipelines & Web Scraping",
    srv_2_desc: "Eliminate manual copy-pasting with automated Python scripts that sync spreadsheets, APIs, and competitor sites directly into your database.",
    srv_2_d1: "Google Sheets / CSV / REST API → MySQL or PostgreSQL sync",
    srv_2_d2: "Data cleaning, deduplication & fuzzy record matching",
    srv_2_d3: "Structured competitor/web scraper + scheduling instructions",
    srv_2_time: "Delivery: 2–4 days",
    srv_3_price: "From $200",
    srv_3_title: "Web Monitoring Dashboards (Next.js)",
    srv_3_desc: "Clean, responsive web dashboards to visualize live sensor telemetry, AI detection logs, or business KPIs in real time.",
    srv_3_d1: "Next.js + TypeScript + Tailwind responsive frontend",
    srv_3_d2: "Connected to Firebase, Supabase, MySQL, or REST/MQTT APIs",
    srv_3_d3: "Deployed live with clean repository & walkthrough video",
    srv_3_time: "Delivery: 4–7 days",
    srv_cta: "Start project →",
    proc_1_title: "Free 15-Min Scope Review",
    proc_1_desc: "Send your dataset, spreadsheet, or dashboard goal via email, Upwork, or WhatsApp—I reply with a clear fixed quote.",
    proc_2_title: "Fast 24–72h Working Preview",
    proc_2_desc: "You see an early working prototype or sample output quickly so we verify accuracy before final polish.",
    proc_3_title: "Clean Code + Video Handover",
    proc_3_desc: "Delivered with documented source code, step-by-step setup README, and a short screen-recorded walkthrough video.",
    stack_kicker: "Technical Toolkit",
    stack_title: "Production Tools & Technologies",
    contact_kicker: "Start a Project",
    contact_title: "Need a YOLO model, Python data pipeline, or monitoring dashboard built fast?",
    contact_desc: "Send your requirements via email, Upwork/Fiverr, LinkedIn, or WhatsApp—no long meetings required. Clear fixed milestones, clean code, and worldwide remote availability.",
    contact_payment: "International USD & Indonesian IDR payments supported • Typical response < 6 hours",
    contact_email: "Email Me (edykurniawanelektronika@gmail.com)",
    contact_upwork: "Hire via Upwork",
    contact_fiverr: "Order via Fiverr",
    contact_whatsapp: "WhatsApp Business (+62 851-1120-8074)",
    contact_linkedin: "LinkedIn Profile",
    contact_github: "GitHub Profile (@EdyKurniawanA)"
  },
  id: {
    nav_work: "Studi Kasus",
    nav_services: "Paket & Harga",
    nav_stack: "Teknologi",
    nav_contact: "Kontak",
    hero_status: "Tersedia untuk Proyek Freelance & Remote — Pengerjaan Cepat 2–7 Hari",
    hero_eyebrow: "Computer Vision (YOLO) • Otomasi Data Python • Dashboard Next.js",
    hero_title: "Saya membangun sistem Computer Vision (YOLO), otomasi data Python, dan dashboard web real-time.",
    hero_lead: "Lulusan Teknik Elektro yang membantu bisnis, startup, dan tim riset mengubah feed kamera, spreadsheet, dan sensor IoT menjadi software otomatis siap pakai—selesai dalam hitungan hari.",
    cta_work: "Lihat Studi Kasus",
    cta_hire: "Lihat Paket & Harga",
    stat_1_val: "25–30 FPS",
    stat_1_lbl: "Inferensi YOLO/ONNX drone real-time",
    stat_2_val: "4 Sistem Nyata",
    stat_2_lbl: "Aplikasi CV, ETL MySQL, Next.js & hardware IoT",
    stat_3_val: "2–7 Hari",
    stat_3_lbl: "Milestone jelas, kode rapi & video panduan",
    work_kicker: "Studi Kasus Unggulan 01",
    work_title: "Sistem Deteksi Kerusakan Jalan Berbasis Drone & Telemetri",
    work_sub: "Tonton video demo langsung atau klik tangkapan layar di bawah untuk melihat metrik FPS, penghitung kelas, dan panel GPS.",
    zoom_hint: "Klik untuk perbesar",
    video_hint: "Video langsung • Kontrol aktif",
    drive_demo_link: "Rekaman Lengkap Tanpa Edit (Google Drive)",
    proj_title: "Deteksi Kerusakan Jalan Real-Time (YOLO + ONNX + Drone DJI)",
    proj_desc: "Sistem computer vision end-to-end yang mendeteksi lubang jalan (pothole) dan retak melintang dari stream RTMP drone DJI, lengkap dengan aplikasi desktop PySide6/Qt dan antarmuka web Next.js 15 TypeScript.",
    feat_1: "Kurasi dataset & pipeline training (Roboflow + Ultralytics YOLO) dengan ekspor ONNX Runtime untuk inferensi lokal yang cepat.",
    feat_2: "Aplikasi desktop PySide6/Qt menampilkan FPS, metrik CPU/RAM/GPU, penghitung kelas otomatis, dan pencatatan log CSV.",
    feat_3: "Sinkronisasi GPS NMEA serial (latitude, longitude, altitude, satelit, HDOP) dengan ekspor koordinat & tautan Google Maps.",
    feat_4: "Diuji langsung pada kondisi jalanan Indonesia di 25–30 FPS, dilengkapi frontend monitoring Next.js 15 + React 19.",
    more_kicker: "Studi Kasus Engineering Lainnya",
    case2_title: "Otomasi ETL Sheets-ke-MySQL & Scraper Harga Kompetitor",
    case2_desc: "Dibangun untuk bisnis kursus guna mengotomatisasi sinkronisasi data leads & closing dari Google Sheets ke MySQL lengkap dengan deduplikasi nomor telepon, fuzzy matching nama 60%+, dan scraping harga kompetitor otomatis.",
    case2_note: "Sistem Produksi Klien",
    case2_cta: "Minta Demo / Penjelasan →",
    case3_title: "Dashboard IoT Overhead Crane Real-Time",
    case3_desc: "Dashboard Next.js 14 + TypeScript + Firebase Realtime DB yang menampilkan berat Load Cell, suhu, grafik kelembapan, getaran, dan grid posisi 3D HC-SR04 (X/Y/Z) lengkap dengan tema Terang/Gelap & Firebase Auth.",
    crane_pill: "UI ASLI • KLIK PERBESAR",
    crane_demo_cta: "Video Demo ↗",
    case4_title: "Kotak Keamanan IoT Cerdas & YOLOv5 Deteksi Babi Hutan",
    case4_desc: "Bukti nyata Teknik Elektro dari hardware hingga AI: skematik PCB & firmware Arduino Mega + ESP32-CAM streaming Web/Telegram + sidik jari + GPS + SMS cadangan, serta model YOLOv5 kustom untuk deteksi babi hutan via webcam.",
    pcb_pill: "SKEMATIK PCB ASLI • KLIK PERBESAR",
    services_kicker: "Paket Layanan Teknis",
    services_title: "Ruang Lingkup Jelas, Cepat, dengan Harga Awal Transparan",
    services_sub: "Pengerjaan remote yang praktis dengan milestone jelas, kode GitHub rapi, dan video panduan penggunaan—tanpa meeting bertele-tele.",
    srv_1_price: "Mulai Rp 1,5 jt",
    srv_1_title: "Custom Model YOLO & Computer Vision",
    srv_1_desc: "Model deteksi objek kustom yang dilatih pada dataset Anda dan dikemas menjadi skrip Python atau aplikasi desktop/CCTV siap pakai.",
    srv_1_d1: "Pembersihan, pelabelan & augmentasi dataset (Roboflow)",
    srv_1_d2: "Training YOLOv8/v11 + ekspor ONNX & laporan akurasi (mAP)",
    srv_1_d3: "Skrip inferensi Python atau aplikasi GUI PySide6 + panduan setup",
    srv_1_time: "Estimasi: 3–5 hari",
    srv_2_price: "Mulai Rp 1,2 jt",
    srv_2_title: "Otomasi Data Python & Web Scraping",
    srv_2_desc: "Hentikan input manual dengan skrip Python otomatis yang menyinkronkan spreadsheet, API, atau harga kompetitor langsung ke database Anda.",
    srv_2_d1: "Sinkronisasi Google Sheets / CSV / REST API → MySQL / PostgreSQL",
    srv_2_d2: "Pembersihan data, deduplikasi & pencocokan data (fuzzy matching)",
    srv_2_d3: "Web scraper terstruktur + panduan penjadwalan otomatis",
    srv_2_time: "Estimasi: 2–4 hari",
    srv_3_price: "Mulai Rp 2 jt",
    srv_3_title: "Dashboard Monitoring Web (Next.js)",
    srv_3_desc: "Dashboard web modern dan responsif untuk memantau data sensor IoT, log deteksi AI, atau metrik operasional bisnis secara real-time.",
    srv_3_d1: "Frontend responsif dengan Next.js + TypeScript + Tailwind CSS",
    srv_3_d2: "Terhubung ke Firebase, Supabase, MySQL, atau API REST/MQTT",
    srv_3_d3: "Deploy langsung dengan kode rapi & video walkthrough singkat",
    srv_3_time: "Estimasi: 4–7 hari",
    srv_cta: "Mulai proyek →",
    proc_1_title: "Review Kebutuhan Gratis (15 Menit)",
    proc_1_desc: "Kirim contoh dataset, spreadsheet, atau target dashboard via WhatsApp/email—saya balas dengan estimasi biaya & waktu yang jelas.",
    proc_2_title: "Preview Kerja Cepat (24–72 Jam)",
    proc_2_desc: "Anda melihat prototipe awal atau hasil sampel lebih cepat agar akurasi sesuai ekspektasi sebelum tahap final.",
    proc_3_title: "Kode Rapi + Video Panduan",
    proc_3_desc: "Diserahkan lengkap dengan source code terdokumentasi, README instalasi, dan rekaman video cara menjalankan sistem.",
    stack_kicker: "Keahlian Teknis",
    stack_title: "Alat & Teknologi Produksi",
    contact_kicker: "Mulai Proyek",
    contact_title: "Butuh model YOLO, otomasi data Python, atau dashboard monitoring selesai cepat?",
    contact_desc: "Kirim detail kebutuhan Anda via teks (WhatsApp, email, LinkedIn, atau Upwork)—tanpa perlu meeting panjang. Milestone transparan dan kode siap pakai.",
    contact_payment: "Menerima transfer Bank/E-Wallet (IDR) & pembayaran internasional (USD) • Respon < 6 jam",
    contact_email: "Kirim Email (edykurniawanelektronika@gmail.com)",
    contact_upwork: "Hire via Upwork",
    contact_fiverr: "Order via Fiverr",
    contact_whatsapp: "WhatsApp Business (+62 851-1120-8074)",
    contact_linkedin: "Profil LinkedIn",
    contact_github: "Profil GitHub (@EdyKurniawanA)"
  }
};

let currentLang = "en";
let currentDemoIndex = 0;

function applyPortfolioConfig() {
  const emailBtn = document.getElementById("btn-email");
  const upworkBtn = document.getElementById("btn-upwork");
  const fiverrBtn = document.getElementById("btn-fiverr");
  const waBtn = document.getElementById("btn-whatsapp");
  const case2Link = document.getElementById("case2-link");

  if (PORTFOLIO_CONFIG.email && emailBtn) {
    emailBtn.href = `mailto:${PORTFOLIO_CONFIG.email}?subject=Engineering%20Project%20Inquiry`;
    emailBtn.classList.remove("is-hidden");
    if (waBtn) {
      waBtn.classList.remove("btn-primary");
      waBtn.classList.add("btn-secondary");
    }
  }

  if (PORTFOLIO_CONFIG.upworkUrl && upworkBtn) {
    upworkBtn.href = PORTFOLIO_CONFIG.upworkUrl;
    upworkBtn.classList.remove("is-hidden");
  }

  if (PORTFOLIO_CONFIG.fiverrUrl && fiverrBtn) {
    fiverrBtn.href = PORTFOLIO_CONFIG.fiverrUrl;
    fiverrBtn.classList.remove("is-hidden");
  }

  if (PORTFOLIO_CONFIG.sanitizedEtlRepoUrl && case2Link) {
    case2Link.href = PORTFOLIO_CONFIG.sanitizedEtlRepoUrl;
    case2Link.target = "_blank";
    case2Link.rel = "noopener noreferrer";
    case2Link.textContent = "GitHub ↗";
    case2Link.removeAttribute("data-i18n");
  }

  if (PORTFOLIO_CONFIG.craneScreenshot) {
    const craneVisual = document.getElementById("crane-visual");
    if (craneVisual) {
      craneVisual.classList.add("zoomable");
      craneVisual.dataset.zoomSrc = PORTFOLIO_CONFIG.craneScreenshot;
      craneVisual.dataset.zoomCaption = "Operational Crane Monitoring Dashboard (crane-webapp) — Next.js 14 + TypeScript + Firebase";
      craneVisual.innerHTML = `
        <img src="${PORTFOLIO_CONFIG.craneScreenshot}" alt="Operational Crane Monitoring Dashboard screenshot" />
        <span class="visual-pill">LIVE UI • CLICK TO ZOOM</span>
      `;
    }
  }
}

function renderDemo(index) {
  currentDemoIndex = index;
  const demo = DEMOS[index];
  const stage = document.getElementById("viewer-stage");
  const mainVideo = document.getElementById("viewer-main-video");
  const mainImg = document.getElementById("viewer-main-img");
  const modeLabel = document.getElementById("viewer-mode-label");
  const metricsEl = document.getElementById("viewer-metrics");
  const captionEl = document.getElementById("viewer-caption-text");
  const hintEl = document.getElementById("viewer-hint");
  const dict = COPY[currentLang];

  if (demo.type === "video") {
    if (stage) {
      stage.classList.add("is-video");
      stage.removeAttribute("title");
    }
    if (mainImg) mainImg.classList.add("is-hidden");
    if (mainVideo) {
      mainVideo.classList.remove("is-hidden");
      mainVideo.play().catch(() => {});
    }
    if (modeLabel) modeLabel.textContent = "LIVE VIDEO DEMO";
    if (hintEl) hintEl.textContent = dict.video_hint;
  } else {
    if (stage) {
      stage.classList.remove("is-video");
      stage.title = dict.zoom_hint;
    }
    if (mainVideo) {
      mainVideo.pause();
      mainVideo.classList.add("is-hidden");
    }
    if (mainImg) {
      mainImg.src = demo.src;
      mainImg.classList.remove("is-hidden");
    }
    if (modeLabel) modeLabel.textContent = "LIVE INFERENCE CAPTURE";
    if (hintEl) hintEl.textContent = dict.zoom_hint;
  }

  if (metricsEl) metricsEl.textContent = demo.metrics;
  if (captionEl) {
    captionEl.textContent = currentLang === "id" ? demo.captionId : demo.captionEn;
  }

  document.querySelectorAll(".thumb-btn").forEach((btn, idx) => {
    btn.classList.toggle("active", idx === index);
  });
}

function setLanguage(lang) {
  currentLang = lang;
  const dict = COPY[lang];
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
  });

  renderDemo(currentDemoIndex);
}

function openLightbox(src, caption) {
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  if (!lightbox || !lightboxImg || !lightboxCaption) return;

  lightboxImg.src = src;
  lightboxCaption.textContent = caption;
  lightbox.classList.add("open");
}

document.addEventListener("DOMContentLoaded", () => {
  applyPortfolioConfig();

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => setLanguage(btn.getAttribute("data-lang")));
  });

  document.querySelectorAll(".thumb-btn").forEach((btn, idx) => {
    btn.addEventListener("click", () => renderDemo(idx));
  });

  const stage = document.getElementById("viewer-stage");
  const lightbox = document.getElementById("lightbox");
  const lightboxClose = document.getElementById("lightbox-close");

  if (stage) {
    stage.addEventListener("click", () => {
      const demo = DEMOS[currentDemoIndex];
      if (demo.type === "video") return;
      openLightbox(
        demo.src,
        `${demo.metrics} — ${currentLang === "id" ? demo.captionId : demo.captionEn}`
      );
    });
  }

  document.querySelectorAll(".zoomable").forEach((el) => {
    el.addEventListener("click", () => {
      const src = el.dataset.zoomSrc;
      const caption = el.dataset.zoomCaption || "";
      if (src) openLightbox(src, caption);
    });
  });

  if (lightbox && lightboxClose) {
    const closeLightbox = () => lightbox.classList.remove("open");
    lightboxClose.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLightbox();
    });
  }

  renderDemo(0);
});
