const DEMOS = [
  {
    src: "assets/pothole-detection.png",
    metrics: "29.4 FPS • Pothole (0.85)",
    captionEn: "Real-time pothole detection from drone street feed with live CPU/RAM metrics & GPS panel.",
    captionId: "Deteksi lubang jalan (pothole) real-time dari kamera drone lengkap dengan metrik CPU/RAM & panel GPS."
  },
  {
    src: "assets/transverse-crack.png",
    metrics: "25.3 FPS • Transverse Crack (0.83, 0.61)",
    captionEn: "Multi-instance road crack detection with live class counter during active traffic.",
    captionId: "Deteksi retak melintang (multi-objek) beserta penghitung kelas otomatis di kondisi lalu lintas aktif."
  },
  {
    src: "assets/aerial-inspection.png",
    metrics: "26.6 FPS • Transverse Crack (0.70)",
    captionEn: "Aerial angle road-surface inspection with live inference telemetry.",
    captionId: "Inspeksi permukaan jalan dari sudut udara dengan telemetri inferensi langsung."
  }
];

const COPY = {
  en: {
    nav_work: "Projects",
    nav_services: "Services",
    nav_stack: "Stack",
    nav_contact: "Contact",
    hero_eyebrow: "Electrical Engineering • Computer Vision • Web Monitoring",
    hero_title: "I build practical YOLO vision models & real-time monitoring systems.",
    hero_lead: "Electrical Engineering graduate focused on custom object detection (YOLO + Roboflow), drone/CCTV video analytics, IoT telemetry, and clean web monitoring dashboards.",
    cta_work: "Inspect Live Work",
    cta_hire: "Request a Project",
    stat_1_val: "25–30 FPS",
    stat_1_lbl: "Real-time YOLO drone inference",
    stat_2_val: "1–5 Days",
    stat_2_lbl: "Typical prototype & web delivery",
    stat_3_val: "End-to-End",
    stat_3_lbl: "Dataset, training, GUI & web dashboard",
    work_kicker: "Featured Engineering Work",
    work_title: "Drone Road-Damage Detection & Telemetry System",
    work_sub: "Click any capture below to inspect real inference output, FPS telemetry, class counts, and GPS integration.",
    proj_title: "Real-Time Road Hazard Detection (YOLO + DJI Drone)",
    proj_desc: "Built an end-to-end computer vision monitoring application that detects road hazards (potholes and transverse cracks) from live drone footage with hardware performance metrics and GPS mapping hooks.",
    feat_1: "Custom dataset curation & training pipeline using Roboflow, Google Colab, and Ultralytics YOLO.",
    feat_2: "Real-time desktop monitoring UI showing FPS, CPU/RAM/GPU usage, and live per-class detection counts.",
    feat_3: "Integrated GPS telemetry panel (latitude, longitude, altitude, satellites, HDOP) with direct Google Maps link.",
    feat_4: "Tested on real Indonesian road conditions with DJI drone video streams at 25–30 FPS.",
    services_kicker: "Available for Freelance & Prototypes",
    services_title: "Fast, Focused Technical Services",
    services_sub: "Clear scope, text-friendly communication, and working deliverables ready to run on your machine or cloud.",
    srv_1_title: "Custom YOLO & Computer Vision",
    srv_1_desc: "Dataset cleaning & labeling in Roboflow, custom YOLOv8/v11 training, accuracy evaluation, and a ready-to-run Python inference script or desktop GUI.",
    srv_1_time: "Delivery: 2–5 days",
    srv_1_scope: "Thesis / Startup / CCTV",
    srv_2_title: "Monitoring Dashboards & Web Pages",
    srv_2_desc: "Clean, responsive portfolio/business websites or live sensor/data monitoring web dashboards connected to Firebase, Supabase, or REST/MQTT feeds.",
    srv_2_time: "Delivery: 1–4 days",
    srv_2_scope: "Web / IoT / Analytics",
    srv_3_title: "IoT & Hardware Telemetry Prototypes",
    srv_3_desc: "Electrical engineering prototypes bridging microcontrollers (ESP32/Arduino), sensors, GPS modules, and real-time logging dashboards.",
    srv_3_time: "Delivery: 3–7 days",
    srv_3_scope: "ESP32 / Sensors / Python",
    stack_kicker: "Technical Toolkit",
    stack_title: "Tools & Technologies",
    contact_kicker: "Work With Me",
    contact_title: "Need a YOLO model, monitoring dashboard, or prototype built fast?",
    contact_desc: "Send your project details via GitHub, LinkedIn, or message—no long meetings required. Clear scope, upfront milestones, and clean code.",
    contact_github: "GitHub Profile (@EdyKurniawanA)",
    contact_linkedin: "LinkedIn Profile (Add Your URL)",
    contact_email: "Email / WhatsApp (Add Your Contact)"
  },
  id: {
    nav_work: "Proyek",
    nav_services: "Layanan",
    nav_stack: "Teknologi",
    nav_contact: "Kontak",
    hero_eyebrow: "Teknik Elektro • Computer Vision • Web Monitoring",
    hero_title: "Membangun model AI YOLO & sistem monitoring real-time siap pakai.",
    hero_lead: "Lulusan Teknik Elektro yang berfokus pada custom object detection (YOLO + Roboflow), analitik video drone/CCTV, telemetri IoT, serta website & dashboard monitoring yang rapi.",
    cta_work: "Lihat Hasil Kerja",
    cta_hire: "Diskusi Proyek",
    stat_1_val: "25–30 FPS",
    stat_1_lbl: "Inferensi YOLO drone secara real-time",
    stat_2_val: "1–5 Hari",
    stat_2_lbl: "Estimasi pengerjaan cepat & terukur",
    stat_3_val: "End-to-End",
    stat_3_lbl: "Dataset, training, aplikasi GUI & web",
    work_kicker: "Proyek Unggulan",
    work_title: "Sistem Deteksi Kerusakan Jalan Berbasis Drone & Telemetri",
    work_sub: "Klik tangkapan layar di bawah untuk melihat hasil deteksi nyata, metrik FPS, penghitung kelas, dan panel GPS.",
    proj_title: "Deteksi Kerusakan Jalan Real-Time (YOLO + Drone DJI)",
    proj_desc: "Aplikasi desktop monitoring berbasis computer vision yang mendeteksi lubang jalan (pothole) dan retak melintang dari video drone secara langsung, lengkap dengan metrik performa dan integrasi GPS.",
    feat_1: "Kurasi dataset & pipeline training menggunakan Roboflow, Google Colab, dan Ultralytics YOLO.",
    feat_2: "Antarmuka monitoring real-time menampilkan FPS, penggunaan CPU/RAM/GPU, dan jumlah objek terdeteksi.",
    feat_3: "Panel telemetri GPS (latitude, longitude, altitude, satelit, HDOP) terhubung ke tautan Google Maps.",
    feat_4: "Diuji langsung pada kondisi jalanan Indonesia menggunakan rekaman drone DJI di 25–30 FPS.",
    services_kicker: "Tersedia untuk Freelance & Prototipe",
    services_title: "Layanan Teknis Cepat & Terfokus",
    services_sub: "Komunikasi praktis via teks, ruang lingkup jelas, dan hasil kode yang rapi serta siap dijalankan.",
    srv_1_title: "Custom Model YOLO & Computer Vision",
    srv_1_desc: "Pembersihan & pelabelan dataset di Roboflow, training YOLOv8/v11, evaluasi akurasi, hingga skrip inferensi Python atau aplikasi GUI siap pakai.",
    srv_1_time: "Estimasi: 2–5 hari",
    srv_1_scope: "Skripsi / TA / Startup",
    srv_2_title: "Dashboard Monitoring & Website",
    srv_2_desc: "Website portfolio/bisnis responsif atau dashboard monitoring sensor/data real-time terhubung ke Firebase, Supabase, atau REST/MQTT.",
    srv_2_time: "Estimasi: 1–4 hari",
    srv_2_scope: "Web / IoT / Analitik",
    srv_3_title: "Prototipe IoT & Telemetri Hardware",
    srv_3_desc: "Prototipe teknik elektro yang menghubungkan mikrokontroler (ESP32/Arduino), sensor, modul GPS, dan dashboard pencatatan data real-time.",
    srv_3_time: "Estimasi: 3–7 hari",
    srv_3_scope: "ESP32 / Sensor / Python",
    stack_kicker: "Keahlian Teknis",
    stack_title: "Alat & Teknologi",
    contact_kicker: "Hubungi Saya",
    contact_title: "Butuh model YOLO, dashboard monitoring, atau website selesai cepat?",
    contact_desc: "Kirim detail kebutuhan Anda via teks (tanpa perlu meeting panjang). Ruang lingkup jelas, progres transparan, dan kode rapi siap pakai.",
    contact_github: "Profil GitHub (@EdyKurniawanA)",
    contact_linkedin: "Profil LinkedIn (Isi Link Anda)",
    contact_email: "Email / WhatsApp (Isi Kontak Anda)"
  }
};

let currentLang = "en";
let currentDemoIndex = 0;

function renderDemo(index) {
  currentDemoIndex = index;
  const demo = DEMOS[index];
  const mainImg = document.getElementById("viewer-main-img");
  const metricsEl = document.getElementById("viewer-metrics");
  const captionEl = document.getElementById("viewer-caption-text");

  if (mainImg) mainImg.src = demo.src;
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

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => setLanguage(btn.getAttribute("data-lang")));
  });

  document.querySelectorAll(".thumb-btn").forEach((btn, idx) => {
    btn.addEventListener("click", () => renderDemo(idx));
  });

  const stage = document.getElementById("viewer-stage");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");

  if (stage && lightbox) {
    stage.addEventListener("click", () => {
      const demo = DEMOS[currentDemoIndex];
      lightboxImg.src = demo.src;
      lightboxCaption.textContent = `${demo.metrics} — ${currentLang === "id" ? demo.captionId : demo.captionEn}`;
      lightbox.classList.add("open");
    });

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
