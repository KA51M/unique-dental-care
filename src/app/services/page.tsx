"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import SmoothReveal from "@/components/SmoothReveal";

export default function Services() {
  const cards = [
    {
      icon: "volunteer_activism",
      title: "Gentle Care",
      desc: "Our approach minimizes anxiety, ensuring every visit is calm and comfortable.",
      type: "light",
    },
    {
      icon: "psychology",
      title: "Experienced Team",
      desc: "Specialists dedicated to continuous learning and premium clinical outcomes.",
      type: "accent",
    },
    {
      icon: "clean_hands",
      title: "Hygienic Clinic",
      desc: "Uncompromising sterilization protocols for your complete safety and peace of mind.",
      type: "light",
    },
    {
      icon: "spa",
      title: "Comfortable Treatments",
      desc: "Ergonomic chairs, ambient music, and a spa-like atmosphere.",
      type: "low",
    },
  ];

  return (
    <main className="flex-grow">
      {/* Hero Section */}
      <header className="pt-[110px] pb-section-padding px-margin-mobile md:px-margin-desktop text-center relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-primary-container/20 rounded-full blur-3xl -z-10 pointer-events-none"></div>
        <SmoothReveal>
          <h1 className="font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg text-on-surface mb-6">
            Our Services
          </h1>
        </SmoothReveal>
        <SmoothReveal delay={0.15}>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            Experience dentistry redefined. We offer a comprehensive suite of treatments in a calming, wellness-focused environment designed to alleviate anxiety and elevate your smile.
          </p>
        </SmoothReveal>
      </header>

      {/* Services Staggered Showcase */}
      <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop pb-section-padding">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          
          {/* Block 1: Teeth Whitening (Large Horizontal) */}
          <div className="md:col-span-8 bg-surface-container-low rounded-xl flex flex-col md:flex-row overflow-hidden group hover:shadow-[0_30px_60px_-15px_rgba(51,107,0,0.08)] transition-all duration-500">
            <div className="p-10 flex flex-col justify-center w-full md:w-1/2">
              <SmoothReveal>
                <span
                  className="material-symbols-outlined text-primary mb-4"
                  style={{ fontVariationSettings: "'FILL' 1", fontSize: "32px" }}
                >
                  flare
                </span>
                <h3 className="font-headline-md text-headline-md text-on-surface mb-4">Teeth Whitening</h3>
                <p className="font-body-md text-body-md text-on-surface-variant mb-8">
                  Professional, gentle whitening treatments that restore your natural brightness. Achieve a luminous smile in a relaxing setting.
                </p>
                <Link href="/contact">
                  <button className="self-start text-primary font-label-md text-label-md flex items-center gap-2 group-hover:translate-x-2 transition-transform cursor-pointer">
                    Explore Treatment <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </button>
                </Link>
              </SmoothReveal>
            </div>
            <div className="w-full md:w-1/2 h-64 md:h-auto relative">
              <img
                alt="Beautiful smile"
                className="absolute inset-0 w-full h-full object-cover"
                src="/images/teeth-whitening-detail.png"
              />
            </div>
          </div>

          {/* Block 2: Teeth Cleaning (Square) */}
          <div className="md:col-span-4 bg-primary-container/20 rounded-xl p-10 flex flex-col group hover:shadow-[0_30px_60px_-15px_rgba(51,107,0,0.08)] transition-all duration-500 justify-between">
            <SmoothReveal className="flex flex-col h-full justify-between">
              <div>
                <span
                  className="material-symbols-outlined text-primary mb-6"
                  style={{ fontVariationSettings: "'FILL' 1", fontSize: "32px" }}
                >
                  water_drop
                </span>
                <h3 className="font-headline-md text-headline-md text-on-surface mb-4">Teeth Cleaning</h3>
                <p className="font-body-md text-body-md text-on-surface-variant mb-8">
                  Routine prophylaxis performed with meticulous care, focusing on holistic oral hygiene and prevention.
                </p>
              </div>
              <Link href="/contact">
                <button className="self-start bg-primary text-on-primary px-6 py-2 rounded-full font-label-md text-label-md hover:scale-105 transition-transform cursor-pointer">
                  Book Now
                </button>
              </Link>
            </SmoothReveal>
          </div>

          {/* Block 3: Dental Implants (Vertical) */}
          <div className="md:col-span-5 bg-surface-container rounded-xl p-10 flex flex-col relative overflow-hidden group hover:shadow-[0_30px_60px_-15px_rgba(51,107,0,0.08)] transition-all duration-500 min-h-[400px]">
            <SmoothReveal className="relative z-10">
              <span
                className="material-symbols-outlined text-primary mb-6"
                style={{ fontVariationSettings: "'FILL' 1", fontSize: "32px" }}
              >
                spa
              </span>
              <h3 className="font-headline-md text-headline-md text-on-surface mb-4">Dental Implants</h3>
              <p className="font-body-md text-body-md text-on-surface-variant mb-8">
                State-of-the-art restorative solutions. We blend advanced technology with aesthetic precision to seamlessly replace missing teeth.
              </p>
            </SmoothReveal>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-primary/5 rounded-full blur-2xl pointer-events-none"></div>
          </div>

          {/* Block 4: Smile Designing (Horizontal) */}
          <div className="md:col-span-7 bg-surface-variant rounded-xl flex flex-col md:flex-row overflow-hidden group hover:shadow-[0_30px_60px_-15px_rgba(51,107,0,0.08)] transition-all duration-500">
            <div className="w-full md:w-1/2 h-64 md:h-auto relative">
              <img
                alt="Consultation room"
                className="absolute inset-0 w-full h-full object-cover rounded-r-[4rem] md:rounded-r-full md:-mr-12 z-10 shadow-lg"
                src="/images/consultation-room.png"
              />
            </div>
            <div className="p-10 flex flex-col justify-center w-full md:w-1/2 relative z-20">
              <SmoothReveal>
                <span
                  className="material-symbols-outlined text-primary mb-4"
                  style={{ fontVariationSettings: "'FILL' 1", fontSize: "32px" }}
                >
                  brush
                </span>
                <h3 className="font-headline-md text-headline-md text-on-surface mb-4">Smile Designing</h3>
                <p className="font-body-md text-body-md text-on-surface-variant mb-8">
                  Bespoke cosmetic planning to harmonize your smile with your unique facial aesthetics.
                </p>
                <Link href="/contact">
                  <button className="self-start text-primary font-label-md text-label-md flex items-center gap-2 group-hover:translate-x-2 transition-transform cursor-pointer">
                    Learn More <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </button>
                </Link>
              </SmoothReveal>
            </div>
          </div>

          {/* Block 5: Kids Dentistry */}
          <div className="md:col-span-4 bg-secondary-fixed/30 rounded-xl p-10 flex flex-col group hover:-translate-y-2 transition-all duration-300">
            <SmoothReveal className="flex flex-col h-full">
              <span
                className="material-symbols-outlined text-secondary mb-6"
                style={{ fontVariationSettings: "'FILL' 1", fontSize: "32px" }}
              >
                child_care
              </span>
              <h3 className="font-headline-md text-headline-md text-on-surface mb-4">Kids Dentistry</h3>
              <p className="font-body-md text-body-md text-on-surface-variant mb-8 flex-grow">
                Gentle, patient, and fun pediatric care to build a foundation of lifelong oral health without fear.
              </p>
            </SmoothReveal>
          </div>

          {/* Block 6: Root Canal */}
          <div className="md:col-span-4 bg-surface-container-low rounded-xl p-10 flex flex-col group hover:-translate-y-2 transition-all duration-300">
            <SmoothReveal className="flex flex-col h-full">
              <span
                className="material-symbols-outlined text-primary mb-6"
                style={{ fontVariationSettings: "'FILL' 1", fontSize: "32px" }}
              >
                healing
              </span>
              <h3 className="font-headline-md text-headline-md text-on-surface mb-4">Root Canal</h3>
              <p className="font-body-md text-body-md text-on-surface-variant mb-8 flex-grow">
                Comfortable, precise endodontic treatments utilizing modern anesthetics to preserve your natural teeth.
              </p>
            </SmoothReveal>
          </div>

          {/* Block 7: Braces & Aligners */}
          <div className="md:col-span-4 bg-surface-container-high rounded-xl p-10 flex flex-col group hover:-translate-y-2 transition-all duration-300">
            <SmoothReveal className="flex flex-col h-full">
              <span
                className="material-symbols-outlined text-primary mb-6"
                style={{ fontVariationSettings: "'FILL' 1", fontSize: "32px" }}
              >
                join_inner
              </span>
              <h3 className="font-headline-md text-headline-md text-on-surface mb-4">Braces &amp; Aligners</h3>
              <p className="font-body-md text-body-md text-on-surface-variant mb-8 flex-grow">
                Traditional braces and clear aligner systems for functional correction and perfect alignment.
              </p>
            </SmoothReveal>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-section-padding bg-surface-container-lowest overflow-hidden">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="text-center mb-8">
            <SmoothReveal>
              <h2 className="font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg text-on-surface">
                Why Choose Us
              </h2>
            </SmoothReveal>
            <SmoothReveal delay={0.15}>
              <p className="font-body-lg text-body-lg text-on-surface-variant mt-4 max-w-xl mx-auto">
                A commitment to excellence, comfort, and holistic well-being.
              </p>
            </SmoothReveal>
          </div>

          <div className="flex flex-col md:flex-row justify-center items-center -space-y-4 md:space-y-0 md:-space-x-8 px-4">
            {cards.map((card, idx) => {
              const delay = idx * 0.1;
              if (card.type === "accent") {
                return (
                  <SmoothReveal
                    key={card.title}
                    delay={delay}
                    className="relative z-20 w-full md:w-72 bg-primary text-on-primary rounded-[2rem] p-8 shadow-[0_30px_60px_-15px_rgba(51,107,0,0.2)] transform hover:-translate-y-4 transition-transform duration-500 md:-translate-y-8"
                  >
                    <div className="w-12 h-12 rounded-full bg-on-primary/20 flex items-center justify-center mb-6">
                      <span className="material-symbols-outlined text-on-primary">{card.icon}</span>
                    </div>
                    <h4 className="font-headline-md text-headline-md text-on-primary mb-2 text-[20px]">
                      {card.title}
                    </h4>
                    <p className="font-body-md text-body-md text-on-primary/90 text-sm">
                      {card.desc}
                    </p>
                  </SmoothReveal>
                );
              } else if (card.type === "low") {
                return (
                  <SmoothReveal
                    key={card.title}
                    delay={delay}
                    className="relative z-0 w-full md:w-72 bg-surface-container-low rounded-[2rem] p-8 shadow-sm border border-surface-container transform hover:-translate-y-4 transition-transform duration-500 md:translate-y-4"
                  >
                    <div className="w-12 h-12 rounded-full bg-primary-container/30 flex items-center justify-center mb-6">
                      <span className="material-symbols-outlined text-primary">{card.icon}</span>
                    </div>
                    <h4 className="font-headline-md text-headline-md text-on-surface mb-2 text-[20px]">
                      {card.title}
                    </h4>
                    <p className="font-body-md text-body-md text-on-surface-variant text-sm">
                      {card.desc}
                    </p>
                  </SmoothReveal>
                );
              } else {
                return (
                  <SmoothReveal
                    key={card.title}
                    delay={delay}
                    className="relative z-10 w-full md:w-72 bg-surface rounded-[2rem] p-8 shadow-[0_30px_60px_-15px_rgba(51,107,0,0.12)] border border-surface-container transform hover:-translate-y-4 transition-transform duration-500"
                  >
                    <div className="w-12 h-12 rounded-full bg-primary-container/30 flex items-center justify-center mb-6">
                      <span className="material-symbols-outlined text-primary">{card.icon}</span>
                    </div>
                    <h4 className="font-headline-md text-headline-md text-on-surface mb-2 text-[20px]">
                      {card.title}
                    </h4>
                    <p className="font-body-md text-body-md text-on-surface-variant text-sm">
                      {card.desc}
                    </p>
                  </SmoothReveal>
                );
              }
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
