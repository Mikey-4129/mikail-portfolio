"use client";

import React, { useState } from "react";
import {
  Cpu,
  Bot,
  Factory,
  Code,
  Radio,
  Layers,
  Sliders,
  Compass,
  CircuitBoard,
  CheckCircle,
  Clock,
  Edit,
} from "lucide-react";
import { SkillItem } from "@/data/initialData";

interface SkillsProps {
  skills: SkillItem[];
  isAdmin: boolean;
  onEditSection?: () => void;
}

export default function Skills({ skills, isAdmin, onEditSection }: SkillsProps) {
  const [activeTab, setActiveTab] = useState<string>("Tümü");

  const categories = [
    "Tümü",
    "Gömülü Donanım & Aviyonik",
    "Sistem & Kontrol",
    "CAD / CAM & FEA Analiz",
    "Haberleşme & Yazılım",
  ];

  const filteredSkills =
    activeTab === "Tümü"
      ? skills
      : skills.filter((s) => s.category === activeTab);

  const getSkillIcon = (iconName: string) => {
    switch (iconName.toLowerCase()) {
      case "cpu":
        return <Cpu className="w-5 h-5 text-sky-400" />;
      case "radio":
        return <Radio className="w-5 h-5 text-sky-400" />;
      case "layers":
        return <Layers className="w-5 h-5 text-indigo-400" />;
      case "bot":
        return <Bot className="w-5 h-5 text-indigo-400" />;
      case "sliders":
        return <Sliders className="w-5 h-5 text-sky-400" />;
      case "factory":
        return <Factory className="w-5 h-5 text-emerald-400" />;
      case "compass":
        return <Compass className="w-5 h-5 text-amber-400" />;
      case "code":
        return <Code className="w-5 h-5 text-sky-400" />;
      case "circuitboard":
        return <CircuitBoard className="w-5 h-5 text-emerald-400" />;
      default:
        return <CheckCircle className="w-5 h-5 text-sky-400" />;
    }
  };

  const getLevelBadgeClass = (level: string) => {
    switch (level) {
      case "Ana Uzmanlık":
        return "bg-sky-950/70 text-sky-400 border-sky-800/60";
      case "İleri Düzey":
        return "bg-emerald-950/70 text-emerald-400 border-emerald-800/60";
      case "Uygulamalı":
        return "bg-indigo-950/70 text-indigo-400 border-indigo-800/60";
      default:
        return "bg-slate-800 text-slate-300 border-slate-700";
    }
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl space-y-4 mb-12 relative">
          {isAdmin && (
            <button
              onClick={onEditSection}
              className="absolute -top-6 right-0 text-xs px-2.5 py-1 rounded bg-slate-800 border border-emerald-500/40 text-emerald-400 flex items-center gap-1.5 hover:bg-slate-700 transition-all cursor-pointer"
            >
              <Edit className="w-3 h-3" />
              <span>Yetenekleri Düzenle</span>
            </button>
          )}
          <span className="text-xs font-semibold tracking-wider text-sky-400 uppercase font-mono">
            02 / Mekatronik & Mühendislik Becerileri
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Yetkinlikler & Araç Setim
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            Teorik mekatronik temellerini alt seviye mikrodenetleyiciler, simülasyon araçları ve endüstriyel otomasyon donanımları üzerinde uygulayarak pekiştirdiğim teknik yeteneklerim.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                activeTab === cat
                  ? "bg-sky-500 text-slate-950 font-bold shadow-md shadow-sky-500/20"
                  : "bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill) => (
            <div
              key={skill.id}
              className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 hover:bg-slate-850 transition-all flex flex-col justify-between space-y-4 shadow-lg group hover:shadow-sky-500/5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="p-2.5 rounded-xl bg-slate-800/90 border border-slate-700/60 group-hover:scale-105 transition-transform">
                    {getSkillIcon(skill.icon)}
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-full border text-[11px] font-mono font-semibold flex items-center gap-1 ${getLevelBadgeClass(
                      skill.level
                    )}`}
                  >
                    <Clock className="w-3 h-3" />
                    <span>{skill.level}</span>
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-bold text-white group-hover:text-sky-300 transition-colors">
                    {skill.name}
                  </h3>
                  <span className="text-[11px] font-mono text-slate-400">
                    {skill.category}
                  </span>
                </div>

                <p className="text-xs text-slate-400 leading-relaxed">
                  {skill.description}
                </p>
              </div>

              {/* Tags */}
              <div className="pt-3 border-t border-slate-800/80 flex flex-wrap gap-1.5">
                {skill.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-0.5 rounded bg-slate-950/70 border border-slate-800 text-[11px] font-mono text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
