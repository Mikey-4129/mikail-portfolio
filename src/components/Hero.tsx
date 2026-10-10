"use client";

import React from "react";
import {
  ArrowUpRight,
  FileText,
  MapPin,
  Sparkles,
  ShieldCheck,
  Mail,
  Cpu,
  Bot,
  Factory,
  CheckCircle2,
  Edit,
} from "lucide-react";
import { Profile, HighlightItem } from "@/data/initialData";

interface HeroProps {
  profile: Profile;
  highlights: HighlightItem[];
  isAdmin: boolean;
  onEditSection?: () => void;
  onOpenPortfolioSummary?: () => void;
}

export default function Hero({ profile, highlights, isAdmin, onEditSection, onOpenPortfolioSummary }: HeroProps) {
  const getHighlightIcon = (name: string) => {
    switch (name.toLowerCase()) {
      case "cpu":
        return <Cpu className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />;
      case "bot":
        return <Bot className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />;
      case "factory":
        return <Factory className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />;
      default:
        return <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />;
    }
  };

  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Hero Information */}
          <div className="lg:col-span-7 space-y-7 text-center lg:text-left relative">
            {isAdmin && (
              <button
                onClick={onEditSection}
                className="absolute -top-6 right-0 text-xs px-2.5 py-1 rounded bg-slate-800 border border-emerald-500/40 text-emerald-400 flex items-center gap-1.5 hover:bg-slate-700 transition-all cursor-pointer"
              >
                <Edit className="w-3 h-3" />
                <span>Hero Düzenle</span>
              </button>
            )}

            {/* Badges */}
            <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
              <span className="px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-sky-500/30 text-sky-400 text-xs font-mono font-semibold flex items-center gap-2 shadow-sm shadow-sky-500/10">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>{profile.heroBadge || "Mekatronik Mühendisi • Açık Pozisyonlar İçin Müsait"}</span>
              </span>
              <span className="px-3 py-1.5 rounded-full bg-slate-800/80 border border-slate-700/60 text-slate-400 text-xs font-mono">
                {profile.graduationInfo || "Lisans Eğitimi • 2026"}
              </span>
            </div>

            {/* Title & Bio */}
            <div className="space-y-4">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.18]">
                {profile.title}
              </h1>
              <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
                {profile.bio}
              </p>
              <div className="flex items-center justify-center lg:justify-start gap-2 text-xs font-mono text-slate-400 pt-1">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0" />
                <span>{profile.location}</span>
              </div>
            </div>

            {/* Call To Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
              <a
                href="#projects"
                className="group px-5 py-3.5 rounded-xl bg-sky-500 text-slate-950 font-bold text-xs tracking-wide shadow-lg shadow-sky-500/20 hover:bg-sky-400 transition-all flex items-center gap-2 min-h-[44px]"
              >
                <span>Projeleri İncele</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              {onOpenPortfolioSummary && (
                <button
                  onClick={onOpenPortfolioSummary}
                  className="px-5 py-3.5 rounded-xl bg-slate-800/90 border border-sky-500/30 text-sky-300 hover:text-white hover:bg-slate-700 hover:border-sky-400 font-semibold text-xs tracking-wide transition-all flex items-center gap-2 min-h-[44px] cursor-pointer"
                >
                  <FileText className="w-4 h-4 text-sky-400" />
                  <span>Portföy Özeti</span>
                </button>
              )}

              <a
                href={profile.cvUrl || "/Mikail_CV.pdf"}
                download
                className="px-4 py-3.5 rounded-xl bg-slate-850 border border-slate-700/80 text-white hover:bg-slate-750 font-semibold text-xs tracking-wide transition-all flex items-center gap-2 min-h-[44px]"
              >
                <FileText className="w-4 h-4 text-slate-400" />
                <span>Özgeçmiş (CV)</span>
              </a>

              {profile.github && (
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-3.5 rounded-xl bg-slate-900 border border-slate-700/80 text-slate-300 hover:text-white hover:bg-slate-800 font-medium text-xs transition-all flex items-center gap-2 min-h-[44px]"
                  title="GitHub Profilini Aç"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                  <span>GitHub</span>
                </a>
              )}

              {profile.linkedin && (
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-3.5 rounded-xl bg-sky-950/60 border border-sky-800/60 text-sky-300 hover:text-white hover:bg-sky-900/60 font-medium text-xs transition-all flex items-center gap-2 min-h-[44px]"
                  title="LinkedIn Profilini Aç"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                  <span>LinkedIn</span>
                </a>
              )}
            </div>

            {/* Highlights Bar */}
            <div className="pt-6 border-t border-slate-800/80 space-y-3">
              <div className="text-xs font-mono text-slate-400 font-semibold uppercase tracking-wider flex items-center gap-2 justify-center lg:justify-start">
                <Sparkles className="w-3.5 h-3.5 text-sky-400" />
                <span>Öne Çıkan Mekatronik & Gömülü Sistem Pratikleri</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-200 font-medium text-left">
                {highlights.map((hl) => (
                  <div
                    key={hl.id}
                    className="p-3 rounded-xl bg-slate-900/80 border border-slate-800/90 hover:border-slate-700 flex items-start gap-2.5 transition-colors"
                  >
                    {getHighlightIcon(hl.iconName)}
                    <span className="leading-snug">{hl.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Code Card (Interactive Developer Representation) */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-6 shadow-2xl space-y-4 backdrop-blur-md relative overflow-hidden group hover:border-sky-500/40 transition-all">
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-sky-500 via-indigo-500 to-emerald-500" />

              {/* IDE Header */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                  <span className="ml-2 font-mono text-xs text-slate-400">
                    mekatronik_muhendisi.ts
                  </span>
                </div>
                <span className="text-[10px] font-mono text-sky-400/80 bg-sky-950/60 px-2 py-0.5 rounded border border-sky-800/40">
                  TypeScript
                </span>
              </div>

              {/* Code Content */}
              <div className="font-mono text-xs space-y-2 text-slate-300 leading-relaxed overflow-x-auto py-1">
                <p>
                  <span className="text-purple-400 font-semibold">export const</span>{" "}
                  <span className="text-sky-300 font-semibold">mekatronikMuhendisi</span> = {"{"}
                </p>
                <p className="pl-4">
                  <span className="text-slate-400">isim:</span>{" "}
                  <span className="text-emerald-300">&#39;{profile.name}&#39;</span>,
                </p>
                <p className="pl-4">
                  <span className="text-slate-400">egitim:</span>{" "}
                  <span className="text-emerald-300">&#39;Mekatronik Mühendisliği (Lisans)&#39;</span>,
                </p>
                <p className="pl-4">
                  <span className="text-slate-400">hedefUnvan:</span>{" "}
                  <span className="text-emerald-300">&#39;{profile.targetRole}&#39;</span>,
                </p>
                <p className="pl-4">
                  <span className="text-slate-400">temelSutunlar:</span> [
                </p>
                <p className="pl-8 text-amber-200">
                  &#39;Altium Çok Katmanlı Aviyonik PCB&#39;,
                </p>
                <p className="pl-8 text-amber-200">
                  &#39;STM32, RP2040 &amp; C/C++ Gömülü Mimari&#39;,
                </p>
                <p className="pl-8 text-amber-200">
                  &#39;SolidWorks (CSWA) &amp; ANSYS FEA Analiz&#39;,
                </p>
                <p className="pl-8 text-amber-200">
                  &#39;FSM Sensör Füzyonu &amp; SPI/I2C/UART/WS&#39;,
                </p>
                <p className="pl-8 text-amber-200">
                  &#39;Siemens TIA Portal &amp; Endüstriyel Otomasyon&#39;
                </p>
                <p className="pl-4">],</p>
                <p className="pl-4">
                  <span className="text-slate-400">isTekliflerineAciklik:</span> () =&gt; {"{"}
                </p>
                <p className="pl-8 text-sky-400">
                  return &#39;Savunma Sanayii, Aviyonik &amp; Sistem Mühendisliği&#39;;
                </p>
                <p className="pl-4">{"}"}</p>
                <p>{"};"}</p>
              </div>

              {/* IDE Footer */}
              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400 font-mono">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span className="text-slate-300">{profile.verifiedBadge}</span>
                </div>
                <a
                  href={`mailto:${profile.email}`}
                  className="text-sky-400 hover:text-sky-300 font-bold hover:underline flex items-center gap-1.5 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>E-posta Gönder</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
