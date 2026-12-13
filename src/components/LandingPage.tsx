"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ExternalLink,
  Globe,
  Mic,
  QrCode,
  Settings,
  ShieldCheck,
  Sparkles,
  Volume2,
} from "lucide-react";
import { SUPPORTED_LANGUAGES } from "@/lib/i18n";
import { LANDING_COPY } from "@/lib/landing-i18n";
import type { ServerCapabilities, SupportedLanguage } from "@/lib/types";
import VoiceSafetyApp from "./VoiceSafetyApp";

const HeroScene3D = dynamic(() => import("./HeroScene3D"), {
  ssr: false,
  loading: () => (
    <div className="h-[340px] w-full animate-pulse rounded-3xl border border-emerald-200/70 bg-gradient-to-br from-[#F3F4F1] via-[#FAFBF7] to-[#FEF3C7]/60 md:h-[440px]" />
  ),
});

interface LandingPageProps {
  initialCapabilities: ServerCapabilities;
}

const ACCENT_STYLES = {
  green: {
    bar: "bg-[#16A34A]",
    pill: "bg-emerald-100 text-[#166534]",
    border: "border-emerald-200/80",
  },
  red: {
    bar: "bg-[#DC2626]",
    pill: "bg-red-100 text-[#B91C1C]",
    border: "border-red-200/80",
  },
  yellow: {
    bar: "bg-[#F59E0B]",
    pill: "bg-amber-100 text-amber-900",
    border: "border-amber-200/80",
  },
  blue: {
    bar: "bg-[#2563EB]",
    pill: "bg-blue-100 text-blue-800",
    border: "border-blue-200/80",
  },
};

