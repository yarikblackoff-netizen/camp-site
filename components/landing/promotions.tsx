"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Clock, Users, ArrowRight } from "lucide-react"

const promotions = [
  {
    icon: Clock,
    title: "Раннее бронирование",
    description: "Стоимость путёвки на 10 дней — 39 500 ₽, но можно существенно сэкономить:",
    tiers: [
      { range: "Первые 10 путёвок", price: "34 500 ₽", savings: "Экономия 5 000 ₽" },
      { range: "С 11 по 70 путёвку", price: "36 500 ₽", savings: "Экономия 3 000 ₽" },
      { range: "После 71 путёвки", price: "39 500 ₽", savings: "Базовая цена" },
    ],
    highlight: "Чем раньше — тем выгоднее!",
    color: "from-orange-500 to-red-500",
  },
  {
    icon: Users,
    title: "Приведи друга",
    description: "Приведите друга и получите скидку 5% на свою путёвку",
    highlight: "Друг тоже получает 5%",
    color: "from-blue-500 to-cyan-500",
  },
]

export function Promotions() {
  return (
    <section className="py-20 md:py-28 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-primary font-semibold mb-4">Акции</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
            Специальные предложения
          </h2>
          <p className="text-lg text-muted-foreground">
            Бронируйте выгодно и приводите друзей
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {promotions.map((promo, index) => (
            <Card key={index} className="relative overflow-hidden border-0 shadow-lg">
              <div className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${promo.color}`} />
              <CardContent className="p-8">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${promo.color} flex items-center justify-center mb-6`}>
                  <promo.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-3">{promo.title}</h3>
                <p className="text-muted-foreground mb-4">{promo.description}</p>
                
                {"tiers" in promo && promo.tiers && (
                  <div className="space-y-3 mb-4">
                    {promo.tiers.map((tier, i) => (
                      <div key={i} className="flex items-center justify-between rounded-xl bg-muted/50 px-4 py-3">
                        <div>
                          <p className="font-medium text-foreground">{tier.range}</p>
                          <p className="text-xs text-muted-foreground">{tier.savings}</p>
                        </div>
                        <span className="text-lg font-bold text-primary">{tier.price}</span>
                      </div>
                    ))}
                  </div>
                )}
                
                <p className="text-sm font-semibold text-primary">{promo.highlight}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button asChild size="lg" className="gap-2">
            <Link href="#quiz">
              Забронировать со скидкой
              <ArrowRight className="w-5 h-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
