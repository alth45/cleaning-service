<div align="center">
  <br />
  <h1>AMR — 清め <em>Kiyome</em></h1>
  <p><strong>Jasa Cleaning Profesional — Standar Kebersihan Jepang</strong></p>
  <p>
    <a href="#tentang">Tentang</a> •
    <a href="#fitur">Fitur</a> •
    <a href="#tech-stack">Tech Stack</a> •
    <a href="#memulai">Memulai</a> •
    <a href="#struktur-project">Struktur</a>
  </p>
  <br />
</div>

---

## 🧹 Tentang

**AMR (Kiyome)** adalah platform layanan kebersihan profesional yang
mengusung standar ketelitian ala Jepang — presisi, detail, dan konsisten
di setiap sudut ruangan. Dibangun dengan pendekatan modern dan estetika
minimalis Jepang yang hangat.

Melayani berbagai kebutuhan:

| Layanan              | Harga     |
| -------------------- | --------- |
| Deep Cleaning        | 350K/sesi |
| Office Cleaning      | 500K/bln  |
| AC Service & Cuci    | 150K/unit |
| Sofa & Karpet        | 200K/unit |
| Moving Clean         | 800K/sesi |
| Disinfection         | 400K/sesi |

## ✨ Fitur

- **Navigasi responsif** — Scroll-spy aktif, mobile-friendly
- **Hero animatif** — watermark kanji '清', floating cards, statistik
- **Layanan interaktif** — Card dengan ikon, warna, dan harga
- **Masonry Gallery** — Grid otomatis berputar 4 layout variasi
- **Paket harga** — Basic / Medium / Premium dengan badge populer
- **Timeline proses** — Konsultasi → Penilaian → Pengerjaan → Inspeksi
- **Testimonial** — Slider dengan avatar
- **WhatsApp Float** — Tombol chat langsung
- **Scroll Reveal** — Animasi muncul saat scroll

## 🛠 Tech Stack

| Bagian          | Teknologi                                              |
| --------------- | ------------------------------------------------------ |
| **Framework**   | [Next.js](https://nextjs.org/) 16 + React 19           |
| **Bahasa**      | TypeScript                                             |
| **Styling**     | [Tailwind CSS](https://tailwindcss.com/) v4            |
| **Animasi**     | [Framer Motion](https://www.framer.com/motion/) 12     |
| **Ikon**        | [Lucide React](https://lucide.dev/)                    |
| **Font**        | Inter + [Noto Sans JP](https://fonts.google.com/noto/specimen/Noto+Sans+JP) |
| **Lainnya**     | Embla Carousel, Radix UI, Sonner, React Hook Form      |

## 🚀 Memulai

```bash
# Clone repositori
git clone https://github.com/alth45/cleaning-service.git
cd cleaning-service

# Install dependencies
npm install

# Jalankan development server
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

### Build untuk production

```bash
npm run build
npm start
```

## 📁 Struktur Project

```
app/
├── components/
│   └── kiyome/          # Komponen UI utama
│       ├── Navbar.tsx
│       ├── Hero.tsx
│       ├── Services.tsx
│       ├── WhyChooseUs.tsx
│       ├── Gallery.tsx
│       ├── Pricing.tsx
│       ├── Process.tsx
│       ├── Testimonials.tsx
│       ├── CTA.tsx
│       ├── Footer.tsx
│       ├── PackageOrderForm.tsx
│       └── WhatsAppFloat.tsx
├── data/                 # Data & tipe statis
│   ├── siteData.ts
│   ├── galleryItems.ts
│   └── layoutPresets.ts
├── hooks/                # Custom hooks
│   └── useScrollReveal.ts
├── lib/                  # Utilitas
│   ├── db.ts
│   └── utils.ts
├── globals.css           # Global styles & CSS vars
├── layout.tsx
└── page.tsx
```

## 🎨 Desain & Tema

- **Warna utama**: Emas/ocre (`#c9a96e`), matcha hijau (`#5a7a4a`), sakura pink (`#d4a0a0`)
- **Font**: Inter untuk latin, Noto Sans JP untuk aksen Jepang
- **Estetika**: Minimalis Jepang modern — bersih, hangat, elegan
- **CSS Variables** di `globals.css` untuk konsistensi tema

## 📄 Lisensi

Hak cipta © 2025 — Proyek internal.

## Deploy on Vercel

Cara termudah untuk mendeploy aplikasi Next.js adalah menggunakan
[Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme).

Lihat dokumentasi [Next.js deployment](https://nextjs.org/docs/app/building-your-application/deploying) untuk detail lebih lanjut.
