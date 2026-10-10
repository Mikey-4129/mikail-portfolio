"use client";

import React, { useState } from "react";
import {
  X,
  Lock,
  Save,
  Plus,
  Trash2,
  Key,
  Database,
  Layers,
  Award,
  Briefcase,
  User,
  GraduationCap,
  Download,
  Upload,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import {
  PortfolioData,
  ProjectItem,
  SkillItem,
  ExperienceItem,
  StatItem,
} from "@/data/initialData";

interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  isAdmin: boolean;
  portfolioData: PortfolioData;
  onSaveData: (newData: PortfolioData) => Promise<{ success: boolean; message?: string } | boolean>;
  onLoginSuccess: (pin: string) => void;
  adminPin: string;
}

export default function AdminModal({
  isOpen,
  onClose,
  isAdmin,
  portfolioData,
  onSaveData,
  onLoginSuccess,
  adminPin,
}: AdminModalProps) {
  // Login form state
  const [pinInput, setPinInput] = useState("");
  const [loginError, setLoginError] = useState("");
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Active Tab inside CMS
  const [activeTab, setActiveTab] = useState<
    "profile" | "projects" | "skills" | "experience" | "stats" | "security"
  >("profile");

  // Local draft of portfolio data
  const [draftData, setDraftData] = useState<PortfolioData>(portfolioData);
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  // Sync draft data when modal opens
  React.useEffect(() => {
    if (isOpen) {
      setDraftData(portfolioData);
      setSaveStatus("idle");
    }
  }, [isOpen, portfolioData]);

  if (!isOpen) return null;

  // Handle Login submission
  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggingIn(true);
    setLoginError("");

    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: pinInput }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        onLoginSuccess(pinInput);
        setPinInput("");
      } else {
        setLoginError(data.message || "Hatalı Admin PIN!");
      }
    } catch (err) {
      setLoginError("Sunucu bağlantı hatası oluştu.");
    } finally {
      setIsLoggingIn(false);
    }
  };

  // Handle saving changes
  const handleSave = async () => {
    setSaveStatus("saving");
    setStatusMessage("Kayıt yapılıyor...");
    const res = await onSaveData(draftData);
    const isSuccess = typeof res === "boolean" ? res : res.success;
    const msg = typeof res === "object" && res.message ? res.message : "";

    if (isSuccess) {
      setSaveStatus("success");
      setStatusMessage(msg || "Tüm değişiklikler başarıyla kalıcı olarak kaydedildi!");
      setTimeout(() => setSaveStatus("idle"), 3500);
    } else {
      setSaveStatus("error");
      setStatusMessage(msg || "Kayıt sırasında bir hata oluştu.");
    }
  };

  // Helper methods for projects
  const addProject = () => {
    const newProj: ProjectItem = {
      id: `proj-${Date.now()}`,
      title: "Yeni Aviyonik / Mekatronik Projesi",
      subtitle: "Proje Alt Başlığı & Özet",
      category: "Aviyonik & Gömülü",
      summary: "Projenin 1-2 cümlelik kısa tanıtımı.",
      description: "Projenin ayrıntılı açıklaması, çözülen problemler ve mimarisi.",
      featured: false,
      metrics: "Ölçüm veya Performans Metriği",
      tools: ["STM32", "C++"],
      githubUrl: "https://github.com",
      architectureDetails: [
        "Donanım ve yazılım katmanının mimari detayı.",
        "Uygulanan filtre veya algoritma adımı."
      ],
    };
    setDraftData({
      ...draftData,
      projects: [newProj, ...draftData.projects],
    });
  };

  const removeProject = (id: string) => {
    setDraftData({
      ...draftData,
      projects: draftData.projects.filter((p) => p.id !== id),
    });
  };

  const updateProject = (id: string, field: keyof ProjectItem, value: unknown) => {
    setDraftData({
      ...draftData,
      projects: draftData.projects.map((p) =>
        p.id === id ? { ...p, [field]: value } : p
      ),
    });
  };

  // Helper methods for skills
  const addSkill = () => {
    const newSkill: SkillItem = {
      id: `sk-${Date.now()}`,
      name: "Yeni Yetenek",
      category: "Gömülü Donanım & Aviyonik",
      level: "Ana Uzmanlık",
      description: "Bu yetenekle ilgili açıklama.",
      icon: "Cpu",
      tags: ["Etiket 1", "Etiket 2"],
    };
    setDraftData({
      ...draftData,
      skills: [...draftData.skills, newSkill],
    });
  };

  const removeSkill = (id: string) => {
    setDraftData({
      ...draftData,
      skills: draftData.skills.filter((s) => s.id !== id),
    });
  };

  const updateSkill = (id: string, field: keyof SkillItem, value: unknown) => {
    setDraftData({
      ...draftData,
      skills: draftData.skills.map((s) =>
        s.id === id ? { ...s, [field]: value } : pSkill(s, field, value)
      ),
    });
  };

  const pSkill = (s: SkillItem, field: keyof SkillItem, value: unknown) => {
    return { ...s, [field]: value };
  };

  // Helper methods for experiences
  const addExperience = () => {
    const newExp: ExperienceItem = {
      id: `exp-${Date.now()}`,
      role: "Yeni Rol / Pozisyon",
      company: "Şirket / Kurum Adı",
      period: "2025 — Günümüz",
      type: "İş Deneyimi",
      location: "Türkiye",
      description: "Pozisyonda yürütülen çalışmaların özeti.",
      highlights: ["Başarılan veya tamamlanan 1. görev", "Tamamlanan 2. görev"],
      skills: ["C++", "STM32"],
    };
    setDraftData({
      ...draftData,
      experiences: [newExp, ...draftData.experiences],
    });
  };

  const removeExperience = (id: string) => {
    setDraftData({
      ...draftData,
      experiences: draftData.experiences.filter((e) => e.id !== id),
    });
  };

  const updateExperience = (id: string, field: keyof ExperienceItem, value: unknown) => {
    setDraftData({
      ...draftData,
      experiences: draftData.experiences.map((e) =>
        e.id === id ? { ...e, [field]: value } : e
      ),
    });
  };

  // Export / Import JSON
  const handleExportBackup = () => {
    const jsonStr = JSON.stringify(draftData, null, 2);
    const blob = new Blob([jsonStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `portfoy-yedek-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const imported = JSON.parse(event.target?.result as string);
        if (imported.profile && imported.skills && imported.projects) {
          setDraftData(imported);
          alert("Yedek JSON başarıyla yüklendi! Lütfen 'Değişiklikleri Canlı Kaydet' butonuna basarak onaylayın.");
        } else {
          alert("Geçersiz portföy JSON formatı.");
        }
      } catch (err) {
        alert("Dosya okunurken JSON hatası oluştu.");
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-5xl h-[92vh] bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Modal Top Bar */}
        <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <span>Portföy Yönetim Paneli (CMS)</span>
                {isAdmin && (
                  <span className="px-2 py-0.5 rounded bg-emerald-950 border border-emerald-800 text-[10px] text-emerald-400 font-mono">
                    Canlı Düzenleme Açık
                  </span>
                )}
              </h2>
              <p className="text-xs text-slate-400">
                {isAdmin
                  ? "Bilgileri buradan dilediğin gibi düzenle, yeni proje ve deneyim ekle."
                  : "Yönetici moduna geçmek için şifrenizi girin."}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {isAdmin && (
              <button
                onClick={handleSave}
                disabled={saveStatus === "saving"}
                className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer shadow-md shadow-emerald-500/20"
              >
                <Save className="w-3.5 h-3.5" />
                <span>{saveStatus === "saving" ? "Kaydediliyor..." : "Değişiklikleri Canlı Kaydet"}</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Status Toast Bar */}
        {saveStatus === "success" && (
          <div className="bg-emerald-950/90 border-b border-emerald-500/40 px-6 py-2.5 flex items-center gap-2 text-xs font-medium text-emerald-300">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{statusMessage}</span>
          </div>
        )}
        {saveStatus === "error" && (
          <div className="bg-rose-950/90 border-b border-rose-500/40 px-6 py-2.5 flex items-center gap-2 text-xs font-medium text-rose-300">
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
            <span>{statusMessage}</span>
          </div>
        )}

        {/* Content Body */}
        {!isAdmin ? (
          /* LOGIN SCREEN */
          <div className="flex-1 flex items-center justify-center p-6">
            <div className="w-full max-w-md p-8 rounded-2xl bg-slate-950 border border-slate-800 text-center space-y-6 shadow-xl">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-tr from-sky-500 to-emerald-500 p-[1px]">
                <div className="w-full h-full bg-slate-900 rounded-[15px] flex items-center justify-center">
                  <Key className="w-7 h-7 text-sky-400" />
                </div>
              </div>

              <div className="space-y-1">
                <h3 className="text-xl font-bold text-white">Yönetici Girişi</h3>
                <p className="text-xs text-slate-400">
                  Portföy içeriğini ve projeleri düzenlemek için yetkili şifrenizi girin.
                </p>
              </div>

              {loginError && (
                <div className="p-3 rounded-xl bg-rose-950/60 border border-rose-800/80 text-xs text-rose-300 flex items-center justify-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{loginError}</span>
                </div>
              )}

              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div className="space-y-1 text-left">
                  <label className="text-xs font-mono text-slate-400">
                    Admin PIN / Şifre
                  </label>
                  <input
                    type="password"
                    required
                    placeholder="Şifrenizi girin..."
                    value={pinInput}
                    onChange={(e) => setPinInput(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 focus:border-sky-500 focus:outline-none text-white text-sm"
                    autoFocus
                  />
                </div>

                <button
                  type="submit"
                  disabled={isLoggingIn}
                  className="w-full py-3.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs uppercase tracking-wider transition-all cursor-pointer shadow-lg shadow-sky-500/20"
                >
                  {isLoggingIn ? "Doğrulanıyor..." : "Giriş Yap ve Düzenleme Modunu Aç"}
                </button>
              </form>
            </div>
          </div>
        ) : (
          /* AUTHENTICATED CMS DASHBOARD */
          <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
            {/* Left Tabs Sidebar */}
            <div className="w-full md:w-56 bg-slate-950/60 border-b md:border-b-0 md:border-r border-slate-800 p-3 flex md:flex-col gap-1.5 overflow-x-auto md:overflow-x-visible">
              <button
                onClick={() => setActiveTab("profile")}
                className={`w-full px-3 py-2.5 rounded-xl text-xs font-medium flex items-center gap-2.5 transition-all text-left cursor-pointer whitespace-nowrap ${
                  activeTab === "profile"
                    ? "bg-sky-500/15 text-sky-400 border border-sky-500/30 font-bold"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <User className="w-4 h-4" />
                <span>Profil & Hero</span>
              </button>

              <button
                onClick={() => setActiveTab("projects")}
                className={`w-full px-3 py-2.5 rounded-xl text-xs font-medium flex items-center gap-2.5 transition-all text-left cursor-pointer whitespace-nowrap ${
                  activeTab === "projects"
                    ? "bg-sky-500/15 text-sky-400 border border-sky-500/30 font-bold"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <Layers className="w-4 h-4" />
                <span>Projeler ({draftData.projects.length})</span>
              </button>

              <button
                onClick={() => setActiveTab("skills")}
                className={`w-full px-3 py-2.5 rounded-xl text-xs font-medium flex items-center gap-2.5 transition-all text-left cursor-pointer whitespace-nowrap ${
                  activeTab === "skills"
                    ? "bg-sky-500/15 text-sky-400 border border-sky-500/30 font-bold"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <Award className="w-4 h-4" />
                <span>Yetenekler ({draftData.skills.length})</span>
              </button>

              <button
                onClick={() => setActiveTab("experience")}
                className={`w-full px-3 py-2.5 rounded-xl text-xs font-medium flex items-center gap-2.5 transition-all text-left cursor-pointer whitespace-nowrap ${
                  activeTab === "experience"
                    ? "bg-sky-500/15 text-sky-400 border border-sky-500/30 font-bold"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <Briefcase className="w-4 h-4" />
                <span>Deneyimler ({draftData.experiences.length})</span>
              </button>

              <button
                onClick={() => setActiveTab("stats")}
                className={`w-full px-3 py-2.5 rounded-xl text-xs font-medium flex items-center gap-2.5 transition-all text-left cursor-pointer whitespace-nowrap ${
                  activeTab === "stats"
                    ? "bg-sky-500/15 text-sky-400 border border-sky-500/30 font-bold"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <GraduationCap className="w-4 h-4" />
                <span>Eğitim & İstatistikler</span>
              </button>

              <button
                onClick={() => setActiveTab("security")}
                className={`w-full px-3 py-2.5 rounded-xl text-xs font-medium flex items-center gap-2.5 transition-all text-left cursor-pointer whitespace-nowrap ${
                  activeTab === "security"
                    ? "bg-sky-500/15 text-sky-400 border border-sky-500/30 font-bold"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <Database className="w-4 h-4" />
                <span>Yedek & Şifre</span>
              </button>
            </div>

            {/* Right Tab Content Container */}
            <div className="flex-1 p-6 overflow-y-auto space-y-6">
              {/* TAB 1: PROFILE & HERO */}
              {activeTab === "profile" && (
                <div className="space-y-6 max-w-3xl">
                  <h3 className="text-base font-bold text-white border-b border-slate-800 pb-2">
                    Kişisel Bilgiler & Hero Alanı
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-mono text-slate-400">Ad Soyad</label>
                      <input
                        type="text"
                        value={draftData.profile.name}
                        onChange={(e) =>
                          setDraftData({
                            ...draftData,
                            profile: { ...draftData.profile, name: e.target.value },
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:border-sky-500 focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-mono text-slate-400">Logo Baş Harfleri (İnisiyaller)</label>
                      <input
                        type="text"
                        value={draftData.profile.initials}
                        onChange={(e) =>
                          setDraftData({
                            ...draftData,
                            profile: { ...draftData.profile, initials: e.target.value },
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:border-sky-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-mono text-slate-400">Ana Unvan / Başlık</label>
                      <input
                        type="text"
                        value={draftData.profile.title}
                        onChange={(e) =>
                          setDraftData({
                            ...draftData,
                            profile: { ...draftData.profile, title: e.target.value },
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:border-sky-500 focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-mono text-slate-400">Hedef Pozisyon / Rol</label>
                      <input
                        type="text"
                        value={draftData.profile.targetRole}
                        onChange={(e) =>
                          setDraftData({
                            ...draftData,
                            profile: { ...draftData.profile, targetRole: e.target.value },
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:border-sky-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-mono text-slate-400">Hero Durum Hapı</label>
                      <input
                        type="text"
                        value={draftData.profile.heroBadge}
                        onChange={(e) =>
                          setDraftData({
                            ...draftData,
                            profile: { ...draftData.profile, heroBadge: e.target.value },
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:border-sky-500 focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-mono text-slate-400">Mezuniyet Bilgisi</label>
                      <input
                        type="text"
                        value={draftData.profile.graduationInfo}
                        onChange={(e) =>
                          setDraftData({
                            ...draftData,
                            profile: { ...draftData.profile, graduationInfo: e.target.value },
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:border-sky-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono text-slate-400">Konum & Çalışma Modeli</label>
                    <input
                      type="text"
                      value={draftData.profile.location}
                      onChange={(e) =>
                        setDraftData({
                          ...draftData,
                          profile: { ...draftData.profile, location: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:border-sky-500 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono text-slate-400">Biyografi (Hero Açıklaması)</label>
                    <textarea
                      rows={3}
                      value={draftData.profile.bio}
                      onChange={(e) =>
                        setDraftData({
                          ...draftData,
                          profile: { ...draftData.profile, bio: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:border-sky-500 focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-mono text-slate-400">E-Posta</label>
                      <input
                        type="email"
                        value={draftData.profile.email}
                        onChange={(e) =>
                          setDraftData({
                            ...draftData,
                            profile: { ...draftData.profile, email: e.target.value },
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:border-sky-500 focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-mono text-slate-400">GitHub Linki</label>
                      <input
                        type="text"
                        value={draftData.profile.github}
                        onChange={(e) =>
                          setDraftData({
                            ...draftData,
                            profile: { ...draftData.profile, github: e.target.value },
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:border-sky-500 focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-mono text-slate-400">LinkedIn Linki</label>
                      <input
                        type="text"
                        value={draftData.profile.linkedin}
                        onChange={(e) =>
                          setDraftData({
                            ...draftData,
                            profile: { ...draftData.profile, linkedin: e.target.value },
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:border-sky-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono text-slate-400">CV İndirme Linki (PDF)</label>
                    <input
                      type="text"
                      value={draftData.profile.cvUrl}
                      onChange={(e) =>
                        setDraftData({
                          ...draftData,
                          profile: { ...draftData.profile, cvUrl: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:border-sky-500 focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {/* TAB 2: PROJECTS */}
              {activeTab === "projects" && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <h3 className="text-base font-bold text-white">Projeleri Yönet</h3>
                    <button
                      onClick={addProject}
                      className="px-3 py-1.5 rounded-xl bg-sky-500 text-slate-950 font-bold text-xs flex items-center gap-1.5 hover:bg-sky-400 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Yeni Proje Ekle</span>
                    </button>
                  </div>

                  <div className="space-y-4">
                    {draftData.projects.map((proj, pIndex) => (
                      <div
                        key={proj.id}
                        className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-4"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-xs text-sky-400 font-bold">
                            #{pIndex + 1} - {proj.title}
                          </span>
                          <button
                            onClick={() => removeProject(proj.id)}
                            className="p-1.5 rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 transition-colors cursor-pointer"
                            title="Projeyi Sil"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div className="space-y-1">
                            <label className="text-[11px] font-mono text-slate-400">Proje Başlığı</label>
                            <input
                              type="text"
                              value={proj.title}
                              onChange={(e) => updateProject(proj.id, "title", e.target.value)}
                              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-[11px] font-mono text-slate-400">Alt Başlık</label>
                            <input
                              type="text"
                              value={proj.subtitle}
                              onChange={(e) => updateProject(proj.id, "subtitle", e.target.value)}
                              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <div className="space-y-1">
                            <label className="text-[11px] font-mono text-slate-400">Kategori</label>
                            <select
                              value={proj.category}
                              onChange={(e) => updateProject(proj.id, "category", e.target.value)}
                              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white"
                            >
                              <option value="Aviyonik & Gömülü">Aviyonik & Gömülü</option>
                              <option value="Robotik & Otonom">Robotik & Otonom</option>
                              <option value="IoT & Savunma">IoT & Savunma</option>
                              <option value="FEA & Analiz">FEA & Analiz</option>
                              <option value="Yazılım">Yazılım</option>
                            </select>
                          </div>

                          <div className="space-y-1">
                            <label className="text-[11px] font-mono text-slate-400">Ölçüm / Metrik</label>
                            <input
                              type="text"
                              value={proj.metrics}
                              onChange={(e) => updateProject(proj.id, "metrics", e.target.value)}
                              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white"
                            />
                          </div>

                          <div className="flex items-center gap-2 pt-5">
                            <input
                              type="checkbox"
                              id={`featured-${proj.id}`}
                              checked={proj.featured}
                              onChange={(e) => updateProject(proj.id, "featured", e.target.checked)}
                              className="rounded border-slate-700 text-sky-500 w-4 h-4 cursor-pointer"
                            />
                            <label
                              htmlFor={`featured-${proj.id}`}
                              className="text-xs font-mono text-amber-300 cursor-pointer"
                            >
                              Öne Çıkarılan Proje
                            </label>
                          </div>
                        </div>

                        <div className="space-y-1">
                          <label className="text-[11px] font-mono text-slate-400">Kısa Özet (Kart Görünümü)</label>
                          <textarea
                            rows={2}
                            value={proj.summary}
                            onChange={(e) => updateProject(proj.id, "summary", e.target.value)}
                            className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[11px] font-mono text-slate-400">Detaylı Açıklama (Modal İçi)</label>
                          <textarea
                            rows={3}
                            value={proj.description}
                            onChange={(e) => updateProject(proj.id, "description", e.target.value)}
                            className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white"
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div className="space-y-1">
                            <label className="text-[11px] font-mono text-slate-400">Kullanılan Araçlar (Virgülle ayırın)</label>
                            <input
                              type="text"
                              value={proj.tools.join(", ")}
                              onChange={(e) =>
                                updateProject(
                                  proj.id,
                                  "tools",
                                  e.target.value.split(",").map((s) => s.trim())
                                )
                              }
                              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-[11px] font-mono text-slate-400">GitHub URL</label>
                            <input
                              type="text"
                              value={proj.githubUrl}
                              onChange={(e) => updateProject(proj.id, "githubUrl", e.target.value)}
                              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 3: SKILLS */}
              {activeTab === "skills" && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <h3 className="text-base font-bold text-white">Yetenekleri Yönet</h3>
                    <button
                      onClick={addSkill}
                      className="px-3 py-1.5 rounded-xl bg-sky-500 text-slate-950 font-bold text-xs flex items-center gap-1.5 hover:bg-sky-400 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Yeni Yetenek Ekle</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {draftData.skills.map((skill) => (
                      <div
                        key={skill.id}
                        className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3"
                      >
                        <div className="flex items-center justify-between">
                          <input
                            type="text"
                            value={skill.name}
                            onChange={(e) => updateSkill(skill.id, "name", e.target.value)}
                            className="font-bold text-white text-xs bg-slate-900 px-2 py-1 rounded border border-slate-800 flex-1 mr-2"
                          />
                          <button
                            onClick={() => removeSkill(skill.id)}
                            className="p-1 rounded text-rose-400 hover:bg-rose-500/20"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <select
                            value={skill.category}
                            onChange={(e) => updateSkill(skill.id, "category", e.target.value)}
                            className="px-2 py-1 rounded bg-slate-900 border border-slate-800 text-[11px] text-white"
                          >
                            <option value="Gömülü Donanım & Aviyonik">Gömülü Donanım & Aviyonik</option>
                            <option value="Sistem & Kontrol">Sistem & Kontrol</option>
                            <option value="CAD / CAM & FEA Analiz">CAD / CAM & FEA Analiz</option>
                            <option value="Haberleşme & Yazılım">Haberleşme & Yazılım</option>
                          </select>

                          <select
                            value={skill.level}
                            onChange={(e) => updateSkill(skill.id, "level", e.target.value)}
                            className="px-2 py-1 rounded bg-slate-900 border border-slate-800 text-[11px] text-white"
                          >
                            <option value="Ana Uzmanlık">Ana Uzmanlık</option>
                            <option value="İleri Düzey">İleri Düzey</option>
                            <option value="Uygulamalı">Uygulamalı</option>
                            <option value="Öğrenim Aşamasında">Öğrenim Aşamasında</option>
                          </select>
                        </div>

                        <textarea
                          rows={2}
                          value={skill.description}
                          onChange={(e) => updateSkill(skill.id, "description", e.target.value)}
                          placeholder="Açıklama"
                          className="w-full px-2 py-1 rounded bg-slate-900 border border-slate-800 text-[11px] text-slate-300"
                        />

                        <input
                          type="text"
                          value={skill.tags.join(", ")}
                          onChange={(e) =>
                            updateSkill(
                              skill.id,
                              "tags",
                              e.target.value.split(",").map((s) => s.trim())
                            )
                          }
                          placeholder="Etiketler (örn: STM32, C++)"
                          className="w-full px-2 py-1 rounded bg-slate-900 border border-slate-800 text-[11px] text-slate-400"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 4: EXPERIENCE */}
              {activeTab === "experience" && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <h3 className="text-base font-bold text-white">Deneyimleri Yönet</h3>
                    <button
                      onClick={addExperience}
                      className="px-3 py-1.5 rounded-xl bg-sky-500 text-slate-950 font-bold text-xs flex items-center gap-1.5 hover:bg-sky-400 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Yeni Deneyim Ekle</span>
                    </button>
                  </div>

                  <div className="space-y-4">
                    {draftData.experiences.map((exp) => (
                      <div
                        key={exp.id}
                        className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3"
                      >
                        <div className="flex items-center justify-between">
                          <input
                            type="text"
                            value={exp.role}
                            onChange={(e) => updateExperience(exp.id, "role", e.target.value)}
                            className="font-bold text-white text-sm bg-slate-900 px-3 py-1.5 rounded border border-slate-800 flex-1 mr-2"
                          />
                          <button
                            onClick={() => removeExperience(exp.id)}
                            className="p-1.5 rounded text-rose-400 hover:bg-rose-500/20"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                          <input
                            type="text"
                            value={exp.company}
                            placeholder="Kurum / Şirket"
                            onChange={(e) => updateExperience(exp.id, "company", e.target.value)}
                            className="px-3 py-1.5 rounded bg-slate-900 border border-slate-800 text-xs text-white"
                          />
                          <input
                            type="text"
                            value={exp.period}
                            placeholder="Dönem (örn: 2024 — 2025)"
                            onChange={(e) => updateExperience(exp.id, "period", e.target.value)}
                            className="px-3 py-1.5 rounded bg-slate-900 border border-slate-800 text-xs text-white"
                          />
                          <select
                            value={exp.type}
                            onChange={(e) => updateExperience(exp.id, "type", e.target.value)}
                            className="px-3 py-1.5 rounded bg-slate-900 border border-slate-800 text-xs text-white"
                          >
                            <option value="İş Deneyimi">İş Deneyimi</option>
                            <option value="Staj">Staj</option>
                            <option value="Bitirme Projesi">Bitirme Projesi</option>
                            <option value="Takım / Yarışma">Takım / Yarışma</option>
                          </select>
                        </div>

                        <textarea
                          rows={2}
                          value={exp.description}
                          onChange={(e) => updateExperience(exp.id, "description", e.target.value)}
                          placeholder="Açıklama"
                          className="w-full px-3 py-2 rounded bg-slate-900 border border-slate-800 text-xs text-slate-300"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 5: STATS & HIGHLIGHTS */}
              {activeTab === "stats" && (
                <div className="space-y-6 max-w-3xl">
                  <h3 className="text-base font-bold text-white border-b border-slate-800 pb-2">
                    4 Büyük KPI Göstergesi
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {draftData.stats.map((stat, sIndex) => (
                      <div
                        key={stat.id}
                        className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2"
                      >
                        <span className="text-[10px] font-mono text-slate-400">
                          Sayaç #{sIndex + 1}
                        </span>
                        <div className="grid grid-cols-2 gap-2">
                          <input
                            type="text"
                            value={stat.value}
                            placeholder="Değer (örn: 3.20+)"
                            onChange={(e) => {
                              const newStats = [...draftData.stats];
                              newStats[sIndex] = { ...stat, value: e.target.value };
                              setDraftData({ ...draftData, stats: newStats });
                            }}
                            className="px-2 py-1.5 rounded bg-slate-900 border border-slate-800 text-sm font-bold text-sky-400"
                          />
                          <input
                            type="text"
                            value={stat.label}
                            placeholder="Etiket"
                            onChange={(e) => {
                              const newStats = [...draftData.stats];
                              newStats[sIndex] = { ...stat, label: e.target.value };
                              setDraftData({ ...draftData, stats: newStats });
                            }}
                            className="px-2 py-1.5 rounded bg-slate-900 border border-slate-800 text-xs text-white"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 6: BACKUP & SECURITY */}
              {activeTab === "security" && (
                <div className="space-y-6 max-w-2xl">
                  <h3 className="text-base font-bold text-white border-b border-slate-800 pb-2">
                    Güvenlik & Veri Yedekleme
                  </h3>

                  {/* Change PIN */}
                  <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                    <h4 className="text-sm font-bold text-white flex items-center gap-2">
                      <Key className="w-4 h-4 text-amber-400" />
                      <span>Admin PIN / Şifresini Güncelle</span>
                    </h4>
                    <p className="text-xs text-slate-400">
                      Yeni bir şifre belirleyip &apos;Değişiklikleri Canlı Kaydet&apos; dediğinizde sonraki girişlerinizde yeni şifreniz geçerli olacaktır.
                    </p>
                    <input
                      type="text"
                      value={draftData.adminPin || adminPin || "mikail4129"}
                      onChange={(e) =>
                        setDraftData({ ...draftData, adminPin: e.target.value })
                      }
                      placeholder="Yeni Admin Şifreniz"
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-sm font-mono text-emerald-400"
                    />
                  </div>

                  {/* JSON Backup Export & Import */}
                  <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
                    <h4 className="text-sm font-bold text-white flex items-center gap-2">
                      <Database className="w-4 h-4 text-sky-400" />
                      <span>JSON İçe / Dışa Aktarma</span>
                    </h4>
                    <p className="text-xs text-slate-400">
                      Tüm portföy içeriğini bilgisayarınıza tek dosya olarak indirebilir veya istediğiniz zaman geri yükleyebilirsiniz.
                    </p>

                    <div className="flex flex-wrap gap-3">
                      <button
                        onClick={handleExportBackup}
                        className="px-4 py-2 rounded-xl bg-slate-800 border border-slate-700 hover:bg-slate-700 text-xs font-semibold text-white flex items-center gap-2 cursor-pointer"
                      >
                        <Download className="w-4 h-4 text-sky-400" />
                        <span>Portföy Verisini İndir (.json)</span>
                      </button>

                      <label className="px-4 py-2 rounded-xl bg-slate-800 border border-slate-700 hover:bg-slate-700 text-xs font-semibold text-white flex items-center gap-2 cursor-pointer">
                        <Upload className="w-4 h-4 text-emerald-400" />
                        <span>JSON Yedeği Yükle</span>
                        <input
                          type="file"
                          accept=".json"
                          onChange={handleImportBackup}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
