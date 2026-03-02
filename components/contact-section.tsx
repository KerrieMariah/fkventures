"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowUpRight, Mail, MapPin } from "lucide-react"

export function ContactSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.2 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="connect" className="relative py-24 md:py-40 px-6" ref={sectionRef}>
      {/* Background glow */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-[0.08] blur-[150px] pointer-events-none bg-primary" />

      <div className="mx-auto max-w-4xl text-center relative z-10">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="text-xs uppercase tracking-[0.3em] text-primary mb-6 block">
            Let&apos;s Talk
          </span>
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-balance mb-8">
            Have an idea worth building?
          </h2>
          <p className="text-secondary-foreground/80 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-12">
            We partner with visionary founders and ambitious teams. If you&apos;re
            ready to turn a bold concept into a scalable venture, we want to hear
            from you.
          </p>
        </div>

        <div
          className={`flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-1000 delay-300 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <a
            href="mailto:hello@fkventures.com"
            className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-primary px-8 py-4 text-sm font-medium text-primary-foreground transition-transform duration-300 hover:scale-105"
          >
            <Mail className="h-4 w-4 relative z-10" />
            <span className="relative z-10">hello@fkventures.com</span>
            <ArrowUpRight className="h-4 w-4 relative z-10 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            <span className="absolute inset-0 bg-foreground translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
          </a>
        </div>

        <div
          className={`mt-16 flex items-center justify-center gap-2 text-muted-foreground text-sm transition-all duration-1000 delay-500 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          <MapPin className="h-4 w-4" />
          <span>United States</span>
        </div>
      </div>
    </section>
  )
}
