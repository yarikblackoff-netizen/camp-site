"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { MessageCircle, Send, Phone } from "lucide-react"

export function CTA() {
  return (
    <section
      id="contact"
      className="py-20 md:py-28 bg-secondary text-secondary-foreground relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-white/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-balance">
            Остались вопросы или хотите записаться?
          </h2>
          <p className="text-xl text-secondary-foreground/80 mb-10">
            Свяжитесь с нами любым удобным способом — мы на связи!
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="w-full sm:w-auto text-lg px-8 py-6 bg-white text-secondary hover:bg-white/90"
            >
              <Link href="#quiz">
                <Send className="w-5 h-5 mr-2" />
                Оставить заявку
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="w-full sm:w-auto text-lg px-8 py-6 bg-transparent border-white/30 text-white hover:bg-white/10"
            >
              <a href="https://vk.com/yarche_camp" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="w-5 h-5 mr-2" />
                Написать в VK
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="w-full sm:w-auto text-lg px-8 py-6 bg-transparent border-white/30 text-white hover:bg-white/10"
            >
              <a href="https://t.me/yarche_camp" target="_blank" rel="noopener noreferrer">
                <Send className="w-5 h-5 mr-2" />
                Telegram
              </a>
            </Button>
          </div>

          <div className="mt-10 pt-10 border-t border-white/20">
            <a
              href="tel:+79001234567"
              className="inline-flex items-center gap-3 text-2xl font-bold hover:text-white/80 transition-colors"
            >
              <Phone className="w-6 h-6" />
              +7 (900) 123-45-67
            </a>
            <p className="text-secondary-foreground/60 mt-2">Звоните с 9:00 до 21:00</p>
          </div>
        </div>
      </div>
    </section>
  )
}
