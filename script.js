/**
 * QUICK CONFIGURATION — Update these fields whenever you're ready.
 * Leave any optional link as "" to keep that button hidden.
 */
const PORTFOLIO_CONFIG = {
  email: "edykurniawanelektronika@gmail.com",
  upworkUrl: "https://www.upwork.com/freelancers/~011f4b1a434345fafd",
  fiverrUrl: "",
  sanitizedEtlRepoUrl: ""
};

const DRONE_DEMOS = [
  {
    type: "video",
    src: "assets/drone-yolo-demo.mp4",
    poster: "assets/pothole-detection.png",
    metrics: "26–29 FPS • Pothole (0.78–0.86) + GPS",
    captionEn: "Live DJI drone video tracking potholes in real time with FPS and GPS lock.",
    captionId: "Video asli drone DJI mendeteksi lubang jalan secara langsung dengan FPS & GPS aktif."
  },
  {
    type: "image",
    src: "assets/pothole-detection.png",
    metrics: "29.4 FPS • Pothole (0.85)",
    captionEn: "Real-time pothole capture with live CPU/RAM stats and GPS coordinates.",
    captionId: "Tangkapan deteksi lubang jalan real-time beserta metrik CPU/RAM dan koordinat GPS."
  },
  {
    type: "image",
    src: "assets/transverse-crack.png",
    metrics: "25.3 FPS • Transverse Crack (0.83, 0.61)",
    captionEn: "Multiple road cracks detected at once with live class counts in traffic.",
    captionId: "Deteksi beberapa retak jalan sekaligus dengan penghitung otomatis di lalu lintas aktif."
  },
  {
    type: "image",
    src: "assets/aerial-inspection.png",
    metrics: "26.6 FPS • Transverse Crack (0.70)",
    captionEn: "High-angle aerial drone view checking road cracks in real time.",
    captionId: "Tampilan udara dari drone untuk memeriksa retak jalan secara langsung."
  }
];

const BOAR_GALLERY = [
  {
    src: "assets/boar-telegram-alerts.jpg",
    metrics: "Telegram Alert • Cornfield (0.60–0.62)",
    captionEn: "Real Telegram bot alerts sent from a cornfield whenever a wild boar enters the frame.",
    captionId: "Notifikasi Telegram asli dari kebun jagung saat babi hutan terdeteksi kamera."
  },
  {
    src: "assets/boar-hardware-front.jpg",
    metrics: "Field Hardware • IR Light + Speaker",
    captionEn: "Standing field tower with webcam, 9-LED infrared night light, and loud deterrent speaker.",
    captionId: "Menara lapangan lengkap dengan webcam, lampu inframerah 9-LED, dan speaker pengusir."
  },
  {
    src: "assets/boar-hardware-box.jpg",
    metrics: "Weatherproof Steel Enclosure",
    captionEn: "Side view showing the lockable steel box protecting power electronics outdoors.",
    captionId: "Tampak samping kotak besi berkunci untuk melindungi rangkaian elektronik di lapangan."
  },
  {
    src: "assets/boar-battery-wiring.jpg",
    metrics: "12V 9Ah Battery • Buck Converter & Amp",
    captionEn: "Inside the control box: 12V 9Ah battery, step-down regulator, and audio amplifier wiring.",
    captionId: "Bagian dalam kotak kontrol: aki 12V 9Ah, buck converter, dan modul amplifier speaker."
  },
  {
    src: "assets/boar-architecture.jpg",
    metrics: "End-to-End System Block Diagram",
    captionEn: "How every part connects: 12V power, IR illuminator, camera, YOLO detector, Bluetooth speaker & Telegram.",
    captionId: "Diagram alur lengkap: aki 12V, inframerah, kamera, YOLO, speaker Bluetooth & Telegram."
  },
  {
    src: "assets/boar-roboflow-dataset.jpg",
    metrics: "Roboflow • 5,854 Labeled Images",
    captionEn: "Custom dataset of 5,854 annotated wild boar photos prepared in Roboflow.",
    captionId: "Dataset kustom berisi 5.854 foto babi hutan berlabel yang dikelola di Roboflow."
  },
  {
    src: "assets/boar-colab-training.jpg",
    metrics: "YOLOv5 Training • 50 Epochs (T4 GPU)",
    captionEn: "Training the custom YOLOv5 model at 640×640 resolution on Google Colab GPU.",
    captionId: "Proses training model YOLOv5 resolusi 640×640 selama 50 epoch di GPU Google Colab."
  }
];

