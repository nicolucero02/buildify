import { Copy, RefreshCcw } from "lucide-react";
import { ResultCard } from "@/components/result-card";
import { SkeletonCard } from "@/components/skeleton-card";
import type { ConceptResult } from "@/types/concept";

type ResultsPanelProps = {
  result: ConceptResult | null;
  isLoading: boolean;
  onCopy: () => void;
  onRegenerate: () => void;
};

export function ResultsPanel({
  result,
  isLoading,
  onCopy,
  onRegenerate,
}: ResultsPanelProps) {
  return (
    <section className="mt-8">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-white/45">Results</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
            Presentation-ready concept output
          </h2>
        </div>

        <div className="flex gap-3">
          <button
            type="button"
            onClick={onRegenerate}
            disabled={isLoading}
            className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-4 py-2 text-sm text-white/75 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RefreshCcw className="h-4 w-4" />
            Regenerate
          </button>
          <button
            type="button"
            onClick={onCopy}
            disabled={!result || isLoading}
            className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white px-4 py-2 text-sm text-black transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:bg-white/15 disabled:text-white/35"
          >
            <Copy className="h-4 w-4" />
            Copy result
          </button>
        </div>
      </div>

      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 7 }).map((_, index) => (
            <SkeletonCard key={index} />
          ))}
        </div>
      ) : result ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          <ResultCard label="Product Name" value={result.product_name} />
          <ResultCard label="Tagline" value={result.tagline} />
          <ResultCard label="Value Proposition" value={result.value_proposition} className="xl:col-span-2" />
          <ResultCard label="Target Audience" value={result.target_audience} />
          <ResultCard
            label="Core Features"
            list={result.core_features}
            className="xl:col-span-2"
          />
          <ResultCard label="Hero Headline" value={result.hero_headline} />
          <ResultCard label="Hero Subheadline" value={result.hero_subheadline} className="md:col-span-2" />
          <ResultCard label="CTA" value={result.cta} />
        </div>
      ) : (
        <div className="glass-panel rounded-[2rem] p-8 text-center text-white/55">
          Your generated concept will appear here with naming, positioning, and hero copy.
        </div>
      )}
    </section>
  );
}
