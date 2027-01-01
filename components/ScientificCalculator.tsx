"use client";

import { useCallback, useEffect, useState } from "react";
import { Delete } from "lucide-react";

function factorial(n: number): number {
  if (!Number.isFinite(n) || n < 0 || !Number.isInteger(n)) return NaN;
  if (n > 170) return Infinity;
  let res = 1;
  for (let i = 2; i <= n; i++) res *= i;
  return res;
}

function safeEvaluate(raw: string, degMode: boolean): string {
  if (!raw.trim()) return "0";
  const toRad = (x: number) => (degMode ? (x * Math.PI) / 180 : x);

  let expr = raw
    .replace(/×/g, "*")
    .replace(/÷/g, "/")
    .replace(/−/g, "-")
    .replace(/π/g, `(${Math.PI})`)
    .replace(/\be\b/g, `(${Math.E})`)
    .replace(/\^/g, "**");

  // Basic whitelist check before Function evaluation
  const sanitized = expr
    .replace(/sin|cos|tan|log|ln|sqrt|abs|fact/g, "")
    .replace(/[0-9+\-*/().,\s]/g, "");
  if (sanitized.length > 0) return "Error";

  expr = expr
    .replace(/\bsin\(/g, "__sin(")
    .replace(/\bcos\(/g, "__cos(")
    .replace(/\btan\(/g, "__tan(")
    .replace(/\blog\(/g, "__log(")
    .replace(/\bln\(/g, "__ln(")
    .replace(/\bsqrt\(/g, "Math.sqrt(")
    .replace(/\babs\(/g, "Math.abs(")
    .replace(/\bfact\(/g, "__fact(");

  try {
    // eslint-disable-next-line no-new-func
    const fn = new Function(
      "__sin",
      "__cos",
      "__tan",
      "__log",
      "__ln",
      "__fact",
      `"use strict"; return (${expr});`
    );
    const val = fn(
      (x: number) => Math.sin(toRad(x)),
      (x: number) => Math.cos(toRad(x)),
      (x: number) => Math.tan(toRad(x)),
      (x: number) => Math.log10(x),
      (x: number) => Math.log(x),
      (x: number) => factorial(x)
    );
    if (typeof val !== "number" || !Number.isFinite(val)) return "Error";
    return String(Number(val.toPrecision(12)));
  } catch {
    return "Error";
  }
}

export function ScientificCalculator() {
  const [expression, setExpression] = useState("");
  const [display, setDisplay] = useState("0");
  const [degMode, setDegMode] = useState(true);
  const [history, setHistory] = useState<{ expr: string; res: string }[]>([]);

  const append = useCallback((token: string) => {
    setExpression((prev) => prev + token);
  }, []);

  const clearAll = useCallback(() => {
    setExpression("");
    setDisplay("0");
  }, []);

  const backspace = useCallback(() => {
    setExpression((prev) => prev.slice(0, -1));
  }, []);

  const evaluate = useCallback(() => {
    if (!expression.trim()) return;
    const res = safeEvaluate(expression, degMode);
    setDisplay(res);
    if (res !== "Error") {
      setHistory((prev) => [{ expr: expression, res }, ...prev.slice(0, 7)]);
    }
  }, [expression, degMode]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (/^[0-9+\-*/().^]$/.test(e.key)) {
        e.preventDefault();
        append(e.key);
      } else if (e.key === "Enter" || e.key === "=") {
        e.preventDefault();
        evaluate();
      } else if (e.key === "Backspace") {
        backspace();
      } else if (e.key === "Escape") {
        clearAll();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [append, backspace, clearAll, evaluate]);

  const sciButtons = [
    { label: "sin", val: "sin(" },
    { label: "cos", val: "cos(" },
    { label: "tan", val: "tan(" },
    { label: "log", val: "log(" },
    { label: "ln", val: "ln(" },
    { label: "√", val: "sqrt(" },
    { label: "xʸ", val: "^" },
    { label: "n!", val: "fact(" },
    { label: "π", val: "π" },
    { label: "e", val: "e" },
  ];

  const mainButtons = [
    { label: "(", kind: "fn", onClick: () => append("(") },
    { label: ")", kind: "fn", onClick: () => append(")") },
    { label: "AC", kind: "pink", onClick: clearAll },
    { label: "÷", kind: "op", onClick: () => append("÷") },
    { label: "7", kind: "num", onClick: () => append("7") },
    { label: "8", kind: "num", onClick: () => append("8") },
    { label: "9", kind: "num", onClick: () => append("9") },
    { label: "×", kind: "op", onClick: () => append("×") },
    { label: "4", kind: "num", onClick: () => append("4") },
    { label: "5", kind: "num", onClick: () => append("5") },
    { label: "6", kind: "num", onClick: () => append("6") },
    { label: "−", kind: "op", onClick: () => append("−") },
    { label: "1", kind: "num", onClick: () => append("1") },
    { label: "2", kind: "num", onClick: () => append("2") },
    { label: "3", kind: "num", onClick: () => append("3") },
    { label: "+", kind: "op", onClick: () => append("+") },
    { label: "0", kind: "num", onClick: () => append("0") },
    { label: ".", kind: "num", onClick: () => append(".") },
    { label: "DEL", kind: "fn", onClick: backspace },
    { label: "=", kind: "eq", onClick: evaluate },
  ];

  return (
    <section
      aria-label="Interactive scientific calculator"
      className="retro-card overflow-hidden"
    >
      <div className="flex items-center justify-between border-b border-[#E5D8BA] bg-[#FEF3C7] px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full border border-[#EFE5CE] bg-[#F5B82E]" />
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#252525]">
            Scientific Keypad
          </span>
        </div>
        <div className="flex overflow-hidden rounded-lg border border-[#EFE5CE] bg-white">
          <button
            type="button"
            onClick={() => setDegMode(true)}
            className={`px-3 py-1 text-xs font-extrabold ${
              degMode ? "bg-[#252525] text-[#F5B82E]" : "text-[#252525]"
            }`}
          >
            DEG
          </button>
          <button
            type="button"
            onClick={() => setDegMode(false)}
            className={`px-3 py-1 text-xs font-extrabold ${
              !degMode ? "bg-[#252525] text-[#F5B82E]" : "text-[#252525]"
            }`}
          >
            RAD
          </button>
        </div>
      </div>

      <div className="grid gap-6 p-5 sm:p-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-8">
          {/* LCD Display */}
          <div className="retro-display p-5 text-right" role="status" aria-live="polite">
            <div className="min-h-[1.5rem] break-all text-sm text-[#E5DFCE]">
              {expression || " "}
            </div>
            <div className="mt-1 break-all text-4xl font-extrabold tracking-tight text-[#F5B82E]">
              {display}
            </div>
          </div>

          {/* Scientific function row */}
          <div className="grid grid-cols-5 gap-2">
            {sciButtons.map((b) => (
              <button
                key={b.label}
                type="button"
                onClick={() => append(b.val)}
                className="retro-btn retro-btn-yellow py-2.5 text-sm font-extrabold"
              >
                {b.label}
              </button>
            ))}
          </div>

          {/* Main keypad */}
          <div className="grid grid-cols-4 gap-2.5">
            {mainButtons.map((b) => {
              const style =
                b.kind === "op" || b.kind === "pink"
                  ? "retro-btn-pink"
                  : b.kind === "eq"
                  ? "retro-btn-dark text-[#F5B82E]"
                  : b.kind === "fn"
                  ? "bg-[#FBF1DA] text-[#252525] hover:bg-[#E2E8F0]"
                  : "retro-btn-white";
              return (
                <button
                  key={b.label}
                  type="button"
                  onClick={b.onClick}
                  className={`retro-btn py-3.5 text-lg font-extrabold ${style}`}
                >
                  {b.label === "DEL" ? <Delete className="h-5 w-5" /> : b.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* History panel */}
        <div className="rounded-xl border border-[#EFE5CE] bg-[#FFF9EC] p-4 lg:col-span-4">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#252525]">
              Session History
            </h3>
            {history.length > 0 && (
              <button
                type="button"
                onClick={() => setHistory([])}
                className="text-xs font-bold text-[#B45309] hover:underline"
              >
                Clear
              </button>
            )}
          </div>
          {history.length === 0 ? (
            <p className="text-xs text-[#777777]">
              Press <span className="font-bold">=</span> or <span className="font-bold">Enter</span> to save calculations here.
            </p>
          ) : (
            <ul className="space-y-2">
              {history.map((item, idx) => (
                <li key={idx}>
                  <button
                    type="button"
                    onClick={() => {
                      setExpression(item.expr);
                      setDisplay(item.res);
                    }}
                    className="w-full rounded-lg border border-[#EFE5CE] bg-white px-3 py-2 text-right transition-colors hover:border-[#E5D8BA] hover:bg-[#FEF9E7]"
                  >
                    <div className="truncate font-mono text-xs text-[#666666]">
                      {item.expr}
                    </div>
                    <div className="font-mono text-sm font-extrabold text-[#252525]">
                      = {item.res}
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
