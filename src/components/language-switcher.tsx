"use client";

import { useRouter } from "next/navigation";
import { Languages } from "lucide-react";
import { LOCALE_COOKIE, type Locale } from "@/lib/i18n";
import { useI18n } from "@/components/locale-provider";
import { cn } from "@/lib/utils";

const OPTIONS: { value: Locale; label: string }[] = [
  { value: "en", label: "English" },
  { value: "es-419", label: "Español (Latinoamérica)" },
];

export function LanguageSwitcher({ className }: { className?: string }) {
  const { locale, t } = useI18n();
  const router = useRouter();

  function change(next: Locale) {
    document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
    router.refresh();
  }

  return (
    <label className={cn("inline-flex items-center gap-1.5 text-sm", className)}>
      <Languages className="size-4" aria-hidden />
      <span className="sr-only">{t.common.language}</span>
      <select
        value={locale}
        onChange={(e) => change(e.target.value as Locale)}
        aria-label={t.common.language}
        className="rounded-md border border-input bg-transparent px-2 py-1 text-sm"
      >
        {OPTIONS.map((o) => (
          <option key={o.value} value={o.value} lang={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}
