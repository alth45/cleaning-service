"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Camera } from "lucide-react";

import { galleryItems, type GalleryItem } from "@/data/galleryItems";
import { layoutPresets, shuffleArray } from "@/data/layoutPresets";

const ROTATE_INTERVAL = 5000;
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
