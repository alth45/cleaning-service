import type { Metadata } from "next";
import { packages } from "@/data/siteData";
import PackageOrderForm from "@/components/kiyome/PackageOrderForm";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const pkg = packages.find((p) => p.slug === slug);

  if (!pkg) {
    return { title: "Paket Tidak Ditemukan — Kiyome" };
  }

  return {
    title: `Pesan Paket ${pkg.name} — Kiyome Cleaning Service`,
    description: `Pesan paket ${pkg.name} (${pkg.jp}) mulai Rp ${pkg.price} per ${pkg.period}. ${pkg.features.slice(0, 3).join(", ")}.`,
  };
}

export function generateStaticParams() {
  return packages.map((pkg) => ({ slug: pkg.slug }));
}

export default async function PaketOrderPage({ params }: PageProps) {
  const { slug } = await params;
  return <PackageOrderForm slug={slug} />;
}
