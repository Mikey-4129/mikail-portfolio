"use client";

import React from "react";
import { ArrowUp, Lock, Unlock, Heart, Shield } from "lucide-react";
import { Profile } from "@/data/initialData";

interface FooterProps {
  profile: Profile;
  isAdmin: boolean;
  onOpenAdmin: () => void;
}

export default function Footer({ profile, isAdmin, onOpenAdmin }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-white/5 bg-slate-950 py-12 relative z-10 text-xs text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & Name */}
          <div className="flex items-center gap-3 text-center md:text-left">
            <div className="w-8 h-8 rounded-lg bg-sky-500/10 border border-sky-500/30 flex items-center justify-center font-mono font-bold text-sky-400">
              {profile.initials || "MK"}
            </div>
            <div>
              <span className="font-bold text-sm text-white block">
                {profile.name}
              </span>
              <span className="text-[11px] text-slate-500">
                {profile.targetRole || "Mekatronik Mühendisi"}
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex flex-wrap items-center justify-center gap-6">
            <a href="#hero" className="hover:text-sky-400 transition-colors">
              Ana Sayfa
            </a>
            <a href="#about" className="hover:text-sky-400 transition-colors">
              Hakkımda
            </a>
            <a href="#skills" className="hover:text-sky-400 transition-colors">
              Yetenekler
            </a>
            <a href="#projects" className="hover:text-sky-400 transition-colors">
              Projeler
            </a>
            <a href="#experience" className="hover:text-sky-400 transition-colors">
              Deneyim
            </a>
            <a href="#certifications" className="hover:text-sky-400 transition-colors">
              Sertifikalar
            </a>
            <a href="#contact" className="hover:text-sky-400 transition-colors">
              İletişim
            </a>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-3">
            {/* Back to top */}
            <button
              onClick={scrollToTop}
              className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800 transition-all cursor-pointer"
              title="Yukarı Çık"
            >
              <ArrowUp className="w-4 h-4" />
            </button>

            {/* Admin trigger button */}
            <button
              onClick={onOpenAdmin}
              className={`p-2.5 rounded-xl border transition-all cursor-pointer flex items-center gap-1.5 ${
                isAdmin
                  ? "bg-emerald-500/20 border-emerald-500/40 text-emerald-400"
                  : "bg-slate-900 border-slate-800 text-slate-500 hover:text-slate-300 hover:border-slate-700"
              }`}
              title={isAdmin ? "Yönetici Modu Açık" : "Admin Girişi"}
            >
              {isAdmin ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
              <span className="text-[11px] font-mono">
                {isAdmin ? "Yönetici Modu" : "Admin"}
              </span>
            </button>
          </div>
        </div>

        {/* Bottom copyright info */}
        <div className="pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-3 text-slate-500 text-[11px]">
          <p>© {new Date().getFullYear()} {profile.name}. Tüm hakları saklıdır.</p>
          <div className="flex items-center gap-2">
            <Shield className="w-3.5 h-3.5 text-sky-400" />
            <span>Kişisel Mühendislik Portföyü & Canlı CMS Mimarisi</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
