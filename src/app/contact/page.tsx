"use client";

import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SmoothReveal from "@/components/SmoothReveal";

export default function Contact() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    interest: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.firstName || !form.lastName || !form.email || !form.message) {
      alert("Please fill in all required fields.");
      return;
    }

    setIsSubmitting(true);
    // Simulate submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setForm({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        interest: "",
        message: "",
      });
    }, 1500);
  };

  return (
    <main className="flex-grow pt-[110px] pb-section-padding px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full relative z-10">
      {/* Decorative Ambient Background Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-container opacity-20 blur-[100px] rounded-full -z-10 translate-x-1/3 -translate-y-1/3 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-secondary-container opacity-[0.15] blur-[120px] organic-blob -z-10 -translate-x-1/4 translate-y-1/4 pointer-events-none"></div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter lg:gap-16 items-start mt-8 md:mt-12">
        {/* Left Side: Information */}
        <div className="lg:col-span-5 space-y-12">
          <div className="space-y-6">
            <SmoothReveal direction="up" delay={0.1}>
              <h1 className="font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg text-primary tracking-tight">
                Let's Talk About Your Smile.
              </h1>
            </SmoothReveal>
            <SmoothReveal direction="up" delay={0.2}>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-md">
                Whether you need to book an appointment, have a question about our services, or are experiencing a dental emergency, we're here to provide clarity and care in a tranquil environment.
              </p>
            </SmoothReveal>
          </div>

          <div className="space-y-8 relative">
            <div className="absolute left-[24px] top-4 bottom-4 w-px bg-outline-variant/30 -z-10 hidden sm:block"></div>

            {/* Contact Item: Address */}
            <SmoothReveal direction="up" delay={0.25} className="flex items-start gap-6 group">
              <div className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-on-primary transition-all duration-300 shrink-0 shadow-sm">
                <span className="material-symbols-outlined">location_on</span>
              </div>
              <div className="pt-1">
                <h3 className="font-label-md text-label-md text-on-surface mb-2 uppercase tracking-wider">
                  Visit Our Sanctuary
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  123 Wellness Boulevard
                  <br />
                  Suite 400, Serenity District
                  <br />
                  Metropolitan City, 90210
                </p>
              </div>
            </SmoothReveal>

            {/* Contact Item: Phone */}
            <SmoothReveal direction="up" delay={0.35} className="flex items-start gap-6 group">
              <div className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-on-primary transition-all duration-300 shrink-0 shadow-sm">
                <span className="material-symbols-outlined">call</span>
              </div>
              <div className="pt-1">
                <h3 className="font-label-md text-label-md text-on-surface mb-2 uppercase tracking-wider">
                  Speak With Us
                </h3>
                <p className="font-body-lg text-body-lg font-medium text-primary mb-3">
                  +1 (555) 867-5309
                </p>
                <a
                  className="inline-flex items-center gap-2 bg-[#25D366]/10 text-[#128C7E] px-4 py-2 rounded-full font-label-md text-label-md hover:bg-[#25D366]/20 transition-colors"
                  href="https://wa.me/15558675309"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="material-symbols-outlined text-[18px]">chat</span>
                  WhatsApp Us
                </a>
              </div>
            </SmoothReveal>

            {/* Contact Item: Hours */}
            <SmoothReveal direction="up" delay={0.45} className="flex items-start gap-6 group">
              <div className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-on-primary transition-all duration-300 shrink-0 shadow-sm">
                <span className="material-symbols-outlined">schedule</span>
              </div>
              <div className="pt-1 w-full max-w-xs">
                <h3 className="font-label-md text-label-md text-on-surface mb-2 uppercase tracking-wider">
                  Sanctuary Hours
                </h3>
                <ul className="space-y-2 font-body-md text-body-md text-on-surface-variant w-full">
                  <li className="flex justify-between border-b border-surface-variant/50 pb-1">
                    <span>Mon - Fri</span>
                    <span>8:00 AM - 6:00 PM</span>
                  </li>
                  <li className="flex justify-between border-b border-surface-variant/50 pb-1">
                    <span>Saturday</span>
                    <span>9:00 AM - 2:00 PM</span>
                  </li>
                  <li className="flex justify-between text-outline">
                    <span>Sunday</span>
                    <span>Closed for Rest</span>
                  </li>
                </ul>
              </div>
            </SmoothReveal>
          </div>

          {/* Map Embed */}
          <SmoothReveal direction="up" delay={0.55} className="mt-10 rounded-2xl overflow-hidden shadow-lg h-64 relative border border-surface-variant group">
            <img
              alt="Map Location"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              src="/images/map-location.png"
            />
            <div className="absolute inset-0 bg-primary/10 mix-blend-overlay pointer-events-none"></div>
            <div className="absolute inset-0 shadow-[inset_0_0_20px_rgba(0,0,0,0.05)] pointer-events-none"></div>
          </SmoothReveal>
        </div>

        {/* Right Side: Contact Form */}
        <div className="lg:col-span-7 mt-12 lg:mt-0 w-full">
          <SmoothReveal direction="left" delay={0.3}>
            <div className="glass-panel rounded-xl p-8 md:p-12 border border-surface-variant/50 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary-container/30 rounded-bl-full pointer-events-none"></div>
              
              <h2 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface mb-2">
                Send a Message
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant mb-8">
                We aim to respond to all inquiries within 24 hours.
              </p>

              <AnimatePresence mode="wait">
                {isSubmitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="bg-primary/10 border border-primary/20 rounded-2xl p-8 text-center space-y-4"
                  >
                    <div className="w-16 h-16 bg-primary text-on-primary rounded-full flex items-center justify-center mx-auto shadow-md">
                      <span className="material-symbols-outlined text-3xl">check</span>
                    </div>
                    <h3 className="font-headline-md text-2xl font-bold text-primary">Message Sent Successfully!</h3>
                    <p className="font-body-md text-on-surface-variant max-w-md mx-auto">
                      Thank you for contacting Unique Dental Care. One of our sanctuary specialists will get in touch with you shortly.
                    </p>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="mt-4 bg-primary text-on-primary px-6 py-2 rounded-full font-label-md hover:scale-105 active:scale-95 transition-transform cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* First Name */}
                      <div className="space-y-2">
                        <label className="block font-label-md text-label-md text-on-surface" htmlFor="firstName">
                          First Name <span className="text-tertiary">*</span>
                        </label>
                        <input
                          required
                          value={form.firstName}
                          onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                          className="w-full bg-surface-container-lowest border border-outline-variant rounded-full px-5 py-3 font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent shadow-inner transition-all"
                          id="firstName"
                          name="firstName"
                          placeholder="Jane"
                          type="text"
                        />
                      </div>
                      {/* Last Name */}
                      <div className="space-y-2">
                        <label className="block font-label-md text-label-md text-on-surface" htmlFor="lastName">
                          Last Name <span className="text-tertiary">*</span>
                        </label>
                        <input
                          required
                          value={form.lastName}
                          onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                          className="w-full bg-surface-container-lowest border border-outline-variant rounded-full px-5 py-3 font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent shadow-inner transition-all"
                          id="lastName"
                          name="lastName"
                          placeholder="Doe"
                          type="text"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Email */}
                      <div className="space-y-2">
                        <label className="block font-label-md text-label-md text-on-surface" htmlFor="email">
                          Email Address <span className="text-tertiary">*</span>
                        </label>
                        <input
                          required
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          className="w-full bg-surface-container-lowest border border-outline-variant rounded-full px-5 py-3 font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent shadow-inner transition-all"
                          id="email"
                          name="email"
                          placeholder="jane@example.com"
                          type="email"
                        />
                      </div>
                      {/* Phone */}
                      <div className="space-y-2">
                        <label className="block font-label-md text-label-md text-on-surface" htmlFor="phone">
                          Phone Number (Optional)
                        </label>
                        <input
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          className="w-full bg-surface-container-lowest border border-outline-variant rounded-full px-5 py-3 font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent shadow-inner transition-all"
                          id="phone"
                          name="phone"
                          placeholder="(555) 000-0000"
                          type="tel"
                        />
                      </div>
                    </div>

                    {/* Service Interest */}
                    <div className="space-y-2">
                      <label className="block font-label-md text-label-md text-on-surface" htmlFor="interest">
                        I am interested in...
                      </label>
                      <div className="relative">
                        <select
                          value={form.interest}
                          onChange={(e) => setForm({ ...form, interest: e.target.value })}
                          className="w-full appearance-none bg-surface-container-lowest border border-outline-variant rounded-full px-5 py-3 font-body-md text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent shadow-inner transition-all cursor-pointer"
                          id="interest"
                          name="interest"
                        >
                          <option value="">Select a primary reason</option>
                          <option value="general">General Checkup &amp; Cleaning</option>
                          <option value="cosmetic">Cosmetic Dentistry (Veneers, Whitening)</option>
                          <option value="ortho">Orthodontics (Invisalign)</option>
                          <option value="emergency">Dental Emergency</option>
                          <option value="other">Other Inquiry</option>
                        </select>
                        <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-outline">
                          <span className="material-symbols-outlined">expand_more</span>
                        </div>
                      </div>
                    </div>

                    {/* Message */}
                    <div className="space-y-2">
                      <label className="block font-label-md text-label-md text-on-surface" htmlFor="message">
                        How can we help you? <span className="text-tertiary">*</span>
                      </label>
                      <textarea
                        required
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className="w-full bg-surface-container-lowest border border-outline-variant rounded-2xl px-5 py-4 font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent shadow-inner transition-all resize-y"
                        id="message"
                        name="message"
                        placeholder="Please describe your needs or any specific concerns..."
                        rows={5}
                      />
                    </div>

                    {/* Submit Button */}
                    <div className="pt-4 flex items-center justify-between gap-4">
                      <p className="text-sm text-outline-variant hidden sm:block">
                        All information is kept strictly confidential.
                      </p>
                      <button
                        disabled={isSubmitting}
                        className={`w-full sm:w-auto bg-primary text-on-primary px-8 py-4 rounded-full font-label-md text-label-md hover:bg-primary-container hover:text-on-primary-container hover:-translate-y-1 hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer ${
                          isSubmitting ? "opacity-75 cursor-not-allowed" : ""
                        }`}
                        type="submit"
                      >
                        {isSubmitting ? "Sending..." : "Send Message"}
                        {!isSubmitting && (
                          <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">
                            arrow_forward
                          </span>
                        )}
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </SmoothReveal>
        </div>
      </div>
    </main>
  );
}
