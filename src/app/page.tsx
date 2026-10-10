"use client";

import React, { useState, useEffect } from "react";
import { PortfolioData, initialPortfolioData } from "@/data/initialData";
import BackgroundCanvas from "@/components/BackgroundCanvas";
import Navbar from "@/components/Navbar";
import AdminBar from "@/components/AdminBar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import TerminalModal from "@/components/TerminalModal";
import AdminModal from "@/components/AdminModal";
import PortfolioSummaryModal from "@/components/PortfolioSummaryModal";
import RevealSection from "@/components/RevealSection";

export default function Home() {
  const [data, setData] = useState<PortfolioData>(initialPortfolioData);
  const [loading, setLoading] = useState(true);

  // Modals & Mode States
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminPin, setAdminPin] = useState("mikail4129");
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [isPortfolioSummaryOpen, setIsPortfolioSummaryOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);

  // Load portfolio data from API on mount
  useEffect(() => {
    async function loadData() {
      try {
        const res = await fetch("/api/portfolio");
        if (res.ok) {
          const fetchedData = await res.json();
          setData((prev) => ({ ...prev, ...fetchedData }));
        }
      } catch (err) {
        console.error("Failed to load portfolio data from API:", err);
      } finally {
        setLoading(false);
      }
    }
    loadData();

    // Check localStorage for saved admin session or theme
    const savedAdmin = localStorage.getItem("portfolio_admin_token");
    if (savedAdmin) {
      setIsAdmin(true);
      const savedPin = localStorage.getItem("portfolio_admin_pin");
      if (savedPin) setAdminPin(savedPin);
    }

    const savedTheme = localStorage.getItem("portfolio_theme");
    if (savedTheme === "light") {
      setIsDark(false);
      document.documentElement.classList.remove("dark");
      document.documentElement.classList.add("light");
    } else {
      setIsDark(true);
      document.documentElement.classList.add("dark");
      document.documentElement.classList.remove("light");
    }
  }, []);

  // Keyboard shortcuts (Ctrl+K or ~ for terminal, Ctrl+Shift+A for admin)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey && e.key.toLowerCase() === "k") || e.key === "`") {
        e.preventDefault();
        setIsTerminalOpen((prev) => !prev);
      }
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "a") {
        e.preventDefault();
        setIsAdminModalOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Theme toggle
  const toggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      if (!next) {
        document.documentElement.classList.remove("dark");
        document.documentElement.classList.add("light");
        localStorage.setItem("portfolio_theme", "light");
      } else {
        document.documentElement.classList.remove("light");
        document.documentElement.classList.add("dark");
        localStorage.setItem("portfolio_theme", "dark");
      }
      return next;
    });
  };

  // Login handler
  const handleLoginSuccess = (pin: string) => {
    setIsAdmin(true);
    setAdminPin(pin);
    localStorage.setItem("portfolio_admin_token", "active");
    localStorage.setItem("portfolio_admin_pin", pin);
  };

  // Logout handler
  const handleLogout = () => {
    setIsAdmin(false);
    localStorage.removeItem("portfolio_admin_token");
    localStorage.removeItem("portfolio_admin_pin");
  };

  // Save data via API
  const handleSaveData = async (newData: PortfolioData): Promise<{ success: boolean; message?: string }> => {
    try {
      // Use current draft pin or current session pin or localStorage pin
      const effectivePin =
        newData.adminPin ||
        adminPin ||
        localStorage.getItem("portfolio_admin_pin") ||
        "mikail4129";

      const res = await fetch("/api/portfolio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: effectivePin,
          data: newData,
        }),
      });

      const resData = await res.json();
      if (res.ok && resData.success) {
        setData(newData);
        if (newData.adminPin) {
          setAdminPin(newData.adminPin);
          localStorage.setItem("portfolio_admin_pin", newData.adminPin);
        }
        return { success: true, message: resData.message || "Başarıyla kaydedildi!" };
      }
      return {
        success: false,
        message: resData.error || resData.message || "Sunucu kayıt isteğini reddetti.",
      };
    } catch (err: unknown) {
      console.error("Save error:", err);
      const errMsg = err instanceof Error ? err.message : "Ağ bağlantı hatası";
      return { success: false, message: errMsg };
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-sky-500 to-indigo-600 p-0.5 animate-pulse shadow-lg shadow-sky-500/20">
            <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
              <span className="font-mono text-sm font-bold text-sky-400">MK</span>
            </div>
          </div>
          <div className="text-xs font-mono text-sky-400 font-semibold tracking-wider">
            PORTFÖY YÜKLENİYOR...
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen font-sans relative selection:bg-sky-500/30 selection:text-sky-200 transition-colors duration-250 ${isDark ? "bg-[#090d16] text-slate-100" : "bg-white text-slate-900 light"}`}>
      {/* Background Tech Canvas */}
      <BackgroundCanvas />

      {/* Navigation Header */}
      <Navbar
        profile={data.profile}
        isAdmin={isAdmin}
        onOpenTerminal={() => setIsTerminalOpen(true)}
        onOpenAdmin={() => setIsAdminModalOpen(true)}
        isDark={isDark}
        onToggleTheme={toggleTheme}
      />

      {/* Admin Floating Bar (Visible when logged in) */}
      {isAdmin && (
        <AdminBar
          onOpenAdmin={() => setIsAdminModalOpen(true)}
          onLogout={handleLogout}
          portfolioData={data}
        />
      )}

      {/* Main Content Sections */}
      <main className="relative z-10">
        <Hero
          profile={data.profile}
          highlights={data.highlights}
          isAdmin={isAdmin}
          onEditSection={() => setIsAdminModalOpen(true)}
          onOpenPortfolioSummary={() => setIsPortfolioSummaryOpen(true)}
        />

        <RevealSection>
          <About
            profile={data.profile}
            stats={data.stats}
            education={data.education}
            isAdmin={isAdmin}
            onEditSection={() => setIsAdminModalOpen(true)}
          />
        </RevealSection>

        <RevealSection>
          <Skills
            skills={data.skills}
            isAdmin={isAdmin}
            onEditSection={() => setIsAdminModalOpen(true)}
          />
        </RevealSection>

        <RevealSection>
          <Projects
            projects={data.projects}
            isAdmin={isAdmin}
            onEditSection={() => setIsAdminModalOpen(true)}
          />
        </RevealSection>

        <RevealSection>
          <Experience
            experiences={data.experiences}
            isAdmin={isAdmin}
            onEditSection={() => setIsAdminModalOpen(true)}
          />
        </RevealSection>

        <RevealSection>
          <Certifications
            certifications={data.certifications}
          />
        </RevealSection>

        <RevealSection>
          <Contact
            profile={data.profile}
            isAdmin={isAdmin}
            onEditSection={() => setIsAdminModalOpen(true)}
          />
        </RevealSection>
      </main>

      {/* Footer */}
      <Footer
        profile={data.profile}
        isAdmin={isAdmin}
        onOpenAdmin={() => setIsAdminModalOpen(true)}
      />

      {/* Interactive Developer CLI Terminal */}
      <TerminalModal
        isOpen={isTerminalOpen}
        onClose={() => setIsTerminalOpen(false)}
        portfolioData={data}
        onTriggerAdmin={() => setIsAdminModalOpen(true)}
      />

      {/* Interactive Portfolio Summary Modal (like reference site) */}
      <PortfolioSummaryModal
        isOpen={isPortfolioSummaryOpen}
        onClose={() => setIsPortfolioSummaryOpen(false)}
        data={data}
        isDark={isDark}
      />

      {/* Admin Login & Live CMS Modal */}
      <AdminModal
        isOpen={isAdminModalOpen}
        onClose={() => setIsAdminModalOpen(false)}
        isAdmin={isAdmin}
        portfolioData={data}
        onSaveData={handleSaveData}
        onLoginSuccess={handleLoginSuccess}
        adminPin={adminPin}
      />
    </div>
  );
}
