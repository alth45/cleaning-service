"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Camera } from "lucide-react";

/* ═══════════════════════════════════════════
   GALLERY DATA
═══════════════════════════════════════════ */
interface GalleryItem {
  id: number;
  src: string;
  alt: string;
  label: string;
}

const galleryItems: GalleryItem[] = [
  {
    id: 1,
    src: "/gallery/91.jpeg",
    alt: "Deep Cleaning Living Room",
    label: "Deep Cleaning",
  },
  {
    id: 2,
    src: "/gallery/85.jpeg",
    alt: "Office Cleaning",
    label: "Office Cleaning",
  },
  {
    id: 3,
    src: "/gallery/86.jpeg",
    alt: "Bathroom Cleaning",
    label: "Bathroom Cleaning",
  },
  {
    id: 4,
    src: "/gallery/87.jpeg",
    alt: "Bedroom Cleaning",
    label: "Bedroom Cleaning",
  },
  {
    id: 5,
    src: "/gallery/88.jpeg",
    alt: "Sofa & Karpet",
    label: "Sofa & Karpet",
  },
  {
    id: 6,
    src: "/gallery/clean-kitchen.png",
    alt: "Kitchen Cleaning",
    label: "Kitchen Cleaning",
  },
  {
    id: 7,
    src: "/gallery/clean-ac.png",
    alt: "AC Service",
    label: "AC Service",
  },
  {
    id: 8,
    src: "/gallery/clean-carpet.png",
    alt: "Carpet Cleaning",
    label: "Carpet Cleaning",
  },
];

/* ═══════════════════════════════════════════
   LAYOUT PRESETS
   Each preset defines grid-column and grid-row spans
   for a Pinterest-style masonry effect.
═══════════════════════════════════════════ */
interface LayoutPreset {
  name: string;
  cols: string; // CSS grid-template-columns
  spans: { col: string; row: string }[];
}

const layoutPresets: LayoutPreset[] = [
  {
    name: "masonry-a",
    cols: "repeat(4, 1fr)",
    spans: [
      { col: "span 1", row: "span 2" }, // tall
      { col: "span 1", row: "span 1" }, // small
      { col: "span 1", row: "span 1" }, // small
      { col: "span 1", row: "span 2" }, // tall
      { col: "span 2", row: "span 1" }, // wide
      { col: "span 1", row: "span 1" }, // small
      { col: "span 1", row: "span 1" }, // small
      { col: "span 1", row: "span 2" }, // tall
    ],
  },
  {
    name: "masonry-b",
    cols: "repeat(4, 1fr)",
    spans: [
      { col: "span 2", row: "span 2" }, // hero big
      { col: "span 1", row: "span 1" }, // small
      { col: "span 1", row: "span 1" }, // small
      { col: "span 1", row: "span 2" }, // tall
      { col: "span 1", row: "span 1" }, // small
      { col: "span 1", row: "span 1" }, // small
      { col: "span 1", row: "span 1" }, // small
      { col: "span 1", row: "span 1" }, // small
    ],
  },
  {
    name: "masonry-c",
    cols: "repeat(3, 1fr)",
    spans: [
      { col: "span 1", row: "span 2" }, // tall
      { col: "span 2", row: "span 1" }, // wide
      { col: "span 1", row: "span 1" }, // small
      { col: "span 1", row: "span 1" }, // small
      { col: "span 1", row: "span 2" }, // tall
      { col: "span 1", row: "span 1" }, // small
      { col: "span 2", row: "span 1" }, // wide
      { col: "span 1", row: "span 1" }, // small
    ],
  },
  {
    name: "masonry-d",
    cols: "repeat(4, 1fr)",
    spans: [
      { col: "span 1", row: "span 1" }, // small
      { col: "span 1", row: "span 2" }, // tall
      { col: "span 2", row: "span 1" }, // wide
      { col: "span 1", row: "span 1" }, // small
      { col: "span 1", row: "span 2" }, // tall
      { col: "span 1", row: "span 1" }, // small
      { col: "span 1", row: "span 1" }, // small
      { col: "span 1", row: "span 2" }, // tall
    ],
  },
];

/* ═══════════════════════════════════════════
   SHUFFLE UTILITY
   Fisher-Yates shuffle that returns a new array
═══════════════════════════════════════════ */
function shuffleArray<T>(arr: T[]): T[] {
  const shuffled = [...arr];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

/* ═══════════════════════════════════════════
   GALLERY COMPONENT
═══════════════════════════════════════════ */
const ROTATE_INTERVAL = 5000; // 5 seconds per layout change
const TRANSITION_DURATION = 0.8;

export default function Gallery() {
  const [layoutIndex, setLayoutIndex] = useState(0);
  const [itemOrder, setItemOrder] = useState(galleryItems);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const rotateLayout = useCallback(() => {
    setIsTransitioning(true);

    // Shuffle the item order for visual variety
    setItemOrder(shuffleArray(galleryItems));

    // Cycle to next layout preset
    setLayoutIndex((prev) => (prev + 1) % layoutPresets.length);

    setTimeout(() => setIsTransitioning(false), TRANSITION_DURATION * 1000);
  }, []);

  useEffect(() => {
    const timer = setInterval(rotateLayout, ROTATE_INTERVAL);
    return () => clearInterval(timer);
  }, [rotateLayout]);

  const currentLayout = layoutPresets[layoutIndex];

  return (
    <section className="section" id="gallery">
      <div className="section-inner">
        <div className="section-header reveal">
          <div className="section-label">Galeri Kami</div>
          <h2 className="section-title">
            Hasil Kerja
            <br />
            yang Berbicara
          </h2>
          <p className="section-desc">
            Lihat sendiri hasil cleaning profesional kami. Setiap ruangan
            mendapat perhatian detail sesuai standar kebersihan Jepang.
          </p>
        </div>

        {/* Layout indicator */}
        <div className="gallery-indicators">
          {layoutPresets.map((preset, i) => (
            <button
              key={preset.name}
              className={`gallery-indicator ${i === layoutIndex ? "active" : ""}`}
              onClick={() => {
                setItemOrder(shuffleArray(galleryItems));
                setLayoutIndex(i);
              }}
              aria-label={`Layout ${i + 1}`}
            />
          ))}
        </div>

        {/* Masonry grid */}
        <div
          className="gallery-grid"
          style={{
            gridTemplateColumns: currentLayout.cols,
          }}
        >
          <AnimatePresence mode="popLayout">
            {itemOrder.map((item, i) => {
              const span = currentLayout.spans[i] || {
                col: "span 1",
                row: "span 1",
              };

              return (
                <motion.div
                  key={item.id}
                  layout
                  layoutId={`gallery-${item.id}`}
                  className="gallery-item"
                  style={{
                    gridColumn: span.col,
                    gridRow: span.row,
                    position: "relative",
                  }}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    transition: {
                      duration: TRANSITION_DURATION,
                      ease: [0.25, 0.46, 0.45, 0.94],
                    },
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0.9,
                    transition: { duration: 0.3 },
                  }}
                  transition={{
                    layout: {
                      duration: TRANSITION_DURATION,
                      ease: [0.25, 0.46, 0.45, 0.94],
                    },
                  }}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    style={{ objectFit: "cover" }}
                    quality={85}
                  />
                  <div className="gallery-overlay">
                    <Camera size={18} />
                    <span>{item.label}</span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Auto-rotate badge */}
        <div className="gallery-rotate-badge">
          <span className={`gallery-rotate-dot ${isTransitioning ? "pulsing" : ""}`} />
          {/* Layout berubah otomatis setiap 5 detik */}
        </div>
      </div>
    </section>
  );
}
