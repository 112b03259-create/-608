/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { RESEARCH_CONTENT } from "../data";
import { FileText, Cpu, Heart, ChevronRight, TrendingUp, Compass, Landmark, Users } from "lucide-react";

export default function PartA() {
  const { title, subtitle, introduction, sections, summary } = RESEARCH_CONTENT.partA;
  const [activeSection, setActiveSection] = useState<string>("telehealth");

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in" id="part-a-container">
      {/* Title Header */}
      <div className="text-center md:text-left mb-10 pb-6 border-b border-slate-200">
        <span className="bg-teal-50 text-teal-700 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide border border-teal-200">
          理論與政策研究
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2 tracking-tight">
          {title}
        </h2>
        <p className="text-sm sm:text-base text-slate-500 mt-1">
          {subtitle}
        </p>
      </div>

      {/* Intro Block */}
      <div className="bg-gradient-to-r from-teal-50 to-emerald-50 rounded-2xl p-6 sm:p-8 border border-teal-100/50 shadow-sm mb-10">
        <div className="flex gap-4">
          <div className="p-3 bg-teal-600 rounded-xl h-fit text-white shrink-0 shadow-lg shadow-teal-600/10">
            <Landmark className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-900 text-lg">2026年學術專題前言</h3>
            <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
              {introduction}
            </p>
          </div>
        </div>
      </div>

      {/* Main Structural Content: 3 Blocks with Bento grid design & Details Selection */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
        {/* Navigation Sidebar (Section Selector) */}
        <div className="lg:col-span-4 flex flex-col gap-3">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1 px-1">核心研討主題</h4>
          {sections.map((sec) => {
            let Icon = FileText;
            if (sec.id === "healthy-taiwan") Icon = Heart;
            if (sec.id === "smart-care") Icon = Cpu;

            const isActive = activeSection === sec.id;

            return (
              <button
                key={sec.id}
                onClick={() => setActiveSection(sec.id)}
                className={`text-left p-4 rounded-xl border transition-all ${
                  isActive
                    ? "bg-slate-900 border-slate-950 text-white shadow-md shadow-slate-900/10"
                    : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${isActive ? "bg-teal-500 text-slate-950" : "bg-slate-100 text-slate-500"}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-teal-500 block tracking-wider">{sec.badge}</span>
                    <h5 className="font-bold text-sm sm:text-base mt-0.5">{sec.title.substring(sec.title.indexOf(" ") + 1)}</h5>
                  </div>
                </div>
              </button>
            );
          })}

          {/* Quick Academic Meta */}
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 mt-4 text-xs text-slate-500">
            <h5 className="font-semibold text-slate-800 mb-2 flex items-center gap-1">
              <Users className="w-3.5 h-3.5 text-teal-600" />
              醫學管理學系導読
            </h5>
            <p className="leading-relaxed">
              因應 2025 年台灣邁入超高齡社會，2026年衛福部政策高度仰賴視訊健保與無牆醫院。本報告結合醫務管理與長照自動化，進行跨領域統整。
            </p>
          </div>
        </div>

        {/* Detailed Display Panel */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col justify-between">
          {sections.map((sec) => {
            if (sec.id !== activeSection) return null;

            return (
              <div key={sec.id} className="animate-fade-in flex flex-col h-full justify-between">
                <div>
                  <div className="flex items-center justify-between gap-4 mb-4 pb-4 border-b border-slate-100">
                    <h4 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-teal-500"></span>
                      {sec.title}
                    </h4>
                    <span className="bg-teal-50 text-teal-700 border border-teal-200 text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                      {sec.badge}
                    </span>
                  </div>

                  <div className="prose max-w-none text-slate-600 text-sm sm:text-base leading-relaxed space-y-4">
                    {sec.content.split("\n\n").map((para, i) => {
                      if (para.startsWith("- **")) {
                        // Bullet point parse
                        return (
                          <div key={i} className="pl-4 border-l-2 border-teal-400 py-1 my-3 bg-slate-50/50 rounded-r-lg pr-3">
                            {para.split("\n").map((line, idx) => {
                              const boldPart = line.match(/\*\*(.*?)\*\*/);
                              const titleText = boldPart ? boldPart[1] : "";
                              const descText = line.replace(/\*\*.*?\*\*\s*:\s*/, "").replace("- ", "");
                              return (
                                <p key={idx} className="text-xs sm:text-sm text-slate-700 my-1">
                                  <strong className="text-teal-900">{titleText}</strong>: {descText}
                                </p>
                              );
                            })}
                          </div>
                        );
                      }
                      return <p key={i}>{para}</p>;
                    })}
                  </div>
                </div>

                {/* Stat block */}
                <div className="mt-8 bg-slate-50 rounded-xl p-5 border border-slate-100 flex items-center gap-5">
                  <div className="text-3xl sm:text-4xl font-extrabold text-teal-600 tracking-tight font-mono">
                    {sec.stat.value}
                  </div>
                  <div className="text-xs sm:text-sm text-slate-500 font-medium">
                    {sec.stat.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Summary Footer Section */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 block relative overflow-hidden shadow-lg border border-teal-500/10">
        <div className="absolute right-0 bottom-0 opacity-10 translate-x-1/4 translate-y-1/4 pointer-events-none">
          <TrendingUp className="w-96 h-96 text-teal-400" />
        </div>
        <div className="relative z-10">
          <h4 className="font-bold text-teal-400 text-sm uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <Compass className="w-4 h-4" />
            PART A 綜論總結
          </h4>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-4xl">
            {summary}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="bg-slate-800 border border-slate-700 text-xs text-slate-300 px-3 py-1 rounded-full">中央健康保險法</span>
            <span className="bg-slate-800 border border-slate-700 text-xs text-slate-300 px-3 py-1 rounded-full">科技長照一站式</span>
            <span className="bg-slate-800 border border-slate-700 text-xs text-slate-300 px-3 py-1 rounded-full">賴清德 888 政策</span>
          </div>
        </div>
      </div>
    </div>
  );
}
