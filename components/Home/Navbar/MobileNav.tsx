import { NAVLINKS } from "@/constant/constant"
import Link from "next/link"
import { CgClose } from "react-icons/cg";

type props = {
  showNav: boolean;
  closeNav: () => void;
}

const MobileNav = ({ closeNav, showNav }: props) => {

  const sideBarOpenClose = showNav ? "translate-x-0" : "translate-x-[100%]"

  return (
    <div>
      {/* Overlay */}
      <div className={`fixed ${sideBarOpenClose} inset-0 transform transition-all duration-500 z-1002
        bg-black opacity-70 w-full h-screen`} />

      {/* Drawer */}
      <div className={`${sideBarOpenClose} fixed inset-y-0 right-0 flex flex-col h-full transform
        transition-all duration-500 delay-300 w-[60%] sm:w-[45%] bg-white dark:bg-blue-900
        z-1050 pt-16 pb-10`}>

        {/* Close icon - follows theme */}
        <CgClose
          onClick={closeNav}
          className="absolute top-[0.7rem] right-[1.4rem] sm:w-8 sm:h-8 w-6 h-6 cursor-pointer
          text-black dark:text-white transition-colors duration-300"
        />

        {/* Nav Links */}
        <div className="flex flex-col space-y-6 flex-1">
          {NAVLINKS.map((link) => (
            <Link key={link.id} href={link.url}>
              <p className="text-black dark:text-white w-fit text-[20px] ml-12 border-b-[1.5px] pb-1
                border-black dark:border-white sm:text-[30px] hover:text-violet-400">
                {link.label}
              </p>
            </Link>
          ))}
        </div>

        {/* ✅ Create Account — full width, centered, with side padding */}
        <div className="px-6 mt-auto">
          <a href="#" className="flex items-center justify-center w-full
            px-6 py-3 font-bold text-white transition-all duration-300 bg-blue-600 rounded-md
            cursor-pointer ring-offset-2 ring-1 ring-blue-300 ring-offset-blue-200
            hover:bg-blue-700 focus:outline-none text-sm text-center">
            Create Account
          </a>
        </div>

      </div>
    </div>
  )
}

export default MobileNav