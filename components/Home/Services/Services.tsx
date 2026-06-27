import ServiceCard from "./ServiceCard"

const services = [
  {
    title: "Web Design & Development",
    icon: "/Images/s2 (1).png",
    description: "We craft visually stunning, high-performance websites tailored to your brand — built for conversions and seamless user experiences.",
  },
  {
    title: "Brand Identity & Strategy",
    icon: "/Images/s3 (1).png",
    description: "From logo design to brand guidelines, we shape identities that resonate with your audience and stand out in competitive markets.",
  },
  {
    title: "Social Media Management",
    icon: "/Images/s4 (1).png",
    description: "We manage your social presence end-to-end — content creation, scheduling, and engagement strategies that grow your following.",
  },
  {
    title: "24/7 Client Support",
    icon: "/Images/s5 (1).png",
    description: "Our dedicated support team is always on standby to assist you with updates, queries, and everything your business needs to keep moving.",
  },
  {
    title: "Email Marketing",
    icon: "/Images/s6 (1).png",
    description: "We design and execute targeted email campaigns that nurture leads, retain customers, and deliver measurable ROI for your business.",
  },
  {
    title: "Digital Marketing & SEO",
    icon: "/Images/u1 (1).jpg",
    description: "Drive organic growth and qualified traffic with our data-driven SEO strategies, paid ads management, and full-funnel digital campaigns.",
  },
]

const Services = () => {
  return (
    <div className="py-20 bg-[#eff3f6] dark:bg-gray-900">
      <div>
        <h1 className="text-red-500 dark:text-red-300 font-medium text-center">
          What We Offer
        </h1>
        <h1 className="text-center text-3xl md:text-4xl lg:text-5xl text-gray-900 dark:text-gray-100 mt-4 font-bold tracking-wider">
          Services Built to Grow Your Business
        </h1>
        <p className="text-center text-gray-500 dark:text-gray-400 mt-4 max-w-2xl mx-auto text-sm md:text-base leading-7 px-4">
          From strategy to execution, we deliver end-to-end digital solutions that help brands scale, connect, and thrive in todays competitive landscape.
        </p>
      </div>

      <div
        data-aos="fade-up"
        data-aos-anchor-placement="top-center"
        data-aos-delay="0"
        className="w-[80%] mx-auto mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
      >
        {services.map((service, index) => (
          <div
            key={service.title}
            data-aos="fade-up"
            data-aos-anchor-placement="top-center"
            data-aos-delay={String((index + 1) * 100)}
          >
            <ServiceCard
              title={service.title}
              icon={service.icon}
              description={service.description}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export default Services