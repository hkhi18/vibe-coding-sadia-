import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import {
  BarChart3,
  BookOpen,
  CalendarDays,
  Diamond,
  LayoutGrid,
  LogOut,
  Timer,
} from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { useFocusFlow } from "@/lib/store";

const navItems = [
  { to: "/dashboard", label: "لوحة التحكم", icon: LayoutGrid },
  { to: "/schedule", label: "الجدول الزمني", icon: CalendarDays },
  { to: "/projects", label: "المشاريع", icon: BookOpen },
  { to: "/analytics", label: "التحليلات", icon: BarChart3 },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  const { streak, signOut } = useFocusFlow();
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <div className="flex min-h-screen bg-background">
      <aside className="sticky top-0 flex h-screen w-64 shrink-0 flex-col border-s border-border bg-sidebar">
        <div className="flex items-center justify-end gap-3 px-5 py-5">
          <div className="text-end">
            <p className="text-xl font-extrabold tracking-tight text-primary">FocusFlow</p>
            <p className="text-xs text-muted-foreground">مساعد الإنتاجية</p>
          </div>
          <span className="flex size-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Diamond className="size-5" />
          </span>
        </div>

        <nav className="flex flex-col gap-1 border-t border-border px-3 py-4">
          {navItems.map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "flex items-center justify-end gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors",
                  active
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "text-muted-foreground hover:bg-sidebar-accent/60 hover:text-foreground",
                )}
              >
                <span>{item.label}</span>
                <item.icon className="size-5" />
              </Link>
            );
          })}
        </nav>

        <div className="px-3">
          <Link
            to="/focus"
            className="flex w-full items-center justify-center gap-3 rounded-xl bg-primary px-4 py-4 text-sm font-bold text-primary-foreground transition-opacity hover:opacity-90"
          >
            <span>وضع التركيز</span>
            <Timer className="size-5" />
          </Link>
        </div>

        <div className="mt-6 px-3">
          <div className="rounded-xl bg-accent p-4 text-end">
            <p className="text-xs text-muted-foreground">سلسلة الإنتاجية</p>
            <p className="mt-1 text-3xl font-extrabold text-primary">
              {streak} <span className="text-2xl">أيام</span>
            </p>
            <div className="mt-3 flex flex-row-reverse gap-1.5">
              {Array.from({ length: 7 }).map((_, i) => (
                <span
                  key={i}
                  className="h-1.5 flex-1 rounded-full bg-primary"
                  style={{ opacity: 1 - i * 0.11 }}
                />
              ))}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            signOut();
            navigate({ to: "/" });
          }}
          className="mt-auto flex items-center justify-center gap-2 px-5 py-6 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <span>تسجيل الخروج</span>
          <LogOut className="size-4" />
        </button>
      </aside>

      <main className="flex-1 overflow-x-hidden">{children}</main>
    </div>
  );
}
