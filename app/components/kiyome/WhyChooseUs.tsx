"use client";

import { whys } from "@/data/siteData";

export default function WhyChooseUs() {
  return (
    <section className="section why-section" id="keunggulan">
      <div className="kanji-watermark">和</div>
      <div className="section-inner">
        <div className="section-header reveal">
          <div className="section-label">Mengapa AMR?</div>
          <h2 className="section-title">
            Standar Kebersihan
            <br />
            Profesional & Terpercaya
          </h2>
          <p className="section-desc">
            Kami tidak hanya membersihkan — kami menghadirkan kebersihan
            maksimal dengan mengutamakan detail, ketelitian, dan
            kepuasan pelanggan di setiap pengerjaan.
          </p>
        </div>

        <div className="why-grid">
          {whys.map((w, i) => (
            <div
              key={i}
              className="why-card reveal"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="why-card-number">
                {String(i + 1).padStart(2, "0")}
              </div>
              <div className="why-card-title">{w.title}</div>
              <div className="why-card-desc">{w.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
