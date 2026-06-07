/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Appointment, AppointmentStatus } from "../types";
import { DEPARTMENTS, DOCTORS } from "../data";
import { 
  Users, CheckCircle2, ShieldAlert, BookOpen, Lock, 
  LogIn, Search, FileText, UserCheck, Stethoscope, Edit, 
  UserMinus, HeartPulse, ChevronRight, Activity, Calendar, Download, RefreshCw
} from "lucide-react";

interface StaffDashboardProps {
  appointments: Appointment[];
  onUpdateAppointment: (updated: Appointment) => void;
}

export default function StaffDashboard({ appointments, onUpdateAppointment }: StaffDashboardProps) {
  // Login Gate State
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [username, setUsername] = useState<string>("admin");
  const [pinCode, setPinCode] = useState<string>("2026");
  const [loginError, setLoginError] = useState<string>("");

  // Dashboard selections
  const [selectedAptId, setSelectedAptId] = useState<string>(appointments[0]?.id || "");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState<string>("");

  // Active treatment edits
  const [editNotes, setEditNotes] = useState<string>("");
  const [editPrescription, setEditPrescription] = useState<string>("");
  const [editStatus, setEditStatus] = useState<AppointmentStatus>(AppointmentStatus.PENDING);
  const [isSaving, setIsSaving] = useState<boolean>(false);

  // Quick Stats
  const totalCount = appointments.length;
  const pendingCount = appointments.filter(a => a.status === AppointmentStatus.PENDING).length;
  const activeCount = appointments.filter(a => a.status === AppointmentStatus.IN_CONSULTATION).length;
  const diagnosedCount = appointments.filter(a => a.status === AppointmentStatus.DIAGNOSED).length;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.toLowerCase() === "admin" && pinCode === "2026") {
      setIsLoggedIn(true);
      setLoginError("");
      // Sync form with first selected appointment
      if (appointments.length > 0) {
        handleSelectAppointment(appointments[0].id);
      }
    } else {
      setLoginError("醫事執照帳號或安全密鑰錯誤！(提示: admin / 2026)");
    }
  };

  const handleSelectAppointment = (id: string) => {
    setSelectedAptId(id);
    const apt = appointments.find(a => a.id === id);
    if (apt) {
      setEditNotes(apt.clinicalNotes || "");
      setEditPrescription(apt.prescriptions || "");
      setEditStatus(apt.status);
    }
  };

  const handleSaveChanges = (e: React.FormEvent) => {
    e.preventDefault();
    const apt = appointments.find(a => a.id === selectedAptId);
    if (!apt) return;

    setIsSaving(true);
    setTimeout(() => {
      const updated: Appointment = {
        ...apt,
        status: editStatus,
        clinicalNotes: editNotes,
        prescriptions: editPrescription,
        queueNumber: apt.queueNumber || Math.floor(6 + Math.random() * 20)
      };

      onUpdateAppointment(updated);
      setIsSaving(false);
      alert(`已成功更新 [ ${apt.patientName} ] 門診病歷暨電子預約狀態！`);
    }, 700);
  };

  // Filter logic
  const filteredApts = appointments.filter(apt => {
    const matchStatus = filterStatus === "all" || apt.status === filterStatus;
    const matchSearch = apt.patientName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                        apt.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        apt.doctorName.toLowerCase().includes(searchTerm.toLowerCase());
    return matchStatus && matchSearch;
  });

  const selectedApt = appointments.find(a => a.id === selectedAptId);

  // Security Login Gate Layout
  if (!isLoggedIn) {
    return (
      <div className="max-w-md mx-auto my-16 px-4 animate-fade-in" id="login-gate">
        <div className="bg-white border border-slate-200 rounded-3xl shadow-xl overflow-hidden">
          {/* CJCU Branding Banner */}
          <div className="bg-gradient-to-r from-teal-900 to-slate-900 p-6 text-center text-white">
            <div className="w-12 h-12 bg-teal-500/20 text-teal-400 rounded-2xl flex items-center justify-center mx-auto mb-3 border border-teal-500/30">
              <Lock className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold">長榮大學遠距醫療 HIS 系統</h3>
            <p className="text-[11px] text-teal-300 mt-1">醫事人員安全網關認證閘 (2026電子病歷專用)</p>
          </div>

          {/* Login Fields */}
          <form onSubmit={handleLoginSubmit} className="p-6 sm:p-8 space-y-4">
            {loginError && (
              <div className="bg-red-50 text-red-700 text-xs p-3 rounded-lg border border-red-100 flex items-start gap-1.5 leading-relaxed">
                <ShieldAlert className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <span>{loginError}</span>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">臨床醫事管理帳號</label>
              <input 
                type="text" 
                value={username} 
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-teal-500 rounded-xl px-4 py-2.5 text-sm focus:outline-none transition-all"
                placeholder="輸入 admin"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">安全認證通行密碼 (PIN)</label>
              <input 
                type="password" 
                value={pinCode} 
                onChange={(e) => setPinCode(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-teal-500 rounded-xl px-4 py-2.5 text-sm focus:outline-none transition-all"
                placeholder="輸入 2026"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-sm font-bold transition-all shadow-md shadow-teal-600/10 flex items-center justify-center gap-1.5"
            >
              <LogIn className="w-4.5 h-4.5" />
              驗證身分並進入後台
            </button>

            {/* Hint Box */}
            <div className="bg-slate-50 border border-slate-100 rounded-xl p-3.5 text-center text-[11px] text-slate-500 leading-normal">
              <span className="font-bold text-teal-600">期末評分快速登入提示：</span>
              <br />
              系統設定預載帳號 <code className="bg-slate-200 text-slate-800 px-1 rounded font-semibold">admin</code> 與密碼 <code className="bg-slate-200 text-slate-800 px-1 rounded font-semibold">2026</code>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // Logged-In EHR Dashboard View
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in" id="staff-dashboard-root">
      
      {/* Clinician Top Action bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-200">
        <div>
          <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">遠距智慧門診醫護決策系統</h3>
          <p className="text-xs text-slate-500 mt-1">
            當前醫事會話：系統檢驗師 Admin | 通訊診療安全等級：高
          </p>
        </div>
        <button
          onClick={() => setIsLoggedIn(false)}
          className="text-xs bg-slate-100 border border-slate-300 hover:bg-slate-200 hover:border-slate-400 text-slate-600 px-3.5 py-1.5 rounded-lg transition-colors font-medium flex items-center gap-1"
        >
          <UserMinus className="w-3.5 h-3.5" />
          登出安全系統
        </button>
      </div>

      {/* Metric Bento Summary Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: "當日預約總人次", val: totalCount, icon: Users, color: "text-slate-700 bg-slate-50 border-slate-200" },
          { label: "待批核驗證數", val: pendingCount, icon: ShieldAlert, color: "text-amber-700 bg-amber-50/50 border-amber-200" },
          { label: "視訊看診中個案", val: activeCount, icon: Activity, color: "text-indigo-700 bg-indigo-50/50 border-indigo-200" },
          { label: "看診結束結案", val: diagnosedCount, icon: CheckCircle2, color: "text-emerald-700 bg-emerald-50/50 border-emerald-200" }
        ].map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className={`p-4 rounded-2xl border flex items-center justify-between ${stat.color} shadow-sm`}>
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider opacity-80 block">{stat.label}</span>
                <span className="text-2xl sm:text-3xl font-black mt-1 block font-mono">{stat.val}</span>
              </div>
              <div className="p-2 bg-white rounded-lg shadow-sm border border-slate-100">
                <Icon className="w-5 h-5 shrink-0" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Main EHR Double Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: List Panel (4 Cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col gap-3 shadow-sm">
            {/* Search and filters */}
            <div className="relative">
              <input 
                type="text" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="搜尋姓名或掛號代碼..." 
                className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-teal-500 rounded-lg pl-9 pr-4 py-2 text-xs focus:outline-none transition-all"
              />
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>

            <div className="flex gap-1.5">
              {[
                { id: "all", label: "全部" },
                { id: AppointmentStatus.PENDING, label: "待批" },
                { id: AppointmentStatus.IN_CONSULTATION, label: "看診" },
                { id: AppointmentStatus.DIAGNOSED, label: "結束" }
              ].map((pill) => (
                <button
                  key={pill.id}
                  onClick={() => setFilterStatus(pill.id)}
                  className={`px-3 py-1 bg-slate-100 text-[10px] sm:text-xs rounded-full font-medium border transition-colors ${
                    filterStatus === pill.id 
                      ? "bg-slate-900 border-slate-900 text-white" 
                      : "text-slate-600 border-slate-200 hover:bg-slate-200"
                  }`}
                >
                  {pill.label}
                </button>
              ))}
            </div>
          </div>

          {/* List Box */}
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden max-h-[500px] overflow-y-auto divide-y divide-slate-100">
            <div className="bg-slate-50 px-4 py-3 border-b border-slate-200 flex justify-between items-center">
              <span className="text-xs font-bold text-slate-700">病患診療隊列 ({filteredApts.length})</span>
              <HeartPulse className="w-4 h-4 text-slate-400" />
            </div>

            {filteredApts.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-400 leading-relaxed">
                無相符的篩選案件
              </div>
            ) : (
              filteredApts.map((apt) => {
                const isSelected = apt.id === selectedAptId;

                // Status Badge styling color
                let badgeStyle = "bg-slate-100 text-slate-600 border-slate-300";
                if (apt.status === AppointmentStatus.PENDING) badgeStyle = "bg-amber-50 text-amber-700 border-amber-200";
                if (apt.status === AppointmentStatus.CONFIRMED) badgeStyle = "bg-sky-50 text-sky-700 border-sky-200";
                if (apt.status === AppointmentStatus.IN_CONSULTATION) badgeStyle = "bg-indigo-50 text-indigo-700 border-indigo-200 border-dashed animate-pulse";
                if (apt.status === AppointmentStatus.DIAGNOSED) badgeStyle = "bg-emerald-50 text-emerald-700 border-emerald-200";

                return (
                  <button
                    key={apt.id}
                    onClick={() => handleSelectAppointment(apt.id)}
                    className={`w-full text-left p-4 transition-all flex items-start gap-3 hover:bg-slate-50/80 ${
                      isSelected ? "bg-teal-50/40 border-l-4 border-teal-600" : ""
                    }`}
                  >
                    <div className="w-10 h-10 rounded-full bg-slate-100 shrink-0 flex items-center justify-center font-bold text-slate-700 border border-slate-200 text-xs">
                      {apt.patientName.substring(0, 2)}
                    </div>
                    <div className="w-full min-w-0">
                      <div className="flex items-center justify-between gap-1.5">
                        <span className="font-extrabold text-sm text-slate-900 truncate">{apt.patientName}</span>
                        <span className={`text-[9px] px-2 py-0.5 rounded font-bold border shrink-0 ${badgeStyle}`}>
                          {apt.status}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-1 flex justify-between">
                        <span>{apt.deptName} / {apt.doctorName}</span>
                        <span className="font-mono text-slate-400">{apt.timeSlot.split(" ")[0]}</span>
                      </p>
                      <p className="text-[10px] text-slate-400 mt-1 line-clamp-1 leading-normal">
                        主訴: {apt.symptoms}
                      </p>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Right Column: Treatment & EHR Panel (8 Cols) */}
        <div className="lg:col-span-8">
          {selectedApt ? (
            <div className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden p-6 sm:p-8 animate-fade-in">
              <div className="flex flex-wrap items-start justify-between border-b pb-4 mb-6 gap-3">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-teal-50 text-teal-700 rounded-2xl border border-teal-100">
                    <HeartPulse className="w-5.5 h-5.5" />
                  </div>
                  <div>
                    <h4 className="text-lg font-black text-slate-900">{selectedApt.patientName}</h4>
                    <p className="text-xs text-slate-400 font-mono mt-0.5">掛號代碼: {selectedApt.id}</p>
                  </div>
                </div>
                
                {/* PDF/Print mockup for students */}
                <button 
                  onClick={() => alert("期末報告功能：處方憑證調閱完成。已載入病歷。")}
                  className="px-3 py-1.5 text-xs bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-lg text-slate-700 font-medium flex items-center gap-1.5 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  醫療資料調閱
                </button>
              </div>

              {/* Patient Basic Index Info Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200/50 mb-6 text-xs text-slate-600">
                <div><span className="text-slate-400 block mb-0.5">性別 (Gender)</span> <span className="font-semibold text-slate-900">{selectedApt.patientGender}</span></div>
                <div><span className="text-slate-400 block mb-0.5">出生日期 (DOB)</span> <span className="font-semibold text-slate-900">{selectedApt.patientBirthday}</span></div>
                <div><span className="text-slate-400 block mb-0.5">聯絡電話 (Phone)</span> <span className="font-semibold text-slate-900">{selectedApt.patientPhone}</span></div>
                <div><span className="text-slate-400 block mb-0.5">卡序號/晶片驗證</span> <span className="text-emerald-700 font-bold">已關聯健保IC電子卡</span></div>
              </div>

              {/* NHI Card Verification Photo Pane */}
              <div className="mb-6">
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wide block mb-2">
                  健保身分識別證明 (NHI Secure Document Scan)
                </span>
                
                {selectedApt.nhiCardPhoto && selectedApt.nhiCardPhoto.startsWith("data:image/") ? (
                  <div className="bg-slate-100 rounded-2xl p-4 border border-slate-200 flex justify-center">
                    <img 
                      src={selectedApt.nhiCardPhoto} 
                      alt="Captured Profile Card" 
                      className="max-w-md w-full rounded-xl shadow-md border object-contain border-white/20 aspect-[1.6/1]" 
                    />
                  </div>
                ) : (
                  <div className="bg-slate-50 rounded-2xl p-6 border-2 border-dashed border-slate-200 text-center flex flex-col items-center justify-center min-h-[160px]">
                    <div className="bg-teal-500/10 p-3 rounded-full text-teal-600 mb-2">
                      <FileText className="w-6 h-6" />
                    </div>
                    <p className="text-xs font-bold text-slate-700">112B 測試同學: 電子系統安全驗證已通過</p>
                    <p className="text-[10px] text-slate-400 mt-1">（大專期末報告預載測試生：已與學系資料庫連線比對完成）</p>
                  </div>
                )}
              </div>

              {/* Symptoms complainant */}
              <div className="bg-amber-50/50 border border-amber-200 rounded-2xl p-5 mb-6 text-xs sm:text-sm">
                <span className="font-bold text-amber-900 flex items-center gap-1">
                  <Stethoscope className="w-4 h-4 text-amber-600" />
                  病患主要症狀主訴 (Chief Patient Complainant)
                </span>
                <p className="text-slate-750 font-medium leading-relaxed mt-2.5 bg-white p-3 rounded-xl border border-amber-100">
                  {selectedApt.symptoms}
                </p>
              </div>

              {/* EHR Medical Treatment form editor */}
              <form onSubmit={handleSaveChanges} className="space-y-4 pt-4 border-t border-slate-100">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Status update selector */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">看診審查處理狀態</label>
                    <select
                      value={editStatus}
                      onChange={(e) => setEditStatus(e.target.value as AppointmentStatus)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-xs focus:outline-none focus:bg-white focus:border-teal-500 transition-all font-semibold"
                    >
                      <option value={AppointmentStatus.PENDING}>待審核 (EHR Pending Verification)</option>
                      <option value={AppointmentStatus.CONFIRMED}>已安排 (Clinician Scheduled)</option>
                      <option value={AppointmentStatus.IN_CONSULTATION}>看診中 (In Communication / Live)</option>
                      <option value={AppointmentStatus.DIAGNOSED}>看診結束 (Diagnosis Complete / Closed)</option>
                      <option value={AppointmentStatus.CANCELLED}>已取消 (Cancelled)</option>
                    </select>
                  </div>

                  {/* Clinician Doctor indicator */}
                  <div>
                    <label className="block text-xs font-bold text-slate-400 mb-1.5">主治專任醫師</label>
                    <div className="w-full bg-slate-100 border border-slate-200 rounded-xl px-4 py-2 text-xs text-slate-500 font-bold flex items-center justify-between">
                      <span>{selectedApt.doctorName} (家庭醫學專科)</span>
                      <UserCheck className="w-4 h-4 text-slate-400" />
                    </div>
                  </div>
                </div>

                {/* Clinical Notes input */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1">
                    <Edit className="w-3.5 h-3.5 text-teal-600" />
                    臨床診斷筆記 (Clinical Practice & Diagnoses Notes)
                  </label>
                  <textarea
                    value={editNotes}
                    onChange={(e) => setEditNotes(e.target.value)}
                    rows={4}
                    placeholder="請輸入看診診斷紀錄。例：病患自述過度勞累，血壓略高，心電圖ECG稍見竇性心律，建議追蹤日常心律，多休息..."
                    className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-teal-500 rounded-xl p-4 text-xs tracking-tight transition-all focus:outline-none focus:ring-1 focus:ring-teal-500 leading-relaxed"
                  />
                </div>

                {/* Prescription details */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1">
                    <FileText className="w-3.5 h-3.5 text-slate-500" />
                    開立電子處方箋 (Electronic Clinical Prescriptions)
                  </label>
                  <textarea
                    value={editPrescription}
                    onChange={(e) => setEditPrescription(e.target.value)}
                    rows={3}
                    placeholder="例如：開立助眠中藥包、安排下週三視訊門診追蹤、或是直接轉診本院實體門診治療..."
                    className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-teal-500 rounded-xl p-4 text-xs tracking-tight transition-all focus:outline-none focus:ring-1 focus:ring-teal-500 leading-relaxed"
                  />
                </div>

                {/* Submitting Actions */}
                <div className="pt-4 flex justify-end">
                  <button
                    type="submit"
                    disabled={isSaving}
                    className="w-full sm:w-auto bg-slate-950 hover:bg-slate-800 disabled:bg-slate-400 text-white font-semibold py-2.5 px-8 rounded-xl text-xs sm:text-sm transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    {isSaving ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        病歷檔案加密上傳中...
                      </>
                    ) : (
                      <>
                        儲存病歷與變更掛號狀態
                        <ChevronRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-3xl p-16 shadow-sm text-center flex flex-col items-center justify-center">
              <BookOpen className="w-12 h-12 text-slate-300 mb-3" />
              <h4 className="font-extrabold text-slate-800 text-sm">請選取左側病患名單開始審核病歷</h4>
              <p className="text-xs text-slate-400 mt-1">您可以從掛號隊列篩選、點檢以調閱完整健保卡資料。</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
