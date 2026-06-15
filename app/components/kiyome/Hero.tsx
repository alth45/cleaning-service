"use client";

import { Sparkles, CalendarCheck, Eye, Leaf, ShieldCheck } from "lucide-react";

export default function Hero() {
    return (
        <section className="hero">
            <div className="kanji-watermark">清</div>
            <div className="hero-inner">
                <div className="hero-content">
                    <div className="hero-tag">
                        <Sparkles size={12} />
                        Jasa Cleaning Profesional
                    </div>
                    <h1 className="hero-title">
                        Bersih Sempurna,
                        <br />
                        Dengan Sentuhan <span className="highlight">Pro Lokal</span>
                    </h1>
                    <p className="hero-desc">
                        Rumah bersih itu bukan soal estetika doang, tapi juga mood booster.
                        Tim kami urus debu, AC kotor, Kerak di lantai, dan berbagai macam property dirumah
                        ataupun dikantor
                    </p>
                    <div className="hero-actions">
                        <a href="#paket" className="btn-primary">
                            <CalendarCheck size={18} />
                            Pilih Paket
                        </a>
                        <a href="#layanan" className="btn-outline">
                            <Eye size={18} />
                            Lihat Layanan
                        </a>
                    </div>
                </div>

                <div className="hero-visual">
                    <div className="hero-deco-circle" />
                    <div className="hero-card-main">
                        <div className="card-kanji">AMR</div>
                        <div className="card-sub">PURIFICATION</div>
                        <div className="hero-stats">
                            <div className="stat-item">
                                <div className="stat-number">2K+</div>
                                <div className="stat-label">Klien Puas</div>
                            </div>
                            <div className="stat-item">
                                <div className="stat-number">4.9</div>
                                <div className="stat-label">Rating ★</div>
                            </div>
                            <div className="stat-item">
                                <div className="stat-number">6+</div>
                                <div className="stat-label">Tahun</div>
                            </div>
                            <div className="stat-item">
                                <div className="stat-number">100%</div>
                                <div className="stat-label">Garansi</div>
                            </div>
                        </div>
                    </div>
                    <div className="float-card float-card-1">
                        <div className="float-icon" style={{ background: "var(--matcha)" }}>
                            <Leaf size={16} />
                        </div>
                        <div className="float-text">
                            Eco-Friendly
                            <span>Produk ramah lingkungan</span>
                        </div>
                    </div>
                    <div className="float-card float-card-2">
                        <div className="float-icon" style={{ background: "var(--sakura)" }}>
                            <ShieldCheck size={16} />
                        </div>
                        <div className="float-text">
                            Terjamin
                            <span>Staff terlatih & terverifikasi</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
