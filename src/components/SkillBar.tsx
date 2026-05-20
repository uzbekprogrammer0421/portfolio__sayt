import { useEffect, useRef, useState } from "react"

type Props = {
  name: string
  level: number
  delay?: number
}

export default function SkillBar({ name, level, delay = 0 }: Props) {
  const [width, setWidth] = useState(0)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setTimeout(() => setWidth(level), delay)
        }
      },
      { threshold: 0.5 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [level, delay])

  return (
    <div ref={ref} className="mb-5">
      <div className="flex justify-between mb-1.5">
        <span className="font-syne font-semibold text-sm text-slate-200">{name}</span>
        <span className="font-mono text-xs text-teal-400">{level}%</span>
      </div>
      <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
        <div
          style={{
            width: `${width}%`,
            transition: "width 1.2s cubic-bezier(0.4,0,0.2,1)",
          }}
          className="h-full rounded-full bg-gradient-to-r from-teal-400 to-sky-500"
        />
      </div>
    </div>
  )
}
