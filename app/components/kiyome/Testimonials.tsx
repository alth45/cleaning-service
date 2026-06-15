"use client";

import { Star } from "lucide-react";
import { testimonials } from "@/data/siteData";

export default function Testimonials() {
    return (
        <section className="section bg-pearl" id="testimoni">
            <div className="section-inner">
                <div className="section-header reveal">
                    <div className="section-label">Testimoni</div>
                    <h2 className="section-title">
                        Kata Mereka
                        <br />
                        Tentang AMR
                    </h2>
                    <p className="section-desc">
                        Kepuasan klien adalah prioritas utama kami. Berikut cerita mereka
                        setelah merasakan layanan Kiyome.
                    </p>
                </div>

                <div className="testimonials-grid">
                    {testimonials.map((t, i) => (
                        <div
                            key={i}
                            className="testimonial-card reveal"
                            style={{ transitionDelay: `${i * 0.1}s` }}
                        >
                            <div className="testimonial-stars">
                                {Array.from({ length: 5 }).map((_, s) => (
                                    <Star key={s} size={14} fill="currentColor" />
                                ))}
                            </div>
                            <div className="testimonial-text">&ldquo;{t.text}&rdquo;</div>
                            <div className="testimonial-author">
                                <div className="testimonial-avatar">{t.avatar}</div>
                                <div>
                                    <div className="testimonial-name">{t.name}</div>
                                    <div className="testimonial-role">{t.role}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
