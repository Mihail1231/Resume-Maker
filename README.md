# RoleFit Resume Tailor

**Live Demo URL:** https://rolefit-resume-tailor.vercel.app/  
**Quick Walkthrough:** See [`USER_MANUAL.md`](./USER_MANUAL.md) for a 30-second guided demo and CV upload instructions.

RoleFit Resume Tailor is a **100% browser-side** resume tailoring studio built for university students and early-career applicants. Upload your existing PDF/DOCX CV locally, keep a **Base CV** alongside multiple role-tailored versions in a local **Multi-Role Workspace**, paste any job description to get a live **RoleFit Match Score (0–100%)**, read concise **"Why this matters"** coaching tips, insert customizable **XYZ / STAR impact bullets** in 1 click, and export a crisp, selectable-text **1-page or 2-page A4 PDF**—with zero sign-up, zero API keys, and zero server uploads.

---

## Key Features

### Live Job Description Match Engine & Coaching
- **Real-Time RoleFit Score (0–100%):** Paste any job description to calculate keyword coverage instantly as you edit.
- **300+ Synonym-Aware Skills Across 10 Target-Role Presets (3 Tracks):**
  - **Business & Finance (HSG):** *Strategy Consulting*, *M&A / IB Analyst*, *VC / PE Intern*, *Founder's Associate* — paired with fictional HSG student sample **Lukas Weber**.
  - **Tech & Product:** *PM Intern*, *SWE Intern*, *Data / BA Intern* — paired with fictional tech student sample **Maya Lin**.
  - **Engineering, Marketing & Ops:** *Mechanical / Industrial Engineering Intern*, *Digital Marketing & Growth Intern*, *Operations & Supply Chain Intern*.
- **Clarified Priority Badges & Educational Coaching:** Multi-mention badges (`3× in post`) clearly show posting priority with an inline micro-legend, while the Missing Keyword drawer and **ATS Quick Check** explain *why* each skill, metric, action verb, and A4 density target matters to recruiters and ATS filters.

### Local Multi-Role Workspace
- **One Base CV → Unlimited Tailored Versions:** Manage a master **Base CV** and branch role-specific versions (e.g., `Consulting – Firm A`, `Marketing – Brand B`) in browser `localStorage` via the compact top-bar **Workspace Switcher**.
- **Independent Job Descriptions & Live Scores:** Compare match percentages across applications at a glance, rename, duplicate, promote any version to Base CV, or delete non-base versions safely.

### 1-Click Tailoring & ATS Quick Check
- **Interactive Missing-Keyword Drawer:** Click any amber missing keyword to add it directly to **Skills** or insert 2–3 category-tailored **XYZ / STAR impact bullet** templates into any Experience or Project entry (with clear `[bracketed placeholder]` reminders so applicants replace placeholders with authentic metrics).
- **ATS Quick Check:** Measures quantified-impact bullet coverage (including European formats such as `CHF 4.2M` and Swiss GPAs), tracks 1-page / 2-page density, and flags weak starter verbs (*"Worked on"*, *"Helped"*, *"Responsible for"*) with **1-click strong-verb upgrades**.

### 100% Client-Side PDF & DOCX CV Upload
- **Zero-Upload Local Parsing:** Uses `pdfjs-dist` (with a self-hosted local worker at `public/pdf.worker.min.mjs`) and `mammoth` strictly inside the browser—your CV never leaves your device.
- **US & European / DACH / HSG Layout Support:** Handles standard US single-column resumes as well as European/DACH two-column date-rail CVs (`MM.YYYY` dates, international phone formats, pipe-delimited headers, and Swiss GPA scales), plus a **Paste CV Text** fallback for scanned PDFs.

### Day / Night Mode, ATS-Safe A4 Templates & Export
- **Day / Night (Light / Dark) UI Toggle:** Accessible Light and Dark themes across `/` and `/builder` persisted in `localStorage`, while the live A4 `.resume-sheet` preview and `@media print` PDF output **always stay crisp white paper with dark ink**.
- **3 Clean Templates & 7 Self-Hosted Fonts:** **Modern**, **Executive**, and **Minimalist**—all supporting 8 accent color swatches + custom HEX picker, 7 self-hosted Google Fonts (`Inter`, `Outfit`, `Plus Jakarta Sans`, `Lora`, `Playfair Display`, `Merriweather`, `Roboto Mono`), 3 spacing modes (*Compact*, *Normal*, *Relaxed*), drag-and-drop section ordering, optional **Show Profile Photo** toggle, **1 Page | 2 Pages** A4 target toggle, and clean multi-page `@media print` breaks.

---

## Tech Stack

