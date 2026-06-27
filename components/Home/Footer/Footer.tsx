import Logo from "@/components/Helper/Logo"
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa"
import { IoMailOpen } from "react-icons/io5"
import { FaLocationDot, FaPhone } from "react-icons/fa6"
import { MdKeyboardDoubleArrowRight } from "react-icons/md"

const footerLinks = {
  services: [
    "Brand Design",
    "Digital Marketing",
    "Video Editing",
    "Media Management",
    "Content Creation",
    "Web Development",
  ],
  company: [
    "About Us",
    "Our Team",
    "Careers",
    "Case Studies",
    "Blog",
    "Contact",
  ],
}

const socials = [
  { icon: <FaFacebookF className="w-4 h-4 text-white" />, hover: "hover:bg-blue-600" },
  { icon: <FaYoutube className="w-4 h-4 text-white" />, hover: "hover:bg-red-600" },
  { icon: <FaInstagram className="w-4 h-4 text-white" />, hover: "hover:bg-pink-600" },
  { icon: <FaLinkedinIn className="w-4 h-4 text-white" />, hover: "hover:bg-sky-600" },
]

const Footer = () => {
  return (
    <footer className="bg-gray-950 dark:bg-gray-900">

      <div className="w-[85%] mx-auto pt-16 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

          <div className="lg:col-span-1">
            <Logo />
            <p className="mt-5 text-sm text-gray-400 leading-7">
              Veltris is a full-service digital agency helping brands unlock their
              potential through creative design, data-driven marketing, and
              cutting-edge technology.
            </p>
            <div className="flex items-center gap-3 mt-7">
              {socials.map((s, i) => (
                <div
                  key={i}
                  className={`w-10 h-10 bg-gray-800 rounded-xl flex items-center justify-center
                    cursor-pointer transition-all duration-300 ${s.hover}`}
                >
                  {s.icon}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold text-base mb-6 relative after:content-['']
              after:block after:w-8 after:h-[2px] after:bg-pink-500 after:mt-2">
              Services
            </h3>
            <ul className="space-y-3">
              {footerLinks.services.map((item) => (
                <li key={item} className="flex items-center gap-1 group cursor-pointer">
                  <MdKeyboardDoubleArrowRight className="w-5 h-5 text-pink-500 shrink-0
                    group-hover:translate-x-1 transition-transform duration-200" />
                  <span className="text-sm text-gray-400 group-hover:text-white transition-colors duration-200">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold text-base mb-6 relative after:content-['']
              after:block after:w-8 after:h-[2px] after:bg-pink-500 after:mt-2">
              Company
            </h3>
            <ul className="space-y-3">
              {footerLinks.company.map((item) => (
                <li key={item} className="flex items-center gap-1 group cursor-pointer">
                  <MdKeyboardDoubleArrowRight className="w-5 h-5 text-pink-500 shrink-0
                    group-hover:translate-x-1 transition-transform duration-200" />
                  <span className="text-sm text-gray-400 group-hover:text-white transition-colors duration-200">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold text-base mb-6 relative after:content-['']
              after:block after:w-8 after:h-[2px] after:bg-pink-500 after:mt-2">
              Get In Touch
            </h3>
            <ul className="space-y-5">
              <li className="flex items-start gap-4">
                <div className="shrink-0 w-9 h-9 rounded-lg bg-gray-800 flex items-center justify-center">
                  <FaLocationDot className="w-4 h-4 text-pink-500" />
                </div>
                <p className="text-sm text-gray-400 leading-6">
                  123 Madison Avenue, New York<br />NY 10016, United States
                </p>
              </li>
              <li className="flex items-center gap-4">
                <div className="shrink-0 w-9 h-9 rounded-lg bg-gray-800 flex items-center justify-center">
                  <FaPhone className="w-4 h-4 text-pink-500" />
                </div>
                <p className="text-sm text-gray-400">+1 (913) 573-5830</p>
              </li>
              <li className="flex items-center gap-4">
                <div className="shrink-0 w-9 h-9 rounded-lg bg-gray-800 flex items-center justify-center">
                  <IoMailOpen className="w-4 h-4 text-pink-500" />
                </div>
                <p className="text-sm text-gray-400">veltris2244@gmail.com</p>
              </li>
            </ul>

            <div className="mt-8">
              <h4 className="text-white text-sm font-semibold mb-3">Subscribe to our newsletter</h4>
              <div className="flex items-center gap-0 rounded-xl overflow-hidden border border-gray-700">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="flex-1 bg-gray-800 text-sm text-gray-300 placeholder-gray-500
                    px-4 py-3 outline-none"
                />
                <button className="bg-pink-600 hover:bg-pink-700 transition-all duration-200
                  px-4 py-3 text-white text-sm font-semibold cursor-pointer whitespace-nowrap">
                  Subscribe
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>

      <div className="border-t border-gray-800">
        <div className="w-[85%] mx-auto py-6 flex flex-col sm:flex-row items-center
          justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © 2026 Veltris. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((item) => (
              <span key={item} className="text-gray-500 text-sm hover:text-white
                cursor-pointer transition-colors duration-200">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

    </footer>
  )
}

export default Footer