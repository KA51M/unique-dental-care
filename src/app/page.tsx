"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import SmoothReveal from "@/components/SmoothReveal";

export default function Home() {
  const procedures = [
    {
      icon: "auto_awesome",
      title: "Teeth Whitening",
      desc: "Professional treatments for a brighter, more confident smile in just one visit.",
    },
    {
      icon: "implant", // note: in material symbols implant might render or fall back. Let's make sure it is a valid symbol.
      title: "Dental Implants",
      desc: "Permanent, natural-looking solutions to restore your smile and bite functionality.",
    },
    {
      icon: "align_horizontal_center",
      title: "Invisalign",
      desc: "Clear, comfortable aligners to discreetly straighten your teeth over time.",
    },
    {
      icon: "child_care",
      title: "Pediatric Care",
      desc: "Gentle, engaging dental visits designed to build lifelong healthy habits for kids.",
    },
  ];

  const testimonials = [
    {
      rating: 5,
      text: "I used to dread going to the dentist, but Unique Dental Care changed everything. The environment is so calming, and the staff made sure I was comfortable the entire time.",
      initials: "SA",
      name: "Sarah Adams",
      since: "Patient since 2021",
    },
    {
      rating: 5,
      text: "The level of professionalism and care here is unmatched. They took the time to explain my treatment plan clearly, and the results have been fantastic.",
      initials: "MR",
      name: "Michael Rodriguez",
      since: "Patient since 2023",
    },
    {
      rating: 4.5,
      text: "My kids actually look forward to their dental checkups now! The pediatric team is incredibly patient and makes the whole experience fun and engaging for them.",
      initials: "EL",
      name: "Emily & Liam",
      since: "Patients since 2022",
    },
  ];

  return (
    <main className="flex-grow pt-24 pb-section-padding relative">
      {/* Background Decor */}
      <div className="absolute inset-0 z-[-1] overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl mix-blend-multiply"></div>
        <div className="absolute bottom-[20%] left-[-10%] w-[500px] h-[500px] bg-secondary-container/10 organic-blob blur-2xl"></div>
      </div>

      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop h-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter items-center min-h-[500px]">
          {/* Left: Typography & CTA */}
          <div className="flex flex-col items-start justify-center space-y-8 z-10">
            <SmoothReveal direction="up" delay={0.1}>
              <h1 className="font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg text-on-surface leading-tight text-balance">
                Creating Beautiful &amp; <br />{" "}
                <span className="text-primary organic-blob bg-primary/10 px-4 sm:px-6 py-2 inline-block transform -rotate-2 mt-2">
                  Healthy Smiles
                </span>
              </h1>
            </SmoothReveal>

            <SmoothReveal direction="up" delay={0.25}>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-md">
                Experience premium dental care in a relaxing, modern environment designed around your comfort and wellness.
              </p>
            </SmoothReveal>

            <SmoothReveal direction="up" delay={0.4}>
              <div className="flex flex-wrap gap-4 pt-4">
                <Link href="/contact">
                  <button className="bg-primary text-on-primary px-8 py-4 rounded-full font-label-md text-label-md hover:scale-105 hover:-translate-y-1 hover:shadow-[0_10px_20px_rgba(51,107,0,0.2)] active:scale-95 transition-all duration-300 flex items-center gap-2 cursor-pointer">
                    Book Appointment
                    <span className="material-symbols-outlined">arrow_forward</span>
                  </button>
                </Link>
                <Link href="/about">
                  <button className="bg-surface glass-panel text-primary px-8 py-4 rounded-full font-label-md text-label-md hover:scale-105 hover:-translate-y-1 hover:shadow-lg active:scale-95 transition-all duration-300 flex items-center gap-2 border border-outline-variant cursor-pointer">
                    <span className="material-symbols-outlined">play_circle</span>
                    Our Approach
                  </button>
                </Link>
              </div>
            </SmoothReveal>
          </div>

          {/* Right: Layered Collage */}
          <div className="relative h-[320px] sm:h-[400px] lg:h-[450px] w-full z-0 mt-8 lg:mt-0">
            {/* Main Image */}
            <SmoothReveal direction="left" delay={0.3} className="absolute top-6 lg:top-10 right-0 w-[80%] h-[80%] rounded-xl overflow-hidden shadow-2xl z-10 organic-blob">
              <img
                alt="Hero Dental Image"
                className="w-full h-full object-cover"
                src="/images/hero-dentist.png"
              />
            </SmoothReveal>

            {/* Secondary Image Layer */}
            <SmoothReveal direction="right" delay={0.5} className="absolute bottom-0 left-4 sm:left-10 w-[45%] h-[45%] rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl z-20 border-4 border-surface">
              <img
                alt="Detail Image"
                className="w-full h-full object-cover"
                src="/images/instrument-tray.png"
              />
            </SmoothReveal>

            {/* Floating Card 1 */}
            <motion.div
              initial={{ y: 0 }}
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute top-1/4 left-0 glass-panel rounded-xl p-3 sm:p-4 flex items-center gap-3 sm:gap-4 z-30 scale-90 sm:scale-100 origin-left"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center">
                <span className="material-symbols-outlined text-lg sm:text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                  sentiment_satisfied
                </span>
              </div>
              <div>
                <div className="font-label-md text-xs sm:text-sm text-on-surface">Friendly Consultation</div>
                <div className="font-body-md text-on-surface-variant text-xs">Stress-free visits</div>
              </div>
            </motion.div>

            {/* Decorative Circle */}
            <div className="absolute bottom-1/4 right-[-5%] w-16 h-16 sm:w-24 sm:h-24 rounded-full border border-primary border-dashed flex items-center justify-center z-0 opacity-50 spin-slow">
              <div className="w-10 h-10 sm:w-16 sm:h-16 rounded-full bg-primary/10"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Wave Divider */}
      <div className="w-full overflow-hidden leading-none mt-[-1px]">
        <svg
          className="block w-full h-[60px] md:h-[120px]"
          data-name="Layer 1"
          preserveAspectRatio="none"
          viewBox="0 0 1200 120"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            className="fill-surface-container-low"
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C73.81,25.92,152.47,46.53,225.87,55,258.46,58.83,290.76,59.35,321.39,56.44Z"
          ></path>
        </svg>
      </div>

      {/* Discover the Difference */}
      <div className="bg-surface-container-low w-full pt-6 pb-section-padding px-margin-mobile md:px-margin-desktop">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <SmoothReveal>
            <h2 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface mb-6">
              Discover the Difference
            </h2>
          </SmoothReveal>
          <SmoothReveal delay={0.15}>
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              Continue scrolling to explore our services.
            </p>
          </SmoothReveal>
        </div>

        {/* Our Philosophy Section */}
        <section className="w-full max-w-container-max mx-auto py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1 relative">
              <SmoothReveal direction="right">
                <div className="rounded-[3rem] overflow-hidden shadow-2xl aspect-square md:aspect-[4/5] relative">
                  <img
                    alt="Serene Clinic Interior"
                    className="w-full h-full object-cover"
                    src="/images/serene-interior.png"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
              </SmoothReveal>
              <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-primary/10 organic-blob z-[-1] blur-2xl"></div>
            </div>

            <div className="order-1 md:order-2 flex flex-col space-y-6">
              <SmoothReveal>
                <div className="inline-block px-4 py-1 rounded-full bg-primary-container/20 text-primary font-label-md text-sm mb-2 w-max">
                  Our Philosophy
                </div>
              </SmoothReveal>
              <SmoothReveal delay={0.1}>
                <h2 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface font-bold leading-tight">
                  A New Perspective on Oral Wellness
                </h2>
              </SmoothReveal>
              <SmoothReveal delay={0.2}>
                <p className="font-body-lg text-body-lg text-on-surface-variant text-balance">
                  We believe that a healthy smile is the foundation of overall wellbeing. Our holistic, patient-first approach ensures that every treatment is tailored to your unique needs, in an environment designed to soothe and relax.
                </p>
              </SmoothReveal>
              <SmoothReveal delay={0.3}>
                <p className="font-body-md text-body-md text-on-surface-variant text-balance">
                  From the moment you walk through our doors, you'll experience a difference. We combine advanced technology with a gentle touch, focusing on preventive care and sustainable oral health.
                </p>
              </SmoothReveal>
              <SmoothReveal delay={0.4}>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-primary font-label-md text-label-md hover:translate-x-2 transition-transform duration-300 mt-4 group"
                >
                  Learn More
                  <span className="material-symbols-outlined text-xl group-hover:translate-x-1 transition-transform">
                    arrow_forward
                  </span>
                </Link>
              </SmoothReveal>
            </div>
          </div>
        </section>
      </div>

      {/* Specialized Care Section */}
      <section className="py-12 bg-surface-container-low/30 border-b border-outline-variant/10 w-full">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
            <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-8">
              <div className="max-w-2xl">
                <SmoothReveal>
                  <h2 className="font-headline-md text-headline-md text-on-surface mb-2">Specialized Care for Your Smile</h2>
                  <p className="font-body-lg text-body-lg text-on-surface-variant">Discover our most popular treatments designed for your comfort.</p>
                </SmoothReveal>
              </div>
              <SmoothReveal delay={0.15}>
                <Link href="/services" className="h-12 px-8 flex items-center justify-center rounded-xl border-2 border-primary-container text-primary-container bg-surface-container-lowest font-label-md text-label-md transition-all hover:bg-primary-container/5 whitespace-nowrap">
                  View All Services
                </Link>
              </SmoothReveal>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[180px]">
              {/* Card 1: Teeth Whitening (Large/Wide) */}
              <SmoothReveal direction="up" className="md:col-span-2 md:row-span-2 relative overflow-hidden rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                <img alt="Teeth Whitening" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="/images/specialized-whitening.png" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-6 text-white">
                  <h3 className="font-headline-sm text-headline-sm font-bold">Teeth Whitening</h3>
                  <p className="font-body-md opacity-90 text-sm">Professional results for a brighter smile.</p>
                </div>
              </SmoothReveal>

              {/* Card 2: Dental Checkup (Standard) */}
              <SmoothReveal direction="up" delay={0.1} className="relative overflow-hidden rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                <img alt="Dental Checkup" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="/images/specialized-checkup.png" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-4 text-white">
                  <h3 className="font-label-md text-label-md uppercase tracking-wider font-bold">Dental Checkup</h3>
                </div>
              </SmoothReveal>

              {/* Card 3: Invisible Braces (Standard) */}
              <SmoothReveal direction="up" delay={0.2} className="relative overflow-hidden rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                <img alt="Invisible Braces" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="/images/specialized-braces.png" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-4 text-white">
                  <h3 className="font-label-md text-label-md uppercase tracking-wider font-bold">Invisible Braces</h3>
                </div>
              </SmoothReveal>

              {/* Card 4: Pediatric Dentistry */}
              <SmoothReveal direction="up" delay={0.15} className="relative overflow-hidden rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                <img alt="Pediatric Dentistry" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="/images/specialized-pediatric.png" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-4 text-white">
                  <h3 className="font-label-md text-label-md uppercase tracking-wider font-bold">Pediatric Care</h3>
                </div>
              </SmoothReveal>

              {/* Card 5: Dental Implants (Standard) */}
              <SmoothReveal direction="up" delay={0.25} className="relative overflow-hidden rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                <img alt="Dental Implants" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="/images/specialized-implants.png" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-4 text-white">
                  <h3 className="font-label-md text-label-md uppercase tracking-wider font-bold">Dental Implants</h3>
                </div>
              </SmoothReveal>

              {/* Card 6: Modern Clinic Environment (Standard) */}
              <SmoothReveal direction="up" delay={0.3} className="relative overflow-hidden rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                <img alt="Modern Clinic" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="/images/specialized-clinic.png" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-4 text-white">
                  <h3 className="font-label-md text-label-md uppercase tracking-wider font-bold">Modern Sanctuary</h3>
                </div>
              </SmoothReveal>
            </div>
          </div>
        </section>

      {/* Quick Procedures Grid */}
      <section className="w-full max-w-container-max mx-auto py-12 px-margin-mobile md:px-margin-desktop">
        <div className="text-center mb-8">
          <SmoothReveal>
            <h2 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface font-bold mb-4">
              Expertise in Every Smile
            </h2>
          </SmoothReveal>
          <SmoothReveal delay={0.15}>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
              Comprehensive care tailored to your unique needs, utilizing the latest in dental technology and techniques.
            </p>
          </SmoothReveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {procedures.map((proc, index) => (
            <SmoothReveal key={proc.title} delay={index * 0.1} direction="up" className="h-full">
              <div className="bg-surface p-8 rounded-3xl shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border border-surface-variant group h-full flex flex-col">
                <div className="w-14 h-14 rounded-full bg-primary-container/20 flex items-center justify-center text-primary mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-on-primary transition-all duration-300">
                  <span className="material-symbols-outlined text-2xl">
                    {proc.icon === "implant" ? "spa" : proc.icon}
                  </span>
                </div>
                <h3 className="font-headline-md text-xl font-bold text-on-surface mb-3">{proc.title}</h3>
                <p className="font-body-md text-on-surface-variant text-sm flex-grow">{proc.desc}</p>
              </div>
            </SmoothReveal>
          ))}
        </div>
      </section>

      {/* Health Tips Section */}
      <section className="py-12 bg-surface-bright border-b border-outline-variant/10">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 md:grid-cols-2 gap-gutter items-center">
          <SmoothReveal direction="right" className="w-full aspect-[4/3] rounded-[2rem] overflow-hidden shadow-sm">
            <img
              alt="An apple and a glass of water next to a toothbrush on a clean white surface, symbolizing dental health and nutrition, bright and airy lighting."
              className="w-full h-full object-cover"
              src="/images/dental-tips.png"
            />
          </SmoothReveal>
          <div className="flex flex-col gap-6">
            <SmoothReveal>
              <h2 className="font-headline-md text-headline-md text-on-surface mb-2 text-primary">Proactive Dental Care Tips</h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant">Quick tips on oral hygiene, nutrition, and prevention.</p>
            </SmoothReveal>
            <SmoothReveal delay={0.1}>
              <div className="rounded-xl p-6 shadow-sm border border-outline-variant/30 transition-transform hover:-translate-y-1 bg-primary-container/20">
                <span className="material-symbols-outlined text-primary mb-2 block" style={{ fontVariationSettings: "'FILL' 1" }}>clean_hands</span>
                <h4 className="font-headline-sm text-headline-sm text-on-surface mb-2">1. Brush Twice Daily</h4>
                <p className="font-body-md text-on-surface-variant">Use a soft-bristled brush and fluoride toothpaste for two minutes.</p>
              </div>
            </SmoothReveal>
            <SmoothReveal delay={0.2}>
              <div className="rounded-xl p-6 shadow-sm border border-outline-variant/30 transition-transform hover:-translate-y-1 bg-secondary-container/20">
                <span className="material-symbols-outlined text-secondary mb-2 block" style={{ fontVariationSettings: "'FILL' 1" }}>medical_services</span>
                <h4 className="font-headline-sm text-headline-sm text-on-surface mb-2">2. Don't Forget to Floss</h4>
                <p className="font-body-md text-on-surface-variant">Flossing removes plaque between teeth where a brush can't reach.</p>
              </div>
            </SmoothReveal>
            <SmoothReveal delay={0.3}>
              <div className="rounded-xl p-6 shadow-sm border border-outline-variant/30 transition-transform hover:-translate-y-1 bg-primary-container/20">
                <span className="material-symbols-outlined text-primary mb-2 block" style={{ fontVariationSettings: "'FILL' 1" }}>spa</span>
                <h4 className="font-headline-sm text-headline-sm text-on-surface mb-2">3. Eat a Balanced Diet</h4>
                <p className="font-body-md text-on-surface-variant">Limit sugary snacks and drinks. Crisp fruits and vegetables help clean teeth naturally.</p>
              </div>
            </SmoothReveal>
          </div>
        </div>
      </section>

      {/* Patient Testimonials Section */}
      <section className="w-full bg-[#f6f3f2] py-12 px-margin-mobile md:px-margin-desktop relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary-container/10 organic-blob blur-2xl translate-y-1/3 -translate-x-1/3"></div>
        
        <div className="max-w-container-max mx-auto relative z-10">
          <div className="text-center mb-8">
            <SmoothReveal>
              <h2 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface font-bold mb-4">
                What Our Patients Say
              </h2>
            </SmoothReveal>
            <SmoothReveal delay={0.15}>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
                Real experiences from our valued community.
              </p>
            </SmoothReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((test, index) => (
              <SmoothReveal key={test.name} delay={index * 0.15} direction="up" className="h-full">
                <div className="bg-surface p-8 rounded-[2rem] shadow-[0_10px_40px_-10px_rgba(0,0,0,0.05)] border border-surface-variant flex flex-col h-full hover:shadow-xl transition-shadow duration-300">
                  <div className="flex text-primary mb-6">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                        {i + 0.5 < test.rating ? "star" : "star_half"}
                      </span>
                    ))}
                  </div>
                  <p className="font-body-md text-on-surface-variant mb-8 flex-grow italic">
                    &ldquo;{test.text}&rdquo;
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary-container/30 flex items-center justify-center font-bold text-primary shrink-0">
                      {test.initials}
                    </div>
                    <div>
                      <div className="font-label-md text-on-surface font-bold">{test.name}</div>
                      <div className="font-body-md text-xs text-on-surface-variant">{test.since}</div>
                    </div>
                  </div>
                </div>
              </SmoothReveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
