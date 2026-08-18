import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, Clock, MoreVertical, Plus, Target, TrendingUp } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { AppShell } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { useFocusFlow, type Project } from "@/lib/store";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "المشاريع والمواد — FocusFlow" },
      {
        name: "description",
        content: "أدر أهدافك الدراسية والعملية والشخصية وتابع نسبة التقدم في كل مشروع.",
      },
      { property: "og:title", content: "المشاريع والمواد — FocusFlow" },
      { property: "og:description", content: "تابع تقدمك في كل مادة ومشروع." },
    ],
  }),
  component: ProjectsPage,
});

const typeLabels: Record<Project["type"], string> = {
  academic: "دراسي",
  work: "عمل",
  daily: "يومي",
};

const colorBar: Record<Project["color"], string> = {
  brand: "bg-brand",
  violet: "bg-violet",
  teal: "bg-teal",
  warning: "bg-warning",
};

const colorDot: Record<Project["color"], string> = {
  brand: "bg-brand",
  violet: "bg-violet",
  teal: "bg-teal",
  warning: "bg-warning",
};

function ProjectsPage() {
  const { projects, addProject } = useFocusFlow();
  const [filter, setFilter] = useState<"all" | Project["type"]>("all");
  const [selected, setSelected] = useState<string | null>(projects[0]?.id ?? null);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [type, setType] = useState<Project["type"]>("academic");
  const [goal, setGoal] = useState("20");

  const visible = projects.filter((p) => filter === "all" || p.type === filter);
  const active = projects.find((p) => p.id === selected) ?? visible[0];

  const counts = {
    all: projects.length,
    academic: projects.filter((p) => p.type === "academic").length,
    work: projects.filter((p) => p.type === "work").length,
    daily: projects.filter((p) => p.type === "daily").length,
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error("اكتب اسم المشروع");
      return;
    }
    addProject({
      name: name.trim(),
      type,
      progress: 0,
      spent: 0,
      goal: Number(goal) || 20,
      dueLabel: "غير محدد",
      color: "brand",
    });
    setName("");
    setOpen(false);
    toast.success("تمت إضافة المشروع");
  };

  const filters: { key: "all" | Project["type"]; label: string; icon: typeof BookOpen }[] = [
    { key: "all", label: "الكل", icon: Target },
    { key: "academic", label: "دراسي", icon: BookOpen },
    { key: "work", label: "عمل", icon: Clock },
    { key: "daily", label: "يومي", icon: TrendingUp },
  ];

  return (
    <AppShell>
      <div className="mx-auto max-w-6xl px-8 py-8">
        <header className="flex flex-wrap items-start justify-between gap-4">
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button className="h-12 gap-2 rounded-xl bg-brand px-5 font-bold text-brand-foreground hover:bg-brand/90">
                <Plus className="size-4" />
                مشروع جديد
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle className="text-end">مشروع جديد</DialogTitle>
              </DialogHeader>
              <form onSubmit={submit} className="space-y-4">
                <div className="space-y-2">
                  <Label className="block text-end text-sm text-muted-foreground">
                    اسم المشروع
                  </Label>
                  <Input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="الأحياء"
                    className="h-12 rounded-xl text-end"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <Label className="block text-end text-sm text-muted-foreground">النوع</Label>
                    <Select value={type} onValueChange={(v) => setType(v as Project["type"])}>
                      <SelectTrigger className="h-12! w-full rounded-xl">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {Object.entries(typeLabels).map(([k, v]) => (
                          <SelectItem key={k} value={k}>
                            {v}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="block text-end text-sm text-muted-foreground">
                      الهدف (ساعة)
                    </Label>
                    <Input
                      type="number"
                      min={1}
                      value={goal}
                      onChange={(e) => setGoal(e.target.value)}
                      className="h-12 rounded-xl text-end"
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button type="submit" className="h-12 w-full rounded-xl font-bold">
                    إضافة المشروع
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>

          <div className="text-end">
            <h1 className="text-3xl font-extrabold text-primary">المشاريع والمواد</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              أدر أهدافك الدراسية والعملية والشخصية
            </p>
          </div>
        </header>

        <div className="mt-6 flex flex-row-reverse flex-wrap justify-start gap-3">
          {filters.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => setFilter(f.key)}
              className={cn(
                "flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors",
                filter === f.key
                  ? "border-brand bg-brand text-brand-foreground"
                  : "border-border bg-card text-foreground hover:bg-accent",
              )}
            >
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-xs",
                  filter === f.key ? "bg-brand-foreground/20" : "bg-muted text-muted-foreground",
                )}
              >
                {counts[f.key]}
              </span>
              {f.label}
              <f.icon className="size-4" />
            </button>
          ))}
        </div>

        {active && (
          <div className="mt-6 rounded-2xl bg-brand p-6 text-brand-foreground">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-4xl font-extrabold">{active.progress}%</p>
                <p className="text-sm opacity-90">مكتمل</p>
              </div>
              <div className="text-end">
                <span className="flex items-center justify-end gap-2 text-sm opacity-90">
                  {typeLabels[active.type]}
                  <BookOpen className="size-4" />
                </span>
                <h2 className="mt-1 text-3xl font-extrabold">{active.name}</h2>
                <p className="mt-1 text-sm opacity-90">متابعة التقدم الحالي</p>
              </div>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {[
                { icon: TrendingUp, value: `${Math.max(active.goal - active.spent, 0)}س`, label: "متبقية" },
                { icon: Target, value: `${active.goal}س`, label: "الهدف" },
                { icon: Clock, value: `${active.spent}س`, label: "مستهلكة" },
              ].map((s) => (
                <div key={s.label} className="rounded-xl bg-brand-foreground/15 p-4">
                  <s.icon className="size-5" />
                  <p className="mt-3 text-end text-2xl font-extrabold">{s.value}</p>
                  <p className="text-end text-sm opacity-90">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-6 space-y-4">
          {visible.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelected(p.id)}
              className={cn(
                "w-full rounded-2xl border bg-card p-6 text-start transition-colors",
                p.id === active?.id ? "border-brand" : "border-border hover:border-ring/40",
              )}
            >
              <div className="flex items-start justify-between">
                <MoreVertical className="size-5 text-muted-foreground" />
                <div className="text-end">
                  <div className="flex items-center justify-end gap-2">
                    <h3 className="text-lg font-bold">{p.name}</h3>
                    <span className={cn("size-3 rounded-full", colorDot[p.color])} />
                  </div>
                  <span className="mt-1 flex items-center justify-end gap-2 text-sm text-muted-foreground">
                    {typeLabels[p.type]}
                    <BookOpen className="size-4" />
                  </span>
                </div>
              </div>
              <div className="mt-5 flex items-center justify-between text-sm">
                <span className="font-semibold">{p.progress}%</span>
                <span className="text-muted-foreground">التقدم</span>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className={cn("h-full rounded-full", colorBar[p.color])}
                  style={{ width: `${p.progress}%` }}
                />
              </div>
              <div className="mt-4 flex items-center justify-between text-sm text-muted-foreground">
                <span className="rounded-md bg-muted px-2 py-1">الموعد: {p.dueLabel}</span>
                <span>{p.spent} ساعة مستهلكة</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
