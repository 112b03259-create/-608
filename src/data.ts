/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Department, Doctor, Appointment, AppointmentStatus } from "./types";

export const DEPARTMENTS: Department[] = [
  { id: "fam", name: "家庭醫學科", description: "常見疾病診治、慢性病管理、預防保健、健康諮詢與疫苗接種。" },
  { id: "cardio", name: "心臟內科", description: "高血壓、心悸、胸悶、冠狀動脈疾病等心血管疾病之預防遠距監測。" },
  { id: "endo", name: "新陳代謝科", description: "糖尿病、甲狀腺異常等內分泌慢性病之連續性追蹤與居家數據管理。" },
  { id: "psych", name: "身心醫學科", description: "睡眠障礙、焦慮、憂鬱、身心壓力調適，提供線上隱私諮詢與諮商。" },
  { id: "peds", name: "小兒科", description: "嬰幼兒常見發展諮詢、非急迫性發熱診治、兒童過敏及日常衛教指導。" }
];

export const DOCTORS: Doctor[] = [
  {
    id: "dr-01",
    name: "張祐倉",
    title: "主任醫師 / 教授",
    deptId: "fam",
    avatar: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=200",
    specialty: ["慢性病整合照顧", "社區醫學", "智慧醫療系統應用", "健康數據分析"],
    schedule: ["2026-06-08 (週一) 09:00 - 12:00", "2026-06-10 (週三) 14:00 - 17:00"]
  },
  {
    id: "dr-02",
    name: "劉丞崴",
    title: "主治醫師 / 助教",
    deptId: "fam",
    avatar: "https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=200",
    specialty: ["家庭常見疾病", "遠距通訊診療實務", "臨床照護指引", "預防醫學"],
    schedule: ["2026-06-09 (週二) 09:00 - 12:00", "2026-06-11 (週四) 14:00 - 17:00"]
  },
  {
    id: "dr-03",
    name: "林建勳",
    title: "副院長 / 心血管中心主任",
    deptId: "cardio",
    avatar: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=200",
    specialty: ["高血壓遠距健管", "心電圖異常辨識", "心律不整監控", "心臟病遠距高危篩檢"],
    schedule: ["2026-06-08 (週一) 14:00 - 17:00", "2026-06-12 (週五) 09:00 - 12:00"]
  },
  {
    id: "dr-04",
    name: "黃雅惠",
    title: "新陳代謝科主治醫師",
    deptId: "endo",
    avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=200",
    specialty: ["二型糖尿病連續血糖監控(CGM)", "甲狀腺疾病遠距照護", "肥胖與代謝症候群管理"],
    schedule: ["2026-06-09 (週二) 14:00 - 17:00", "2026-06-11 (週四) 09:00 - 12:00"]
  },
  {
    id: "dr-05",
    name: "李國全",
    title: "身心學科主任醫師",
    deptId: "psych",
    avatar: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=200",
    specialty: ["線上心理諮商與諮詢", "助眠管理", "恐慌與焦慮調適", "大專院校學生壓力排解"],
    schedule: ["2026-06-10 (週三) 09:00 - 12:00", "2026-06-12 (週五) 14:00 - 17:00"]
  }
];

// Helper to generate a realistic mock NHI card display code
export const PLACEHOLDER_NHI_DATA = {
  cardNumber: "8002 1234 5678",
  issuer: "衛生福利部中央健康保險署",
}

