"use client";

import {
    MessageCircle,
    ClipboardList,
    BrushCleaning,
    CheckCircle2,
    type LucideIcon,
} from "lucide-react";
import { processSteps } from "@/data/siteData";

const iconMap: Record<string, LucideIcon> = {
    message: MessageCircle,
    clipboard: ClipboardList,
    broom: BrushCleaning,
    check: CheckCircle2,
};

export default function Process() {
    return (
        <section className="section" id="proses">
            <div className="section-inner">
                <div className="section-header reveal">
                    <div className="section-label">Cara Kerja</div>
                    <h2 className="section-title">
                        Empat Langkah
                        <br />
                        Menuju Kebersihan
                    </h2>
                    <p className="section-desc">
                        Proses kami dirancang sederhana dan efisien — dari konsultasi hingga
                        ruangan Anda bersih sempurna.
                    </p>
                </div>

                <div className="process-track">
                    {processSteps.map((step, i) => {
                        const IconComponent = iconMap[step.icon] || CheckCircle2;
                        return (
                            <div
                                key={i}
                                className="process-step reveal"
                                style={{ transitionDelay: `${i * 0.12}s` }}
                            >
                                <div className="process-circle">
                                    <IconComponent size={28} />
                                </div>
                                <div className="process-num">
                                    Step {String(i + 1).padStart(2, "0")}
                                </div>
                                <div className="process-name">{step.name}</div>
                                <div className="process-desc">{step.desc}</div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
