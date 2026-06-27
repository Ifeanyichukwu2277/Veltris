"use client";

import Logo from "@/components/Helper/Logo"
import ThemeToggler from "@/components/Helper/ThemeToggler"
import { NAVLINKS } from "@/constant/constant"
import Link from "next/link"
import { useEffect, useState } from "react"
import { HiBars3BottomRight } from "react-icons/hi2"

type props = {
  openNav: () => void;
}

const Nav = ({ openNav }: props) => {

  const [NavBg, setNavBg] = useState(false)

  useEffect(() => {
    const handler = () => {
      if (window.scrollY >= 90) setNavBg(true)
      if (window.scrollY < 90) setNavBg(false)
    };
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, [])

  return (
    <div className={`transition-all ${NavBg ? "dark:bg-gray-900 bg-blue-950 shadow-md" : "fixed"}
     duration-200 h-[12vh] fixed z-100 w-full`}>
      <div className="flex items-center justify-between h-full w-[90%] xl:w-[80%] mx-auto">
        <Logo />

        <div className="hidden lg:flex items-center space-x-10">
          {NAVLINKS.map((link) => (
            <Link key={link.id} href={link.url}
              className="text-white hover:text-violet-400 font-semibold transition-all duration-200"
            >
              <p>{link.label}</p>
            </Link>
          ))}
        </div>

        <div className="flex items-center space-x-4">
          <a href="#" className="hidden lg:inline-flex box-border relative z-20 items-center justify-center
            px-8 py-3 overflow-hidden font-bold text-white transition-all duration-300 bg-blue-600 rounded-md
            cursor-pointer ring-offset-2 ring-1 ring-blue-300 ring-offset-blue-200
            hover:ring-offset-gray-500 focus:outline-none">
            <span className="relative z-20 flex items-center text-sm">
              Create Account
            </span>
          </a>

          <ThemeToggler />
          {/* ✅ hamburger now follows theme */}
          <HiBars3BottomRight
            onClick={openNav}
            className="w-8 h-8 cursor-pointer lg:hidden text-black dark:text-white transition-colors duration-300"
          />
        </div>
      </div>
    </div>
  )
}

export default Nav