import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Circle, Clock, Plus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { AppShell } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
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
import {
  categoryLabels,
  dueLabels,
  priorityLabels,
  useFocusFlow,
  type Category,
  type Due,
  type Priority,
  type Status,
  type Task,
} from "@/lib/store";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "لوحة المهام — FocusFlow" },
      {
        name: "description",
        content: "تابع مهام اليوم والمهام القادمة والمكتملة وأضف مهامًا جديدة بسرعة.",
      },
      { property: "og:title", content: "لوحة المهام — FocusFlow" },
      { property: "og:description", content: "تابع مهامك اليومية والقادمة في مكان واحد." },
    ],
  }),
  component: DashboardPage,
});

const priorityDot: Record<Priority, string> = {
  high: "bg-destructive",
  medium: "bg-warning",
  low: "bg-success",
};

function TaskCard({ task, onToggle }: { task: Task; onToggle: () => void }) {
  const done = task.status === "done";
  return (
    <div
      className={cn(
        "rounded-xl border bg-card p-4 transition-colors",
        done ? "border-success/40 bg-success/5" : "border-border hover:border-ring/40",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <button type="button" onClick={onToggle} aria-label="تبديل حالة المهمة">
          {done ? (
            <CheckCircle2 className="size-5 text-success" />
          ) : (
            <Circle className="size-5 text-muted-foreground" />
          )}
        </button>
        <div className="flex-1 text-end">
          <p className={cn("font-semibold", done && "text-muted-foreground line-through")}>
            {task.title}
          </p>
          <p className="mt-0.5 text-sm text-muted-foreground">{task.project}</p>
        </div>
      </div>
      <div className="mt-3 flex flex-row-reverse items-center justify-between gap-2">
        <span className="rounded-md bg-muted px-2 py-1 text-xs text-muted-foreground">
          {categoryLabels[task.category]}
        </span>
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            {dueLabels[task.due]}
            <Clock className="size-3.5" />
          </span>
          <span className="flex items-center gap-1">
            {priorityLabels[task.priority]}
            <span className={cn("size-2 rounded-full", priorityDot[task.priority])} />
          </span>
        </div>
      </div>
    </div>
  );
}

function Column({
  title,
  count,
  accent,
  tasks,
  onToggle,
}: {
  title: string;
  count: number;
  accent: string;
  tasks: Task[];
  onToggle: (id: string) => void;
}) {
  return (
    <div>
      <div className={cn("flex items-center justify-between border-b-2 pb-3", accent)}>
        <span className="flex size-7 items-center justify-center rounded-full border text-xs font-semibold">
          {count}
        </span>
        <h2 className="font-bold">{title}</h2>
      </div>
      <div className="mt-4 flex max-h-[28rem] flex-col gap-3 overflow-y-auto pe-1">
        {tasks.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted-foreground">لا توجد مهام</p>
        ) : (
          tasks.map((t) => <TaskCard key={t.id} task={t} onToggle={() => onToggle(t.id)} />)
        )}
      </div>
    </div>
  );
}

function DashboardPage() {
  const { tasks, addTask, toggleTask } = useFocusFlow();
  const [title, setTitle] = useState("");
  const [project, setProject] = useState("");
  const [due, setDue] = useState<Due>("today");
  const [category, setCategory] = useState<Category>("study");
  const [priority, setPriority] = useState<Priority>("medium");

  const byStatus = (s: Status) => tasks.filter((t) => t.status === s);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      toast.error("اكتب عنوان المهمة أولاً");
      return;
    }
    addTask({ title: title.trim(), project: project.trim() || "عام", due, category, priority });
    setTitle("");
    setProject("");
    toast.success("تمت إضافة المهمة");
  };

  return (
    <AppShell>
      <div className="mx-auto max-w-6xl px-8 py-8">
        <header className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex flex-wrap items-center gap-5 text-sm">
            <span className="flex items-center gap-2 text-muted-foreground">
              {byStatus("done").length} مكتملة
              <span className="size-2.5 rounded-full bg-success" />
            </span>
            <span className="flex items-center gap-2 text-muted-foreground">
              {byStatus("upcoming").length} قادمة
              <span className="size-2.5 rounded-full bg-muted-foreground" />
            </span>
            <span className="flex items-center gap-2 text-muted-foreground">
              {byStatus("today").length} مهام اليوم
              <span className="size-2.5 rounded-full bg-primary" />
            </span>
          </div>
          <div className="text-end">
            <h1 className="text-3xl font-extrabold text-primary">لوحة المهام</h1>
            <p className="mt-1 text-sm text-muted-foreground">الاثنين، ١٧ أغسطس ٢٠٢٦</p>
          </div>
        </header>

        <form
          onSubmit={submit}
          className="mt-6 rounded-2xl border border-border bg-card p-6 shadow-sm"
        >
          <h2 className="text-end font-bold">إضافة مهمة جديدة</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-[1fr_1fr_10rem]">
            <div className="space-y-2">
              <Label className="block text-end text-sm text-muted-foreground">عنوان المهمة</Label>
              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="ما الذي تريد إنجازه؟"
                className="h-12 rounded-xl text-end"
              />
            </div>
            <div className="space-y-2">
              <Label className="block text-end text-sm text-muted-foreground">
                المادة / المشروع
              </Label>
              <Input
                value={project}
                onChange={(e) => setProject(e.target.value)}
                placeholder="الرياضيات"
                className="h-12 rounded-xl text-end"
              />
            </div>
            <div className="space-y-2">
              <Label className="block text-end text-sm text-muted-foreground">الموعد</Label>
              <Select value={due} onValueChange={(v) => setDue(v as Due)}>
                <SelectTrigger className="h-12! w-full rounded-xl">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(dueLabels).map(([k, v]) => (
                    <SelectItem key={k} value={k}>
                      {v}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-end justify-end gap-4">
            <div className="space-y-2">
              <Label className="block text-end text-sm text-muted-foreground">الفئة</Label>
              <Select value={category} onValueChange={(v) => setCategory(v as Category)}>
                <SelectTrigger className="h-12! w-36 rounded-xl">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(categoryLabels).map(([k, v]) => (
                    <SelectItem key={k} value={k}>
                      {v}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="block text-end text-sm text-muted-foreground">الأولوية</Label>
              <Select value={priority} onValueChange={(v) => setPriority(v as Priority)}>
                <SelectTrigger className="h-12! w-36 rounded-xl">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(priorityLabels).map(([k, v]) => (
                    <SelectItem key={k} value={k}>
                      {v}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Button type="submit" className="h-12 gap-2 rounded-xl px-6 font-bold">
              <Plus className="size-4" />
              إضافة
            </Button>
          </div>
        </form>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <Column
            title="مهام اليوم"
            count={byStatus("today").length}
            accent="border-primary"
            tasks={byStatus("today")}
            onToggle={toggleTask}
          />
          <Column
            title="المهام القادمة"
            count={byStatus("upcoming").length}
            accent="border-border"
            tasks={byStatus("upcoming")}
            onToggle={toggleTask}
          />
          <Column
            title="المهام المكتملة"
            count={byStatus("done").length}
            accent="border-success"
            tasks={byStatus("done")}
            onToggle={toggleTask}
          />
        </div>
      </div>
    </AppShell>
  );
}