// Initial 5 simulated student registration results (incorporates the student name & CJCU fellows)
export const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: "APT-20260601-01",
    patientId: "P-101",
    patientName: "劉丞崴 (組長)",
    patientGender: "男",
    patientBirthday: "1994-08-25",
    patientPhone: "0912-345-678",
    nhiCardPhoto: "MOCK_NHI_CHEN",
    deptId: "fam",
    deptName: "家庭醫學科",
    doctorId: "dr-01",
    doctorName: "張祐倉",
    appointmentDate: "2026-06-08 (週一)",
    timeSlot: "09:00 - 10:00",
    symptoms: "長榮大學期末考前壓力大、有些微頭痛，血壓測量為 135/88 mmHg。希望能進行遠距健康諮詢，了解糖尿病連續監控與壓力賀爾蒙對血壓的影響。",
    status: AppointmentStatus.DIAGNOSED,
    clinicalNotes: "病患自述因課業工作等慢性壓力導致輕微血壓上升。心跳82次/分。予以衛教說明：每日維持正常睡眠，多到大潭社區慢跑或散步。建議持續透過遠距血壓App量測並上傳數據。無需開立化學藥物，適度安排生活節奏即可。",
    prescriptions: "1. 每日生活作息衛教指引 \n2. 每日兩次血壓上傳監控",
    createdAt: "2026-06-06T08:30:00Z",
    queueNumber: 1
  },
  {
    id: "APT-20260601-02",
    patientId: "P-102",
    patientName: "林宥廷",
    patientGender: "男",
    patientBirthday: "1993-11-12",
    patientPhone: "0922-888-777",
    nhiCardPhoto: "MOCK_NHI_LIN",
    deptId: "cardio",
    deptName: "心臟內科",
    doctorId: "dr-03",
    doctorName: "林建勳",
    appointmentDate: "2026-06-08 (週一)",
    timeSlot: "14:00 - 15:00",
    symptoms: "心悸感明顯、偶有胸悶，搭配穿戴式智慧手錶ECG記錄，顯示有偶發性心跳不規律，希望預約心臟內科醫師進行穿戴式數據與臨床判讀諮詢。",
    status: AppointmentStatus.CONFIRMED,
    createdAt: "2026-06-06T09:15:00Z",
    queueNumber: 2
  },
  {
    id: "APT-20260601-03",
    patientId: "P-103",
    patientName: "張雅婷",
    patientGender: "女",
    patientBirthday: "1994-03-14",
    patientPhone: "0933-456-111",
    nhiCardPhoto: "MOCK_NHI_CHANG",
    deptId: "endo",
    deptName: "新陳代謝科",
    doctorId: "dr-04",
    doctorName: "黃雅惠",
    appointmentDate: "2026-06-09 (週二)",
    timeSlot: "14:00 - 15:00",
    symptoms: "糖尿病第二型病患，配戴CGM連續血糖監測，今晨空腹血糖為140 mg/dL。主訴胰島素劑量調整及日常限醣飲食比例問題諮詢。",
    status: AppointmentStatus.PENDING,
    createdAt: "2026-06-06T10:45:00Z"
  },
  {
    id: "APT-20260601-04",
    patientId: "P-104",
    patientName: "王大明",
    patientGender: "男",
    patientBirthday: "1992-05-20",
    patientPhone: "0918-999-555",
    nhiCardPhoto: "MOCK_NHI_WANG",
    deptId: "fam",
    deptName: "家庭醫學科",
    doctorId: "dr-02",
    doctorName: "劉丞崴",
    appointmentDate: "2026-06-09 (週二)",
    timeSlot: "10:00 - 11:00",
    symptoms: "喉嚨微癢、輕微乾咳、無發燒，因家中有年邁長輩需要照管，不便前往實體院所群聚，預約線上視訊看診並希望能提供居家長照環境關懷諮詢。",
    status: AppointmentStatus.IN_CONSULTATION,
    createdAt: "2026-06-07T02:20:00Z",
    queueNumber: 3
  },
  {
    id: "APT-20260601-05",
    patientId: "P-105",
    patientName: "李美玲",
    patientGender: "女",
    patientBirthday: "1995-12-05",
    patientPhone: "0975-123-321",
    nhiCardPhoto: "MOCK_NHI_LI",
    deptId: "psych",
    deptName: "身心醫學科",
    doctorId: "dr-05",
    doctorName: "李國全",
    appointmentDate: "2026-06-10 (週三)",
    timeSlot: "09:00 - 10:00",
    symptoms: "近期常感輕度焦虑與淺眠，常在凌晨三點醒來後難以入睡。希望能在此系統獲得專業醫師引導與睡眠行為諮詢。",
    status: AppointmentStatus.PENDING,
    createdAt: "2026-06-07T05:10:00Z"
  }
];

