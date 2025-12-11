import React from 'react'

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-[#050505]"
    >
      <div className="max-w-7xl  mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-light mb-4">Loved by Developers</h2>
          <p className="text-slate-600 dark:text-slate-400">
            Join thousands of developers building with DesignUI
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              name: "Sarah Chen",
              role: "Frontend Developer",
              quote:
                "This design system cut our development time in half. The components are beautiful and easy to customize.",
            },
            {
              name: "Alex Kumar",
              role: "UI Designer",
              quote:
                "Finally, a component library that looks modern and works perfectly with Tailwind. Love the dark mode!",
            },
            {
              name: "Maria Garcia",
              role: "Tech Lead",
              quote:
                "Our entire team is more productive. The documentation is clear and the components are production-ready.",
            },
          ].map((testimonial, i) => (
            <div key={i} className="bg-white dark:bg-slate-900 p-6 rounded-xl">
              <p className="text-slate-600 dark:text-slate-400 mb-4">
                {testimonial.quote}
              </p>

              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full"></div>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
