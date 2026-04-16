"use client"

import { useEffect, useRef, useState } from "react"

type CampMapDecorProps = {
  variant: "about" | "sessions" | "activities"
  className?: string
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max)
}

function useSectionProgress<T extends HTMLDivElement>() {
  const ref = useRef<T | null>(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let raf = 0

    const update = () => {
      const node = ref.current
      if (!node) return

      const rect = node.getBoundingClientRect()
      const vh = window.innerHeight || 1

      const raw = (vh - rect.top) / (vh + rect.height)
      const next = clamp(raw, 0, 1)

      setProgress(next)
    }

    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(update)
    }

    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [])

  return { ref, progress }
}

function stepProgress(progress: number, index: number, total: number) {
  const start = index / total
  const end = start + 0.16
  const local = clamp((progress - start) / (end - start), 0, 1)
  return local
}

function footprintTransform(
  x: number,
  y: number,
  rotate: number,
  progress: number,
  index: number,
  total: number,
) {
  const local = stepProgress(progress, index, total)
  const scale = 0.78 + local * 0.3
  const lift = 7 - local * 7
  const drift = (1 - local) * -10
  return `translate(${x + drift} ${y + lift}) rotate(${rotate}) scale(${scale})`
}

function footprintOpacity(progress: number, index: number, total: number) {
  const local = stepProgress(progress, index, total)
  return 0.08 + local * 0.92
}

function Footprint({
  x,
  y,
  rotate,
  color,
  progress,
  index,
  total,
}: {
  x: number
  y: number
  rotate: number
  color: string
  progress: number
  index: number
  total: number
}) {
  return (
    <g
      transform={footprintTransform(x, y, rotate, progress, index, total)}
      style={{
        opacity: footprintOpacity(progress, index, total),
        transition: "transform 140ms linear, opacity 140ms linear",
      }}
    >
      <ellipse cx="0" cy="0" rx="7" ry="11" fill={color} />
      <circle cx="-8" cy="-11" r="2.3" fill={color} />
      <circle cx="-3" cy="-14" r="2.1" fill={color} />
      <circle cx="2" cy="-15" r="2" fill={color} />
      <circle cx="7" cy="-13" r="1.9" fill={color} />
    </g>
  )
}

