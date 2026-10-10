"use client";

import React from "react";
import { ShieldCheck, Edit3, Download, LogOut } from "lucide-react";
import { PortfolioData } from "@/data/initialData";

interface AdminBarProps {
  onOpenAdmin: () => void;
  onLogout: () => void;
  portfolioData: PortfolioData;
}

export default function AdminBar({ onOpenAdmin, onLogout, portfolioData }: AdminBarProps) {
  const downloadBackup = () => {
    const jsonStr = JSON.stringify(portfolioData, null, 2);
    const blob = new Blob([jsonStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `portfoy-yedek-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed top-16 left-0 right-0 z-30 bg-gradient-to-r from-emerald-950/90 via-slate-900/95 to-emerald-950/90 border-b border-emerald-500/30 backdrop-blur-md px-4 py-2 transition-all">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 text-emerald-400 font-mono font-medium">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>Yönetici Modu Aktif (Canlı Düzenleme Erişimi Açık)</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenAdmin}
            className="px-3 py-1.5 rounded-lg bg-emerald-500 text-slate-950 font-semibold hover:bg-emerald-400 transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>Yönetim Panelini Aç</span>
          </button>
          <button
            onClick={downloadBackup}
            className="px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 hover:text-white hover:bg-slate-700 transition-all flex items-center gap-1.5 cursor-pointer"
            title="Tüm portföy verilerini JSON formatında bilgisayarına yedekle"
          >
            <Download className="w-3.5 h-3.5 text-sky-400" />
            <span>Yedek İndir</span>
          </button>
          <button
            onClick={onLogout}
            className="px-2.5 py-1.5 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300 hover:bg-rose-500/20 transition-all flex items-center gap-1 cursor-pointer"
            title="Yönetici oturumunu kapat"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Çıkış</span>
          </button>
        </div>
      </div>
    </div>
  );
}
