import type { StaticImageData } from "next/image";
import absensiCover from "@/media/absensi-penggajian/cover.webp";
import absensi1 from "@/media/absensi-penggajian/galeri-1.webp";
import absensi2 from "@/media/absensi-penggajian/galeri-2.webp";
import absensi3 from "@/media/absensi-penggajian/galeri-3.webp";
import absensi4 from "@/media/absensi-penggajian/galeri-4.webp";
import absensi5 from "@/media/absensi-penggajian/galeri-5.webp";
import maklonCover from "@/media/maklonos/cover.webp";
import maklon1 from "@/media/maklonos/galeri-1.webp";
import maklon2 from "@/media/maklonos/galeri-2.webp";
import maklon3 from "@/media/maklonos/galeri-3.webp";
import sekolahCover from "@/media/manajemen-sekolah/cover.webp";
import sekolah1 from "@/media/manajemen-sekolah/galeri-1.webp";
import sekolah2 from "@/media/manajemen-sekolah/galeri-2.webp";
import sekolah3 from "@/media/manajemen-sekolah/galeri-3.webp";
import sekolah4 from "@/media/manajemen-sekolah/galeri-4.webp";

export type ProjectCategory = "web-app" | "sistem-internal" | "landing-page";

// Gambar di src/media/<slug>/ dan di-import statis: ukuran & placeholder blur otomatis.
export interface Media {
  src: StaticImageData;
  alt: string;
}

export interface Project {
  slug: string;
  title: string;
  seoTitle?: string;
  seoDescription?: string;
  keywords?: string[];
  solutionHref?: string;
  tagline: string;
  category: ProjectCategory;
  summary: string; // 1–2 kalimat untuk kartu & drawer
  challenge: string;
  solution: string;
  result: string;
  metrics: { label: string; value: string }[]; // hanya angka yang bisa dipertanggungjawabkan
  techStack: string[];
  cover: Media;
  video?: { webm: string; mp4: string; poster: string };
  gallery: Media[];
  liveUrl?: string;
  featured: boolean;
  order: number;
  year: number;
  hook?: { question: string; answer: string };
  highlights?: string[];
}

export const categoryLabels: Record<ProjectCategory, string> = {
  "web-app": "Web App",
  "sistem-internal": "Sistem Internal",
  "landing-page": "Landing Page",
};

