export function Footer() {
  return (
    <footer className="border-t border-border px-6 py-10">
      <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <div className="h-6 w-6 rounded-md bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-[10px] tracking-tighter">FK</span>
          </div>
          <span className="text-foreground font-bold text-sm tracking-tight">
            FKVentures
          </span>
        </div>

        <div className="flex items-center gap-8">
          <a href="#work" className="text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors">
            Work
          </a>
          <a href="#about" className="text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors">
            About
          </a>
          <a href="#founders" className="text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors">
            Founders
          </a>
          <a href="#connect" className="text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors">
            Contact
          </a>
        </div>

        <p className="text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} FKVentures. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