const COPY = {
  en: {
    nav_work: "Projects",
    nav_services: "Pricing",
    nav_stack: "Stack",
    nav_contact: "Contact",
    hero_status: "Available for Remote & Freelance Work • 2–7 Day Delivery",
    hero_eyebrow: "AI Vision (YOLO) • Python Automation • Live Web Dashboards",
    hero_title: "I build custom AI vision apps, data automations, and live web dashboards.",
    hero_lead: "Electrical engineer turning camera feeds, spreadsheets, and IoT sensors into reliable software—delivered in days.",
    cta_work: "See Real Projects",
    cta_hire: "View Starting Prices",
    stat_1_val: "25–30 FPS",
    stat_1_lbl: "Live drone YOLO detection speed",
    stat_2_val: "5 Real Systems",
    stat_2_lbl: "AI vision, data pipelines, web & hardware",
    stat_3_val: "2–7 Days",
    stat_3_lbl: "Fast delivery with clean code & video guide",
    work_kicker: "Featured Project 01",
    work_title: "Drone Road-Damage Detection",
    work_sub: "Watch the live demo or click any thumbnail below to switch the main display.",
    zoom_hint: "Click image to zoom",
    video_hint: "Live loop • Controls on",
    drive_demo_link: "Full Flight Recordings (Google Drive)",
    proj_title: "Spot potholes & road cracks from live drone video.",
    proj_desc: "Instead of inspecting roads manually, this app watches a live DJI drone stream and logs every hazard with its exact GPS location.",
    feat_1: "Custom YOLO + ONNX model running locally at 25–30 FPS.",
    feat_2: "Desktop monitor (PySide6) + web UI (Next.js) with live counters and CSV logs.",
    feat_3: "Live GPS coordinates with direct Google Maps links for every inspection.",
    boar_kicker: "Featured Project 02",
    boar_title: "Wild Boar AI Detection & Field Deterrent",
    boar_sub: "Browse all 7 photos—from the 5,854-image dataset and hardware tower to real cornfield Telegram alerts.",
    boar_proj_title: "Protect farmland automatically—day and night.",
    boar_proj_desc: "Built a complete field unit combining a custom YOLOv5 detector, night-vision infrared LEDs, a Bluetooth deterrent speaker, and instant Telegram alerts.",
    boar_feat_1: "Curated and labeled 5,854 wild boar images in Roboflow, trained for 50 epochs on Colab T4 GPU.",
    boar_feat_2: "12V 9Ah battery-powered steel tower with IR night illuminator and audio amplifier deterrent.",
    boar_feat_3: "Sends instant bounding-box photo alerts directly to farmers on Telegram.",
    more_kicker: "More Real Projects",
    case2_title: "Sheets-to-MySQL & Price Scraper",
    case2_desc: "Syncs business leads from Google Sheets into MySQL automatically, cleans duplicates, and tracks competitor prices every week.",
    case2_note: "Client Production Tool",
    case2_cta: "Ask for Demo →",
    case3_title: "Overhead Crane IoT Dashboard",
    case3_desc: "Real-time Next.js + Firebase dashboard tracking crane weight, temperature, humidity, vibration, and a live 3D position grid.",
    crane_pill: "REAL UI • CLICK TO ZOOM",
    crane_demo_cta: "Demo Videos ↗",
    case4_title: "Smart IoT Security Box",
    case4_desc: "Custom PCB and firmware with fingerprint lock, ESP32-CAM live video, GPS tracking, tamper alarm, and Telegram + SMS alerts.",
    pcb_pill: "REAL PCB • CLICK TO ZOOM",
    services_kicker: "Services & Starting Prices",
    services_title: "Simple Packages, Fast Delivery",
    services_sub: "Clear upfront pricing, clean code on GitHub, and a short video showing you how to run everything.",
    srv_1_price: "From $150",
    srv_1_title: "Custom YOLO Object Detection",
    srv_1_desc: "Turn your camera, drone, or CCTV feed into an automated detector trained on your own objects.",
    srv_1_d1: "Clean & label dataset in Roboflow",
    srv_1_d2: "Train YOLO/ONNX model + accuracy report",
    srv_1_d3: "Ready-to-run Python or desktop GUI app",
    srv_1_time: "3–5 days",
    srv_2_price: "From $120",
    srv_2_title: "Python Data & Web Scraping",
    srv_2_desc: "Stop copying spreadsheets by hand—automate syncing, cleaning, and web price monitoring.",
    srv_2_d1: "Google Sheets / API → MySQL or Postgres sync",
    srv_2_d2: "Duplicate removal & smart name matching",
    srv_2_d3: "Automated web scraper + schedule setup",
    srv_2_time: "2–4 days",
    srv_3_price: "From $200",
    srv_3_title: "Live Web Monitoring Dashboards",
    srv_3_desc: "See your sensor readings, AI detections, or business data clearly from any browser.",
    srv_3_d1: "Fast Next.js + TypeScript + Tailwind UI",
    srv_3_d2: "Live Firebase, Supabase, or REST/MQTT feed",
    srv_3_d3: "Deployed live + source code & video guide",
    srv_3_time: "4–7 days",
    srv_cta: "Start project →",
    proc_1_title: "Quick Scope Check",
    proc_1_desc: "Send your goal or sample files. You get a clear fixed price and timeline—no long calls.",
    proc_2_title: "Early Working Preview",
    proc_2_desc: "Within 24–72 hours you see a real working demo so we make sure everything fits.",
    proc_3_title: "Clean Code + Video Guide",
    proc_3_desc: "You receive documented code, setup steps, and a short screen-recorded walkthrough.",
    stack_kicker: "Toolkit",
    stack_title: "Tools I Build With",
    contact_kicker: "Let's Work Together",
    contact_title: "Have a project in mind? Let's build it fast.",
    contact_desc: "Message me your idea or sample files by email, Upwork, or WhatsApp. Fast text communication, fixed milestones, and worldwide remote availability.",
    contact_payment: "Accepts USD & IDR payments • Usually replies within 6 hours",
    contact_email: "Email Me (edykurniawanelektronika@gmail.com)",
    contact_upwork: "Hire via Upwork",
    contact_fiverr: "Order via Fiverr",
    contact_whatsapp: "WhatsApp (+62 851-1120-8074)",
    contact_linkedin: "LinkedIn Profile",
    contact_github: "GitHub (@EdyKurniawanA)"
  },
  id: {
    nav_work: "Proyek",
    nav_services: "Harga",
    nav_stack: "Teknologi",
    nav_contact: "Kontak",
    hero_status: "Tersedia untuk Freelance & Remote • Selesai 2–7 Hari",
    hero_eyebrow: "AI Vision (YOLO) • Otomasi Python • Dashboard Web Live",
    hero_title: "Saya membuat aplikasi AI vision, otomasi data, dan dashboard web real-time.",
    hero_lead: "Lulusan Teknik Elektro yang mengubah kamera, spreadsheet, dan sensor IoT menjadi software siap pakai—dalam hitungan hari.",
    cta_work: "Lihat Proyek Nyata",
    cta_hire: "Lihat Harga Awal",
    stat_1_val: "25–30 FPS",
    stat_1_lbl: "Kecepatan deteksi YOLO dari drone",
    stat_2_val: "5 Sistem Nyata",
    stat_2_lbl: "AI vision, data pipeline, web & hardware",
    stat_3_val: "2–7 Hari",
    stat_3_lbl: "Pengerjaan cepat + kode rapi & video panduan",
    work_kicker: "Proyek Unggulan 01",
    work_title: "Deteksi Kerusakan Jalan via Drone",
    work_sub: "Tonton demo langsung atau klik thumbnail di bawah untuk mengganti tampilan utama.",
    zoom_hint: "Klik gambar untuk perbesar",
    video_hint: "Video langsung • Kontrol aktif",
    drive_demo_link: "Rekaman Penerbangan Lengkap (Google Drive)",
    proj_title: "Temukan lubang & retak jalan langsung dari video drone.",
    proj_desc: "Alih-alih survei jalan secara manual, aplikasi ini memantau video drone DJI secara langsung dan mencatat setiap kerusakan beserta titik GPS-nya.",
    feat_1: "Model YOLO + ONNX kustom berjalan lokal di 25–30 FPS.",
    feat_2: "Aplikasi desktop (PySide6) + web UI (Next.js) lengkap dengan log CSV otomatis.",
    feat_3: "Koordinat GPS real-time dengan tautan langsung ke Google Maps.",
    boar_kicker: "Proyek Unggulan 02",
    boar_title: "Deteksi & Pengusir Babi Hutan Berbasis AI",
    boar_sub: "Lihat semua 7 foto—mulai dari 5.854 dataset, menara hardware, hingga notifikasi Telegram asli di kebun jagung.",
    boar_proj_title: "Lindungi lahan pertanian otomatis—siang dan malam.",
    boar_proj_desc: "Sistem lapangan lengkap yang menggabungkan detektor YOLOv5, lampu inframerah malam, speaker pengusir Bluetooth, dan peringatan Telegram instan.",
    boar_feat_1: "5.854 foto babi hutan dilabeli di Roboflow dan dilatih 50 epoch di GPU Colab T4.",
    boar_feat_2: "Menara besi bertenaga aki 12V 9Ah dengan lampu inframerah malam dan amplifier speaker.",
    boar_feat_3: "Mengirim foto tangkapan + kotak deteksi langsung ke Telegram petani secara otomatis.",
    more_kicker: "Proyek Nyata Lainnya",
    case2_title: "Otomasi Sheets ke MySQL & Scraper Harga",
    case2_desc: "Menyinkronkan data leads dari Google Sheets ke MySQL secara otomatis, menghapus duplikat, dan memantau harga kompetitor tiap minggu.",
    case2_note: "Sistem Produksi Klien",
    case2_cta: "Minta Demo →",
    case3_title: "Dashboard IoT Overhead Crane",
    case3_desc: "Dashboard Next.js + Firebase real-time yang memantau berat beban, suhu, kelembapan, getaran, serta grafik posisi 3D.",
    crane_pill: "UI ASLI • KLIK PERBESAR",
    crane_demo_cta: "Video Demo ↗",
    case4_title: "Kotak Keamanan IoT Cerdas",
    case4_desc: "PCB dan firmware kustom dengan kunci sidik jari, video ESP32-CAM, GPS, alarm getaran, serta notifikasi Telegram & SMS.",
    pcb_pill: "PCB ASLI • KLIK PERBESAR",
    services_kicker: "Layanan & Harga Awal",
    services_title: "Paket Jelas, Pengerjaan Cepat",
    services_sub: "Harga transparan sejak awal, kode rapi di GitHub, dan video singkat panduan cara menjalankan sistem.",
    srv_1_price: "Mulai Rp 1,5 jt",
    srv_1_title: "Custom Deteksi Objek YOLO",
    srv_1_desc: "Ubah kamera, drone, atau CCTV Anda menjadi pendeteksi otomatis yang dilatih khusus untuk objek Anda.",
    srv_1_d1: "Pembersihan & pelabelan dataset di Roboflow",
    srv_1_d2: "Training model YOLO/ONNX + laporan akurasi",
    srv_1_d3: "Skrip Python atau aplikasi desktop siap pakai",
    srv_1_time: "3–5 hari",
    srv_2_price: "Mulai Rp 1,2 jt",
    srv_2_title: "Otomasi Data Python & Web Scraping",
    srv_2_desc: "Berhenti salin spreadsheet secara manual—otomatiskan sinkronisasi database dan pantau harga kompetitor.",
    srv_2_d1: "Sinkronisasi Google Sheets / API → MySQL / Postgres",
    srv_2_d2: "Pembersihan duplikat & pencocokan nama pintar",
    srv_2_d3: "Web scraper otomatis + panduan jadwal rutin",
    srv_2_time: "2–4 hari",
    srv_3_price: "Mulai Rp 2 jt",
    srv_3_title: "Dashboard Monitoring Web Live",
    srv_3_desc: "Pantau data sensor IoT, hasil deteksi AI, atau metrik bisnis dengan rapi dari browser apa saja.",
    srv_3_d1: "Frontend cepat Next.js + TypeScript + Tailwind",
    srv_3_d2: "Terhubung langsung ke Firebase, Supabase, atau API",
    srv_3_d3: "Deploy online + kode rapi & video panduan",
    srv_3_time: "4–7 hari",
    srv_cta: "Mulai proyek →",
    proc_1_title: "Cek Kebutuhan Cepat",
    proc_1_desc: "Kirim tujuan atau contoh data Anda. Saya beri harga pasti dan estimasi waktu—tanpa rapat panjang.",
    proc_2_title: "Preview Awal 24–72 Jam",
    proc_2_desc: "Anda melihat demo nyata lebih awal supaya hasilnya benar-benar sesuai sebelum tahap akhir.",
    proc_3_title: "Kode Rapi + Video Panduan",
    proc_3_desc: "Diserahkan lengkap dengan kode terdokumentasi, langkah instalasi, dan rekaman video panduan.",
    stack_kicker: "Keahlian",
    stack_title: "Teknologi yang Saya Gunakan",
    contact_kicker: "Mari Bekerja Sama",
    contact_title: "Punya proyek yang ingin segera selesai?",
    contact_desc: "Kirim ide atau contoh file Anda via email, Upwork, atau WhatsApp. Komunikasi teks yang praktis, milestone jelas, dan siap kerja remote.",
    contact_payment: "Menerima pembayaran IDR & USD • Umumnya dibalas < 6 jam",
    contact_email: "Kirim Email (edykurniawanelektronika@gmail.com)",
    contact_upwork: "Hire via Upwork",
    contact_fiverr: "Order via Fiverr",
    contact_whatsapp: "WhatsApp (+62 851-1120-8074)",
    contact_linkedin: "Profil LinkedIn",
    contact_github: "GitHub (@EdyKurniawanA)"
  }
};

