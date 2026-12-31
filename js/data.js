// All CV content lives here. Edit this file to update the website.
// `shared` holds language-independent values; `en` and `id` hold translated text.
window.CV_DATA = {
  shared: {
    name: "Mas Abdurrachman Hanan",
    initials: "MH",
    photo: "assets/profile.jpg",
    email: "mashanan321@gmail.com",
    phone: "0878-5552-4027",
    phoneHref: "tel:+6287855524027",
    linkedin: "https://www.linkedin.com/in/mas-abdurrachman-hanan",
    linkedinLabel: "mas-abdurrachman-hanan",
    github: "https://github.com/mashanan",
    githubLabel: "mashanan",
    documentsUrl: "https://intip.in/documentandcertification",
    projectsUrl: "https://intip.in/additionalexperiencesandprojects",
    stats: [
      { value: "124", key: "members" },
      { value: "9", key: "departments" },
      { value: "118", key: "programs" },
      { value: "86.6%", key: "achievement" }
    ]
  },

  en: {
    nav: { about: "About", experience: "Experience", projects: "Projects", skills: "Skills", contact: "Contact" },
    hero: {
      greeting: "Hi, I'm",
      roles: ["Software Engineer", "Android Developer"],
      about:
        "Information Systems graduate (ITS, GPA 3.28) and Android developer working in Kotlin, trained through the Bangkit Academy 2023 Mobile Development path (Google, GoTo, Traveloka). Built a real-time ambulance dispatch app with live location tracking for my undergraduate thesis, and an offline-first personal finance app in Jetpack Compose with on-device receipt scanning and 300+ unit tests. Comfortable with Firebase, Room, Git, and testing, and experienced in AI-assisted development with Claude Code and Gemini, while reviewing and understanding every change. Also brings a working understanding of ERP processes from hands-on coursework in Odoo and SAP. Former President of the ITS Information Systems Student Association, leading 124 members.",
      ctaContact: "Contact Me",
      ctaDocs: "Documents & Certificates"
    },
    education: {
      title: "Education",
      degree: "S.Kom — Information Systems",
      school: "Institut Teknologi Sepuluh Nopember (ITS), Surabaya",
      period: "Aug 2020 – Jul 2026",
      gpa: "GPA 3.28 / 4.00",
      thesisLabel: "Thesis",
      thesis: "Design and Development of an Android-Based Health Information System for Ambulance and Emergency Patient Management (Ambulansku)",
      courseworkLabel: "Coursework",
      coursework: "Enterprise Resource Planning with hands-on practice in Odoo and SAP"
    },
    experience: {
      title: "Organizational Experience",
      subtitle: "Leading people, programs, and partnerships during my time at ITS.",
      statLabels: { members: "Active members", departments: "Departments", programs: "Programs delivered", achievement: "Vision & mission achieved" },
      groups: [
        {
          org: "ITS Information Systems Student Association (HMSI ITS)",
          logo: "assets/logo-hmsi.jpg",
          roles: [
            {
              title: "President",
              period: "Mar 2022 – Mar 2023",
              stats: true,
              points: [
                "Led an executive board of 9 departments and 124 active members, delivering 118 programs with an 86.6% vision and mission achievement rate",
                "Represented the association to BEM ITS, BEM FTEIC, the Department of Information Systems, and university administration"
              ]
            },
            {
              title: "Staff, Social Development Department",
              period: "Mar 2021 – Mar 2022",
              points: ["Led SIMETRI, a community program teaching information systems to high school students, and designed its introductory Java and Laravel curriculum"]
            }
          ]
        },
        {
          org: "Information System Expo (ISE!)",
          logo: "assets/logo-ise.jpg",
          roles: [
            {
              title: "ISE! 2022 — Public Relations Expert Staff",
              period: "2021 – 2022",
              points: ["Led promotional campaigns and roadshows across 50+ high schools in Surabaya for a nationwide high school competition"]
            },
            {
              title: "ISE! 2021 — Public Relations Staff",
              period: "2020 – 2021",
              points: ["Ran school roadshows and outreach across 50+ high schools in Surabaya to drive event registration"]
            }
          ]
        }
      ],
      extras: [
        {
          title: "Speaking",
          items: [
            {
              name: "Speaker, \"7 Student Models\" — GERIGI ITS 2023: Explorasi Mahagana",
              period: "Aug 2023",
              points: ["Delivered a session to incoming students at GERIGI, the university-wide new student orientation organized by BEM ITS and the ITS Directorate of Student Affairs"]
            }
          ]
        },
        {
          title: "Training",
          items: [
            {
              name: "Bangkit Academy 2023 — Mobile Development Learning Path",
              period: "2023",
              points: [
                "Completed the Mobile Development (Android) learning path of Bangkit Academy, a career readiness program led by Google with GoTo and Traveloka, delivered with Dicoding",
                "Covered Android development in Kotlin, Android fundamentals, and MVVM architecture through self-paced courses and instructor-led sessions"
              ]
            },
            {
              name: "ICON Startup Digital Bootcamp",
              period: "Dec 2020",
              points: ["Completed a 3-day bootcamp on digital startups, organized by Information System Expo (ISE!) 2020, ITS Department of Information Systems, with DILo Surabaya and IDSF"]
            }
          ]
        }
      ]
    },
    projects: {
      title: "Projects",
      subtitle: "Android and cross-platform apps I've designed and built.",
      techLabel: "Tech stack",
      more: "See all projects & documents",
      items: [
        {
          name: "Ambulansku",
          kind: "Ambulance Dispatch App · Android",
          period: "2024 – 2026",
          badge: "Undergraduate Thesis",
          points: [
            "Connects patients directly to the nearest standby ambulance by real-time location, addressing the 3–10 minute delay of Indonesia's manual 112 dispatch process",
            "Built the full booking lifecycle across three roles (passenger, driver, admin): request, driver matching, pickup, hospital drop-off, mid-trip hospital change, in-trip chat, and driver verification",
            "Implemented live ambulance tracking with smooth marker animation, a route line that trims as the vehicle moves, traffic-aware arrival estimates, and automatic re-routing when the driver leaves the route",
            "Cut Directions API calls from every 3 seconds to once per trip leg by trimming routes on-device, with unit-tested route geometry"
          ],
          tech: ["Kotlin", "XML", "Firebase (Auth, Firestore, Storage, Cloud Messaging)", "Google Maps SDK", "Directions API"]
        },
        {
          name: "MySavings",
          kind: "Personal Finance App · Android",
          period: "Jan 2026",
          badge: "300+ Unit Tests",
          points: [
            "Offline-first Android app for expenses, monthly budgets, savings goals, and debts with installment tracking, in English and Bahasa Indonesia",
            "Receipt scanning with on-device OCR (CameraX + ML Kit) that fills in store, total, date, and category, with parsing rules tuned for Indonesian receipts",
            "MVVM with clean ui/domain/data layers and Hilt; a 10-table Room database synced to Firestore after optional Google sign-in, using tombstones for deletions",
            "Budget alerts and debt reminders via WorkManager, charts drawn on Compose Canvas without a chart library, and monthly PDF reports",
            "300+ unit tests and 49 instrumented tests (JUnit, MockK, Turbine); built in 12 planned phases with a signed release build"
          ],
          tech: ["Kotlin", "Jetpack Compose", "Material 3", "Hilt", "Room", "Coroutines/Flow", "WorkManager", "CameraX", "ML Kit", "Firebase"]
        },
        {
          name: "Tokoku",
          kind: "Mini E-Commerce App · Android",
          period: "Jan 2026",
          badge: "One-Day Build",
          points: ["Built end to end in a single day: an Android shopping app covering the core flow of product catalog, shopping cart, and checkout"],
          tech: ["Kotlin", "Firebase"]
        },
        {
          name: "DapurRame",
          kind: "Food Community App · Flutter",
          period: "2024 – 2025",
          badge: "Team Project · 6 members",
          points: ["Cross-platform platform for sharing recipes and recommending local dining spots, built in a 6-member team"],
          tech: ["Flutter", "Dart", "Firebase", "GitHub"]
        }
      ]
    },
    skills: {
      title: "Skills",
      groups: [
        { title: "Mobile", items: ["Kotlin", "Jetpack Compose", "Android XML Views", "Java", "Flutter (Dart)"] },
        {
          title: "Architecture & Data",
          items: ["MVVM", "Hilt", "Coroutines/Flow", "Room (SQLite)", "Firebase (Auth, Firestore, Storage, Cloud Messaging)", "REST APIs", "SQL"]
        },
        { title: "Android Platform", items: ["Google Maps SDK", "CameraX", "ML Kit", "WorkManager", "Notifications"] },
        { title: "Testing & Tools", items: ["JUnit", "MockK", "Git/GitHub", "Android Studio", "Visual Studio Code", "Figma"] },
        {
          title: "AI-Assisted Development",
          items: ["Claude Code (agentic coding)", "Gemini", "Prompting for code generation, debugging, refactoring & test writing"]
        },
        { title: "Other", items: ["ERP (Odoo, SAP)", "Laravel (PHP)", "Python", "Data Analysis"] }
      ]
    },
    contact: {
      title: "Let's Work Together",
      text: "Open to opportunities in mobile and software engineering. Feel free to reach out.",
      location: "Surabaya, East Java, Indonesia",
      docs: "Documents & Certificates",
      footer: "Last updated Nov 2026."
    }
  },

  id: {
    nav: { about: "Tentang", experience: "Pengalaman", projects: "Proyek", skills: "Keahlian", contact: "Kontak" },
    hero: {
      greeting: "Halo, saya",
      roles: ["Software Engineer", "Android Developer"],
      about:
        "Lulusan Sistem Informasi (ITS, IPK 3,28) dan Android developer yang bekerja dengan Kotlin, ditempa melalui learning path Mobile Development Bangkit Academy 2023 (Google, GoTo, Traveloka). Membangun aplikasi dispatch ambulans real-time dengan pelacakan lokasi langsung untuk tugas akhir, serta aplikasi keuangan pribadi offline-first dengan Jetpack Compose, scan struk on-device, dan 300+ unit test. Terbiasa dengan Firebase, Room, Git, dan testing, serta berpengalaman dalam pengembangan berbantuan AI dengan Claude Code dan Gemini, sambil tetap meninjau dan memahami setiap perubahan. Memiliki pemahaman praktis proses ERP dari mata kuliah dengan praktik langsung di Odoo dan SAP. Mantan Ketua Himpunan Mahasiswa Sistem Informasi ITS yang memimpin 124 anggota.",
      ctaContact: "Hubungi Saya",
      ctaDocs: "Dokumen & Sertifikat"
    },
    education: {
      title: "Pendidikan",
      degree: "S.Kom — Sistem Informasi",
      school: "Institut Teknologi Sepuluh Nopember (ITS), Surabaya",
      period: "Agu 2020 – Jul 2026",
      gpa: "IPK 3,28 / 4,00",
      thesisLabel: "Tugas Akhir",
      thesis: "Perancangan dan Pengembangan Sistem Informasi Kesehatan Berbasis Android untuk Manajemen Ambulans dan Pasien Gawat Darurat (Ambulansku)",
      courseworkLabel: "Mata Kuliah",
      coursework: "Enterprise Resource Planning dengan praktik langsung di Odoo dan SAP"
    },
    experience: {
      title: "Pengalaman Organisasi",
      subtitle: "Memimpin orang, program, dan kemitraan selama berkuliah di ITS.",
      statLabels: { members: "Anggota aktif", departments: "Departemen", programs: "Program terlaksana", achievement: "Capaian visi & misi" },
      groups: [
        {
          org: "Himpunan Mahasiswa Sistem Informasi ITS (HMSI ITS)",
          logo: "assets/logo-hmsi.jpg",
          roles: [
            {
              title: "Ketua Himpunan",
              period: "Mar 2022 – Mar 2023",
              stats: true,
              points: [
                "Memimpin badan pengurus dengan 9 departemen dan 124 anggota aktif, menjalankan 118 program dengan capaian visi dan misi sebesar 86,6%",
                "Mewakili himpunan di hadapan BEM ITS, BEM FTEIC, Departemen Sistem Informasi, dan birokrasi kampus"
              ]
            },
            {
              title: "Staf Departemen Pengembangan Sosial",
              period: "Mar 2021 – Mar 2022",
              points: ["Memimpin SIMETRI, program pengabdian yang mengajarkan sistem informasi kepada siswa SMA, dan merancang kurikulum pengantar Java dan Laravel"]
            }
          ]
        },
        {
          org: "Information System Expo (ISE!)",
          logo: "assets/logo-ise.jpg",
          roles: [
            {
              title: "ISE! 2022 — Staf Ahli Hubungan Masyarakat",
              period: "2021 – 2022",
              points: ["Memimpin kampanye promosi dan roadshow ke lebih dari 50 SMA di Surabaya untuk kompetisi SMA tingkat nasional"]
            },
            {
              title: "ISE! 2021 — Staf Hubungan Masyarakat",
              period: "2020 – 2021",
              points: ["Menjalankan roadshow dan sosialisasi ke lebih dari 50 SMA di Surabaya untuk meningkatkan jumlah pendaftar"]
            }
          ]
        }
      ],
      extras: [
        {
          title: "Pembicara",
          items: [
            {
              name: "Pembicara, \"7 Student Models\" — GERIGI ITS 2023: Explorasi Mahagana",
              period: "Agu 2023",
              points: ["Membawakan sesi untuk mahasiswa baru di GERIGI, orientasi mahasiswa baru tingkat universitas yang diselenggarakan BEM ITS dan Direktorat Kemahasiswaan ITS"]
            }
          ]
        },
        {
          title: "Pelatihan",
          items: [
            {
              name: "Bangkit Academy 2023 — Learning Path Mobile Development",
              period: "2023",
              points: [
                "Menyelesaikan learning path Mobile Development (Android) di Bangkit Academy, program kesiapan karier yang dipimpin Google bersama GoTo dan Traveloka, dengan Dicoding sebagai mitra pembelajaran",
                "Mempelajari pengembangan Android dengan Kotlin, dasar-dasar Android, dan arsitektur MVVM melalui kelas mandiri dan sesi bersama instruktur"
              ]
            },
            {
              name: "ICON Startup Digital Bootcamp",
              period: "Des 2020",
              points: ["Menyelesaikan bootcamp 3 hari tentang startup digital, diselenggarakan Information System Expo (ISE!) 2020, Departemen Sistem Informasi ITS, bersama DILo Surabaya dan IDSF"]
            }
          ]
        }
      ]
    },
    projects: {
      title: "Proyek",
      subtitle: "Aplikasi Android dan lintas platform yang saya rancang dan bangun.",
      techLabel: "Teknologi",
      more: "Lihat semua proyek & dokumen",
      items: [
        {
          name: "Ambulansku",
          kind: "Aplikasi Dispatch Ambulans · Android",
          period: "2024 – 2026",
          badge: "Tugas Akhir",
          points: [
            "Menghubungkan pasien langsung ke ambulans siaga terdekat berdasarkan lokasi real-time, mengatasi jeda 3–10 menit pada proses dispatch manual 112 di Indonesia",
            "Membangun seluruh alur pemesanan untuk tiga peran (penumpang, pengemudi, admin): permintaan, pencocokan pengemudi, penjemputan, pengantaran ke rumah sakit, ganti rumah sakit di tengah perjalanan, chat dalam perjalanan, dan verifikasi pengemudi",
            "Menerapkan pelacakan ambulans langsung dengan animasi marker yang halus, garis rute yang terpotong seiring kendaraan bergerak, estimasi waktu tiba yang memperhitungkan lalu lintas, dan re-routing otomatis saat pengemudi keluar rute",
            "Memangkas panggilan Directions API dari setiap 3 detik menjadi sekali per segmen perjalanan dengan memotong rute di perangkat, dilengkapi unit test untuk geometri rute"
          ],
          tech: ["Kotlin", "XML", "Firebase (Auth, Firestore, Storage, Cloud Messaging)", "Google Maps SDK", "Directions API"]
        },
        {
          name: "MySavings",
          kind: "Aplikasi Keuangan Pribadi · Android",
          period: "Jan 2026",
          badge: "300+ Unit Test",
          points: [
            "Aplikasi Android offline-first untuk pengeluaran, anggaran bulanan, target tabungan, dan utang dengan pelacakan cicilan, dalam Bahasa Inggris dan Indonesia",
            "Scan struk dengan OCR on-device (CameraX + ML Kit) yang mengisi otomatis nama toko, total, tanggal, dan kategori, dengan aturan parsing yang disesuaikan untuk struk Indonesia",
            "MVVM dengan lapisan ui/domain/data yang bersih dan Hilt; database Room 10 tabel yang tersinkron ke Firestore setelah login Google opsional, memakai tombstone untuk penghapusan",
            "Peringatan anggaran dan pengingat utang via WorkManager, grafik yang digambar di Compose Canvas tanpa library chart, dan laporan PDF bulanan",
            "300+ unit test dan 49 instrumented test (JUnit, MockK, Turbine); dibangun dalam 12 fase terencana hingga signed release build"
          ],
          tech: ["Kotlin", "Jetpack Compose", "Material 3", "Hilt", "Room", "Coroutines/Flow", "WorkManager", "CameraX", "ML Kit", "Firebase"]
        },
        {
          name: "Tokoku",
          kind: "Aplikasi Mini E-Commerce · Android",
          period: "Jan 2026",
          badge: "Dibuat dalam Sehari",
          points: ["Dibangun dari awal hingga selesai dalam satu hari: aplikasi belanja Android dengan alur inti katalog produk, keranjang belanja, dan checkout"],
          tech: ["Kotlin", "Firebase"]
        },
        {
          name: "DapurRame",
          kind: "Aplikasi Komunitas Kuliner · Flutter",
          period: "2024 – 2025",
          badge: "Proyek Tim · 6 orang",
          points: ["Platform lintas platform untuk berbagi resep dan merekomendasikan tempat makan lokal, dibangun bersama tim 6 orang"],
          tech: ["Flutter", "Dart", "Firebase", "GitHub"]
        }
      ]
    },
    skills: {
      title: "Keahlian",
      groups: [
        { title: "Mobile", items: ["Kotlin", "Jetpack Compose", "Android XML Views", "Java", "Flutter (Dart)"] },
        {
          title: "Arsitektur & Data",
          items: ["MVVM", "Hilt", "Coroutines/Flow", "Room (SQLite)", "Firebase (Auth, Firestore, Storage, Cloud Messaging)", "REST APIs", "SQL"]
        },
        { title: "Platform Android", items: ["Google Maps SDK", "CameraX", "ML Kit", "WorkManager", "Notifikasi"] },
        { title: "Testing & Tools", items: ["JUnit", "MockK", "Git/GitHub", "Android Studio", "Visual Studio Code", "Figma"] },
        {
          title: "Pengembangan Berbantuan AI",
          items: ["Claude Code (agentic coding)", "Gemini", "Prompting untuk pembuatan kode, debugging, refactoring & penulisan test"]
        },
        { title: "Lainnya", items: ["ERP (Odoo, SAP)", "Laravel (PHP)", "Python", "Analisis Data"] }
      ]
    },
    contact: {
      title: "Mari Bekerja Sama",
      text: "Terbuka untuk peluang di bidang mobile dan software engineering. Jangan ragu menghubungi saya.",
      location: "Surabaya, Jawa Timur, Indonesia",
      docs: "Dokumen & Sertifikat",
      footer: "Terakhir diperbarui Nov 2026."
    }
  }
};
