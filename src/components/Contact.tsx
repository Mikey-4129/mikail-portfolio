"use client";

import React, { useState } from "react";
import { Mail, MapPin, Send, Check, Copy, ExternalLink, Edit } from "lucide-react";
import { Profile } from "@/data/initialData";

interface ContactProps {
  profile: Profile;
  isAdmin: boolean;
  onEditSection?: () => void;
}

export default function Contact({ profile, isAdmin, onEditSection }: ContactProps) {
  const [copied, setCopied] = useState(false);
  const [formSent, setFormSent] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    // Client feedback state
    setFormSent(true);
    // In production, can also trigger mailto or Formspree/Resend
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      formData.subject || "İletişim Formu Mesajı"
    )}&body=${encodeURIComponent(
      `Gönderen: ${formData.name} (${formData.email})\n\nMesaj:\n${formData.message}`
    )}`;
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden border-t border-white/5 bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl space-y-4 mb-16 relative">
          {isAdmin && (
            <button
              onClick={onEditSection}
              className="absolute -top-6 right-0 text-xs px-2.5 py-1 rounded bg-slate-800 border border-emerald-500/40 text-emerald-400 flex items-center gap-1.5 hover:bg-slate-700 transition-all cursor-pointer"
            >
              <Edit className="w-3 h-3" />
              <span>İletişimi Düzenle</span>
            </button>
          )}
          <span className="text-xs font-semibold tracking-wider text-sky-400 uppercase font-mono">
            05 / İletişim & Ağ
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Bir Projeyi Birlikte Geliştirelim
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            Mekatronik mühendisliği, gömülü yazılım pozisyonları veya yeni projeler için doğrudan iletişime geçebilirsiniz.
          </p>
        </div>

        {/* 2 Columns: Contact details (Left) & Form (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Left: Contact Info */}
          <div className="lg:col-span-5 p-8 rounded-2xl bg-slate-900/80 border border-slate-800 backdrop-blur-md flex flex-col justify-between space-y-6 shadow-xl">
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-white">
                İletişim Kanalları
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Tüm profesyonel tekliflere, teknik tartışmalara ve ortak mühendislik projelerine açığım.
              </p>

              {/* Email Card with Copy button */}
              <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-2">
                <span className="text-xs font-mono text-slate-400 uppercase">
                  Doğrudan E-Posta
                </span>
                <div className="flex items-center justify-between gap-2">
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-sm font-semibold text-sky-400 hover:underline truncate"
                  >
                    {profile.email}
                  </a>
                  <button
                    onClick={handleCopyEmail}
                    className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer shrink-0"
                    title="E-postayı kopyala"
                  >
                    {copied ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Location Card */}
              <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 flex items-start gap-3">
                <MapPin className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-mono text-slate-400 uppercase block">
                    Konum & Durum
                  </span>
                  <span className="text-xs text-slate-200 font-medium">
                    {profile.location}
                  </span>
                </div>
              </div>

              {/* Direct Profile Link Cards */}
              <div className="space-y-2.5 pt-2 border-t border-slate-800">
                {profile.github && (
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 hover:bg-slate-900/80 transition-all flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 group-hover:text-white">
                        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                        </svg>
                      </div>
                      <div>
                        <div className="text-xs font-bold text-white group-hover:text-sky-400 transition-colors">
                          GitHub Repoları
                        </div>
                        <div className="text-[11px] font-mono text-slate-400">
                          {profile.github.replace("https://", "")}
                        </div>
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-sky-400 transition-colors" />
                  </a>
                )}

                {profile.linkedin && (
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-sky-500/40 hover:bg-sky-950/20 transition-all flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-sky-950/60 border border-sky-800/60 flex items-center justify-center text-sky-400">
                        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                        </svg>
                      </div>
                      <div>
                        <div className="text-xs font-bold text-white group-hover:text-sky-300 transition-colors">
                          LinkedIn Profili
                        </div>
                        <div className="text-[11px] font-mono text-sky-400/80">
                          linkedin.com/in/mikail-gnr
                        </div>
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-sky-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Right: Interactive Message Form */}
          <div className="lg:col-span-7 p-8 rounded-2xl bg-slate-900/80 border border-slate-800 backdrop-blur-md shadow-xl">
            {formSent ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-8 space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                  <Check className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-white">
                  Mesajınız Hazırlandı!
                </h3>
                <p className="text-sm text-slate-400 max-w-md">
                  E-posta istemciniz açıldı veya doğrudan {profile.email} adresine mesajınızı gönderebilirsiniz. En kısa sürede yanıt vereceğim.
                </p>
                <button
                  onClick={() => setFormSent(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-xs font-semibold text-slate-300 hover:text-white"
                >
                  Yeni Mesaj Yaz
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="text-xl font-bold text-white mb-2">
                  Hızlı Mesaj Gönder
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-slate-400">
                      Adınız Soyadınız *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ad Soyad"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-500 focus:outline-none text-sm text-white placeholder-slate-600 transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-slate-400">
                      E-Posta Adresiniz *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="ornek@sirket.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-500 focus:outline-none text-sm text-white placeholder-slate-600 transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-slate-400">
                    Konu
                  </label>
                  <input
                    type="text"
                    placeholder="İş Fırsatı, Proje İşbirliği vb."
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-500 focus:outline-none text-sm text-white placeholder-slate-600 transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-slate-400">
                    Mesajınız *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Mesajınızı buraya yazabilirsiniz..."
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-500 focus:outline-none text-sm text-white placeholder-slate-600 transition-colors resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs tracking-wider uppercase transition-all shadow-lg shadow-sky-500/20 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Mesajı Gönder</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
