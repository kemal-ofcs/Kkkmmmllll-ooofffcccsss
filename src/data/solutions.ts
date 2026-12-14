import type { Faq } from "./site";

export type SolutionSlug = "aplikasi-sekolah" | "aplikasi-kantor" | "jasa-pembuatan-website";

export interface SolutionModule {
  title: string;
  description: string;
}

export interface Solution {
  slug: SolutionSlug;
  navLabel: string;
  sectionLabel: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  h1: string;
  lead: string;
  projectSlug?: string;
  readyAppSlug?: string;
  problemsTitle: string;
  problems: string[];
  modulesTitle: string;
  modules: SolutionModule[];
  comparisonTitle: string;
  comparisonNote: string;
  faq: Faq[];
}

export const solutions: Record<SolutionSlug, Solution> = {
  "aplikasi-sekolah": {
    slug: "aplikasi-sekolah",
    navLabel: "Aplikasi Sekolah",
    sectionLabel: "Solusi / Aplikasi Sekolah",
    seoTitle: "Aplikasi Sekolah Siap Pakai: Absensi QR, DAPODIK, SPP & Gaji",
    seoDescription:
      "Aplikasi manajemen sekolah siap pakai dengan lisensi sekali bayar dan tetap jalan offline. Mendukung impor DAPODIK & Excel, absensi QR, presensi KBM, tagihan SPP, penggajian guru, dan situs PMB.",
    keywords: [
      "aplikasi sekolah",
      "aplikasi manajemen sekolah",
      "aplikasi absensi sekolah QR",
      "aplikasi sekolah impor dapodik",
      "aplikasi tagihan SPP sekolah",
      "aplikasi sekolah sekali bayar",
    ],
    h1: "Aplikasi Sekolah Siap Pakai, Sekali Bayar dan Tetap Jalan Offline",
    lead: "Satukan impor data DAPODIK dan Excel, absensi QR, presensi KBM, tagihan SPP, penggajian guru, hingga situs pendaftaran siswa baru (PMB) dalam satu aplikasi untuk Web, Desktop, dan Android.",
    projectSlug: "manajemen-sekolah",
    readyAppSlug: "manajemen-sekolah",
    problemsTitle: "Masalah Operasional Sekolah yang Diselesaikan",
    problems: [
      "Data siswa, kehadiran guru, nilai, inventaris, UKS, dan tagihan SPP masih tersebar di banyak file Excel yang terpisah.",
      "Operator harus mengetik ulang ratusan data peserta didik setiap awal tahun ajaran atau saat pembaruan DAPODIK.",
      "Koneksi internet di lingkungan sekolah tidak selalu stabil, sehingga aplikasi berbasis web murni sering terhenti saat jam masuk.",
      "Biaya langganan bulanan per siswa membebani anggaran sekolah dari tahun ke tahun.",
    ],
    modulesTitle: "Modul Lengkap dalam Satu Sistem",
    modules: [
      {
        title: "Impor & Ekspor DAPODIK / Excel",
        description:
          "Masukkan dan perbarui ratusan data peserta didik langsung dari berkas DAPODIK atau Excel tanpa mengetik ulang satu per satu.",
      },
      {
        title: "Terminal Absensi QR",
        description:
          "Mendukung kamera perangkat maupun pemindai USB/wireless untuk mencatat kehadiran harian siswa dan guru dengan cepat.",
      },
      {
        title: "Presensi KBM & Jurnal Mengajar",
        description:
          "Catat kehadiran per jam pelajaran beserta jurnal kelas, lengkap dengan deteksi anomali kehadiran otomatis.",
      },
      {
        title: "Tagihan SPP, Keringanan & Penggajian",
        description:
          "Kelola tagihan SPP, pencatatan keringanan, cetak kuitansi pembayaran, serta perhitungan gaji guru dalam satu alur.",
      },
      {
        title: "Nilai, Leger, BK, UKS & Inventaris",
        description:
          "Pantau leger nilai, catatan bimbingan konseling, layanan UKS, hingga daftar inventaris sarana prasarana sekolah.",
      },
      {
        title: "Situs Publik & PMB + Notifikasi WhatsApp",
        description:
          "Konten halaman profil sekolah dan pendaftaran siswa baru (PMB) dikelola langsung dari aplikasi, disertai notifikasi WhatsApp.",
      },
    ],
    comparisonTitle: "Aplikasi Siap Pakai vs Pembuatan Kustom",
    comparisonNote:
      "Pilih aplikasi Manajemen Sekolah siap pakai bila alur sekolah Anda sudah tercakup pada modul standar di atas agar biaya lebih terjangkau dan bisa langsung digunakan dengan lisensi sekali bayar. Jika sekolah atau yayasan memiliki alur khusus, kami juga melayani pembuatan aplikasi kustom.",
    faq: [
      {
        question: "Apakah aplikasi sekolah ini memakai biaya langganan bulanan?",
        answer:
          "Tidak. Harga promo awal yang tercantum adalah harga aplikasi saja dengan skema sekali bayar, belum termasuk pelatihan operator atau penyesuaian modul tambahan.",
      },
      {
        question: "Apakah tetap bisa dipakai saat internet sekolah mati?",
        answer:
          "Ya. Aplikasi dibangun dengan pendekatan offline-first menggunakan database lokal yang otomatis tersinkron dua arah ke cloud saat koneksi kembali terhubung.",
      },
      {
        question: "Bisakah mengimpor data siswa langsung dari DAPODIK?",
        answer:
          "Bisa. Tersedia fitur impor dan ekspor data peserta didik dari DAPODIK maupun spreadsheet Excel agar operator tidak perlu mengetik ulang.",
      },
      {
        question: "Perangkat apa saja yang didukung?",
        answer:
          "Dari satu basis kode, aplikasi berjalan di browser Web, Desktop (Windows, macOS, Linux), serta Android. Hak akses diatur per peran dan login mendukung 2FA.",
      },
      {
        question: "Bagaimana jika sekolah butuh modul tambahan atau pelatihan?",
        answer:
          "Pelatihan operator, migrasi data lama, maupun penambahan modul khusus tersedia terpisah dan dapat didiskusikan terlebih dahulu lewat WhatsApp.",
      },
    ],
  },
  "aplikasi-kantor": {
    slug: "aplikasi-kantor",
    navLabel: "Aplikasi Kantor",
    sectionLabel: "Solusi / Aplikasi Kantor",
    seoTitle: "Aplikasi Kantor & Absensi Karyawan: Payroll PPh 21, HRIS & Aset",
    seoDescription:
      "Aplikasi kantor siap pakai (sekali bayar, offline-first) untuk input absensi massal 500 karyawan, koreksi cepat, audit kualitas, payroll PPh 21 & BPJS, HRIS, inventaris aset, dan pembukuan.",
    keywords: [
      "aplikasi kantor",
      "aplikasi absensi dan penggajian karyawan",
      "aplikasi HRIS payroll offline",
      "aplikasi payroll PPh 21 BPJS",
      "aplikasi inventaris kantor",
      "aplikasi kantor sekali bayar",
    ],
    h1: "Aplikasi Kantor Siap Pakai untuk Absensi Massal, Payroll & Inventaris",
    lead: "Percepat pekerjaan admin harian dengan input absensi hingga 500 karyawan sekaligus, koreksi cepat 50 orang dalam satu layar, audit kualitas otomatis, payroll PPh 21 & BPJS, HRIS, inventaris aset, dan pembukuan.",
    projectSlug: "absensi-penggajian",
    readyAppSlug: "absensi-penggajian",
    problemsTitle: "Masalah Operasional Kantor yang Diselesaikan",
    problems: [
      "Rekap kehadiran, koreksi keterlambatan, dan penugasan shift pengganti masih dicatat manual di banyak spreadsheet terpisah.",
      "Perhitungan lembur, PPh 21, dan potongan BPJS harus dicocokkan ulang setiap periode penggajian sehingga rawan salah hitung.",
      "Stok barang kantor, peminjaman aset, dan jadwal servis tidak terhubung dengan data kepegawaian maupun pembukuan.",
      "Biaya langganan HRIS berbasis jumlah karyawan terus membengkak seiring bertambahnya tim.",
    ],
    modulesTitle: "Modul Lengkap dalam Satu Aplikasi",
    modules: [
      {
        title: "Absensi QR Terenkripsi & Impor Massal",
        description:
          "Karyawan memindai QR terenkripsi, dan admin dapat mengimpor absensi manual hingga 500 karyawan sekaligus dalam satu proses.",
      },
      {
        title: "Koreksi Admin & Shift Pengganti (Backup)",
        description:
          "Koreksi data keterlambatan atau izin hingga 50 orang dalam satu form serta atur penugasan shift pengganti secara terstruktur.",
      },
      {
        title: "Audit Kualitas Absensi Otomatis",
        description:
          "Sistem memeriksa skor kesehatan data kehadiran dan menampilkan filter temuan sebelum data masuk ke perhitungan gaji.",
      },
      {
        title: "Payroll Lembur, PPh 21 TER & BPJS",
        description:
          "Perhitungan gaji otomatis mencakup aturan lembur berjenjang PP 35/2021, PPh 21 TER, serta komponen BPJS beserta ekspor Excel.",
      },
      {
        title: "HRIS & Inventaris Aset Kantor",
        description:
          "Kelola data kepegawaian, mutasi, peminjaman aset, jadwal servis, opname stok, serta pemantauan barang kedaluwarsa.",
      },
      {
        title: "Pembukuan Double-Entry",
        description:
          "Catat jurnal, buku besar, neraca saldo, dan tutup buku dari sumber data operasional yang sama, tetap jalan saat offline.",
      },
    ],
    comparisonTitle: "Aplikasi Siap Pakai vs Sistem Internal Kustom",
    comparisonNote:
      "Aplikasi Manajemen Perusahaan siap pakai cocok bagi bisnis yang ingin langsung merapikan absensi, payroll, HRIS, aset, dan pembukuan dengan biaya sekali bayar. Untuk perusahaan dengan alur produksi atau multi-divisi unik seperti maklon, kami juga merancang sistem internal kustom.",
    faq: [
      {
        question: "Apakah harga aplikasi kantor ini dihitung per karyawan tiap bulan?",
        answer:
          "Tidak. Harga promo awal yang tercantum adalah lisensi aplikasi saja dengan pembayaran sekali di depan, bukan langganan per karyawan.",
      },
      {
        question: "Apakah perhitungan payroll sudah mendukung PPh 21 dan BPJS?",
        answer:
          "Ya. Modul payroll mendukung perhitungan lembur berjenjang PP 35/2021, PPh 21 TER, dan potongan BPJS setelah data kehadiran lolos Audit Kualitas.",
      },
      {
        question: "Bagaimana jika admin perlu menginput banyak data absensi sekaligus?",
        answer:
          "Tersedia form Import Manual untuk menginput absensi hingga 500 karyawan sekaligus, serta tab Koreksi Admin hingga 50 karyawan dalam satu layar.",
      },
      {
        question: "Bisa dijalankan di komputer kantor tanpa internet stabil?",
        answer:
          "Bisa. Aplikasi mendukung mode offline-first di Web, Desktop (Windows, macOS, Linux), dan Android, lalu otomatis sinkron ketika online.",
      },
      {
        question: "Apakah tersedia pelatihan tim admin dan kustomisasi tambahan?",
        answer:
          "Ya. Pelatihan tim admin, migrasi data lama, atau penambahan fitur khusus tersedia sebagai layanan terpisah sesuai kebutuhan perusahaan Anda.",
      },
    ],
  },
  "jasa-pembuatan-website": {
    slug: "jasa-pembuatan-website",
    navLabel: "Jasa Pembuatan Website",
    sectionLabel: "Solusi / Jasa Website & Aplikasi",
    seoTitle: "Jasa Pembuatan Website & Aplikasi Murah, Transparan & Kustom",
    seoDescription:
      "Jasa pembuatan website landing page, web app, dan sistem internal kustom mulai dari biaya transparan di kalkulator. Kode & domain milik Anda sepenuhnya, bergaransi 30 hari.",
    keywords: [
      "jasa pembuatan website dan aplikasi murah",
      "jasa pembuatan website",
      "jasa buat web app kustom",
      "jasa pembuatan sistem internal kantor",
      "harga buat website landing page",
      "developer aplikasi bisnis indonesia",
    ],
    h1: "Jasa Pembuatan Website dan Aplikasi dengan Harga Transparan",
    lead: "Dari landing page untuk menjaring prospek hingga web app dan sistem operasional internal kustom. Hitung estimasi biayanya di kalkulator, tinjau tiap tahap lewat preview berkala, dan miliki kode serta domain sepenuhnya.",
    problemsTitle: "Mengapa Memilih Kemal Office Studio",
    problems: [
      "Estimasi biaya terbuka sejak awal melalui pilihan paket dan kalkulator spesifikasi, tanpa tebak-tebakan.",
      "Disusun agar mudah ditemukan di Google (SEO teknis, metadata, sitemap, structured data) dan nyaman dibuka di layar HP.",
      "Alur kerja terstruktur dalam empat tahap: Discovery & PRD, UI/UX & Prototipe, Pengembangan Iteratif, lalu Deploy & Serah Terima.",
      "Kode sumber dan domain diserahkan sepenuhnya kepada Anda setelah pelunasan, disertai garansi bebas bug 30 hari.",
    ],
    modulesTitle: "Cakupan Layanan yang Kami Kerjakan",
    modules: [
      {
        title: "Landing Page & Situs Profil Bisnis",
        description:
          "Halaman cepat dan responsif untuk memperkenalkan layanan, membangun kepercayaan, dan mengarahkan pengunjung langsung ke WhatsApp.",
      },
      {
        title: "Web App & MVP Dinamis",
        description:
          "Aplikasi web dengan database cloud untuk menyimpan, mengubah, dan mengelola data pengguna, lengkap dengan opsi pembayaran online atau dua bahasa.",
      },
      {
        title: "Sistem Internal & Dashboard Perusahaan",
        description:
          "Pengganti spreadsheet yang tersebar: login dengan hak akses per peran, pencatatan alur antar-divisi, serta ekspor laporan.",
      },
      {
        title: "Aplikasi Offline-First Multiplatform",
        description:
          "Satu aplikasi untuk Web, Desktop, dan Android dengan database lokal yang tetap bekerja saat koneksi internet terputus.",
      },
    ],
    comparisonTitle: "Butuh Lebih Hemat dan Langsung Pakai?",
    comparisonNote:
      "Selain pembuatan dari nol sesuai alur unik bisnis Anda, kami juga menyediakan aplikasi siap pakai untuk kebutuhan Manajemen Sekolah dan Manajemen Perusahaan dengan harga promo awal yang lebih terjangkau.",
    faq: [
      {
        question: "Berapa biaya minimal pembuatan website atau aplikasi?",
        answer:
          "Paket Starter untuk landing page statis mulai dari konfigurasi dasar di kalkulator. Anda dapat memilih ruang lingkup, tampilan, database, dan add-on langsung di halaman kalkulator untuk melihat estimasi awal.",
      },
      {
        question: "Berapa lama waktu pengerjaannya?",
        answer:
          "Timeline standar adalah 3 sampai 4 minggu, atau 1 sampai 2 minggu dengan Priority Sprint (biaya dikalikan 1,25). Durasi pasti ditetapkan bersama setelah sesi discovery sesuai ruang lingkup.",
      },
      {
        question: "Bagaimana sistem pembayarannya?",
        answer:
          "Pembayaran dilakukan dalam dua termin: DP 50% sebelum perancangan antarmuka dan arsitektur dimulai, lalu pelunasan 50% setelah versi uji (staging) Anda tinjau dan siap diserahterimakan.",
      },
      {
        question: "Siapa pemilik kode sumber dan domain setelah proyek selesai?",
        answer:
          "Anda. Setelah pelunasan, repositori kode dan domain diserahkan sepenuhnya kepada Anda.",
      },
      {
        question: "Apakah ada garansi setelah website atau aplikasi rilis?",
        answer:
          "Ya. Tersedia garansi bebas bug selama 30 hari kalender setelah serah terima untuk galat yang berasal dari ruang lingkup PRD yang disepakati.",
      },
    ],
  },
};

export const solutionList: Solution[] = [
  solutions["aplikasi-sekolah"],
  solutions["aplikasi-kantor"],
  solutions["jasa-pembuatan-website"],
];
