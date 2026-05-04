export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-border/60 px-6 py-10 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <p className="max-w-xl text-xs leading-relaxed text-muted-foreground">
          Aethera is a self-reflection tool and is not a medical diagnosis,
          clinical evaluation, or substitute for professional care. If you are
          in crisis, please contact a local helpline or emergency service.
        </p>
        <div className="flex gap-6 text-xs uppercase tracking-[0.2em] text-muted-foreground/70">
          <span>Private by design</span>
          <span>No dark patterns</span>
        </div>
      </div>
    </footer>
  );
}
