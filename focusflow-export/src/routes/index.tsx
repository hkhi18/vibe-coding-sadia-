import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Diamond, Eye, EyeOff, Lock, Mail } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useFocusFlow } from "@/lib/store";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "تسجيل الدخول — FocusFlow" },
      {
        name: "description",
        content: "سجّل دخولك إلى FocusFlow لمتابعة مهامك وجدولك الدراسي وإنتاجيتك اليومية.",
      },
      { property: "og:title", content: "تسجيل الدخول — FocusFlow" },
      { property: "og:description", content: "سجّل دخولك لمتابعة إنتاجيتك مع FocusFlow." },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const { signIn } = useFocusFlow();
  const navigate = useNavigate();
  const [email, setEmail] = useState("Sara@gmail.com");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      toast.error("يرجى إدخال البريد الإلكتروني وكلمة المرور");
      return;
    }
    signIn(email.trim());
    toast.success("مرحباً بعودتك!");
    navigate({ to: "/dashboard" });
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 py-10">
      <div className="mb-8 flex items-center gap-3">
        <p className="text-4xl font-extrabold tracking-tight text-primary">FocusFlow</p>
        <span className="flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
          <Diamond className="size-6" />
        </span>
      </div>

      <div className="w-full max-w-xl rounded-2xl border border-border bg-card p-8 shadow-sm sm:p-10">
        <h1 className="text-end text-3xl font-extrabold text-primary">مرحباً بعودتك</h1>
        <p className="mt-2 text-end text-sm text-muted-foreground">
          سجّل دخولك لمتابعة إنتاجيتك
        </p>

        <form onSubmit={submit} className="mt-8 space-y-5">
          <div className="space-y-2">
            <Label htmlFor="email" className="block text-end text-sm text-muted-foreground">
              البريد الإلكتروني
            </Label>
            <div className="relative">
              <Mail className="pointer-events-none absolute start-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                dir="ltr"
                className="h-14 rounded-xl bg-muted/60 pe-4 ps-12 text-end text-base"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="block text-end text-sm text-muted-foreground">
              كلمة المرور
            </Label>
            <div className="relative">
              <Lock className="pointer-events-none absolute end-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
              <button
                type="button"
                onClick={() => setShow((s) => !s)}
                aria-label={show ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
                className="absolute start-4 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
              >
                {show ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
              </button>
              <Input
                id="password"
                type={show ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                dir="ltr"
                className="h-14 rounded-xl bg-muted/60 pe-12 ps-12 text-end text-base"
              />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => toast("سنرسل رابط إعادة التعيين إلى بريدك الإلكتروني")}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              نسيت كلمة المرور؟
            </button>
            <label className="flex cursor-pointer items-center gap-2 text-sm text-muted-foreground">
              تذكرني
              <Checkbox
                checked={remember}
                onCheckedChange={(v) => setRemember(v === true)}
                aria-label="تذكرني"
              />
            </label>
          </div>

          <Button type="submit" className="h-14 w-full rounded-xl text-base font-bold">
            تسجيل الدخول
          </Button>
        </form>
      </div>
    </div>
  );
}
