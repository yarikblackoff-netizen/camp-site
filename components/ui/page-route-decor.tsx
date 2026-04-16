"use client"

import { useEffect, useRef, useState } from "react"

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max)
}

function Footprint({
  x,
  y,
  rotate,
  progress,
  index,
  total,
}: {
  x: number
  y: number
  rotate: number
  progress: number
  index: number
  total: number
}) {
  const start = index / total
  const end = start + 0.1
  const local = clamp((progress - start) / (end - start), 0, 1)

  const opacity = 0.12 + local * 0.88
  const scale = 0.8 + local * 0.28
  const driftX = (1 - local) * -18
  const driftY = (1 - local) * 12

  return (
    <g
      transform={`translate(${x + driftX} ${y + driftY}) rotate(${rotate}) scale(${scale})`}
      style={{
        opacity,
        transition: "transform 140ms linear, opacity 140ms linear",
      }}
    >
      <ellipse cx="0" cy="0" rx="7" ry="11" fill="#D8B58B" />
      <circle cx="-8" cy="-11" r="2.3" fill="#D8B58B" />
      <circle cx="-3" cy="-14" r="2.1" fill="#D8B58B" />
      <circle cx="2" cy="-15" r="2" fill="#D8B58B" />
      <circle cx="7" cy="-13" r="1.9" fill="#D8B58B" />
    </g>
  )
}

