import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Play, Pause, RotateCcw, Settings, Target } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

export const Route = createFileRoute("/focus")({
  head: () => ({
    meta: [
      { title: "وضع التركيز — FocusFlow" },
      {
        name: "description",
        content: "مؤقت بومودورو للتركيز مع فترات راحة قصيرة وطويلة لرفع إنتاجيتك.",
      },
      { property: "og:title", content: "وضع التركيز — FocusFlow" },
      { property: "og:description", content: "مؤقت بومودورو للتركيز وفترات الراحة." },
    ],
  }),
  component: FocusPage,
});

const modes = [
  { key: "focus", label: "تركيز", minutes: 25 },
  { key: "short", label: "راحة قصيرة", minutes: 5 },
  { key: "long", label: "راحة طويلة", minutes: 15 },
] as const;

type ModeKey = (typeof modes)[number]["key"];

function FocusPage() {
  const [mode, setMode] = useState<ModeKey>("focus");
  const [running, setRunning] = useState(false);
  const total = (modes.find((m) => m.key === mode)?.minutes ?? 25) * 60;
  const [left, setLeft] = useState(total);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    setLeft(total);
    setRunning(false);
  }, [total]);

  useEffect(() => {
    if (!running) return;
    intervalRef.current = setInterval(() => {
      setLeft((v) => {
        if (v <= 1) {
          setRunning(false);
          return 0;
        }
        return v - 1;
      });
    }, 1000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [running]);

  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");
  const progress = ((total - left) / total) * 100;

  return (
    <div className="flex min-h-screen items-center justify-center bg-primary px-4 py-10">
      <div className="w-full max-w-2xl">
        <Link
          to="/dashboard"
          className="mb-6 flex items-center justify-end gap-2 text-sm text-primary-foreground/80 transition-colors hover:text-primary-foreground"
        >
          العودة إلى لوحة التحكم
          <ArrowRight className="size-4" />
        </Link>

        <div
          className="rounded-3xl p-8 text-primary-foreground sm:p-10"
          style={{
            backgroundImage:
              "linear-gradient(135deg, var(--color-focus-from), var(--color-focus-to))",
          }}
        >
          <div className="flex items-center justify-between">
            <Settings className="size-6 opacity-90" />
            <span className="flex items-center gap-2 text-xl font-bold">
              وقت التركيز
              <Target className="size-6" />
            </span>
          </div>

          <p className="mt-10 text-center text-8xl font-extrabold tabular-nums" dir="ltr">
            {mm}:{ss}
          </p>

          <div className="mt-6 h-2 w-full overflow-hidden rounded-full bg-primary-foreground/30">
            <div
              className="h-full rounded-full bg-primary-foreground transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>

          <p className="mt-6 text-center text-lg opacity-90">ابقَ مركّزاً وتجنّب المشتتات</p>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              className="flex items-center gap-2 rounded-xl bg-card px-8 py-4 text-lg font-bold text-foreground transition-transform hover:scale-[1.02]"
            >
              {running ? <Pause className="size-5" /> : <Play className="size-5" />}
              {running ? "إيقاف مؤقت" : "ابدأ"}
            </button>
            <button
              type="button"
              onClick={() => {
                setRunning(false);
                setLeft(total);
              }}
              className="flex items-center gap-2 rounded-xl bg-primary-foreground/20 px-8 py-4 text-lg font-bold transition-colors hover:bg-primary-foreground/30"
            >
              <RotateCcw className="size-5" />
              إعادة
            </button>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {modes.map((m) => (
              <button
                key={m.key}
                type="button"
                onClick={() => setMode(m.key)}
                className={cn(
                  "rounded-xl px-4 py-4 font-bold transition-colors",
                  mode === m.key
                    ? "bg-card text-foreground"
                    : "bg-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/30",
                )}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
