import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import {
  ArrowRight,
  Briefcase,
  ChartLine,
  Flame,
  GraduationCap,
  Mic,
  Presentation,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import { TalkiLogo } from "@/components/landing/talki-logo";
import { ProductVideo } from "@/components/landing/product-video";
import { LanguageSwitcher } from "@/components/language-switcher";
import { getDictionary } from "@/lib/i18n";
import { getLocale } from "@/lib/i18n-server";

export async function generateMetadata(): Promise<Metadata> {
  const t = getDictionary(await getLocale()).landing;
  return { title: t.metaTitle, description: t.metaDescription };
}

const STEP_ICONS = [Mic, Sparkles, ChartLine];

const MODE_ICONS = [Zap, Briefcase, GraduationCap, Presentation];
const FEATURE_ICONS = [Flame, ChartLine, ShieldCheck];

const WAVE = [38, 70, 52, 64, 46, 80, 58, 34, 72, 50, 66, 40, 84, 56, 44, 76, 60, 36, 68, 48, 74, 54, 42, 78, 62, 30, 70, 50];

export default async function Home() {
  const user = await getCurrentUser();
  if (user) redirect("/dashboard");
  const dict = getDictionary(await getLocale());
  const t = dict.landing;
  const c = dict.common;

  return (
    <div className="min-h-screen bg-[#F7F8FC] text-slate-900">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-3 focus:py-2">
        {c.skip}
      </a>
      {/* Navegación */}
      <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-[#F7F8FC]/80 backdrop-blur-xl">
        <nav aria-label={t.navHow} className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5" aria-label="Talki">
            <TalkiLogo size={34} />
            <span className="hidden text-xl font-bold tracking-tight min-[400px]:inline">Talki</span>
          </Link>
          <div className="ml-auto hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
            <a href="#video" className="hover:text-slate-900">{t.navVideo}</a>
            <a href="#como-funciona" className="hover:text-slate-900">{t.navHow}</a>
            <a href="#modos" className="hover:text-slate-900">{t.navModes}</a>
          </div>
          <div className="ml-auto flex items-center gap-2 md:ml-0">
            <LanguageSwitcher className="hidden sm:inline-flex" />
            <Link href="/login" className="whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-200/60 sm:px-3">
              {c.login}
            </Link>
            <Link href="/register" className="whitespace-nowrap rounded-lg bg-orange-500 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-orange-600 sm:px-4">
              {c.register}
            </Link>
          </div>
        </nav>
      </header>

      <main id="main">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute -top-40 right-[-10%] size-[560px] rounded-full bg-orange-300/30 blur-[120px]" />
          <div className="pointer-events-none absolute -left-40 top-40 size-[480px] rounded-full bg-violet-300/30 blur-[120px]" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-4 py-20 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:py-28">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-orange-600">
                <Sparkles className="size-3.5" aria-hidden /> {t.badge}
              </p>
              <h1 className="mt-6 text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
                {t.heroA}
                <br />
                <span className="bg-gradient-to-r from-violet-600 via-pink-500 to-orange-500 bg-clip-text text-transparent">
                  {t.heroB}
                </span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
                {t.heroText}
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Link
                  href="/register"
                  className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-orange-500/25 transition hover:-translate-y-0.5 hover:bg-orange-600"
                >
                  {t.start} <ArrowRight className="size-4" aria-hidden />
                </Link>
                <a
                  href="#video"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-base font-semibold text-slate-800 transition hover:border-slate-300"
                >
                  {t.watch}
                </a>
              </div>
              <p className="mt-6 text-sm text-slate-500">{t.tagline}</p>
            </div>

            {/* Tarjeta de reporte */}
            <div className="relative">
              <div className="absolute -inset-4 rounded-[32px] bg-gradient-to-br from-violet-500/20 via-pink-500/20 to-orange-500/20 blur-2xl" />
              <div className="relative rounded-3xl border border-slate-200 bg-white p-7 shadow-2xl shadow-slate-900/10">
                <div className="flex items-center justify-between">
                  <p className="font-semibold">{t.sampleMode}</p>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-500">{t.sampleBadge}</span>
                </div>
                <div className="mt-5 flex items-end gap-2">
                  <span className="bg-gradient-to-br from-violet-600 via-pink-500 to-orange-500 bg-clip-text text-7xl font-extrabold tracking-tight text-transparent">
                    86
                  </span>
                  <span className="mb-3 text-lg font-semibold text-slate-400">/100</span>
                  <span className="mb-3 ml-auto rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-600">{t.vsAverage}</span>
                </div>
                <div className="mt-6 flex h-20 items-center gap-[5px]" role="img" aria-label={t.waveLabel}>
                  {WAVE.map((h, i) => (
                    <span
                      key={i}
                      className="w-full rounded-full bg-gradient-to-t from-pink-500 to-orange-400"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
                <dl className="mt-6 grid grid-cols-3 gap-3 text-center">
                  {[
                    [t.pace, "142", t.paceUnit],
                    [t.fillers, "3", t.fillersUnit],
                    [t.fluency, "88", "%"],
                  ].map(([k, v, u]) => (
                    <div key={k} className="rounded-2xl bg-slate-50 px-2 py-3">
                      <dt className="text-xs text-slate-500">{k}</dt>
                      <dd className="mt-1 text-2xl font-bold tracking-tight">
                        {v} <span className="text-xs font-medium text-slate-400">{u}</span>
                      </dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-5 rounded-2xl bg-gradient-to-r from-violet-500 via-pink-500 to-orange-500 p-px">
                  <div className="rounded-[15px] bg-white px-4 py-3">
                    <p className="flex items-center gap-1.5 text-sm font-semibold text-pink-600">
                      <Sparkles className="size-4" aria-hidden /> {t.coach}
                    </p>
                    <p className="mt-1 text-sm text-slate-700">{t.coachTip}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Video */}
        <section id="video" className="scroll-mt-16 bg-[#07070B] py-24 text-white">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-pink-400">{t.videoKicker}</p>
              <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">{t.videoTitle}</h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-400">
                {t.videoText}
              </p>
            </div>
            <div className="mt-12">
              <ProductVideo />
            </div>
            <div className="mt-16 text-center">
              <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">About the Team</h3>
              <p className="mx-auto mt-3 max-w-2xl text-slate-400">Thropic · Ingeniería de Software, UPC</p>
            </div>
            <div className="mt-8">
              <ProductVideo
                videoId="K6RUwmhUR2Y"
                title="Thropic · About the Team"
                poster="https://i.ytimg.com/vi/K6RUwmhUR2Y/hqdefault.jpg"
                posterAlt="Integrantes de Thropic presentándose a cámara"
                label="About the Team"
                playLabel="Play the About the Team video"
              />
            </div>
          </div>
        </section>

        {/* Cómo funciona */}
        <section id="como-funciona" className="scroll-mt-16 py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="max-w-2xl text-4xl font-bold tracking-tight">{t.howTitle}</h2>
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {t.steps.map((s, i) => {
                const Icon = STEP_ICONS[i];
                return (
                <div key={s.title} className="rounded-3xl border border-slate-200 bg-white p-7">
                  <div className="flex items-center justify-between">
                    <span className="flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 via-pink-500 to-orange-500 text-white">
                      <Icon className="size-6" aria-hidden />
                    </span>
                    <span className="text-sm font-semibold text-slate-300">0{i + 1}</span>
                  </div>
                  <h3 className="mt-6 text-xl font-semibold">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-slate-600">{s.text}</p>
                </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Modos */}
        <section id="modos" className="scroll-mt-16 pb-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="text-4xl font-bold tracking-tight">{t.modesTitle}</h2>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {t.modes.map((m, i) => {
                const Icon = MODE_ICONS[i];
                return (
                <div key={m.title} className="group rounded-3xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/5">
                  <Icon className="size-7 text-orange-500" aria-hidden />
                  <h3 className="mt-10 text-xl font-semibold">{m.title}</h3>
                  <p className="mt-2 text-slate-600">{m.text}</p>
                </div>
                );
              })}
            </div>

            <div className="mt-5 grid gap-5 md:grid-cols-2">
              <div className="rounded-3xl border border-slate-200 bg-white p-8">
                <p className="text-sm font-semibold text-orange-600">{t.seg1Kicker}</p>
                <h3 className="mt-2 text-2xl font-semibold">{t.seg1Title}</h3>
                <p className="mt-3 text-slate-600">{t.seg1Text}</p>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-white p-8">
                <p className="text-sm font-semibold text-violet-600">{t.seg2Kicker}</p>
                <h3 className="mt-2 text-2xl font-semibold">{t.seg2Title}</h3>
                <p className="mt-3 text-slate-600">{t.seg2Text}</p>
              </div>
            </div>

            <div className="mt-5 grid gap-5 md:grid-cols-3">
              {t.features.map((f, i) => {
                const Icon = FEATURE_ICONS[i];
                return (
                <div key={f.title} className="flex gap-4 rounded-3xl border border-slate-200 bg-white p-6">
                  <Icon className="mt-0.5 size-6 shrink-0 text-pink-500" aria-hidden />
                  <div>
                    <h3 className="font-semibold">{f.title}</h3>
                    <p className="mt-1 text-sm text-slate-600">{f.text}</p>
                  </div>
                </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Llamado final */}
        <section className="px-4 pb-24 sm:px-6">
          <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[36px] bg-gradient-to-br from-violet-600 via-pink-500 to-orange-500 px-8 py-16 text-center text-white sm:px-16">
            <div className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-white/20 blur-3xl" />
            <TalkiLogo size={64} className="mx-auto rounded-2xl shadow-2xl ring-4 ring-white/30" />
            <h2 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">{t.ctaTitle}</h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/85">{t.ctaText}</p>
            <Link
              href="/register"
              className="mt-9 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 text-base font-semibold text-slate-900 shadow-xl transition hover:-translate-y-0.5"
            >
              {t.start} <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-sm text-slate-500 sm:flex-row sm:px-6">
          <div className="flex items-center gap-2">
            <TalkiLogo size={22} />
            <span>{c.footer}</span>
          </div>
          <div className="flex gap-6">
            <Link href="/terms" className="hover:text-slate-900">{c.terms}</Link>
            <Link href="/login" className="hover:text-slate-900">{c.login}</Link>
            <Link href="/register" className="hover:text-slate-900">{c.register}</Link>
            <LanguageSwitcher />
          </div>
        </div>
      </footer>
    </div>
  );
}
