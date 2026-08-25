import { HERO_AWARD } from "@/data/press";

/**
 * Credentials whisper. A horizontal rule-bounded line of mono small caps under
 * the subcopy — no rotation, no stamp, no border colour doing the shouting.
 */
export default function CredentialBar({ className = "" }: { className?: string }) {
  return (
    <div className={`border-y border-griddle/45 py-3.5 ${className}`}>
      <p className="u-mono text-griddle">
        {HERO_AWARD.outlet} · {HERO_AWARD.award} · {HERO_AWARD.year} · The only one in San
        Diego
      </p>
    </div>
  );
}
