"use client"

import { useState } from "react"
import Image from "next/image"
import {
  Waves,
  Wind,
  Hammer,
  Backpack,
  Swords,
  Drama,
  GraduationCap,
  X,
  ChevronLeft,
  ChevronRight,
  type LucideIcon,
} from "lucide-react"

const directionGallery: Record<string, string[]> = {
  "Воздухоплаватели": ["/images/archery.jpg", "/images/hero-kids.jpg", "/images/hiking.jpg"],
  "Мореходы": ["/images/kayaking.jpg", "/images/hero-kids.jpg", "/images/campfire.jpg"],
  "Ремесленники": ["/images/campfire.jpg", "/images/hero-kids.jpg", "/images/glamping-tent.jpg"],
  "Туристы": ["/images/hiking.jpg", "/images/campfire.jpg", "/images/kayaking.jpg"],
  "Воин": ["/images/archery.jpg", "/images/hiking.jpg", "/images/hero-kids.jpg"],
  "Ролевик": ["/images/hero-kids.jpg", "/images/campfire.jpg", "/images/glamping-tent.jpg"],
  "Стань вожатым": ["/images/hero-kids.jpg", "/images/kayaking.jpg", "/images/archery.jpg"],
}

type Direction = {
  icon: LucideIcon
  title: string
  description: string
  price: string
  spots: number
  bg: string
  iconBg: string
  iconColor: string
}

const directions: Direction[] = [
  {
    icon: Wind,
    title: "Воздухоплаватели",
    description:
      "Изучение законов аэродинамики через практику: дети создают и запускают воздушных змеев, собирают модели планеров, проводят эксперименты с воздухом. Участники узнают, как устроено небо, и получают опыт конструирования.",
    price: "5 950 ₽",
    spots: 20,
    bg: "bg-[#eef6ff]",
    iconBg: "bg-[#dcecff]",
    iconColor: "text-[#2f6fbb]",
  },
  {
    icon: Waves,
    title: "Мореходы",
    description:
      "Водные приключения на сапах и катамаранах: управление, маневрирование, командная работа на воде. Водный поход с привалом, разведение костра, туристические испытания. Развитие уверенности на воде и вкуса к исследованию.",
    price: "4 750 ₽",
    spots: 30,
    bg: "bg-[#fff4e8]",
    iconBg: "bg-[#ffe4c2]",
    iconColor: "text-[#f68b1f]",
  },
  {
    icon: Hammer,
    title: "Ремесленники",
    description:
      "Творческая мастерская: работа с глиной, кожей, создание свечей, браслетов и полезных вещей своими руками. Дети осваивают ручной труд, развивают мелкую моторику и увозят домой результаты своего творчества.",
    price: "3 650 ₽",
    spots: 30,
    bg: "bg-[#f6f0ff]",
    iconBg: "bg-[#e7d9ff]",
    iconColor: "text-[#7c4dff]",
  },
  {
    icon: Backpack,
    title: "Туристы",
    description:
      "Настоящий поход с ночёвкой вне лагеря: костёр, песни под гитару, приготовление пищи на огне, переправы и узлы. Всё как в большом походе, но под присмотром опытных инструкторов. Школа самостоятельности и любви к природе.",
    price: "2 800 ₽",
    spots: 40,
    bg: "bg-[#eef9ee]",
    iconBg: "bg-[#d9f0d9]",
    iconColor: "text-[#3d8b40]",
  },
  {
    icon: Swords,
    title: "Воин",
    description:
      "Тактические игры и физическое развитие: ежедневный лазертаг, стрельба из лука, командные задания на выносливость и стратегию. Развитие дисциплины, командного духа и уверенности в своих силах.",
    price: "3 300 ₽",
    spots: 30,
    bg: "bg-[#fff0f0]",
    iconBg: "bg-[#ffd9d9]",
    iconColor: "text-[#d9485f]",
  },
  {
    icon: Drama,
    title: "Ролевик",
    description:
      "Погружение в мир живых ролевых игр: создание персонажей, сюжетов, костюмов и реквизита. Участники проживают истории, развивают воображение, учатся импровизировать и работать в команде через игровые механики.",
    price: "1 800 ₽",
    spots: 30,
    bg: "bg-[#fff8e8]",
    iconBg: "bg-[#ffeeb9]",
    iconColor: "text-[#d19a00]",
  },
  {
    icon: GraduationCap,
    title: "Стань вожатым",
    description:
      "Программа для старших участников: возможность попробовать себя в роли наставника. Помощь вожатым, организация игр и мероприятий, работа с младшими ребятами. Развитие лидерских качеств и ответственности. Участие по собеседованию.",
    price: "1 800 ₽",
    spots: 20,
    bg: "bg-[#eef5ff]",
    iconBg: "bg-[#dbe9ff]",
    iconColor: "text-[#2563eb]",
  },
]

