"use client";

import {
    MapPin,
    Phone,
    Mail,
    Clock,
    // Instagram,
    // Youtube,
    // Linkedin,
} from "lucide-react";

import { FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa";

function TikTokIcon({ size = 16 }: { size?: number }) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 0010.86 4.48v-7.1a8.16 8.16 0 005.58 2.18V11.2a4.85 4.85 0 01-3.58-1.52 4.83 4.83 0 01-1.25-3.28h3.45v.29z" />
        </svg>
    );
}

const serviceLinks = [
    "Deep Cleaning",
    "Office Cleaning",
    "AC Service",
    "Sofa & Karpet",
    "Moving Clean",
];

const companyLinks = ["Tentang Kami", "Tim Kami", "Karir", "Blog"];

const contactLinks = [
    { icon: MapPin, text: "Jakarta Selatan", href: "#" },
    { icon: Phone, text: "0812-3456-7890", href: "tel:+6281234567890" },
    { icon: Mail, text: "hello@kiyome.id", href: "mailto:hello@kiyome.id" },
    { icon: Clock, text: "Sen-Sab, 08:00-20:00", href: "#" },
];

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-inner">
                <div className="footer-grid">
                    <div>
                        <a
                            href="#"
                            className="nav-brand"
                            style={{ marginBottom: "0.5rem", display: "inline-flex" }}
                        >
                            <div className="nav-brand-icon">清</div>
                            <div>
                                <span className="nav-brand-text" style={{ color: "var(--cream)" }}>
                                    AMR
                                </span>
                                <span className="nav-brand-sub">Cleaning Service</span>
                            </div>
                        </a>
                        <p className="footer-brand-desc">
                            Menghadirkan filosofi kebersihan Jepang dengan layanan profesional
                            dan terpercaya untuk setiap ruangan Anda.
                        </p>
                    </div>
                    <div>
                        <div className="footer-title">Layanan</div>
                        <ul className="footer-links">
                            {serviceLinks.map((link) => (
                                <li key={link}>
                                    <a href="#">{link}</a>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <div className="footer-title">Perusahaan</div>
                        <ul className="footer-links">
                            {companyLinks.map((link) => (
                                <li key={link}>
                                    <a href="#">{link}</a>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <div className="footer-title">Kontak</div>
                        <ul className="footer-links">
                            {contactLinks.map((item) => (
                                <li key={item.text}>
                                    <a href={item.href}>
                                        <item.icon size={14} style={{ width: 16, display: "inline" }} />
                                        {" "}{item.text}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
                <div className="footer-bottom">
                    <div className="footer-copy">
                        &copy; 2026 AMR Cleaning Service. All rights reserved.
                    </div>
                    <div className="footer-socials">
                        <a href="#" aria-label="Instagram">
                            <FaInstagram size={14} />
                        </a>
                        <a href="#" aria-label="TikTok">
                            <TikTokIcon size={14} />
                        </a>
                        <a href="#" aria-label="YouTube">
                            <FaYoutube size={14} />
                        </a>
                        <a href="#" aria-label="LinkedIn">
                            <FaLinkedin size={14} />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
