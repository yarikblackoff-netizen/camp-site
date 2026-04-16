"use client"

import Image from "next/image"
import { Play, CheckCircle2 } from "lucide-react"

const solutions = [
  "Живое общение без гаджетов",
  "Поддержка взрослых педагогов",
  "Походы, сплавы, игры и реальные приключения",
  "Среда, где ребёнок чувствует себя частью команды",
  "Развитие самостоятельности через повседневный опыт",
]

export function ParentPains() {
  return (
    <section className="relative py-20 md:py-28 bg-white overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-25">
        <svg width="100%" height="100%" className="absolute inset-0">
          <path
            d="M 60 160 C 220 70, 360 250, 600 150 S 980 70, 1240 160"
            stroke="#efc38f"
            strokeWidth="5"
            strokeDasharray="16 18"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="container relative z-10 mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-[#f68b1f] font-semibold mb-4">
            Почему родители выбирают нас
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1f2a37] mb-6 text-balance">
            Мы понимаем, с какими тревогами приходят родители
          </h2>
          <p className="text-lg text-[#6b7280]">
            Лагерь для многих семей — это не просто отдых, а способ помочь ребёнку
            выйти из привычной среды, раскрыться и провести лето с пользой.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-8 lg:gap-10 items-start">
          {/* Left side - Video Block */}
          <div className="space-y-4">
            <p className="text-sm font-medium text-[#6b7280] leading-relaxed">
              Посмотрите видео и убедитесь сами, что родительские тревоги у нас не оправдываются
            </p>
            
            <div className="relative rounded-[28px] overflow-hidden shadow-lg group cursor-pointer aspect-[4/3]">
              <Image
                src="/images/hero-kids.jpg"
                alt="Видео о лагере Ярче"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-black/10 group-hover:from-black/70 group-hover:via-black/30 transition-colors duration-300" />
              
              {/* Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-white/95 flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300">
                  <Play className="w-8 h-8 md:w-10 md:h-10 text-[#f68b1f] ml-1" fill="currentColor" />
                </div>
              </div>
              
              {/* Video Label */}
              <div className="absolute bottom-4 left-4 right-4">
                <span className="inline-flex items-center rounded-full bg-white/90 backdrop-blur-sm px-4 py-2 text-sm font-medium text-[#1f2a37]">
                  Смотреть видео о лагере
                </span>
              </div>
            </div>
            
            {/* Mini gallery under video */}
            <div className="grid grid-cols-3 gap-3">
              <div className="relative rounded-2xl overflow-hidden aspect-square">
                <Image
                  src="/images/kayaking.jpg"
                  alt="Каякинг"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="relative rounded-2xl overflow-hidden aspect-square">
                <Image
                  src="/images/campfire.jpg"
                  alt="У костра"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="relative rounded-2xl overflow-hidden aspect-square">
                <Image
                  src="/images/archery.jpg"
                  alt="Стрельба из лука"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>
          </div>

          {/* Right side */}
          <div className="lg:sticky lg:top-28 space-y-6">
            <div className="rounded-[32px] bg-[#f8f4ee] border border-[#eadfce] p-6 md:p-8">
              <p className="text-sm font-semibold text-[#f68b1f] mb-3">
                Что получают родители
              </p>
              <h3 className="text-2xl md:text-3xl font-bold text-[#1f2a37] mb-4 text-balance">
                Не просто лагерь, а понятную и безопасную среду для роста ребёнка
              </h3>
              <p className="text-[#6b7280] leading-relaxed mb-6">
                В «Ярче» дети не просто заняты активностями. Они учатся жить в
                команде, принимать решения, общаться, пробовать новое и чувствовать
                себя увереннее — в атмосфере поддержки, движения и настоящих летних
                приключений.
              </p>

              <div className="space-y-3">
                {solutions.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 rounded-2xl bg-white px-4 py-3 border border-[#eadfce]"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#f68b1f] flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-[#1f2a37]">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="rounded-[24px] bg-[#eef6ff] border border-[#d9eaff] p-5">
                <p className="text-sm text-[#6b7280] mb-1">Фокус лагеря</p>
                <p className="text-xl font-bold text-[#1f2a37]">
                  Живое общение и самостоятельность
                </p>
              </div>

              <div className="rounded-[24px] bg-[#fff4e8] border border-[#f5dfc2] p-5">
                <p className="text-sm text-[#6b7280] mb-1">Главный результат</p>
                <p className="text-xl font-bold text-[#1f2a37]">
                  Уверенный ребёнок с настоящими впечатлениями
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
