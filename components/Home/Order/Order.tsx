"use client";

const Order = () => {
  return (
    <div
      data-aos="zoom-in"
      data-aos-anchor-placement="top-center"
      data-aos-delay="0"
      className="py-20 bg-[#eff3f6] dark:bg-gray-900"
    >
      <div className="w-[85%] mx-auto">
        <div className="relative rounded-3xl overflow-hidden bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700">

          <div className="grid grid-cols-1 lg:grid-cols-2">

            <div className="p-12 md:p-16 flex flex-col justify-center">
              <span className="inline-flex items-center gap-2 text-pink-600 font-semibold text-sm tracking-widest uppercase mb-5">
                <span className="block w-8 h-[2px] bg-pink-600" />
                Work With Us
              </span>

              <h2 className="text-gray-900 dark:text-white text-3xl md:text-4xl lg:text-5xl font-bold leading-tight tracking-tight">
                Ready to Take Your Brand to the Next Level?
              </h2>

              <p className="mt-6 text-gray-500 dark:text-gray-300 leading-7 text-sm md:text-base max-w-md">
                Let's turn your vision into reality. Book a free session with our team
                and discover exactly how we can help your business grow.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <button className="group px-8 py-4 rounded-full bg-pink-600 text-white font-semibold
                  text-sm hover:bg-pink-700 transition-all duration-300 cursor-pointer flex items-center gap-2">
                  Book a Free Call
                  <svg
                    className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                    fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </button>

                <button className="px-8 py-4 rounded-full border border-gray-300 dark:border-gray-600
                  text-gray-700 dark:text-gray-200 font-semibold text-sm
                  hover:border-pink-600 hover:text-pink-600 dark:hover:text-pink-400
                  transition-all duration-300 cursor-pointer">
                  See Our Work
                </button>
              </div>
            </div>

            <div className="bg-[#eff3f6] dark:bg-gray-700/40 p-12 md:p-16 flex flex-col justify-center gap-8
              border-t lg:border-t-0 lg:border-l border-gray-100 dark:border-gray-700">
              {[
                {
                  number: "01",
                  title: "Book a discovery call",
                  desc: "Tell us about your brand, goals, and what you're looking to achieve.",
                },
                {
                  number: "02",
                  title: "Receive your proposal",
                  desc: "We'll put together a clear, honest plan with scope, timeline, and pricing.",
                },
                {
                  number: "03",
                  title: "Watch your brand grow",
                  desc: "We execute with precision — you stay informed and in control throughout.",
                },
              ].map((step) => (
                <div key={step.number} className="flex items-start gap-5 group">
                  <span className="shrink-0 text-3xl font-bold text-gray-200 dark:text-gray-600
                    group-hover:text-pink-500 transition-colors duration-300 leading-none">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="text-gray-800 dark:text-gray-100 font-semibold text-base mb-1">
                      {step.title}
                    </h3>
                    <p className="text-gray-500 dark:text-gray-400 text-sm leading-6">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Order;