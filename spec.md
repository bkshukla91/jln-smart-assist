# JLN Smart Assist

## Current State
New project. No existing code.

## Requested Changes (Diff)

### Add
- Full bilingual (Hindi + English) hospital web app for JLN Hospital, Ajmer
- White and green theme, mobile-first PWA with offline support
- 4-stage patient journey: QR entry → AI Chatbot → Navigation → Token Registration
- AI Symptom Chatbot: maps symptoms to departments (rule-based, works offline)
- Campus Map: visual interactive map showing all gates, buildings, departments
- Digital Token System: patient fills name + age, gets a queue token for their department
- Department directory: all 25+ departments with location, floor, room info
- Entry gates info: Main Gate, Emergency Gate, OPD Gate, Janana Hospital Gate
- Registration counter info: Main OPD, Emergency 24/7, Janana
- Admin panel: view/manage token queue per department

### Modify
- N/A (new project)

### Remove
- N/A

## Implementation Plan
1. Backend: Department list with location data, Token/Queue system (generate token, get queue status, list tokens per dept), Admin authentication
2. Frontend Pages:
   - Home: Language selector (Hindi/English), symptom chatbot, department suggestions
   - Department Detail: location info, navigate button (opens campus map), token registration form
   - Token Confirmation: token number, estimated wait, department info
   - Campus Map: visual SVG map of JLN campus with gates, buildings, departments marked
   - Admin: login, view queues per department, mark tokens as served
3. Symptom-to-Department mapping (offline capable, rule-based):
   - Eye pain/redness → Ophthalmology
   - Ear/nose/throat → ENT
   - Fever/cold/cough → General Medicine
   - Broken bone/fracture → Orthopedics
   - Chest pain → Cardiology / Emergency
   - Skin rash/acne → Dermatology
   - Child illness → Pediatrics
   - Pregnancy/women issues → Obstetrics & Gynaecology (Janana Hospital)
   - Mental health → Psychiatry
   - Stomach/digestion → Gastroenterology
   - Cancer → Oncology
   - Kidney/urine → Urology
   - Surgery → General Surgery
   - Emergency → Emergency/Casualty (24/7)
4. Campus Map shows: 4 gates, main OPD block, 8-floor medicine block, emergency block, Janana Hospital (satellite)
5. PWA manifest for offline capability
6. All UI text in both Hindi and English, toggle at top
