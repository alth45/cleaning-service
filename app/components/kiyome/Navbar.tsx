"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/data/siteData";

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            <nav className={`navbar ${isScrolled ? "scrolled" : ""}`}>
                <a href="#" className="nav-brand">
                    <div className="nav-brand-icon">A</div>
                    <div>
                        <span className="nav-brand-text">AMR</span>
                        <span className="nav-brand-sub">Cleaning Service</span>
                    </div>
                </a>
                <ul className="nav-links">
                    {navLinks.map((link) => (
                        <li key={link.href}>
                            <a href={link.href}>{link.label}</a>
                        </li>
                    ))}
                    <li>
                        <a href="#kontak" className="nav-cta">
                            Hubungi Kami
                        </a>
                    </li>
                </ul>
                <button
                    className="hamburger"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    aria-label="Toggle menu"
                >
                    {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
            </nav>

            <div className={`mobile-menu ${mobileMenuOpen ? "open" : ""}`}>
                {navLinks.map((link) => (
                    <a
                        key={link.href}
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        {link.label}
                    </a>
                ))}
                <a href="#kontak" onClick={() => setMobileMenuOpen(false)}>
                    Hubungi Kami
                </a>
            </div>
        </>
    );
}
