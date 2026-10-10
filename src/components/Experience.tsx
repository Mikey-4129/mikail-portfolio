"use client";

import React from "react";
import { Briefcase, Calendar, MapPin, CheckCircle2, Edit } from "lucide-react";
import { ExperienceItem } from "@/data/initialData";

interface ExperienceProps {
  experiences: ExperienceItem[];
  isAdmin: boolean;
  onEditSection?: () => void;
}

export default function Experience({
  experiences,
  isAdmin,
  onEditSection,
}: ExperienceProps) {
  const getTypeBadgeClass = (type: string) => {
    switch (type) {
      case "İş Deneyimi":
        return "bg-emerald-950/70 text-emerald-400 border-emerald-800/60";
      case "Staj":
        return "bg-sky-950/70 text-sky-400 border-sky-800/60";
      case "Bitirme Projesi":
        return "bg-purple-950/70 text-purple-400 border-purple-800/60";
      case "Takım / Yarışma":
        return "bg-amber-950/70 text-amber-400 border-amber-800/60";
      default:
        return "bg-slate-800 text-slate-300 border-slate-700";
    }
  };

  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl space-y-4 mb-16 relative">
          {isAdmin && (
            <button
              onClick={onEditSection}
              className="absolute -top-6 right-0 text-xs px-2.5 py-1 rounded bg-slate-800 border border-emerald-500/40 text-emerald-400 flex items-center gap-1.5 hover:bg-slate-700 transition-all cursor-pointer"
            >
              <Edit className="w-3 h-3" />
              <span>Deneyimleri Düzenle</span>
            </button>
          )}
          <span className="text-xs font-semibold tracking-wider text-sky-400 uppercase font-mono">
            04 / Deneyim & Zaman Çizelgesi
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Kariyer & Mühendislik Yolculuğum
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            Akademik çalışmalarım, staj süreçlerim, takım projelerim ve edindiğim pratik saha tecrübeleri.
          </p>
        </div>

        {/* Timeline List */}
        <div className="relative border-l-2 border-slate-800 ml-4 sm:ml-8 space-y-12">
          {experiences.map((exp) => (
            <div key={exp.id} className="relative pl-6 sm:pl-10 group">
              {/* Timeline Dot */}
              <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-slate-900 border-2 border-sky-400 group-hover:bg-sky-400 transition-colors shadow-sm shadow-sky-500/30" />

              {/* Card Container */}
              <div className="p-7 rounded-2xl bg-slate-900/80 border border-slate-800 group-hover:border-slate-700 transition-all space-y-4 shadow-xl">
                {/* Header Info */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="space-y-1">
                    <span
                      className={`px-2.5 py-0.5 rounded-full border text-[10px] font-mono font-semibold uppercase ${getTypeBadgeClass(
                        exp.type
                      )}`}
                    >
                      {exp.type}
                    </span>
                    <h3 className="text-xl font-bold text-white group-hover:text-sky-300 transition-colors">
                      {exp.role}
                    </h3>
                    <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-300 pt-0.5">
                      <span className="flex items-center gap-1 text-sky-400">
                        <Briefcase className="w-3.5 h-3.5" />
                        {exp.company}
                      </span>
                      <span className="flex items-center gap-1 text-slate-400">
                        <MapPin className="w-3.5 h-3.5" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <span className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-slate-400 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-sky-400" />
                    {exp.period}
                  </span>
                </div>

                {/* Description */}
                <p className="text-sm text-slate-300 leading-relaxed">
                  {exp.description}
                </p>

                {/* Team / Experience Photo if available */}
                {exp.image && (
                  <div className="relative w-full h-44 sm:h-52 rounded-xl overflow-hidden border border-slate-800 bg-slate-950 my-2 group/exp">
                    <img
                      src={exp.image}
                      alt={exp.company}
                      className="w-full h-full object-cover object-center group-hover/exp:scale-105 transition-transform duration-500"
                    />
                  </div>
                )}

                {/* Highlights */}
                {exp.highlights && exp.highlights.length > 0 && (
                  <div className="space-y-2 pt-2 border-t border-slate-800/80">
                    {exp.highlights.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2.5 text-xs text-slate-400"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Skills used */}
                <div className="pt-3 border-t border-slate-800/60 flex flex-wrap gap-1.5">
                  {exp.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded bg-slate-950/70 border border-slate-800 text-[11px] font-mono text-slate-400"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