let currentLang = "en";
let currentDroneIndex = 0;
let currentBoarIndex = 0;

function applyPortfolioConfig() {
  const emailBtn = document.getElementById("btn-email");
  const upworkBtn = document.getElementById("btn-upwork");
  const fiverrBtn = document.getElementById("btn-fiverr");
  const case2Link = document.getElementById("case2-link");

  if (PORTFOLIO_CONFIG.email && emailBtn) {
    emailBtn.href = `mailto:${PORTFOLIO_CONFIG.email}?subject=Engineering%20Project%20Inquiry`;
    emailBtn.classList.remove("is-hidden");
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
}

function renderDroneDemo(index) {
  const safeIndex = Math.max(0, Math.min(index, DRONE_DEMOS.length - 1));
  currentDroneIndex = safeIndex;
  const demo = DRONE_DEMOS[safeIndex];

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
    if (mainImg) {
      mainImg.classList.add("is-hidden");
      mainImg.hidden = true;
      mainImg.style.display = "none";
    }
    if (mainVideo) {
      mainVideo.classList.remove("is-hidden");
      mainVideo.hidden = false;
      mainVideo.style.display = "block";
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
      mainVideo.hidden = true;
      mainVideo.style.display = "none";
    }
    if (mainImg) {
      mainImg.src = demo.src;
      mainImg.alt = currentLang === "id" ? demo.captionId : demo.captionEn;
      mainImg.classList.remove("is-hidden");
      mainImg.hidden = false;
      mainImg.style.display = "block";
    }
    if (modeLabel) modeLabel.textContent = "LIVE INFERENCE CAPTURE";
    if (hintEl) hintEl.textContent = dict.zoom_hint;
  }

  if (metricsEl) metricsEl.textContent = demo.metrics;
  if (captionEl) {
    captionEl.textContent = currentLang === "id" ? demo.captionId : demo.captionEn;
  }

  document.querySelectorAll("#drone-viewer .thumb-btn").forEach((btn) => {
    const idx = Number(btn.dataset.index);
    btn.classList.toggle("active", idx === safeIndex);
  });
}

