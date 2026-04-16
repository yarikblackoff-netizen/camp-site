"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Reveal } from "@/components/ui/reveal"
import {
  Calendar,
  Users,
  Flame,
  Clock,
  MapPin,
  X,
  CheckCircle2,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"

type Session = {
  id: number
  title: string
  subtitle: string
  theme: string
  dates: string
  age: string
  duration: string
  price: string
  oldPrice: string
  spots: number
  isHot: boolean
  accent: string
  accentSoft: string
  description: string
  activities: string[]
  directions: string[]
  image: string
}

const sessions: Session[] = [
  {
    id: 1,
    title: "Смена 1",
    subtitle: "Старт летних приключений",
    theme: "Мореходы / Туристы",
    dates: "1–10 июня",
    age: "8–16 лет",
    duration: "10 дней",
    price: "34 500 ₽",
    oldPrice: "39 500 ₽",
    spots: 8,
    isHot: true,
    accent: "bg-[#6aa9e9]",
    accentSoft: "bg-[#eaf4ff]",
    description:
      "Первая летняя смена для детей, которые хотят ярко войти в сезон, познакомиться с лагерем и попробовать себя в приключенческих форматах.",
    activities: [
      "Сплавы на байдарках",
      "Походы",
      "Командные игры",
      "Костры",
      "Квесты",
      "Туристические испытания",
    ],
    directions: ["Мореходы", "Туристы"],
    image: "/images/hiking.jpg",
  },
  {
    id: 2,
    title: "Смена 2",
    subtitle: "Вода, движение, вызов",
    theme: "Мореходы / Воин",
    dates: "11–20 июня",
    age: "8–16 лет",
    duration: "10 дней",
    price: "39 500 ₽",
    oldPrice: "42 500 ₽",
    spots: 6,
    isHot: false,
    accent: "bg-[#f3c89a]",
    accentSoft: "bg-[#fff4e8]",
    description:
      "Смена с упором на водные активности, приключения, спортивные испытания и развитие уверенности.",
    activities: [
      "Байдарки",
      "Лазертаг",
      "Стрельба из лука",
      "Походы",
      "Командные задания",
      "Вечерние костры",
    ],
    directions: ["Мореходы", "Воин"],
    image: "/images/kayaking.jpg",
  },
  {
    id: 3,
    title: "Смена 3",
    subtitle: "Команда и драйв",
    theme: "Мореходы / Воин",
    dates: "21–30 июня",
    age: "8–16 лет",
    duration: "10 дней",
    price: "39 500 ₽",
    oldPrice: "42 500 ₽",
    spots: 12,
    isHot: false,
    accent: "bg-[#9fd39b]",
    accentSoft: "bg-[#eef9ee]",
    description:
      "Активная смена для детей, которым важны движение, драйв, вода, командные приключения и новые друзья.",
    activities: [
      "Сплавы",
      "Тактические игры",
      "Ориентирование",
      "Квесты",
      "Командные состязания",
    ],
    directions: ["Мореходы", "Воин"],
    image: "/images/archery.jpg",
  },
  {
    id: 4,
    title: "Смена 4",
    subtitle: "Большая июльская программа",
    theme: "Туристы / Воин",
    dates: "1–14 июля",
    age: "8–16 лет",
    duration: "14 дней",
    price: "55 300 ₽",
    oldPrice: "62 000 ₽",
    spots: 5,
    isHot: true,
    accent: "bg-[#f2a6a6]",
    accentSoft: "bg-[#fff0f0]",
    description:
      "Длинная насыщенная смена с походной романтикой, навыками самостоятельности и активными играми.",
    activities: [
      "Походы",
      "Ночёвки",
      "Лазертаг",
      "Стрельба из лука",
      "Командные игры",
      "Большой костёр",
    ],
    directions: ["Туристы", "Воин"],
    image: "/images/campfire.jpg",
  },
  {
    id: 5,
    title: "Смена 5",
    subtitle: "Природа и ремёсла",
    theme: "Туристы / Ремесленники",
    dates: "16–29 июля",
    age: "8–16 лет",
    duration: "14 дней",
    price: "55 300 ₽",
    oldPrice: "62 000 ₽",
    spots: 10,
    isHot: false,
    accent: "bg-[#c8baf3]",
    accentSoft: "bg-[#f4efff]",
    description:
      "Смена для тех, кто любит сочетание природы, походной жизни и творчества руками.",
    activities: [
      "Походы",
      "Туристические испытания",
      "Мастер-классы",
      "Ремесленные занятия",
      "Командные игры",
    ],
    directions: ["Туристы", "Ремесленники"],
    image: "/images/hiking.jpg",
  },
  {
    id: 6,
    title: "Смена 6",
    subtitle: "Творчество и открытия",
    theme: "Воздухоплаватели / Ремесленники",
    dates: "30 июля – 8 августа",
    age: "8–16 лет",
    duration: "10 дней",
    price: "39 500 ₽",
    oldPrice: "42 500 ₽",
    spots: 14,
    isHot: false,
    accent: "bg-[#f5c26b]",
    accentSoft: "bg-[#fff6e8]",
    description:
      "Смена для любознательных детей: творчество, эксперименты, воздух, конструкции и новые открытия.",
    activities: [
      "Воздушные змеи",
      "Модели",
      "Творческие мастерские",
      "Игры",
      "Командные задания",
    ],
    directions: ["Воздухоплаватели", "Ремесленники"],
    image: "/images/kayaking.jpg",
  },
  {
    id: 7,
    title: "Смена 7",
    subtitle: "Свобода и лагерь",
    theme: "Воздухоплаватели / Туристы",
    dates: "9–18 августа",
    age: "8–16 лет",
    duration: "10 дней",
    price: "37 500 ₽",
    oldPrice: "42 500 ₽",
    spots: 9,
    isHot: false,
    accent: "bg-[#9ad0c8]",
    accentSoft: "bg-[#ecf9f6]",
    description:
      "Финальные летние приключения с упором на свободу, движение, природу и настоящую лагерную атмосферу.",
    activities: [
      "Походы",
      "Воздушные активности",
      "Ориентирование",
      "Командные квесты",
      "Костры",
    ],
    directions: ["Воздухоплаватели", "Туристы"],
    image: "/images/archery.jpg",
  },
  {
    id: 8,
    title: "Смена 8",
    subtitle: "Финал сезона",
    theme: "Воздухоплаватели / Туристы",
    dates: "19–28 августа",
    age: "8–16 лет",
    duration: "10 дней",
    price: "39 500 ₽",
    oldPrice: "42 500 ₽",
    spots: 7,
    isHot: true,
    accent: "bg-[#78b8ff]",
    accentSoft: "bg-[#edf5ff]",
    description:
      "Заключительная смена сезона с лучшими форматами лагеря, насыщенной программой и сильной командной атмосферой.",
    activities: [
      "Большой финальный квест",
      "Походы",
      "Командные игры",
      "Воздушные активности",
      "Прощальный костёр",
    ],
    directions: ["Воздухоплаватели", "Туристы"],
    image: "/images/campfire.jpg",
  },
]

const galleryImages = [
  "/images/hero-kids.jpg",
  "/images/kayaking.jpg",
  "/images/campfire.jpg",
  "/images/archery.jpg",
  "/images/hiking.jpg",
]

export function Sessions() {
  const [selectedSession, setSelectedSession] = useState<Session | null>(null)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  return (
    <section
      id="sessions"
      className="relative py-20 md:py-28 bg-[#f8f4ee] overflow-hidden"
    >
      <div className="container relative z-10 mx-auto px-4">
        <Reveal direction="up">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block text-[#f68b1f] font-semibold mb-4">
              Смены 2026
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1f2a37] mb-6 text-balance">
              Выберите смену лагеря «Ярче»
            </h2>
            <p className="text-lg text-[#6b7280]">
              8 смен с разной тематикой, активностями и направлениями внутри программы
            </p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">
          {sessions.map((session, index) => (
            <Reveal
              key={session.id}
              delay={index * 90}
              direction={index % 2 === 0 ? "left" : "right"}
            >
              <Card className="group card-lift overflow-hidden rounded-[28px] border border-[#eadfce] bg-white shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_22px_46px_rgba(0,0,0,0.10)] hover:scale-[1.01] transition-all duration-300">
                <div className="relative h-52">
                  <Image
                    src={session.image}
                    alt={session.title}
                    fill
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                  <div className="absolute inset-0 z-10 flex flex-col justify-between p-5">
                    <div className="flex flex-wrap gap-2">
                      {session.isHot && (
                        <Badge className="bg-white text-[#f68b1f] border-0 shadow-sm gap-1">
                          <Flame className="w-3 h-3" />
                          Хит
                        </Badge>
                      )}

                      {session.spots <= 10 && (
                        <Badge className="bg-[#2f6fbb] text-white border-0 shadow-sm">
                          Осталось {session.spots} мест
                        </Badge>
                      )}
                    </div>

                    <div>
                      <h3 className="text-[30px] leading-none font-bold text-white mb-2">
                        {session.title}
                      </h3>
                      <p className="text-white/90 text-sm font-medium">
                        {session.subtitle}
                      </p>
                    </div>
                  </div>
                </div>

                <CardContent className="p-6">
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <p className="text-sm font-semibold text-[#2f6fbb]">{session.dates}</p>
                    <div className="flex flex-col items-end">
                      <span className="text-xs text-[#9ca3af] line-through whitespace-nowrap">
                        {session.oldPrice}
                      </span>
                      <span className="text-xl sm:text-2xl font-bold text-[#1f2a37] whitespace-nowrap">
                        {session.price}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-[#6b7280] mb-4 line-clamp-2">
                    {session.description}
                  </p>

                  <div className="mb-5">
                    <p className="text-[10px] uppercase tracking-wide text-[#9ca3af] font-medium mb-2">
                      Направления в смене
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {session.directions.map((direction, idx) => (
                        <span
                          key={idx}
                          className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium text-[#1f2a37] ${session.accentSoft}`}
                        >
                          {direction}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4 text-sm text-[#6b7280] mb-6">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-[#f68b1f]" />
                      {session.dates}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Users className="w-4 h-4 text-[#f68b1f]" />
                      {session.age}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-[#f68b1f]" />
                      {session.duration}
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Button
                      className="flex-1 rounded-full bg-[#f68b1f] hover:bg-[#e57f18] text-white"
                      onClick={() => setSelectedSession(session)}
                    >
                      Подробнее
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      className="flex-1 rounded-full border-[#d9cdbd] text-[#1f2a37] hover:bg-[#f8f4ee]"
                    >
                      <Link href="#quiz">Записаться</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>

      {selectedSession && (
        <div
          className="fixed inset-0 z-[100] bg-black/70 px-4 py-6 md:px-6 md:py-8 flex items-start justify-center overflow-y-auto"
          onClick={() => setSelectedSession(null)}
        >
          <div
            className="relative w-full max-w-4xl rounded-[32px] bg-white border border-[#eadfce] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedSession(null)}
              className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white border border-[#eadfce] hover:bg-[#f8f4ee] transition-colors"
              type="button"
            >
              <X className="w-5 h-5 text-[#1f2a37]" />
            </button>

            <div className="relative h-56 md:h-72">
              <Image
                src={selectedSession.image}
                alt={selectedSession.title}
                fill
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />

              <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end">
                <div className="flex flex-wrap gap-2 mb-4">
                  {selectedSession.directions.map((direction, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center rounded-full bg-white/90 px-3 py-1 text-sm font-medium text-[#1f2a37]"
                    >
                      {direction}
                    </span>
                  ))}
                </div>

                <h3 className="text-3xl md:text-5xl font-bold text-white mb-2">
                  {selectedSession.title}
                </h3>
                <p className="text-white/90 text-base md:text-lg font-medium">
                  {selectedSession.subtitle}
                </p>
              </div>
            </div>

            <div className="max-h-[calc(100dvh-22rem)] md:max-h-[calc(100dvh-24rem)] overflow-y-auto p-6 md:p-8 pb-10 space-y-8">
              <div className="flex flex-wrap gap-3">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#f8f4ee] px-4 py-2 text-sm text-[#1f2a37]">
                  <Calendar className="w-4 h-4 text-[#f68b1f]" />
                  {selectedSession.dates}
                </div>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#f8f4ee] px-4 py-2 text-sm text-[#1f2a37]">
                  <Users className="w-4 h-4 text-[#f68b1f]" />
                  {selectedSession.age}
                </div>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#f8f4ee] px-4 py-2 text-sm text-[#1f2a37]">
                  <Clock className="w-4 h-4 text-[#f68b1f]" />
                  {selectedSession.duration}
                </div>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#f8f4ee] px-4 py-2 text-sm text-[#1f2a37]">
                  <MapPin className="w-4 h-4 text-[#f68b1f]" />
                  Осталось мест: {selectedSession.spots}
                </div>
              </div>

              <div className="rounded-[20px] bg-gradient-to-br from-[#eef9ee] to-[#f0fff4] border border-[#d4e8d4] p-5">
                <p className="font-semibold text-[#1f2a37] mb-2">
                  Вы можете быть спокойны за ребёнка.
                </p>
                <p className="text-sm text-[#4b5563] leading-relaxed mb-2">
                  Без телефонов — но с живым общением, друзьями и постоянной занятостью.
                  <br />
                  Рядом всегда взрослый, который вовлечён и поддерживает.
                </p>
                <p className="text-sm font-medium text-[#3d8b40]">
                  Вы точно знаете, что с ребёнком всё хорошо.
                </p>
              </div>

              <div>
                <h4 className="text-lg font-bold text-[#1f2a37] mb-3">О лагере</h4>
                <p className="text-[#6b7280] leading-relaxed">
                  Смена проходит на базе собственного лагеря «Ярче». Это пространство, где сочетаются природа, свобода и комфорт. Дети живут в глэмпинг-тентах и получают настоящий опыт лагерной жизни.
                </p>
              </div>

              <div className="rounded-[20px] bg-[#f8f4ee] border border-[#eadfce] p-5">
                <h4 className="text-base font-bold text-[#1f2a37] mb-3">Комфорт и безопасность</h4>
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#f68b1f] flex-shrink-0" />
                    <span className="text-sm text-[#4b5563]">5-разовое питание</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#f68b1f] flex-shrink-0" />
                    <span className="text-sm text-[#4b5563]">Размещение по 4 человека</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#f68b1f] flex-shrink-0" />
                    <span className="text-sm text-[#4b5563]">Круглосуточное медицинское сопровождение</span>
                  </div>
                </div>
              </div>

              <div className="grid lg:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-lg font-bold text-[#1f2a37] mb-3">О смене</h4>
                  <p className="text-[#6b7280] leading-relaxed">
                    {selectedSession.description}
                  </p>
                </div>

                <div>
                  <h4 className="text-lg font-bold text-[#1f2a37] mb-3">Мероприятия</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {selectedSession.activities.map((activity, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 rounded-xl bg-[#f8f4ee] px-3 py-2"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#f68b1f] flex-shrink-0" />
                        <span className="text-xs text-[#1f2a37]">{activity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="rounded-[20px] bg-[#edf5ff] border border-[#d7e6fa] p-5">
                <h4 className="text-base font-bold text-[#1f2a37] mb-4">Стоимость и этапы бронирования</h4>
                <div className="space-y-3 mb-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[#4b5563]">Первые 10 мест</span>
                    <span className="font-bold text-[#2f6fbb]">34 500 ₽</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[#4b5563]">Далее</span>
                    <span className="font-bold text-[#2f6fbb]">36 500 ₽</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[#4b5563]">Стандартная цена</span>
                    <span className="font-bold text-[#2f6fbb]">39 500 ₽</span>
                  </div>
                </div>
                <div className="pt-3 border-t border-[#d7e6fa]">
                  <p className="text-sm text-[#6b7280]">Текущая стоимость этой смены:</p>
                  <p className="text-2xl font-bold text-[#1f2a37]">{selectedSession.price}</p>
                </div>
              </div>

              <div>
                <h4 className="text-lg font-bold text-[#1f2a37] mb-4">Фото с предыдущих смен</h4>
                <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide -mx-2 px-2">
                  {galleryImages.map((src, idx) => (
                    <button
                      key={idx}
                      onClick={() => setLightboxIndex(idx)}
                      className="flex-shrink-0 snap-start w-52 h-36 md:w-64 md:h-44 relative rounded-2xl overflow-hidden group cursor-pointer shadow-md hover:shadow-xl transition-shadow duration-300"
                      type="button"
                    >
                      <Image
                        src={src}
                        alt={`Фото лагеря ${idx + 1}`}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white text-sm font-medium">
                          Открыть
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-lg font-bold text-[#1f2a37] mb-3">Направления в смене</h4>
                <p className="text-[#6b7280] leading-relaxed mb-5">
                  Перед началом смены ребёнок выбирает направление. Это отдельная часть программы, где он развивается в том, что ему действительно интересно.
                </p>

                <div className="grid sm:grid-cols-2 gap-4">
                  {selectedSession.directions.map((direction) => {
                    const directionData: Record<string, { emoji: string; desc: string; price: string; spots: number }> = {
                      "Мореходы": {
                        emoji: "🌊",
                        desc: "Водные маршруты, сапы и катамараны. Командная работа и уверенность на воде.",
                        price: "4 750 ₽",
                        spots: 30,
                      },
                      "Туристы": {
                        emoji: "🏕",
                        desc: "Походы, костры, ночёвки и навыки выживания. Опыт самостоятельности и жизни в природе.",
                        price: "2 800 ₽",
                        spots: 40,
                      },
                      "Стань вожатым": {
                        emoji: "🎓",
                        desc: "Лидерство, помощь вожатым и организация мероприятий. Развитие ответственности и уверенности.",
                        price: "1 800 ₽",
                        spots: 20,
                      },
                      "Воин": {
                        emoji: "⚔️",
                        desc: "Лазертаг, стрельба из лука, тактические игры. Командные задания и развитие выносливости.",
                        price: "3 300 ₽",
                        spots: 30,
                      },
                      "Ремесленники": {
                        emoji: "🔨",
                        desc: "Глиняная мастерская, кожевенное дело, создание свечей. Творчество своими руками.",
                        price: "3 650 ₽",
                        spots: 30,
                      },
                      "Воздухоплаватели": {
                        emoji: "🪁",
                        desc: "Воздушные змеи, модели, эксперименты с воздухом. Изучение, как устроено небо.",
                        price: "5 950 ₽",
                        spots: 20,
                      },
                      "Ролевик": {
                        emoji: "🎭",
                        desc: "Создание сюжетов, реквизита и персонажей. Погружение в живые ролевые игры.",
                        price: "1 800 ₽",
                        spots: 30,
                      },
                    }

                    const data = directionData[direction]
                    if (!data) return null

                    return (
                      <div
                        key={direction}
                        className="rounded-[20px] bg-white border border-[#eadfce] p-5"
                      >
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xl">{data.emoji}</span>
                          <h5 className="font-bold text-[#1f2a37]">{direction}</h5>
                        </div>
                        <p className="text-sm text-[#6b7280] mb-3">{data.desc}</p>
                        <div className="flex items-center justify-between text-sm">
                          <span className="font-semibold text-[#f68b1f]">{data.price}</span>
                          <span className="text-[#6b7280]">{data.spots} мест</span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <Button
                  asChild
                  className="flex-1 rounded-full bg-[#f68b1f] hover:bg-[#e57f18] text-white h-12"
                >
                  <Link href="#quiz">
                    Записаться на смену
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  className="flex-1 rounded-full border-[#d9cdbd] text-[#1f2a37] hover:bg-[#f8f4ee] h-12"
                >
                  <Link href="#contact">Задать вопрос</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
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
                prev !== null && prev > 0 ? prev - 1 : galleryImages.length - 1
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
                prev !== null && prev < galleryImages.length - 1 ? prev + 1 : 0
              )
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            type="button"
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>

          <div
            className="relative w-full max-w-5xl h-[80vh] mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={galleryImages[lightboxIndex]}
              alt={`Фото лагеря ${lightboxIndex + 1}`}
              fill
              className="object-contain"
            />
          </div>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
            {galleryImages.map((_, idx) => (
              <button
                key={idx}
                onClick={(e) => {
                  e.stopPropagation()
                  setLightboxIndex(idx)
                }}
                className={`w-2 h-2 rounded-full transition-colors ${idx === lightboxIndex ? "bg-white" : "bg-white/40 hover:bg-white/60"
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
