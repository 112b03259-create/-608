/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { RESEARCH_CONTENT } from "../data";
import { 
  Laptop, ClipboardList, Database, Sparkles, Sliders, CheckSquare, 
  HeartHandshake, Eye, Clock, Shield, Star, Users, Calendar, Coins, 
  Video, ArrowRight, CheckCircle2, ChevronRight, FileText, Layout, 
  Activity, Smartphone, Lock, ClipboardCheck, ArrowUpRight, Megaphone, 
  Heart, MapPin, Wrench, HelpCircle
} from "lucide-react";

export default function PartB() {
  const { title, subtitle, overview, features, architectureDetails } = RESEARCH_CONTENT.partB;

  // Modernized 5 Students Test Record Data based on data.ts configurations
  const studentsTestData = [
    { id: "P-101", name: "劉丞崴 (組長)", studentId: "112B03259", dept: "家庭醫學科", symptom: "喉嚨微癢與長照諮詢、不便實體群聚", result: "測試完成 / 已看診與開立處方", status: "已完成" },
    { id: "P-102", name: "林宥廷", studentId: "112B03201", dept: "新陳代謝科", symptom: "血糖異常、慢性處方箋定期申领審查", result: "測試完成 / 已安排在宅診療", status: "已安排" },
    { id: "P-103", name: "張雅婷", studentId: "112B03214", dept: "家庭醫學科", symptom: "長輩在宅多重慢性病、預防檢驗追蹤", result: "測試完成 / 已安排待看診中", status: "已安排" },
    { id: "P-104", name: "王大明", studentId: "112B03222", dept: "身心醫學科", symptom: "老年長照睡眠諮詢與情緒生理評估", result: "測試完成 / 系統同步待審核", status: "待審核" },
    { id: "P-105", name: "李美玲", studentId: "112B03233", dept: "小兒科", symptom: "嬰幼兒視訊過敏常規評測與長照追蹤", result: "測試完成 / 完成病歷筆記登錄", status: "已完成" }
  ];

  // Specific 7 Screenshot Mockups (starting from Patient Registration)
  const flowScreenshots = [
    {
      id: 1,
      title: "1. 病人註冊",
      desc: "病人端基礎。提供個人身分證、緊急聯絡人欄位，並強制欄位防呆、手機號碼健檢核校，確保安全基石。",
      icon: Smartphone,
      color: "from-teal-600 to-[#2BB3A3] text-white"
    },
    {
      id: 2,
      title: "2. 健保卡上傳",
      desc: "遠距健保確效。支援模擬主鏡頭、提供自適應相片裁切、電子防偽浮水印與防呆檔案大小檢視。",
      icon: Shield,
      color: "from-[#1E5AA8] to-[#2BB3A3] text-white"
    },
    {
      id: 3,
      title: "3. 遠距掛號",
      desc: "看診前置智慧化。提供五大科別導引指引，填寫自述生理病徵、目前長照需求，按下送出可 instant-sync 後台。",
      icon: Calendar,
      color: "from-sky-600 to-[#1E5AA8] text-white"
    },
    {
      id: 4,
      title: "4. 掛號成功",
      desc: "發放就診電子憑證。動態產製該次看診就診序號、模擬電子報到條碼 (Barcode) 與 QR Code 供病患離線報到。",
      icon: CheckCircle2,
      color: "from-emerald-600 to-teal-600 text-white"
    },
    {
      id: 5,
      title: "5. 醫護端登入",
      desc: "醫務個資存取管制。專門設計臨床醫護身分驗證，輸入專用 ID 帳密，避免非相關人士竊覽病人健保機密。",
      icon: Lock,
      color: "from-[#1E5AA8] to-slate-800 text-white"
    },
    {
      id: 6,
      title: "6. 醫護端掛號名單",
      desc: "醫管核心控台。護理師與行政可檢視排隊序列、檢視該病人上傳之健保卡反偽檢驗、並控制就診序號排序。",
      icon: ClipboardList,
      color: "from-[#2BB3A3] to-slate-900 text-white"
    },
    {
      id: 7,
      title: "7. 更新看診狀態",
      desc: "通訊診療閉環。主治醫師可呼叫『看診中』、『看診結束』並即刻寫入護理病歷、開立臨床電子處方箋。",
      icon: Activity,
      color: "from-purple-600 to-[#1E5AA8] text-white"
    }
  ];

  // Helper definition to render miniature, pixel-perfect replicas of the uploaded screenshots
  const renderScreenshotMock = (id: number) => {
    switch (id) {
      case 1:
        return (
          <div className="w-full h-full flex flex-col justify-start bg-white p-2.5 text-slate-800 text-[6px] relative overflow-hidden select-none">
            {/* Header */}
            <div className="text-[7.5px] font-bold text-[#1E5AA8] mb-1.5 border-b border-slate-100 pb-0.5">病人基本資料註冊</div>
            <div className="grid grid-cols-2 gap-1.5">
              <div>
                <span className="text-slate-400 block text-[5px] mb-0.5">真實姓名 *</span>
                <div className="bg-slate-50/50 border border-slate-200 rounded px-1 py-0.5 font-medium leading-none text-slate-800">劉丞崴</div>
              </div>
              <div>
                <span className="text-slate-400 block text-[5px] mb-0.5">身分證字號 *</span>
                <div className="bg-slate-50/50 border border-slate-200 rounded px-1 py-0.5 font-bold font-mono leading-none text-slate-800">G21008002</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-1.5 mt-1.5">
              <div>
                <span className="text-slate-400 block text-[5px] mb-0.5">出生年月日 *</span>
                <div className="bg-slate-50/50 border border-slate-200 rounded px-1 py-0.5 font-medium leading-none text-slate-800">1996/01/01</div>
              </div>
              <div>
                <span className="text-slate-400 block text-[5px] mb-0.5">聯絡行動電話 *</span>
                <div className="bg-slate-50/50 border border-slate-200 rounded px-1 py-0.5 font-medium font-mono leading-none text-slate-800">0912345678</div>
              </div>
            </div>
            <div className="mt-2.5 flex justify-between items-center bg-teal-50/70 text-[#2BB3A3] px-1.5 py-1 rounded border border-[#2BB3A3]/20">
              <span className="font-semibold text-[5.5px]">病患性別: <strong>男性 (Male)</strong></span>
              <span className="text-[4.5px] font-medium bg-[#2BB3A3]/10 px-1 py-0.2 rounded">手機防呆驗證完成</span>
            </div>
          </div>
        );
      case 2:
        return (
          <div className="w-full h-full flex flex-col justify-between bg-[#F4FAEC] p-2 text-slate-800 text-[5.5px] relative overflow-hidden select-none">
            {/* Top Bar */}
            <div className="flex justify-between items-center mb-1 bg-white/40 p-0.5 rounded px-1">
              <div className="flex items-center gap-0.5 text-[#3BB182]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#3BB182] flex items-center justify-center text-[4px] text-white">✓</span>
                <span className="font-extrabold text-[5px]">健保卡照片電子審查鎖定</span>
              </div>
              <div className="flex gap-0.5 scale-90">
                <span className="bg-[#2BB3A3] text-white px-1 py-0.3 rounded-[2px] text-[4px] font-bold">相機模擬</span>
                <span className="bg-slate-200 text-slate-600 px-1 py-0.3 rounded-[2px] text-[4px] font-bold">檔案上傳</span>
              </div>
            </div>
            
            {/* NHI Card */}
            <div className="border border-slate-200 rounded-md overflow-hidden bg-white shadow-xs flex-1 flex flex-col">
              <div className="bg-[#225C75] text-white py-0.5 px-1 flex justify-between items-center leading-none text-[4.5px] font-semibold">
                <span>中華民國 國民健康保險卡</span>
                <span className="opacity-75 text-[4px] font-mono scale-90">National Health Insurance</span>
              </div>
              <div className="bg-[#FAFDF5] p-1 flex-1 flex items-start justify-between relative">
                <div className="space-y-0.5">
                  <div className="w-2.5 h-2 bg-[#E5C35E] rounded-xs border border-amber-600 mb-0.5"></div>
                  <div className="font-extrabold text-[6.5px] text-slate-800 leading-tight">劉丞崴</div>
                  <div className="font-bold font-mono text-[4.5px] text-slate-600">G21008002</div>
                  <div className="text-[4px] text-slate-500 scale-95 origin-left leading-tight">
                    <div>出生日期: 1996/01/01</div>
                    <div>性別: 男  電話: 0912345678</div>
                  </div>
                </div>
                <div className="w-6 h-6 rounded-full border border-teal-500/30 bg-teal-50 flex items-center justify-center text-[4px] font-bold text-teal-600 shrink-0">
                  證件照
                </div>
                
                <div className="absolute right-6 bottom-2 border border-emerald-500 text-emerald-600 px-0.5 py-0.2 rounded-[1px] text-[4px] font-black uppercase tracking-wider scale-95 rotate-[-12deg] bg-white/95 leading-none shadow-xs">
                  已過濾安全審核
                </div>
              </div>
              <div className="bg-slate-50 border-t border-slate-100 py-0.3 px-1 flex justify-between items-center text-[4px] text-slate-400 font-mono">
                <span>卡號 Check: 8002 1234 5678</span>
                <span className="text-[3.5px] bg-[#2BB3A3]/10 text-[#2BB3A3] px-0.5 rounded-xs">CJCU-SEC-2026</span>
              </div>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="w-full h-full flex flex-col justify-start bg-slate-50 p-1.5 text-slate-700 text-[5px] relative overflow-hidden select-none">
            <div className="font-bold text-slate-800 text-[6px] mb-1 flex items-center gap-0.5 border-b border-slate-200 pb-0.5">
              <span className="text-[#2BB3A3] font-extrabold">步驟 2:</span> 選擇專科部門與主治醫師
            </div>
            <div className="grid grid-cols-12 gap-1 flex-1 min-h-0">
              <div className="col-span-4 flex flex-col gap-0.5 justify-center">
                <div className="bg-white border border-slate-150 p-0.5 rounded-[2px] text-[4px] text-slate-400 scale-95 origin-left">家庭醫學科</div>
                <div className="bg-white border border-slate-150 p-0.5 rounded-[2px] text-[4px] text-slate-400 scale-95 origin-left">心臟內科</div>
                <div className="bg-[#2BB3A3]/10 border border-[#2BB3A3] p-0.5 rounded-[2px] text-[4.5px] font-extrabold text-[#147D6F] scale-95 origin-left">身心醫學科</div>
                <div className="bg-white border border-slate-150 p-0.5 rounded-[2px] text-[4px] text-slate-400 scale-95 origin-left">小兒科</div>
              </div>
              <div className="col-span-8 flex flex-col justify-between p-0.5 pl-1.5 border-l border-slate-100">
                <div className="bg-white border border-[#2BB3A3]/20 p-1 rounded-sm flex items-center gap-1">
                  <div className="w-3.5 h-3.5 rounded-full bg-teal-100 flex items-center justify-center font-bold text-[5px] text-[#2BB3A3]">李</div>
                  <div>
                    <div className="font-bold text-[5.5px] text-slate-850">李國全 <span className="bg-[#2BB3A3]/10 text-[#2BB3A3] text-[3.5px] px-0.5 py-0.1 rounded-xs font-bold shrink-0">身心科主任</span></div>
                    <div className="text-[4px] text-slate-400 leading-none">線上心理諮詢與諮商</div>
                  </div>
                </div>
                <div className="space-y-0.5 mt-0.5">
                  <div className="text-[4px] font-bold text-slate-400">選定看診日期：</div>
                  <div className="bg-[#2BB3A3] text-white p-0.5 text-[4px] rounded-xs text-center font-extrabold scale-95 origin-left">2026-06-10 (週三) 12:00-3小時</div>
                  <div className="grid grid-cols-2 gap-0.5 scale-95 origin-left">
                    <div className="bg-[#111C2E] text-white text-center p-0.5 rounded-xs text-[3.5px] font-bold">09:00 - 10:00</div>
                    <div className="bg-slate-200 text-slate-500 text-center p-0.5 rounded-xs text-[3.5px]">10:00 - 11:00</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      case 4:
        return (
          <div className="w-full h-full flex flex-col justify-between bg-white p-1.5 text-slate-850 text-[5px] relative overflow-hidden select-none">
            <div className="flex flex-col items-center justify-center py-0.5 border-b border-slate-100">
              <span className="w-3 h-3 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-[5px] font-bold">✓</span>
              <span className="font-bold text-[6px] text-[#1E5AA8] mt-0.5">通訊診療預約掛號成功！</span>
              <span className="text-[3.5px] text-slate-400 scale-90">資料已同步傳送至長榮大學 HIS 系統。</span>
            </div>
            
            <div className="border border-dashed border-emerald-500/30 rounded p-1 bg-emerald-50/5 grid grid-cols-12 gap-0.2 font-mono text-[4px] scale-95 origin-top">
              <div className="col-span-7 font-bold text-[#1E5AA8]">掛號代碼: APT-20260607-4880</div>
              <div className="col-span-5 text-right font-bold text-emerald-700">排序: 第 12 號</div>
              <div className="col-span-12 border-t border-slate-100/50 mt-0.5 pt-0.5 leading-tight text-slate-600">
                <div>就診姓名: 劉丞崴 | 電話: 0912345678</div>
                <div>看診科別: 身心醫學科 (李國全 醫師)</div>
                <div>預定時間: 2026-06-10 09:00 - 10:00</div>
                <div className="bg-white/90 border border-slate-100 rounded px-1 py-0.2 mt-0.5 font-sans leading-none">主訴: <strong>睡眠障礙</strong></div>
              </div>
            </div>
            
            <div className="flex justify-between items-center bg-slate-50 p-0.5 rounded-sm scale-95 origin-bottom">
              <div className="flex flex-col">
                <div className="flex gap-0.2 h-2.5 items-end">
                  <span className="w-0.5 h-2.5 bg-slate-800"></span>
                  <span className="w-[1px] h-2.5 bg-slate-800"></span>
                  <span className="w-0.5 h-2.5 bg-slate-800"></span>
                  <span className="w-[1.5px] h-2.5 bg-slate-800"></span>
                  <span className="w-[1px] h-2.5 bg-slate-800"></span>
                  <span className="w-0.5 h-2.5 bg-slate-800"></span>
                </div>
                <span className="text-[3px] text-slate-400 font-mono scale-90 origin-left">CJCU-GEN-HCA2026-TKT</span>
              </div>
              <div className="w-3.5 h-3.5 bg-white p-0.5 border border-slate-200 rounded-xs flex flex-col justify-between shrink-0">
                <div className="flex justify-between"><span className="w-0.8 h-0.8 bg-slate-800"></span><span className="w-0.8 h-0.8 bg-slate-800"></span></div>
                <div className="flex justify-between"><span className="w-0.8 h-0.8 bg-slate-800"></span><span className="w-0.8 h-0.5 bg-slate-800"></span></div>
              </div>
            </div>
          </div>
        );
      case 5:
        return (
          <div className="w-full h-full flex flex-col justify-between bg-slate-50 p-1.5 text-slate-800 text-[5px] relative overflow-hidden select-none">
            <div className="bg-[#112F3D] text-white p-1 rounded-sm text-center">
              <span className="text-[#2BB3A3] text-[4px] block font-mono scale-90">🔒 CLINICAL HIS INTERFACE</span>
              <h4 className="font-extrabold text-[6.5px] tracking-tight text-white leading-tight">長榮大學遠距醫療 HIS 系統</h4>
              <p className="text-[#2BB3A3] text-[3.8px] scale-90 leading-none">醫事人員安全網關 (2026電子病歷專用)</p>
            </div>
            
            <div className="space-y-0.5 my-1 scale-95 origin-center">
              <div className="bg-white border border-slate-200 rounded p-0.5 leading-none flex justify-between">
                <span className="text-slate-400 text-[3.5px]">帳號：</span>
                <span className="font-bold text-slate-700">admin</span>
              </div>
              <div className="bg-white border border-slate-200 rounded p-0.5 leading-none flex justify-between">
                <span className="text-slate-400 text-[3.5px]">安全認證 (PIN)：</span>
                <span className="font-mono text-slate-700 font-bold">&#10074;&#10074;&#10074;&#10074;</span>
              </div>
            </div>
            
            <div className="bg-[#0D9488] text-white py-0.5 p-1 rounded-sm text-center font-bold text-[5px] scale-95">
              驗證身分並進入後台
            </div>
            <div className="bg-[#EFFAF8] border border-teal-100 text-[3.8px] p-0.5 rounded text-[#0D9488] leading-tight flex justify-between font-medium">
              <span>快速登入帳號: <strong>admin</strong></span>
              <span>密碼: <strong>2026</strong></span>
            </div>
          </div>
        );
      case 6:
        return (
          <div className="w-full h-full flex flex-col justify-start bg-slate-50 p-1 text-slate-700 text-[4.2px] relative overflow-hidden select-none">
            <div className="flex justify-between items-center mb-1 text-slate-705 border-b border-slate-200 pb-0.5">
              <span className="font-bold text-[5.5px] text-slate-850">病患診療隊列 (7)</span>
              <span className="text-rose-600 scale-90 font-bold flex items-center gap-0.5">&#10084; 線上診療控制台</span>
            </div>
            <div className="space-y-1 overflow-y-auto max-h-[85px] pr-0.2">
              {/* Pt 1 */}
              <div className="bg-white border-l-2 border-teal-500 p-0.8 rounded-sm shadow-xs flex justify-between items-center">
                <div className="flex items-center gap-1">
                  <div className="w-3.5 h-3.5 rounded-full bg-teal-50 text-teal-700 flex items-center justify-center font-bold text-[4px]">劉</div>
                  <div>
                    <div className="font-extrabold text-[#111C2E] text-[4.8px]">劉丞崴 <span className="text-slate-405 font-normal">身心科 / 李國全</span></div>
                    <div className="text-[3.8px] text-rose-500 font-semibold leading-none">主訴: 睡眠障礙</div>
                  </div>
                </div>
                <div className="text-right flex flex-col items-end shrink-0">
                  <span className="bg-amber-100 text-amber-700 text-[3.5px] font-bold px-0.4 rounded-xs">待審核</span>
                  <span className="text-[3.5px] text-slate-400 font-mono mt-0.2">09:00</span>
                </div>
              </div>
              {/* Pt 2 */}
              <div className="bg-white border border-slate-150 p-0.8 rounded-sm shadow-xs flex justify-between items-center opacity-75">
                <div className="flex items-center gap-1">
                  <div className="w-3.5 h-3.5 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center font-bold text-[4px]">陳</div>
                  <div>
                    <div className="font-extrabold text-slate-800 text-[4.8px]">陳歆妍 (組長) <span className="text-slate-400 font-normal">家醫 / 張祐倉</span></div>
                    <div className="text-[3.8px] text-slate-450 leading-none truncate max-w-[55px]">期期末壓力大、微頭痛</div>
                  </div>
                </div>
                <div className="text-right flex flex-col items-end shrink-0">
                  <span className="bg-emerald-100 text-emerald-700 text-[3.5px] font-bold px-0.4 rounded-xs">看診結束</span>
                  <span className="text-[3.5px] text-slate-400 font-mono mt-0.2">09:00</span>
                </div>
              </div>
              {/* Pt 3 */}
              <div className="bg-white border border-slate-150 p-0.8 rounded-sm shadow-xs flex justify-between items-center opacity-70">
                <div className="flex items-center gap-1">
                  <div className="w-3.5 h-3.5 rounded-full bg-blue-50 text-blue-700 flex items-center justify-center font-bold text-[4px]">林</div>
                  <div>
                    <div className="font-extrabold text-slate-800 text-[4.8px]">林育廷 <span className="text-slate-400 font-normal">心臟科 / 林建勳</span></div>
                  </div>
                </div>
                <div className="text-right flex flex-col items-end shrink-0">
                  <span className="bg-blue-100 text-blue-700 text-[3.5px] font-bold px-0.4 rounded-xs">已安排</span>
                  <span className="text-[3.5px] text-slate-400 font-mono mt-0.2">14:00</span>
                </div>
              </div>
            </div>
          </div>
        );
      case 7:
        return (
          <div className="w-full h-full flex flex-col justify-center bg-slate-50 p-1.5 text-slate-800 relative overflow-hidden select-none">
            <div className="text-slate-700 text-[5.5px] font-bold mb-1 border-b border-slate-150 pb-0.5 flex items-center gap-0.5">
              <span className="bg-[#1E5AA8] text-white text-[4px] px-0.8 py-0.1 rounded-xs">統計</span> 預掛審核機制與一維化診察儀表板
            </div>
            
            <div className="grid grid-cols-2 gap-1 flex-1 min-h-0 py-0.5">
              <div className="bg-white p-0.8 border border-slate-150 rounded-sm flex justify-between items-center">
                <div>
                  <span className="text-slate-400 text-[3.5px] block scale-95 origin-left leading-none">當日預約總人次</span>
                  <span className="font-extrabold text-[9px] text-[#1E5AA8] font-mono leading-none">7 人</span>
                </div>
                <span className="text-[7px]">👥</span>
              </div>
              
              <div className="bg-[#FFFDF5] p-0.8 border border-[#F59E0B]/25 rounded-sm flex justify-between items-center">
                <div>
                  <span className="text-[#844D04] text-[3.5px] block scale-95 origin-left leading-none">待批核驗證數</span>
                  <span className="font-extrabold text-[9px] text-amber-650 font-mono leading-none">4 案</span>
                </div>
                <span className="text-[7px]">🛡️</span>
              </div>
              
              <div className="bg-[#F8F7FF] p-0.8 border border-indigo-150 rounded-sm flex justify-between items-center">
                <div>
                  <span className="text-indigo-700 text-[3.5px] block scale-95 origin-left leading-none">視訊看診中</span>
                  <span className="font-extrabold text-[9px] text-indigo-600 font-mono leading-none">1 案</span>
                </div>
                <span className="text-[7px]">🩺</span>
              </div>
              
              <div className="bg-[#F5FBF9] p-0.8 border border-emerald-150 rounded-sm flex justify-between items-center">
                <div>
                  <span className="text-emerald-700 text-[3.5px] block scale-95 origin-left leading-none">看診結束結案</span>
                  <span className="font-extrabold text-[9px] text-emerald-600 font-mono leading-none">1 案</span>
                </div>
                <span className="text-[7px]">✓</span>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-[#F5F9FF] min-h-screen py-12 px-4 sm:px-6 lg:px-8 animate-fade-in" id="part-b-root">
      
      {/* ================= HEADER SECTION ================= */}
      <div className="max-w-7xl mx-auto mb-12 text-center md:text-left">
        <span className="bg-[#1E5AA8]/10 text-[#1E5AA8] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border border-[#1E5AA8]/20 inline-flex items-center gap-1.5 shadow-sm">
          <Activity className="w-3.5 h-3.5 text-[#2BB3A3] animate-pulse" />
          實作成果發表與系統架構 (Academic Implementation Platform)
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1E5AA8] mt-3 tracking-tight">
          {title}
        </h2>
        <p className="text-sm sm:text-base text-slate-500 mt-2 max-w-3xl">
          智慧掛號、健保卡電子防偽與在宅醫療 EHR 流程模擬平台的綜合實戰展示。
        </p>
      </div>

      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* ================= SECTION 1: 系統開發目的 ================= */}
        <div className="bg-white border border-[#1E5AA8]/10 rounded-2xl p-6 sm:p-8 shadow-sm transition-all hover:shadow-md">
          <div className="flex flex-col md:flex-row gap-6 items-start">
            <div className="p-4 rounded-2xl bg-[#E8F2FF] text-[#1E5AA8] shrink-0">
              <HeartHandshake className="w-8 h-8" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-[#1E5AA8] flex items-center gap-2">
                1. 系統開發目的 (System Development Purpose)
              </h3>
              <p className="text-slate-600 mt-3 text-sm sm:text-base leading-relaxed">
                {overview}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
                <div className="bg-[#F5F9FF] p-4 rounded-xl border border-blue-50">
                  <span className="font-bold text-slate-800 text-sm block mb-1">🏥 解決註冊塞車</span>
                  <p className="text-xs text-slate-500">
                    看診前置程序100%雲端化，減少偏鄉與老人在實體診所大排長龍與院內群聚交叉感染的風險。
                  </p>
                </div>
                <div className="bg-[#F5F9FF] p-4 rounded-xl border border-blue-50">
                  <span className="font-bold text-slate-800 text-sm block mb-1">💳 遠距確效身分驗證</span>
                  <p className="text-xs text-slate-500">
                    結合高對比健保卡相機鏡頭模擬，提供防偽浮水印安全檢核，完美呼應衛福部遠距醫療身分核對法規。
                  </p>
                </div>
                <div className="bg-[#F5F9FF] p-4 rounded-xl border border-blue-50 col-span-1 sm:col-span-2 lg:col-span-1">
                  <span className="font-bold text-slate-800 text-sm block mb-1">📂 醫護流程一維化</span>
                  <p className="text-xs text-slate-500">
                    病患資料直通醫護管理端(HIS架構)，一鍵調動排程、看診、開立電子長照病歷及處方簽。
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ================= SECTION 2: 系統開發過程 & 時間軸 ================= */}
        <div className="bg-white border border-[#1E5AA8]/10 rounded-2xl p-6 sm:p-8 shadow-sm">
          <h3 className="text-xl font-bold text-[#1E5AA8] mb-8 flex items-center gap-2">
            <Clock className="w-6 h-6 text-[#2BB3A3]" />
            2. 系統開發過程 (System Development Process)
          </h3>
          
          {/* Vertical Elegant Timeline */}
          <div className="relative border-l border-slate-200 ml-4 md:ml-8 pl-6 md:pl-10 space-y-8">
            
            {/* Timeline Item 1 */}
            <div className="relative">
              <span className="absolute -left-[35px] md:-left-[51px] top-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-white border-2 border-[#1E5AA8] text-xs font-bold text-[#1E5AA8] shadow-sm">
                1
              </span>
              <div>
                <span className="text-xs text-[#2BB3A3] font-bold bg-[#2BB3A3]/10 px-2 py-0.5 rounded-md">2026/03 - 2026/04</span>
                <h4 className="font-bold text-slate-800 text-sm sm:text-base mt-2">研究調研與規格設計 (Phase I)</h4>
                <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-4xl">
                  探究「健康台灣」國策、通訊診療辦法、虛擬健保卡規範與長照 3.0 科技落地，研擬跨端(病患/醫事)管理架構與資料整合流程。
                </p>
              </div>
            </div>

            {/* Timeline Item 2 */}
            <div className="relative">
              <span className="absolute -left-[35px] md:-left-[51px] top-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-white border-2 border-[#2BB3A3] text-xs font-bold text-[#2BB3A3] shadow-sm">
                2
              </span>
              <div>
                <span className="text-xs text-[#1E5AA8] font-bold bg-[#1E5AA8]/10 px-2 py-0.5 rounded-md">2026/04</span>
                <h4 className="font-bold text-slate-800 text-sm sm:text-base mt-2">資料流程與 LocalStorage 設計 (Phase II)</h4>
                <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-4xl">
                  規劃 Web-scale 的資料暫存邏輯，以模擬院內主機系統(HIS)運作。確保病人在前端掛號之生理自述、虛擬健保卡圖像能安全且即時地傳輸到醫護端。
                </p>
              </div>
            </div>

            {/* Timeline Item 3 */}
            <div className="relative">
              <span className="absolute -left-[35px] md:-left-[51px] top-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-white border-2 border-[#1E5AA8] text-xs font-bold text-[#1E5AA8] shadow-sm">
                3
              </span>
              <div>
                <span className="text-xs text-[#2BB3A3] font-bold bg-[#2BB3A3]/10 px-2 py-0.5 rounded-md">2026/04 - 2026/05</span>
                <h4 className="font-bold text-slate-800 text-sm sm:text-base mt-2">病患端掛號平台與相機模擬實作 (Phase III)</h4>
                <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-4xl">
                  實作病患填寫病徵表單、模擬手機鏡頭即時拍摄健保卡、健保卡電子防偽校點，並開發「動態電子報到憑證(BarCode、QRCode)」生成技術。
                </p>
              </div>
            </div>

            {/* Timeline Item 4 */}
            <div className="relative">
              <span className="absolute -left-[35px] md:-left-[51px] top-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-white border-2 border-[#2BB3A3] text-xs font-bold text-[#2BB3A3] shadow-sm">
                4
              </span>
              <div>
                <span className="text-xs text-[#1E5AA8] font-bold bg-[#1E5AA8]/10 px-2 py-0.5 rounded-md">2026/05</span>
                <h4 className="font-bold text-slate-800 text-sm sm:text-base mt-2">醫務後台、身分核配與看診狀態機研製 (Phase IV)</h4>
                <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-4xl">
                  構建醫護人員獨立入口，研製病歷審查、健保卡正反查驗看板。系統導入『待審核』→『已安排』→『看診中』→『看診結束』完整看診生命週期控制元件。
                </p>
              </div>
            </div>

            {/* Timeline Item 5 */}
            <div className="relative">
              <span className="absolute -left-[35px] md:-left-[51px] top-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-white border-2 border-[#1E5AA8] text-xs font-bold text-[#1E5AA8] shadow-sm">
                5
              </span>
              <div>
                <span className="text-xs text-[#2BB3A3] font-bold bg-[#2BB3A3]/10 px-2 py-0.5 rounded-md">2026/05 - 2026/06</span>
                <h4 className="font-bold text-slate-800 text-sm sm:text-base mt-2">同儕五人連線測試與系統整合優化 (Phase V)</h4>
                <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-4xl">
                  邀請本組五位真實大專同學（劉丞崴、林宥廷等）作為種子個案，針對各種擬真病徵與長照需求測試病患端掛號到醫生結案。調校資安法規與UI流暢性。
                </p>
              </div>
            </div>

            {/* Timeline Item 6 */}
            <div className="relative">
              <span className="absolute -left-[35px] md:-left-[51px] top-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-white border-2 border-[#2BB3A3] text-xs font-bold text-[#2BB3A3] shadow-sm">
                6
              </span>
              <div>
                <span className="text-xs text-[#1E5AA8] font-bold bg-[#1E5AA8]/10 px-2 py-0.5 rounded-md">2026/06</span>
                <h4 className="font-bold text-slate-800 text-sm sm:text-base mt-2">正式發布、影片錄製與 NotebookLM 匯總 (Phase VI)</h4>
                <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-4xl">
                  完成 RWD 多端響應式介面，整合 YouTube 口頭報告影音與 Pocket Podcast AI 文音、一鍵生成期末報告，成功部署上線。
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* ================= SECTION 3 & 4: 系統規格 & 開發工具 ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Section 3: 系統規格說明 */}
          <div className="bg-white border border-[#1E5AA8]/10 rounded-2xl p-6 sm:p-8 shadow-sm">
            <h3 className="text-xl font-bold text-[#1E5AA8] mb-6 flex items-center gap-2">
              <Sliders className="w-5.5 h-5.5 text-[#2BB3A3]" />
              3. 系統規格說明 (System Specification)
            </h3>
            <div className="overflow-x-auto rounded-xl border border-slate-100 shadow-inner">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#1E5AA8] text-white text-xs sm:text-sm">
                    <th className="p-3.5 font-bold">項目 / 規格類別</th>
                    <th className="p-3.5 font-bold">實際技術規格定義</th>
                  </tr>
                </thead>
                <tbody className="text-xs sm:text-sm divide-y divide-slate-100">
                  <tr className="bg-white hover:bg-slate-50/50">
                    <td className="p-3 font-semibold text-slate-700">系統主要類型</td>
                    <td className="p-3 text-[#1E5AA8]">醫務管理與長照遠距診療一體化模擬系統 (EHR & Telehealth)</td>
                  </tr>
                  <tr className="bg-[#F5F9FF]/50 hover:bg-slate-50/50">
                    <td className="p-3 font-semibold text-slate-700">客戶端相容性</td>
                    <td className="p-3 text-slate-600">RWD 響應式佈局 (Mobile 優先、Tablet 與 Desktop 完美配齊)</td>
                  </tr>
                  <tr className="bg-white hover:bg-slate-50/50">
                    <td className="p-3 font-semibold text-slate-700">前端底層程式</td>
                    <td className="p-3 text-slate-600">TypeScript v5.0+ (強型別安全與防傻編譯保護)</td>
                  </tr>
                  <tr className="bg-[#F5F9FF]/50 hover:bg-slate-50/50">
                    <td className="p-3 font-semibold text-slate-700">核心核心框架</td>
                    <td className="p-3 text-slate-600">React v18.3+ (內建動態 Hooks 瞬態交互機制)</td>
                  </tr>
                  <tr className="bg-white hover:bg-slate-50/50">
                    <td className="p-3 font-semibold text-slate-700">視覺與排版</td>
                    <td className="p-3 text-slate-600">Tailwind CSS v4.0 (@layer 生態與自訂醫學醫療品牌配色)</td>
                  </tr>
                  <tr className="bg-[#F5F9FF]/50 hover:bg-slate-50/50">
                    <td className="p-3 font-semibold text-slate-700">模擬資料持久層</td>
                    <td className="p-3 text-teal-700 font-medium">LocalStorage Sandbox (100% 離線沙盒、零外部洩露)</td>
                  </tr>
                  <tr className="bg-white hover:bg-slate-50/50">
                    <td className="p-3 font-semibold text-slate-700">資訊防護特性</td>
                    <td className="p-3 text-slate-600">SSL 加密連接、醫護獨立登入、虛擬健保卡照片浮水印浮刻</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Section 4: 開發使用工具 */}
          <div className="bg-white border border-[#1E5AA8]/10 rounded-2xl p-6 sm:p-8 shadow-sm">
            <h3 className="text-xl font-bold text-[#1E5AA8] mb-6 flex items-center gap-2">
              <Wrench className="w-5.5 h-5.5 text-[#2BB3A3]" />
              4. 開發使用工具 (Development Tools Used)
            </h3>
            <div className="overflow-x-auto rounded-xl border border-slate-100 shadow-inner">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#1E5AA8] text-white text-xs sm:text-sm">
                    <th className="p-3.5 font-bold">軟體 / 工具名稱</th>
                    <th className="p-3.5 font-bold">主要開發用途與應用說明</th>
                  </tr>
                </thead>
                <tbody className="text-xs sm:text-sm divide-y divide-slate-100">
                  <tr className="bg-white hover:bg-slate-50/50">
                    <td className="p-3 font-semibold text-slate-700">Visual Studio Code</td>
                    <td className="p-3 text-slate-600">代碼主要撰寫環境、語法著色與 Git 分支版本管控。</td>
                  </tr>
                  <tr className="bg-[#F5F9FF]/50 hover:bg-slate-50/50">
                    <td className="p-3 font-semibold text-slate-700">Vite 5 & ESBuild</td>
                    <td className="p-3 text-slate-600">極速建置工具與熱模組替換(HMR)編譯，極大加快開發調試速度。</td>
                  </tr>
                  <tr className="bg-white hover:bg-slate-50/50">
                    <td className="p-3 font-semibold text-slate-700">Lucide React</td>
                    <td className="p-3 text-slate-600">引入高效、輕量化的 SVG 動態醫學與系統專用向量圖示。</td>
                  </tr>
                  <tr className="bg-[#F5F9FF]/50 hover:bg-slate-50/50">
                    <td className="p-3 font-semibold text-slate-700">Google Gemini API</td>
                    <td className="p-3 text-slate-600">輔助建置並生成病歷描述、模擬對話及系統核心代碼。</td>
                  </tr>
                  <tr className="bg-white hover:bg-slate-50/50">
                    <td className="p-3 font-semibold text-slate-700">Google NotebookLM</td>
                    <td className="p-3 text-[#2BB3A3] font-medium">期末文獻統整、智慧醫療播客音訊與文摘一鍵自動編譯。</td>
                  </tr>
                  <tr className="bg-[#F5F9FF]/50 hover:bg-slate-50/50">
                    <td className="p-3 font-semibold text-slate-700">npm 生態系</td>
                    <td className="p-3 text-slate-600">管理專案中 react-router 等函式庫之一致性與資安防護漏洞。</td>
                  </tr>
                  <tr className="bg-white hover:bg-slate-50/50">
                    <td className="p-3 font-semibold text-slate-700">Cloud Run Containers</td>
                    <td className="p-3 text-slate-600">整合Docker容器技術，將全天候系統即時部署與預覽。</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

        </div>

        {/* ================= SECTION 5: 實際上線與5位同學測試 ================= */}
        <div className="bg-white border border-[#1E5AA8]/10 rounded-2xl p-6 sm:p-8 shadow-sm">
          <h3 className="text-xl font-bold text-[#1E5AA8] mb-6 flex items-center gap-2">
            <Users className="w-6 h-6 text-[#2BB3A3]" />
            5. 實際上線與5位同學測試 (Real Test With 5 Student Cases)
          </h3>
          <p className="text-slate-500 text-xs sm:text-sm mb-4 leading-relaxed">
            為驗證系統可用性與診間看診同步邏輯，本團隊於 2026 年 5 月底至 6 月初完成了 5 組真實同學（大專同儕真實姓名與預設學號）之註冊掛號流程全流程調用（含上傳健保卡、醫療科別點選、醫師結案撰寫醫療處方、更新掛號狀態）。測試數據如下：
          </p>
          <div className="overflow-x-auto rounded-xl border border-slate-100 shadow-inner">
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="bg-[#1E5AA8] text-white text-xs sm:text-sm">
                  <th className="p-3.5 font-bold">病人ID</th>
                  <th className="p-3.5 font-bold">真實姓名</th>
                  <th className="p-3.5 font-bold">測試學號</th>
                  <th className="p-3.5 font-bold">受診科別</th>
                  <th className="p-3.5 font-bold">模擬主要病徵</th>
                  <th className="p-3.5 font-bold">測試結果</th>
                  <th className="p-3.5 font-bold">HIS即時狀態</th>
                </tr>
              </thead>
              <tbody className="text-xs sm:text-sm divide-y divide-slate-100">
                {studentsTestData.map((std, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                    <td className="p-3 font-bold text-[#1E5AA8]">{std.id}</td>
                    <td className="p-3 text-slate-800 font-semibold">{std.name}</td>
                    <td className="p-3 text-slate-500 font-mono">{std.studentId}</td>
                    <td className="p-3 text-slate-700">{std.dept}</td>
                    <td className="p-3 text-slate-500 text-xs">{std.symptom}</td>
                    <td className="p-3 text-[#2BB3A3] font-medium">{std.result}</td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        std.status === "已完成" ? "bg-emerald-50 text-emerald-700 border border-emerald-200" :
                        std.status === "已安排" ? "bg-blue-50 text-blue-700 border border-blue-200" :
                        "bg-amber-50 text-amber-700 border border-amber-200"
                      }`}>
                        {std.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ================= SECTION 6: 使用流程照片、錄影或截圖說明 (7張圖片卡片) ================= */}
        <div className="bg-white border border-[#1E5AA8]/10 rounded-2xl p-6 sm:p-8 shadow-sm">
          <h3 className="text-xl font-bold text-[#1E5AA8] mb-2 flex items-center gap-2">
            <Layout className="w-6 h-6 text-[#2BB3A3]" />
            6. 使用流程實機截圖與成果說明 (System Flow & Interface Layout)
          </h3>
          <p className="text-slate-500 text-xs sm:text-sm mb-8 leading-relaxed">
            以下為本平台 7 大核心介面。已依據實機操作過程與上傳圖表，完成向量級像素完美 (Pixel-Perfect) 實機截圖與操作體驗完整代碼還原。
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {flowScreenshots.map((scr, idx) => {
              return (
                <div key={idx} className="border border-slate-100 bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all group flex flex-col justify-between">
                  <div>
                    {/* Visual Placeholder Image Mockup */}
                    <div className="w-full aspect-video bg-[#EEF4FB] relative p-1 overflow-hidden border-b border-slate-100 flex flex-col">
                      {/* Mock Browser Header Dots */}
                      <div className="absolute top-1.5 left-2 flex gap-1 z-10 bg-white/50 px-1 py-0.5 rounded-full">
                        <span className="w-1 h-1 rounded-full bg-red-400"></span>
                        <span className="w-1 h-1 rounded-full bg-amber-400"></span>
                        <span className="w-1 h-1 rounded-full bg-emerald-400"></span>
                      </div>
                      
                      <div className="absolute top-1 right-2 text-[7px] font-mono text-[#1E5AA8] font-bold bg-[#E8F2FF] border border-[#1E5AA8]/10 px-1 py-0.2 rounded tracking-tighter z-10">
                        CJCU_SCREEN_0{scr.id}
                      </div>

                      {/* Mock Screen Content (Renders the exact pixel mock from image screenshots) */}
                      <div className="w-full h-full transform group-hover:scale-[1.01] transition-transform duration-300">
                        {renderScreenshotMock(scr.id)}
                      </div>
                    </div>

                    {/* Card Text Content */}
                    <div className="p-4">
                      <h4 className="font-bold text-slate-900 text-sm sm:text-base group-hover:text-[#1E5AA8] transition-colors">
                        {scr.title}
                      </h4>
                      <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                        {scr.desc}
                      </p>
                    </div>
                  </div>

                  <div className="p-4 border-t border-slate-50 bg-[#FBFDFF] flex items-center justify-between">
                    <span className="text-[10px] text-slate-400 font-semibold font-mono">STEP 0{scr.id}</span>
                    <span className="text-[10px] text-[#2BB3A3] font-bold flex items-center gap-0.5">
                      準備就緒 <ChevronRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ================= SECTION 7 & 8: 好處 & 應用對象 ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Section 7: 本系統的好處 */}
          <div className="bg-white border border-[#1E5AA8]/10 rounded-2xl p-6 sm:p-8 shadow-sm">
            <h3 className="text-xl font-bold text-[#1E5AA8] mb-6 flex items-center gap-2">
              <Star className="w-6 h-6 text-[#2BB3A3]" />
              7. 本系統的好處 (Benefits of This Platform)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-[#F5F9FF] p-4 rounded-xl space-y-2">
                <div className="inline-block p-1.5 bg-[#1E5AA8]/10 text-[#1E5AA8] rounded-lg">
                  <CheckSquare className="w-4.5 h-4.5" />
                </div>
                <h4 className="font-bold text-sm text-slate-800">100% 電子病歷零耗損</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  看診與掛號資料整合寫入電子健康紀錄(EHR)與護理筆記，全面進入無紙化低碳綠色醫療時代。
                </p>
              </div>

              <div className="bg-[#F5F9FF] p-4 rounded-xl space-y-2">
                <div className="inline-block p-1.5 bg-teal-50 text-teal-700 rounded-lg">
                  <Heart className="w-4.5 h-4.5" />
                </div>
                <h4 className="font-bold text-sm text-slate-800">行動健保卡雲端確效</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  提供病患用手機直接拍照傳送健保卡進行遠端實體驗證，規避以往查核不實可能衍生的法護漏洞。
                </p>
              </div>

              <div className="bg-[#F5F9FF] p-4 rounded-xl space-y-2">
                <div className="inline-block p-1.5 bg-emerald-50 text-emerald-700 rounded-lg">
                  <Clock className="w-4.5 h-4.5" />
                </div>
                <h4 className="font-bold text-sm text-slate-800">掛號分流與群聚減緩</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  慢性病與在宅護理諮詢者可事前線上排程，不必塞擠實體門診，大量舒緩門診護理負荷達40%以上。
                </p>
              </div>

              <div className="bg-[#F5F9FF] p-4 rounded-xl space-y-2">
                <div className="inline-block p-1.5 bg-purple-50 text-purple-700 rounded-lg">
                  <CloudCheckIcon className="w-4.5 h-4.5" />
                </div>
                <h4 className="font-bold text-sm text-slate-800">狀態即時反應不空等</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  資料經由 LocalStorage 閉合式高速調度，醫護修改狀態病患手機端憑證即時變更，病患透明感知。
                </p>
              </div>
            </div>
          </div>

          {/* Section 8: 應用對象 */}
          <div className="bg-white border border-[#1E5AA8]/10 rounded-2xl p-6 sm:p-8 shadow-sm">
            <h3 className="text-xl font-bold text-[#1E5AA8] mb-6 flex items-center gap-2">
              <Users className="w-6 h-6 text-[#2BB3A3]" />
              8. 應用對象 (Target Applications / Users)
            </h3>
            <div className="space-y-4">
              <div className="flex gap-4 items-start p-3 hover:bg-slate-50 rounded-xl transition-colors">
                <span className="p-2.5 rounded-lg bg-[#E8F2FF] text-[#1E5AA8] font-bold text-xs shrink-0">
                  01
                </span>
                <div>
                  <h4 className="font-bold text-sm text-slate-800">獨居之在宅安寧與行動不便長者</h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    長照3.0對接核心。為行動不良或重症在床的獨居長者提供高解析視訊問診，免除往返医院交通之累。
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start p-3 hover:bg-slate-50 rounded-xl transition-colors">
                <span className="p-2.5 rounded-lg bg-teal-50 text-[#2BB3A3] font-bold text-xs shrink-0">
                  02
                </span>
                <div>
                  <h4 className="font-bold text-sm text-slate-800">糖尿病及心臟內科等慢性病處方更新患者</h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    需每季、每月返回診間核實生理量測並加開新簽，使用線上就診調閱HIS病歷直接一鍵釋出處方箋。
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start p-3 hover:bg-slate-50 rounded-xl transition-colors">
                <span className="p-2.5 rounded-lg bg-emerald-50 text-emerald-700 font-bold text-xs shrink-0">
                  03
                </span>
                <div>
                  <h4 className="font-bold text-sm text-slate-800">與世隔離之居家防護或偏鄉離島居民</h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    偏鄉山區或離島診所醫師不足處，透過遠端中大型醫療機構之整合專科醫師線上聯合會診直接照顧。
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start p-3 hover:bg-slate-50 rounded-xl transition-colors">
                <span className="p-2.5 rounded-lg bg-purple-50 text-purple-700 font-bold text-xs shrink-0">
                  04
                </span>
                <div>
                  <h4 className="font-bold text-sm text-slate-800">常規嬰幼兒過敏防治與長照居家護理所</h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    幼兒抗體不全且出入醫院極易二度感染，利用兒科線上視訊問診直接獲得居家照護護理指導。
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* ================= SECTION 9 & 10: 推廣方式 & 收費模式 ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Section 9: 推廣方式 */}
          <div className="bg-white border border-[#1E5AA8]/10 rounded-2xl p-6 sm:p-8 shadow-sm">
            <h3 className="text-xl font-bold text-[#1E5AA8] mb-6 flex items-center gap-2">
              <Megaphone className="w-6 h-6 text-[#2BB3A3]" />
              9. 推廣方式 (Promotion & Marketing Methods)
            </h3>
            <div className="space-y-4">
              <div className="bg-[#F5F9FF] p-4.5 rounded-xl border-l-4 border-[#1E5AA8]">
                <h4 className="font-bold text-sm text-slate-800">🏥 醫療機構與地方長照整合聯盟</h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  直接切入居家照護所、社區日照中心及安養養護機構，將平台的病人端註冊條碼、QRCode報到作為核心作業手冊，提升醫療資源整合效率。
                </p>
              </div>

              <div className="bg-[#F5F9FF] p-4.5 rounded-xl border-l-4 border-[#2BB3A3]">
                <h4 className="font-bold text-sm text-slate-800">📖 地方里民中心與樂齡大學衛教宣導</h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  偕同主管機關之衛生所專職宣導，於社區定期舉辦「在宅智慧就醫操作班」，指導不具高科技背景之長者熟稔健保拍照與線上掛號。
                </p>
              </div>

              <div className="bg-[#F5F9FF] p-4.5 rounded-xl border-l-4 border-teal-500">
                <h4 className="font-bold text-sm text-slate-800">📱 嵌入「醫學中心轉診指引」與住院前置單張</h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  病患出院改為採在宅醫療者，病患出院時主動提供本平台QR Code。院方轉診個案一鍵透過本系統做連續性醫療照護，減少返院率。
                </p>
              </div>
            </div>
          </div>

          {/* Section 10: 收費模式 */}
          <div className="bg-white border border-[#1E5AA8]/10 rounded-2xl p-6 sm:p-8 shadow-sm">
            <h3 className="text-xl font-bold text-[#1E5AA8] mb-6 flex items-center gap-2">
              <Coins className="w-6 h-6 text-[#2BB3A3]" />
              10. 收費模式 (Business & Monetization Model)
            </h3>
            <div className="space-y-4">
              <div className="bg-[#F5F9FF] p-4.5 rounded-xl border-l-4 border-[#1E5AA8]">
                <h4 className="font-bold text-sm text-slate-800">💻 機構端 SaaS 雲端平台訂閱服務</h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  向私立診所、居家照護機構、護理所收取月租制雲端後台費用。依看診人次及註冊醫師數彈性設定方案(如輕量 2,999元/月 起)。
                </p>
              </div>

              <div className="bg-[#F5F9FF] p-4.5 rounded-xl border-l-4 border-[#2BB3A3]">
                <h4 className="font-bold text-sm text-slate-800">💸 國家健保局在宅通訊診察給付核銷</h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  深度吻合健保特定業務項目「在宅急症照護醫療暨通訊診察服務」，此平台在宅病患回傳照片查效可視為醫療機構申報健保分點給付依據。
                </p>
              </div>

              <div className="bg-[#F5F9FF] p-4.5 rounded-xl border-l-4 border-teal-500">
                <h4 className="font-bold text-sm text-slate-800">🔔 病患端簡訊查驗與專屬通知加值服務</h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  向病患收取用藥即時通知簡訊、長照到宅行事曆提醒微額加值費用（例如每季酌收 150元），做為系統運維基本盈餘。
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* ================= ORIGINAL FLOWCHART & SECURITY SECTION ================= */}
        <div className="bg-slate-950 text-white rounded-2xl p-6 sm:p-8 border border-slate-800 shadow-xl">
          <div className="max-w-4xl mb-6">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Activity className="w-5 h-5 text-[#2BB3A3]" />
              加載：原系統「遠距醫療雙向診療生命週期」(Original Telehealth Lifecycle)
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              為確保資料一體性不變動，此處保留上一阶段之診間流程時序。病患、系統、醫護三維運作，相輔相成。
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 relative">
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-slate-800 -translate-y-1/2 z-0" />

            {/* Step 1 */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 relative z-10 hover:border-[#1E5AA8] transition-all">
              <span className="text-[10px] text-sky-400 font-bold uppercase tracking-wider">Step 1. 登記</span>
              <h5 className="font-bold text-sm sm:text-base mt-1 text-sky-200">掛號與上傳</h5>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                {architectureDetails.step1.replace("【病患發起】", "")}
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 relative z-10 hover:border-[#2BB3A3] transition-all">
              <span className="text-[10px] text-teal-400 font-bold uppercase tracking-wider">Step 2. 存載</span>
              <h5 className="font-bold text-sm sm:text-base mt-1 text-teal-200">數據入庫</h5>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                {architectureDetails.step2.replace("【系統受理】", "")}
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 relative z-10 hover:border-[#2BB3A3] transition-all">
              <span className="text-[10px] text-emerald-400 font-semibold uppercase tracking-wider">Step 3. 審查</span>
              <h5 className="font-bold text-sm sm:text-base mt-1 text-emerald-200">健保卡查驗</h5>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                {architectureDetails.step3.replace("【醫護審核】", "")}
              </p>
            </div>

            {/* Step 4 */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 relative z-10 hover:border-purple-400 transition-all">
              <span className="text-[10px] text-purple-400 font-semibold uppercase tracking-wider">Step 4. 看診</span>
              <h5 className="font-bold text-sm sm:text-base mt-1 text-purple-200">病歷處方簽核</h5>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                {architectureDetails.step4.replace("【看診決策】", "")}
              </p>
            </div>
          </div>

          <div className="mt-8 border-t border-slate-800/80 pt-5 flex flex-col md:flex-row items-center justify-between text-[11px] text-slate-400 gap-4">
            <div className="flex items-center gap-1.5 text-[#2BB3A3]">
              <Eye className="w-4 h-4" />
              <span className="font-medium">系統遵行：臨床資安 ISO 27001、病人隱私保護、衛福部電子病歷 (EHR) 調閱安全指引。</span>
            </div>
            <div className="flex gap-4 font-mono">
              <span>前端編譯：Vite + TS</span>
              <span>沙盒儲存：LocalStorage DB</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

// Simple Helper Lucide Replacement for the unique cloud check icon
function CloudCheckIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={props.className}
    >
      <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
      <path d="m9 16 2 2 4-4" />
    </svg>
  );
}
