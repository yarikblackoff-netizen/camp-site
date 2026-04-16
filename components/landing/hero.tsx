"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MapPin, Users, Calendar, Sparkles } from "lucide-react"
import { ConsultationModal } from "./consultation-modal"

export function Hero() {
  const [isConsultationOpen, setIsConsultationOpen] = useState(false)

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-kids.jpg"
          alt="Дети в лагере Ярче"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 pt-24 pb-16">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badges */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
            <Badge variant="secondary" className="bg-primary/90 text-primary-foreground border-0 px-4 py-2 text-sm">
              <Sparkles className="w-4 h-4 mr-2" />
              60% детей возвращаются
            </Badge>
            <Badge variant="secondary" className="bg-white/20 backdrop-blur-sm text-white border-white/30 px-4 py-2 text-sm">
              Осталось мало мест!
            </Badge>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 text-balance">
            Детский лагерь без гаджетов, где дети становятся{" "}
            <span className="text-primary">увереннее</span> и находят{" "}
            <span className="text-primary">друзей</span>
          </h1>

          {/* Subheadline */}
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8 text-white/90 mb-8">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-primary" />
              <span className="text-lg">8–16 лет</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-primary" />
              <span className="text-lg">Самарская область</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-primary" />
              <span className="text-lg">Глэмпинг на природе</span>
            </div>
          </div>

          {/* Price Trigger */}
          <p className="text-xl md:text-2xl text-white/80 mb-10">
            10 дней{" "}
            <span className="line-through text-white/50">42 500 ₽</span>{" "}
            <span className="text-primary font-bold">39 500 ₽</span>
            <br />
            <span className="text-white/60 text-base">Раннее бронирование: 34 500 / 36 500 / 39 500 ₽</span>
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="w-full sm:w-auto text-lg px-8 py-6 bg-primary hover:bg-primary/90 shadow-lg shadow-primary/30"
            >
              <Link href="#quiz">Подобрать смену</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto text-lg px-8 py-6 bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20 hover:text-white"
              onClick={() => setIsConsultationOpen(true)}
            >
              Получить консультацию
            </Button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-8 h-14 rounded-full border-2 border-white/40 flex items-start justify-center p-2">
            <div className="w-1.5 h-3 bg-white/60 rounded-full animate-pulse" />
          </div>
        </div>
      </div>

      <ConsultationModal
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
      />
    </section>
  )
}
