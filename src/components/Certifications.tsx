"use client";

import React from "react";
import { Award, CheckCircle2, ShieldCheck, ExternalLink, Calendar } from "lucide-react";
import { CertificationItem } from "@/data/initialData";

interface CertificationsProps {
  certifications?: CertificationItem[];
}

export default function Certifications({ certifications = [] }: CertificationsProps) {
  if (!certifications || certifications.length === 0) return null;

  return (
    <section id="certifications" className="py-20 relative overflow-hidden border-t border-white/5 bg-slate-950/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl space-y-4 mb-14">
          <span className="text-xs font-semibold tracking-wider text-sky-400 uppercase font-mono">
            05 / Sertifikalar & Başarılar
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Resmi Sertifikasyonlar & Yarışma Dereceleri
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            Dassault Systèmes CSWA mekanik tasarım sertifikası, ROKETSAN roket yarışması eğitim programı ve TÜBİTAK/TEKNOFEST finalistlik belgeleri.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert) => (
            <div
              key={cert.id}
              className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition-all flex flex-col justify-between space-y-4 shadow-xl group hover:shadow-sky-500/5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="p-2.5 rounded-xl bg-slate-800 border border-slate-700 text-sky-400 group-hover:scale-105 transition-transform">
                    <Award className="w-5 h-5" />
                  </div>
                  {cert.badge && (
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-950/70 border border-emerald-800/60 text-[10px] font-mono text-emerald-400 font-semibold">
                      {cert.badge}
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="text-base font-bold text-white group-hover:text-sky-300 transition-colors leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-xs text-sky-400 font-medium mt-1">
                    {cert.issuer}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800/80 space-y-2 text-xs font-mono">
                {cert.verificationNo && (
                  <div className="flex items-center gap-1.5 text-slate-300 text-[11px]">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span className="truncate">Doğrulama: {cert.verificationNo}</span>
                  </div>
                )}
                <div className="flex items-center gap-1.5 text-slate-400 text-[11px]">
                  <Calendar className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                  <span>{cert.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
