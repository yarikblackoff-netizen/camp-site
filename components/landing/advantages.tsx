"use client"

import Image from "next/image"
import {
  ShieldCheck,
  Tent,
  Smartphone,
  Trees,
  Users,
  Camera,
} from "lucide-react"

const advantages = [
  {
    icon: Tent,
    title: "Глэмпинг + приключения",
    description:
      "Проживание в сафари-тентах, активная программа и настоящий опыт лагерной жизни на природе.",
  },
  {
    icon: Smartphone,
    title: "Без гаджетов",
    description:
      "Живое общение, новые друзья, включённость в происходящее и развитие без экранов.",
  },
  {
    icon: Trees,
    title: "Приключенческая программа",
    description:
      "Походы, вода, костры, игры, маршруты и активности, которые запоминаются надолго.",
  },
  {
    icon: Users,
    title: "Взрослая команда",
    description:
      "С детьми работают педагоги и наставники с опытом, а не случайные люди на сезон.",
  },
  {
    icon: Camera,
    title: "Прозрачность для родителей",
    description:
      "Фото и видео из жизни лагеря помогают понимать, как проходит смена и как чувствует себя ребёнок.",
  },
  {
    icon: ShieldCheck,
    title: "Комфорт и безопасность",
    description:
      "Питание, бытовые условия, медицинское сопровождение и понятная организация каждого дня.",
  },
]

const mediaImages = [
  "/images/hero-kids.jpg",
  "/images/kayaking.jpg",
  "/images/campfire.jpg",
  "/images/archery.jpg",
]

export function Advantages() {
  return (
    <section
      id="advantages"
      className="relative py-20 md:py-28 bg-[#fffaf3] overflow-hidden"
    >
      <div className="container relative z-10 mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-block text-[#f68b1f] font-semibold mb-4">
            Преимущества
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1f2a37] mb-6 text-balance">
            Почему родители выбирают лагерь «Ярче»
          </h2>
          <p className="text-lg text-[#6b7280] leading-relaxed">
            Мы не просто собираем программу активностей. Мы создаём понятную,
            безопасную и живую среду, где ребёнок растёт через участие, общение,
            движение и настоящий опыт.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1.02fr_0.98fr] gap-10 lg:gap-14 items-start">
          <div>
            <p className="text-sm font-semibold text-[#f68b1f] mb-4">
              Посмотрите видео и убедитесь сами, что родительские тревоги у нас не оправдываются
            </p>

            <div className="grid grid-cols-2 gap-4">
              <div className="relative h-52 md:h-72 rounded-[28px] overflow-hidden shadow-sm">
                <Image
                  src={mediaImages[0]}
                  alt="Дети в лагере"
                  fill
                  className="object-cover"
                />
              </div>

              <div className="space-y-4">
                <div className="relative h-24 md:h-34 rounded-[24px] overflow-hidden shadow-sm">
                  <Image
                    src={mediaImages[1]}
                    alt="Активности лагеря"
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="relative h-24 md:h-34 rounded-[24px] overflow-hidden shadow-sm">
                  <Image
                    src={mediaImages[2]}
                    alt="Жизнь лагеря"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="col-span-2 relative h-44 md:h-56 rounded-[28px] overflow-hidden shadow-sm">
                <Image
                  src={mediaImages[3]}
                  alt="Программа лагеря"
                  fill
                  className="object-cover"
                />

                <div className="absolute inset-0 bg-black/20" />

                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 shadow-lg">
                    <div className="ml-1 h-0 w-0 border-y-[10px] border-y-transparent border-l-[16px] border-l-[#f68b1f]" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            {advantages.map((item, index) => (
              <div
                key={index}
                className="rounded-[24px] border border-[#eadfce] bg-white p-5 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-[#fff1df] flex items-center justify-center">
                    <item.icon className="w-6 h-6 text-[#f68b1f]" />
                  </div>

                  <div>
                    <h3 className="font-semibold text-[#1f2a37] mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#6b7280] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}