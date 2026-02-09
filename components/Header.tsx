 "use client"

import { useEffect, useState } from "react"

export default function Header() {
  const [isSticky, setIsSticky] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY

      // Make header sticky after small scroll
      setIsSticky(currentScrollY > 80)

      // SCROLL DOWN → HIDE HEADER
      if (currentScrollY > lastScrollY && currentScrollY > 120) {
        setIsVisible(false)
      }

      // SCROLL UP → SHOW HEADER
      if (currentScrollY < lastScrollY) {
        setIsVisible(true)
      }

      setLastScrollY(currentScrollY)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [lastScrollY])

  return (
    <header
      className={`
        transition-transform transition-opacity duration-500 ease-in-out
        ${
          isSticky
            ? "fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-[#FBF7F2]/70 shadow-sm"
            : "relative bg-[#FBF7F2]"
        }
        ${
          isVisible
            ? "translate-y-0 opacity-100"
            : "-translate-y-full opacity-0"
        }
      `}
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-8 flex items-center justify-between">

        {/* LOGO */}
        <div className="font-serif text-[#1F3A1F] text-4xl leading-none tracking-wide">
          Lilac Template
        </div>

        {/* NAV */}
        <nav className="flex items-center gap-8 text-lg text-[#1F3A1F]">
          <a href="#" className="hover:opacity-70 transition">
            Blog
          </a>
          <a href="#" className="hover:opacity-70 transition">
            Contact
          </a>
        </nav>

      </div>
    </header>
  )
}
