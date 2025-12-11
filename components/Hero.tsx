import { ArrowRight, Sparkles } from 'lucide-react';
import React from 'react'

export default function Hero() {
  return (
    <section className="pt-32 pb-20 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center">
        <div className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-50 dark:bg-blue-900/20 rounded-full mb-6">
          <Sparkles className="w-4 h-4 text-[#551616cb] dark:text-[#ea5c5c] " />
          <span className="text-sm text-[#551616cb] dark:text-[#ea5c5c] font-medium">
            Now with 50+ Components
          </span>
        </div>
        <h1
          className="
    text-5xl sm:text-6xl lg:text-7xl font-extralight mb-6 
    bg-gradient-to-r from-[#C05D5D] to-[#C05D5DCB]
    bg-clip-text text-transparent
  "
        >
          Build Beautiful Interfaces
        </h1>
        <p className="text-xl text-slate-600 dark:text-slate-400 mb-8 max-w-2xl mx-auto font-light">
          A modern design system with pre-built components, powered by Next.js,
          Tailwind CSS, and shadcn/ui. Start building in minutes.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-8 py-4 bg-[#a74444] text-white rounded-lg hover:bg-[#c05d5dcb]  transition-all transform hover:scale-105 flex items-center justify-center space-x-2">
            <span>Explore Components</span>
            <ArrowRight className="w-5 h-5" />
          </button>
          <button className="px-8 py-4 border-2 border-slate-300 dark:border-slate-700 rounded-lg hover:border-[#c05d5dcb] dark:hover:border-[#C05D5D] transition-colors">
            View Documentation
          </button>
        </div>
      </div>
    </section>
  );
}
