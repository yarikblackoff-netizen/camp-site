"use client"

import Image from "next/image"
import Link from "next/link"
import { MapPin, Phone, Mail, Send, MessageCircle } from "lucide-react"

const navLinks = [
  { href: "#about", label: "О лагере" },
  { href: "#advantages", label: "Преимущества" },
  { href: "#sessions", label: "Смены" },
  { href: "#activities", label: "Программа" },
  { href: "#reviews", label: "Отзывы" },
  { href: "#faq", label: "FAQ" },
]

const socialLinks = [
  { href: "https://vk.com/yarche_camp", label: "VK", icon: MessageCircle },
  { href: "https://t.me/yarche_camp", label: "Telegram", icon: Send },
]

export function Footer() {
  return (
    <footer className="bg-[#0f1724] text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center mb-6">
              <img
                src="/logo-header.png"
                alt="Ярче"
                className="h-10 w-auto object-contain"
              />
            </Link>

            <p className="text-white/70 mb-6 max-w-md leading-relaxed">
              Детский лагерь без гаджетов, где дети становятся увереннее и находят друзей.
              Глэмпинг на природе в Самарской области.
            </p>

            <div className="flex gap-3">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#f68b1f] hover:text-white transition-colors"
                  aria-label={link.label}
                >
                  <link.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-white">Навигация</h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-white">Контакты</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#f68b1f] flex-shrink-0 mt-0.5" />
                <span className="text-white/70">
                  Самарская область, с. Покровка
                </span>
              </li>

              <li>
                <a
                  href="tel:+79001234567"
                  className="flex items-center gap-3 text-white/70 hover:text-white transition-colors"
                >
                  <Phone className="w-5 h-5 text-[#f68b1f] flex-shrink-0" />
                  +7 (900) 123-45-67
                </a>
              </li>

              <li>
                <a
                  href="mailto:info@yarche-camp.ru"
                  className="flex items-center gap-3 text-white/70 hover:text-white transition-colors"
                >
                  <Mail className="w-5 h-5 text-[#f68b1f] flex-shrink-0" />
                  info@yarche-camp.ru
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/50">
          <p>© 2026 СРООРЛТ «Ярче». Все права защищены.</p>

          <div className="flex gap-6">
            <Link href="#" className="hover:text-white transition-colors">
              Политика конфиденциальности
            </Link>
            <Link href="#" className="hover:text-white transition-colors">
              Оферта
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}