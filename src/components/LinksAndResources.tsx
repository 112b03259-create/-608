/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  Laptop, Video, HelpCircle, FileAudio, ExternalLink, 
  Award, Sparkles, AlertCircle, HeartPulse, Landmark, Users, CheckCircle 
} from "lucide-react";

interface Chapter {
  time: string;
  title: string;
  desc: string;
}

interface VideoData {
  id: string;
  tabLabel: string;
  title: string;
  url: string;
  embedUrl: string;
  description: string;
  badge: string;
  badgeBg: string;
  badgeText: string;
  chapters: Chapter[];
}

export default function LinksAndResources() {
  const videos: VideoData[] = [
    {
      id: "v1",
      tabLabel: "成果實機演示 (Demo)",
      title: "影片 I：遠距長照在宅系統・實機演示",
      url: "https://youtu.be/H_jGaCPc7mc",
      embedUrl: "https://www.youtube.com/embed/H_jGaCPc7mc",
      description: "在宅長照遠距醫療系統 - 實體連線與數據交互、病患註冊掛號、健保IC晶片卡防伪安全驗證及整合 BLE 監測之實機全紀錄。",
      badge: "實機操作演示",
      badgeBg: "bg-teal-50 text-teal-700 border-teal-200",
      badgeText: "醫療科技展示",
      chapters: [
        { time: "00:00 - 02:00", title: "系統登錄與健保相機模擬", desc: "病患真實登錄與相機模擬，無縫串聯長榮大學智慧電子化病歷後台安全驗證。" },
        { time: "02:00 - 05:30", title: "BLE 藍牙數據連線交互", desc: "低功耗藍牙智能設備一鍵檢測，心率血氧與健康體徵數據免手寫安全同步。" },
        { time: "05:30 - 08:34", title: "一維化後台診察儀表板進程", desc: "醫護端大數據整合看板與病患掛號隊列實機批核，演示完整閉環在宅照護。" }
      ]
    },
    {
      id: "v2",
      tabLabel: "口頭簡報與 AI 導聆 (Presentation)",
      title: "影片 II：專題口頭簡報暨 NotebookLM 智慧導聆",
      url: "https://youtu.be/HxXCxf8-gc4",
      embedUrl: "https://www.youtube.com/embed/HxXCxf8-gc4",
      description: "長榮大學醫務管理學系期末口頭簡報發表，深度融入 Google NotebookLM 生成智慧雙人語音對話 (SaaS雲端部署、10分鐘照顧圈)。",
      badge: "口頭簡報發表",
      badgeBg: "bg-red-50 text-red-700 border-red-200",
      badgeText: "長榮大學 醫管系",
      chapters: [
        { time: "00:00 - 02:02", title: "專題開篇與時間軸研發", desc: "遠距醫護痛點解析，及系統開發4大黃金階段（需求、架構、開發與優化）。" },
        { time: "02:02 - 03:23", title: "BLE 藍牙數據大變革", desc: "精準對比傳統手寫登載與 BLE 低功耗藍牙傳輸技術，自動化安全寫入省時省力。" },
        { time: "03:23 - 04:51", title: "掛號流程與晶片卡防偽", desc: "探討健保卡照片辨識流程、HIS 後台快速登入密碼驗證技術詳解。" },
        { time: "04:51 - 06:15", title: "真實測試與 ADL 顯著成效", desc: "5位同學模擬在全生命週期照護下，日常生活活動（ADL）量表從76優化至80分。" },
        { time: "06:15 - 08:35", title: "商業營運「10分鐘照顧圈」", desc: "打造以在宅病患為出發點的「10分鐘照顧圈」，並解析三層級 SaaS 訂閱商務藍圖。" }
      ]
    }
  ];

  const [activeVideoId, setActiveVideoId] = useState<string>("v1");
  const currentVideo = videos.find(v => v.id === activeVideoId) || videos[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in" id="links-and-resources-root">
      {/* Page Title */}
      <div className="text-center md:text-left mb-10 pb-6 border-b border-slate-200">
        <span className="bg-sky-50 text-sky-700 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide border border-sky-200">
          報告多媒體與雲端連結
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2 tracking-tight">
          NotebookLM 與 雙 YouTube 發表精華影音
        </h2>
        <p className="text-sm sm:text-base text-slate-500 mt-1">
          本頁整合團隊期末專案口頭報告的兩大核心發表影片，以及 Google NotebookLM 音訊，呈現完整學位研究成果。
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: YouTube Video Embed with Tabs (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Interactive Stateful Video Switch Tab Bar */}
          <div className="bg-slate-100 p-1.5 rounded-2xl flex gap-2 border border-slate-200/60 shadow-inner">
            {videos.map((vid) => (
              <button
                key={vid.id}
                onClick={() => setActiveVideoId(vid.id)}
                className={`flex-1 py-3 px-2 sm:px-4 rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 flex items-center justify-center gap-1.5 ${
                  activeVideoId === vid.id
                    ? "bg-white text-[#1E5AA8] shadow-sm scale-[1.01]"
                    : "text-slate-500 hover:text-slate-950 hover:bg-white/40"
                }`}
              >
                <Video className={`w-4 h-4 ${activeVideoId === vid.id ? "text-teal-500 animate-pulse" : "text-slate-400"}`} />
                <span className="truncate">{vid.tabLabel}</span>
              </button>
            ))}
          </div>

          <div className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 shadow-sm">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4">
              <div>
                <span className="bg-[#1E5AA8]/5 text-[#1E5AA8] border border-[#1E5AA8]/15 text-[10px] sm:text-xs px-2.5 py-0.5 rounded-full font-bold">
                  {currentVideo.badge}
                </span>
                <h3 className="text-base sm:text-lg font-black text-slate-900 mt-1.5">
                  {currentVideo.title}
                </h3>
              </div>
              <a 
                href={currentVideo.url} 
                target="_blank" 
                rel="noreferrer"
                className="text-xs text-red-650 text-red-600 hover:text-red-700 font-bold flex items-center gap-1 transition-all self-end sm:self-center shrink-0"
              >
                <span>外部播放</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
 
            {/* Video Container Aspect Ratio */}
            <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-slate-950 shadow-md">
              <iframe 
                className="absolute top-0 left-0 w-full h-full border-0"
                src={currentVideo.embedUrl}
                title={currentVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              ></iframe>
            </div>
 
            {/* Video Metadata */}
            <div className="mt-4 flex flex-col gap-3 bg-slate-50 p-4 rounded-xl border border-slate-200/50">
              <div className="flex flex-wrap justify-between items-center text-xs text-slate-500 gap-2">
                <div className="flex-1 min-w-0 pr-2">
                  <span className="font-bold text-slate-800">簡報主題：</span>
                  <span className="text-slate-600 font-medium">{currentVideo.description}</span>
                </div>
                <div className={`px-2.5 py-1 rounded text-[10px] font-bold border ${currentVideo.badgeBg} shrink-0`}>
                  {currentVideo.badgeText}
                </div>
              </div>
              <div className="border-t border-slate-200/50 pt-3 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                <span className="text-xs text-slate-400">行動觀看短網址：</span>
                <a 
                  href={currentVideo.url}
                  target="_blank" 
                  rel="noreferrer"
                  className="font-mono text-xs text-blue-600 hover:text-blue-700 font-bold flex items-center gap-1 underline break-all"
                >
                  <span>{currentVideo.url}</span>
                  <ExternalLink className="w-3 h-3 text-blue-600" />
                </a>
              </div>
            </div>
 
            {/* Video Timeline Chapters */}
            <div className="mt-6 border-t border-slate-100 pt-6">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-500 animate-pulse" />
                本日播放影片 重點章節導覽 (Video Highlights)
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentVideo.chapters.map((chap, cIdx) => (
                  <div 
                    key={cIdx} 
                    className={`p-3 bg-slate-50/50 rounded-xl border border-slate-150 hover:border-[#1E5AA8]/30 hover:shadow-xs transition-all duration-300 ${
                      currentVideo.chapters.length === 5 && cIdx === 4 ? "sm:col-span-2" : ""
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono text-[9px] sm:text-[10px] font-bold text-blue-800 bg-blue-50 px-1.5 py-0.5 rounded shrink-0">
                        {chap.time}
                      </span>
                      <span className="font-bold text-slate-800 text-xs truncate">
                        {chap.title}
                      </span>
                    </div>
                    <p className="text-[10.5px] text-slate-500 leading-normal">
                      {chap.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
 
        {/* Right Column: NotebookLM and metadata cards (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* NotebookLM box */}
          <div className="bg-gradient-to-br from-teal-900 via-slate-900 to-slate-950 text-white rounded-3xl p-6 sm:p-8 border border-teal-500/10 shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
              <FileAudio className="w-48 h-48 text-teal-400" />
            </div>

            <div className="relative z-10">
              <span className="bg-teal-500/15 border border-teal-500/30 text-teal-300 font-bold px-2.5 py-0.5 rounded text-[10px] uppercase tracking-wide">
                Google AI 報告賦能
              </span>
              
              <h3 className="text-xl font-bold text-teal-100 mt-3 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-teal-400 animate-pulse" />
                NotebookLM 智慧助理
              </h3>

              <p className="text-slate-300 text-xs sm:text-sm mt-3 leading-relaxed">
                本組將通訊診療法規新制、健康台灣國策指引與智慧長照 3.0 等三大理論基礎上傳至 <strong>Google NotebookLM</strong>，生成了極高擬真度的智慧醫療雙人對話 Podcast 與文字大綱。
              </p>

              <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800 mt-5 space-y-2.5 text-xs text-slate-300">
                <div className="flex justify-between items-center">
                  <span>語音導聆主題:</span>
                  <span className="font-semibold text-teal-300">2026在宅醫療先鋒</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>AI 對話格式:</span>
                  <span className="font-semibold text-teal-300">Dual-Host Academic Audio</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>文獻來源數:</span>
                  <span className="font-semibold text-teal-300">12 份高階醫療期刊</span>
                </div>
              </div>

              {/* Action Link to NotebookLM */}
              <a 
                href="https://notebooklm.google.com/" 
                target="_blank" 
                rel="noreferrer"
                className="mt-6 w-full py-3 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold rounded-xl text-xs sm:text-sm transition-all flex items-center justify-center gap-1.5 shadow-lg shadow-teal-500/10"
              >
                <span>立即開啟 NotebookLM 知識庫</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Academic information block */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
            <h4 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-1.5 border-b pb-2">
              <Award className="w-5 h-5 text-teal-600" />
              報告學位與開課資訊
            </h4>
            <div className="text-xs text-slate-600 space-y-2">
              <div className="flex justify-between py-1 border-b border-slate-50">
                <span className="text-slate-400">學術機構:</span>
                <span className="font-semibold text-slate-900">長榮大學 (CJCU)</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-50">
                <span className="text-slate-400">修習部門:</span>
                <span className="font-semibold text-slate-900">醫務管理學系 (HCA)</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-50">
                <span className="text-slate-400">大專學生:</span>
                <span className="font-semibold text-slate-900">劉丞崴 (組長)</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-50">
                <span className="text-slate-400">授課教授:</span>
                <span className="font-semibold text-slate-900">張祐倉 老師</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-400">製成年限:</span>
                <span className="font-semibold text-teal-700">2026年 (中華民國115年) 期末</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Footer support citation */}
      <div className="mt-10 bg-slate-50 border border-slate-200 rounded-2xl p-5 text-center text-xs text-slate-500 leading-relaxed flex flex-col sm:flex-row justify-between items-center gap-3">
        <div className="flex items-center gap-1.5 text-teal-700">
          <Landmark className="w-4 h-4" />
          <span>長榮大學醫務管理學系 專業衛教系列報告</span>
        </div>
        <div>
          <span>技術支持：長榮大學智慧電子化病歷學術研究部 / AI Studio 組件</span>
        </div>
      </div>

    </div>
  );
}
