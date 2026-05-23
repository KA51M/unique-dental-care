"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact", href: "/contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Desktop Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-8 py-3 rounded-full mt-6 mx-auto w-[90%] max-w-5xl transition-all duration-300 ${
          isScrolled
            ? "bg-surface/95 shadow-2xl scale-[1.02]"
            : "bg-surface/80 backdrop-blur-xl shadow-[0_30px_60px_-15px_rgba(51,107,0,0.08)] shadow-xl"
        } border border-outline-variant/20 hover:scale-105 duration-300 hidden md:flex`}
      >
        <Link href="/" className="shrink-0 mr-8">
          <img
            src="/images/logo.png"
            alt="Unique Dental Care"
            className="h-10 w-auto object-contain"
          />
        </Link>
        <ul className="flex items-center space-x-6 flex-1 justify-center font-body-md text-[16px]">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`relative pb-1 hover:text-primary transition-colors duration-300 block font-medium ${
                    isActive
                      ? "text-primary font-bold border-b-2 border-primary"
                      : "text-on-surface-variant"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="shrink-0 ml-8">
          <Link href="/contact">
            <button className="bg-primary text-on-primary px-6 py-2 rounded-full font-label-md text-[14px] hover:scale-105 transition-transform duration-300 shadow-md hover:shadow-lg active:scale-95 cursor-pointer">
              Book Appointment
            </button>
          </Link>
        </div>
      </nav>

      {/* Mobile Navigation Header */}
      <div className="md:hidden w-full flex justify-between items-center px-6 py-4 bg-surface/95 backdrop-blur-md fixed top-0 left-0 z-50 shadow-sm border-b border-outline-variant/10">
        <Link href="/" className="shrink-0">
          <img
            src="/images/logo.png"
            alt="Unique Dental Care"
            className="h-8 w-auto object-contain"
          />
        </Link>
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="text-primary p-2 focus:outline-none"
        >
          <span className="material-symbols-outlined text-3xl">
            {isMobileMenuOpen ? "close" : "menu"}
          </span>
        </button>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-[68px] left-0 right-0 z-40 bg-surface/98 backdrop-blur-lg shadow-xl border-b border-outline-variant/20 px-6 py-8 flex flex-col space-y-6 md:hidden"
          >
            <ul className="flex flex-col space-y-4 font-body-md text-[18px]">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`block py-2 ${
                        isActive
                          ? "text-primary font-bold border-l-4 border-primary pl-3"
                          : "text-on-surface-variant hover:text-primary transition-colors pl-3"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="pt-4 border-t border-outline-variant/20">
              <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)}>
                <button className="w-full bg-primary text-on-primary py-3 rounded-full font-label-md text-[16px] shadow-md hover:shadow-lg active:scale-95 transition-all cursor-pointer">
                  Book Appointment
                </button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
