"use client"

import { useEffect, useRef, useState } from "react"

const stats = [
  { value: "4+", label: "Active Projects" },
  { value: "2", label: "Founders" },
  { value: "$2M+", label: "Capital Deployed" },
  { value: "2024", label: "Founded" },
]

const pillars = [
  {
    number: "01",
    title: "Ideate",
    description:
      "We identify market gaps and emerging opportunities, then validate bold ideas through rigorous research and rapid prototyping.",
  },
  {
    number: "02",
    title: "Build",
    description:
      "Our in-house engineering and design teams bring concepts to life with speed and precision, leveraging modern architecture and clean code.",
  },
  {
    number: "03",
    title: "Scale",
    description:
      "We deploy capital strategically, assemble world-class teams, and implement growth systems that turn startups into market leaders.",
  },
]

function AnimatedCounter({ value, isVisible }: { value: string; isVisible: boolean }) {
  const hasNumber = /\d/.test(value)
  const [display, setDisplay] = useState(hasNumber ? "0" : value)

  useEffect(() => {
    if (!isVisible || !hasNumber) return
    const numMatch = value.match(/(\d+)/)
    if (!numMatch) return
    const target = parseInt(numMatch[1])
    const prefix = value.slice(0, value.indexOf(numMatch[1]))
    const suffix = value.slice(value.indexOf(numMatch[1]) + numMatch[1].length)
    let current = 0
    const step = Math.max(1, Math.floor(target / 40))
    const interval = setInterval(() => {
      current += step
      if (current >= target) {
        current = target
        clearInterval(interval)
      }
      setDisplay(`${prefix}${current}${suffix}`)
    }, 30)
    return () => clearInterval(interval)
  }, [isVisible, value, hasNumber])

  return <span>{display}</span>
}

export function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.15 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" className="relative py-24 md:py-32 px-6" ref={sectionRef}>
      {/* Subtle background accent */}
      <div className="absolute right-0 top-1/4 w-96 h-96 rounded-full opacity-[0.06] blur-[100px] pointer-events-none bg-primary" />

      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div
          className={`mb-20 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="text-xs uppercase tracking-[0.3em] text-primary mb-4 block">
            Our Approach
          </span>
          <div className="grid md:grid-cols-2 gap-8 md:gap-16">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-balance">
              Where Engineering Meets Capital
            </h2>
            <div className="flex items-end">
              <p className="text-secondary-foreground/80 text-lg leading-relaxed">
                FKVentures sits at the intersection of technical execution and
                financial strategy. We don&apos;t just fund ideas &mdash; we build them.
                Every project benefits from hands-on engineering leadership and
                disciplined financial architecture.
              </p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div
          className={`grid grid-cols-2 md:grid-cols-4 gap-8 mb-20 transition-all duration-1000 delay-300 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {stats.map((stat) => (
            <div key={stat.label} className="border-l border-primary/30 pl-6">
              <div className="text-4xl md:text-5xl font-bold text-foreground tracking-tight">
                <AnimatedCounter value={stat.value} isVisible={isVisible} />
              </div>
              <div className="mt-2 text-xs uppercase tracking-widest text-muted-foreground">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Pillars */}
        <div className="grid md:grid-cols-3 gap-6">
          {pillars.map((pillar, i) => (
            <div
              key={pillar.number}
              className={`group relative rounded-2xl border border-border bg-card p-8 md:p-10 hover:border-primary/30 transition-all duration-700 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-12"
              }`}
              style={{ transitionDelay: `${500 + i * 200}ms` }}
            >
              <span className="text-6xl md:text-7xl font-bold text-secondary tracking-tighter block mb-6 group-hover:text-primary/20 transition-colors duration-500">
                {pillar.number}
              </span>
              <h3 className="text-2xl font-bold tracking-tight mb-3 text-foreground">
                {pillar.title}
              </h3>
              <p className="text-secondary-foreground/70 text-sm leading-relaxed">
                {pillar.description}
              </p>
              <div className="absolute bottom-0 left-8 right-8 h-px bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
