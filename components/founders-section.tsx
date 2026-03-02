"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Code, LineChart, ArrowUpRight } from "lucide-react"

const founders = [
  {
    name: "Kerrie Mariah",
    role: "Co-Founder & CTO",
    bio: "Software engineer with a passion for building products that scale. Kerrie brings deep technical expertise across full-stack development, infrastructure architecture, and product engineering to every venture.",
    icon: Code,
    image: "/kerriemariah.PNG",
    expertise: ["Full-Stack Engineering", "System Architecture", "Product Development", "Technical Leadership"],
  },
  {
    name: "Fred Lundin",
    role: "Co-Founder & CFO",
    bio: "Certified Public Accountant with a sharp eye for financial strategy and capital allocation. Fred ensures every project is built on a foundation of fiscal discipline, smart capital deployment, and sustainable growth.",
    icon: LineChart,
    image: "/fredlundin.jfif",
    expertise: ["Financial Strategy", "Capital Allocation", "Tax & Compliance", "Business Operations"],
  },
]

export function FoundersSection() {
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
    <section id="founders" className="relative py-24 md:py-32 px-6" ref={sectionRef}>
      <div className="mx-auto max-w-7xl">
        <div
          className={`mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="text-xs uppercase tracking-[0.3em] text-primary mb-4 block">
            Leadership
          </span>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-balance">
            The People Behind the Vision
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {founders.map((founder, i) => {
            const Icon = founder.icon
            return (
              <div
                key={founder.name}
                className={`group relative rounded-2xl border border-border bg-card overflow-hidden transition-all duration-700 hover:border-primary/30 ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-12"
                }`}
                style={{ transitionDelay: `${300 + i * 200}ms` }}
              >
                {/* Top accent bar */}
                <div className="h-1 w-full bg-secondary group-hover:bg-primary transition-colors duration-500" />

                <div className="p-8 md:p-10">
                  {/* Photo / Icon + Name row */}
                  <div className="flex items-start justify-between mb-8">
                    <div>
                      <div className="h-28 w-28 sm:h-36 sm:w-36 rounded-2xl bg-secondary flex items-center justify-center mb-6 group-hover:bg-primary/10 transition-colors duration-500 overflow-hidden shrink-0 ring-2 ring-border/50">
                        {founder.image ? (
                          <Image
                            src={founder.image}
                            alt={founder.name}
                            width={144}
                            height={144}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <Icon className="h-8 w-8 text-muted-foreground group-hover:text-primary transition-colors duration-500" />
                        )}
                      </div>
                      <h3 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
                        {founder.name}
                      </h3>
                      <p className="text-primary text-sm uppercase tracking-widest mt-1">
                        {founder.role}
                      </p>
                    </div>
                    <ArrowUpRight className="h-5 w-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-1 group-hover:translate-x-0" />
                  </div>

                  {/* Bio */}
                  <p className="text-secondary-foreground/80 leading-relaxed mb-8">
                    {founder.bio}
                  </p>

                  {/* Expertise tags */}
                  <div className="flex flex-wrap gap-2">
                    {founder.expertise.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-border px-3 py-1.5 text-[11px] uppercase tracking-wider text-secondary-foreground/70 group-hover:border-primary/20 transition-colors duration-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
