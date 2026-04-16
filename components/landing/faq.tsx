"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "Что если ребёнок замкнутый и стеснительный?",
    answer:
      "Это идеальное место для таких детей! Наши опытные педагоги умеют работать с замкнутыми детьми. Программа построена так, чтобы постепенно вовлекать ребёнка в активности. 90% стеснительных детей к концу смены становятся душой компании.",
  },
  {
    question: "Безопасно ли в лагере?",
    answer:
      "Безопасность — наш приоритет. Территория охраняется 24/7, все активности проходят под присмотром инструкторов, у нас есть медпункт с медработником. Соотношение взрослых к детям — 1 к 5. Мы отправляем фото и видео родителям каждые 10-15 минут.",
  },
  {
    question: "Можно ли вернуть деньги при отмене?",
    answer:
      "Да, мы понимаем, что планы могут меняться. При отмене за 30+ дней до начала смены — возврат 100%. За 14-30 дней — 80%. За 7-14 дней — 50%. Менее 7 дней — возврат не предусмотрен, но можно перенести на другую смену.",
  },
  {
    question: "Что брать с собой в лагерь?",
    answer:
      "После записи мы отправляем подробный список вещей. Основное: удобная одежда для активностей, сменная обувь, средства гигиены, головной убор. Гаджеты можно взять, но они будут храниться у вожатых и выдаваться для связи с родителями.",
  },
  {
    question: "Как ребёнок может связаться с родителями?",
    answer:
      "Телефоны детей хранятся у вожатых и выдаются для звонков родителям в установленное время (обычно вечером). Кроме того, вы будете получать фото и видео в родительском чате каждые 10-15 минут, так что всегда будете в курсе.",
  },
  {
    question: "Есть ли скидки?",
    answer:
      "Да! Раннее бронирование — скидка до 15% (цена растёт по мере заполнения). Приведи друга — скидка 5% вам и другу. Для многодетных семей и при записи 2+ детей — индивидуальные условия.",
  },
]

export function FAQ() {
  return (
    <section id="faq" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block text-primary font-semibold mb-4">FAQ</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
              Частые вопросы
            </h2>
            <p className="text-lg text-muted-foreground">
              Ответы на вопросы, которые задают родители чаще всего
            </p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border border-border rounded-xl px-6 data-[state=open]:bg-muted/50"
              >
                <AccordionTrigger className="text-left text-lg font-semibold hover:no-underline py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-6 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
