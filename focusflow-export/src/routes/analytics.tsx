import { createFileRoute } from "@tanstack/react-router";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { AppShell } from "@/components/AppShell";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/analytics")({
  head: () => ({
    meta: [
      { title: "التحليلات والإنجازات — FocusFlow" },
      {
        name: "description",
        content: "تابع ساعات المذاكرة عبر الأشهر واستعرض إنجازاتك وشاراتك المكتسبة.",
      },
      { property: "og:title", content: "التحليلات والإنجازات — FocusFlow" },
      { property: "og:description", content: "تحليلات إنتاجيتك وإنجازاتك عبر الوقت." },
    ],
  }),
  component: AnalyticsPage,
});

const data = [
  { month: "سبتمبر", hours: 22 },
  { month: "أكتوبر", hours: 34 },
  { month: "نوفمبر", hours: 28 },
  { month: "ديسمبر", hours: 41 },
  { month: "يناير", hours: 47 },
  { month: "فبراير", hours: 39 },
];

const achievements = [
  { emoji: "🏃", title: "ماراثون", desc: "أكثر من ٥ ساعات في يوم", unlocked: true },
  { emoji: "🌅", title: "الطائر المبكر", desc: "١٠ جلسات صباحية", unlocked: true },
  { emoji: "🔥", title: "محارب الأسبوع", desc: "٧ أيام مذاكرة متتالية", unlocked: true },
  { emoji: "💯", title: "١٠٠ ساعة", desc: "إجمالي ساعات المذاكرة", unlocked: false },
  { emoji: "🎯", title: "سيد التركيز", desc: "درجة تركيز فوق ٩٠٪", unlocked: true },
  { emoji: "⭐", title: "أسبوع مثالي", desc: "إنجاز كل الأهداف", unlocked: false },
];

function AnalyticsPage() {
  return (
    <AppShell>
      <div className="mx-auto max-w-6xl px-8 py-8">
        <header className="text-end">
          <h1 className="text-3xl font-extrabold text-primary">التحليلات</h1>
          <p className="mt-1 text-sm text-muted-foreground">ساعات المذاكرة والإنجازات</p>
        </header>

        <div className="mt-6 rounded-2xl border border-border bg-card p-6 shadow-sm">
          <h2 className="text-end font-bold">ساعات المذاكرة الشهرية</h2>
          <div className="mt-6 h-72 w-full" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="hoursFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-brand)" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="var(--color-brand)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: "var(--color-muted-foreground)", fontSize: 12 }}
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: "var(--color-muted-foreground)", fontSize: 12 }}
                />
                <Tooltip
                  contentStyle={{
                    background: "var(--color-card)",
                    border: "1px solid var(--color-border)",
                    borderRadius: 12,
                    color: "var(--color-foreground)",
                  }}
                  formatter={(v: number) => [`${v} ساعة`, "المذاكرة"]}
                />
                <Area
                  type="monotone"
                  dataKey="hours"
                  stroke="var(--color-brand)"
                  strokeWidth={3}
                  fill="url(#hoursFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-border bg-card p-6 shadow-sm">
          <h2 className="text-end text-xl font-bold">الإنجازات</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {achievements.map((a) => (
              <div
                key={a.title}
                className={cn(
                  "rounded-xl border p-5 text-center",
                  a.unlocked
                    ? "border-warning bg-warning-soft"
                    : "border-border bg-muted/40 opacity-70",
                )}
              >
                <span className="text-3xl">{a.emoji}</span>
                <p className="mt-3 font-bold">{a.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
