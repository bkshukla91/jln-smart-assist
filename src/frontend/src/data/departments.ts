import type { StaticDepartment } from "../types";

export const STATIC_DEPARTMENTS: StaticDepartment[] = [
  {
    id: 1,
    nameEn: "General Medicine",
    nameHi: "सामान्य चिकित्सा",
    building: "8-Floor Medicine Block",
    floor: 1,
    roomNumbers: [1, 2, 3, 4, 5],
    gate: "OPD Gate",
    isEmergency: false,
    isSatellite: false,
  },
  {
    id: 2,
    nameEn: "General Surgery",
    nameHi: "सामान्य शल्य चिकित्सा",
    building: "Main OPD Block",
    floor: 1,
    roomNumbers: [6, 7, 8, 9, 10],
    gate: "Main Gate",
    isEmergency: false,
    isSatellite: false,
  },
  {
    id: 3,
    nameEn: "Pediatrics",
    nameHi: "बाल रोग",
    building: "Main OPD Block",
    floor: 2,
    roomNumbers: [11, 12, 13, 14, 15],
    gate: "OPD Gate",
    isEmergency: false,
    isSatellite: false,
  },
  {
    id: 4,
    nameEn: "Orthopedics",
    nameHi: "हड्डी रोग",
    building: "8-Floor Medicine Block",
    floor: 2,
    roomNumbers: [10, 11, 12, 13, 14, 15],
    gate: "OPD Gate",
    isEmergency: false,
    isSatellite: false,
  },
  {
    id: 5,
    nameEn: "Ophthalmology",
    nameHi: "नेत्र विभाग",
    building: "Main OPD Block",
    floor: 1,
    roomNumbers: [20, 21, 22],
    gate: "OPD Gate",
    isEmergency: false,
    isSatellite: false,
  },
  {
    id: 6,
    nameEn: "ENT",
    nameHi: "कान-नाक-गला",
    building: "Main OPD Block",
    floor: 1,
    roomNumbers: [23, 24, 25],
    gate: "OPD Gate",
    isEmergency: false,
    isSatellite: false,
  },
  {
    id: 7,
    nameEn: "Psychiatry",
    nameHi: "मनोरोग",
    building: "8-Floor Medicine Block",
    floor: 3,
    roomNumbers: [30, 31, 32],
    gate: "OPD Gate",
    isEmergency: false,
    isSatellite: false,
  },
  {
    id: 8,
    nameEn: "Dermatology",
    nameHi: "त्वचा रोग",
    building: "Main OPD Block",
    floor: 2,
    roomNumbers: [26, 27, 28],
    gate: "OPD Gate",
    isEmergency: false,
    isSatellite: false,
  },
  {
    id: 9,
    nameEn: "Radiology",
    nameHi: "रेडियोलॉजी",
    building: "X-Ray Block",
    floor: 0,
    roomNumbers: [],
    gate: "Emergency Gate",
    isEmergency: false,
    isSatellite: false,
  },
  {
    id: 10,
    nameEn: "Cardiology",
    nameHi: "हृदय रोग",
    building: "8-Floor Medicine Block",
    floor: 4,
    roomNumbers: [40, 41, 42],
    gate: "OPD Gate",
    isEmergency: false,
    isSatellite: false,
  },
  {
    id: 11,
    nameEn: "Gastroenterology",
    nameHi: "गैस्ट्रोएंटरोलॉजी",
    building: "8-Floor Medicine Block",
    floor: 4,
    roomNumbers: [43, 44, 45],
    gate: "OPD Gate",
    isEmergency: false,
    isSatellite: false,
  },
  {
    id: 12,
    nameEn: "Oncology",
    nameHi: "कैंसर रोग",
    building: "8-Floor Medicine Block",
    floor: 5,
    roomNumbers: [50, 51, 52],
    gate: "OPD Gate",
    isEmergency: false,
    isSatellite: false,
  },
  {
    id: 13,
    nameEn: "Urology",
    nameHi: "मूत्र रोग",
    building: "8-Floor Medicine Block",
    floor: 5,
    roomNumbers: [53, 54, 55],
    gate: "OPD Gate",
    isEmergency: false,
    isSatellite: false,
  },
  {
    id: 14,
    nameEn: "Obstetrics & Gynaecology",
    nameHi: "प्रसूति एवं स्त्री रोग",
    building: "Janana Hospital",
    floor: 0,
    roomNumbers: [],
    gate: "Janana Gate",
    isEmergency: false,
    isSatellite: true,
    satelliteLocation: "Pushkar Bypass Road (7 km)",
  },
  {
    id: 15,
    nameEn: "Emergency / Casualty",
    nameHi: "आपातकालीन",
    building: "Emergency Block",
    floor: 0,
    roomNumbers: [],
    gate: "Emergency Gate",
    isEmergency: true,
    isSatellite: false,
  },
  {
    id: 16,
    nameEn: "Anesthesiology",
    nameHi: "बेहोशी विभाग",
    building: "Operation Theater Block",
    floor: 1,
    roomNumbers: [],
    gate: "Main Gate",
    isEmergency: false,
    isSatellite: false,
  },
  {
    id: 17,
    nameEn: "Pathology",
    nameHi: "विकृति विज्ञान",
    building: "Lab Block",
    floor: 0,
    roomNumbers: [],
    gate: "OPD Gate",
    isEmergency: false,
    isSatellite: false,
  },
  {
    id: 18,
    nameEn: "Microbiology",
    nameHi: "सूक्ष्म जीव विज्ञान",
    building: "Lab Block",
    floor: 1,
    roomNumbers: [],
    gate: "OPD Gate",
    isEmergency: false,
    isSatellite: false,
  },
  {
    id: 19,
    nameEn: "Pharmacology",
    nameHi: "औषधि विज्ञान",
    building: "Medical College Block",
    floor: 2,
    roomNumbers: [],
    gate: "Main Gate",
    isEmergency: false,
    isSatellite: false,
  },
  {
    id: 20,
    nameEn: "Forensic Medicine",
    nameHi: "न्यायालयिक चिकित्सा",
    building: "Medical College Block",
    floor: 1,
    roomNumbers: [],
    gate: "Main Gate",
    isEmergency: false,
    isSatellite: false,
  },
  {
    id: 21,
    nameEn: "Community Medicine",
    nameHi: "सामुदायिक चिकित्सा",
    building: "Medical College Block",
    floor: 3,
    roomNumbers: [],
    gate: "Main Gate",
    isEmergency: false,
    isSatellite: false,
  },
];

