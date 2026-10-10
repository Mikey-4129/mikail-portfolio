"use client";

import React, { useState, useRef, useEffect } from "react";
import { Terminal as TerminalIcon, X, Maximize2, Minimize2 } from "lucide-react";
import { PortfolioData } from "@/data/initialData";

interface TerminalModalProps {
  isOpen: boolean;
  onClose: () => void;
  portfolioData: PortfolioData;
  onTriggerAdmin: () => void;
}

interface CommandHistory {
  cmd: string;
  output: React.ReactNode;
}

export default function TerminalModal({
  isOpen,
  onClose,
  portfolioData,
  onTriggerAdmin,
}: TerminalModalProps) {
  const [inputVal, setInputVal] = useState("");
  const [history, setHistory] = useState<CommandHistory[]>([
    {
      cmd: "welcome",
      output: (
        <div className="space-y-1 text-slate-300">
          <p className="text-sky-400 font-bold">
            ⚡ Mikail Mekatronik & Gömülü Sistemler CLI v2.4.0
          </p>
          <p className="text-xs text-slate-400">
            Kullanılabilir komutları görmek için <span className="text-amber-300 font-bold">&apos;help&apos;</span> yazın.
          </p>
          <p className="text-xs text-slate-400">
            Yönetici moduna geçmek için <span className="text-emerald-400 font-bold">&apos;sudo admin&apos;</span> yazın.
          </p>
        </div>
      ),
    },
  ]);
  const [isMaximized, setIsMaximized] = useState(false);
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  if (!isOpen) return null;

  const handleCommand = (cmdText: string) => {
    const trimmed = cmdText.trim().toLowerCase();
    if (!trimmed) return;

    let output: React.ReactNode = null;

    switch (trimmed) {
      case "help":
        output = (
          <div className="space-y-1.5 text-xs">
            <p className="text-sky-400 font-bold">Mevcut Komutlar:</p>
            <p><span className="text-amber-300 font-mono w-28 inline-block">help</span> : Komut listesini gösterir</p>
            <p><span className="text-amber-300 font-mono w-28 inline-block">about</span> : Mühendislik profili ve felsefe</p>
            <p><span className="text-amber-300 font-mono w-28 inline-block">skills</span> : Yetkinlikleri ve donanımları listeler</p>
            <p><span className="text-amber-300 font-mono w-28 inline-block">projects</span> : Geliştirilen projeleri ve metrikleri döker</p>
            <p><span className="text-amber-300 font-mono w-28 inline-block">contact</span> : İletişim ve sosyal ağ linkleri</p>
            <p><span className="text-amber-300 font-mono w-28 inline-block">cv</span> : PDF Özgeçmiş dosyasını indirir</p>
            <p><span className="text-emerald-400 font-mono w-28 inline-block">sudo admin</span> : Canlı Yönetici & Düzenleme Modu</p>
            <p><span className="text-amber-300 font-mono w-28 inline-block">clear</span> : Ekranı temizler</p>
            <p><span className="text-amber-300 font-mono w-28 inline-block">whoami</span> : Geçerli kullanıcı bilgisi</p>
          </div>
        );
        break;

      case "about":
        output = (
          <div className="space-y-1.5 text-xs text-slate-300">
            <p className="text-sky-400 font-bold">{portfolioData.profile.name} - {portfolioData.profile.title}</p>
            <p>{portfolioData.profile.bio}</p>
            <p className="text-slate-400 mt-1">Konum: {portfolioData.profile.location}</p>
          </div>
        );
        break;

      case "skills":
        output = (
          <div className="space-y-2 text-xs">
            <p className="text-sky-400 font-bold">Teknik Yetkinlikler:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-300">
              {portfolioData.skills.map((s) => (
                <div key={s.id} className="p-1.5 rounded bg-slate-900 border border-slate-800">
                  <span className="font-bold text-white">{s.name}</span>{" "}
                  <span className="text-[10px] text-sky-400">({s.level})</span>
                  <div className="text-[10px] text-slate-400">{s.tags.join(", ")}</div>
                </div>
              ))}
            </div>
          </div>
        );
        break;

      case "projects":
        output = (
          <div className="space-y-2 text-xs">
            <p className="text-sky-400 font-bold">Projeler ({portfolioData.projects.length} Adet):</p>
            <div className="space-y-1.5">
              {portfolioData.projects.map((p, idx) => (
                <div key={p.id} className="text-slate-300">
                  <span className="text-amber-400 font-mono">[{idx + 1}]</span>{" "}
                  <span className="font-bold text-white">{p.title}</span> —{" "}
                  <span className="text-emerald-400">{p.metrics || p.category}</span>
                </div>
              ))}
            </div>
          </div>
        );
        break;

      case "contact":
        output = (
          <div className="space-y-1 text-xs text-slate-300">
            <p><span className="text-slate-400">E-Posta:</span> {portfolioData.profile.email}</p>
            <p><span className="text-slate-400">GitHub:</span> {portfolioData.profile.github}</p>
            <p><span className="text-slate-400">LinkedIn:</span> {portfolioData.profile.linkedin}</p>
          </div>
        );
        break;

      case "cv":
        window.open(portfolioData.profile.cvUrl || "/Mikail_CV.pdf", "_blank");
        output = <p className="text-xs text-emerald-400">Özgeçmiş indiriliyor...</p>;
        break;

      case "clear":
        setHistory([]);
        setInputVal("");
        return;

      case "sudo admin":
      case "admin":
      case "login":
        onClose();
        onTriggerAdmin();
        return;

      case "whoami":
        output = <p className="text-xs text-emerald-400">guest@mikail-engineering (Read-Only Privilege)</p>;
        break;

      case "date":
        output = <p className="text-xs text-slate-300">{new Date().toString()}</p>;
        break;

      default:
        output = (
          <p className="text-xs text-rose-400">
            Komut bulunamadı: &apos;{trimmed}&apos;. Kullanılabilir komutlar için &apos;help&apos; yazın.
          </p>
        );
        break;
    }

    setHistory((prev) => [...prev, { cmd: cmdText, output }]);
    setInputVal("");
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleCommand(inputVal);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div
        className={`w-full bg-slate-950 border border-slate-800 rounded-2xl shadow-2xl flex flex-col font-mono overflow-hidden transition-all duration-300 ${
          isMaximized
            ? "fixed inset-3 max-w-none max-h-none h-[calc(100vh-24px)]"
            : "max-w-2xl h-[520px]"
        }`}
      >
        {/* Terminal Titlebar */}
        <div className="bg-slate-900 px-4 py-3 border-b border-slate-800 flex items-center justify-between select-none">
          <div className="flex items-center gap-2">
            <TerminalIcon className="w-4 h-4 text-sky-400" />
            <span className="text-xs font-bold text-slate-300">
              bash - mikail@portfolio: ~
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsMaximized(!isMaximized)}
              className="p-1 rounded text-slate-400 hover:text-white transition-colors cursor-pointer"
              title={isMaximized ? "Küçült" : "Büyüt"}
            >
              {isMaximized ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            </button>
            <button
              onClick={onClose}
              className="p-1 rounded text-slate-400 hover:text-rose-400 transition-colors cursor-pointer"
              title="Kapat"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Terminal Body */}
        <div className="flex-1 p-5 overflow-y-auto space-y-4 text-xs">
          {history.map((item, idx) => (
            <div key={idx} className="space-y-1">
              <div className="flex items-center gap-2 text-slate-400">
                <span className="text-emerald-400 font-bold">mikail@portfoy:~$</span>
                <span className="text-white">{item.cmd}</span>
              </div>
              <div className="pl-4">{item.output}</div>
            </div>
          ))}

          {/* Active Input Line */}
          <div className="flex items-center gap-2 text-slate-400 pt-1">
            <span className="text-emerald-400 font-bold">mikail@portfoy:~$</span>
            <input
              ref={inputRef}
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={onKeyDown}
              className="flex-1 bg-transparent border-none outline-none text-white font-mono text-xs caret-sky-400"
              autoFocus
              placeholder="Bir komut yazın (örn: help)..."
            />
          </div>
          <div ref={bottomRef} />
        </div>

        {/* Terminal Quick Hint Bar */}
        <div className="bg-slate-900/90 px-4 py-2 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-500">
          <div className="flex gap-3">
            <button
              onClick={() => handleCommand("help")}
              className="hover:text-sky-400 underline cursor-pointer"
            >
              help
            </button>
            <button
              onClick={() => handleCommand("skills")}
              className="hover:text-sky-400 underline cursor-pointer"
            >
              skills
            </button>
            <button
              onClick={() => handleCommand("projects")}
              className="hover:text-sky-400 underline cursor-pointer"
            >
              projects
            </button>
            <button
              onClick={() => handleCommand("sudo admin")}
              className="hover:text-emerald-400 underline cursor-pointer"
            >
              sudo admin
            </button>
          </div>
          <span>Esc ile kapat</span>
        </div>
      </div>
    </div>
  );
}
