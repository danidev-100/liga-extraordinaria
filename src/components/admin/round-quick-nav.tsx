interface RoundQuickNavProps {
  rounds: number[]
}

/** Sticky quick-jump bar with one chip per round (fecha) of the admin match list. */
export function RoundQuickNav({ rounds }: RoundQuickNavProps) {
  if (rounds.length === 0) return null

  return (
    <nav
      aria-label="Ir a fecha"
      className="sticky top-0 z-10 rounded-lg border bg-background/95 px-3 py-2 backdrop-blur supports-[backdrop-filter]:bg-background/80"
    >
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="mr-1 text-xs font-medium text-muted-foreground">Ir a fecha:</span>
        {rounds.map((round) => (
          <a
            key={round}
            href={`#fecha-${round}`}
            className="inline-flex h-7 min-w-7 items-center justify-center rounded-full border px-2 text-xs font-semibold transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
          >
            {round}
          </a>
        ))}
      </div>
    </nav>
  )
}
