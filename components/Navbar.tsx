'use client'
import React, { useState } from "react";
import {
  Moon,
  Sun,
  Menu,
  X,
  Sparkles,

} from "lucide-react";
import Link from "next/link";
import Hero from "./Hero";
import FeatureSection from "./FeatureSection";
import ComponentGallery from "./ComponentGallery";
import Testimonials from "./Testimonials";
import Section from "./Section";
import Footer from "./Footer";
export default function Navbar() {
    const [darkMode, setDarkMode] = useState(true);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const toggleDarkMode = () => setDarkMode(!darkMode);
  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen bg-white dark:bg-[#050505] text-[#050505] dark:text-white transition-colors duration-300">
        <nav className="fixed top-0 w-full bg-white/80 dark:bg-[#050505] backdrop-blur-lg border-b border-slate-200 dark:border-slate-800 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-6 h-6 text-[#C05D5D] dark:text-[#c05d5dcb] " />
                <span className="text-xl font-medium">DesignUI</span>
              </div>

              {/* Desktop view  */}

              <div className="hidden md:flex  items-center space-x-8">
                <Link
                  href="#features"
                  className="text-slate-600 dark:text-slate-300 hover:text-[#c05d5dcb]  dark:hover:text-[#C05D5D] transition-colors"
                >
                  Features
                </Link>
                <Link
                  href="#components"
                  className="text-slate-600 dark:text-slate-300 hover:text-[#c05d5dcb]  dark:hover:text-[#C05D5D] transition-colors"
                >
                  Components
                </Link>
                <Link
                  href="#testimonials"
                  className="text-slate-600 dark:text-slate-300 hover:text-[#c05d5dcb]  dark:hover:text-[#C05D5D] transition-colors"
                >
                  Testimonials
                </Link>
                <Link
                  href="#docs"
                  className="text-slate-600 dark:text-slate-300 hover:text-[#c05d5dcb]  dark:hover:text-[#C05D5D] transition-colors"
                >
                  Documentation
                </Link>
                <button
                  onClick={toggleDarkMode}
                  className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-[#050505] transition-colors"
                >
                  {darkMode ? (
                    <Sun className="w-5 h-5" />
                  ) : (
                    <Moon className="w-5 h-5" />
                  )}
                </button>
                <button className="px-4 py-2 bg-[#a74444]  text-white rounded-full hover:bg-[#c05d5dcb] transition-colors">
                  Get Started
                </button>
              </div>

              {/* mobile menu  */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2"
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>

          {/* mobile look */}

          {mobileMenuOpen && (
            <div className="md:hidden bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
              <div className="px-4 py-4 space-y-3">
                <a
                  href="#features"
                  className="block text-slate-600 dark:text-slate-300 hover:text-[#c05d5dcb]"
                >
                  Features
                </a>
                <a
                  href="#components"
                  className="block text-slate-600 dark:text-slate-300 hover:text-[#c05d5dcb]"
                >
                  Components
                </a>
                <a
                  href="#testimonials"
                  className="block text-slate-600 dark:text-slate-300 hover:text-[#c05d5dcb]"
                >
                  Testimonials
                </a>
                <a
                  href="#docs"
                  className="block text-slate-600 dark:text-slate-300 hover:text-[#c05d5dcb]"
                >
                  Documentation
                </a>

                <button
                  onClick={toggleDarkMode}
                  className="flex items-center space-x-2 text-slate-600 dark:text-slate-300"
                >
                  {darkMode ? (
                    <Sun className="w-5 h-5" />
                  ) : (
                    <Moon className="w-5 h-5" />
                  )}
                  <span>Toggle Theme</span>
                </button>
              </div>
            </div>
          )}
        </nav>
        <Hero />
        <FeatureSection />
        <ComponentGallery />
        <Testimonials />
        <Section />
        <Footer />
      </div>
    </div>
  );
}
