import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

export type Priority = "high" | "medium" | "low";
export type Category = "study" | "work" | "personal";
export type Due = "today" | "tomorrow" | "week";
export type Status = "today" | "upcoming" | "done";

export type Task = {
  id: string;
  title: string;
  project: string;
  due: Due;
  category: Category;
  priority: Priority;
  status: Status;
};

export type Project = {
  id: string;
  name: string;
  type: "academic" | "work" | "daily";
  progress: number;
  spent: number;
  goal: number;
  dueLabel: string;
  color: "brand" | "violet" | "teal" | "warning";
};

export type Session = {
  id: string;
  day: number; // 0=Sun .. 6=Sat
  hour: number; // 8..17
  title: string;
  minutes: number;
  color: "teal" | "success" | "brand" | "violet";
};

export const priorityLabels: Record<Priority, string> = {
  high: "عالية",
  medium: "متوسطة",
  low: "منخفضة",
};

export const categoryLabels: Record<Category, string> = {
  study: "دراسي",
  work: "عمل",
  personal: "شخصي",
};

export const dueLabels: Record<Due, string> = {
  today: "اليوم",
  tomorrow: "غداً",
  week: "الأسبوع القادم",
};

const initialTasks: Task[] = [
  {
    id: "t1",
    title: "إكمال مجموعة المسائل 5",
    project: "الرياضيات",
    due: "today",
    category: "study",
    priority: "high",
    status: "today",
  },
  {
    id: "t2",
    title: "مراجعة ملخص الفيزياء",
    project: "الفيزياء",
    due: "today",
    category: "study",
    priority: "medium",
    status: "today",
  },
  {
    id: "t3",
    title: "project AI",
    project: "AI",
    due: "week",
    category: "study",
    priority: "high",
    status: "upcoming",
  },
  {
    id: "t4",
    title: "تحضير عرض الكيمياء",
    project: "الكيمياء",
    due: "tomorrow",
    category: "study",
    priority: "medium",
    status: "upcoming",
  },
  {
    id: "t5",
    title: "قراءة الفصل الثالث",
    project: "الأحياء",
    due: "week",
    category: "study",
    priority: "low",
    status: "upcoming",
  },
  {
    id: "t6",
    title: "تحديث خطة الأسبوع",
    project: "شخصي",
    due: "week",
    category: "personal",
    priority: "low",
    status: "upcoming",
  },
  {
    id: "t7",
    title: "إرسال التحديثات للعميل عبر البريد",
    project: "العمل",
    due: "today",
    category: "work",
    priority: "medium",
    status: "done",
  },
  {
    id: "t8",
    title: "ترتيب ملاحظات المحاضرة",
    project: "الرياضيات",
    due: "today",
    category: "study",
    priority: "low",
    status: "done",
  },
];

const initialProjects: Project[] = [
  {
    id: "p1",
    name: "الرياضيات",
    type: "academic",
    progress: 75,
    spent: 24,
    goal: 40,
    dueLabel: "١٥ فبراير",
    color: "brand",
  },
  {
    id: "p2",
    name: "الفيزياء",
    type: "academic",
    progress: 60,
    spent: 18,
    goal: 30,
    dueLabel: "٢٠ فبراير",
    color: "violet",
  },
  {
    id: "p3",
    name: "الكيمياء",
    type: "academic",
    progress: 45,
    spent: 12,
    goal: 28,
    dueLabel: "٢٨ فبراير",
    color: "teal",
  },
  {
    id: "p4",
    name: "تقرير العميل",
    type: "work",
    progress: 80,
    spent: 16,
    goal: 20,
    dueLabel: "١٠ فبراير",
    color: "warning",
  },
  {
    id: "p5",
    name: "لوحة التحليلات",
    type: "work",
    progress: 35,
    spent: 9,
    goal: 26,
    dueLabel: "٥ مارس",
    color: "brand",
  },
  {
    id: "p6",
    name: "الرياضة اليومية",
    type: "daily",
    progress: 90,
    spent: 30,
    goal: 33,
    dueLabel: "مستمر",
    color: "teal",
  },
];

const initialSessions: Session[] = [
  { id: "s1", day: 0, hour: 9, title: "الأحياء", minutes: 90, color: "teal" },
  { id: "s2", day: 6, hour: 10, title: "الكيمياء", minutes: 60, color: "success" },
  { id: "s3", day: 1, hour: 13, title: "الرياضيات", minutes: 120, color: "brand" },
  { id: "s4", day: 3, hour: 11, title: "الفيزياء", minutes: 75, color: "violet" },
  { id: "s5", day: 4, hour: 15, title: "مراجعة عامة", minutes: 45, color: "brand" },
];

type Ctx = {
  user: string | null;
  signIn: (email: string) => void;
  signOut: () => void;
  tasks: Task[];
  addTask: (t: Omit<Task, "id" | "status">) => void;
  toggleTask: (id: string) => void;
  projects: Project[];
  addProject: (p: Omit<Project, "id">) => void;
  sessions: Session[];
  addSession: (s: Omit<Session, "id">) => void;
  streak: number;
};

const FocusFlowContext = createContext<Ctx | null>(null);

export function FocusFlowProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<string | null>(null);
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [sessions, setSessions] = useState<Session[]>(initialSessions);

  const addTask = useCallback((t: Omit<Task, "id" | "status">) => {
    setTasks((prev) => [
      {
        ...t,
        id: `t${Date.now()}`,
        status: t.due === "today" ? "today" : "upcoming",
      },
      ...prev,
    ]);
  }, []);

  const toggleTask = useCallback((id: string) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, status: t.status === "done" ? (t.due === "today" ? "today" : "upcoming") : "done" }
          : t,
      ),
    );
  }, []);

  const addProject = useCallback((p: Omit<Project, "id">) => {
    setProjects((prev) => [{ ...p, id: `p${Date.now()}` }, ...prev]);
  }, []);

  const addSession = useCallback((s: Omit<Session, "id">) => {
    setSessions((prev) => [...prev, { ...s, id: `s${Date.now()}` }]);
  }, []);

  const value = useMemo<Ctx>(
    () => ({
      user,
      signIn: (email: string) => setUser(email),
      signOut: () => setUser(null),
      tasks,
      addTask,
      toggleTask,
      projects,
      addProject,
      sessions,
      addSession,
      streak: 7,
    }),
    [user, tasks, addTask, toggleTask, projects, addProject, sessions, addSession],
  );

  return <FocusFlowContext.Provider value={value}>{children}</FocusFlowContext.Provider>;
}

export function useFocusFlow() {
  const ctx = useContext(FocusFlowContext);
  if (!ctx) throw new Error("useFocusFlow must be used inside FocusFlowProvider");
  return ctx;
}