export function Activities() {
  const [selectedDirection, setSelectedDirection] = useState<Direction | null>(null)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const mentorDirection = directions[6]
  const MentorIcon = mentorDirection.icon

  return (
    <section
      id="activities"
      className="relative py-20 md:py-28 bg-[#fffaf3] overflow-hidden"
    >
      <div className="container relative z-10 mx-auto px-4">
        <div className="grid lg:grid-cols-[0.95fr_1.05fr] gap-12 lg:gap-16 items-start">
          <div className="lg:sticky lg:top-28">
            <span className="inline-block text-[#f68b1f] font-semibold mb-4">
              Направления
            </span>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1f2a37] mb-6 text-balance">
              Направления внутри смен
            </h2>

            <p className="text-lg text-[#6b7280] mb-8 leading-relaxed">
              В каждой смене ребёнок может попасть в одну из программных траекторий.
              Это делает отдых более осмысленным: у смены есть не только общая тема,
              но и конкретное направление развития.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="rounded-[24px] bg-[#eef6ff] border border-[#d9eaff] p-5">
                <p className="text-sm text-[#6b7280] mb-1">Всего направлений</p>
                <p className="text-3xl font-bold text-[#1f2a37]">7</p>
              </div>

              <div className="rounded-[24px] bg-[#fff4e8] border border-[#f5dfc2] p-5">
                <p className="text-sm text-[#6b7280] mb-1">В смене направлений</p>
                <p className="text-3xl font-bold text-[#1f2a37]">до 2</p>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {directions.slice(0, 6).map((direction, index) => (
              <button
                key={index}
                onClick={() => setSelectedDirection(direction)}
                className={`rounded-[28px] border border-[#eadfce] p-6 shadow-sm hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(0,0,0,0.06)] transition-all duration-300 text-left cursor-pointer ${direction.bg}`}
                type="button"
              >
                <div className="flex items-start gap-4 mb-5">
                  <div
                    className={`flex-shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center ${direction.iconBg}`}
                  >
                    <direction.icon className={`w-7 h-7 ${direction.iconColor}`} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="text-xl font-bold text-[#1f2a37] mb-2">
                      {direction.title}
                    </h3>
                    <p className="text-sm text-[#6b7280] leading-relaxed">
                      {direction.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 pt-4 border-t border-black/5">
                  <span className="font-bold text-[#1f2a37]">{direction.price}</span>
                  <span className="inline-flex items-center rounded-full bg-white/70 px-3 py-1 text-sm text-[#6b7280]">
                    {direction.spots} мест
                  </span>
                </div>
              </button>
            ))}

            <button
              onClick={() => setSelectedDirection(mentorDirection)}
              className={`sm:col-span-2 rounded-[28px] border border-[#eadfce] p-6 shadow-sm hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(0,0,0,0.06)] transition-all duration-300 text-left cursor-pointer ${mentorDirection.bg}`}
              type="button"
            >
              <div className="flex flex-col md:flex-row md:items-center gap-5">
                <div
                  className={`flex-shrink-0 w-16 h-16 rounded-2xl flex items-center justify-center ${mentorDirection.iconBg}`}
                >
                  <MentorIcon className={`w-8 h-8 ${mentorDirection.iconColor}`} />
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="text-2xl font-bold text-[#1f2a37] mb-2">
                    {mentorDirection.title}
                  </h3>
                  <p className="text-[#6b7280] leading-relaxed">
                    {mentorDirection.description}
                  </p>
                </div>

                <div className="flex items-center gap-6 md:flex-shrink-0">
                  <div>
                    <p className="text-sm text-[#6b7280] mb-1">Стоимость</p>
                    <span className="text-xl font-bold text-[#1f2a37]">
                      {mentorDirection.price}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm text-[#6b7280] mb-1">Мест</p>
                    <span className="text-xl font-bold text-[#1f2a37]">
                      {mentorDirection.spots}
                    </span>
                  </div>
                </div>
              </div>
            </button>

            <div className="sm:col-span-2 rounded-[32px] bg-white border border-[#eadfce] p-6 md:p-8 shadow-sm">
              <div className="grid md:grid-cols-[1fr_auto] gap-6 items-center">
                <div>
                  <p className="text-sm font-semibold text-[#f68b1f] mb-2">
                    Важно
                  </p>
                  <h3 className="text-2xl md:text-3xl font-bold text-[#1f2a37] mb-3">
                    Направление — это не просто активность
                  </h3>
                  <p className="text-[#6b7280] leading-relaxed">
                    Это отдельный смысловой вектор внутри смены: ребёнок не просто
                    участвует в мероприятиях, а проходит свой опыт через выбранную
                    роль, интерес и формат взаимодействия.
                  </p>
                </div>

                <div className="flex flex-wrap md:flex-col gap-3">
                  <span className="rounded-full bg-[#eef6ff] px-4 py-2 text-sm font-medium text-[#2f6fbb]">
                    Выбор по интересам
                  </span>
                  <span className="rounded-full bg-[#fff4e8] px-4 py-2 text-sm font-medium text-[#f68b1f]">
                    Разный формат вовлечения
                  </span>
                  <span className="rounded-full bg-[#eef9ee] px-4 py-2 text-sm font-medium text-[#3d8b40]">
                    Больше пользы от смены
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {selectedDirection && (
        <div
          className="fixed inset-0 z-50 bg-black/70 px-4 py-6 flex items-center justify-center overflow-y-auto animate-in fade-in duration-200"
          onClick={() => setSelectedDirection(null)}
        >
          <div
            className={`relative max-w-lg w-full rounded-[32px] border border-[#eadfce] shadow-2xl animate-in zoom-in-95 fade-in duration-300 overflow-hidden ${selectedDirection.bg}`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedDirection(null)}
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 hover:bg-white transition-colors"
              type="button"
            >
              <X className="w-5 h-5 text-[#1f2a37]" />
            </button>

            <div className="p-6 md:p-8">
              <div className="flex items-center gap-4 mb-5">
                <div
                  className={`flex-shrink-0 w-16 h-16 rounded-2xl flex items-center justify-center ${selectedDirection.iconBg}`}
                >
                  <selectedDirection.icon className={`w-8 h-8 ${selectedDirection.iconColor}`} />
                </div>
                <h3 className="text-2xl font-bold text-[#1f2a37]">
                  {selectedDirection.title}
                </h3>
              </div>

              <p className="text-[#6b7280] leading-relaxed mb-6">
                {selectedDirection.description}
              </p>

              {/* Gallery */}
              <div className="mb-6">
                <p className="text-sm font-medium text-[#1f2a37] mb-3">Фото направления</p>
                <div className="grid grid-cols-3 gap-2">
                  {(directionGallery[selectedDirection.title] || []).map((src, idx) => (
                    <button
                      key={idx}
                      onClick={() => setLightboxIndex(idx)}
                      className="relative aspect-square rounded-xl overflow-hidden group cursor-pointer"
                      type="button"
                    >
                      <Image
                        src={src}
                        alt={`${selectedDirection.title} фото ${idx + 1}`}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-200" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 pt-5 border-t border-black/10">
                <div>
                  <p className="text-sm text-[#6b7280] mb-1">Стоимость</p>
                  <p className="text-xl font-bold text-[#1f2a37]">
                    {selectedDirection.price}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-[#6b7280] mb-1">Мест</p>
                  <p className="text-xl font-bold text-[#1f2a37]">
                    {selectedDirection.spots}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Direction Lightbox */}
      {selectedDirection && lightboxIndex !== null && (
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
              const images = directionGallery[selectedDirection.title] || []
              setLightboxIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : images.length - 1))
            }}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-10 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            type="button"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation()
              const images = directionGallery[selectedDirection.title] || []
              setLightboxIndex((prev) => (prev !== null && prev < images.length - 1 ? prev + 1 : 0))
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            type="button"
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>

          <div
            className="relative w-full max-w-4xl h-[70vh] mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={(directionGallery[selectedDirection.title] || [])[lightboxIndex] || ""}
              alt={`${selectedDirection.title} фото ${lightboxIndex + 1}`}
              fill
              className="object-contain"
            />
          </div>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
            {(directionGallery[selectedDirection.title] || []).map((_, idx) => (
              <button
                key={idx}
                onClick={(e) => {
                  e.stopPropagation()
                  setLightboxIndex(idx)
                }}
                className={`w-2 h-2 rounded-full transition-colors ${
                  idx === lightboxIndex ? "bg-white" : "bg-white/40 hover:bg-white/60"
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
