"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { PerfumeProduct } from "@/types/product";
import { recommendFragrance, type DiscoveryAnswers } from "@/lib/discovery";
import { useMizajStore } from "@/store/mizaj-store";
import { Button } from "@/components/ui/button";

const steps = [
  { key: "family", title: "What kind of fragrance attracts you?", options: ["Woody", "Fresh", "Floral", "Sweet", "Spicy", "Oriental", "Musky", "Citrus"] },
  { key: "mood", title: "What atmosphere do you prefer?", options: ["Fresh and energetic", "Warm and comforting", "Deep and mysterious", "Elegant and romantic", "Bold and powerful"] },
  { key: "occasion", title: "When will you wear your fragrance?", options: ["Everyday", "Office", "Special occasions", "Evening", "All occasions"] },
  { key: "intensity", title: "What intensity do you prefer?", options: ["light", "moderate", "strong", "long-lasting presence"] },
  { key: "notes", title: "Choose notes you are drawn to.", options: ["Bergamot", "Orange", "Saffron", "Rose", "Jasmine", "Oud", "Amber", "Musk", "Vanilla", "Cedarwood", "Mint", "Cinnamon"], multiple: true }
] as const;

const initialAnswers: DiscoveryAnswers = { family: "", mood: "", occasion: "", intensity: "", notes: [] };

export default function DiscoveryFinder({ products }: { products: PerfumeProduct[] }) {
  const [answers, setAnswers] = useState<DiscoveryAnswers>(initialAnswers);
  const [step, setStep] = useState(0);
  const addToCart = useMizajStore((state) => state.addToCart);
  const current = steps[step];
  const result = step === steps.length ? recommendFragrance(answers, products) : null;
  const availableVariant = result?.product.variants.find((variant) => variant.available);
  const selected = current ? current.key === "notes" ? answers.notes : [answers[current.key]] : [];

  const choose = (option: string) => {
    if (!current) return;
    if (current.key === "notes") {
      setAnswers((previous) => ({
        ...previous,
        notes: previous.notes.includes(option) ? previous.notes.filter((note) => note !== option) : [...previous.notes, option]
      }));
      return;
    }
    setAnswers((previous) => ({ ...previous, [current.key]: option }));
  };

  const next = () => {
    if (!current) return;
    if (!selected.length || !selected[0]) return;
    setStep((value) => value + 1);
  };

  const restart = () => {
    setAnswers(initialAnswers);
    setStep(0);
  };

  return (
    <div className="finder">
      {step < steps.length && current ? (
        <section className="finder-step" aria-live="polite">
          <div className="finder-progress"><span>STEP {step + 1} / {steps.length}</span><div><i style={{ width: `${((step + 1) / steps.length) * 100}%` }} /></div></div>
          <h2>{current.title}</h2>
          {current.key === "intensity" && <p className="finder-hint">Intensity descriptions are guidance for this sample catalog, not a performance guarantee.</p>}
          <div className="finder-options">
            {current.options.map((option) => (
              <Button
                type="button"
                key={option}
                variant={selected.includes(option) ? "default" : "outline"}
                className="finder-option"
                aria-pressed={selected.includes(option)}
                onClick={() => choose(option)}
              >
                {current.key === "intensity" ? option[0].toUpperCase() + option.slice(1) : option}
              </Button>
            ))}
          </div>
          <div className="finder-controls">
            <Button type="button" variant="ghost" className="finder-back" onClick={() => setStep((value) => Math.max(0, value - 1))} disabled={step === 0}>Back</Button>
            <Button type="button" onClick={next} disabled={!selected.length || !selected[0]}>{step === steps.length - 1 ? "See my match" : "Continue"}</Button>
          </div>
        </section>
      ) : result ? (
        <section className="finder-result" aria-live="polite">
          <p className="story-kicker">{result.approximate ? "A CLOSE MATCH" : "YOUR MIZAJ MATCH"}</p>
          <div className="finder-result-grid">
            <div className="finder-result-image"><Image src={result.product.images[0]} alt={`Conceptual fragrance imagery for ${result.product.name}`} fill sizes="(max-width:720px) 100vw, 40vw" /></div>
            <div>
              <p>{result.product.fragranceFamily}</p>
              <h2>{result.product.name}</h2>
              <p>{result.approximate ? "This is an approximate match from the fragrances currently in the sample collection." : "A fragrance selected from the preferences you shared."}</p>
              <ul>{result.reasons.map((reason) => <li key={reason}>{reason}</li>)}</ul>
              <div className="detail-notes">
                <p><strong>Top:</strong> {result.product.topNotes.join(", ")}</p>
                <p><strong>Heart:</strong> {result.product.heartNotes.join(", ")}</p>
                <p><strong>Base:</strong> {result.product.baseNotes.join(", ")}</p>
              </div>
              <p className="concept-disclosure">Fragrance descriptions and images are illustrative sample content.</p>
              <div className="finder-result-actions">
                <Button asChild><Link href={`/shop/${result.product.slug}`}>Explore this fragrance</Link></Button>
                <Button type="button" variant="outline" disabled={!availableVariant} onClick={() => availableVariant && addToCart(result.product, availableVariant.id)}>Add to bag</Button>
              </div>
            </div>
          </div>
          <Button type="button" variant="link" className="finder-restart" onClick={restart}>Start again</Button>
        </section>
      ) : (
        <section className="finder-result" aria-live="polite"><h2>No fragrance is available to recommend yet.</h2><Button variant="link" className="finder-restart" type="button" onClick={restart}>Start again</Button></section>
      )}
    </div>
  );
}
