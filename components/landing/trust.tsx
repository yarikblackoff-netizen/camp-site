"use client"

import Link from "next/link"
import { RefreshCw, Users, FileText, Trophy, ExternalLink } from "lucide-react"

const stats = [
  {
    icon: RefreshCw,
    value: "60%",
    label: "детей возвращаются",
    description: "приезжают повторно в лагерь",
    bg: "bg-[#fff4e8]",
    iconBg: "bg-[#ffe4c2]",
    iconColor: "text-[#f68b1f]",
  },
  {
    icon: Users,
    value: "20 000+",
    label: "детей в проектах",
    description: "опыт работы с 2017 года",
    bg: "bg-[#eef6ff]",
    iconBg: "bg-[#dcecff]",
    iconColor: "text-[#2f6fbb]",
  },
  {
    icon: FileText,
    value: "35+",
    label: "грантовых проектов",
    description: "НКО «Ярче» является неоднократным победителем различных фондов президентских грантов.",
    hasLink: true,
    linkText: "ознакомиться с нашими проектами",
    linkHref: "#grants",
    bg: "bg-[#eef9ee]",
    iconBg: "bg-[#d9f0d9]",
    iconColor: "text-[#3d8b40]",
  },
  {
    icon: Trophy,
    value: "50+",
    label: "грамот и наград",
    description: "Более 50 грамот и наград за победы в отраслевых конкурсах на всероссийских платформах.",
    bg: "bg-[#fff0f0]",
    iconBg: "bg-[#ffd9d9]",
    iconColor: "text-[#d9485f]",
  },
]

export function Trust() {
  return (
    <section className="relative py-20 md:py-28 bg-[#f8f4ee] overflow-hidden">
      {/* декоративная линия */}
      <div className="absolute inset-0 pointer-events-none opacity-25">
        <svg width="100%" height="100%">
          <path
            d="M 60 140 C 260 60, 420 260, 680 140 S 1040 80, 1320 160"
            stroke="#efc38f"
            strokeWidth="4"
            strokeDasharray="14 16"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="container relative z-10 mx-auto px-4">
        {/* Заголовок */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-[#f68b1f] font-semibold mb-4">
            Нам доверяют
          </span>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1f2a37] mb-6 text-balance">
            Цифры, которые показывают результат лагеря
          </h2>

          <p className="text-lg text-[#6b7280]">
            За этими цифрами — реальные дети, родители и опыт, который они получают в лагере
          </p>
        </div>

        {/* карточки */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`rounded-[28px] border border-[#eadfce] p-6 shadow-sm hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(0,0,0,0.06)] transition-all duration-300 ${stat.bg}`}
            >
              <div
                className={`w-14 h-14 rounded-2xl ${stat.iconBg} flex items-center justify-center mb-5`}
              >
                <stat.icon className={`w-7 h-7 ${stat.iconColor}`} />
              </div>

              <div className="text-3xl md:text-4xl font-bold text-[#1f2a37] mb-1">
                {stat.value}
              </div>

              <div className="text-base font-semibold text-[#1f2a37] mb-1">
                {stat.label}
              </div>

              <div className="text-sm text-[#6b7280] mb-2">
                {stat.description}
              </div>
              
              {"hasLink" in stat && stat.hasLink && (
                <Link
                  href={stat.linkHref || "#"}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#3d8b40] hover:text-[#2d6b30] transition-colors"
                >
                  {stat.linkText}
                  <ExternalLink className="w-3 h-3" />
                </Link>
              )}
            </div>
          ))}
        </div>

        {/* дополнительный блок доверия */}
        <div className="mt-14 max-w-4xl mx-auto">
          <div className="rounded-[32px] bg-white border border-[#eadfce] p-6 md:p-8 shadow-sm text-center">
            <p className="text-sm text-[#6b7280] mb-2">
              Что это значит для родителя
            </p>

            <p className="text-lg md:text-xl font-semibold text-[#1f2a37] leading-relaxed">
              Ребёнок попадает не в “случайный лагерь”, а в проверенную среду,
              где уже тысячи детей прошли через программу, нашли друзей и
              захотели вернуться снова.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
