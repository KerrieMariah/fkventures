"use client"

const words = [
  "Innovation",
  "Engineering",
  "Capital",
  "Strategy",
  "Scale",
  "Vision",
  "Impact",
  "Execution",
  "Growth",
  "Design",
]

export function MarqueeTicker() {
  return (
    <div className="relative overflow-hidden py-12 border-y border-border">
      <div className="flex animate-[marquee_25s_linear_infinite]">
        {[...words, ...words].map((word, i) => (
          <div key={i} className="flex items-center shrink-0">
            <span className="text-6xl md:text-8xl font-bold tracking-tighter text-foreground/25 px-4 whitespace-nowrap select-none">
              {word}
            </span>
            <span className="h-2 w-2 rounded-full bg-primary/30 mx-4 shrink-0" />
          </div>
        ))}
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </div>
  )
}
