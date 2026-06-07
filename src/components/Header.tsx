/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { ShieldAlert, Activity, Award, GraduationCap, Calendar, Clock, Sparkles } from "lucide-react";

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Header({ activeTab, setActiveTab }: HeaderProps) {
  const [time, setTime] = useState(new Date("2026-06-07T15:19:08Z"));

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(prev => new Date(prev.getTime() + 1000));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatDate = (date: Date) => {
    const year = date.getUTCFullYear();
    const month = String(date.getUTCMonth() + 1).padStart(2, "0");
    const day = String(date.getUTCDate()).padStart(2, "0");
    return `${year}年${month}月${day}日`;
  };

  const formatTime = (date: Date) => {
    const hours = String(date.getUTCHours()).padStart(2, "0");
    const minutes = String(date.getUTCMinutes()).padStart(2, "0");
    const seconds = String(date.getUTCSeconds()).padStart(2, "0");
    return `${hours}:${minutes}:${seconds} UTC`;
  };

  const navItems = [
    { id: "home", label: "首頁" },
    { id: "part_a", label: "Part A : 政策與現況" },
    { id: "part_b", label: "Part B : 實作專案研究" },
    { id: "patient_reg", label: "病人端掛號門診" },
    { id: "staff_dashboard", label: "醫護端管理後台" },
    { id: "test_results", label: "5位同學測試成果" },
    { id: "links", label: "報告資源 & 影片連結" }
  ];

  return (
    <header className="w-full bg-slate-900 text-white shadow-xl sticky top-0 z-50 border-b border-teal-500/30" id="app-header">
      {/* Top Academic Bar */}
      <div className="bg-gradient-to-r from-teal-950 via-slate-950 to-emerald-950 px-4 py-2 text-xs border-b border-teal-950 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-teal-300">
          <GraduationCap className="w-4 h-4" />
          <span>長榮大學 醫務管理學系 (CJCU HCA) | 遠距醫療與健康管理期末專題</span>
        </div>
        <div className="flex items-center gap-4 text-slate-300">
          <div className="flex items-center gap-1.5">
            <span className="bg-teal-900/40 text-teal-300 px-2 py-0.5 rounded-full font-medium text-[10px]">學生</span>
            <span className="text-white hover:text-teal-200 transition-colors">劉丞崴 (112B03259)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="bg-emerald-900/40 text-emerald-300 px-2 py-0.5 rounded-full font-medium text-[10px]">指導教授</span>
            <span className="text-white">張祐倉 老師</span>
          </div>
          <div className="hidden md:flex items-center gap-3 border-l border-slate-800 pl-3">
            <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-teal-400" /> {formatDate(time)}</span>
            <span className="flex items-center gap-1 font-mono"><Clock className="w-3.5 h-3.5 text-teal-400" /> {formatTime(time)}</span>
          </div>
        </div>
      </div>

      {/* Main Branding Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4 cursor-pointer" onClick={() => setActiveTab("home")}>
          <div className="w-12 h-12 rounded-xl bg-teal-500 flex items-center justify-center shadow-lg shadow-teal-500/20 text-slate-950">
            <Activity className="w-7 h-7 text-white animate-pulse" />
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-bold tracking-tight bg-gradient-to-r from-teal-100 via-white to-emerald-200 bg-clip-text text-transparent">
              遠距醫療與健康管理 2026期末報告
            </h1>
            <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
              <span>數位健康醫療在宅門診模擬平台</span>
              <Sparkles className="w-3 h-3 text-emerald-400" />
              <span className="bg-slate-800 px-2 py-0.5 rounded text-[10px] text-teal-300">期末優選展示</span>
            </p>
          </div>
        </div>

        {/* Action button to quickly jump around */}
        <div className="flex items-center gap-2">
          <div className="bg-slate-800/80 p-1.5 rounded-lg border border-slate-700/50 flex gap-1">
            <button
              onClick={() => setActiveTab("patient_reg")}
              className={`px-3 py-1.5 rounded text-xs transition-all ${
                activeTab === "patient_reg"
                  ? "bg-teal-500 text-slate-950 font-semibold shadow-md"
                  : "text-slate-300 hover:text-white hover:bg-slate-700/50"
              }`}
            >
              病人掛號入口
            </button>
            <button
              onClick={() => setActiveTab("staff_dashboard")}
              className={`px-3 py-1.5 rounded text-xs transition-all ${
                activeTab === "staff_dashboard"
                  ? "bg-emerald-500 text-slate-950 font-semibold shadow-md"
                  : "text-slate-300 hover:text-white hover:bg-slate-700/50"
              }`}
            >
              醫護管理後台
            </button>
          </div>
        </div>
      </div>

      {/* Main Tab Navigation */}
      <div className="bg-slate-950 px-4 border-t border-slate-800">
        <div className="max-w-7xl mx-auto flex overflow-x-auto scrollbar-none py-1">
          <nav className="flex space-x-1" aria-label="Tabs">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => setActiveTab(item.id)}
                className={`px-3 sm:px-4 py-3 text-xs sm:text-sm font-medium whitespace-nowrap border-b-2 transition-all ${
                  activeTab === item.id
                    ? "border-teal-400 text-teal-400 font-semibold"
                    : "border-transparent text-slate-400 hover:text-slate-200 hover:border-slate-800"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
