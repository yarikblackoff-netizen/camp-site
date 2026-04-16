"use client"

import Image from "next/image"
import { MapPin, Tent, TreePine, Award } from "lucide-react"

const features = [
  {
    icon: Tent,
    title: "Глэмпинг 4 места",
    description: "Комфортное размещение в уютных тентах",
  },
  {
    icon: MapPin,
    title: "Жигулёвская кругосветка",
    description: "Уникальная территория с живописными маршрутами",
  },
  {
    icon: TreePine,
    title: "5-разовое питание",
    description: "Полноценное и вкусное питание каждый день",
  },
  {
    icon: Award,
    title: "24/7 медик",
    description: "Круглосуточное медицинское сопровождение",
  },
]

export function About() {
  return (
    <section
      id="about"
      className="relative py-20 md:py-28 overflow-hidden"
    >
      <div className="container relative z-10 mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative">
            <div className="grid grid-cols-12 gap-3 md:gap-4">
              {/* Large image top-left */}
              <div className="col-span-7 relative aspect-[4/3] rounded-[24px] overflow-hidden shadow-md">
                <Image
                  src="/images/glamping-tent.jpg"
                  alt="Глэмпинг палатки"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Small image top-right */}
              <div className="col-span-5 relative aspect-square rounded-[24px] overflow-hidden shadow-md">
                <Image
                  src="/images/kayaking.jpg"
                  alt="Каякинг на реке"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Small image bottom-left */}
              <div className="col-span-5 relative aspect-square rounded-[24px] overflow-hidden shadow-md">
                <Image
                  src="/images/archery.jpg"
                  alt="Стрельба из лука"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Large image bottom-right */}
              <div className="col-span-7 relative aspect-[4/3] rounded-[24px] overflow-hidden shadow-md">
                <Image
                  src="/images/campfire.jpg"
                  alt="У костра"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-[#f68b1f]/10 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-[#2f6fbb]/10 rounded-full blur-3xl pointer-events-none" />
          </div>

          <div>
            <span className="inline-block text-[#f68b1f] font-semibold mb-4">
              О лагере
            </span>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1f2a37] mb-6 text-balance">
              Лагерь «Ярче» — место, где дети растут через{" "}
              <span className="text-[#f68b1f]">реальный опыт</span>
            </h2>

            <p className="text-lg text-[#6b7280] mb-4 leading-relaxed">
              Смена пройдёт на базе нашего собственного лагеря «Ярче» — это уникальная
              территория, которая повторяет черты знаменитой «Жигулёвской кругосветки».
            </p>
            <p className="text-lg text-[#6b7280] mb-10 leading-relaxed">
              Здесь дети проживают в комфортных глэмпинг-тентах, где сочетание близости к природе
              и удобства делает наш лагерь идеальным местом для знакомства с туризмом.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="rounded-[24px] border border-[#eadfce] bg-white/85 backdrop-blur-sm p-5 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-[#fff1df] flex items-center justify-center">
                      <feature.icon className="w-6 h-6 text-[#f68b1f]" />
                    </div>

                    <div>
                      <h3 className="font-semibold text-[#1f2a37] mb-1">
                        {feature.title}
                      </h3>
                      <p className="text-sm text-[#6b7280]">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
