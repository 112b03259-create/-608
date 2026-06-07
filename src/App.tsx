/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Appointment } from "./types";
import { INITIAL_APPOINTMENTS } from "./data";
import Header from "./components/Header";
import PartA from "./components/PartA";
import PartB from "./components/PartB";
import PatientPortal from "./components/PatientPortal";
import StaffDashboard from "./components/StaffDashboard";
import TestResults from "./components/TestResults";
import LinksAndResources from "./components/LinksAndResources";
import { 
  Heart, GraduationCap, ChevronRight, Activity, ShieldCheck, 
  BookOpen, Sliders, PlayCircle, Users, Sparkles, Landmark 
} from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("home");
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  // Load and seed initial appointments database
  useEffect(() => {
    const localData = localStorage.getItem("cjcu_telehealth_appointments");
    if (localData) {
      try {
        setAppointments(JSON.parse(localData));
      } catch (e) {
        setAppointments(INITIAL_APPOINTMENTS);
      }
    } else {
      setAppointments(INITIAL_APPOINTMENTS);
      localStorage.setItem("cjcu_telehealth_appointments", JSON.stringify(INITIAL_APPOINTMENTS));
    }
  }, []);

  // Sync state changes with localStorage
  const saveToLocal = (updatedList: Appointment[]) => {
    setAppointments(updatedList);
    localStorage.setItem("cjcu_telehealth_appointments", JSON.stringify(updatedList));
  };

  const handleNewAppointmentAdded = (newApt: Appointment) => {
    const updated = [newApt, ...appointments];
    saveToLocal(updated);
  };

  const handleUpdateAppointment = (updatedApt: Appointment) => {
    const updated = appointments.map((apt) => 
      apt.id === updatedApt.id ? updatedApt : apt
    );
    saveToLocal(updated);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans" id="app-root">
      
      {/* Dynamic Branding & Nav Header */}
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Router */}
      <main className="flex-1" id="main-content-area">
        {activeTab === "home" && (
          <div className="animate-fade-in" id="home-view">
            
            {/* Hero Pitch section */}
            <div className="bg-gradient-to-br from-slate-900 via-teal-950 to-emerald-950 text-white py-16 px-4 sm:px-6 lg:px-8 border-b border-teal-500/20 relative overflow-hidden">
              <div className="absolute right-0 top-0 opacity-10 pointer-events-none translate-x-1/4 -translate-y-1/4">
                <Activity className="w-96 h-96 text-teal-400 animate-pulse" />
              </div>

              <div className="max-w-5xl mx-auto text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-10 relative z-10">
                <div className="space-y-5 max-w-2xl">
                  <span className="bg-teal-500/10 border border-teal-500/30 text-teal-300 font-bold px-3 py-1 rounded-full text-xs uppercase tracking-wide">
                    2026年 醫事管理大專期末專題發表
                  </span>
                  <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
                    遠距醫療與健康管理<br />
                    <span className="bg-gradient-to-r from-teal-300 via-teal-100 to-emerald-100 bg-clip-text text-transparent">
                      在宅視訊門診與醫護決策系統
                    </span>
                  </h1>
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                    本系統是由長榮大學醫務管理學系學生<strong>劉丞崴</strong>自主研製、張祐倉老師指導的整合型遠距掛號與院內電子病歷(EHR)模擬平台。融合「健康台灣」國策指引與智慧長照 3.0 理論，探討在宅安寧與通訊診療可行方案。
                  </p>

                  <div className="pt-4 flex flex-wrap justify-center md:justify-start gap-3">
                    <button 
                      onClick={() => setActiveTab("patient_reg")}
                      className="px-6 py-3 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold rounded-xl text-sm transition-all shadow-lg shadow-teal-500/10 flex items-center gap-1"
                    >
                      <span>進入病人端掛號</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => setActiveTab("staff_dashboard")}
                      className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-xl text-sm transition-all border border-slate-700 hover:border-slate-600"
                    >
                      醫護端HIS後台
                    </button>
                  </div>
                </div>

                {/* Right Presentation Logo Plate */}
                <div className="bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 backdrop-blur-sm shadow-2xl space-y-4 w-full max-w-sm">
                  <div className="flex items-center gap-1.5 text-teal-300 border-b border-white/10 pb-3">
                    <GraduationCap className="w-5 h-5" />
                    <span className="font-extrabold text-xs tracking-wider uppercase">作者學術檔案</span>
                  </div>
                  <div className="text-xs space-y-2.5 text-slate-300">
                    <div>
                      <span className="text-slate-400 block mb-0.5">學系機構</span>
                      <span className="font-bold text-white text-sm">長榮大學 醫務管理學系</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block mb-0.5">製作學生</span>
                      <span className="font-bold text-white text-sm">劉丞崴</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block mb-0.5">指導教授</span>
                      <span className="font-bold text-white text-sm">張祐倉 老師</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block mb-0.5">發表年度</span>
                      <span className="font-bold text-teal-400 text-sm">西元2026年 (中華民國115年)</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Portal Entry Grid */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
              
              {/* Mid-page Title Section */}
              <div className="text-center max-w-3xl mx-auto mb-12">
                <span className="text-xs uppercase tracking-widest font-bold text-teal-600">系統地圖與論文結構</span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">報告核心單元快捷索引</h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-1 leading-normal">
                  本期末報告網站分為四大相扣環節，包含「政策理論文獻研析」、「臨床專案架構」、「病人智慧掛號系統」與「醫護端決策後台」。
                </p>
              </div>

              {/* Grid Bento Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                
                {/* Block 1: Part A */}
                <div className="bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-md transition-shadow flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="w-10 h-10 bg-teal-50 text-teal-700 rounded-xl border border-teal-100 flex items-center justify-center">
                      <BookOpen className="w-5.5 h-5.5" />
                    </div>
                    <h4 className="font-bold text-slate-900 text-base sm:text-lg">Part A : 政策與現況解析</h4>
                    <p className="text-xs text-slate-500 leading-normal">
                      深度探討 2026 年賴清德總統「健康台灣高齡三高 888 政策法案」下《通訊診療新制》的落地現況，剖析智慧長照 3.0 的醫療管理整合。
                    </p>
                  </div>
                  <button 
                    onClick={() => setActiveTab("part_a")}
                    className="inline-flex items-center text-xs font-bold text-teal-600 hover:text-teal-700 gap-1.5 mt-5 pt-3 border-t border-slate-100/80 w-full"
                  >
                    <span>閱讀政策論文</span>
                    <ChevronRight className="w-4.5 h-4.5" />
                  </button>
                </div>

                {/* Block 2: Part B */}
                <div className="bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-md transition-shadow flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="w-10 h-10 bg-emerald-50 text-emerald-700 rounded-xl border border-emerald-100 flex items-center justify-center">
                      <Sliders className="w-5.5 h-5.5" />
                    </div>
                    <h4 className="font-bold text-slate-900 text-base sm:text-lg">Part B : 遠距醫療實作專案</h4>
                    <p className="text-xs text-slate-500 leading-normal">
                      展示本實作專案的雙向在宅醫療分流設計，包含身分晶片卡防偽讀取技術、醫護診斷一體化對接、以及系統臨床電子病歷生命週期。
                    </p>
                  </div>
                  <button 
                    onClick={() => setActiveTab("part_b")}
                    className="inline-flex items-center text-xs font-bold text-emerald-600 hover:text-emerald-700 gap-1.5 mt-5 pt-3 border-t border-slate-100/80 w-full"
                  >
                    <span>閱讀系統規劃</span>
                    <ChevronRight className="w-4.5 h-4.5" />
                  </button>
                </div>

                {/* Block 3: Patient Reg */}
                <div className="bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-md transition-shadow flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="w-10 h-10 bg-indigo-50 text-indigo-700 rounded-xl border border-indigo-100 flex items-center justify-center">
                      <ShieldCheck className="w-5.5 h-5.5" />
                    </div>
                    <h4 className="font-bold text-slate-900 text-base sm:text-lg">病人端：智慧通訊掛號系統</h4>
                    <p className="text-xs text-slate-500 leading-normal">
                      患者可完成姓名、身分證及手機登記。支援以裝置「鏡頭掃描健保卡晶片照片」或直接「上傳證明」，便可一鍵選時段與主治醫師。
                    </p>
                  </div>
                  <button 
                    onClick={() => setActiveTab("patient_reg")}
                    className="inline-flex items-center text-xs font-bold text-indigo-600 hover:text-indigo-700 gap-1.5 mt-5 pt-3 border-t border-slate-100/80 w-full"
                  >
                    <span>立即模擬掛號門診</span>
                    <ChevronRight className="w-4.5 h-4.5" />
                  </button>
                </div>

                {/* Block 4: Staff Dashboard */}
                <div className="bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-md transition-shadow flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="w-10 h-10 bg-orange-50 text-orange-700 rounded-xl border border-orange-100 flex items-center justify-center">
                      <Activity className="w-5.5 h-5.5" />
                    </div>
                    <h4 className="font-bold text-slate-900 text-base sm:text-lg">醫護端：病歷與候診管理</h4>
                    <p className="text-xs text-slate-500 leading-normal">
                      模擬醫院HIS管理流程。醫事人員憑安全PIN碼後台認證。查看隊列內病患健保卡相片、自述症狀主訴、動態更變狀態、以及開立電子處方。
                    </p>
                  </div>
                  <button 
                    onClick={() => setActiveTab("staff_dashboard")}
                    className="inline-flex items-center text-xs font-bold text-orange-600 hover:text-orange-700 gap-1.5 mt-5 pt-3 border-t border-slate-100/80 w-full"
                  >
                    <span>進入HIS醫生看診台</span>
                    <ChevronRight className="w-4.5 h-4.5" />
                  </button>
                </div>

                {/* Block 5: Test Results */}
                <div className="bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-md transition-shadow flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="w-10 h-10 bg-purple-50 text-purple-700 rounded-xl border border-purple-100 flex items-center justify-center">
                      <Users className="w-5.5 h-5.5" />
                    </div>
                    <h4 className="font-bold text-slate-900 text-base sm:text-lg">5位同學註冊測試成果</h4>
                    <p className="text-xs text-slate-500 leading-normal">
                      本組（劉丞崴、林宥廷、張雅婷等）於大專學科設定的5組真實同學。支援跨網關資料讀取，即時觀查學術案例在HIS調度下的最新就診紀錄。
                    </p>
                  </div>
                  <button 
                    onClick={() => setActiveTab("test_results")}
                    className="inline-flex items-center text-xs font-bold text-purple-600 hover:text-purple-700 gap-1.5 mt-5 pt-3 border-t border-slate-100/80 w-full"
                  >
                    <span>查檢成果數據庫</span>
                    <ChevronRight className="w-4.5 h-4.5" />
                  </button>
                </div>

                {/* Block 6: Links */}
                <div className="bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-md transition-shadow flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="w-10 h-10 bg-rose-50 text-rose-700 rounded-xl border border-rose-100 flex items-center justify-center">
                      <PlayCircle className="w-5.5 h-5.5" />
                    </div>
                    <h4 className="font-bold text-slate-900 text-base sm:text-lg">NotebookLM & 影片資源</h4>
                    <p className="text-xs text-slate-500 leading-normal">
                      收納組長劉丞崴期末口頭報告影片連結，以及以 Google NotebookLM 輔助生成的智慧醫療文摘與播客音訊，展示學位前沿發表科技。
                    </p>
                  </div>
                  <button 
                    onClick={() => setActiveTab("links")}
                    className="inline-flex items-center text-xs font-bold text-rose-600 hover:text-rose-700 gap-1.5 mt-5 pt-3 border-t border-slate-100/80 w-full"
                  >
                    <span>取得多媒體簡報頁</span>
                    <ChevronRight className="w-4.5 h-4.5" />
                  </button>
                </div>

              </div>

              {/* Advisor welcome block */}
              <div className="bg-gradient-to-r from-teal-50 to-emerald-50 rounded-2xl p-6 sm:p-8 mt-12 border border-teal-100/50 flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-teal-600 flex items-center justify-center text-white shrink-0 shadow-lg shadow-teal-600/15">
                    <Landmark className="w-6 h-6" />
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900">長榮大學醫管系期末評核委託：</h5>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl leading-relaxed">
                      敬請 張祐倉 教授點檢評分！本系統已透過 React 單頁狀態引擎模擬出真實醫事機構的病歷交互與健保卡防偽邏輯，支援在任意端掛號更新後，隨即反映在學術組員成果，歡迎動態測試。
                    </p>
                  </div>
                </div>
                <button 
                  onClick={() => setActiveTab("patient_reg")}
                  className="p-3 bg-teal-650 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl text-xs whitespace-nowrap transition-colors shadow-md shadow-teal-600/5"
                >
                  開始評估：嘗試病人掛號流程
                </button>
              </div>

            </div>
          </div>
        )}

        {/* Modular route blocks */}
        {activeTab === "part_a" && <PartA />}
        {activeTab === "part_b" && <PartB />}
        {activeTab === "patient_reg" && (
          <PatientPortal onNewAppointmentAdded={handleNewAppointmentAdded} />
        )}
        {activeTab === "staff_dashboard" && (
          <StaffDashboard 
            appointments={appointments} 
            onUpdateAppointment={handleUpdateAppointment} 
          />
        )}
        {activeTab === "test_results" && <TestResults appointments={appointments} />}
        {activeTab === "links" && <LinksAndResources />}
      </main>

      {/* Persistent Academic Footer */}
      <footer className="bg-slate-900 text-slate-400 py-8 border-t border-slate-800 text-xs text-center" id="app-footer">
        <div className="max-w-7xl mx-auto px-4 space-y-2">
          <p className="text-slate-350">
            長榮大學 醫務管理學系 - 遠距醫療與健康管理 2026年期末報告網站
          </p>
          <p className="text-slate-500">
            指導教授：張祐倉 老師 | 期末學生組長代碼：劉丞崴 (學號: 112B03259)
          </p>
          <div className="pt-2 text-[10px] text-teal-500/70">
            © 2026 CJCU HCA. Healthcare Informatics Platform Simulating. 100% Client-Side State Locked.
          </div>
        </div>
      </footer>
    </div>
  );
}
