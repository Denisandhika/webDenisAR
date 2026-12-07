document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Navigation Toggle
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => navLinks.classList.remove('open'));
    });
  }

  // 2. Filter Proyek Karya Pilihan
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const category = btn.getAttribute('data-filter');
      projectCards.forEach(card => {
        if (category === 'all' || card.getAttribute('data-category') === category) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // 3. Accordion Sertifikasi & Pelatihan
  const accordionItems = document.querySelectorAll('.accordion-item');
  accordionItems.forEach(item => {
    const header = item.querySelector('.accordion-header');
    header.addEventListener('click', () => {
      const isOpen = item.classList.contains('active');
      accordionItems.forEach(i => i.classList.remove('active'));
      if (!isOpen) {
        item.classList.add('active');
      }
    });
  });

  // 4. Salin Email ke Clipboard
  const copyBtn = document.getElementById('copyEmailBtn');
  const emailText = document.getElementById('emailText');

  if (copyBtn && emailText) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(emailText.textContent.trim());
        const original = copyBtn.textContent;
        copyBtn.textContent = 'Tersalin!';
        setTimeout(() => {
          copyBtn.textContent = original;
        }, 2000);
      } catch (err) {
        alert('Email: ' + emailText.textContent.trim());
      }
    });
  }

  // 5. Modal Detail Proyek
  const projectDetails = {
    ams: {
      tag: 'WEB DEVELOPMENT',
      title: 'Website Yayasan AMS Foundation',
      desc: 'Website resmi untuk Yayasan Anggur Makmur Sejahtera yang menyajikan profil organisasi, laporan kegiatan sosial, dan kanal komunikasi publik.',
      highlights: 'Fitur utama: Desain responsif mobile-first, struktur informasi kelembagaan yang jelas, dan optimasi kecepatan muat halaman.'
    },
    mbg: {
      tag: 'FULLSTACK WEB',
      title: 'Website & Backend Program MBG',
      desc: 'Sistem berbasis web untuk mendukung pencatatan administrasi, distribusi logistik, dan rekapitulasi laporan operasional program.',
      highlights: 'Fitur utama: Formulir input terstruktur, validasi data harian, dan ringkasan status distribusi.'
    },
    sitta: {
      tag: 'FRONTEND DOM',
      title: 'SITTA Pemesanan Bahan Ajar UT',
      desc: 'Simulasi antarmuka sistem pemesanan bahan ajar mahasiswa Universitas Terbuka menggunakan manipulasi DOM JavaScript murni.',
      highlights: 'Fitur utama: Pencarian katalog modul, keranjang pemesanan dinamis, dan validasi data mahasiswa.'
    },
    arsip: {
      tag: 'SISTEM INFORMASI',
      title: 'Sistem Manajemen Dokumen',
      desc: 'Aplikasi pengelolaan arsip surat masuk, surat keluar, dan klasifikasi dokumen instansi untuk mempercepat temu kembali arsip.',
      highlights: 'Fitur utama: Penomoran otomatis, filter berdasarkan kategori/tanggal, dan pelacakan status disposisi.'
    },
    subnet: {
      tag: 'NETWORK ENGINEERING',
      title: 'Topologi Jaringan Dua Subnet',
      desc: 'Perancangan arsitektur jaringan lokal terpisah untuk dua divisi berbeda dengan pengalamatan IP dan routing statis.',
      highlights: 'Fitur utama: Efisiensi alokasi IP subnet, isolasi lalu lintas siaran (broadcast), dan pengujian konektivitas antar-segmen.'
    },
    gaji: {
      tag: 'KALKULASI & LOGIKA',
      title: 'Kalkulator Gaji & Lembur',
      desc: 'Alat bantu perhitungan slip gaji berbasis web untuk menghitung gaji pokok, tunjangan tetap, uang lembur, dan potongan.',
      highlights: 'Fitur utama: Kalkulasi real-time tanpa reload halaman serta rincian komponen pendapatan yang transparan.'
    },
    mikrotik: {
      tag: 'INFRASTRUKTUR',
      title: 'Membangun Jaringan Hotspot MikroTik',
      desc: 'Implementasi manajemen akses internet menggunakan router MikroTik lengkap dengan halaman login kustom dan limitasi kecepatan.',
      highlights: 'Fitur utama: Konfigurasi DHCP Pool, Simple Queue bandwidth management, dan autentikasi pengguna hotspot.'
    },
    perpustakaan: {
      tag: 'DATABASE & ANALISIS',
      title: 'Sistem Informasi Perpustakaan UT & Analisis R',
      desc: 'Rancangan sistem sirkulasi koleksi perpustakaan serta eksplorasi visualisasi data statistik menggunakan bahasa R.',
      highlights: 'Fitur utama: Relasi entitas anggota-buku-peminjaman dan grafik distribusi data dengan ggplot2/base R.'
    }
  };

  const modal = document.getElementById('projectModal');
  const closeModal = document.getElementById('closeModal');
  const modalTag = document.getElementById('modalTag');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalHighlights = document.getElementById('modalHighlights');

  projectCards.forEach(card => {
    card.addEventListener('click', () => {
      const key = card.getAttribute('data-project');
      const data = projectDetails[key];
      if (!data) return;

      modalTag.textContent = data.tag;
      modalTitle.textContent = data.title;
      modalDesc.textContent = data.desc;
      modalHighlights.textContent = data.highlights;
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
    });
  });

  if (closeModal && modal) {
    closeModal.addEventListener('click', () => {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
    });

    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
      }
    });
  }
});
