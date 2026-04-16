"use client"

import Image from "next/image"
import { Users, Smile, MessageCircle, Compass, Heart } from "lucide-react"

const results = [
  {
    icon: Users,
    title: "Найдёт друзей",
    description: "Настоящая дружба, которая продолжается после лагеря",
    image: "/images/hero-kids.jpg",
  },
  {
    icon: Smile,
    title: "Станет увереннее",
    description: "Преодоление страхов и достижение целей",
    image: "/images/archery.jpg",
  },
  {
    icon: MessageCircle,
    title: "Научится общаться",
    description: "Навыки коммуникации и работы в команде",
    image: "/images/campfire.jpg",
  },
  {
    icon: Compass,
    title: "Станет самостоятельнее",
    description: "Ответственность за себя и свои решения",
    image: "/images/hiking.jpg",
  },
  {
    icon: Heart,
    title: "Полюбит активный отдых",
    description: "Откроет для себя спорт и приключения",
    image: "/images/kayaking.jpg",
  },
]

export function Results() {
  return (
    <section className="py-20 md:py-28 bg-background relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-primary font-semibold mb-4">Результаты</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
            Что изменится после смены
          </h2>
          <p className="text-lg text-muted-foreground">
            Реальные изменения, которые замечают родители
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {results.map((result, index) => (
            <div
              key={index}
              className="group relative text-center p-6 rounded-[24px] bg-white border border-[#eadfce] hover:border-[#f68b1f]/30 hover:shadow-lg hover:shadow-[#f68b1f]/5 transition-all duration-300 overflow-hidden"
            >
              {/* Blurred background image */}
              <div className="absolute inset-0 opacity-[0.08] group-hover:opacity-[0.12] transition-opacity duration-300">
                <Image
                  src={result.image}
                  alt=""
                  fill
                  className="object-cover blur-sm"
                />
              </div>
              
              <div className="relative z-10">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-[#fff1df] flex items-center justify-center mb-5 group-hover:bg-[#f68b1f] group-hover:scale-110 transition-all duration-300">
                  <result.icon className="w-8 h-8 text-[#f68b1f] group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-lg font-bold text-[#1f2a37] mb-2">{result.title}</h3>
                <p className="text-sm text-[#6b7280]">{result.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
