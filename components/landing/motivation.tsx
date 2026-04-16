"use client"

import { Coins, ShoppingBag, Award, Star } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const motivationItems = [
  {
    icon: Coins,
    title: "Кэшики",
    description: "Внутренняя валюта лагеря за достижения и активность",
  },
  {
    icon: ShoppingBag,
    title: "Магазин мерча",
    description: "Обмен кэшиков на фирменные сувениры и призы",
  },
  {
    icon: Award,
    title: "Грамоты и значки",
    description: "Система достижений и наград за успехи",
  },
  {
    icon: Star,
    title: "Посвящение в пионеры",
    description: "Особый статус для самых активных участников",
  },
]

export function Motivation() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block text-primary font-semibold mb-4">Мотивация</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
              Система поощрений
            </h2>
            <p className="text-lg text-muted-foreground">
              Мотивируем детей достигать целей и развиваться каждый день
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {motivationItems.map((item, index) => (
              <Card
                key={index}
                className="group border border-border bg-card hover:border-primary/30 hover:shadow-lg transition-all duration-300"
              >
                <CardContent className="p-8 flex gap-6">
                  <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                    <item.icon className="w-8 h-8 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-2">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
