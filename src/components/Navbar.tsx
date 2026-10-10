"use client";

import React, { useState } from "react";
import { Terminal, FileText, Sun, Moon, Lock, Unlock, Menu, X } from "lucide-react";
import { Profile } from "@/data/initialData";

interface NavbarProps {
  profile: Profile;
  isAdmin: boolean;
  onOpenTerminal: () => void;
  onOpenAdmin: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

export default function Navbar({
  profile,
  isAdmin,
  onOpenTerminal,
  onOpenAdmin,
  isDark,
  onToggleTheme,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Ana Sayfa", href: "#hero" },
    { label: "Hakkımda", href: "#about" },
    { label: "Yetenekler", href: "#skills" },
    { label: "Projeler", href: "#projects" },
    { label: "Deneyim", href: "#experience" },
    { label: "Sertifikalar", href: "#certifications" },
    { label: "İletişim", href: "#contact" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 backdrop-blur-md transition-all border-b py-3.5 bg-slate-950/80 border-white/5 dark:bg-slate-950/80 dark:border-white/5 [&:where(.light_*)]:bg-white/90 [&:where(.light_*)]:border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo / Initials */}
          <a
            href="#hero"
            className="group flex items-center gap-3 focus:outline-none transition-transform hover:scale-[1.02]"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-600 p-[1px] shadow-lg shadow-sky-500/20">
              <div className="w-full h-full rounded-[11px] flex items-center justify-center bg-slate-900 dark:bg-slate-900">
                <span className="font-mono text-xs font-bold text-sky-400 group-hover:text-white transition-colors">
                  {profile.initials || "MG"}
                </span>
              </div>
            </div>
            <div>
              <span className="font-bold text-sm tracking-tight block text-white dark:text-white group-hover:text-sky-400 transition-colors header-name">
                {profile.name}
              </span>
              <span className="text-[10px] font-medium tracking-wider uppercase block -mt-0.5 text-slate-400 dark:text-slate-400 header-role">
                {profile.targetRole || "Mekatronik Mühendisi"}
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden xl:flex items-center gap-5 lg:gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-medium tracking-wide py-1 relative group whitespace-nowrap text-slate-300 dark:text-slate-300 hover:text-sky-400 dark:hover:text-sky-400 transition-colors nav-link-item"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-sky-400 transition-all duration-300 group-hover:w-full rounded-full" />
              </a>
            ))}
          </nav>

          {/* Action buttons */}
          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            {/* Terminal Button */}
            <button
              onClick={onOpenTerminal}
              className="px-3 py-2 rounded-lg bg-slate-800/80 border border-slate-700/60 text-slate-300 hover:text-white hover:bg-slate-700/80 transition-all flex items-center gap-1.5 text-xs font-mono shadow-sm cursor-pointer whitespace-nowrap"
              title="Geliştirici Terminalini Aç (CLI)"
            >
              <Terminal className="w-3.5 h-3.5 text-sky-400" />
              <span>CLI Terminal</span>
            </button>

            {/* CV Download Button */}
            <a
              href={profile.cvUrl || "/Mikail_CV.pdf"}
              download
              className="px-3.5 py-2 rounded-lg bg-sky-500 text-slate-950 hover:bg-sky-400 font-semibold transition-all flex items-center gap-1.5 text-xs shadow-md shadow-sky-500/20 whitespace-nowrap"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Özgeçmiş (CV)</span>
            </a>

            {/* Theme Toggle Button */}
            <button
              onClick={onToggleTheme}
              className="p-2 rounded-lg bg-slate-800/80 border border-slate-700/60 text-slate-300 hover:text-white transition-all cursor-pointer"
              title={isDark ? "Aydınlık Mod (Gümüş Tema)" : "Karanlık Mod"}
            >
              {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-sky-400" />}
            </button>

            {/* Admin Padlock Button */}
            <button
              onClick={onOpenAdmin}
              className={`p-2 rounded-lg border transition-all cursor-pointer ${
                isAdmin
                  ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-400 shadow-lg shadow-emerald-500/20"
                  : "bg-slate-800/80 border-slate-700/60 text-slate-400 hover:text-sky-400 hover:border-sky-500/40"
              }`}
              title={isAdmin ? "Admin Paneli Açık (Yönetim Modu)" : "Admin Girişi (Düzenleme Modu)"}
            >
              {isAdmin ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
            </button>

            {/* Hamburger for tablet view when links hidden */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-800/80 border border-slate-700/60 text-slate-200 xl:hidden cursor-pointer"
              aria-label="Menüyü Aç"
              title="Menü"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>

          {/* Mobile only buttons */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={onToggleTheme}
              className="p-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-300"
              title="Tema Değiştir"
            >
              {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-sky-400" />}
            </button>
            <button
              onClick={onOpenAdmin}
              className={`p-2 rounded-lg border ${
                isAdmin ? "bg-emerald-500/20 border-emerald-500 text-emerald-400" : "bg-slate-800 border-slate-700 text-slate-300"
              }`}
            >
              {isAdmin ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-200"
              aria-label="Menüyü Aç"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden px-4 pt-4 pb-6 bg-slate-900/95 border-b border-slate-800 space-y-3">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-sky-400"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="pt-3 border-t border-slate-800 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenTerminal();
              }}
              className="w-full py-2.5 rounded-lg bg-slate-800 border border-slate-700 text-xs font-mono text-sky-400 flex items-center justify-center gap-2"
            >
              <Terminal className="w-4 h-4" />
              <span>CLI Terminal</span>
            </button>
            <a
              href={profile.cvUrl || "/Mikail_CV.pdf"}
              download
              className="w-full py-2.5 rounded-lg bg-sky-500 text-slate-950 font-semibold text-xs flex items-center justify-center gap-2"
            >
              <FileText className="w-4 h-4" />
              <span>Özgeçmiş (CV İndir)</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
