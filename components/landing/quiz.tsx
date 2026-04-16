"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { ChevronRight, ChevronLeft, Send, Sparkles } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const questions = [
  {
    id: "age",
    title: "Сколько лет вашему ребёнку?",
    type: "radio",
    options: [
      { value: "8-10", label: "8–10 лет" },
      { value: "11-13", label: "11–13 лет" },
      { value: "14-16", label: "14–16 лет" },
    ],
  },
  {
    id: "interests",
    title: "Что интересно ребёнку?",
    type: "checkbox",
    options: [
      { value: "sport", label: "Спорт и активности" },
      { value: "creative", label: "Творчество" },
      { value: "communication", label: "Общение и друзья" },
      { value: "nature", label: "Природа и походы" },
    ],
  },
  {
    id: "dates",
    title: "Когда планируете отдых?",
    type: "radio",
    options: [
      { value: "june", label: "Июнь" },
      { value: "july", label: "Июль" },
      { value: "august", label: "Август" },
      { value: "flexible", label: "Гибкие даты" },
    ],
  },
]

export function Quiz() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({})
  const [formData, setFormData] = useState({ name: "", phone: "", comment: "" })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const totalSteps = questions.length + 1

  const handleRadioChange = (questionId: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }))
  }

  const handleCheckboxChange = (questionId: string, value: string, checked: boolean) => {
    setAnswers((prev) => {
      const current = (prev[questionId] as string[]) || []
      if (checked) {
        return { ...prev, [questionId]: [...current, value] }
      }
      return { ...prev, [questionId]: current.filter((v) => v !== value) }
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Quiz submitted:", { answers, formData })
    setIsSubmitted(true)
  }

  const canProceed = () => {
    if (step < questions.length) {
      const currentQuestion = questions[step]
      const answer = answers[currentQuestion.id]
      if (currentQuestion.type === "checkbox") {
        return Array.isArray(answer) && answer.length > 0
      }
      return !!answer
    }
    return formData.name && formData.phone
  }

  if (isSubmitted) {
    return (
      <section id="quiz" className="py-20 md:py-28 bg-muted/50">
        <div className="container mx-auto px-4">
          <Card className="max-w-xl mx-auto text-center p-12 border-0 shadow-lg">
            <CardContent className="p-0">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Sparkles className="w-10 h-10 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Заявка отправлена!</h3>
              <p className="text-muted-foreground text-lg">
                Мы свяжемся с вами в ближайшее время и поможем подобрать идеальную смену для вашего
                ребёнка.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    )
  }

  return (
    <section id="quiz" className="py-20 md:py-28 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block text-primary font-semibold mb-4">Подбор смены</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
            Подберём смену за 30 секунд
          </h2>
          <p className="text-lg text-muted-foreground">
            Ответьте на несколько вопросов, и мы найдём идеальный вариант
          </p>
        </div>

        <Card className="max-w-2xl mx-auto border-0 shadow-xl overflow-hidden">
          {/* Progress bar */}
          <div className="h-2 bg-muted">
            <div
              className="h-full bg-primary transition-all duration-300"
              style={{ width: `${((step + 1) / totalSteps) * 100}%` }}
            />
          </div>

          <CardContent className="p-8 md:p-12">
            <form onSubmit={handleSubmit}>
              {step < questions.length ? (
                <div className="space-y-8">
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">
                      Вопрос {step + 1} из {questions.length}
                    </p>
                    <h3 className="text-2xl font-bold text-foreground">
                      {questions[step].title}
                    </h3>
                  </div>

                  {questions[step].type === "radio" && (
                    <RadioGroup
                      value={(answers[questions[step].id] as string) || ""}
                      onValueChange={(value) => handleRadioChange(questions[step].id, value)}
                      className="space-y-3"
                    >
                      {questions[step].options.map((option) => (
                        <label
                          key={option.value}
                          className="flex items-center gap-4 p-4 rounded-xl border border-border bg-background hover:border-primary/50 cursor-pointer transition-colors"
                        >
                          <RadioGroupItem value={option.value} />
                          <span className="text-lg">{option.label}</span>
                        </label>
                      ))}
                    </RadioGroup>
                  )}

                  {questions[step].type === "checkbox" && (
                    <div className="space-y-3">
                      {questions[step].options.map((option) => (
                        <label
                          key={option.value}
                          className="flex items-center gap-4 p-4 rounded-xl border border-border bg-background hover:border-primary/50 cursor-pointer transition-colors"
                        >
                          <Checkbox
                            checked={(
                              (answers[questions[step].id] as string[]) || []
                            ).includes(option.value)}
                            onCheckedChange={(checked) =>
                              handleCheckboxChange(
                                questions[step].id,
                                option.value,
                                checked as boolean
                              )
                            }
                          />
                          <span className="text-lg">{option.label}</span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-bold text-foreground mb-2">
                      Куда отправить подбор?
                    </h3>
                    <p className="text-muted-foreground">
                      Оставьте контакты, и мы свяжемся с вами
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="name" className="text-foreground">
                        Ваше имя
                      </Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                        placeholder="Введите имя"
                        className="mt-2 h-12"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone" className="text-foreground">
                        Телефон
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, phone: e.target.value }))
                        }
                        placeholder="+7 (___) ___-__-__"
                        className="mt-2 h-12"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="comment" className="text-foreground">
                        Комментарий (необязательно)
                      </Label>
                      <Textarea
                        id="comment"
                        value={formData.comment}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, comment: e.target.value }))
                        }
                        placeholder="Расскажите подробнее о пожеланиях"
                        className="mt-2 min-h-[100px]"
                      />
                    </div>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between mt-10 pt-6 border-t border-border">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setStep((prev) => prev - 1)}
                  disabled={step === 0}
                  className="gap-2"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Назад
                </Button>

                {step < questions.length ? (
                  <Button
                    type="button"
                    onClick={() => setStep((prev) => prev + 1)}
                    disabled={!canProceed()}
                    className="gap-2"
                  >
                    Далее
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                ) : (
                  <Button type="submit" disabled={!canProceed()} className="gap-2">
                    <Send className="w-4 h-4" />
                    Отправить
                  </Button>
                )}
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
