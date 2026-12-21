"use client";

import React from "react";
import { X, ExternalLink, CheckCircle2, Cpu, BarChart2 } from "lucide-react";
import { GithubIcon } from "@/components/Icons";
import { ProjectItem } from "@/data/initialData";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-6 sm:p-8 space-y-6">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer"
          aria-label="Kapat"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="space-y-3 pr-10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-sky-950/80 border border-sky-800/80 text-sky-400 text-xs font-mono font-semibold">
              {project.category}
            </span>
            {project.featured && (
              <span className="px-3 py-1 rounded-full bg-amber-950/80 border border-amber-800/80 text-amber-400 text-xs font-mono font-semibold">
                Öne Çıkan Proje
              </span>
            )}
          </div>

          <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {project.title}
          </h3>
          <p className="text-sm font-medium text-slate-300">
            {project.subtitle}
          </p>

          {project.metrics && (
            <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center gap-2.5 text-xs font-mono text-emerald-400">
              <BarChart2 className="w-4 h-4 shrink-0" />
              <span>{project.metrics}</span>
            </div>
          )}
        </div>

        {/* Simulation Video if available */}
        {project.video && (
          <div className="space-y-2 pt-1">
            <h4 className="font-semibold text-xs uppercase font-mono tracking-wider text-sky-400">
              Simülasyon Video Kaydı
            </h4>
            <div className="relative rounded-2xl overflow-hidden border border-slate-800 bg-[#060a12] shadow-xl p-1">
              <video
                src={project.video}
                poster={project.image}
                controls
                playsInline
                preload="metadata"
                className="w-full max-h-[420px] rounded-xl bg-[#060a12]"
              />
            </div>
          </div>
        )}

        {/* Project Proof Images / Gallery */}
        {project.gallery && project.gallery.length > 0 && (
          <div className="space-y-2 pt-1">
            <div
              className={`grid gap-4 ${
                project.gallery.length > 1
                  ? "grid-cols-1 sm:grid-cols-2"
                  : "grid-cols-1"
              }`}
            >
              {project.gallery.map((imgSrc, i) => (
                <div
                  key={i}
                  className="relative rounded-2xl overflow-hidden border border-slate-800 bg-[#060a12] group/gal shadow-xl flex items-center justify-center p-2"
                >
                  <img
                    src={imgSrc}
                    alt={`${project.title} Görsel ${i + 1}`}
                    loading="lazy"
                    className="w-full h-56 sm:h-72 object-contain filter drop-shadow-md group-hover/gal:scale-[1.02] transition-transform duration-500"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Project Description */}
        <div className="space-y-2 text-sm text-slate-300 leading-relaxed border-t border-slate-800 pt-4">
          <h4 className="font-semibold text-white text-xs uppercase font-mono tracking-wider text-sky-400">
            Mühendislik Özeti & Problem Tanımı
          </h4>
          <p>{project.description}</p>
        </div>

        {/* Architecture Details */}
        {project.architectureDetails && project.architectureDetails.length > 0 && (
          <div className="space-y-3 border-t border-slate-800 pt-4">
            <h4 className="font-semibold text-white text-xs uppercase font-mono tracking-wider text-sky-400 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-sky-400" />
              <span>Teknik Mimari & Uygulama Detayları</span>
            </h4>
            <div className="space-y-2.5">
              {project.architectureDetails.map((detail, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{detail}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tools */}
        <div className="space-y-2 border-t border-slate-800 pt-4">
          <h4 className="font-semibold text-white text-xs uppercase font-mono tracking-wider text-slate-400">
            Kullanılan Teknolojiler & Donanımlar
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.tools.map((tool, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 rounded-lg bg-slate-800/90 border border-slate-700 text-xs font-mono text-sky-300"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-slate-800">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white hover:bg-slate-700 transition-all text-xs font-semibold flex items-center gap-2"
            >
              <GithubIcon className="w-4 h-4" />
              <span>GitHub Reposunu Aç</span>
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2.5 rounded-xl bg-sky-500 text-slate-950 hover:bg-sky-400 transition-all text-xs font-bold flex items-center gap-2"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Canlı Önizleme</span>
            </a>
          )}
          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl bg-slate-800/60 border border-slate-700 text-slate-300 hover:text-white transition-all text-xs font-medium cursor-pointer"
          >
            Kapat
          </button>
        </div>
      </div>
    </div>
  );
}
