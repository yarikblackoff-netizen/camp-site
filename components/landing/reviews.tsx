"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react"

const reviews = [
  {
    id: 1,
    name: "Елена Смирнова",
    avatar: "ЕС",
    child: "мама Миши, 11 лет",
    rating: 5,
    text: "Сын вернулся совершенно другим человеком! Стал более открытым, уверенным в себе. Рассказывает про лагерь уже полгода и очень ждёт следующую смену. Спасибо огромное всей команде!",
  },
  {
    id: 2,
    name: "Андрей Петров",
    avatar: "АП",
    child: "папа Кати, 13 лет",
    rating: 5,
    text: "Дочь была замкнутая, постоянно сидела в телефоне. После лагеря — как подменили! Нашла друзей, стала общительнее. Отдельное спасибо за фото каждые 15 минут — было очень спокойно.",
  },
  {
    id: 3,
    name: "Мария Козлова",
    avatar: "МК",
    child: "мама Артёма, 9 лет",
    rating: 5,
    text: "Первый раз отправляли ребёнка одного, очень переживали. Но педагоги были на связи постоянно, присылали фото и видео. Сын в восторге, уже записались на следующее лето!",
  },
  {
    id: 4,
    name: "Ольга Новикова",
    avatar: "ОН",
    child: "мама Даши, 14 лет",
    rating: 5,
    text: "Дочь второй год едет в Ярче. В первый раз была неуверенная, а теперь сама организует активности и помогает младшим. Видим, как растёт личность. Рекомендуем всем знакомым!",
  },
]

export function Reviews() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextReview = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length)
  }

  const prevReview = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length)
  }

  return (
    <section id="reviews" className="py-20 md:py-28 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-primary font-semibold mb-4">Отзывы</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
            Что говорят родители
          </h2>
          <p className="text-lg text-muted-foreground">
            Реальные отзывы от семей, чьи дети уже побывали в нашем лагере
          </p>
        </div>

        {/* Desktop grid */}
        <div className="hidden md:grid md:grid-cols-2 gap-8">
          {reviews.map((review) => (
            <Card key={review.id} className="border-0 shadow-sm">
              <CardContent className="p-8">
                <Quote className="w-10 h-10 text-primary/20 mb-6" />

                <div className="flex gap-1 mb-4">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>

                <p className="text-lg text-foreground leading-relaxed mb-8">{review.text}</p>

                <div className="flex items-center gap-4">
                  <Avatar className="w-12 h-12">
                    <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                      {review.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-foreground">{review.name}</p>
                    <p className="text-sm text-muted-foreground">{review.child}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Mobile carousel */}
        <div className="md:hidden">
          <Card className="border-0 shadow-sm">
            <CardContent className="p-6">
              <Quote className="w-8 h-8 text-primary/20 mb-4" />

              <div className="flex gap-1 mb-4">
                {Array.from({ length: reviews[currentIndex].rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>

              <p className="text-foreground leading-relaxed mb-6">
                {reviews[currentIndex].text}
              </p>

              <div className="flex items-center gap-4">
                <Avatar className="w-10 h-10">
                  <AvatarFallback className="bg-primary/10 text-primary font-semibold text-sm">
                    {reviews[currentIndex].avatar}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-foreground text-sm">
                    {reviews[currentIndex].name}
                  </p>
                  <p className="text-xs text-muted-foreground">{reviews[currentIndex].child}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex items-center justify-center gap-4 mt-6">
            <Button variant="outline" size="icon" onClick={prevReview}>
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <div className="flex gap-2">
              {reviews.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    index === currentIndex ? "bg-primary" : "bg-border"
                  }`}
                />
              ))}
            </div>
            <Button variant="outline" size="icon" onClick={nextReview}>
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
