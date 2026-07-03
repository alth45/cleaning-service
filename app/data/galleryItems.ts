/* ══════════════════════════════════════════════════════════
   Gallery Item Data
   ══════════════════════════════════════════════════════════ */

export interface GalleryItem {
  id: number;
  src: string;
  alt: string;
  label: string;
}

export const galleryItems: GalleryItem[] = [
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