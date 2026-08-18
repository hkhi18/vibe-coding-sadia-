import { createFileRoute } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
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
import { useFocusFlow, type Session } from "@/lib/store";

export const Route = createFileRoute("/schedule")({
  head: () => ({
    meta: [
      { title: "الجدول الزمني — FocusFlow" },
      {
        name: "description",
        content: "خطّط جلسات المذاكرة الأسبوعية ونظّم وقتك ساعة بساعة.",
      },
      { property: "og:title", content: "الجدول الزمني — FocusFlow" },
      { property: "og:description", content: "خطّط جلسات المذاكرة ونظّم أسبوعك." },
    ],
  }),
  component: SchedulePage,
});

const days = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
const dayNums = [8, 9, 10, 11, 12, 13, 14];
const hours = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17];

const sessionColor: Record<Session["color"], string> = {
  teal: "bg-teal text-primary-foreground",
  success: "bg-success text-success-foreground",
  brand: "bg-brand text-brand-foreground",
  violet: "bg-violet text-primary-foreground",
};

function SchedulePage() {
  const { sessions, addSession } = useFocusFlow();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [day, setDay] = useState("0");
  const [hour, setHour] = useState("9");
  const [minutes, setMinutes] = useState("60");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      toast.error("اكتب اسم الجلسة");
      return;
    }
    addSession({
      title: title.trim(),
      day: Number(day),
      hour: Number(hour),
      minutes: Number(minutes),
      color: "brand",
    });
    setTitle("");
    setOpen(false);
    toast.success("تمت إضافة الجلسة إلى الجدول");
  };

  return (
    <AppShell>
      <div className="mx-auto max-w-6xl px-8 py-8">
        <header className="flex flex-wrap items-start justify-between gap-4">
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button className="h-12 gap-2 rounded-xl bg-brand px-5 font-bold text-brand-foreground hover:bg-brand/90">
                <Plus className="size-4" />
                جلسة جديدة
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle className="text-end">جلسة مذاكرة جديدة</DialogTitle>
              </DialogHeader>
              <form onSubmit={submit} className="space-y-4">
                <div className="space-y-2">
                  <Label className="block text-end text-sm text-muted-foreground">
                    اسم الجلسة
                  </Label>
                  <Input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="الرياضيات"
                    className="h-12 rounded-xl text-end"
                  />
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="space-y-2">
                    <Label className="block text-end text-sm text-muted-foreground">اليوم</Label>
                    <Select value={day} onValueChange={setDay}>
                      <SelectTrigger className="h-12! w-full rounded-xl">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {days.map((d, i) => (
                          <SelectItem key={d} value={String(i)}>
                            {d}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="block text-end text-sm text-muted-foreground">الساعة</Label>
                    <Select value={hour} onValueChange={setHour}>
                      <SelectTrigger className="h-12! w-full rounded-xl">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {hours.map((h) => (
                          <SelectItem key={h} value={String(h)}>
                            {String(h).padStart(2, "0")}:00
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="block text-end text-sm text-muted-foreground">دقيقة</Label>
                    <Input
                      type="number"
                      min={15}
                      step={15}
                      value={minutes}
                      onChange={(e) => setMinutes(e.target.value)}
                      className="h-12 rounded-xl text-end"
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button type="submit" className="h-12 w-full rounded-xl font-bold">
                    إضافة الجلسة
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>

          <div className="text-end">
            <h1 className="text-3xl font-extrabold text-primary">الجدول الزمني</h1>
            <p className="mt-1 text-sm text-muted-foreground">خطّط ونظّم جلسات المذاكرة</p>
          </div>
        </header>

        <div className="mt-6 overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          <div className="flex items-center justify-between border-b border-border px-6 py-4">
            <button
              type="button"
              onClick={() => toast("الأسبوع التالي")}
              className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              aria-label="الأسبوع التالي"
            >
              <ChevronLeft className="size-5" />
            </button>
            <p className="text-lg font-bold">فبراير ٢٠٢٦</p>
            <button
              type="button"
              onClick={() => toast("الأسبوع السابق")}
              className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              aria-label="الأسبوع السابق"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>

          <div className="overflow-x-auto">
            <div className="min-w-[52rem]">
              <div className="grid grid-cols-[5rem_repeat(7,1fr)] border-b border-border">
                <div />
                {days.map((d, i) => (
                  <div
                    key={d}
                    className={cn(
                      "border-s border-border px-2 py-4 text-center",
                      i === 5 && "bg-brand/5",
                    )}
                  >
                    <p className="text-sm text-muted-foreground">{d}</p>
                    <p
                      className={cn(
                        "mt-1 text-xl font-bold",
                        i === 5 ? "text-brand" : "text-foreground",
                      )}
                    >
                      {dayNums[i]}
                    </p>
                  </div>
                ))}
              </div>

              {hours.map((h) => (
                <div
                  key={h}
                  className="grid grid-cols-[5rem_repeat(7,1fr)] border-b border-border last:border-b-0"
                >
                  <div className="px-3 py-4 text-center text-sm text-muted-foreground">
                    {String(h).padStart(2, "0")}:00
                  </div>
                  {days.map((_, di) => {
                    const s = sessions.find((x) => x.day === di && x.hour === h);
                    return (
                      <div key={di} className="min-h-[4.5rem] border-s border-border p-1.5">
                        {s && (
                          <div
                            className={cn(
                              "flex h-full flex-col justify-between rounded-lg p-2 text-end",
                              sessionColor[s.color],
                            )}
                          >
                            <span className="text-sm font-bold">{s.title}</span>
                            <span className="text-xs opacity-90">{s.minutes} دقيقة</span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
