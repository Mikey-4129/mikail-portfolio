"use client";

import React, { useState } from "react";
import {
  X,
  FileText,
  User,
  GraduationCap,
  Briefcase,
  Layers,
  Cpu,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  Award,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";
import { PortfolioData } from "@/data/initialData";

interface PortfolioSummaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: PortfolioData;
  isDark?: boolean;
}

type TabType = "ozet" | "deneyim" | "projeler" | "yetenekler" | "egitim";

export default function PortfolioSummaryModal({
  isOpen,
  onClose,
  data,
  isDark = true,
}: PortfolioSummaryModalProps) {
  const [activeTab, setActiveTab] = useState<TabType>("ozet");

  if (!isOpen) return null;

  const { profile, education, stats, experiences, projects, skills, certifications } = data;

  const tabs: { id: TabType; label: string; icon: React.ReactNode }[] = [
    { id: "ozet", label: "Genel Özet", icon: <User className="w-3.5 h-3.5" /> },
    { id: "projeler", label: "Projeler", icon: <Layers className="w-3.5 h-3.5" /> },
    { id: "deneyim", label: "Deneyimler", icon: <Briefcase className="w-3.5 h-3.5" /> },
    { id: "yetenekler", label: "Yetenekler", icon: <Cpu className="w-3.5 h-3.5" /> },
    { id: "egitim", label: "Eğitim & Sertifika", icon: <GraduationCap className="w-3.5 h-3.5" /> },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-md animate-fadeIn">
      {/* Modal Dialog Card */}
      <div
        className={`relative w-full max-w-4xl max-h-[92vh] flex flex-col rounded-2xl shadow-2xl overflow-hidden border transition-colors ${
          isDark
            ? "bg-[#0b0f19] border-slate-800 text-slate-100"
            : "bg-[#ffffff] border-slate-200 text-slate-800 shadow-slate-300/50"
        }`}
      >
        {/* Top Header Bar */}
        <div
          className={`flex items-center justify-between px-6 py-4 border-b shrink-0 ${
            isDark
              ? "bg-slate-900/60 border-slate-800/80"
              : "bg-white border-slate-200"
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-600 p-[1px]">
              <div
                className={`w-full h-full rounded-[11px] flex items-center justify-center font-mono font-bold text-xs ${
                  isDark
                    ? "bg-slate-950 text-sky-400"
                    : "bg-white text-sky-600 border border-slate-100"
                }`}
              >
                {profile.initials || "MG"}
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3
                  className={`text-base font-bold tracking-tight ${
                    isDark ? "text-white" : "text-slate-900"
                  }`}
                >
                  {profile.name}
                </h3>
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-mono border ${
                    isDark
                      ? "bg-sky-950/70 border-sky-800/60 text-sky-400"
                      : "bg-sky-50 border-sky-200 text-sky-700"
                  }`}
                >
                  Mühendislik Portföyü
                </span>
              </div>
              <p
                className={`text-xs truncate max-w-md ${
                  isDark ? "text-slate-400" : "text-slate-500"
                }`}
              >
                {profile.targetRole || profile.title}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={profile.cvUrl || "/Mikail_CV.pdf"}
              download
              className="px-3 py-1.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-white text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm shadow-sky-500/20"
            >
              <FileText className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">CV İndir</span>
            </a>
            <button
              onClick={onClose}
              className={`p-1.5 rounded-lg transition-colors cursor-pointer border ${
                isDark
                  ? "bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white border-slate-700"
                  : "bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 border-slate-200"
              }`}
              aria-label="Kapat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div
          className={`flex items-center gap-1.5 px-6 py-2.5 border-b overflow-x-auto shrink-0 ${
            isDark
              ? "bg-slate-950/50 border-slate-800/60"
              : "bg-white border-slate-200"
          }`}
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                activeTab === tab.id
                  ? isDark
                    ? "bg-sky-500 text-slate-950 font-bold shadow-md shadow-sky-500/20"
                    : "bg-sky-600 text-white font-bold shadow-md shadow-sky-600/20"
                  : isDark
                  ? "bg-slate-900/60 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800/50"
                  : "bg-slate-50 text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200"
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Modal Scrollable Body */}
        <div
          className={`p-6 overflow-y-auto space-y-6 flex-1 text-xs ${
            isDark ? "bg-[#090d16]" : "bg-[#f8fafc]"
          }`}
        >
          {/* TAB 1: GENEL ÖZET */}
          {activeTab === "ozet" && (
            <div className="space-y-6">
              {/* Header profile summary card */}
              <div
                className={`p-5 rounded-xl border space-y-3 shadow-sm ${
                  isDark
                    ? "bg-slate-900/70 border-slate-800 text-slate-300"
                    : "bg-white border-slate-200 text-slate-700"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`text-xs font-mono font-semibold flex items-center gap-1.5 ${
                      isDark ? "text-emerald-400" : "text-emerald-600"
                    }`}
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>{profile.verifiedBadge}</span>
                  </span>
                  <span
                    className={`text-[11px] font-mono ${
                      isDark ? "text-slate-400" : "text-slate-500"
                    }`}
                  >
                    {profile.graduationInfo}
                  </span>
                </div>
                <p className="text-xs sm:text-sm leading-relaxed">{profile.bio}</p>
                <div
                  className={`pt-2 flex flex-wrap items-center gap-4 text-[11px] border-t ${
                    isDark
                      ? "text-slate-400 border-slate-800/80"
                      : "text-slate-500 border-slate-100"
                  }`}
                >
                  <span className="flex items-center gap-1">
                    <MapPin
                      className={`w-3.5 h-3.5 ${
                        isDark ? "text-sky-400" : "text-sky-600"
                      }`}
                    />
                    <span>{profile.location}</span>
                  </span>
                  <a
                    href={`mailto:${profile.email}`}
                    className={`flex items-center gap-1 hover:underline ${
                      isDark ? "text-sky-400" : "text-sky-600"
                    }`}
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>{profile.email}</span>
                  </a>
                  {profile.phone && (
                    <span className="flex items-center gap-1">
                      <Phone className="w-3.5 h-3.5" />
                      <span>{profile.phone}</span>
                    </span>
                  )}
                </div>
              </div>

              {/* Stats overview */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {stats.map((st) => (
                  <div
                    key={st.id}
                    className={`p-3.5 rounded-xl border space-y-1 shadow-sm ${
                      isDark
                        ? "bg-slate-900/50 border-slate-800/90"
                        : "bg-white border-slate-200"
                    }`}
                  >
                    <div
                      className={`text-lg font-bold font-mono ${
                        isDark ? "text-sky-400" : "text-sky-600"
                      }`}
                    >
                      {st.value}
                    </div>
                    <div
                      className={`text-[11px] font-medium ${
                        isDark ? "text-slate-300" : "text-slate-800"
                      }`}
                    >
                      {st.label}
                    </div>
                    {st.subtext && (
                      <div
                        className={`text-[10px] ${
                          isDark ? "text-slate-500" : "text-slate-400"
                        }`}
                      >
                        {st.subtext}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Quick links to profiles */}
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className={`px-4 py-2.5 rounded-xl border font-medium text-xs flex items-center gap-2 transition-all shadow-sm ${
                    isDark
                      ? "bg-slate-900 border-slate-800 text-white hover:border-slate-700 hover:bg-slate-800"
                      : "bg-white border-slate-200 text-slate-800 hover:border-sky-300 hover:bg-slate-50"
                  }`}
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>
                    GitHub Profilim ({profile.github.replace("https://github.com/", "@")})
                  </span>
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className={`px-4 py-2.5 rounded-xl border font-medium text-xs flex items-center gap-2 transition-all shadow-sm ${
                    isDark
                      ? "bg-sky-950/70 border-sky-800/60 text-sky-300 hover:bg-sky-900/60"
                      : "bg-sky-50 border-sky-200 text-sky-700 hover:bg-sky-100"
                  }`}
                >
                  <LinkedinIcon className="w-4 h-4" />
                  <span>LinkedIn Profilim</span>
                  <ExternalLink className="w-3 h-3 text-sky-500" />
                </a>
              </div>
            </div>
          )}

          {/* TAB 2: PROJELER */}
          {activeTab === "projeler" && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {projects.map((proj) => (
                  <div
                    key={proj.id}
                    className={`p-5 rounded-2xl border space-y-3.5 flex flex-col justify-between shadow-sm ${
                      isDark
                        ? "bg-slate-900/70 border-slate-800"
                        : "bg-white border-slate-200"
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`px-2.5 py-1 rounded-md text-[10px] font-mono border ${
                            isDark
                              ? "bg-slate-950 border-slate-800 text-sky-400"
                              : "bg-slate-100 border-slate-200 text-sky-700"
                          }`}
                        >
                          {proj.category}
                        </span>
                        {proj.metrics && (
                          <span
                            className={`text-[10px] font-mono truncate max-w-[170px] ${
                              isDark ? "text-emerald-400" : "text-emerald-600 font-semibold"
                            }`}
                          >
                            {proj.metrics}
                          </span>
                        )}
                      </div>
                      <h4
                        className={`font-bold text-sm ${
                          isDark ? "text-white" : "text-slate-900"
                        }`}
                      >
                        {proj.title}
                      </h4>
                      <p
                        className={`text-xs leading-relaxed line-clamp-3 ${
                          isDark ? "text-slate-400" : "text-slate-600"
                        }`}
                      >
                        {proj.summary}
                      </p>
                    </div>

                    <div
                      className={`pt-3 border-t flex items-center justify-between gap-2 ${
                        isDark ? "border-slate-800/80" : "border-slate-100"
                      }`}
                    >
                      <div className="flex flex-wrap gap-1">
                        {proj.tools.slice(0, 3).map((t, idx) => (
                          <span
                            key={idx}
                            className={`px-2 py-0.5 rounded text-[10px] font-mono border ${
                              isDark
                                ? "bg-slate-950 border-slate-800 text-slate-400"
                                : "bg-slate-100 border-slate-200 text-slate-700"
                            }`}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                      {proj.githubUrl && (
                        <a
                          href={proj.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className={`text-[11px] font-semibold flex items-center gap-1 shrink-0 hover:underline ${
                            isDark ? "text-sky-400" : "text-sky-600"
                          }`}
                        >
                          <span>Repo</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: DENEYİMLER */}
          {activeTab === "deneyim" && (
            <div className="space-y-4">
              {experiences.map((exp) => (
                <div
                  key={exp.id}
                  className={`p-5 rounded-2xl border space-y-3 shadow-sm ${
                    isDark
                      ? "bg-slate-900/70 border-slate-800"
                      : "bg-white border-slate-200"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h4
                        className={`text-sm font-bold ${
                          isDark ? "text-white" : "text-slate-900"
                        }`}
                      >
                        {exp.role}
                      </h4>
                      <span
                        className={`text-xs font-semibold ${
                          isDark ? "text-sky-400" : "text-sky-600"
                        }`}
                      >
                        {exp.company}
                      </span>
                    </div>
                    <div className="text-right">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-mono border ${
                          isDark
                            ? "bg-slate-950 border-slate-800 text-slate-400"
                            : "bg-slate-100 border-slate-200 text-slate-700"
                        }`}
                      >
                        {exp.period}
                      </span>
                      <div
                        className={`text-[10px] mt-0.5 ${
                          isDark ? "text-slate-500" : "text-slate-400"
                        }`}
                      >
                        {exp.location}
                      </div>
                    </div>
                  </div>
                  <p
                    className={`text-xs leading-relaxed ${
                      isDark ? "text-slate-300" : "text-slate-700"
                    }`}
                  >
                    {exp.description}
                  </p>
                  {exp.highlights && exp.highlights.length > 0 && (
                    <div className="space-y-1.5 pt-1">
                      {exp.highlights.map((h, i) => (
                        <div
                          key={i}
                          className={`flex items-start gap-1.5 text-[11px] leading-relaxed ${
                            isDark ? "text-slate-400" : "text-slate-600"
                          }`}
                        >
                          <ChevronRight
                            className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                              isDark ? "text-sky-400" : "text-sky-600"
                            }`}
                          />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* TAB 4: YETENEKLER */}
          {activeTab === "yetenekler" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {skills.map((sk) => (
                <div
                  key={sk.id}
                  className={`p-4 rounded-xl border space-y-2 shadow-sm ${
                    isDark
                      ? "bg-slate-900/60 border-slate-800"
                      : "bg-white border-slate-200"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-bold text-xs ${
                        isDark ? "text-white" : "text-slate-900"
                      }`}
                    >
                      {sk.name}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-mono border ${
                        isDark
                          ? "bg-slate-950 border-slate-800 text-sky-400"
                          : "bg-slate-100 border-slate-200 text-sky-700"
                      }`}
                    >
                      {sk.level}
                    </span>
                  </div>
                  <p
                    className={`text-[11px] leading-relaxed ${
                      isDark ? "text-slate-400" : "text-slate-600"
                    }`}
                  >
                    {sk.description}
                  </p>
                  <div className="flex flex-wrap gap-1 pt-1">
                    {sk.tags.map((t, idx) => (
                      <span
                        key={idx}
                        className={`px-2 py-0.5 rounded text-[10px] font-mono border ${
                          isDark
                            ? "bg-slate-950 border-slate-800 text-slate-400"
                            : "bg-slate-100 border-slate-200 text-slate-700"
                        }`}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 5: EĞİTİM & SERTİFİKALAR */}
          {activeTab === "egitim" && (
            <div className="space-y-6">
              {/* Education */}
              <div className="space-y-3">
                <h4
                  className={`text-xs font-mono font-bold uppercase tracking-wider ${
                    isDark ? "text-sky-400" : "text-sky-700"
                  }`}
                >
                  Eğitim Bilgisi
                </h4>
                {education.map((edu) => (
                  <div
                    key={edu.id}
                    className={`p-4 rounded-xl border space-y-1.5 shadow-sm ${
                      isDark
                        ? "bg-slate-900/70 border-slate-800"
                        : "bg-white border-slate-200"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`text-sm font-bold ${
                          isDark ? "text-white" : "text-slate-900"
                        }`}
                      >
                        {edu.degree}
                      </span>
                      <span
                        className={`text-xs font-mono ${
                          isDark ? "text-slate-400" : "text-slate-500"
                        }`}
                      >
                        {edu.period}
                      </span>
                    </div>
                    <div
                      className={`text-xs font-semibold ${
                        isDark ? "text-sky-400" : "text-sky-600"
                      }`}
                    >
                      {edu.school}
                    </div>
                    <p
                      className={`text-xs pt-1 leading-relaxed ${
                        isDark ? "text-slate-300" : "text-slate-700"
                      }`}
                    >
                      {edu.details}
                    </p>
                  </div>
                ))}
              </div>

              {/* Certifications */}
              <div className="space-y-3">
                <h4
                  className={`text-xs font-mono font-bold uppercase tracking-wider ${
                    isDark ? "text-sky-400" : "text-sky-700"
                  }`}
                >
                  Sertifikalar ve Ödüller
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {certifications.map((cert) => (
                    <div
                      key={cert.id}
                      className={`p-3.5 rounded-xl border space-y-1 shadow-sm ${
                        isDark
                          ? "bg-slate-900/70 border-slate-800"
                          : "bg-white border-slate-200"
                      }`}
                    >
                      <div className="flex items-center gap-1.5 text-xs font-bold">
                        <Award
                          className={`w-3.5 h-3.5 shrink-0 ${
                            isDark ? "text-amber-400" : "text-amber-600"
                          }`}
                        />
                        <span className={isDark ? "text-white" : "text-slate-900"}>
                          {cert.title}
                        </span>
                      </div>
                      <div
                        className={`text-[11px] ${
                          isDark ? "text-slate-400" : "text-slate-500"
                        }`}
                      >
                        {cert.issuer} • {cert.date}
                      </div>
                      {cert.verificationNo && (
                        <div
                          className={`text-[10px] font-mono pt-0.5 ${
                            isDark ? "text-emerald-400" : "text-emerald-600 font-semibold"
                          }`}
                        >
                          Doğrulama: {cert.verificationNo}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div
          className={`px-6 py-3.5 border-t flex items-center justify-between text-xs shrink-0 ${
            isDark
              ? "bg-slate-950/80 border-slate-800/80 text-slate-400"
              : "bg-white border-slate-200 text-slate-600"
          }`}
        >
          <span className="font-mono text-[11px]">
            {profile.name} • {profile.location}
          </span>
          <button
            onClick={onClose}
            className={`px-4 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
              isDark
                ? "bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700/50"
                : "bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-300"
            }`}
          >
            Kapat
          </button>
        </div>
      </div>
    </div>
  );
}
