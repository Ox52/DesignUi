import { Code, Palette, Zap } from 'lucide-react';
import React from 'react'

export default function FeatureSection() {
  return (
    <section
      id="features"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-[#050505]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-medium mb-4"> why choose DesignUI</h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Everything you need to build modern web applications with confidence
            and speed.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-slate-900 p-8 rounded-xl shadow-sm hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-xl font-medium mb-2">Lightning Fast</h3>
              <p className="text-slate-600 dark:text-slate-400">
                Optimized components built with performance in mind. Load times
                that make users smile.
              </p>
            </div>
            <div className="bg-white dark:bg-slate-900 p-8 rounded-xl shadow-sm hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center mb-4">
                <Palette className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="text-xl font-medium  mb-2">Fully Customizable</h3>
              <p className="text-slate-600 dark:text-slate-400">
                Tailwind CSS utilities give you complete control over every
                design detail.
              </p>
            </div>
            <div className="bg-white dark:bg-slate-900 p-8 rounded-xl shadow-sm hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center mb-4">
                <Code className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="text-xl font-medium  mb-2">Developer Friendly</h3>
              <p className="text-slate-600 dark:text-slate-400">
                Clean code, excellent documentation, and TypeScript support out
                of the box.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
