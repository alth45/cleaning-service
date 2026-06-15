export interface Service {
  name: string;
  desc: string;
  icon: string;
  bgColor: string;
  iconColor: string;
  price: string;
  unit: string;
}

export interface Why {
  title: string;
  desc: string;
}

export interface Package {
  name: string;
  jp: string;
  price: string;
  period: string;
  featured: boolean;
  badge: string;
  btn: string;
  slug: string;
  features: string[];
}

export interface ProcessStep {
  icon: string;
  name: string;
  desc: string;
}

export interface Testimonial {
  text: string;
  name: string;
  role: string;
  avatar: string;
}

export const services: Service[] = [
  {
    name: "Deep Cleaning",
    desc: "Pembersihan menyeluruh dari langit-langit hingga lantai, menyentuh setiap sudut yang terabaikan.",
    icon: "broom",
    bgColor: "rgba(201,169,110,0.12)",
    iconColor: "#c9a96e",
    price: "350K",
    unit: "/ sesi",
  },
  {
    name: "Office Cleaning",
    desc: "Ruang kerja yang bersih meningkatkan produktivitas. Kami jaga kebersihan kantor Anda secara berkala.",
    icon: "building",
    bgColor: "rgba(125,154,110,0.12)",
    iconColor: "#5a7a4a",
    price: "500K",
    unit: "/ bulan",
  },
  {
    name: "AC Service & Cuci",
    desc: "Perawatan AC rutin agar udara tetap sejuk dan bersih. Termasuk cuci filter dan pengecekan freon.",
    icon: "snowflake",
    bgColor: "rgba(143,168,200,0.12)",
    iconColor: "#8fa8c8",
    price: "150K",
    unit: "/ unit",
  },
  {
    name: "Sofa & Karpet",
    desc: "Deep cleaning sofa dan karpet dengan teknologi steam extraction, menghilangkan noda dan bakteri.",
    icon: "sofa",
    bgColor: "rgba(212,160,160,0.12)",
    iconColor: "#d4a0a0",
    price: "200K",
    unit: "/ unit",
  },
  {
    name: "Moving Clean",
    desc: "Bersih-bersih sebelum pindah masuk atau setelah pindah keluar. Ruangan siap huni dalam hitungan jam.",
    icon: "truck",
    bgColor: "rgba(201,169,110,0.12)",
    iconColor: "#c9a96e",
    price: "800K",
    unit: "/ sesi",
  },
  {
    name: "Disinfection",
    desc: "Sterilisasi ruangan dengan bahan aman dan efektif, melindungi keluarga dari kuman dan virus.",
    icon: "shield",
    bgColor: "rgba(125,154,110,0.12)",
    iconColor: "#5a7a4a",
    price: "400K",
    unit: "/ sesi",
  },
];

export const whys: Why[] = [
  {
    title: "Perbaikan Berkelanjutan",
    desc: "Kami selalu mengevaluasi dan meningkatkan kualitas layanan di setiap kunjungan untuk hasil yang lebih baik.",
  },
  {
    title: "Tim Terlatih & Bersertifikat",
    desc: "Staff kami menjalani pelatihan intensif dan tersertifikasi, memastikan presisi dan konsistensi di setiap pekerjaan.",
  },
  {
    title: "Produk Ramah Lingkungan",
    desc: "Kami hanya menggunakan produk pembersih yang ramah lingkungan dan aman untuk anak-anak serta hewan peliharaan.",
  },
  {
    title: "Garansi 100%",
    desc: "Jika hasil tidak sesuai ekspektasi, kami akan mengulanginya tanpa biaya tambahan. Kepuasan Anda adalah prioritas.",
  },
];

export const packages: Package[] = [
  {
    name: "Basic",
    jp: "Paket Dasar",
    price: "350K",
    period: "sesi",
    featured: false,
    badge: "",
    btn: "Pilih Basic",
    slug: "basic",
    features: [
      "Cleaning 1 lantai rumah",
      "Vakum & pel lantai",
      "Pembersihan permukaan",
      "Sampah dibersihkan",
      "Garansi kepuasan",
    ],
  },
  {
    name: "Medium",
    jp: "Paket Menengah",
    price: "750K",
    period: "sesi",
    featured: true,
    badge: "Paling Populer",
    btn: "Pilih Medium",
    slug: "medium",
    features: [
      "Semua fitur Basic",
      "Deep cleaning kamar mandi",
      "Cuci karpet 1 area",
      "Pembersihan kitchen set",
      "Disinfectan ruangan",
      "Garansi kepuasan",
    ],
  },
  {
    name: "Premium",
    jp: "Paket Premium",
    price: "1.2M",
    period: "sesi",
    featured: false,
    badge: "",
    btn: "Pilih Premium",
    slug: "premium",
    features: [
      "Semua fitur Medium",
      "Full deep cleaning seluruh rumah",
      "Cuci sofa 1 unit",
      "AC service 2 unit",
      "Disinfection menyeluruh",
      "Priority scheduling",
      "Garansi kepuasan premium",
    ],
  },
];

export const processSteps: ProcessStep[] = [
  {
    icon: "message",
    name: "Konsultasi",
    desc: "Diskusikan kebutuhan Anda dengan tim kami melalui WhatsApp atau telepon.",
  },
  {
    icon: "clipboard",
    name: "Penilaian",
    desc: "Kami survei lokasi dan berikan estimasi harga yang transparan tanpa biaya tersembunyi.",
  },
  {
    icon: "broom",
    name: "Pengerjaan",
    desc: "Tim profesional kami datang sesuai jadwal dan bekerja dengan standar kualitas tinggi.",
  },
  {
    icon: "check",
    name: "Inspeksi",
    desc: "Quality check bersama Anda. Jika belum puas, kami perbaiki tanpa biaya tambahan.",
  },
];

export const testimonials: Testimonial[] = [
  {
    text: "Sudah 2 tahun langganan Kiyome untuk cleaning kantor. Hasilnya selalu konsisten dan staff-nya sangat sopan. Recommended banget!",
    name: "Rina Wijaya",
    role: "Office Manager, PT Satu Indonesia",
    avatar: "RW",
  },
  {
    text: "Deep cleaning rumah saya benar-benar seperti baru. Sudut-sudut yang biasanya terlewat jadi bersih sempurna. Worth every penny!",
    name: "Ahmad Fauzi",
    role: "Homeowner, Bintaro",
    avatar: "AF",
  },
  {
    text: "Paket Yuki yang saya pilih untuk moving clean. Rumah baru langsung siap huni dalam 1 hari. Terima kasih Kiyome!",
    name: "Sari Tanaka",
    role: "Homeowner, BSD City",
    avatar: "ST",
  },
];

export const navLinks = [
  { label: "Layanan", href: "#layanan" },
  { label: "Keunggulan", href: "#keunggulan" },
  { label: "Paket", href: "#paket" },
  { label: "Proses", href: "#proses" },
  { label: "Testimoni", href: "#testimoni" },
];
