"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import SmoothReveal from "@/components/SmoothReveal";

export default function About() {
  return (
    <main className="flex-grow pt-[110px]">
      {/* Hero Section */}
      <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto mb-section-padding">
        <div className="flex flex-col md:flex-row items-center gap-gutter relative">
          {/* Decorative Elements */}
          <div className="absolute -z-10 top-0 right-10 w-64 h-64 bg-primary-container/20 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute -z-10 bottom-0 left-10 w-80 h-80 bg-secondary-container/20 rounded-full blur-3xl pointer-events-none"></div>

          <div className="w-full md:w-1/2 space-y-6">
            <SmoothReveal direction="up" delay={0.1}>
              <span className="text-primary font-label-md text-label-md tracking-widest uppercase">
                Our Story
              </span>
            </SmoothReveal>
            <SmoothReveal direction="up" delay={0.2}>
              <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface">
                Redefining the <br />
                <span className="text-primary italic">Dental Experience.</span>
              </h1>
            </SmoothReveal>
            <SmoothReveal direction="up" delay={0.3}>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-md">
                We believe a visit to the dentist shouldn't feel clinical. At Unique Dental Care, we've created a sanctuary where premium healthcare meets warm, human connection.
              </p>
            </SmoothReveal>
          </div>

          <div className="w-full md:w-1/2 relative mt-12 md:mt-0">
            <div className="relative w-full aspect-[4/5] md:aspect-square">
              <SmoothReveal direction="left" delay={0.35} className="w-full h-full">
                <img
                  alt="Bright, modern dental clinic waiting area with soft seating and warm lighting"
                  className="w-full h-full object-cover organic-shape-1 shadow-2xl shadow-primary/10"
                  src="/images/waiting-area.png"
                />
              </SmoothReveal>

              {/* Floating Accent Card */}
              <motion.div
                initial={{ y: 0 }}
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute bottom-4 left-4 md:bottom-10 md:-left-12 glass-panel p-4 md:p-6 rounded-xl w-56 md:w-64 shadow-xl shadow-primary/5"
              >
                <div className="flex items-center gap-3 md:gap-4">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-primary-container flex items-center justify-center text-on-primary-container shrink-0">
                    <span
                      className="material-symbols-outlined text-lg md:text-2xl"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      favorite
                    </span>
                  </div>
                  <div>
                    <p className="font-label-md text-xs md:text-sm text-on-surface">Patient First</p>
                    <p className="font-body-md text-xs md:text-sm text-on-surface-variant">Comfort &amp; Care</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section (Asymmetrical Layout) */}
      <section className="bg-surface-container-low py-section-padding relative overflow-hidden">
        {/* Decorative SVG Curve */}
        <svg
          className="absolute top-0 left-0 w-full h-24 text-surface fill-current"
          preserveAspectRatio="none"
          viewBox="0 0 1440 120"
        >
          <path d="M0,0 C320,120 1120,120 1440,0 L1440,120 L0,120 Z" opacity="0.5"></path>
          <path d="M0,60 C480,120 960,120 1440,60 L1440,0 L0,0 Z"></path>
        </svg>

        <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto relative z-10 pt-12">
          {/* Block 1 */}
          <div className="flex flex-col md:flex-row items-center gap-8 mb-12">
            <div className="w-full md:w-5/12 order-2 md:order-1">
              <div className="relative w-full aspect-[3/4]">
                <SmoothReveal direction="right" delay={0.2}>
                  <img
                    alt="Friendly dentist talking to a patient"
                    className="w-full h-full object-cover rounded-[2rem] shadow-lg"
                    src="/images/dentist-talking.png"
                  />
                </SmoothReveal>
                <div className="absolute inset-0 border-2 border-primary/20 rounded-[2rem] transform translate-x-4 translate-y-4 -z-10"></div>
              </div>
            </div>
            <div className="w-full md:w-7/12 order-1 md:order-2 pl-0 md:pl-12 space-y-6">
              <SmoothReveal>
                <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-6">
                  Empathy in Every Detail
                </h2>
              </SmoothReveal>
              <SmoothReveal delay={0.15}>
                <p className="font-body-lg text-body-lg text-on-surface-variant mb-6">
                  Anxiety is left at the door. We listen first, treat second. Our approach is deeply personal, ensuring you feel understood and in control of your dental health journey at every step.
                </p>
              </SmoothReveal>
              <SmoothReveal delay={0.3}>
                <ul className="space-y-4">
                  <li className="flex items-center gap-3 text-on-surface-variant font-body-md text-body-md">
                    <span
                      className="material-symbols-outlined text-primary shrink-0"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      check_circle
                    </span>{" "}
                    Transparent communication
                  </li>
                  <li className="flex items-center gap-3 text-on-surface-variant font-body-md text-body-md">
                    <span
                      className="material-symbols-outlined text-primary shrink-0"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      check_circle
                    </span>{" "}
                    Pace controlled by you
                  </li>
                </ul>
              </SmoothReveal>
            </div>
          </div>

          {/* Block 2 */}
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="w-full md:w-7/12 pr-0 md:pr-12 text-right space-y-6">
              <SmoothReveal>
                <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-6">
                  Artistry &amp; Science
                </h2>
              </SmoothReveal>
              <SmoothReveal delay={0.15}>
                <p className="font-body-lg text-body-lg text-on-surface-variant mb-6 ml-auto">
                  We view dentistry as a blend of precise medical science and aesthetic artistry. Using the latest gentle technologies, we craft smiles that look natural and feel perfect.
                </p>
              </SmoothReveal>
              <SmoothReveal delay={0.3}>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 text-primary font-label-md text-label-md hover:text-on-primary-fixed-variant transition-colors group"
                >
                  Explore our technology
                  <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">
                    arrow_forward
                  </span>
                </Link>
              </SmoothReveal>
            </div>
            <div className="w-full md:w-5/12 relative">
              <div className="relative w-full aspect-square">
                <SmoothReveal direction="left" delay={0.2}>
                  <img
                    alt="Close up of modern dental equipment in a bright room"
                    className="w-full h-full object-cover organic-shape-2 shadow-lg"
                    src="/images/equipment-sunlit.png"
                  />
                </SmoothReveal>
                {/* Decorative green brush stroke behind */}
                <div className="absolute -right-8 -top-8 w-32 h-32 bg-primary-fixed/40 rounded-full blur-2xl -z-10 pointer-events-none"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
