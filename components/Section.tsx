import { Check } from 'lucide-react';
import React from 'react'

export default function Section() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-light mb-4 ">Ready to Start Building?</h2>
        <p className="text-xl text-slate-600 dark:text-slate-400 mb-8">
          Get started with DesignUI today and ship your next project faster.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <button className="px-8 py-4 bg-[#C05D5D] text-white rounded-lg hover:bg-[#c05d5dcb] transition-all transform hover:scale-105">
            Get Started Free
          </button>
          <button className="px-8 py-4 border-2 border-slate-300 dark:border-slate-700 rounded-lg hover:border-[#C05D5D] dark:hover:border-[#c05d5dcb] transition-colors">
            Browse Components
          </button>
        </div>

        <div className="flex items-center justify-center space-x-6 text-sm text-slate-600 dark:text-slate-400">
          <div className="flex items-center space-x-2">
            <Check className="w-4 h-4 text-green-600" />
            <span>No credit card required</span>
          </div>
          <div className="flex items-center space-x-2">
            <Check className="w-4 h-4 text-green-600" />
            <span>Free forever</span>
          </div>
        </div>
      </div>
    </section>
  );
}
