"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeftRight, ChevronDown, ChevronUp, Copy, Check, Loader2, Zap } from "lucide-react";
import type { CalculatorDefinition } from "@/lib/types";
import {
  LENGTH_UNITS,
  WEIGHT_UNITS,
  SPEED_UNITS,
  runCalculation,
} from "@/lib/formulas";

const TEMP_UNITS: Record<string, { label: string; symbol: string }> = {
  C: { label: "Celsius", symbol: "°C" },
  F: { label: "Fahrenheit", symbol: "°F" },
  K: { label: "Kelvin", symbol: "K" },
};

export function UnitConverterUI({ calc }: { calc: CalculatorDefinition }) {
  const unitOptions = useMemo(() => {
    const map =
      calc.unitType === "length"
        ? LENGTH_UNITS
        : calc.unitType === "weight"
        ? WEIGHT_UNITS
        : calc.unitType === "speed"
        ? SPEED_UNITS
        : TEMP_UNITS;
    return Object.entries(map).map(([value, spec]) => ({
      value,
      label: `${spec.label} (${spec.symbol})`,
    }));
  }, [calc.unitType]);

  const defaultFrom = calc.fields.find((f) => f.key === "fromUnit")?.defaultValue || unitOptions[0]?.value || "";
  const defaultTo = calc.fields.find((f) => f.key === "toUnit")?.defaultValue || unitOptions[1]?.value || "";
  const defaultVal = calc.fields.find((f) => f.key === "value")?.defaultValue || "1";

  const [value, setValue] = useState(defaultVal);
  const [fromUnit, setFromUnit] = useState(defaultFrom);
  const [toUnit, setToUnit] = useState(defaultTo);
  const [precision, setPrecision] = useState(4);
  const [showSteps, setShowSteps] = useState(false);
  const [copied, setCopied] = useState(false);
  const [swapping, setSwapping] = useState(false);
  const [convState, setConvState] = useState<"idle" | "converting" | "done">("idle");
  const [pulseKey, setPulseKey] = useState(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const doneRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (doneRef.current) clearTimeout(doneRef.current);
    };
  }, []);

  const result = useMemo(
    () => runCalculation(calc.id, { value, fromUnit, toUnit }, { precision }),
    [calc.id, value, fromUnit, toUnit, precision]
  );

  function triggerConvert() {
    if (timerRef.current) clearTimeout(timerRef.current);
    if (doneRef.current) clearTimeout(doneRef.current);
    setConvState("converting");
    timerRef.current = setTimeout(() => {
      setConvState("done");
      setPulseKey((k) => k + 1);
      doneRef.current = setTimeout(() => setConvState("idle"), 1000);
    }, 420);
  }

  function swap() {
    setSwapping(true);
    setFromUnit(toUnit);
    setToUnit(fromUnit);
    triggerConvert();
    setTimeout(() => setSwapping(false), 320);
  }

  async function copyResult() {
    try {
      await navigator.clipboard.writeText(
        `${result.primaryValue} ${result.primaryUnit || ""}`.trim()
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Ignore
    }
  }

  return (
    <section
      aria-label={`${calc.name} interactive converter`}
      className="retro-card overflow-hidden"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5D8BA] bg-[#FEF3C7] px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full border border-[#EFE5CE] bg-[#F5B82E]" />
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#252525]">
            Instant Unit Converter
          </span>
        </div>
        <label className="flex items-center gap-1.5 text-xs font-bold text-[#252525]">
          <span>Decimals</span>
          <select
            value={precision}
            onChange={(e) => setPrecision(Number(e.target.value))}
            className="rounded-lg border border-[#EFE5CE] bg-white px-2 py-1 text-xs font-bold"
          >
            {[0, 1, 2, 3, 4, 6].map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="space-y-5 p-5 sm:p-6">
        <div className="grid gap-4 md:grid-cols-[1fr_auto_1fr] md:items-end">
          <div className="space-y-3">
            <div>
              <label htmlFor={`val-${calc.id}`} className="mb-1.5 block text-sm font-bold text-[#252525]">
                Value to convert
              </label>
              <input
                id={`val-${calc.id}`}
                type="number"
                inputMode="decimal"
                step="any"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                className="retro-input font-mono text-lg"
              />
            </div>
            <div>
              <label htmlFor={`from-${calc.id}`} className="mb-1.5 block text-sm font-bold text-[#252525]">
                From
              </label>
              <select
                id={`from-${calc.id}`}
                value={fromUnit}
                onChange={(e) => setFromUnit(e.target.value)}
                className="retro-input"
              >
                {unitOptions.map((u) => (
                  <option key={u.value} value={u.value}>
                    {u.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex justify-center md:pb-1">
            <button
              type="button"
              onClick={swap}
              aria-label="Swap units"
              className="retro-btn retro-btn-pink h-12 w-12 p-0"
            >
              <ArrowLeftRight
                className={`h-5 w-5 transition-transform duration-300 ${
                  swapping ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>

          <div className="space-y-3">
            <div
              key={pulseKey}
              className={`retro-display p-4 ${pulseKey > 0 ? "animate-result-pulse" : ""}`}
              role="status"
              aria-live="polite"
            >
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#E5DFCE]">
                {result.error ? "Input Needed" : "Converted Result"}
              </p>
              <div className="mt-1 flex flex-wrap items-baseline gap-2">
                <span className="break-all text-2xl font-extrabold text-[#F5B82E] sm:text-3xl">
                  {result.error ? "—" : result.primaryValue}
                </span>
                {!result.error && result.primaryUnit && (
                  <span className="text-base font-bold text-[#B45309]">
                    {result.primaryUnit}
                  </span>
                )}
              </div>
            </div>
            <div>
              <label htmlFor={`to-${calc.id}`} className="mb-1.5 block text-sm font-bold text-[#252525]">
                To
              </label>
              <select
                id={`to-${calc.id}`}
                value={toUnit}
                onChange={(e) => setToUnit(e.target.value)}
                className="retro-input"
              >
                {unitOptions.map((u) => (
                  <option key={u.value} value={u.value}>
                    {u.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {!result.error && (
          <>
            <div className="grid gap-2.5 sm:grid-cols-3">
              {result.secondaryMetrics.map((m) => (
                <div key={m.label} className="rounded-xl border border-[#EFE5CE] bg-[#FFF9EC] p-3">
                  <p className="text-[11px] font-bold uppercase text-[#777777]">{m.label}</p>
                  <p className="mt-0.5 font-mono text-sm font-extrabold text-[#252525]">{m.value}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={triggerConvert}
                disabled={convState === "converting"}
                className={`retro-btn px-4 py-2 text-xs ${
                  convState === "done"
                    ? "bg-[#252525] text-[#F5B82E]"
                    : "retro-btn-yellow"
                }`}
              >
                {convState === "converting" && (
                  <span
                    aria-hidden="true"
                    className="animate-progress-sweep absolute inset-y-0 left-0 bg-[#252525]/90"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  {convState === "converting" ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      Converting...
                    </>
                  ) : convState === "done" ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      Updated!
                    </>
                  ) : (
                    <>
                      <Zap className="h-3.5 w-3.5" />
                      Convert
                    </>
                  )}
                </span>
              </button>
              <button type="button" onClick={copyResult} className="retro-btn retro-btn-white px-4 py-2 text-xs">
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-700" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? "Copied!" : "Copy Result"}
              </button>
              <button
                type="button"
                onClick={() => setShowSteps((s) => !s)}
                aria-expanded={showSteps}
                className="retro-btn retro-btn-white px-4 py-2 text-xs"
              >
                <span>Show Conversion Steps</span>
                {showSteps ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
              </button>
            </div>

            {showSteps && (
              <ol className="space-y-2 rounded-xl border border-[#EFE5CE] bg-[#FFF9EC] p-4">
                {result.steps.map((s, i) => (
                  <li key={i} className="text-sm">
                    <span className="font-bold text-[#252525]">{i + 1}. {s.title}: </span>
                    <span className="font-mono text-xs text-[#3A3A3A]">{s.expression}</span>
                  </li>
                ))}
              </ol>
            )}
          </>
        )}
      </div>
    </section>
  );
}