export const RESEARCH_CONTENT = {
  partA: {
    title: "Part A : 遠距醫療、健康台灣、智慧長照之發展與現況",
    subtitle: "2026 年國家醫療管理科技與大專院校期末專題研究摘要",
    introduction: "2026年的台灣在賴清德總統提出的「健康台灣」國策指引下，正式擴大通訊診療(遠距醫療)新制的推展，並深度融合資訊科技於智慧長照 3.0。本篇研究由長榮大學醫務管理學系著眼於醫管角度、政策深度與法規演進，完整解析三大核心板塊。",
    sections: [
      {
        id: "telehealth",
        title: "1. 遠距醫療之政策演進與現況",
        badge: "通訊診療新制",
        content: `台灣遠距醫療的核心推力始於《通訊診察治療辦法》。自2024年7月全面放寬修正案實施以來，2026年的今日已邁向全面落地期。
        
- **適用對象擴大**：除原本偏遠地區，亦納入在宅醫療、機構照護、慢性病長期追蹤（如穩定高血壓、糖尿病CGM配戴者）、安寧療護、以及遭遇緊急公共衛生事件或行動不便者。
- **診療處方解套**：修正法規中，明確訂定遠距開立電子處方箋的標準流程，病患可以透過加密QR-Code至鄰近健保特約藥局領藥，大幅打通在宅「最後一哩路」。
- **健保給付與通訊申報**：健保署於2025-2026年陸續增撥「遠距智慧醫療給付專款」，將線上心理評估、連續生理訊號遠距判讀納入給付，激勵基層診所與醫管體系引進。`,
        stat: { value: "10+", label: "類別 適用通訊診療對象廣泛包含居家慢性病/在宅安寧" }
      },
      {
        id: "healthy-taiwan",
        title: "2. 「健康台灣」國策與智慧醫療",
        badge: "總統國策指引",
        content: `「健康台灣」願景旨在結合「健康促進、精準醫療、數位轉型」降低國人平均不健康餘命。
        
- **健康資料庫與AI賦能**：政策推動「次世代健康醫療大數據平台」，由衛福部主導，在顧及資安法規與患者同意權的前提下，將健保資料與智慧穿戴生理數據結合，使精準醫療更加親民。
- **三高防治「888計畫」**：針對高血壓、高血糖、高血脂患者，計畫於2026年達成80%三高患者加入整合照護、80%接受生活習慣衛教、80%控制達標。遠距醫療系統在本計畫中扮演關鍵橋樑，患者在家量測生理值自動回傳，異常時遠距醫護主動介入調藥。
- **醫療平權**：以資通訊(ICT)打破城鄉差距，「健保行動巡迴診察箱」融入全功能視訊、五官鏡等，提升花東及離島居民專科診療的可親近性。`,
        stat: { value: "80%", label: "「888計畫」達標率願景(高危管理與衛教達標)" }
      },
      {
        id: "smart-care",
        title: "3. 智慧長照 3.0 之實務整合",
        badge: "長照智慧化",
        content: `面對2025年台灣邁入「超高齡社會」(65歲以上人口佔20%)，智慧長照3.0在2026年高度聚焦「非接觸與連續性監測技術」。
        
- **物聯網(IoT)與智慧感知**：普及長照機構與日照中心，裝設雷達毫米波(Radar MM-Wave)跌倒偵測及紅外線智慧床墊。不需配戴穿載裝置，便能主動感應呼吸、心跳異常與離床事件。
- **智慧個管與衛福雲系統**：照服員透過手持平板，能與醫院遠距門診連線。日照中心長輩若有微恙，一鍵連結醫事管理系統進行三方虛擬會診（長輩、照服員、遠診醫師）。
- **長照醫務管理思維**：由傳統人力密集照護轉型為「數據導向的照護路徑(Data-Driven Care Pathways)」，提升病床配床率，並降低護理人員約30%的無效巡房負擔。`,
        stat: { value: "-30%", label: "長照護理巡房負擔(引入非接觸監測後之成效)" }
      }
    ],
    summary: "綜上所述，2026年的醫療體系已不再受限於醫院高牆。「健康台灣」的數位化政策、通訊診療辦法的成熟法規，以及長照3.0的科技落地，三者交織成環環相扣的預防與連續性照護網。劉丞崴同學以此背景提出「遠距掛號與醫護端自主管理系統」做為本學期研究之實作主線。"
  },
  partB: {
    title: "Part B : 遠距醫療實作專案",
    subtitle: "智慧掛號、健保電子驗證與醫務管理決策系統實踐",
    overview: "為了解決遠距醫療在「掛號分流」、「遠距確效身分驗證(健保卡)」及「醫護端臨床病歷流程整合」的痛點，本專案由 劉丞崴 同學團隊設計了一套『病患端智慧遠距掛號』與『醫事護理端管理後台』一體化平台。",
    features: [
      {
        title: "病人端 (Patient Services)",
        desc: "整合『健保驗證、科別導引、自主症狀描述與智慧QR Code』，實現看診前置作業100%雲端化。",
        items: [
          "行動健保卡照片拍攝/上傳（支援模擬相機即拍即得，防偽浮水印處理）",
          "智慧門診篩選：家醫、身心、新陳代謝、小兒、心臟內科一次俱全",
          "自述健康問卷(網羅主要症狀與生理量測)，提早回傳醫事系統",
          "掛號確診電子憑證：掛號成功即時生成條碼與就診序號，利於快速報到"
        ]
      },
      {
        title: "醫護端 (Medical Staff Portal)",
        desc: "提供『快速登入、多視景病患名單、健保卡正反查驗、動態狀態控制及護理筆記開立』，高度呼應醫學管理學系電子化病歷流程。",
        items: [
          "直覺式醫事人員專用管理看板(Kanban Grid)",
          "健保卡電子圖片精準查驗與人體對比防偽",
          "掛號狀態一鍵切換：『待審核』→『已安排』→『看診中』→『看診結束』",
          "數位處方與臨床病歷筆記(Clinical Notes)即時編輯，實現醫務資料閉環"
        ]
      },
      {
        title: "資訊整合架構 (System Architecture)",
        desc: "基於 React 單頁面與 localStorage 機制，確保病患註冊掛號後，後台名單『即時無縫同步更新』，完美模擬院內系統(HIS)運作。",
        items: [
          "狀態分層：React Context 動態資料庫，確保 5 位測試同學的真實歷程不遺失",
          "UI/UX：使用 Tailwind 精緻的公立醫學色調(青綠#0A7E8C/深竹#112A34/暖灰)，兼顧視覺安心感與無障礙網頁設計",
          "前端防呆：強制健保卡格式檢驗、防呆防空值，確保上傳資料之完整性"
        ]
      }
    ],
    architectureDetails: {
      step1: "【病患發起】註冊個人身分與虛擬健保卡拍下存擋，選定特定日期時段",
      step2: "【系統受理】掛號成功，系統自動配置就診序號與數位條碼，資料無間斷進入 localStorage",
      step3: "【醫護審核】醫護後台跳出新申請，護理師核對健保卡與主訴，變更為『已安排』",
      step4: "【看診決策】醫師在遠距端發起通訊診療(模擬)，在系統點選『看診中』並輸入處方箋與病歷，最後一鍵完成診療"
    }
  }
};

export const MOCK_VIDEOS = {
  youtube: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Replace with realistic placeholder or target
  notebookLmPodcast: "https://notebooklm.google.com/", // Link for notebooks
  notebookLmSummaryBadge: "2026 Telehealth Innovation Audio Generated Summary"
};
