# Taxfyle | CPA Pro SLA Drift Monitor & Deadline Escalation Copilot

Interactive operations & AI copilot prototype built for **Taxfyle / Tickmark, Inc.** (Miami, FL — `taxfyle.com`), styled directly around Taxfyle's clean high-trust fintech palette (`#1870E7`, `#EDF3FF`, `#F0F4FB`, `#09090b`, `Manrope` & `Work Sans`).

## Operational Problem Addressed
- **CPA "Pro" Disappearances Before Tax Deadlines:** Sep–Dec 2026 Trustpilot reviews (39.8% 1–3 star across 83 reviews; >1 month negative review reply lag) show outsourced CPA Pros going silent for weeks ahead of IRS and partner filing deadlines (including Collective.com and financial-advisor-referred clients).
- **Upmarket B2B RIA Pivot Risk:** Following Taxfyle's July 2026 strategic expansion into Registered Investment Advisor (RIA) and wealth-management partnerships, stalled returns discovered only after partner escalation endanger high-LTV institutional relationships.

## Key Prototype Capabilities
1. **Pro SLA Drift Radar (`#tab-dashboard`)**
   - Computes a real-time **0–100 Ghosting Risk Score** from hours since last Pro reply, document-completion ratio, days to IRS deadline, and partner tier (`RIA Wealth Partner`, `Collective.com`, `Direct`).
   - Interactive engagement queue, live breach alerts, scoring breakdown detail panel, and instant backup-Pro matching.
2. **GenAI Handoff Dossier & RIA Escalation Copilot (`#tab-copilot`)**
   - Auto-generates both a **structured JSON handoff payload** for backup CPA Pros (summarizing client chat state, missing forms, and filing urgency) and a **proactive RIA / advisor status update**.

## Target Business Impact
- **Mean Time to Detect Stalled Returns:** < 48 hours
- **On-Time Filing Rate:** +15%
- **B2B RIA Partner Retention:** Protected high-LTV wealth channels

## Run Locally
```bash
python -m http.server 8082
```
Then open `http://localhost:8082` on desktop or mobile.
