export type Lang = "hi" | "en";

export type View =
  | "home"
  | "chatbot"
  | "departments"
  | "map"
  | "token"
  | "token-confirm"
  | "admin";

export interface StaticDepartment {
  id: number;
  nameEn: string;
  nameHi: string;
  building: string;
  floor: number;
  roomNumbers: number[];
  gate: string;
  isEmergency: boolean;
  isSatellite: boolean;
  satelliteLocation?: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "bot";
  text: string;
  department?: StaticDepartment;
}

export interface TokenResult {
  tokenNumber: string;
  patientName: string;
  patientAge: number;
  departmentId: number;
  departmentNameHi: string;
  departmentNameEn: string;
  queueLength: number;
  estimatedWait: number;
}
