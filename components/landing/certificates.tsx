"use client"

import { useState } from "react"
import Image from "next/image"
import { X, ChevronLeft, ChevronRight, Award } from "lucide-react"

// Placeholder certificates - replace with actual certificate images when available
const certificates = [
  {
    id: 1,
    title: "Грант Президентского фонда",
    image: "/images/hero-kids.jpg", // placeholder
  },
  {
    id: 2,
    title: "Победитель конкурса НКО",
    image: "/images/kayaking.jpg", // placeholder
  },
  {
    id: 3,
    title: "Грамота за вклад в развитие",
    image: "/images/campfire.jpg", // placeholder
  },
  {
    id: 4,
    title: "Диплом победителя",
    image: "/images/archery.jpg", // placeholder
  },
  {
    id: 5,
    title: "Благодарственное письмо",
    image: "/images/hiking.jpg", // placeholder
  },
  {
    id: 6,
    title: "Сертификат качества",
    image: "/images/glamping-tent.jpg", // placeholder
  },
]

export function Certificates() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  return (
    <section className="relative py-16 md:py-20 bg-[#f8f4ee] overflow-hidden">
      <div className="container relative z-10 mx-auto px-4">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-[#fff4e8] flex items-center justify-center">
            <Award className="w-6 h-6 text-[#f68b1f]" />
          </div>
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-[#1f2a37]">
              Наши грамоты и награды
            </h3>
            <p className="text-sm text-[#6b7280]">
              Подготовили карусель с грамотами и наградами, чтобы вы могли ознакомиться с достижениями лагеря и организации.
            </p>
          </div>
        </div>

        {/* Carousel */}
        <div className="relative -mx-4 px-4">
          <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide">
            {certificates.map((cert, index) => (
              <button
                key={cert.id}
                onClick={() => setLightboxIndex(index)}
                className="flex-shrink-0 snap-start w-44 sm:w-52 group cursor-pointer"
                type="button"
              >
                <div className="relative aspect-[3/4] rounded-[20px] overflow-hidden shadow-md border border-[#eadfce] bg-white group-hover:shadow-lg group-hover:-translate-y-1 transition-all duration-300">
                  <Image
                    src={cert.image}
                    alt={cert.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="text-xs font-medium text-white line-clamp-2">
                      {cert.title}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            onClick={() => setLightboxIndex(null)}
            className="absolute right-4 top-4 z-10 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            type="button"
          >
            <X className="w-6 h-6 text-white" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation()
              setLightboxIndex((prev) =>
                prev !== null && prev > 0 ? prev - 1 : certificates.length - 1
              )
            }}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-10 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            type="button"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation()
              setLightboxIndex((prev) =>
                prev !== null && prev < certificates.length - 1 ? prev + 1 : 0
              )
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            type="button"
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>

          <div
            className="relative w-full max-w-3xl h-[80vh] mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={certificates[lightboxIndex].image}
              alt={certificates[lightboxIndex].title}
              fill
              className="object-contain"
            />
          </div>

          {/* Title */}
          <div className="absolute bottom-16 left-1/2 -translate-x-1/2 text-center">
            <p className="text-white font-medium">
              {certificates[lightboxIndex].title}
            </p>
            <p className="text-white/60 text-sm">
              {lightboxIndex + 1} / {certificates.length}
            </p>
          </div>

          {/* Dots */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
            {certificates.map((_, index) => (
              <button
                key={index}
                onClick={(e) => {
                  e.stopPropagation()
                  setLightboxIndex(index)
                }}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === lightboxIndex
                    ? "bg-white"
                    : "bg-white/40 hover:bg-white/60"
                }`}
                type="button"
              />
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
