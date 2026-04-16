"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ChevronUp } from "lucide-react"

export function StickyButton() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling past hero section (roughly 100vh)
      setIsVisible(window.scrollY > window.innerHeight * 0.8)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  if (!isVisible) return null

  return (
    <div className="fixed bottom-4 left-4 right-4 z-50 md:left-auto md:right-6 md:bottom-6 flex items-center gap-3">
      {/* Mobile CTA */}
      <Button
        asChild
        size="lg"
        className="flex-1 md:flex-none shadow-lg shadow-primary/30 text-lg py-6"
      >
        <Link href="#quiz">Записаться в лагерь</Link>
      </Button>

      {/* Scroll to top */}
      <Button
        variant="outline"
        size="icon"
        onClick={scrollToTop}
        className="hidden md:flex bg-background shadow-lg h-12 w-12"
      >
        <ChevronUp className="w-5 h-5" />
      </Button>
    </div>
  )
}
