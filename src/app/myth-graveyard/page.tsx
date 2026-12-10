import { Skull } from "lucide-react";
import { SEED_MYTH_GRAVEYARD } from "@/data/seed-myths";

export default function MythGraveyardPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-8 pb-12">
      <header className="space-y-3">
        <div className="inline-flex items-center gap-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-xs text-[var(--accent-limbic)]">
          <Skull className="h-3.5 w-3.5" />
          THE MYTH GRAVEYARD
        </div>
        <h1 className="font-narrative text-3xl font-medium tracking-tight text-[var(--text-primary)] sm:text-4xl">
          Famous Psychology Claims That Collapsed Under Replication
        </h1>
        <p className="prose-ergonomic text-sm text-[var(--text-secondary)]">
          Science gets sharper when bad ideas die. Here are five viral
          pop-psychology claims—why everyone believed them, what actually
          happened in replication, and what is true instead.
        </p>
      </header>

      <div className="space-y-5">
        {SEED_MYTH_GRAVEYARD.map((myth) => (
          <article
            key={myth.id}
            className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
              <h2 className="text-lg font-semibold text-[var(--text-primary)]">
                {myth.mythTitle}
              </h2>
              <span className="rounded border border-[var(--accent-limbic)]/35 bg-[var(--accent-limbic)]/12 px-2.5 py-0.5 font-mono text-[11px] text-[var(--accent-limbic)]">
                DEBUNKED · {myth.yearCollapsed}
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                  The Viral Claim
                </span>
                <p className="font-narrative text-sm leading-relaxed text-[var(--text-primary)]">
                  {myth.viralClaim}
                </p>
              </div>

              <div className="space-y-1">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-insight)]">
                  Why It Spread
                </span>
                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                  {myth.whyItSpread}
                </p>
              </div>

              <div className="space-y-1">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-limbic)]">
                  Why It Collapsed
                </span>
                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                  {myth.whyItCollapsed}
                </p>
              </div>

              <div className="rounded-lg border border-[var(--accent-somatic)]/30 bg-[var(--accent-somatic)]/10 p-3 space-y-1">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-somatic)]">
                  What Science Shows Instead
                </span>
                <p className="text-xs leading-relaxed text-[var(--text-primary)]">
                  {myth.whatIsTrueInstead}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