export default function LandingPage({ initialCapabilities }: LandingPageProps) {
  const [language, setLanguage] = useState<SupportedLanguage>("en-IN");
  const [speakNowSignal, setSpeakNowSignal] = useState(0);
  const [openSettingsSignal, setOpenSettingsSignal] = useState(0);

  const copy = LANDING_COPY[language];

  // Scroll-reveal observer for Wispr-style sections
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll(".reveal-section"));
    if (typeof IntersectionObserver === "undefined") {
      nodes.forEach((n) => n.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const handleSpeakNow = () => {
    const el = document.getElementById("voice-app");
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
    setSpeakNowSignal((c) => c + 1);
  };

  const handleOpenAppOnly = () => {
    document
      .getElementById("voice-app")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-[#FAFBF7] text-gray-900 selection:bg-emerald-200 selection:text-[#166534]">
      {/* Sticky Soft-Depth Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-emerald-900/10 bg-[#FAFBF7]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 md:px-10">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-[#16A34A] to-[#166534] text-white shadow-md shadow-emerald-900/15">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-base font-extrabold tracking-tight text-[#3E2723]">
                {copy.navBrand}
              </p>
              <p className="text-[11px] font-medium text-gray-500">
                {copy.navTagline}
              </p>
            </div>
          </div>

          {/* Desktop 6-Language Pill Switcher */}
          <div className="hidden items-center gap-1.5 rounded-full border border-emerald-900/10 bg-white/90 p-1 shadow-sm lg:flex">
            {SUPPORTED_LANGUAGES.map((opt) => {
              const active = opt.code === language;
              return (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => setLanguage(opt.code)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                    active
                      ? "bg-[#166534] text-white shadow-sm"
                      : "text-gray-700 hover:bg-emerald-50"
                  }`}
                >
                  {opt.pillLabel}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                handleOpenAppOnly();
                setOpenSettingsSignal((c) => c + 1);
              }}
              aria-label="Settings"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-emerald-900/15 bg-white text-[#4A3728] shadow-sm transition hover:bg-emerald-50"
            >
              <Settings className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleSpeakNow}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-gradient-to-r from-[#16A34A] to-[#166534] px-4 py-2 text-xs font-bold text-white shadow-md shadow-emerald-900/20 transition hover:brightness-105 md:text-sm"
            >
              <Mic className="h-4 w-4" />
              <span>{copy.navSpeakBtn}</span>
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Horizontal Language Picker (always in view at top) */}
        <div className="border-t border-emerald-900/5 px-4 py-2 lg:hidden">
          <div className="mx-auto flex max-w-6xl items-center gap-2 overflow-x-auto pb-0.5">
            {SUPPORTED_LANGUAGES.map((opt) => {
              const active = opt.code === language;
              return (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => setLanguage(opt.code)}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    active
                      ? "bg-[#166534] text-white shadow-sm"
                      : "border border-emerald-900/15 bg-white text-gray-800"
                  }`}
                >
                  {opt.pillLabel}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* SECTION 1: 3D HERO */}
      <section className="relative overflow-hidden pb-12 pt-8 md:pb-16 md:pt-14">
        {/* Warm earthy atmospheric blobs */}
        <div className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-amber-200/35 blur-3xl" />
        <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-emerald-200/35 blur-3xl" />

        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 md:grid-cols-12 md:px-10">
          <div className="space-y-6 md:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/70 bg-amber-50/90 px-3.5 py-1.5 text-[11px] font-bold tracking-wide text-[#78350F] shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-[#D97706]" />
              <span>{copy.heroEyebrow}</span>
            </div>

            <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-[#2E1E16] md:text-6xl">
              {copy.heroTitle}{" "}
              <span className="bg-gradient-to-r from-[#166534] via-[#16A34A] to-[#CA8A04] bg-clip-text text-transparent">
                {copy.heroAccent}
              </span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#57473B] md:text-lg">
              {copy.heroSubtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={handleSpeakNow}
                className="inline-flex min-h-[54px] items-center gap-3 rounded-full bg-gradient-to-r from-[#16A34A] to-[#166534] px-7 py-3.5 text-base font-extrabold text-white shadow-xl shadow-emerald-900/20 transition hover:-translate-y-0.5 hover:brightness-105"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20">
                  <Mic className="h-4 w-4" />
                </span>
                <span>{copy.speakNowBtn}</span>
              </button>

              <a
                href="#how-it-works"
                className="inline-flex min-h-[54px] items-center gap-2 rounded-full border border-[#4A3728]/20 bg-white/85 px-6 py-3.5 text-sm font-bold text-[#3E2723] shadow-sm backdrop-blur transition hover:bg-white"
              >
                <span>{copy.scrollHintBtn}</span>
                <ArrowDown className="h-4 w-4" />
              </a>
            </div>

            <p className="text-xs font-medium text-[#6B5B4E]">
              {copy.heroNote}
            </p>
          </div>

          <div className="md:col-span-6">
            <HeroScene3D onSpeakClick={handleSpeakNow} />
          </div>
        </div>
      </section>

      {/* EMBEDDED LIVE VOICE APP STAGE */}
      <section id="voice-app" className="relative z-10 py-6 md:py-10">
        <div className="mx-auto max-w-6xl px-4 md:px-10">
          <div className="rounded-[2rem] border border-emerald-900/10 bg-white p-3 shadow-2xl shadow-emerald-950/10 md:p-6">
            <div className="mb-4 flex flex-col items-start justify-between gap-2 border-b border-emerald-900/10 px-2 pb-4 md:flex-row md:items-center">
              <div>
                <p className="text-[11px] font-bold tracking-widest text-[#16A34A]">
                  {copy.appSectionEyebrow}
                </p>
                <h2 className="text-xl font-extrabold text-[#2E1E16] md:text-2xl">
                  {copy.appSectionTitle}
                </h2>
              </div>
              <p className="max-w-md text-xs text-[#57473B] md:text-right">
                {copy.appSectionSubtitle}
              </p>
            </div>

            <VoiceSafetyApp
              initialCapabilities={initialCapabilities}
              embedded={true}
              controlledLanguage={language}
              onLanguageChange={setLanguage}
              speakNowSignal={speakNowSignal}
              openSettingsSignal={openSettingsSignal}
            />
          </div>
        </div>
      </section>

      {/* SECTION 2: HOW IT WORKS */}
      <section id="how-it-works" className="reveal-section py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 md:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-widest text-[#16A34A]">
              {copy.howEyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#2E1E16] md:text-4xl">
              {copy.howTitle}
            </h2>
            <p className="mt-3 text-base text-[#57473B]">{copy.howSubtitle}</p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {copy.howSteps.map((step, i) => (
              <div
                key={step.num}
                className="soft-card relative overflow-hidden rounded-3xl border border-emerald-900/10 bg-white p-7 shadow-lg shadow-emerald-950/5"
              >
                <div
                  className={`mb-5 inline-flex h-11 w-11 items-center justify-center rounded-2xl text-sm font-extrabold text-white shadow-sm ${
                    i === 0
                      ? "bg-[#16A34A]"
                      : i === 1
                        ? "bg-[#D97706]"
                        : "bg-[#4A3728]"
                  }`}
                >
                  {step.num}
                </div>
                <h3 className="text-xl font-bold text-[#2E1E16]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#57473B]">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: ANIMATED VOICE-TO-CARD EXAMPLE */}
      <section className="reveal-section bg-gradient-to-b from-[#F3F4F1]/80 to-[#FAFBF7] py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 md:px-10">
          <div className="text-center">
            <p className="text-xs font-bold tracking-widest text-[#D97706]">
              {copy.exampleEyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#2E1E16] md:text-4xl">
              {copy.exampleTitle}
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base text-[#57473B]">
              {copy.exampleSubtitle}
            </p>
          </div>

          <div className="mt-12 grid items-center gap-8 lg:grid-cols-12">
            {/* Spoken Input Pill + Live Waveform */}
            <div className="soft-card rounded-3xl border border-emerald-200 bg-white p-6 shadow-xl shadow-emerald-950/5 lg:col-span-5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-[#166534]">
                  <Volume2 className="h-3.5 w-3.5" />
                  {copy.spokenTag}
                </span>
                <div className="flex h-6 items-center gap-1" aria-hidden="true">
                  <span className="animate-wave-1 h-4 w-1 rounded-full bg-[#16A34A]" />
                  <span className="animate-wave-2 h-6 w-1 rounded-full bg-[#EAB308]" />
                  <span className="animate-wave-3 h-5 w-1 rounded-full bg-[#16A34A]" />
                  <span className="animate-wave-4 h-6 w-1 rounded-full bg-[#D97706]" />
                  <span className="animate-wave-5 h-3.5 w-1 rounded-full bg-[#16A34A]" />
                </div>
              </div>
              <p className="mt-5 text-xl font-extrabold text-[#2E1E16] md:text-2xl">
                {copy.spokenPhrase}
              </p>
              <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-[#78350F]">
                <Sparkles className="h-3.5 w-3.5 text-[#D97706]" />
                <span>{copy.morphBadge}</span>
              </div>
            </div>

            <div className="hidden justify-center lg:col-span-1 lg:flex">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#166534] text-white shadow-lg">
                <ArrowRight className="h-5 w-5" />
              </div>
            </div>

            {/* Resulting Safety Card Preview */}
            <div className="soft-card overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-2xl shadow-emerald-950/10 lg:col-span-6">
              <div className="h-2 w-full bg-[#DC2626]" />
              <div className="p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-2xl font-extrabold text-gray-900">
                    {copy.exampleCardChem}
                  </h3>
                  <span className="rounded-full bg-[#DC2626] px-3.5 py-1 text-xs font-bold text-white">
                    {copy.exampleCardHazard}
                  </span>
                </div>
                <div className="mt-5 grid grid-cols-2 gap-3">
                  {copy.exampleMetrics.map((m) => (
                    <div key={m.label} className="rounded-2xl bg-[#FAFBF7] p-3.5 border border-gray-100">
                      <p className="text-[11px] font-bold text-[#166534]">
                        {m.label}
                      </p>
                      <p className="mt-1 text-base font-extrabold text-gray-900">
                        {m.value}
                      </p>
                      <p className="text-xs text-gray-500">{m.sub}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: SIX LANGUAGES SIDE BY SIDE */}
      <section className="reveal-section py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 md:px-10">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest text-[#16A34A]">
                <Globe className="h-3.5 w-3.5" />
                {copy.langsEyebrow}
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#2E1E16] md:text-4xl">
                {copy.langsTitle}
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#57473B]">
              {copy.langsSubtitle}
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {copy.langsSamples.map((item) => {
              const isSelected = item.code === language;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => setLanguage(item.code)}
                  className={`soft-card rounded-3xl border p-6 text-left ${
                    isSelected
                      ? "border-[#16A34A] bg-emerald-50/70 shadow-lg shadow-emerald-900/10"
                      : "border-emerald-900/10 bg-white shadow-md shadow-emerald-950/5"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-base font-extrabold text-[#2E1E16]">
                      {item.name}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                        isSelected
                          ? "bg-[#166534] text-white"
                          : "bg-[#F3F4F1] text-gray-600"
                      }`}
                    >
                      {item.tag}
                    </span>
                  </div>
                  <p className="mt-3 text-sm font-semibold leading-relaxed text-[#4A3728]">
                    {item.sample}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 5: SAFETY GUARANTEES */}
      <section className="reveal-section bg-[#F3F4F1]/90 py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 md:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-widest text-[#DC2626]">
              {copy.safetyEyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#2E1E16] md:text-4xl">
              {copy.safetyTitle}
            </h2>
            <p className="mt-3 text-base text-[#57473B]">
              {copy.safetySubtitle}
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {copy.safetyCards.map((card) => {
              const style = ACCENT_STYLES[card.accent];
              return (
                <div
                  key={card.title}
                  className={`soft-card overflow-hidden rounded-3xl border ${style.border} bg-white shadow-lg shadow-emerald-950/5`}
                >
                  <div className={`h-1.5 w-full ${style.bar}`} />
                  <div className="p-6">
                    <span
                      className={`inline-block rounded-full px-3 py-1 text-[10px] font-extrabold tracking-wider ${style.pill}`}
                    >
                      {card.badge}
                    </span>
                    <h3 className="mt-3 text-xl font-bold text-[#2E1E16]">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#57473B]">
                      {card.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 6: FOR PARTNERS (QR STICKERS & OPEN SOURCE — NO FORM, NO FAKE STATS) */}
      <section className="reveal-section py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 md:px-10">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest text-[#4A3728]">
                <QrCode className="h-3.5 w-3.5" />
                {copy.partnersEyebrow}
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#2E1E16] md:text-4xl">
                {copy.partnersTitle}
              </h2>
              <p className="mt-3 text-base text-[#57473B]">
                {copy.partnersSubtitle}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleOpenAppOnly}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#166534] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#16A34A]"
              >
                <Mic className="h-4 w-4" />
                <span>{copy.partnerOpenAppBtn}</span>
              </button>
              <a
                href="https://github.com/jeetendrareddy/spraysafe"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#4A3728]/25 bg-white px-5 py-2.5 text-xs font-bold text-[#3E2723] shadow-sm transition hover:bg-[#FAFBF7]"
              >
                <span>{copy.partnerGithubBtn}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {copy.partnerCards.map((p) => (
              <Link
                key={p.href}
                href={p.href}
                className="soft-card group flex flex-col justify-between rounded-3xl border border-emerald-900/10 bg-white p-6 shadow-lg shadow-emerald-950/5"
              >
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-100 text-[#166534]">
                    <QrCode className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#2E1E16]">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#57473B]">{p.desc}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#166534] group-hover:underline">
                  <span>{p.linkLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: CLOSING CTA */}
      <section className="reveal-section pb-14 pt-4">
        <div className="mx-auto max-w-6xl px-4 md:px-10">
          <div className="relative overflow-hidden rounded-[2.25rem] bg-gradient-to-br from-[#166534] via-[#15803D] to-[#4A3728] px-6 py-14 text-center text-white shadow-2xl shadow-emerald-950/20 md:px-14">
            <div className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-[#EAB308]/20 blur-3xl" />
            <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
              {copy.closingTitle}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-emerald-50/90 md:text-base">
              {copy.closingSubtitle}
            </p>
            <button
              type="button"
              onClick={handleSpeakNow}
              className="mt-8 inline-flex min-h-[54px] items-center gap-3 rounded-full bg-white px-8 py-3.5 text-base font-extrabold text-[#166534] shadow-xl transition hover:-translate-y-0.5 hover:bg-emerald-50"
            >
              <Mic className="h-5 w-5 text-[#16A34A]" />
              <span>{copy.closingCta}</span>
            </button>
          </div>
        </div>
      </section>

      <footer className="border-t border-emerald-900/10 py-6 text-center text-xs text-[#6B5B4E]">
        <div className="mx-auto max-w-6xl px-4">{copy.footerNote}</div>
      </footer>
    </div>
  );
}
