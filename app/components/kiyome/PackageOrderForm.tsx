"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, User, Phone, Mail, MapPin, Calendar, FileText, Clock, Shield } from "lucide-react";
import { packages, type Package } from "@/data/siteData";

interface PackageOrderFormProps {
  slug: string;
}

export default function PackageOrderForm({ slug }: PackageOrderFormProps) {
  const pkg = packages.find((p) => p.slug === slug);

  const [form, setForm] = useState({
    nama: "",
    telepon: "",
    email: "",
    alamat: "",
    tanggal: "",
    waktu: "",
    catatan: "",
  });

  const [submitted, setSubmitted] = useState(false);

  if (!pkg) {
    return (
      <div className="order-page">
        <div className="order-container">
          <div className="order-not-found">
            <h2>Paket Tidak Ditemukan</h2>
            <p>Paket yang Anda cari tidak tersedia.</p>
            <Link href="/#paket" className="order-back-btn">
              <ArrowLeft size={16} />
              Kembali ke Paket
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const message = `Halo Kiyome! Saya ingin memesan paket *${pkg.name}*.\n\n` +
      `*Detail Pemesan:*\n` +
      `Nama: ${form.nama}\n` +
      `Telepon: ${form.telepon}\n` +
      `Email: ${form.email}\n` +
      `Alamat: ${form.alamat}\n` +
      `Tanggal: ${form.tanggal}\n` +
      `Waktu: ${form.waktu}\n` +
      `Catatan: ${form.catatan || "-"}\n\n` +
      `*Paket:* ${pkg.name} - Rp ${pkg.price}/${pkg.period}`;

    const waUrl = `https://wa.me/6281234567890?text=${encodeURIComponent(message)}`;
    window.open(waUrl, "_blank");
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="order-page">
        <div className="order-container">
          <div className="order-success">
            <div className="order-success-icon">
              <Check size={32} />
            </div>
            <h2>Pemesanan Berhasil Dikirim!</h2>
            <p>
              Terima kasih telah memilih paket {pkg.name}. Tim kami akan segera
              menghubungi Anda melalui WhatsApp untuk konfirmasi jadwal.
            </p>
            <div className="order-success-actions">
              <Link href="/#paket" className="order-back-btn">
                <ArrowLeft size={16} />
                Kembali ke Beranda
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="order-page">
      <div className="order-container">
        {/* Back button */}
        <Link href="/#paket" className="order-back-link">
          <ArrowLeft size={16} />
          Kembali ke Paket
        </Link>

        <div className="order-layout">
          {/* Form Section */}
          <div className="order-form-section">
            <div className="order-form-header">
              <h1>Formulir Pemesanan</h1>
              <p>Lengkapi data di bawah untuk memesan paket {pkg.name}</p>
            </div>

            <form className="order-form" onSubmit={handleSubmit}>
              <div className="order-form-row">
                <div className="order-field">
                  <label htmlFor="nama">
                    <User size={14} />
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    id="nama"
                    name="nama"
                    placeholder="Masukkan nama lengkap"
                    value={form.nama}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="order-field">
                  <label htmlFor="telepon">
                    <Phone size={14} />
                    No. Telepon / WhatsApp
                  </label>
                  <input
                    type="tel"
                    id="telepon"
                    name="telepon"
                    placeholder="08xxxxxxxxxx"
                    value={form.telepon}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="order-field">
                <label htmlFor="email">
                  <Mail size={14} />
                  Email (opsional)
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="contoh@email.com"
                  value={form.email}
                  onChange={handleChange}
                />
              </div>

              <div className="order-field">
                <label htmlFor="alamat">
                  <MapPin size={14} />
                  Alamat Lengkap
                </label>
                <input
                  type="text"
                  id="alamat"
                  name="alamat"
                  placeholder="Jl. Contoh No. 123, Kota, Kecamatan"
                  value={form.alamat}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="order-form-row">
                <div className="order-field">
                  <label htmlFor="tanggal">
                    <Calendar size={14} />
                    Tanggal Pengerjaan
                  </label>
                  <input
                    type="date"
                    id="tanggal"
                    name="tanggal"
                    value={form.tanggal}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="order-field">
                  <label htmlFor="waktu">
                    <Clock size={14} />
                    Waktu Preferensi
                  </label>
                  <select
                    id="waktu"
                    name="waktu"
                    value={form.waktu}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Pilih waktu</option>
                    <option value="08:00">08:00 - 10:00</option>
                    <option value="10:00">10:00 - 12:00</option>
                    <option value="13:00">13:00 - 15:00</option>
                    <option value="15:00">15:00 - 17:00</option>
                  </select>
                </div>
              </div>

              <div className="order-field">
                <label htmlFor="catatan">
                  <FileText size={14} />
                  Catatan Tambahan (opsional)
                </label>
                <textarea
                  id="catatan"
                  name="catatan"
                  rows={3}
                  placeholder="Contoh: rumah 2 lantai, ada hewan peliharaan, area yang perlu diperhatikan khusus..."
                  value={form.catatan}
                  onChange={handleChange}
                />
              </div>

              <button type="submit" className="order-submit-btn">
                Pesan via WhatsApp
              </button>
            </form>
          </div>

          {/* Package Summary Sidebar */}
          <div className="order-sidebar">
            <div className={`order-summary-card ${pkg.featured ? "featured" : ""}`}>
              {pkg.featured && pkg.badge && (
                <div className="order-summary-badge">{pkg.badge}</div>
              )}

              <div className="order-summary-pkg">
                <span className="order-summary-name">{pkg.name}</span>
                <span className="order-summary-jp">{pkg.jp}</span>
              </div>

              <div className="order-summary-price">
                <span className="order-summary-currency">Rp</span>
                <span className="order-summary-value">{pkg.price}</span>
                <span className="order-summary-period">/ {pkg.period}</span>
              </div>

              <div className="order-summary-divider" />

              <ul className="order-summary-features">
                {pkg.features.map((f, i) => (
                  <li key={i}>
                    <span
                      className="order-check"
                      style={{
                        background: pkg.featured ? "var(--gold)" : "var(--pearl)",
                        color: pkg.featured ? "white" : "var(--gold)",
                      }}
                    >
                      <Check size={10} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              <div className="order-summary-guarantee">
                <Shield size={16} />
                <span>Garansi 100% kepuasan — jika belum puas, kami perbaiki gratis</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
