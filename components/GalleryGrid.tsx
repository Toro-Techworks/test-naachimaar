"use client";

import Image from "next/image";
import { motion } from "framer-motion";

type GalleryGridProps = {
  images: string[];
  title: string;
};

export function GalleryGrid({ images, title }: GalleryGridProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {images.map((src, i) => (
        <motion.div
          key={src}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{
            duration: 0.45,
            delay: i * 0.05,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-brand-navy shadow-md ring-1 ring-black/5"
        >
          <Image
            src={src}
            alt={`${title} gallery ${i + 1}`}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 hover:scale-[1.04]"
          />
        </motion.div>
      ))}
    </div>
  );
}
