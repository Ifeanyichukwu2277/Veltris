import Image from "next/image";
import { FaQuoteRight, FaStar } from "react-icons/fa";

type props = {
  user: {
    id: number;
    name: string;
    role: string;
    image: string;
    rating: number;
    review: string;
  }
}

const ClientReviewCard = ({ user }: props) => {
  return (
    <div className="bg-gray-100 dark:bg-gray-800 rounded-lg m-2 p-6 relative flex flex-col h-full min-h-70">
      <FaQuoteRight className="w-8 h-8 absolute top-4 right-4 text-red-600 opacity-20" />

      <div className="flex items-center">
        {[...Array(user.rating)].map((_, i) => (
          <FaStar key={i} className="w-4 h-4 text-yellow-500" />
        ))}
      </div>

      <p className="mt-6 text-base text-gray-600 dark:text-gray-300 font-semibold flex-1">
        {user.review}
      </p>

      <div className="w-full h-[1.2px] bg-gray-400 opacity-20 mt-6 mb-4" />

      <div className="flex items-center space-x-4">
        {/* ✅ fixed size wrapper forces consistent image size */}
        <div className="relative w-12.5 h-12.5 shrink-0">
          <Image
            src={user.image}
            alt="img"
            fill
            className="rounded-full object-cover object-center"
          />
        </div>
        <div>
          <h1 className="text-gray-900 dark:text-gray-100 font-semibold text-sm">{user.name}</h1>
          <p className="text-gray-500 dark:text-gray-400 text-xs">{user.role}</p>
        </div>
      </div>
    </div>
  )
}

export default ClientReviewCard