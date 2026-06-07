/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { Appointment, AppointmentStatus, Department, Doctor } from "../types";
import { DEPARTMENTS, DOCTORS } from "../data";
import { 
  User, CheckCircle, Calendar, Plus, 
  Camera, Upload, ShieldCheck, AlertCircle, RefreshCw, 
  ChevronRight, Stethoscope, Clock, FileText, QrCode 
} from "lucide-react";

interface PatientPortalProps {
  onNewAppointmentAdded: (appointment: Appointment) => void;
}

export default function PatientPortal({ onNewAppointmentAdded }: PatientPortalProps) {
  // Wizard Steps
  // 1: Patient Identity & NHI Card
  // 2: Doctor & Schedule Selection
  // 3: Symptom Journal & Review
  // 4: Success Ticket
  const [step, setStep] = useState<number>(1);

  // Form States
  const [name, setName] = useState<string>("");
  const [nationalId, setNationalId] = useState<string>("");
  const [gender, setGender] = useState<string>("女");
  const [birthDate, setBirthDate] = useState<string>("1996-01-01");
  const [phone, setPhone] = useState<string>("");
  
  // Card Photo States
  const [uploadMethod, setUploadMethod] = useState<"camera" | "upload">("camera");
  const [nhiCardDataUrl, setNhiCardDataUrl] = useState<string>("");
  const [isSimulatingCamera, setIsSimulatingCamera] = useState<boolean>(false);
  const [cameraProgress, setCameraProgress] = useState<number>(0);
  const [isFileUploaded, setIsFileUploaded] = useState<boolean>(false);

  // Doctor Selector States
  const [selectedDeptId, setSelectedDeptId] = useState<string>(DEPARTMENTS[0].id);
  const [selectedDoctorId, setSelectedDoctorId] = useState<string>("");
  const [selectedScheduleSlot, setSelectedScheduleSlot] = useState<string>("");
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>("09:00 - 10:00");
  const [symptoms, setSymptoms] = useState<string>("");

  // Completed Booking Details
  const [createdAppointment, setCreatedAppointment] = useState<Appointment | null>(null);

  // Filter Doctors based on Selected Department
  const filteredDoctors = DOCTORS.filter(doc => doc.deptId === selectedDeptId);

  // Sync first doctor on department change
  useEffect(() => {
    if (filteredDoctors.length > 0) {
      setSelectedDoctorId(filteredDoctors[0].id);
      if (filteredDoctors[0].schedule.length > 0) {
        setSelectedScheduleSlot(filteredDoctors[0].schedule[0]);
      }
    }
  }, [selectedDeptId]);

  // Sync first slot on doctor change
  useEffect(() => {
    const doc = DOCTORS.find(d => d.id === selectedDoctorId);
    if (doc && doc.schedule.length > 0) {
      setSelectedScheduleSlot(doc.schedule[0]);
    }
  }, [selectedDoctorId]);

  // Camera simulation timer
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isSimulatingCamera) {
      setCameraProgress(0);
      timer = setInterval(() => {
        setCameraProgress((prev) => {
          if (prev >= 100) {
            clearInterval(timer);
            setIsSimulatingCamera(false);
            // Draw a high quality simulated NHI card as a placeholder
            generateMockCard();
            return 100;
          }
          return prev + 25;
        });
      }, 500);
    }
    return () => clearInterval(timer);
  }, [isSimulatingCamera]);

  const generateMockCard = () => {
    // We create a handsome canvas-based Taiwan National Health Card with user's actual typed values!
    const canvas = document.createElement("canvas");
    canvas.width = 480;
    canvas.height = 300;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Card background (NHI classic layout - light yellow with blue top banner and chip)
    const gr = ctx.createLinearGradient(0, 0, 0, 300);
    gr.addColorStop(0, "#F7FADA");
    gr.addColorStop(1, "#EBF5CF");
    ctx.fillStyle = gr;
    ctx.fillRect(0, 0, 480, 300);

    // Top Blue Header Bar
    ctx.fillStyle = "#1D5F7A";
    ctx.fillRect(0, 0, 480, 45);

    // Header Texts
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "bold 16px sans-serif";
    ctx.fillText("中華民國 國民健康保險卡", 24, 28);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "10px sans-serif";
    ctx.fillText("National Health Insurance Card", 256, 28);

    // CJCU Watermark Circle or Medical Emblem
    ctx.strokeStyle = "rgba(29, 95, 122, 0.1)";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(380, 150, 60, 0, Math.PI * 2);
    ctx.stroke();

    // Golden Smart Chip Simulation
    ctx.fillStyle = "#E5A93B";
    ctx.strokeStyle = "#C98E1F";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(40, 75, 60, 45, 6) : ctx.rect(40, 75, 60, 45);
    ctx.fill();
    ctx.stroke();
    // Inner chip lines
    ctx.strokeRect(50, 85, 40, 25);
    ctx.beginPath();
    ctx.moveTo(70, 75); ctx.lineTo(70, 120);
    ctx.moveTo(40, 97); ctx.lineTo(100, 97);
    ctx.stroke();

    // Patient Name (Taiwan NHI placements)
    ctx.fillStyle = "#2D3748";
    ctx.font = "bold 20px sans-serif";
    ctx.fillText(name || "劉丞崴", 40, 160);

    // National ID Number
    ctx.font = "bold 16px monospace";
    ctx.fillText(nationalId || "G221008002", 40, 195);

    // Birthday
    ctx.font = "14px sans-serif";
    const bFormatted = birthDate ? birthDate.replace(/-/g, "/") : "1994/08/25";
    ctx.fillText(`出生日期: ${bFormatted}`, 40, 230);

    // Gender & Phone
    ctx.fillText(`性別: ${gender}    電話: ${phone || "0912-345-678"}`, 40, 255);

    // Card Serial and Security badge
    ctx.fillStyle = "#718096";
    ctx.font = "9px monospace";
    ctx.fillText("卡號: 8002 1234 5678    醫管驗證: CJCU-SEC-2026", 40, 285);

    // Verification Label Overlay
    ctx.strokeStyle = "#48BB78";
    ctx.lineWidth = 3;
    ctx.fillStyle = "rgba(72, 187, 120, 0.1)";
    ctx.save();
    ctx.translate(350, 220);
    ctx.rotate(-0.15);
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(-50, -20, 110, 40, 4) : ctx.rect(-50, -20, 110, 40);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#38A169";
    ctx.font = "bold 11px sans-serif";
    ctx.fillText("已過濾安全審核", -44, 5);
    ctx.restore();

    setNhiCardDataUrl(canvas.toDataURL("image/png"));
  };

  const handleFileUploadMock = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setIsFileUploaded(true);
      // Construct a simulated image display indicating uploaded successfully
      setTimeout(() => {
        generateMockCard();
        setIsFileUploaded(false);
      }, 800);
    }
  };

  const handleNextStep1 = () => {
    // Validate Step 1
    if (!name || !nationalId || !phone) {
      alert("請完整填寫姓名、身分證字號與聯絡電話！");
      return;
    }
    if (!nhiCardDataUrl) {
      alert("請拍攝或上傳虛擬健保卡照片以供醫護審查！");
      return;
    }
    setStep(2);
  };

  const handleNextStep2 = () => {
    // Validate Step 2
    if (!selectedDeptId || !selectedDoctorId || !selectedScheduleSlot) {
      alert("請完整選取就診科別、看診醫師與預約日期！");
      return;
    }
    setStep(3);
  };

  const handleSubmitBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!symptoms.trim()) {
      alert("請簡短說明您的主要症狀或臨床量測數值，以便醫師看診！");
      return;
    }

    const dept = DEPARTMENTS.find(d => d.id === selectedDeptId);
    const doc = DOCTORS.find(d => d.id === selectedDoctorId);

    const bookingId = `APT-20260607-${Math.floor(1000 + Math.random() * 9000)}`;
    const newApt: Appointment = {
      id: bookingId,
      patientId: `P-${Math.floor(100 + Math.random() * 900)}`,
      patientName: name,
      patientGender: gender,
      patientBirthday: birthDate,
      patientPhone: phone,
      nhiCardPhoto: nhiCardDataUrl,
      deptId: selectedDeptId,
      deptName: dept?.name || "家庭醫學科",
      doctorId: selectedDoctorId,
      doctorName: doc?.name || "張祐倉",
      appointmentDate: selectedScheduleSlot,
      timeSlot: selectedTimeSlot,
      symptoms: symptoms,
      status: AppointmentStatus.PENDING,
      createdAt: new Date().toISOString(),
      queueNumber: Math.floor(6 + Math.random() * 15) // Dynamic queue number sequence
    };

    // Save of state
    setCreatedAppointment(newApt);
    onNewAppointmentAdded(newApt);
    setStep(4);
  };

  const resetForm = () => {
    setName("");
    setNationalId("");
    setGender("女");
    setBirthDate("1996-01-01");
    setPhone("");
    setNhiCardDataUrl("");
    setSymptoms("");
    setStep(1);
    setCreatedAppointment(null);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 animate-fade-in" id="patient-portal-root">
      {/* Step Progress Bullet Dots */}
      <div className="flex justify-between items-center mb-10 max-w-lg mx-auto bg-slate-50 p-4 rounded-xl border border-slate-200" id="step-timeline-indicator">
        {[
          { num: 1, text: "健保認證" },
          { num: 2, text: "醫師時段" },
          { num: 3, text: "主訴確認" },
          { num: 4, text: "預約成功" }
        ].map((item) => (
          <div key={item.num} className="flex flex-col items-center gap-1.5 shrink-0">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-colors duration-300 ${
              step === item.num
                ? "bg-teal-600 text-white ring-4 ring-teal-600/20"
                : step > item.num
                ? "bg-emerald-500 text-white"
                : "bg-slate-200 text-slate-500"
            }`}>
              {item.num}
            </div>
            <span className={`text-[11px] font-medium ${step === item.num ? "text-teal-700 font-semibold" : "text-slate-400"}`}>
              {item.text}
            </span>
          </div>
        ))}
      </div>

      {/* STEP 1: Patient Identity & NHI Card */}
      {step === 1 && (
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 sm:p-8 animate-fade-in">
          <div className="border-b border-slate-100 pb-4 mb-6">
            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <User className="w-5.5 h-5.5 text-teal-600" />
              步驟 1 : 病人身分登記與健保驗證
            </h3>
            <p className="text-xs text-slate-400 mt-1">進入通訊診療前，依健保法規需完成雙重身分認證及健保IC卡照片登錄審查。</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left Inputs */}
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">真實姓名 <span className="text-red-500">*</span></label>
                <input 
                  type="text" 
                  value={name} 
                  onChange={(e) => setName(e.target.value)}
                  placeholder="例: 劉丞崴" 
                  className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-teal-500 rounded-xl px-4 py-2.5 text-sm transition-all focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">身分證字號 <span className="text-red-500">*</span></label>
                  <input 
                    type="text" 
                    value={nationalId} 
                    onChange={(e) => setNationalId(e.target.value.toUpperCase())}
                    placeholder="例: G221008002" 
                    maxLength={10}
                    className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-teal-500 rounded-xl px-4 py-2.5 text-sm transition-all focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">病患性別</label>
                  <select 
                    value={gender} 
                    onChange={(e) => setGender(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-teal-500 rounded-xl px-4 py-2.5 text-sm transition-all focus:outline-none"
                  >
                    <option value="女">女性 (Female)</option>
                    <option value="男">男性 (Male)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">出生年月日 <span className="text-red-500">*</span></label>
                  <input 
                    type="date" 
                    value={birthDate} 
                    onChange={(e) => setBirthDate(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-teal-500 rounded-xl px-4 py-2.5 text-sm transition-all focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">聯絡行動電話 <span className="text-red-500">*</span></label>
                  <input 
                    type="tel" 
                    value={phone} 
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="例: 0912-345-678" 
                    className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-teal-500 rounded-xl px-4 py-2.5 text-sm transition-all focus:outline-none"
                  />
                </div>
              </div>

              {/* Safety guidelines */}
              <div className="bg-amber-50 rounded-xl p-4 border border-amber-200 text-[11px] text-amber-800 leading-relaxed flex gap-2">
                <AlertCircle className="w-5 h-5 shrink-0 text-amber-500" />
                <div>
                  <p className="font-bold">全民健康保險法律宣告</p>
                  <p className="mt-0.5">依據通訊診察治療辦法第11條，病患接受視訊門診時應出示健保晶片卡。本網頁採用安全沙箱模式處理，健保影像資訊僅存於本地裝置作為期末報告展示。</p>
                </div>
              </div>
            </div>

            {/* Right: NHI Card Simulation Capture */}
            <div className="border border-dashed border-slate-300 rounded-2xl p-5 bg-slate-50 flex flex-col items-center justify-between min-h-[300px]">
              <div className="w-full flex items-center justify-between border-b pb-2 mb-3">
                <h4 className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-teal-600" />
                  健保卡照片電子審查鎖定
                </h4>
                <div className="flex gap-1.5 text-[10px]">
                  <button 
                    onClick={() => setUploadMethod("camera")} 
                    className={`px-2.5 py-1 rounded transition-colors ${uploadMethod === "camera" ? "bg-teal-600 text-white font-medium" : "bg-slate-200 text-slate-600"}`}
                  >
                    相機模擬
                  </button>
                  <button 
                    onClick={() => setUploadMethod("upload")} 
                    className={`px-2.5 py-1 rounded transition-colors ${uploadMethod === "upload" ? "bg-teal-600 text-white font-medium" : "bg-slate-200 text-slate-600"}`}
                  >
                    檔案上傳
                  </button>
                </div>
              </div>

              {/* Photo Area Display */}
              <div className="relative w-full aspect-[1.6/1] bg-slate-900 rounded-xl overflow-hidden shadow-inner flex items-center justify-center">
                {nhiCardDataUrl ? (
                  <>
                    <img src={nhiCardDataUrl} alt="NHI Card Preview" className="w-full h-full object-cover" />
                    <button 
                      onClick={() => setNhiCardDataUrl("")}
                      className="absolute top-2 right-2 p-1.5 bg-red-600 hover:bg-red-700 text-white rounded-full text-xs shadow-md transition-colors"
                      title="刪除重新拍攝"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                    </button>
                  </>
                ) : isSimulatingCamera ? (
                  <div className="flex flex-col items-center justify-center text-teal-400 gap-3">
                    <div className="w-12 h-12 rounded-full border-4 border-teal-500 border-t-transparent animate-spin"></div>
                    <span className="text-xs font-mono">相機連線中... {cameraProgress}%</span>
                  </div>
                ) : (
                  <div className="text-center p-4">
                    {uploadMethod === "camera" ? (
                      <div className="flex flex-col items-center text-slate-400 gap-2">
                        <Camera className="w-10 h-10 text-slate-400" />
                        <span className="text-xs">請點選下方按鈕模擬啟用醫療鏡頭</span>
                        <span className="text-[10px] text-slate-500">（系統將自動擷取您的表單欄位生成健保影像）</span>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center text-slate-400 gap-2">
                        <Upload className="w-10 h-10 text-slate-400" />
                        <span className="text-xs">請點選下方檔案上傳</span>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Action for Card Scan */}
              <div className="w-full mt-4">
                {uploadMethod === "camera" ? (
                  <button
                    onClick={() => {
                      if (!name) {
                        alert("請先於左側欄位輸入真實姓名，以便相機抓取晶片資訊！");
                        return;
                      }
                      setIsSimulatingCamera(true);
                    }}
                    disabled={isSimulatingCamera || !!nhiCardDataUrl}
                    className="w-full py-2.5 bg-teal-600 hover:bg-teal-700 disabled:bg-slate-300 text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-sm"
                  >
                    <Camera className="w-4 h-4" />
                    {nhiCardDataUrl ? "健保卡影像已成功讀取" : isSimulatingCamera ? "正在自動對焦影像..." : "極速讀取：拍攝健保卡晶片面"}
                  </button>
                ) : (
                  <label className="w-full py-2.5 bg-sky-600 hover:bg-sky-700 cursor-pointer text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-sm text-center">
                    <Upload className="w-4 h-4" />
                    {isFileUploaded ? "正轉譯電子檔案..." : "選擇本機照片上傳"}
                    <input 
                      type="file" 
                      accept="image/*" 
                      onChange={handleFileUploadMock} 
                      className="hidden" 
                    />
                  </label>
                )}
              </div>
            </div>
          </div>

          <div className="mt-8 pt-5 border-t border-slate-100 flex justify-end">
            <button
              onClick={handleNextStep1}
              className="bg-slate-900 hover:bg-slate-800 text-white font-semibold py-2.5 px-6 rounded-xl text-sm transition-all flex items-center gap-1 shadow-sm"
            >
              下一步：選取看診科別醫師
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: Department and Doctor Selector */}
      {step === 2 && (
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 sm:p-8 animate-fade-in">
          <div className="border-b border-slate-100 pb-4 mb-6">
            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <Stethoscope className="w-5.5 h-5.5 text-teal-600" />
              步驟 2 : 選擇專科部門與主治醫師
            </h3>
            <p className="text-xs text-slate-400 mt-1">選取合適您目前的生理不適科別，並確認符合醫師班表時段。</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Dept Selector column */}
            <div className="lg:col-span-4 flex flex-col gap-2">
              <label className="block text-xs font-bold text-slate-400 mb-2 uppercase tracking-wide">1. 選擇醫療科別</label>
              {DEPARTMENTS.map((dept) => (
                <button
                  key={dept.id}
                  onClick={() => setSelectedDeptId(dept.id)}
                  className={`text-left p-3.5 rounded-xl border transition-all text-xs sm:text-sm ${
                    selectedDeptId === dept.id
                      ? "bg-teal-50 border-teal-500 text-teal-950 font-bold shadow-sm"
                      : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <p className="font-semibold text-slate-900">{dept.name}</p>
                  <p className="text-[11px] text-slate-400 mt-1 line-clamp-2 leading-relaxed">{dept.description}</p>
                </button>
              ))}
            </div>

            {/* Doctor and Slots column */}
            <div className="lg:col-span-8 space-y-6">
              <div>
                <label className="block text-xs font-bold text-slate-400 mb-3 uppercase tracking-wide">2. 選擇主治醫師</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {filteredDoctors.map((doc) => {
                    const isSelected = selectedDoctorId === doc.id;
                    return (
                      <button
                        key={doc.id}
                        onClick={() => setSelectedDoctorId(doc.id)}
                        className={`text-left p-4 rounded-xl border flex gap-3 transition-all ${
                          isSelected
                            ? "bg-teal-900/5 border-teal-500 text-teal-950 ring-2 ring-teal-500/20"
                            : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        <img src={doc.avatar} alt={doc.name} className="w-12 h-12 rounded-xl object-cover shrink-0" referrerPolicy="no-referrer" />
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="font-extrabold text-sm sm:text-base text-slate-900">{doc.name}</span>
                            <span className="text-[10px] bg-teal-100 text-teal-800 px-1.5 py-0.5 rounded font-semibold">{doc.title.split(" / ")[0]}</span>
                          </div>
                          <p className="text-[11px] text-slate-400 mt-1">{doc.schedule.length} 個班表時段</p>
                          <div className="mt-2 flex flex-wrap gap-1">
                            {doc.specialty.slice(0, 2).map((sp, i) => (
                              <span key={i} className="text-[9px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">{sp}</span>
                            ))}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Available shifts */}
              {selectedDoctorId && (
                <div className="bg-slate-50 p-5 rounded-xl border border-slate-200/60">
                  <label className="block text-xs font-bold text-slate-700 mb-3">3. 選定看診日期與通訊診察時間段</label>
                  
                  {/* Date Slots */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                    {DOCTORS.find(d => d.id === selectedDoctorId)?.schedule.map((sch, i) => (
                      <button
                        key={i}
                        onClick={() => setSelectedScheduleSlot(sch)}
                        className={`py-2 px-3.5 rounded-lg border text-xs text-center transition-all ${
                          selectedScheduleSlot === sch
                            ? "bg-teal-600 border-teal-600 text-white font-semibold"
                            : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        {sch}
                      </button>
                    ))}
                  </div>

                  {/* Hour slots */}
                  <div className="grid grid-cols-3 gap-2">
                    {["09:00 - 10:00", "10:00 - 11:00", "14:00 - 15:00", "15:00 - 16:00"].map((slot) => (
                      <button
                        key={slot}
                        onClick={() => setSelectedTimeSlot(slot)}
                        className={`py-2 rounded-lg border text-xs text-center transition-all ${
                          selectedTimeSlot === slot
                            ? "bg-slate-900 border-slate-900 text-white font-semibold"
                            : "bg-white border-slate-200 text-slate-500 hover:bg-slate-50"
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Stepper Buttons */}
          <div className="mt-10 pt-5 border-t border-slate-100 flex justify-between">
            <button
              onClick={() => setStep(1)}
              className="border border-slate-300 text-slate-700 font-semibold py-2.5 px-6 rounded-xl text-sm hover:bg-slate-50 transition-all"
            >
              回上一步
            </button>
            <button
              onClick={handleNextStep2}
              className="bg-slate-905 bg-slate-900 hover:bg-slate-800 text-white font-semibold py-2.5 px-6 rounded-xl text-sm transition-all flex items-center gap-1 shadow-sm"
            >
              下一步：填寫主要症狀
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: Symptoms Description and Form Submit */}
      {step === 3 && (
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 sm:p-8 animate-fade-in">
          <form onSubmit={handleSubmitBooking}>
            <div className="border-b border-slate-100 pb-4 mb-6">
              <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <FileText className="w-5.5 h-5.5 text-teal-600" />
                步驟 3 : 填寫生理症狀與日常生理量測
              </h3>
              <p className="text-xs text-slate-400 mt-1">請簡述您當天的主訴不適感，並視需要附上心跳、血壓或血糖等自測數值，以助病歷登錄。</p>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">主要症狀及健康量測說明 <span className="text-red-500">*</span></label>
                <textarea
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  rows={5}
                  placeholder={`請輸入您的主訴，例如：
- 睡眠障礙，且三天來有些微頭暈
- 額外監測數值：今天早上測得血壓為 130/80 mmHg，額溫 36.5 °C。
- 希望進行通訊調整藥物劑量。`}
                  className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-teal-500 rounded-xl p-4 text-sm transition-all focus:outline-none focus:ring-1 focus:ring-teal-500 leading-relaxed"
                />
              </div>

              {/* Review summary box */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 text-sm space-y-3">
                <h4 className="font-bold text-slate-800 border-b pb-2 text-xs uppercase tracking-wide text-teal-800">就診掛號資料預覽與確效</h4>
                <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-xs">
                  <div><span className="text-slate-400">登記者姓名：</span> <span className="font-semibold text-slate-900">{name}</span></div>
                  <div><span className="text-slate-400">出生日期：</span> <span className="font-semibold text-slate-900">{birthDate}</span></div>
                  <div><span className="text-slate-400">健保安全碼：</span> <span className="font-mono text-emerald-600">已關聯虛擬IC晶片卡</span></div>
                  <div><span className="text-slate-400">預診專科：</span> <span className="font-semibold text-slate-900">
                    {DEPARTMENTS.find(d => d.id === selectedDeptId)?.name}
                  </span></div>
                  <div><span className="text-slate-400">主治醫師：</span> <span className="font-semibold text-slate-950">
                    {DOCTORS.find(d => d.id === selectedDoctorId)?.name} ({DOCTORS.find(d => d.id === selectedDoctorId)?.title})
                  </span></div>
                  <div><span className="text-slate-400">看診時段：</span> <span className="font-semibold text-slate-900">
                    {selectedScheduleSlot} {selectedTimeSlot}
                  </span></div>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-5 border-t border-slate-100 flex justify-between">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="border border-slate-300 text-slate-700 font-semibold py-2.5 px-6 rounded-xl text-sm hover:bg-slate-50 transition-all"
              >
                回上一步
              </button>
              <button
                type="submit"
                className="bg-teal-600 hover:bg-teal-700 text-white font-semibold py-2.5 px-8 rounded-xl text-sm transition-all flex items-center gap-1.5 shadow-md shadow-teal-600/10"
              >
                確認無誤，掛號預約通訊門診
                <CheckCircle className="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>
      )}

      {/* STEP 4: Success Ticket Rendering */}
      {step === 4 && createdAppointment && (
        <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-lg animate-fade-in text-center max-w-xl mx-auto">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-md">
            <CheckCircle className="w-10 h-10" />
          </div>

          <h3 className="text-xl sm:text-2xl font-extrabold text-slate-950">通訊診療預約掛號成功！</h3>
          <p className="text-xs text-slate-500 mt-1">
            恭喜您已完成掛號登記，資料已傳送至長榮大學醫務管理部系統存載。
          </p>

          {/* Ticket styling decoration */}
          <div className="bg-white border-2 border-dashed border-teal-500/30 rounded-2xl p-6 my-8 text-left relative overflow-hidden shadow-inner">
            {/* Top Bar badge */}
            <div className="flex items-center justify-between border-b pb-4 mb-4">
              <div>
                <span className="text-[9px] uppercase tracking-wider font-bold text-teal-600">掛號代碼</span>
                <p className="font-mono text-sm font-semibold text-slate-900">{createdAppointment.id}</p>
              </div>
              <div className="text-right">
                <span className="text-[9px] uppercase tracking-wider font-bold text-emerald-500">就診名單排序</span>
                <p className="text-sm font-mono font-bold text-slate-900">第 {createdAppointment.queueNumber || 7} 號</p>
              </div>
            </div>

            {/* Core variables */}
            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">就診人姓名:</span>
                <span className="font-semibold text-slate-900">{createdAppointment.patientName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">預定聯絡電話:</span>
                <span className="font-semibold text-slate-800">{createdAppointment.patientPhone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">看診科別:</span>
                <span className="font-semibold text-slate-900">{createdAppointment.deptName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">看診醫師:</span>
                <span className="font-semibold text-teal-700">{createdAppointment.doctorName} (主治醫師)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">約診日期段:</span>
                <span className="font-semibold text-slate-900">{createdAppointment.appointmentDate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">門診時段:</span>
                <span className="font-semibold text-slate-900">{createdAppointment.timeSlot}</span>
              </div>
              <div className="border-t border-slate-100 pt-3.5 mt-3.5">
                <span className="text-[10px] uppercase font-semibold text-slate-400 block mb-1">主訴摘要紀錄</span>
                <p className="text-slate-600 bg-slate-50/50 p-2.5 rounded-lg text-xs leading-relaxed max-h-24 overflow-y-auto">
                  {createdAppointment.symptoms}
                </p>
              </div>
            </div>

            {/* Digital barcode layout */}
            <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between gap-4">
              <div className="text-left">
                <span className="text-[9px] font-bold text-slate-400 block tracking-wider uppercase">智慧簽核條碼</span>
                <div className="my-1.5 h-6 bg-slate-200 border-l border-r border-slate-400 flex items-center justify-around overflow-hidden px-1 rounded">
                  <div className="w-[2px] h-full bg-slate-800"></div>
                  <div className="w-[1px] h-full bg-slate-800"></div>
                  <div className="w-[3px] h-full bg-slate-800"></div>
                  <div className="w-[1px] h-full bg-slate-800"></div>
                  <div className="w-[2px] h-full bg-slate-800"></div>
                  <div className="w-[1px] h-full bg-slate-800"></div>
                  <div className="w-[4px] h-full bg-slate-800"></div>
                  <div className="w-[2px] h-full bg-slate-800"></div>
                  <div className="w-[1px] h-full bg-slate-800"></div>
                  <div className="w-[3px] h-full bg-slate-800"></div>
                </div>
                <span className="font-mono text-[9px] text-slate-500">CJCU-GEN-HCA2026-TKT</span>
              </div>

              {/* Simulated QR block representing secure checkin */}
              <div className="w-14 h-14 bg-slate-50 border border-slate-200 rounded p-1 flex items-center justify-center shrink-0">
                <QrCode className="w-full h-full text-slate-800" />
              </div>
            </div>
          </div>

          <div className="bg-teal-50 border border-teal-200 rounded-xl p-4 text-xs text-teal-800 text-left mb-6 flex gap-2">
            <ShieldCheck className="w-5 h-5 text-teal-600 shrink-0" />
            <p>
              本掛號已自動同步至<strong>醫護端後台管理系統</strong>並被歸類為「待審核」狀態。大專同學如欲測試，可至頂端導航列切換至<strong>「醫護端管理後台」</strong>對當前個案進行批核、寫入臨床病歷及更新診斷狀態。
            </p>
          </div>

          <button
            onClick={resetForm}
            className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3 rounded-xl text-sm transition-all"
          >
            返回預約新門診
          </button>
        </div>
      )}
    </div>
  );
}
