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
      <div className="flex items-center justify-between h-full w-[92%] 2xl:w-[80%] mx-auto gap-4">

        <div className="shrink-0">
          <Logo />
        </div>

        <div className="hidden xl:flex items-center gap-6 2xl:gap-10 shrink-0">
          {NAVLINKS.map((link) => (
            <Link key={link.id} href={link.url}
              className="text-white hover:text-violet-400 font-semibold whitespace-nowrap transition-all duration-200"
            >
              <p>{link.label}</p>
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <a href="#" className="hidden xl:inline-flex box-border relative z-20 items-center justify-center
            px-6 2xl:px-8 py-3 overflow-hidden font-bold text-white transition-all duration-300 bg-blue-600 rounded-md
            cursor-pointer ring-offset-2 ring-1 ring-blue-300 ring-offset-blue-200
            hover:ring-offset-gray-500 focus:outline-none whitespace-nowrap">
            <span className="relative z-20 flex items-center text-sm">
              Create Account
            </span>
          </a>

          <ThemeToggler />

          <HiBars3BottomRight
            onClick={openNav}
            className="w-8 h-8 cursor-pointer xl:hidden text-black dark:text-white transition-colors duration-300"
          />
        </div>
      </div>
    </div>
  )
}

export default Nav