export function CampMapDecor({
  variant,
  className = "",
}: CampMapDecorProps) {
  const { ref, progress } = useSectionProgress<HTMLDivElement>()

  if (variant === "about") {
    const total = 9
    const dashOffset = 120 - progress * 220
    const tentY = -progress * 10
    const fireY = -progress * 8
    const compassRotate = -12 + progress * 24

    return (
      <div
        ref={ref}
        className={`absolute inset-0 pointer-events-none overflow-hidden ${className}`}
      >
        <svg
          viewBox="0 0 1440 760"
          className="absolute inset-0 h-full w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* маршрут карты */}
          <path
            d="M60 190 C210 120, 330 265, 520 205 C690 152, 835 120, 1010 160 C1180 198, 1290 252, 1410 230"
            stroke="#EEDBC6"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="14 16"
            style={{
              opacity: 0.7,
              strokeDashoffset: dashOffset,
              transition: "stroke-dashoffset 140ms linear",
            }}
          />

          {/* шаги */}
          <Footprint
            x={112}
            y={176}
            rotate={-16}
            color="#E7C7A2"
            progress={progress}
            index={0}
            total={total}
          />
          <Footprint
            x={190}
            y={194}
            rotate={12}
            color="#E7C7A2"
            progress={progress}
            index={1}
            total={total}
          />
          <Footprint
            x={272}
            y={208}
            rotate={-10}
            color="#E7C7A2"
            progress={progress}
            index={2}
            total={total}
          />
          <Footprint
            x={372}
            y={214}
            rotate={8}
            color="#E7C7A2"
            progress={progress}
            index={3}
            total={total}
          />
          <Footprint
            x={500}
            y={204}
            rotate={-12}
            color="#E7C7A2"
            progress={progress}
            index={4}
            total={total}
          />
          <Footprint
            x={670}
            y={178}
            rotate={10}
            color="#E7C7A2"
            progress={progress}
            index={5}
            total={total}
          />
          <Footprint
            x={860}
            y={162}
            rotate={-12}
            color="#E7C7A2"
            progress={progress}
            index={6}
            total={total}
          />
          <Footprint
            x={1080}
            y={194}
            rotate={10}
            color="#E7C7A2"
            progress={progress}
            index={7}
            total={total}
          />
          <Footprint
            x={1298}
            y={232}
            rotate={14}
            color="#E7C7A2"
            progress={progress}
            index={8}
            total={total}
          />

          {/* палатка */}
          <g
            transform={`translate(520 ${112 + tentY})`}
            style={{
              opacity: 0.18 + progress * 0.82,
              transition: "all 140ms linear",
            }}
          >
            <path d="M0 34 L34 0 L68 34 Z" fill="#E9A33D" />
            <path d="M10 34 L34 8 L58 34 Z" fill="#F6D591" />
            <path d="M34 0 L34 34" stroke="#99612A" strokeWidth="3" strokeLinecap="round" />
          </g>

          {/* компас */}
          <g
            transform={`translate(980 118) rotate(${compassRotate})`}
            style={{
              opacity: 0.15 + progress * 0.75,
              transition: "all 140ms linear",
            }}
          >
            <circle cx="0" cy="0" r="18" stroke="#D6B28A" strokeWidth="3" fill="#FFF8F0" />
            <path d="M0 -12 L5 0 L0 12 L-5 0 Z" fill="#F68B1F" />
            <path d="M12 0 L0 5 L-12 0 L0 -5 Z" fill="#EAC69F" />
          </g>

          {/* костёр */}
          <g
            transform={`translate(1200 ${150 + fireY})`}
            style={{
              opacity: 0.18 + progress * 0.82,
              transition: "all 140ms linear",
            }}
          >
            <path
              d="M0 28 C-10 12, -6 -2, 8 -14 C22 0, 22 16, 10 32 C19 28, 28 19, 28 7 C28 -5, 20 -16, 8 -22"
              fill="#F68B1F"
            />
            <path d="M-2 42 L18 62" stroke="#8D5B2E" strokeWidth="6" strokeLinecap="round" />
            <path d="M18 42 L-2 62" stroke="#8D5B2E" strokeWidth="6" strokeLinecap="round" />
          </g>
        </svg>
      </div>
    )
  }

  if (variant === "sessions") {
    return (
      <div
        ref={ref}
        className={`absolute inset-0 pointer-events-none overflow-hidden ${className}`}
      >
        <svg
          viewBox="0 0 1440 980"
          className="absolute inset-0 h-full w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M120 120 C340 20, 480 240, 720 170 C930 110, 1110 60, 1320 130"
            stroke="#E8C8A6"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray="18 18"
            style={{
              strokeDashoffset: 120 - progress * 180,
              transition: "stroke-dashoffset 140ms linear",
            }}
          />

          <path
            d="M100 630 C300 560, 410 760, 640 700 C860 640, 1010 530, 1310 620"
            stroke="#EFD8BC"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray="18 18"
            style={{
              strokeDashoffset: 180 - progress * 220,
              transition: "stroke-dashoffset 140ms linear",
            }}
          />
        </svg>
      </div>
    )
  }

  return (
    <div
      ref={ref}
      className={`absolute inset-0 pointer-events-none overflow-hidden ${className}`}
    >
      <svg
        viewBox="0 0 1440 860"
        className="absolute inset-0 h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M80 160 C220 40, 380 250, 610 180 C830 115, 980 70, 1180 150 C1290 194, 1360 206, 1420 176"
          stroke="#E8C7A0"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray="18 18"
          style={{
            strokeDashoffset: 120 - progress * 180,
            transition: "stroke-dashoffset 140ms linear",
          }}
        />

        <path
          d="M120 700 C270 590, 420 760, 630 700 C820 645, 980 570, 1180 640"
          stroke="#F0D8BC"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray="18 18"
          style={{
            strokeDashoffset: 180 - progress * 220,
            transition: "stroke-dashoffset 140ms linear",
          }}
        />
      </svg>
    </div>
  )
}