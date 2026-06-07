/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum AppointmentStatus {
  PENDING = "待審核",
  CONFIRMED = "已安排",
  IN_CONSULTATION = "看診中",
  DIAGNOSED = "看診結束",
  CANCELLED = "已取消"
}

export interface PatientProfile {
  id: string; // Patient ID or National ID
  name: string;
  birthday: string;
  phone: string;
  gender: string;
  nhiCardPhoto: string; // Base64 or mock image representation
}

export interface Department {
  id: string;
  name: string;
  description: string;
}

export interface Doctor {
  id: string;
  name: string;
  title: string;
  deptId: string;
  avatar: string;
  specialty: string[];
  schedule: string[]; // e.g., ["週一 早上", "週三 下午"]
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  patientGender: string;
  patientBirthday: string;
  patientPhone: string;
  nhiCardPhoto: string; // Captured card
  deptId: string;
  deptName: string;
  doctorId: string;
  doctorName: string;
  appointmentDate: string;
  timeSlot: string; // e.g., "09:00 - 10:00", "14:00 - 15:00"
  symptoms: string;
  status: AppointmentStatus;
  clinicalNotes?: string;
  prescriptions?: string;
  createdAt: string;
  queueNumber?: number;
}

export interface ClassmateTestResult {
  id: string;
  studentId: string;
  name: string;
  email: string;
  deptName: string;
  doctorName: string;
  symptoms: string;
  status: AppointmentStatus;
  appointmentDate: string;
  timeSlot: string;
  nhiCardPhoto: string;
  clinicalNotes?: string;
}
