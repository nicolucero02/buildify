"use client";

import { useMemo, useState } from "react";
import { HeroForm } from "@/components/hero-form";
import { ResultsPanel } from "@/components/results-panel";
import { StatusBanner } from "@/components/status-banner";
import { generateMockConcept } from "@/lib/mocks/generate-concept";
import type { ConceptResult, ToneOption } from "@/types/concept";

const DEFAULT_IDEA =
  "An AI product that helps freelance designers turn client briefs into polished project proposals in minutes.";

export default function HomePage() {
  const [idea, setIdea] = useState(DEFAULT_IDEA);
  const [tone, setTone] = useState<ToneOption>("Techy");
  const [result, setResult] = useState<ConceptResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<string>("Ready to shape your next concept.");

  const canGenerate = idea.trim().length >= 12 && !isLoading;

  const generatedAt = useMemo(() => {
    if (!result) return null;
    return new Intl.DateTimeFormat("en", {
      hour: "2-digit",
      minute: "2-digit",
      month: "short",
      day: "numeric",
    }).format(new Date(result.generatedAt));
  }, [result]);

  async function handleGenerate() {
    if (!canGenerate) return;

    setIsLoading(true);
    setStatus("Crafting positioning, naming, and launch-ready copy...");

    try {
      const response = await generateMockConcept({
        idea,
        tone,
      });

      setResult(response);
      setStatus("Concept generated. You can refine tone or regenerate instantly.");
    } finally {
      setIsLoading(false);
    }
  }

  async function handleCopy() {
    if (!result) return;

    const payload = [
      `Product Name: ${result.product_name}`,
      `Tagline: ${result.tagline}`,
      `Value Proposition: ${result.value_proposition}`,
      `Target Audience: ${result.target_audience}`,
      `Core Features: ${result.core_features.join(", ")}`,
      `Hero Headline: ${result.hero_headline}`,
      `Hero Subheadline: ${result.hero_subheadline}`,
      `CTA: ${result.cta}`,
    ].join("\n");

    await navigator.clipboard.writeText(payload);
    setStatus("Concept copied to clipboard.");
  }

  return (
    <main className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <div className="pointer-events-none absolute inset-0 bg-radial-glow" />
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 pb-16 pt-6 sm:px-6 lg:px-8">
        <header className="flex items-center justify-between py-4">
          <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.24em] text-white/70">
            Buildify
          </div>
          <div className="hidden rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/50 sm:block">
            Mock-powered MVP
          </div>
        </header>

        <section className="relative flex flex-1 flex-col justify-center pb-12 pt-10 sm:pt-16">
          <div className="absolute left-1/2 top-12 h-52 w-52 -translate-x-1/2 rounded-full bg-violet-500/20 blur-3xl sm:h-72 sm:w-72" />
          <div className="relative mx-auto w-full max-w-4xl">
            <div className="mb-10 text-center">
              <p className="mb-5 text-sm uppercase tracking-[0.3em] text-white/45">
                Premium product concept generator
              </p>
              <h1 className="mx-auto max-w-4xl text-balance text-5xl font-semibold leading-none tracking-tight sm:text-6xl lg:text-7xl">
                Turn raw ideas into product concepts
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-7 text-white/64 sm:text-lg">
                Write a rough startup idea and get a polished concept with naming,
                positioning, hero copy, and launch-ready direction.
              </p>
            </div>

            <HeroForm
              idea={idea}
              tone={tone}
              isLoading={isLoading}
              canGenerate={canGenerate}
              onIdeaChange={setIdea}
              onToneChange={setTone}
              onGenerate={handleGenerate}
            />

            <div className="mt-6">
              <StatusBanner status={status} isLoading={isLoading} generatedAt={generatedAt} />
            </div>
          </div>
        </section>

        <ResultsPanel
          result={result}
          isLoading={isLoading}
          onCopy={handleCopy}
          onRegenerate={handleGenerate}
        />
      </div>
    </main>
  );
}
