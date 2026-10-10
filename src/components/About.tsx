"use client";

import React from "react";
import { Cpu, Bot, Factory, GraduationCap, Award, Edit } from "lucide-react";
import { Profile, StatItem, EducationItem } from "@/data/initialData";

interface AboutProps {
  profile: Profile;
  stats: StatItem[];
  education: EducationItem[];
  isAdmin: boolean;
  onEditSection?: () => void;
}

export default function About({
  profile,
  stats,
  education,
  isAdmin,
  onEditSection,
}: AboutProps) {
  return (
    <section id="about" className="py-24 relative overflow-hidden border-y border-white/5 bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl space-y-4 mb-16 relative">
          {isAdmin && (
            <button
              onClick={onEditSection}
              className="absolute -top-6 right-0 text-xs px-2.5 py-1 rounded bg-slate-800 border border-emerald-500/40 text-emerald-400 flex items-center gap-1.5 hover:bg-slate-700 transition-all cursor-pointer"
            >
              <Edit className="w-3 h-3" />
              <span>Hakkımda Düzenle</span>
            </button>
          )}
          <span className="text-xs font-semibold tracking-wider text-sky-400 uppercase font-mono">
            01 / Mühendislik Felsefesi & Özgeçmiş
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Performans, Doğruluk ve Sağlam Mimari
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            {profile.aboutPhilosophy}
          </p>
        </div>

        {/* 4 Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16 border-y border-slate-800/80 py-8">
          {stats.map((stat) => (
            <div key={stat.id} className="space-y-1">
              <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-mono text-sky-300">
                {stat.value}
              </div>
              <div className="text-xs font-semibold text-slate-300 tracking-wide">
                {stat.label}
              </div>
              {stat.subtext && (
                <div className="text-[11px] text-slate-500 font-mono">
                  {stat.subtext}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* 2 Big Cards: Vision (Left) & Education (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Card: Engineering Pillars */}
          <div className="lg:col-span-7 p-8 rounded-2xl bg-slate-900/80 border border-slate-800/90 backdrop-blur-md flex flex-col justify-between space-y-6 shadow-xl">
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Cpu className="w-5 h-5 text-sky-400" />
                <span>Teknik Vizyon & Mekatronik Yaklaşımı</span>
              </h3>
              {profile.aboutDetails.map((para, i) => (
                <p key={i} className="text-slate-300 leading-relaxed text-sm">
                  {para}
                </p>
              ))}
            </div>

            {/* 3 Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-slate-800/80">
              <div className="space-y-1.5 p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                <Cpu className="w-5 h-5 text-sky-400 mb-1" />
                <h4 className="text-xs font-bold text-white font-mono uppercase">
                  Aviyonik & Gömülü
                </h4>
                <p className="text-[11px] text-slate-400 leading-snug">
                  Altium PCB, STM32, RP2040 &amp; İzolasyon
                </p>
              </div>

              <div className="space-y-1.5 p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                <Bot className="w-5 h-5 text-indigo-400 mb-1" />
                <h4 className="text-xs font-bold text-white font-mono uppercase">
                  Sistem &amp; Füzyon
                </h4>
                <p className="text-[11px] text-slate-400 leading-snug">
                  FSM Algoritmaları, SPI/I2C/UART/WS &amp; Test
                </p>
              </div>

              <div className="space-y-1.5 p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                <Factory className="w-5 h-5 text-emerald-400 mb-1" />
                <h4 className="text-xs font-bold text-white font-mono uppercase">
                  CAD / CAM &amp; FEA
                </h4>
                <p className="text-[11px] text-slate-400 leading-snug">
                  SolidWorks (CSWA), Siemens NX &amp; ANSYS
                </p>
              </div>
            </div>
          </div>

          {/* Right Card: Education Details */}
          <div className="lg:col-span-5 p-8 rounded-2xl bg-slate-900/80 border border-slate-800/90 backdrop-blur-md flex flex-col justify-between space-y-6 shadow-xl">
            <div className="space-y-5">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-sky-400" />
                <span>Eğitim Bilgileri</span>
              </h3>

              {education.map((edu) => (
                <div
                  key={edu.id}
                  className="p-5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded bg-slate-800 border border-slate-700 text-sky-300 text-xs font-mono font-medium">
                      {edu.period}
                    </span>
                    <span className="text-xs font-mono text-emerald-400 font-bold flex items-center gap-1">
                      <Award className="w-3.5 h-3.5" />
                      GANO: {edu.gpa}
                    </span>
                  </div>

                  <div>
                    <h4 className="text-base font-bold text-white">
                      {edu.degree}
                    </h4>
                    <p className="text-xs text-slate-300 font-medium mt-0.5">
                      {edu.school}
                    </p>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed pt-2 border-t border-slate-800/60">
                    {edu.details}
                  </p>
                </div>
              ))}
            </div>

            {/* Engineer Quote */}
            <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800/80 text-xs font-mono text-slate-400 italic">
              &quot;{profile.quote}&quot;
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
