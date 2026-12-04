"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { auth } from "@/lib/api/services";
import { ApiError } from "@/lib/api/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useI18n } from "@/components/locale-provider";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const { t: d } = useI18n();
  const t = d.auth;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setLoading(true);
    try {
      const res = await auth.register({
        username: String(form.get("username")),
        email: String(form.get("email")),
        password: String(form.get("password")),
      });
      if (res.autoLogin) {
        toast.success(t.welcome);
        router.replace("/dashboard");
        router.refresh();
      } else {
        toast.success(t.createdLogin);
        router.replace("/login");
      }
    } catch (err) {
      const msg = err instanceof ApiError ? err.message : t.registerError;
      toast.error(msg);
      setLoading(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t.registerTitle}</CardTitle>
        <CardDescription>{t.registerDescription}</CardDescription>
      </CardHeader>
      <form onSubmit={onSubmit} aria-busy={loading} aria-label={t.registerTitle}>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="username">{t.name}</Label>
            <Input id="username" name="username" required autoComplete="username" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">{t.email}</Label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="tu@upc.edu.pe"
              required
              autoComplete="email"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">{t.password}</Label>
            <Input
              id="password"
              name="password"
              type="password"
              required
              minLength={8}
              aria-describedby="password-hint"
              autoComplete="new-password"
            />
            <p id="password-hint" className="text-xs text-muted-foreground">{t.passwordHint}</p>
          </div>
        </CardContent>
        <CardFooter className="mt-6 flex-col gap-3">
          <Button type="submit" className="w-full" disabled={loading}>
            {loading && <Loader2 className="size-4 animate-spin" aria-hidden />}
            {t.create}
          </Button>
          <p className="text-center text-sm text-muted-foreground">
            {t.acceptTerms}{" "}
            <Link href="/terms" className="font-medium text-foreground underline-offset-4 hover:underline">
              {d.common.terms.toLowerCase()}
            </Link>
            .
          </p>
          <p className="text-center text-sm text-muted-foreground">
            {t.haveAccount}{" "}
            <Link href="/login" className="font-medium text-foreground underline-offset-4 hover:underline">
              {t.signIn}
            </Link>
          </p>
        </CardFooter>
      </form>
    </Card>
  );
}
