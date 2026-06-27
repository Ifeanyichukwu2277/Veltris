"use client";

import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import ClientReviewCard from './ClientReviewCard';
export const userReviewData = [
  {
    id: 1,
    name: "Sarah Mitchell",
    role: "CEO, BrightEdge Studios",
    image: "/Images/Review-6.jpg",
    rating: 5,
    review: "Veltris transformed our online presence. Our conversion rate jumped by 47% in just 3 months.",
  },
  {
    id: 2,
    name: "James Okonkwo",
    role: "Founder, NovaTech Solutions",
    image: "/Images/Review-2.jpg",
    rating: 5,
    review: "Veltris stands out from every agency I've worked with. Our brand identity has never been stronger.",
  },
  {
    id: 3,
    name: "Priya Sharma",
    role: "Marketing Director, Luminary Co.",
    image: "/Images/Review-3.jpg",
    rating: 5,
    review: "Full rebrand and digital campaign delivered in record time. Every KPI exceeded expectations.",
  },
  {
    id: 4,
    name: "Daniel Ferreira",
    role: "COO, Apex Retail Group",
    image: "/Images/Review-7.jpg",
    rating: 4,
    review: "Our e-commerce revenue grew 62% after Veltris redesigned our funnel and ad strategy.",
  },
  {
    id: 8,
    name: "Marcus Ademola",
    role: "VP of Growth, FinTrack Pro",
    image: "/Images/Review-1.jpg",
    rating: 4,
    review: "Scaled our paid media from $10K to $100K monthly while maintaining a strong ROAS.",
  },
  {
    id: 9,
    name: "Fatima Al-Hassan",
    role: "Brand Manager, Zephyr Lifestyle",
    image: "/Images/Review-4.jpg",
    rating: 5,
    review: "Social media engagement up 200% and email open rates at an all-time high. Incredible team.",
  },
  {
    id: 10,
    name: "Ethan Caldwell",
    role: "Director, Summit Real Estate",
    image: "/Images/Review-5.jpg",
    rating: 5,
    review: "300+ qualified leads in the first month. Clear strategy, flawless execution, strong ROI.",
  },
];

const responsive = {
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 3,
    slidesToSlide: 1,
  },
  tablet: {
    breakpoint: { max: 1024, min: 640 },
    items: 2,
    slidesToSlide: 1,
  },
  mobile: {
    breakpoint: { max: 640, min: 0 },
    items: 1,
    slidesToSlide: 1,
  },
};

const ClientReview = () => {

  if (typeof window !== "undefined") {
    console.log("Window width:", window.innerWidth);
  }
  return (
    <div className="py-20">
      <div className="w-[80%] mx-auto">
        <div>
          <h1 className="text-red-500 dark:text-red-300 font-medium">
            Client Reviews
          </h1>
          <h1 className="text-3xl md:text-4xl lg:text-5xl text-gray-900 dark:text-gray-100 mt-4
            tracking-wider font-bold">
            Don't Just Take Our Words For It
          </h1>
        </div>

        <div className="mt-14">
          <Carousel
            arrows={true}
            responsive={responsive}
            ssr={true}
            infinite={true}
            autoPlay={true}
            autoPlaySpeed={5000}
            itemClass="flex"
          >
            {userReviewData.map((user) => (
              <div key={user.id} className="flex w-full">
                <ClientReviewCard user={user} />
              </div>
            ))}
          </Carousel>
        </div>
      </div>
    </div>
  )
  
}
  

export default ClientReview