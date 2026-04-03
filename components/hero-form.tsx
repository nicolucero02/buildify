import { Sparkles, Wand2 } from "lucide-react";
import { ToneSelector } from "@/components/tone-selector";
import type { ToneOption } from "@/types/concept";

type HeroFormProps = {
  idea: string;
  tone: ToneOption;
  isLoading: boolean;
  canGenerate: boolean;
  onIdeaChange: (value: string) => void;
  onToneChange: (value: ToneOption) => void;
  onGenerate: () => void;
};

export function HeroForm({
  idea,
  tone,
  isLoading,
  canGenerate,
  onIdeaChange,
  onToneChange,
  onGenerate,
}: HeroFormProps) {
  return (
    <div className="glass-panel rounded-4xl p-4 shadow-glow sm:p-6">
      <div className="rounded-[1.6rem] border border-white/8 bg-black/30 p-4 sm:p-6">
        <div className="mb-4 flex items-center gap-2 text-sm text-white/45">
          <Sparkles className="h-4 w-4 text-violet-300" />
          Describe the product in one or two clear sentences.
        </div>

        <textarea
          value={idea}
          onChange={(event) => onIdeaChange(event.target.value)}
          className="min-h-[180px] w-full resize-none border-0 bg-transparent text-lg leading-8 text-white outline-none sm:min-h-[220px] sm:text-2xl"
          placeholder="A fintech app that helps remote teams manage shared budgets, approvals, and vendor payments."
        />

        <div className="mt-6 flex flex-col gap-4 border-t border-white/8 pt-5">
          <ToneSelector selectedTone={tone} onSelect={onToneChange} />

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm leading-6 text-white/42">
              Tone selection influences naming, messaging, and copy direction.
            </p>

            <button
              type="button"
              onClick={onGenerate}
              disabled={!canGenerate}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-black transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:bg-white/15 disabled:text-white/40"
            >
              <Wand2 className="h-4 w-4" />
              {isLoading ? "Generating..." : "Generate concept"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