| Technology | Version | Purpose |
| :--- | :--- | :--- |
| **Next.js** | `16.2.7` | App Router + static export (`output: 'export'`) |
| **React** | `19.2.4` | Interactive split-screen builder UI |
| **TypeScript** | `5.x` | Type-safe matching, workspace store, and CV parser |
| **Tailwind CSS** | `4.x` | Design tokens, Day/Night theme layers, print isolation |
| **Lucide React** | `1.17.0` | UI and resume icons |
| **pdfjs-dist** | `6.5.x` | Client-side PDF text & spatial coordinate extraction |
| **mammoth** | `1.13.x` | Client-side `.docx` text extraction |

---

## Project Structure

```text
├── USER_MANUAL.md                     # Quick-start demo & CV upload guide
├── LICENSE                            # MIT License with upstream attribution
├── public/
│   └── pdf.worker.min.mjs             # Self-hosted PDF.js worker (zero CDN calls)
├── scripts/
│   └── copy-pdf-worker.mjs            # postinstall sync for PDF.js worker
└── src/
    ├── app/
    │   ├── page.tsx                   # RoleFit landing page with hero differentiators & comparison
    │   ├── builder/page.tsx           # Split-screen Edit Resume / RoleFit Tailor workspace
    │   ├── layout.tsx                 # Self-hosted Google Fonts, Day/Night bootstrap & metadata
    │   └── globals.css                # Tailwind v4 Day/Night layers & @media print rules
    ├── components/
    │   ├── editor/                    # PersonalInfo, Experience, Projects, Education, Skills forms
    │   ├── preview/ResumePreview.tsx  # Sticky live A4 sheet, zoom, 1-Page / 2-Page fit tracker
    │   ├── rolefit/                   # RoleFitPanel, WorkspaceSwitcher, CvImportModal
    │   ├── templates/                 # Modern, Executive, and Minimalist A4 templates
    │   └── ui/                        # StaticLink & ThemeToggle
    ├── context/                       # ResumeContext (Multi-Role Workspace) & ThemeContext
    ├── lib/rolefit/                   # dictionary, analyzer, bulletTemplates, atsCheck,
    │                                  # fileExtractors, cvParser, demoData
    └── types/resume.ts                # Core TypeScript & Workspace models
```

---

## Running Locally

Requires **Node.js 20+** and `npm`.

```bash
npm install
npm run dev
```

Open **`http://localhost:3000`** in your browser.

### Static Production Export

This project uses `output: 'export'` in `next.config.ts` for static hosting (Vercel, GitHub Pages, etc.):

```bash
npm run build
```

The compiled static site is generated in `out/` (including `out/pdf.worker.min.mjs` and all self-hosted `.woff2` fonts). To preview the static build locally:

```bash
npx serve out -l 4173
```

---

## Open-Source Foundation & Attribution

RoleFit Resume Tailor is built on top of the open-source [`iam-neo/Resume-Maker`](https://github.com/iam-neo/Resume-Maker) project under the **MIT License** (see [`LICENSE`](./LICENSE)).

- **From `iam-neo/Resume-Maker` (MIT base):** Next.js 16 / React 19 / Tailwind CSS v4 project shell, split-screen builder layout, accordion editor forms (`PersonalInfoForm`, `ExperienceForm`, `EducationForm`, `ProjectsForm`, `SkillsForm`), foundational `Modern`/`Executive`/`Minimalist` templates, JSON backup/import, and `@media print` A4 printing pattern.
- **Built for RoleFit Resume Tailor:** Real-time Job Description keyword & synonym match engine across 10 Business, Tech, Engineering, Marketing & Ops tracks (`src/lib/rolefit/dictionary.ts`, `analyzer.ts`, `demoData.ts`), 1-click XYZ/STAR impact-bullet inserter & dynamic coaching tips (`bulletTemplates.ts`), ATS Quick Check & 1-click weak-verb rewriter (`atsCheck.ts`), local **Multi-Role Workspace** (`ResumeContext.tsx`, `WorkspaceSwitcher.tsx`), 100% client-side PDF/DOCX CV upload & DACH/HSG two-column date-rail parser (`fileExtractors.ts`, `cvParser.ts`, `CvImportModal.tsx`), Day/Night theme system (`ThemeContext.tsx`, `ThemeToggle.tsx`), compact 1-page / 2-page A4 target toggle with clean multi-page print breaks, self-hosted `next/font/google` typography, Tailwind v4 `@layer` styling fixes, and static-export link handling (`StaticLink.tsx`).

---

## Privacy

All CV file parsing, Job Description matching, Multi-Role Workspace persistence, and ATS checks execute **100% locally in your browser**. No resume files, personal information, or job descriptions are ever transmitted to a server.
