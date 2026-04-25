# VoterSahayak 🗳️
### Your Personal Guide to Democracy

**VoterSahayak** (Voter Helper) is a smart, dynamic assistant designed to empower citizens by simplifying the complexities of the election process. Built during the Google Prompt Wars, this platform focuses on high-quality code, accessibility, and the meaningful integration of Google Services to ensure every voter is prepared, informed, and confident.

---

## 🌟 The Challenge Vertical: Citizen Empowerment
Navigating election timelines, registration forms, and candidate data can be overwhelming. VoterSahayak acts as a centralized "Voter Lifecycle" manager, guiding users through:
1. **Pre-Election:** Registration checks and enrollment steps.
2. **Information:** Real-time timelines and candidate profiling.
3. **Polling Day:** Document checklists and booth locators.

## 🧠 Approach and Logic
VoterSahayak uses a **State-Driven Interactive Logic** model:
- **User Context Awareness:** The assistant adapts its flow based on whether a user is a first-time voter, has recently moved, or is looking for polling day logistics.
- **Security First:** All inputs are sanitized using `DOMPurify` to prevent XSS, ensuring voter data integrity.
- **Accessibility (A11y):** Built with a "Mobile-First" and "Screen-Reader-First" approach, achieving WCAG 2.1 AA standards.

## 🛠️ Google Services Integration
- **Google Maps API:** Dynamic polling station finder and location-based election notifications.
- **Google Translate API:** (Placeholder) Prepared for multilingual support to reach a diverse electorate.
- **Gemini-Inspired Logic:** Dynamic query parsing for natural language interactions.

## 🚀 How it Works
1. **Onboarding:** The user selects their current status (e.g., "I need to register").
2. **Tailored Journey:** The app generates a customized checklist and timeline.
3. **Location Services:** Using Google Maps, the app identifies the nearest election office or polling booth.
4. **Validation:** Built-in unit tests (Vitest) ensure the logic remains robust across all voter scenarios.

## 📐 Assumptions
- Users have access to basic internet connectivity.
- Official election data (APIs) would be integrated into the `services/` layer in a production environment.
- The assistant is non-partisan and focuses strictly on procedural guidance.

---
**Built with:** React, Vite, Tailwind CSS, TypeScript, and Google Antigravity.