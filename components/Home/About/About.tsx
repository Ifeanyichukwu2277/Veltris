import Image from "next/image"
import { TbTargetArrow } from "react-icons/tb"
import { MdOutlineInsights } from "react-icons/md"
import { HiOutlineUsers } from "react-icons/hi2"

const brandDetails = [
  {
    id: 1,
    icon: <TbTargetArrow className="w-7 h-7 text-blue-500" />,
    title: "Strategy-First Thinking",
    description:
      "Every campaign we build starts with a clear direction. We study your market, your audience, and your competitors before a single ad is placed or a single word is written.",
  },
  {
    id: 2,
    icon: <MdOutlineInsights className="w-7 h-7 text-blue-500" />,
    title: "Data-Driven Results",
    description:
      "We don't guess — we measure. Our team uses real-time analytics to track performance, optimize spend, and make decisions that move the needle on revenue, not just vanity metrics.",
  },
  {
    id: 3,
    icon: <HiOutlineUsers className="w-7 h-7 text-blue-500" />,
    title: "Built for Long-Term Growth",
    description:
      "We partner with brands that want to scale sustainably. Our approach builds equity in your audience over time, so your marketing gets more effective the longer we work together.",
  },
]

const stats = [
  { id: 1, value: "53K", label: "Campaigns Launched" },
  { id: 2, value: "10K", label: "Clients Served" },
  { id: 3, value: "120", label: "Awards Won" },
]

const About = () => {
  return (
    <section className="pt-12 pb-24 bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
     <div className="w-[95%] xl:w-[92%] mx-auto space-y-16">

        
        <div className="relative w-full h-105 md:h-120 rounded-3xl overflow-hidden">
          <Image
            data-aos="fade-right"
            data-aos-anchor-placement="top-center"
            src="/Images/pexels-7.jpg"
            alt="Let's grow your brand together"
            fill
            className="object-cover object-center"
          />
        
          <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/50 to-transparent" />

          
          <div 
             data-aos="fade-left"
            data-aos-anchor-placement="top-center"
            data-aos-delay="200"
           className="absolute inset-0 flex flex-col justify-center px-10 md:px-16 max-w-2xl">
            <span className="text-blue-400 text-sm font-semibold tracking-widest uppercase mb-4">
              About Veltris
            </span>
            <h2 className="text-white text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Where Strategy Meets Creativity
            </h2>
            <p className="text-gray-300 mt-6 text-base md:text-lg leading-relaxed">
              We help ambitious brands find their direction, own their narrative,
              and reach their peak — with marketing that actually works.
            </p>
          </div>
        </div>

        
        <div 
        data-aos="fade-left"
           data-aos-anchor-placement="top-center"
           data-aos-delay="400"
        className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {brandDetails.map((item) => (
            <div
              key={item.id}
              className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-sm
              border border-gray-100 dark:border-gray-800
              hover:shadow-md transition-shadow duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950
              flex items-center justify-center mb-5">
                {item.icon}
              </div>
              <h3 className="text-gray-900 dark:text-white font-bold text-lg mb-3">
                {item.title}
              </h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm leading-7">
                {item.description}
              </p>
            </div>
          ))}
        </div>

      
        <div 
          data-aos="fade-up"
            data-aos-anchor-placement="top-center"
            data-aos-delay="600"
        className="grid grid-cols-3 divide-x divide-gray-200 dark:divide-gray-800
        bg-white dark:bg-gray-900 rounded-2xl shadow-sm
        border border-gray-100 dark:border-gray-800 overflow-hidden">
          {stats.map((stat) => (
            <div key={stat.id} className="flex flex-col items-center justify-center py-10 px-4">
              <span className="text-4xl md:text-5xl lg:text-6xl font-bold text-blue-600 dark:text-blue-400">
                {stat.value}
              </span>
              <span className="mt-2 text-gray-500 dark:text-gray-400 text-sm md:text-base font-medium text-center">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default About