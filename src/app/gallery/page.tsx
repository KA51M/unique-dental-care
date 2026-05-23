"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SmoothReveal from "@/components/SmoothReveal";

interface GalleryItem {
  id: number;
  src: string;
  category: "Interiors" | "Smiles" | "Technology";
  title: string;
  gridClass: string;
}

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", "Interiors", "Smiles", "Technology"];

  const items: GalleryItem[] = [
    {
      id: 1,
      src: "/images/reception-space.png",
      category: "Interiors",
      title: "Welcoming Reception Space",
      gridClass: "col-span-2 md:col-span-2 md:row-span-1",
    },
    {
      id: 2,
      src: "/images/happy-patient.png",
      category: "Smiles",
      title: "Radiant Results",
      gridClass: "col-span-1 md:col-span-1 md:row-span-1",
    },
    {
      id: 3,
      src: "/images/treatment-room.png",
      category: "Interiors",
      title: "Serene Treatment Rooms",
      gridClass: "col-span-1 md:col-span-1 md:row-span-1",
    },
    {
      id: 4,
      src: "/images/consultation-warm.png",
      category: "Smiles",
      title: "Personalized Consultations",
      gridClass: "col-span-1 md:col-span-1 md:row-span-1",
    },
    {
      id: 7,
      src: "/images/waiting-area.png",
      category: "Interiors",
      title: "Serene Waiting Area",
      gridClass: "col-span-1 row-span-2 md:col-span-1 md:row-span-2",
    },
    {
      id: 5,
      src: "/images/precision-instruments.png",
      category: "Technology",
      title: "Precision Instruments",
      gridClass: "col-span-1 md:col-span-1 md:row-span-1",
    },
    {
      id: 6,
      src: "/images/waiting-details.png",
      category: "Interiors",
      title: "Thoughtful Details",
      gridClass: "col-span-2 md:col-span-1 md:row-span-1",
    },
  ];

  const filteredItems =
    activeCategory === "All"
      ? items
      : items.filter((item) => item.category === activeCategory);

  return (
    <main className="flex-grow">
      {/* Header Section */}
      <header className="pt-28 pb-12 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto text-center relative z-10">
        <div className="absolute inset-0 z-[-1] opacity-20 pointer-events-none overflow-hidden">
          <div className="absolute top-10 left-[-10%] w-96 h-96 bg-primary-container rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
          <div className="absolute top-20 right-[-10%] w-[500px] h-[500px] bg-secondary-container rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        </div>
        <SmoothReveal>
          <h1 className="font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg text-primary mb-6 max-w-4xl mx-auto">
            Our Wellness Sanctuary
          </h1>
        </SmoothReveal>
        <SmoothReveal delay={0.15}>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            Experience dentistry reimagined. A calming environment designed to elevate your comfort and transform your smile in a serene, modern space.
          </p>
        </SmoothReveal>
      </header>

      {/* Masonry Gallery Section */}
      <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto pb-section-padding">
        {/* Filter Tabs */}
        <div className="flex justify-center gap-4 mb-8 overflow-x-auto pb-4 hide-scrollbar">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full font-label-md text-label-md transition-all duration-300 transform hover:scale-105 cursor-pointer ${
                  isActive
                    ? "bg-primary text-on-primary shadow-md"
                    : "bg-surface-container-high text-on-surface-variant hover:bg-surface-variant"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <motion.div 
          layout 
          className="grid grid-cols-2 md:grid-cols-3 gap-6 auto-rows-[160px] md:auto-rows-[200px] lg:auto-rows-[240px] min-h-[400px]"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className={`${item.gridClass} group relative rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-500 bg-surface-container-low cursor-pointer w-full h-full min-h-[140px] md:min-h-0`}
              >
                <img
                  alt={item.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-in-out"
                  src={item.src}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <p className="font-body-md text-body-md text-on-primary font-medium">
                    {item.title}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Load More Action */}
        <div className="mt-8 text-center">
          <button className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-surface-container-high text-on-surface font-label-md text-label-md hover:bg-primary hover:text-on-primary transition-all duration-300 shadow-sm hover:shadow-md group cursor-pointer">
            View More Images
            <span className="material-symbols-outlined group-hover:translate-y-1 transition-transform">
              expand_more
            </span>
          </button>
        </div>
      </section>

      {/* Call to Action Section (Glassmorphic) */}
      <section className="py-section-padding px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <div className="relative rounded-xl overflow-hidden bg-primary-container p-12 md:p-20 text-center shadow-[0_30px_60px_-15px_rgba(51,107,0,0.2)]">
          <div className="absolute inset-0 z-0 opacity-30 pointer-events-none">
            <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/40 via-transparent to-transparent"></div>
            <div className="absolute bottom-0 left-0 w-3/4 h-3/4 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-white/30 via-transparent to-transparent rounded-full blur-3xl"></div>
          </div>
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h2 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-primary-container mb-6">
              Ready for your new smile?
            </h2>
            <p className="font-body-lg text-body-lg text-on-primary-container/80 mb-10 leading-relaxed">
              Step into our sanctuary and experience dental care designed around your comfort and peace of mind.
            </p>
            <Link href="/contact">
              <button className="bg-surface text-primary font-label-md text-label-md px-8 py-4 rounded-full hover:scale-105 transition-transform duration-300 shadow-lg hover:shadow-xl cursor-pointer">
                Schedule Your Visit
              </button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
