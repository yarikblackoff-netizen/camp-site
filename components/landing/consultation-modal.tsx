"use client"

import { useState, useEffect } from "react"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ConsultationModalProps {
  isOpen: boolean
  onClose: () => void
}

export function ConsultationModal({ isOpen, onClose }: ConsultationModalProps) {
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [age, setAge] = useState("")
  const [gender, setGender] = useState<"boy" | "girl" | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [isOpen])

  const formatPhone = (value: string): string => {
    const digits = value.replace(/\D/g, "")
    
    let normalized = digits
    if (digits.startsWith("8") && digits.length > 1) {
      normalized = "7" + digits.slice(1)
    } else if (digits.startsWith("7")) {
      normalized = digits
    } else if (digits.length > 0) {
      normalized = "7" + digits
    }
    
    if (normalized.length === 0) return ""
    
    let formatted = "+7"
    if (normalized.length > 1) {
      formatted += " (" + normalized.slice(1, 4)
    }
    if (normalized.length > 4) {
      formatted += ") " + normalized.slice(4, 7)
    }
    if (normalized.length > 7) {
      formatted += "-" + normalized.slice(7, 9)
    }
    if (normalized.length > 9) {
      formatted += "-" + normalized.slice(9, 11)
    }
    
    return formatted
  }

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.target.value
    const formatted = formatPhone(input)
    setPhone(formatted)
  }

  const handlePhoneKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && phone.length <= 3) {
      e.preventDefault()
      setPhone("")
    }
  }

  const isPhoneValid = () => {
    const digits = phone.replace(/\D/g, "")
    return digits.length === 11
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name || !isPhoneValid() || !age || !gender) return

    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsSubmitting(false)
    setIsSuccess(true)
  }

  const handleClose = () => {
    onClose()
    setTimeout(() => {
      setName("")
      setPhone("")
      setAge("")
      setGender(null)
      setIsSuccess(false)
    }, 300)
  }

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/70 px-4 py-6 flex items-center justify-center animate-in fade-in duration-200"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-md bg-white rounded-[28px] border border-[#eadfce] shadow-2xl animate-in zoom-in-95 fade-in duration-300 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={handleClose}
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#f8f4ee] hover:bg-[#eee8dd] transition-colors"
          type="button"
        >
          <X className="w-5 h-5 text-[#1f2a37]" />
        </button>

        <div className="p-6 md:p-8">
          {isSuccess ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 mx-auto rounded-full bg-[#eef9ee] flex items-center justify-center mb-5">
                <svg className="w-8 h-8 text-[#3d8b40]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-[#1f2a37] mb-3">Заявка отправлена!</h3>
              <p className="text-[#6b7280] mb-6">
                Мы свяжемся с вами в ближайшее время, чтобы ответить на все вопросы.
              </p>
              <Button
                onClick={handleClose}
                className="rounded-full bg-[#f68b1f] hover:bg-[#e57f18] text-white px-8"
              >
                Отлично
              </Button>
            </div>
          ) : (
            <>
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-[#1f2a37] mb-2">
                  Получить консультацию
                </h3>
                <p className="text-[#6b7280]">
                  Оставьте заявку, и мы свяжемся с вами, чтобы ответить на все вопросы о лагере.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-[#1f2a37] mb-2">
                    Имя
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ваше имя"
                    className="w-full rounded-2xl border border-[#eadfce] bg-[#f8f4ee] px-4 py-3 text-[#1f2a37] placeholder:text-[#9ca3af] focus:outline-none focus:ring-2 focus:ring-[#f68b1f]/30 focus:border-[#f68b1f] transition-colors"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#1f2a37] mb-2">
                    Номер телефона
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={handlePhoneChange}
                    onKeyDown={handlePhoneKeyDown}
                    placeholder="+7 (___) ___-__-__"
                    className="w-full rounded-2xl border border-[#eadfce] bg-[#f8f4ee] px-4 py-3 text-[#1f2a37] placeholder:text-[#9ca3af] focus:outline-none focus:ring-2 focus:ring-[#f68b1f]/30 focus:border-[#f68b1f] transition-colors"
                    required
                  />
                  {phone && !isPhoneValid() && (
                    <p className="mt-1.5 text-xs text-[#f68b1f]">
                      Введите полный номер телефона
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#1f2a37] mb-2">
                    Возраст ребёнка
                  </label>
                  <select
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="w-full rounded-2xl border border-[#eadfce] bg-[#f8f4ee] px-4 py-3 text-[#1f2a37] focus:outline-none focus:ring-2 focus:ring-[#f68b1f]/30 focus:border-[#f68b1f] transition-colors appearance-none"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%236b7280'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
                      backgroundRepeat: "no-repeat",
                      backgroundPosition: "right 1rem center",
                      backgroundSize: "1.25rem",
                    }}
                    required
                  >
                    <option value="" disabled>Выберите возраст</option>
                    {Array.from({ length: 9 }, (_, i) => i + 8).map((y) => (
                      <option key={y} value={y}>
                        {y} {y === 8 || y === 18 ? "лет" : y >= 11 && y <= 14 ? "лет" : y === 21 ? "год" : "лет"}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#1f2a37] mb-2">
                    Пол ребёнка
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setGender("boy")}
                      className={`rounded-2xl border px-4 py-3 text-sm font-medium transition-all duration-200 ${
                        gender === "boy"
                          ? "bg-[#eef6ff] border-[#2f6fbb] text-[#2f6fbb]"
                          : "bg-[#f8f4ee] border-[#eadfce] text-[#6b7280] hover:border-[#d9cdbd]"
                      }`}
                    >
                      Мальчик
                    </button>
                    <button
                      type="button"
                      onClick={() => setGender("girl")}
                      className={`rounded-2xl border px-4 py-3 text-sm font-medium transition-all duration-200 ${
                        gender === "girl"
                          ? "bg-[#fff0f0] border-[#d9485f] text-[#d9485f]"
                          : "bg-[#f8f4ee] border-[#eadfce] text-[#6b7280] hover:border-[#d9cdbd]"
                      }`}
                    >
                      Девочка
                    </button>
                  </div>
                </div>

                <div className="pt-2">
                  <Button
                    type="submit"
                    disabled={!name || !isPhoneValid() || !age || !gender || isSubmitting}
                    className="w-full rounded-full bg-[#f68b1f] hover:bg-[#e57f18] text-white h-12 text-base font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? "Отправляем..." : "Получить консультацию"}
                  </Button>
                </div>

                <p className="text-xs text-center text-[#9ca3af]">
                  Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности
                </p>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
