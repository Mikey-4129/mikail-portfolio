"use client";

import React, { useState } from "react";
import { ArrowUpRight, BarChart2, Layers, Edit } from "lucide-react";
import { GithubIcon } from "@/components/Icons";
import { ProjectItem } from "@/data/initialData";
import ProjectModal from "./ProjectModal";

interface ProjectsProps {
  projects: ProjectItem[];
  isAdmin: boolean;
  onEditSection?: () => void;
}

export default function Projects({ projects, isAdmin, onEditSection }: ProjectsProps) {
  const [activeCategory, setActiveCategory] = useState<string>("Tümü");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const categories = [
    "Tümü",
    "Aviyonik & Gömülü",
    "Robotik & Otonom",
    "IoT & Savunma",
    "FEA & Analiz",
    "Yazılım",
  ];

  const filteredProjects =
    activeCategory === "Tümü"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 relative overflow-hidden border-t border-white/5 bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl space-y-4 mb-12 relative">
          {isAdmin && (
            <button
              onClick={onEditSection}
              className="absolute -top-6 right-0 text-xs px-2.5 py-1 rounded bg-slate-800 border border-emerald-500/40 text-emerald-400 flex items-center gap-1.5 hover:bg-slate-700 transition-all cursor-pointer"
            >
              <Edit className="w-3 h-3" />
              <span>Projeleri Düzenle</span>
            </button>
          )}
          <span className="text-xs font-semibold tracking-wider text-sky-400 uppercase font-mono">
            03 / Portföy Projeleri & Kanıtlar
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Uygulamalı Mühendislik Projeleri
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            Sadece teoride kalmayan; şeması, algoritması, simülasyonu ve fiziksel testleri yapılmış çalışan mekatronik sistemler.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                activeCategory === cat
                  ? "bg-sky-500 text-slate-950 font-bold shadow-md shadow-sky-500/20"
                  : "bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="p-7 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition-all flex flex-col justify-between space-y-6 shadow-xl group hover:shadow-sky-500/5"
            >
              <div className="space-y-4">
                {/* Header tags */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-slate-950 border border-slate-800 text-[11px] font-mono font-medium text-sky-400">
                      {project.category}
                    </span>
                    {project.featured && (
                      <span className="px-2.5 py-1 rounded-full bg-amber-950/80 border border-amber-800/80 text-[10px] font-mono font-semibold text-amber-400">
                        Öne Çıkan
                      </span>
                    )}
                  </div>
                  <Layers className="w-4 h-4 text-slate-500 group-hover:text-sky-400 transition-colors" />
                </div>

                {/* Title & Subtitle */}
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-sky-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-slate-400 font-medium mt-1">
                    {project.subtitle}
                  </p>
                </div>

                {/* Project Video or Image Banner if available */}
                {project.video ? (
                  <div className="relative w-full aspect-[16/10] sm:aspect-video rounded-xl overflow-hidden border border-slate-800 bg-[#070b14] flex items-center justify-center">
                    <video
                      src={project.video}
                      poster={project.image}
                      controls
                      muted
                      playsInline
                      preload="metadata"
                      className="w-full h-full object-contain bg-[#070b14]"
                    />
                  </div>
                ) : (
                  project.image && (
                    <div className="relative w-full aspect-[16/10] sm:aspect-video rounded-xl overflow-hidden border border-slate-800 bg-[#070b14] flex items-center justify-center group/img">
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        className="w-full h-full object-contain p-1.5 sm:p-2 filter drop-shadow-md group-hover:scale-[1.03] transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent pointer-events-none" />
                    </div>
                  )
                )}

                {/* Metrics */}
                {project.metrics && (
                  <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800 flex items-center gap-2 text-xs font-mono text-emerald-400">
                    <BarChart2 className="w-3.5 h-3.5 shrink-0" />
                    <span>{project.metrics}</span>
                  </div>
                )}

                {/* Summary */}
                <p className="text-xs text-slate-300 leading-relaxed">
                  {project.summary}
                </p>
              </div>

              {/* Footer Tools & Action Buttons */}
              <div className="space-y-4 pt-4 border-t border-slate-800/80">
                <div className="flex flex-wrap gap-1.5">
                  {project.tools.map((tool, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded bg-slate-950/80 border border-slate-800 text-[10px] font-mono text-slate-400"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between gap-3 pt-2">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="px-4 py-2 rounded-xl bg-slate-800 border border-slate-700/80 hover:bg-slate-700 text-xs font-bold text-white transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Projeyi İncele</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-sky-400" />
                  </button>

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 rounded-xl bg-slate-800 border border-slate-700/80 hover:bg-slate-700 text-slate-300 hover:text-white transition-all"
                      title="GitHub Reposunu Gör"
                    >
                      <GithubIcon className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detailed Project Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
