"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  Loader2,
  RotateCcw,
  Share2,
  Trash2,
  Zap,
} from "lucide-react";
import type { CalculatorDefinition } from "@/lib/types";
import { CURRENCIES, runCalculation } from "@/lib/formulas";

export function CalculatorShell({ calc }: { calc: CalculatorDefinition }) {
  const initialValues = useMemo(() => {
    const map: Record<string, string> = {};
    for (const f of calc.fields) {
      map[f.key] = f.defaultValue;
    }
    return map;
  }, [calc.fields]);

  const [values, setValues] = useState<Record<string, string>>(initialValues);
  const [currency, setCurrency] = useState("USD");
  const [precision, setPrecision] = useState(2);
  const [showSteps, setShowSteps] = useState(false);
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);
  const [calcState, setCalcState] = useState<"idle" | "calculating" | "done">("idle");
  const [pulseKey, setPulseKey] = useState(0);
  const calcTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const doneTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (calcTimerRef.current) clearTimeout(calcTimerRef.current);
      if (doneTimerRef.current) clearTimeout(doneTimerRef.current);
    };
  }, []);

  function triggerCalculateFeedback() {
    if (calcTimerRef.current) clearTimeout(calcTimerRef.current);
    if (doneTimerRef.current) clearTimeout(doneTimerRef.current);
    setCalcState("calculating");
    calcTimerRef.current = setTimeout(() => {
      setCalcState("done");
      setPulseKey((k) => k + 1);
      doneTimerRef.current = setTimeout(() => {
        setCalcState("idle");
      }, 1100);
    }, 460);
  }

  const result = useMemo(
    () => runCalculation(calc.id, values, { currency, precision }),
    [calc.id, values, currency, precision]
  );

  function setField(key: string, val: string) {
    setValues((prev) => ({ ...prev, [key]: val }));
  }

  function handleReset() {
    setValues(initialValues);
  }

  function handleClear() {
    const cleared: Record<string, string> = {};
    for (const f of calc.fields) {
      cleared[f.key] = f.type === "select" ? f.defaultValue : "";
    }
    setValues(cleared);
  }

  async function handleCopy() {
    const text = `${calc.name}\n${result.primaryLabel}: ${result.primaryValue}${
      result.primaryUnit ? " " + result.primaryUnit : ""
    }\n${result.summary}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard may be blocked
    }
  }

  async function handleShare() {
    try {
      const shareData = {
        title: calc.name,
        text: `${result.primaryLabel}: ${result.primaryValue}${
          result.primaryUnit ? " " + result.primaryUnit : ""
        }`,
        url: window.location.href,
      };
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
        setShared(true);
        setTimeout(() => setShared(false), 1800);
      }
    } catch {
      // Cancelled or unavailable
    }
  }

  function handleDownload() {
    const lines = [
      `${calc.name} — Result Report`,
      `================================`,
      `${result.primaryLabel}: ${result.primaryValue}${result.primaryUnit ? " " + result.primaryUnit : ""}`,
      "",
      "Summary:",
      result.summary,
      "",
      "Details:",
      ...result.secondaryMetrics.map((m) => `- ${m.label}: ${m.value}`),
      "",
      "Calculation Steps:",
      ...result.steps.map((s, i) => `${i + 1}. ${s.title}: ${s.expression}`),
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${calc.slug}-result.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const totalBar = result.breakdownBar
    ? result.breakdownBar.reduce((acc, b) => acc + Math.max(0, b.value), 0)
    : 0;

  return (
    <section
      aria-label={`${calc.name} interactive calculator`}
      className="retro-card overflow-hidden"
    >
      {/* Top window bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5D8BA] bg-[#FEF3C7] px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full border border-[#EFE5CE] bg-[#F5B82E]" aria-hidden="true" />
          <span className="h-3 w-3 rounded-full border border-[#EFE5CE] bg-white" aria-hidden="true" />
          <span className="ml-1 text-xs font-extrabold uppercase tracking-wider text-[#252525]">
            Interactive Calculator
          </span>
        </div>

        {(calc.supportsCurrency || calc.supportsPrecision) && (
          <div className="flex flex-wrap items-center gap-2">
            {calc.supportsCurrency && (
              <label className="flex items-center gap-1.5 text-xs font-bold text-[#252525]">
                <span>Currency</span>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="rounded-lg border border-[#EFE5CE] bg-white px-2 py-1 text-xs font-bold text-[#252525]"
                >
                  {Object.values(CURRENCIES).map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </label>
            )}
            {calc.supportsPrecision && (
              <label className="flex items-center gap-1.5 text-xs font-bold text-[#252525]">
                <span>Decimals</span>
                <select
                  value={precision}
                  onChange={(e) => setPrecision(Number(e.target.value))}
                  className="rounded-lg border border-[#EFE5CE] bg-white px-2 py-1 text-xs font-bold text-[#252525]"
                >
                  {[0, 1, 2, 3, 4, 6].map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </label>
            )}
          </div>
        )}
      </div>

      <div className="grid gap-6 p-5 sm:p-6 lg:grid-cols-12">
        {/* Left: Inputs */}
        <div className="space-y-4 lg:col-span-6">
          {calc.presets && calc.presets.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-[11px] font-bold uppercase tracking-wider text-[#777777]">
                Presets:
              </span>
              {calc.presets.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => setValues((prev) => ({ ...prev, ...p.values }))}
                  className="rounded-lg border border-[#EFE5CE] bg-[#FFF9EC] px-2.5 py-1 text-xs font-bold text-[#252525] transition-colors hover:bg-[#FEF3C7]"
                >
                  {p.label}
                </button>
              ))}
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-1">
            {calc.fields.map((field) => {
              const id = `field-${calc.id}-${field.key}`;
              return (
                <div key={field.key}>
                  <label
                    htmlFor={id}
                    className="mb-1.5 block text-sm font-bold text-[#252525]"
                  >
                    {field.label}
                  </label>
                  {field.type === "select" ? (
                    <select
                      id={id}
                      value={values[field.key] ?? ""}
                      onChange={(e) => setField(field.key, e.target.value)}
                      className="retro-input"
                    >
                      {field.options?.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  ) : field.type === "textarea" ? (
                    <textarea
                      id={id}
                      rows={4}
                      value={values[field.key] ?? ""}
                      onChange={(e) => setField(field.key, e.target.value)}
                      placeholder={field.placeholder}
                      className="retro-input font-mono text-sm"
                    />
                  ) : (
                    <input
                      id={id}
                      type={field.type}
                      inputMode={field.type === "number" ? "decimal" : undefined}
                      value={values[field.key] ?? ""}
                      onChange={(e) => setField(field.key, e.target.value)}
                      placeholder={field.placeholder}
                      min={field.min}
                      max={field.max}
                      step={field.step}
                      className="retro-input font-mono"
                    />
                  )}
                  {field.helperText && (
                    <p className="mt-1 text-xs text-[#777777]">{field.helperText}</p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            <button
              type="button"
              onClick={triggerCalculateFeedback}
              disabled={calcState === "calculating"}
              className={`retro-btn px-5 py-2.5 text-sm ${
                calcState === "done"
                  ? "bg-[#252525] text-[#F5B82E]"
                  : "retro-btn-yellow"
              }`}
            >
              {calcState === "calculating" && (
                <span
                  aria-hidden="true"
                  className="animate-progress-sweep absolute inset-y-0 left-0 bg-[#252525]/90"
                />
              )}
              <span className="relative z-10 inline-flex items-center gap-2">
                {calcState === "calculating" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Calculating...
                  </>
                ) : calcState === "done" ? (
                  <>
                    <Check className="h-4 w-4" />
                    Updated!
                  </>
                ) : (
                  <>
                    <Zap className="h-4 w-4" />
                    Calculate
                  </>
                )}
              </span>
            </button>
            <button
              type="button"
              onClick={() => {
                handleReset();
                triggerCalculateFeedback();
              }}
              className="retro-btn retro-btn-white px-4 py-2 text-sm"
            >
              <RotateCcw className="h-4 w-4" />
              Reset
            </button>
            <button
              type="button"
              onClick={handleClear}
              className="retro-btn retro-btn-white px-4 py-2 text-sm"
            >
              <Trash2 className="h-4 w-4" />
              Clear
            </button>
          </div>
        </div>

        {/* Right: Retro LCD Output */}
        <div className="flex flex-col justify-between gap-4 lg:col-span-6">
          <div className="space-y-4">
            <div
              key={pulseKey}
              className={`retro-display p-5 ${pulseKey > 0 ? "animate-result-pulse" : ""}`}
              role="status"
              aria-live="polite"
            >
              <p className="text-xs font-bold uppercase tracking-widest text-[#E5DFCE]">
                {result.error ? "Input Needed" : result.primaryLabel}
              </p>
              {result.error ? (
                <p className="mt-2 text-sm font-semibold text-[#B45309]">
                  {result.error}
                </p>
              ) : (
                <div className="mt-1.5 flex flex-wrap items-baseline gap-2">
                  <span className="break-all text-3xl font-extrabold tracking-tight text-[#F5B82E] sm:text-4xl">
                    {result.primaryValue}
                  </span>
                  {result.primaryUnit && (
                    <span className="text-base font-bold text-[#B45309]">
                      {result.primaryUnit}
                    </span>
                  )}
                </div>
              )}
              {!result.error && result.summary && (
                <p className="mt-3 border-t border-white/15 pt-2.5 font-sans text-xs leading-relaxed text-[#F3ECE0]">
                  {result.summary}
                </p>
              )}
            </div>

            {!result.error && result.secondaryMetrics.length > 0 && (
              <div className="grid grid-cols-2 gap-2.5">
                {result.secondaryMetrics.map((m) => (
                  <div
                    key={m.label}
                    className={`rounded-xl border border-[#EFE5CE] p-3 ${
                      m.highlight ? "bg-[#FEF9E7]" : "bg-[#FFF9EC]"
                    }`}
                  >
                    <p className="text-[11px] font-bold uppercase tracking-wide text-[#666666]">
                      {m.label}
                    </p>
                    <p className="mt-0.5 break-words font-mono text-base font-extrabold text-[#252525]">
                      {m.value}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Breakdown visual bar */}
            {!result.error && result.breakdownBar && totalBar > 0 && (
              <div className="space-y-1.5">
                <div className="flex h-4 w-full overflow-hidden rounded-full border border-[#EFE5CE] bg-white">
                  {result.breakdownBar.map((seg) => {
                    const pct = (Math.max(0, seg.value) / totalBar) * 100;
                    const bg =
                      seg.color === "yellow"
                        ? "bg-[#FEF3C7]"
                        : seg.color === "pink"
                        ? "bg-[#F5B82E]"
                        : "bg-[#252525]";
                    return (
                      <div
                        key={seg.label}
                        style={{ width: `${pct}%` }}
                        className={`${bg} transition-all duration-300`}
                        title={`${seg.label}: ${pct.toFixed(1)}%`}
                      />
                    );
                  })}
                </div>
                <div className="flex flex-wrap gap-3 text-xs font-bold text-[#3A3A3A]">
                  {result.breakdownBar.map((seg) => {
                    const pct = (Math.max(0, seg.value) / totalBar) * 100;
                    const dot =
                      seg.color === "yellow"
                        ? "bg-[#FEF3C7]"
                        : seg.color === "pink"
                        ? "bg-[#F5B82E]"
                        : "bg-[#252525]";
                    return (
                      <span key={seg.label} className="inline-flex items-center gap-1.5">
                        <span className={`h-2.5 w-2.5 rounded-full border border-[#E5D8BA] ${dot}`} />
                        {seg.label}: {pct.toFixed(1)}%
                      </span>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Action buttons */}
          {!result.error && (
            <div className="space-y-3 border-t border-[#EFE5CE] pt-3">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="retro-btn retro-btn-white px-3.5 py-2 text-xs"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-emerald-700" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? "Copied!" : "Copy Result"}
                </button>
                <button
                  type="button"
                  onClick={handleShare}
                  className="retro-btn retro-btn-white px-3.5 py-2 text-xs"
                >
                  <Share2 className="h-3.5 w-3.5" />
                  {shared ? "Link Copied!" : "Share"}
                </button>
                <button
                  type="button"
                  onClick={handleDownload}
                  className="retro-btn retro-btn-white px-3.5 py-2 text-xs"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download TXT
                </button>
              </div>

              {result.steps.length > 0 && (
                <div>
                  <button
                    type="button"
                    onClick={() => setShowSteps((s) => !s)}
                    aria-expanded={showSteps}
                    className="retro-btn retro-btn-pink w-full justify-between px-4 py-2.5 text-sm"
                  >
                    <span>Show Calculation Steps</span>
                    {showSteps ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </button>

                  {showSteps && (
                    <ol className="mt-3 space-y-2 rounded-xl border border-[#EFE5CE] bg-[#FFF9EC] p-4">
                      {result.steps.map((step, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-sm">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-[#E5D8BA] bg-[#FEF3C7] text-xs font-extrabold text-[#252525]">
                            {i + 1}
                          </span>
                          <div className="min-w-0">
                            <p className="font-bold text-[#252525]">{step.title}</p>
                            <p className="break-words font-mono text-xs text-[#3A3A3A]">
                              {step.expression}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