function renderBoarPhoto(index) {
  const total = BOAR_GALLERY.length;
  const safeIndex = ((index % total) + total) % total;
  currentBoarIndex = safeIndex;
  const item = BOAR_GALLERY[safeIndex];

  const mainImg = document.getElementById("boar-main-img");
  const stepLabel = document.getElementById("boar-step-label");
  const metricsEl = document.getElementById("boar-metrics");
  const captionEl = document.getElementById("boar-caption-text");

  if (mainImg) {
    mainImg.src = item.src;
    mainImg.alt = currentLang === "id" ? item.captionId : item.captionEn;
  }
  if (stepLabel) {
    stepLabel.textContent = `FIELD PROOF • ${safeIndex + 1} / ${total}`;
  }
  if (metricsEl) metricsEl.textContent = item.metrics;
  if (captionEl) {
    captionEl.textContent = currentLang === "id" ? item.captionId : item.captionEn;
  }

  document.querySelectorAll("#boar-viewer .thumb-btn").forEach((btn) => {
    const idx = Number(btn.dataset.index);
    btn.classList.toggle("active", idx === safeIndex);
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

  renderDroneDemo(currentDroneIndex);
  renderBoarPhoto(currentBoarIndex);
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

  document.querySelectorAll("#drone-viewer .thumb-btn").forEach((btn) => {
    btn.addEventListener("click", () => renderDroneDemo(Number(btn.dataset.index)));
  });

  document.querySelectorAll("#boar-viewer .thumb-btn").forEach((btn) => {
    btn.addEventListener("click", () => renderBoarPhoto(Number(btn.dataset.index)));
  });

  const boarPrev = document.getElementById("boar-prev");
  const boarNext = document.getElementById("boar-next");
  if (boarPrev) boarPrev.addEventListener("click", () => renderBoarPhoto(currentBoarIndex - 1));
  if (boarNext) boarNext.addEventListener("click", () => renderBoarPhoto(currentBoarIndex + 1));

  const droneStage = document.getElementById("viewer-stage");
  if (droneStage) {
    droneStage.addEventListener("click", () => {
      const demo = DRONE_DEMOS[currentDroneIndex];
      if (demo.type === "video") return;
      openLightbox(
        demo.src,
        `${demo.metrics} — ${currentLang === "id" ? demo.captionId : demo.captionEn}`
      );
    });
  }

  const boarStage = document.getElementById("boar-stage");
  if (boarStage) {
    boarStage.addEventListener("click", () => {
      const item = BOAR_GALLERY[currentBoarIndex];
      openLightbox(
        item.src,
        `${item.metrics} — ${currentLang === "id" ? item.captionId : item.captionEn}`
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

  const lightbox = document.getElementById("lightbox");
  const lightboxClose = document.getElementById("lightbox-close");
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

  renderDroneDemo(0);
  renderBoarPhoto(0);
});
