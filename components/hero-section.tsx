"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowDown } from "lucide-react"

function FloatingParticle({ delay, size, x, top, duration }: { delay: number; size: number; x: number; top: number; duration: number }) {
  return (
    <div
      className="absolute rounded-full bg-primary/25 animate-[hero-float_ease-in-out_infinite]"
      style={{
        width: size,
        height: size,
        left: `${x}%`,
        top: `${top}%`,
        animationDelay: `${delay}s`,
        animationDuration: `${duration}s`,
      }}
    />
  )
}

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [isVisible, setIsVisible] = useState(false)
  const [particles, setParticles] = useState<{ delay: number; size: number; x: number; top: number; duration: number }[]>([])

  useEffect(() => {
    setIsVisible(true)
    setParticles(
      Array.from({ length: 20 }, (_, i) => ({
        delay: i * 0.3,
        size: 2 + Math.random() * 4,
        x: Math.random() * 100,
        top: 20 + Math.random() * 60,
        duration: 3 + Math.random() * 4,
      }))
    )
  }, [])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return
      const rect = containerRef.current.getBoundingClientRect()
      setMousePos({
        x: ((e.clientX - rect.left) / rect.width - 0.5) * 30,
        y: ((e.clientY - rect.top) / rect.height - 0.5) * 30,
      })
    }
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6"
    >
      {/* Animated background grid - stronger for depth */}
      <div className="absolute inset-0 opacity-[0.07]">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "linear-gradient(var(--foreground) 1px, transparent 1px), linear-gradient(90deg, var(--foreground) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
            transform: `translate(${mousePos.x * 0.5}px, ${mousePos.y * 0.5}px)`,
            transition: "transform 0.3s ease-out",
          }}
        />
      </div>

      {/* Gradient vignette - edges darker for focus */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_80%_80%_at_50%_50%,transparent_40%,var(--background)_100%)] opacity-60" />

      {/* Glow orb - larger, pulsing, follows mouse */}
      <div
        className="absolute left-1/2 top-1/2 w-[700px] h-[700px] rounded-full blur-[140px] pointer-events-none bg-primary/50 animate-[hero-glow-pulse_6s_ease-in-out_infinite]"
        style={{
          transform: `translate(calc(-50% + ${mousePos.x * 2}px), calc(-50% + ${mousePos.y * 2}px))`,
          transition: "transform 0.5s ease-out",
        }}
      />

      {/* Floating particles */}
      {particles.map((p, i) => (
        <FloatingParticle key={i} {...p} />
      ))}

      {/* Content */}
      <div className="relative z-10 max-w-5xl text-center">
        <div
          className={`transition-all duration-1000 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-secondary/60 px-4 py-1.5 mb-8 shadow-[0_0_20px_-5px_var(--primary)]">
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            <span className="text-xs uppercase tracking-widest text-muted-foreground">
              Venture Studio
            </span>
          </div>
        </div>

        <h1
          className={`text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold leading-[0.9] tracking-tighter text-balance transition-all duration-1000 ease-out delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <span className={`block text-foreground transition-all duration-1000 ease-out ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`} style={{ transitionDelay: "300ms" }}>
            We Build
          </span>
          <span
            className={`block transition-all duration-1000 ease-out ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
            style={{
              transitionDelay: "500ms",
              background: "linear-gradient(120deg, var(--primary) 0%, oklch(0.75 0.12 175) 40%, var(--primary) 100%)",
              backgroundSize: "200% auto",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
              animation: "hero-shine 8s ease-in-out infinite",
            }}
          >
            The Future
          </span>
        </h1>

        <p
          className={`mt-8 max-w-xl mx-auto text-secondary-foreground/80 text-lg md:text-xl leading-relaxed transition-all duration-1000 delay-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          FKVentures is a venture studio that ideates, builds, and scales
          transformative projects from the ground up.
        </p>

        <div
          className={`mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-1000 delay-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <a
            href="#work"
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-primary px-8 py-4 text-sm font-medium text-primary-foreground transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_-5px_var(--primary)]"
          >
            <span className="relative z-10">Explore Our Work</span>
            <span className="absolute inset-0 bg-foreground translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
            <span className="relative z-10 group-hover:text-background transition-colors duration-500">
              <ArrowDown className="h-4 w-4 -rotate-90" />
            </span>
          </a>
          <a
            href="#about"
            className="inline-flex items-center gap-2 rounded-full border border-border px-8 py-4 text-sm text-foreground hover:border-primary/50 hover:bg-primary/5 transition-all duration-300"
          >
            Our Story
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className={`absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 transition-all duration-1000 delay-1000 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          Scroll
        </span>
        <div className="h-12 w-px bg-border relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-primary animate-bounce" />
        </div>
      </div>
    </section>
  )
}
