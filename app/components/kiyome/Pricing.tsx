"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import { packages } from "@/data/siteData";

export default function Pricing() {
  return (
    <section className="section bg-pearl" id="paket">
      <div className="section-inner">
        <div className="section-header reveal">
          <div className="section-label">Paket Layanan</div>
          <h2 className="section-title">
            Pilih Paket Terbaik
            <br />
            untuk Ruangan Anda
          </h2>
          <p className="section-desc">
            Tersedia berbagai pilihan paket yang bisa disesuaikan dengan
            kebutuhan dan budget Anda. Semua paket termasuk garansi kepuasan.
          </p>
        </div>

        <div className="pricing-grid">
          {packages.map((pkg, i) => (
            <div
              key={i}
              className={`pricing-card reveal ${pkg.featured ? "featured" : ""}`}
              style={{ transitionDelay: `${i * 0.12}s` }}
            >
              {pkg.featured && pkg.badge && (
                <div className="pricing-badge">{pkg.badge}</div>
              )}
              <div className="pricing-name">{pkg.name}</div>
              <div className="pricing-jp">{pkg.jp}</div>
              <div className="pricing-amount">
                <span className="pricing-currency">Rp</span>
                <span className="pricing-value">{pkg.price}</span>
                <span className="pricing-period">/ {pkg.period}</span>
              </div>
              <ul className="pricing-features">
                {pkg.features.map((f, fi) => (
                  <li key={fi}>
                    <span
                      className="check"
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
              <Link href={`/paket/${pkg.slug}`} className="pricing-btn">
                {pkg.btn}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
