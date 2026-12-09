# RoleFit Resume Tailor — User Manual

**Live Demo URL:** https://rolefit-resume-tailor.vercel.app/

RoleFit Resume Tailor helps university students and early-career applicants tailor their CV to any job description in real time—with **100% browser-side privacy**, a **Multi-Role Workspace** (`Base CV` + tailored versions per application), a live **RoleFit Score (0–100%)**, 1-click XYZ impact bullets with educational coaching tips, an **ATS Quick Check**, client-side PDF/DOCX CV upload, **Day / Night mode**, and crisp 1- or 2-page A4 PDF export.

---

## Option A — 30-Second Quick Demo (No CV Needed)

1. **Launch Demo Mode:** Open the landing page (`/`) and click **Try Interactive Demo** (use the **Day / Night** toggle in the top navbar anytime—the A4 resume sheet always stays crisp white paper).
2. **Explore Profiles & 10 Target Role Presets (3 Tracks):**
   - Switch between fictional student profiles in **Quick Demo Mode**: **HSG Sample** (*Lukas Weber*) and **Tech Sample** (*Maya Lin*).
   - Browse the 3 target-role tabs and click any of the **10 preset job descriptions** to watch the live **RoleFit Score** update:
     - **Business & Finance (HSG):** *Strategy Consulting*, *M&A / IB Analyst*, *VC / PE Intern*, *Founder's Associate*
     - **Tech & Product:** *PM Intern*, *SWE Intern*, *Data / BA Intern*
     - **Eng, Marketing & Ops:** *Mech / Ind. Eng*, *Digital Marketing*, *Ops & Supply Chain*
3. **Tailor Multiple Roles With Multi-Role Workspace:**
   - Click the **Workspace Switcher** pill (`Base CV`) in the top bar → **+ New Tailored Version** (e.g., `Consulting – Firm A` or `Marketing – Brand B`) to clone your `Base CV` without overwriting it.
   - Switch between saved versions anytime to compare independent RoleFit scores across applications (you can also **Rename**, **Duplicate**, **Set as Base CV**, or **Delete** non-base versions).
4. **Close Keyword Gaps With 1-Click Bullets & Coaching Tips:**
   - Look for priority badges like **`3× in post`** (indicating how often a skill appears in the job posting—mention it once naturally, no need to repeat).
   - Click 2–3 amber **Missing Keywords** pills to read the tailored **"Why this matters"** coaching tip, then click **+ Add to Skills** or pick an Experience/Project entry and click **+ Insert Bullet** to add a customizable XYZ/STAR impact bullet.
   - *(Tip: Always replace `[bracketed placeholders]` with your real projects and metrics before exporting.)*
5. **Upgrade Bullets With ATS Quick Check:**
   - Scroll to **ATS Quick Check** to review quantified-impact coverage, 1-page / 2-page density, weak starter verbs (with 1-click strong-verb upgrades), and concise **"Why this matters"** explanations under each check.
6. **Check Page Fit & Export PDF:**
   - Above the sticky A4 preview on the right, toggle **1 Page | 2 Pages** (or switch between **Modern**, **Executive**, and **Minimalist** templates and 7 self-hosted fonts under **Edit Resume → 1. Customize Design & Layout**).
   - Click **Export PDF** in the top-right toolbar and choose **Save as PDF** for a clean, selectable-text ATS PDF.

---

## Option B — Test With Your Own CV

1. **Upload Your Base CV:** Click **Upload CV (PDF / DOCX)** on the landing page or **Upload CV** in the builder toolbar.
2. **Upload or Paste:**
   - Drag and drop a `.pdf` or `.docx` resume—supports both **US** single-column resumes and **European / DACH / HSG** two-column date-rail CVs (`MM.YYYY` dates, international phone formats, and Swiss GPA scales).
   - Using a scanned/image-only PDF or custom design? Switch to the **Paste CV Text** tab instead.
3. **Review & Apply:** Inspect detected counts in **Import Preview** and click **Apply to Resume** (fine-tune any field under **Edit Resume**).
4. **Branch Tailored Versions per Application:** Open the top-bar **Workspace Switcher** → **+ New Tailored Version** (cloning your `Base CV`), switch to **RoleFit Tailor**, paste any real job description, and tailor for that specific role while keeping your `Base CV` untouched.
5. **Save JSON Backups:** Use **Backup JSON** / **Import JSON** in the top toolbar to export or restore any version locally.

---

## Running Locally (Fallback)

Requires **Node.js 20+** and `npm`.

```bash
git clone https://github.com/Mihail1231/Resume-Maker.git
cd Resume-Maker
npm install
npm run dev
```

Open **`http://localhost:3000`** in your browser.  
*(Optional: run `npm run build` to generate a static export in `out/`, including `out/pdf.worker.min.mjs` and self-hosted `.woff2` fonts.)*

---

## Privacy & Data Handling

- **100% Browser-Side:** All PDF/DOCX parsing (`pdfjs-dist` and `mammoth`), keyword matching, Multi-Role Workspace storage, and ATS checks execute strictly inside your browser.
- **Zero Uploads or Accounts:** No sign-up, no API keys, and no files or personal details are ever sent to any server.
- **Local Persistence:** All workspace versions, job descriptions, and your Day/Night preference auto-save in browser `localStorage` and can be cleared anytime via **Clear All**.

---

## License & Attribution

Built on top of the open-source [`iam-neo/Resume-Maker`](https://github.com/iam-neo/Resume-Maker) repository and distributed under the **MIT License** (see [`LICENSE`](./LICENSE)).
