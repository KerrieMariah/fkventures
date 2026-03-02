"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowUpRight } from "lucide-react"

const projects = [
  {
    number: "01",
    title: "NovaPay",
    category: "Fintech",
    description:
      "A next-generation payments platform streamlining cross-border transactions for emerging markets with real-time settlement and compliance automation.",
    tags: ["Payments", "API", "Compliance"],
    status: "Active",
  },
  {
    number: "02",
    title: "Gridline AI",
    category: "Machine Learning",
    description:
      "An intelligent supply chain optimization engine using predictive analytics and computer vision to reduce waste and improve logistics throughput.",
    tags: ["AI/ML", "Logistics", "Analytics"],
    status: "Active",
  },
  {
    number: "03",
    title: "Verdant",
    category: "Climate Tech",
    description:
      "Carbon credit marketplace and verification platform enabling transparent, blockchain-backed environmental impact tracking for enterprises.",
    tags: ["Sustainability", "Blockchain", "B2B"],
    status: "Building",
  },
  {
    number: "04",
    title: "Helios Health",
    category: "Digital Health",
    description:
      "Patient engagement platform connecting healthcare providers with proactive wellness tools, telehealth integrations, and personalized care pathways.",
    tags: ["Healthcare", "SaaS", "Telehealth"],
    status: "Building",
  },
]

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0]
  index: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [hover, setHover] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.2 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className={`group relative border-t border-border py-10 md:py-14 cursor-pointer transition-all duration-700 ${
        isVisible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-12"
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      <div className="flex flex-col md:flex-row md:items-start gap-6 md:gap-12">
        {/* Number + Category */}
        <div className="flex items-center gap-4 md:w-48 shrink-0">
          <span className="text-xs text-muted-foreground font-mono">
            {project.number}
          </span>
          <span className="text-xs uppercase tracking-widest text-muted-foreground">
            {project.category}
          </span>
        </div>

        {/* Title */}
        <div className="md:flex-1">
          <h3
            className={`text-3xl md:text-5xl font-bold tracking-tight transition-all duration-500 ${
              hover ? "text-primary translate-x-2" : "text-foreground"
            }`}
          >
            {project.title}
            <ArrowUpRight
              className={`inline ml-3 h-6 w-6 md:h-8 md:w-8 transition-all duration-500 ${
                hover ? "opacity-100 translate-x-0 -translate-y-0" : "opacity-0 -translate-x-2 translate-y-2"
              }`}
            />
          </h3>
        </div>

        {/* Description + Tags */}
        <div className="md:w-96 shrink-0">
          <p className="text-secondary-foreground/80 leading-relaxed text-sm">
            {project.description}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-border px-3 py-1 text-[11px] uppercase tracking-wider text-secondary-foreground/70"
              >
                {tag}
              </span>
            ))}
            <span
              className={`rounded-full px-3 py-1 text-[11px] uppercase tracking-wider ${
                project.status === "Active"
                  ? "bg-primary/10 text-primary border border-primary/20"
                  : "bg-secondary text-muted-foreground border border-border"
              }`}
            >
              {project.status}
            </span>
          </div>
        </div>
      </div>

      {/* Hover highlight bar */}
      <div
        className={`absolute left-0 top-0 h-full w-1 bg-primary transition-all duration-500 ${
          hover ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  )
}

export function ProjectsSection() {
  const headingRef = useRef<HTMLDivElement>(null)
  const [headingVisible, setHeadingVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setHeadingVisible(true)
      },
      { threshold: 0.3 }
    )
    if (headingRef.current) observer.observe(headingRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="work" className="relative py-24 md:py-32 px-6">
      <div className="mx-auto max-w-7xl">
        <div
          ref={headingRef}
          className={`mb-16 transition-all duration-1000 ${
            headingVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="text-xs uppercase tracking-[0.3em] text-primary mb-4 block">
            Portfolio
          </span>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-balance">
            Projects We&apos;re Building
          </h2>
        </div>

        <div>
          {projects.map((project, i) => (
            <ProjectCard key={project.number} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
