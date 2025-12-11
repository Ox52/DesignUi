import React from "react";
import { ArrowRight } from "lucide-react";

export default function ComponentGallery() {
  const items = ["Buttons", "Cards", "Forms", "Modals", "Navigation", "Tables"];

  return (
    <section id="components" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extralight mb-4">Component Gallery</h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            50+ professionally designed components ready to use in your
            projects.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((component) => (
            <div
              key={component}
              className="group bg-slate-50 dark:bg-slate-800 p-6 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 transition-all cursor-pointer"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">{component}</h3>
                <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-[#c05d5dcb]  dark:group-hover:text-[#C05D5D] transition-colors" />
              </div>

              <p className="text-sm text-slate-600 dark:text-slate-400">
                Multiple variants with customizable options
              </p>

              <div className="mt-4 h-20 bg-white dark:bg-slate-900 rounded-lg flex items-center justify-center">
                <div className="w-16 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded opacity-50"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
