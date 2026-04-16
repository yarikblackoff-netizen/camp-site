"use client"

import { useEffect, useRef, useState } from "react"

type Direction = "up" | "left" | "right" | "scale"

type RevealProps = {
  children: React.ReactNode
  className?: string
  delay?: number
  direction?: Direction
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.unobserve(node)
        }
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -40px 0px",
      }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const hiddenClass =
    direction === "left"
      ? "opacity-0 -translate-x-10"
      : direction === "right"
        ? "opacity-0 translate-x-10"
        : direction === "scale"
          ? "opacity-0 scale-95"
          : "opacity-0 translate-y-10"

  const visibleClass = "opacity-100 translate-x-0 translate-y-0 scale-100"

  return (
    <div
      ref={ref}
      className={[
        "transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform",
        visible ? visibleClass : hiddenClass,
        className,
      ].join(" ")}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}