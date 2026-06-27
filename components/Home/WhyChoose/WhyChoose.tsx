import Image from "next/image"
import { BiSupport } from "react-icons/bi"
import { FaHammer, FaRocket } from "react-icons/fa"

const reasons = [
  {
    icon: <FaRocket className="text-white w-6 h-6" />,
    bg: "bg-red-600 dark:bg-pink-500",
    title: "Fast Turnaround, Zero Compromise",
    description:
      "We move at the speed of your business. Our streamlined workflows ensure projects are delivered on time — without cutting corners on quality.",
  },
  {
    icon: <FaHammer className="text-white w-6 h-6" />,
    bg: "bg-blue-600 dark:bg-indigo-400",
    title: "A Team That's Fully Invested",
    description:
      "You're not just another client. Our dedicated specialists treat your goals as their own, bringing strategy, creativity, and ownership to every project.",
  },
  {
    icon: <BiSupport className="text-white w-6 h-6" />,
    bg: "bg-green-600 dark:bg-yellow-400",
    title: "24/7 Support, Always On",
    description:
      "Questions don't keep business hours — and neither do we. Our support team is available around the clock to keep your operations running smoothly.",
  },
]

const WhyChoose = () => {
  return (
    <div className="py-20">
      <div className="w-[80%] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        
        <div
          data-aos="fade-left"
          data-aos-anchor-placement="top-center"
          data-aos-delay="0"
        >
          <h1 className="text-red-500 dark:text-red-300 font-medium">
            Why Choose Us
          </h1>
          <h1 className="text-2xl md:text-4xl lg:text-5xl leading-8 md:leading-12 lg:leading-14
            text-gray-900 dark:text-gray-100 mt-4 font-bold tracking-wider">
            We Don't Just Build Brands — We Scale Them
          </h1>
          <p className="mt-4 text-gray-500 dark:text-gray-300 leading-7">
            Partnering with us means working with a team that combines creative excellence
            with data-driven strategy. We understand what it takes to grow a business in
            today's digital landscape — and we deliver results that speak for themselves.
          </p>

          <div className="mt-8">
            {reasons.map((reason) => (
              <div key={reason.title} className="flex items-center space-x-6 mb-10">
                <div className={`shrink-0 flex items-center justify-center w-14 h-14 rounded-full ${reason.bg}`}>
                  {reason.icon}
                </div>
                <div className="flex-1">
                  <h1 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
                    {reason.title}
                  </h1>
                  <p className="mt-2 text-gray-500 dark:text-gray-300 leading-6 lg:w-[85%]">
                    {reason.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          data-aos="fade-right"
          data-aos-anchor-placement="top-center"
          data-aos-delay="100"
          className="relative w-full h-125 lg:h-150 rounded-2xl overflow-hidden"
        >
          <Image
            src="/Images/pexels-5.jpg"
            alt="Why choose Veltris"
            fill
            className="object-cover object-center"
          />
        </div>

      </div>
    </div>
  )
}

export default WhyChoose