// PRD §5.3: rilis dengan 3–5 proyek.
// DRAF 2026-10-09: disusun dari PRD lokal & versi live. `result` dan `metrics` masih menunggu
// angka dampak nyata dari pemilik; yang ada sekarang hanya fakta yang bisa dicek.
// Screenshot dari demo live 2026-10-09, tanpa halaman yang memuat nama, kontak, atau foto orang.
export const projects: Project[] = [
  {
    slug: "manajemen-sekolah",
    title: "Manajemen Sekolah",
    seoTitle: "Aplikasi Manajemen Sekolah: Absensi QR, DAPODIK, SPP & Gaji",
    seoDescription:
      "Aplikasi sekolah siap pakai (sekali bayar, offline-first) untuk impor DAPODIK & Excel, absensi QR, presensi KBM, tagihan SPP, penggajian guru, dan situs PMB.",
    keywords: [
      "aplikasi sekolah",
      "aplikasi manajemen sekolah",
      "aplikasi absensi sekolah QR",
      "impor DAPODIK",
      "aplikasi tagihan SPP",
      "aplikasi sekolah sekali bayar",
    ],
    solutionHref: "/aplikasi-sekolah",
    tagline:
      "Absensi QR, presensi KBM, impor DAPODIK, tagihan SPP, penggajian, dan situs PMB dalam satu aplikasi",
    category: "sistem-internal",
    summary:
      "Sistem operasional sekolah siap pakai untuk mempercepat input data DAPODIK/Excel, absensi, tagihan SPP, dan penggajian, tetap jalan saat internet putus.",
    hook: {
      question: "Masih repot menginput data siswa dan mengoreksi rekap kehadiran satu per satu?",
      answer:
        "Aplikasi ini dirancang untuk mempercepat input massal dan koreksi data harian sekolah. Impor ratusan data peserta didik langsung dari DAPODIK atau Excel, catat presensi KBM serta tagihan SPP dalam satu layar, dan semua data langsung tersinkron saat internet kembali terhubung.",
    },
    highlights: [
      "Impor dan ekspor data peserta didik dari DAPODIK serta Excel tanpa ketik ulang",
      "Terminal QR absensi (kamera & pemindai USB/wireless) plus presensi KBM dengan deteksi anomali",
      "Manajemen tagihan SPP, keringanan, kuitansi, dan penggajian guru dalam satu sistem",
      "Tetap berjalan offline di Web, Desktop (Windows/macOS/Linux), dan Android",
    ],
    challenge:
      "Sekolah mengelola kehadiran guru dan siswa, nilai, inventaris, UKS, gaji, dan pendaftaran siswa baru di aplikasi dan spreadsheet yang terpisah. Koneksi internet di sekolah juga tidak selalu stabil.",
    solution:
      "Kami membangun satu aplikasi offline-first dengan database lokal yang tersinkron dua arah ke cloud. Modulnya mencakup impor dan ekspor data DAPODIK serta Excel, absensi QR, presensi kelas KBM, jurnal mengajar, leger dan nilai, tagihan SPP, bimbingan konseling, inventaris, UKS, penggajian, notifikasi WhatsApp, serta CMS untuk situs publik dan pendaftaran siswa baru (PMB). Hak akses diatur per peran, login mendukung 2FA.",
    result:
      "Satu basis kode berjalan di Web, Desktop (Windows/macOS/Linux), dan Android, dengan situs PMB publik yang kontennya dikelola langsung dari aplikasi.",
    metrics: [
      { label: "Platform dari satu basis kode", value: "3" },
      { label: "Halaman kerja", value: "29" },
    ],
    techStack: ["Next.js", "Tauri v2", "Rust", "SQLite", "Turso", "TypeScript"],
    cover: {
      src: sekolahCover,
      alt: "Dashboard Manajemen Sekolah dengan ringkasan kehadiran, proporsi, dan tren mingguan",
    },
    gallery: [
      {
        src: sekolah1,
        alt: "Direktori peserta didik dengan fitur impor dan ekspor DAPODIK serta Excel",
      },
      {
        src: sekolah2,
        alt: "Input presensi KBM per jam pelajaran dengan deteksi anomali kehadiran",
      },
      {
        src: sekolah3,
        alt: "Terminal absensi QR dengan kamera otomatis dan pemindai USB atau wireless",
      },
      {
        src: sekolah4,
        alt: "Modul tagihan siswa untuk memantau pembayaran dan tunggakan SPP",
      },
    ],
    liveUrl: "https://page-sch-kos.vercel.app",
    featured: true,
    order: 1,
    year: 2026,
  },
  {
    slug: "absensi-penggajian",
    title: "Manajemen Perusahaan",
    seoTitle: "Aplikasi Kantor & Absensi Karyawan: Payroll PPh 21, HRIS & Aset",
    seoDescription:
      "Aplikasi kantor siap pakai (sekali bayar, offline-first) untuk input absensi 500 karyawan, koreksi cepat, payroll PPh 21 & BPJS, HRIS, inventaris, dan pembukuan.",
    keywords: [
      "aplikasi kantor",
      "aplikasi absensi karyawan",
      "aplikasi penggajian payroll",
      "aplikasi HRIS offline",
      "payroll PPh 21 BPJS",
      "aplikasi kantor sekali bayar",
    ],
    solutionHref: "/aplikasi-kantor",
    tagline:
      "Input & koreksi absensi massal, audit kualitas, payroll, HRIS, inventaris, dan pembukuan dalam satu aplikasi",
    category: "sistem-internal",
    summary:
      "Aplikasi operasional perusahaan siap pakai yang mempercepat input absensi massal, koreksi admin, payroll PPh 21 & BPJS, hingga kontrol inventaris dan pembukuan.",
    hook: {
      question: "Capek menginput dan mengoreksi data absensi karyawan satu per satu?",
      answer:
        "Dirancang untuk mempercepat pekerjaan admin harian. Input absensi manual hingga 500 karyawan sekaligus, koreksi data 50 orang dalam satu form, atur penugasan shift pengganti (backup), dan jalankan audit kualitas otomatis sebelum masuk ke perhitungan gaji.",
    },
    highlights: [
      "Input absensi manual hingga 500 karyawan sekaligus dan koreksi admin hingga 50 orang dalam satu layar",
      "Penugasan shift pengganti (backup) serta audit kualitas absensi otomatis sebelum penggajian",
      "Payroll lengkap dengan lembur berjenjang PP 35/2021, PPh 21 TER, dan BPJS",
      "Dilengkapi modul HRIS kepegawaian, inventaris aset, dan pembukuan dasar dalam satu aplikasi offline-first",
    ],
    challenge:
      "Rekap kehadiran, koreksi keterlambatan, pengelolaan stok kantor, hingga pembukuan dasar sering tersebar di banyak spreadsheet terpisah. Perhitungan lembur, PPh 21, dan BPJS harus dicocokkan manual setiap periode, sehingga rawan salah dan memakan waktu.",
    solution:
      "Kami menyatukan operasional harian dalam satu sistem offline-first: karyawan absen memindai QR terenkripsi, admin dapat menginput absensi massal hingga 500 orang, melakukan koreksi cepat hingga 50 karyawan, menugaskan shift backup, dan memeriksa skor lewat Audit Kualitas. Data mengalir ke payroll (PP 35/2021, PPh 21 TER, BPJS), HRIS, inventaris aset (mutasi, servis, opname, kedaluwarsa), dan pembukuan double-entry.",
    result:
      "Seluruh alur dari input dan koreksi kehadiran sampai payroll, HRIS, inventaris, dan pembukuan berjalan dari satu sumber data di Web, Desktop, dan Android.",
    metrics: [
      { label: "Platform dari satu basis kode", value: "3" },
      { label: "Impor absensi per proses", value: "500" },
    ],
    techStack: ["Next.js", "Tauri v2", "Rust", "SQLite", "Turso", "TypeScript"],
    cover: {
      src: absensiCover,
      alt: "Operasional absensi mode gelap dengan tab Koreksi Admin, Penugasan Backup, dan Import Manual",
    },
    gallery: [
      {
        src: absensi1,
        alt: "Form Import Manual untuk menginput absensi hingga 500 karyawan sekaligus",
      },
      {
        src: absensi2,
        alt: "Audit Kualitas Absensi otomatis dengan skor kesehatan data dan filter temuan",
      },
      {
        src: absensi3,
        alt: "Modul Inventaris Aset untuk memantau stok, kedaluwarsa, peminjaman, dan opname",
      },
      {
        src: absensi4,
        alt: "Modul Pembukuan dengan jurnal, buku besar, neraca saldo, dan tutup buku",
      },
      {
        src: absensi5,
        alt: "Dashboard Manajemen Perusahaan dengan rekap kehadiran dan ekspor Excel",
      },
    ],
    featured: false,
    order: 2,
    year: 2026,
  },
  {
    // Nama produk belum final (lihat catatan di chat 2026-10-09).
    slug: "maklonos",
    title: "MaklonOS",
    seoTitle: "MaklonOS: Sistem Operasi & Aplikasi Internal Perusahaan Maklon",
    seoDescription:
      "Studi kasus pembuatan aplikasi internal kustom untuk perusahaan maklon: CRM, tiket sampel RnD, kalkulator HPP, finance, produksi, dan notifikasi Telegram.",
    keywords: [
      "aplikasi perusahaan maklon",
      "sistem internal perusahaan",
      "aplikasi operasional kustom",
      "jasa buat aplikasi kantor",
    ],
    tagline: "Sistem operasi perusahaan maklon, dari lead sampai barang terkirim",
    category: "sistem-internal",
    summary:
      "Menggantikan belasan Google Sheets dan Form di perusahaan maklon dengan satu alur kerja untuk sembilan divisi.",
    challenge:
      "Perusahaan maklon kosmetik dan pangan menjalankan seluruh siklus order di belasan spreadsheet: satu sheet per CS, salinan database klien 43 kolom, antrean sampel RnD, antrean desain, dan data uang masuk. Klien yang sama diketik ulang di banyak tempat, urutan proses tidak ditegakkan, dan semuanya berhenti saat internet mati.",
    solution:
      "Kami merancang satu database dengan alur yang ditegakkan sistem untuk CS, CRM, RnD, Desain, Finance, Legal, PPIC, Produksi, dan Logistik: tiket sampel dengan kuota revisi, kalkulator HPP dan margin, invoice PDF dengan cicilan, gerbang DP sebelum pendaftaran BPOM, dan gerbang pelunasan sebelum pengiriman. Setiap divisi menerima notifikasi lewat grup Telegram, dan aplikasi tetap bisa dipakai offline.",
    result:
      "Tahap pertama (CS & CRM) sudah berjalan, disusul modul RnD, Finance, dan Desain. Data lama bisa diimpor dari CSV.",
    metrics: [{ label: "Divisi dalam satu alur", value: "9" }],
    techStack: ["Next.js", "Tauri v2", "Rust", "SQLite", "Turso", "Telegram Bot API"],
    cover: { src: maklonCover, alt: "Pipeline lead dan klien dengan segmentasi Hot, Warm, Cold" },
    gallery: [
      { src: maklon1, alt: "Antrean tiket sampel untuk RnD dan Finance" },
      { src: maklon2, alt: "Log audit perubahan klien dan tiket sampel" },
      { src: maklon3, alt: "Pengaturan database, 2FA, dan kode pemulihan" },
    ],
    featured: false,
    order: 3,
    year: 2026,
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
