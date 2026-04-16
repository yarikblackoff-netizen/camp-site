"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Menu, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

const navLinks = [
  { href: "#about", label: "О лагере" },
  { href: "#advantages", label: "Преимущества" },
  { href: "#sessions", label: "Смены" },
  { href: "#activities", label: "Программа" },
  { href: "#reviews", label: "Отзывы" },
  { href: "#faq", label: "FAQ" },
]

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
          ? "bg-white/80 backdrop-blur-xl shadow-sm border-b border-[#eadfce]"
          : "bg-transparent"
        }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link href="/" className="flex items-center shrink-0 pr-4">
            <Image
              src="/logo-header.png"
              alt="Ярче"
              width={200}
              height={75}
              priority
              className="h-10 md:h-11 w-auto object-contain opacity-95"
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-[#f68b1f] ${isScrolled ? "text-[#1f2a37]" : "text-white/90 hover:text-white"
                  }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="tel:+79001234567"
              className={`hidden md:flex items-center gap-2 text-sm font-medium ${isScrolled ? "text-[#1f2a37]" : "text-white"
                }`}
            >
              <Phone className="w-4 h-4" />
              +7 (900) 123-45-67
            </a>

            <Button
              asChild
              className="hidden sm:inline-flex bg-[#f68b1f] hover:bg-[#e57f18] text-white rounded-full px-5"
            >
              <Link href="#quiz">Записаться</Link>
            </Button>

            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild className="lg:hidden">
                <Button
                  variant="ghost"
                  size="icon"
                  className={isScrolled ? "text-[#1f2a37]" : "text-white"}
                >
                  <Menu className="w-6 h-6" />
                </Button>
              </SheetTrigger>

              <SheetContent side="right" className="w-[300px]">
                <div className="pt-4 pb-6">
                  <Image
                    src="/logo-header.png"
                    alt="Ярче"
                    width={180}
                    height={68}
                    className="h-10 w-auto object-contain"
                  />
                </div>

                <nav className="flex flex-col gap-4">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="text-lg font-medium text-[#1f2a37] hover:text-[#f68b1f] transition-colors py-2"
                    >
                      {link.label}
                    </Link>
                  ))}

                  <hr className="my-4" />

                  <a
                    href="tel:+79001234567"
                    className="flex items-center gap-2 text-[#1f2a37]"
                  >
                    <Phone className="w-5 h-5" />
                    +7 (900) 123-45-67
                  </a>

                  <Button asChild className="mt-4 w-full rounded-full bg-[#f68b1f] hover:bg-[#e57f18]">
                    <Link href="#quiz" onClick={() => setIsOpen(false)}>
                      Записаться
                    </Link>
                  </Button>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}