export function matchSymptomToDepartment(symptom: string): StaticDepartment {
  const s = symptom.toLowerCase();

  if (/आंख|eye|aankh|नेत्र/.test(s)) {
    return STATIC_DEPARTMENTS.find((d) => d.id === 5)!;
  }
  if (/कान|ear|kan|नाक|nose|गला|throat|ent/.test(s)) {
    return STATIC_DEPARTMENTS.find((d) => d.id === 6)!;
  }
  if (/हड्डी|bone|फ्रैक्चर|fracture|घुटना|knee|जोड़|joint/.test(s)) {
    return STATIC_DEPARTMENTS.find((d) => d.id === 4)!;
  }
  if (/सीने|chest|दिल|heart|cardiac|cardio|हृदय/.test(s)) {
    return STATIC_DEPARTMENTS.find((d) => d.id === 10)!;
  }
  if (/चमड़ी|skin|दाने|rash|खुजली|itch|derma/.test(s)) {
    return STATIC_DEPARTMENTS.find((d) => d.id === 8)!;
  }
  if (/बच्चा|child|bachcha|बच्चे|pediatric|paediatric/.test(s)) {
    return STATIC_DEPARTMENTS.find((d) => d.id === 3)!;
  }
  if (/गर्भावस्था|pregnancy|महिला|women|gynaecology|gynae|प्रसूति/.test(s)) {
    return STATIC_DEPARTMENTS.find((d) => d.id === 14)!;
  }
  if (/मानसिक|mental|डिप्रेशन|depression|psychiatric|मनो/.test(s)) {
    return STATIC_DEPARTMENTS.find((d) => d.id === 7)!;
  }
  if (/पेट|stomach|पाचन|digestion|gastro|अल्सर|ulcer/.test(s)) {
    return STATIC_DEPARTMENTS.find((d) => d.id === 11)!;
  }
  if (/कैंसर|cancer|tumor|tumour|oncology/.test(s)) {
    return STATIC_DEPARTMENTS.find((d) => d.id === 12)!;
  }
  if (/किडनी|kidney|पेशाब|urine|urinary|urology|मूत्र/.test(s)) {
    return STATIC_DEPARTMENTS.find((d) => d.id === 13)!;
  }
  if (/emergency|आपातकाल|casualty|urgent/.test(s)) {
    return STATIC_DEPARTMENTS.find((d) => d.id === 15)!;
  }
  if (/बुखार|fever|bukhar|सर्दी|cold|खांसी|cough|जुकाम/.test(s)) {
    return STATIC_DEPARTMENTS.find((d) => d.id === 1)!;
  }

  return STATIC_DEPARTMENTS.find((d) => d.id === 1)!;
}