export function PageRouteDecor() {
  const wrapperRef = useRef<HTMLDivElement | null>(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let raf = 0

    const update = () => {
      const node = wrapperRef.current
      if (!node) return

      const rect = node.getBoundingClientRect()
      const viewport = window.innerHeight || 1

      const raw = (viewport - rect.top) / (rect.height + viewport * 0.25)
      setProgress(clamp(raw, 0, 1))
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

  const pathOffsetMain = 220 - progress * 440
  const pathOffsetSecond = 180 - progress * 340
  const tentLift = -progress * 10
  const fireLift = -progress * 8
  const compassRotate = -10 + progress * 20

  const totalSteps = 26

  return (
    <div
      ref={wrapperRef}
      className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 5200"
        className="absolute inset-0 h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* ГЛАВНЫЙ МАРШРУТ */}
        <path
          d="
            M 1080 220
            C 930 280, 760 260, 610 340
            C 470 415, 470 560, 640 640
            C 820 725, 1080 685, 1170 835
            C 1260 980, 1110 1160, 880 1210
            C 650 1265, 420 1240, 305 1380
            C 200 1510, 255 1700, 470 1785
            C 705 1878, 1060 1830, 1160 2000
            C 1260 2175, 1125 2360, 905 2410
            C 645 2468, 360 2415, 255 2600
            C 155 2775, 265 2950, 500 3020
            C 780 3105, 1080 3070, 1185 3230
            C 1285 3380, 1170 3565, 980 3620
            C 735 3690, 465 3655, 330 3815
            C 205 3965, 245 4145, 455 4230
            C 705 4330, 1030 4300, 1160 4470
            C 1265 4605, 1180 4790, 960 4870
          "
          stroke="#E6CEB1"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray="16 18"
          style={{
            opacity: 0.95,
            strokeDashoffset: pathOffsetMain,
            transition: "stroke-dashoffset 140ms linear",
          }}
        />

        {/* ВТОРОЙ КОНТУР */}
        <path
          d="
            M 1250 520
            C 1130 560, 980 550, 915 650
            C 850 750, 920 875, 1070 950
            C 1205 1018, 1295 1125, 1250 1240
            C 1200 1360, 1040 1410, 860 1445
            C 650 1485, 470 1550, 455 1690
            C 440 1825, 585 1905, 790 1945
            C 975 1980, 1160 2050, 1180 2195
            C 1200 2350, 1060 2435, 855 2475
            C 645 2518, 470 2585, 435 2720
            C 400 2860, 520 2945, 730 2990
            C 960 3040, 1170 3110, 1210 3250
            C 1250 3390, 1145 3490, 950 3545
            C 745 3600, 540 3645, 500 3780
            C 455 3920, 560 4010, 775 4055
            C 995 4100, 1185 4180, 1215 4325
          "
          stroke="#F0DECB"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray="14 18"
          style={{
            opacity: 0.8,
            strokeDashoffset: pathOffsetSecond,
            transition: "stroke-dashoffset 140ms linear",
          }}
        />

        {/* ШАГИ */}
        <Footprint x={1000} y={255} rotate={18} progress={progress} index={0} total={totalSteps} />
        <Footprint x={850} y={295} rotate={-14} progress={progress} index={1} total={totalSteps} />
        <Footprint x={690} y={355} rotate={15} progress={progress} index={2} total={totalSteps} />
        <Footprint x={560} y={470} rotate={-12} progress={progress} index={3} total={totalSteps} />
        <Footprint x={675} y={610} rotate={14} progress={progress} index={4} total={totalSteps} />
        <Footprint x={915} y={700} rotate={-15} progress={progress} index={5} total={totalSteps} />
        <Footprint x={1130} y={860} rotate={16} progress={progress} index={6} total={totalSteps} />
        <Footprint x={1065} y={1110} rotate={-14} progress={progress} index={7} total={totalSteps} />
        <Footprint x={805} y={1215} rotate={14} progress={progress} index={8} total={totalSteps} />
        <Footprint x={520} y={1285} rotate={-13} progress={progress} index={9} total={totalSteps} />
        <Footprint x={285} y={1455} rotate={16} progress={progress} index={10} total={totalSteps} />
        <Footprint x={340} y={1715} rotate={-12} progress={progress} index={11} total={totalSteps} />
        <Footprint x={605} y={1830} rotate={14} progress={progress} index={12} total={totalSteps} />
        <Footprint x={955} y={1870} rotate={-15} progress={progress} index={13} total={totalSteps} />
        <Footprint x={1135} y={2060} rotate={14} progress={progress} index={14} total={totalSteps} />
        <Footprint x={1040} y={2375} rotate={-13} progress={progress} index={15} total={totalSteps} />
        <Footprint x={720} y={2460} rotate={14} progress={progress} index={16} total={totalSteps} />
        <Footprint x={390} y={2505} rotate={-16} progress={progress} index={17} total={totalSteps} />
        <Footprint x={250} y={2765} rotate={14} progress={progress} index={18} total={totalSteps} />
        <Footprint x={420} y={2970} rotate={-13} progress={progress} index={19} total={totalSteps} />
        <Footprint x={760} y={3065} rotate={14} progress={progress} index={20} total={totalSteps} />
        <Footprint x={1075} y={3125} rotate={-14} progress={progress} index={21} total={totalSteps} />
        <Footprint x={1190} y={3310} rotate={16} progress={progress} index={22} total={totalSteps} />
        <Footprint x={1060} y={3575} rotate={-13} progress={progress} index={23} total={totalSteps} />
        <Footprint x={760} y={3675} rotate={14} progress={progress} index={24} total={totalSteps} />
        <Footprint x={425} y={3735} rotate={-15} progress={progress} index={25} total={totalSteps} />

        {/* ПАЛАТКИ */}
        <g
          transform={`translate(620 ${515 + tentLift})`}
          style={{
            opacity: 0.18 + progress * 0.72,
            transition: "all 140ms linear",
          }}
        >
          <path d="M0 40 L38 0 L76 40 Z" fill="#E4A03C" />
          <path d="M12 40 L38 10 L64 40 Z" fill="#F5D38E" />
          <path d="M38 0 L38 40" stroke="#9B632B" strokeWidth="3" strokeLinecap="round" />
        </g>

        <g
          transform={`translate(1140 ${1975 + tentLift})`}
          style={{
            opacity: 0.18 + progress * 0.72,
            transition: "all 140ms linear",
          }}
        >
          <path d="M0 34 L32 0 L64 34 Z" fill="#D99634" />
          <path d="M10 34 L32 8 L54 34 Z" fill="#F3CE86" />
          <path d="M32 0 L32 34" stroke="#915C26" strokeWidth="3" strokeLinecap="round" />
        </g>

        <g
          transform={`translate(485 ${4200 + tentLift})`}
          style={{
            opacity: 0.18 + progress * 0.72,
            transition: "all 140ms linear",
          }}
        >
          <path d="M0 34 L30 0 L60 34 Z" fill="#E09A37" />
          <path d="M10 34 L30 9 L50 34 Z" fill="#F4D08A" />
          <path d="M30 0 L30 34" stroke="#8E5925" strokeWidth="3" strokeLinecap="round" />
        </g>

        {/* КОСТРЫ */}
        <g
          transform={`translate(1155 ${770 + fireLift})`}
          style={{
            opacity: 0.14 + progress * 0.82,
            transition: "all 140ms linear",
          }}
        >
          <path
            d="M0 30 C-10 13, -5 -1, 9 -15 C23 1, 22 17, 10 33 C19 29, 28 19, 28 7 C28 -5, 20 -16, 8 -22"
            fill="#F68B1F"
          />
          <path d="M-2 44 L18 64" stroke="#8D5B2E" strokeWidth="6" strokeLinecap="round" />
          <path d="M18 44 L-2 64" stroke="#8D5B2E" strokeWidth="6" strokeLinecap="round" />
        </g>

        <g
          transform={`translate(305 ${2585 + fireLift})`}
          style={{
            opacity: 0.14 + progress * 0.82,
            transition: "all 140ms linear",
          }}
        >
          <path
            d="M0 30 C-10 13, -5 -1, 9 -15 C23 1, 22 17, 10 33 C19 29, 28 19, 28 7 C28 -5, 20 -16, 8 -22"
            fill="#F68B1F"
          />
          <path d="M-2 44 L18 64" stroke="#8D5B2E" strokeWidth="6" strokeLinecap="round" />
          <path d="M18 44 L-2 64" stroke="#8D5B2E" strokeWidth="6" strokeLinecap="round" />
        </g>

        <g
          transform={`translate(1165 ${4445 + fireLift})`}
          style={{
            opacity: 0.14 + progress * 0.82,
            transition: "all 140ms linear",
          }}
        >
          <path
            d="M0 30 C-10 13, -5 -1, 9 -15 C23 1, 22 17, 10 33 C19 29, 28 19, 28 7 C28 -5, 20 -16, 8 -22"
            fill="#F68B1F"
          />
          <path d="M-2 44 L18 64" stroke="#8D5B2E" strokeWidth="6" strokeLinecap="round" />
          <path d="M18 44 L-2 64" stroke="#8D5B2E" strokeWidth="6" strokeLinecap="round" />
        </g>

        {/* КОМПАСЫ */}
        <g
          transform={`translate(980 610) rotate(${compassRotate})`}
          style={{
            opacity: 0.18 + progress * 0.62,
            transition: "all 140ms linear",
          }}
        >
          <circle cx="0" cy="0" r="20" stroke="#D6B28A" strokeWidth="3" fill="#FFF8F0" />
          <path d="M0 -13 L5 0 L0 13 L-5 0 Z" fill="#F68B1F" />
          <path d="M13 0 L0 5 L-13 0 L0 -5 Z" fill="#EAC69F" />
        </g>

        <g
          transform={`translate(860 2415) rotate(${-compassRotate})`}
          style={{
            opacity: 0.18 + progress * 0.62,
            transition: "all 140ms linear",
          }}
        >
          <circle cx="0" cy="0" r="18" stroke="#D6B28A" strokeWidth="3" fill="#FFF8F0" />
          <path d="M0 -12 L5 0 L0 12 L-5 0 Z" fill="#F68B1F" />
          <path d="M12 0 L0 5 L-12 0 L0 -5 Z" fill="#EAC69F" />
        </g>

        <g
          transform={`translate(980 4860) rotate(${compassRotate})`}
          style={{
            opacity: 0.18 + progress * 0.62,
            transition: "all 140ms linear",
          }}
        >
          <circle cx="0" cy="0" r="20" stroke="#D6B28A" strokeWidth="3" fill="#FFF8F0" />
          <path d="M0 -13 L5 0 L0 13 L-5 0 Z" fill="#F68B1F" />
          <path d="M13 0 L0 5 L-13 0 L0 -5 Z" fill="#EAC69F" />
        </g>
      </svg>
    </div>
  )
}