"use client";

import Link from "next/link";
import { useI18n } from "@/components/locale-provider";
import { LanguageSwitcher } from "@/components/language-switcher";
import { cn } from "@/lib/utils";

/** SB2-01-B: enlace visible a los términos en el footer de la landing y de la app. */
export function SiteFooter({ className }: { className?: string }) {
  const { t } = useI18n();
  return (
    <footer className={cn("flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground", className)}>
      <span>{t.common.footer}</span>
      <Link href="/terms" className="underline-offset-4 hover:text-foreground hover:underline">
        {t.common.terms}
      </Link>
      <LanguageSwitcher />
    </footer>
  );
}
