import { Link } from "@tanstack/react-router";

export function SiteHeader() {
  return (
    <header className="relative z-20">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 md:px-10">
        <Link to="/" className="group flex items-center gap-2.5">
          <span className="relative flex h-8 w-8 items-center justify-center">
            <span className="absolute inset-0 rounded-full bg-gradient-aurora opacity-80 blur-md transition group-hover:opacity-100" />
            <span className="relative h-3 w-3 rounded-full bg-gradient-aurora" />
          </span>
          <span className="font-display text-xl font-medium tracking-tight text-foreground">
            Aethera
          </span>
        </Link>

        <div className="hidden items-center gap-10 text-sm text-muted-foreground md:flex">
          <Link to="/" className="transition-colors hover:text-foreground">
            Home
          </Link>
          <Link to="/quiz" className="transition-colors hover:text-foreground">
            Take the check-in
          </Link>
          <a href="#ethics" className="transition-colors hover:text-foreground">
            Ethics
          </a>
        </div>

        <Link
          to="/quiz"
          className="rounded-full border border-border bg-surface/60 px-5 py-2 text-sm text-foreground backdrop-blur transition hover:border-primary/40 hover:bg-surface"
        >
          Begin
        </Link>
      </nav>
    </header>
  );
}
