"use client"

import { Building2, Calendar, Shield, FileCheck } from "lucide-react"

const facts = [
  {
    icon: Building2,
    label: "СРООРЛТ «Ярче»",
    value: "Официальная организация",
  },
  {
    icon: Calendar,
    label: "Основана в 2020 году",
    value: "Работаем с 2017",
  },
  {
    icon: Shield,
    label: "Все лицензии",
    value: "Аккредитованный лагерь",
  },
  {
    icon: FileCheck,
    label: "Гранты и награды",
    value: "Признанное качество",
  },
]

export function Company() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block text-primary font-semibold mb-4">О компании</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
              Кто мы такие
            </h2>
          </div>

          <div className="bg-muted/50 rounded-3xl p-8 md:p-12 mb-12">
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              <strong className="text-foreground">СРООРЛТ «Ярче»</strong> — это команда
              профессионалов, которая с 2017 года создаёт незабываемые каникулы для детей.
              Мы начинали с организации праздников и детских мероприятий, а в 2020 году основали
              собственный лагерь и построили глэмпинг-территорию с нуля — первый подобный проект
              со времён СССР.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Сегодня мы реализуем проекты лагерного туризма для детей из разных стран,
              получаем гранты за качество работы и постоянно развиваем нашу программу.
              Более 20 000 детей уже прошли через наши проекты.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            {facts.map((fact, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-2xl border border-border bg-card hover:border-primary/30 transition-colors"
              >
                <div className="w-12 h-12 mx-auto rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <fact.icon className="w-6 h-6 text-primary" />
                </div>
                <p className="font-semibold text-foreground mb-1">{fact.label}</p>
                <p className="text-sm text-muted-foreground">{fact.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
