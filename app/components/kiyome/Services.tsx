"use client";

import {
    BrushCleaning,
    Building2,
    Snowflake,
    Armchair,
    Truck,
    ShieldCheck,
    type LucideIcon,
} from "lucide-react";
import { services } from "@/data/siteData";

const iconMap: Record<string, LucideIcon> = {
    broom: BrushCleaning,
    building: Building2,
    snowflake: Snowflake,
    sofa: Armchair,
    truck: Truck,
    shield: ShieldCheck,
};

export default function Services() {
    return (
        <section className="section bg-pearl" id="layanan">
            <div className="section-inner">
                <div className="section-header reveal">
                    <div className="section-label">Layanan Kami</div>
                    <h2 className="section-title">
                        Solusi Bersih untuk
                        <br />
                        Setiap Kebutuhan
                    </h2>
                    <p className="section-desc">
                        Dari rumah hingga kantor, kami hadirkan layanan cleaning dengan
                        standar kualitas Jepang yang tak tertandingi.
                    </p>
                </div>

                <div className="services-grid">
                    {services.map((svc, i) => {
                        const IconComponent = iconMap[svc.icon] || BrushCleaning;
                        return (
                            <div
                                key={i}
                                className="service-card reveal"
                                style={{ transitionDelay: `${i * 0.1}s` }}
                            >
                                <div
                                    className="service-icon"
                                    style={{
                                        background: svc.bgColor,
                                        color: svc.iconColor,
                                    }}
                                >
                                    <IconComponent size={24} />
                                </div>
                                <div className="service-name">{svc.name}</div>
                                <div className="service-desc">{svc.desc}</div>
                                <div className="service-price">
                                    <span className="from">Mulai</span>
                                    <span className="amount">{svc.price}</span>
                                    <span className="unit">{svc.unit}</span>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
