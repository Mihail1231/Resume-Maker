import StaticLink from '@/components/ui/StaticLink';
import ThemeToggle from '@/components/ui/ThemeToggle';
import {
  FileText,
  Sparkles,
  Download,
  Palette,
  Shield,
  Zap,
  ArrowRight,
  CheckCircle2,
  Target,
  ShieldCheck,
  Wand2,
  Upload,
  Layers,
  Lock,
  XCircle,
} from 'lucide-react';

const heroDifferentiators = [
  {
    icon: Lock,
    title: '100% Browser-Side Privacy',
    detail: 'Zero server uploads, zero accounts — your CV never leaves your device.',
  },
  {
    icon: Zap,
    title: '1-Click Job Description Tailoring',
    detail: 'Live Match Score + instant customizable XYZ impact bullets.',
  },
  {
    icon: Layers,
    title: 'Multi-Role Workspace',
    detail: 'Keep 1 Base CV and manage role-tailored versions locally.',
  },
];

const comparisons = [
  {
    icon: Shield,
    accent: 'from-emerald-500 to-teal-400',
    title: 'Private by Architecture',
    typical: 'Uploads your CV to cloud servers, requires sign-up, and paywalls PDF export.',
    rolefit:
      'Parses PDF/DOCX CVs and matches job postings 100% inside your browser — free, instant, zero data collection.',
  },
  {
    icon: Wand2,
    accent: 'from-blue-500 to-cyan-400',
    title: 'Active Role Tailoring, Not Just Formatting',
    typical: 'Static templates leave you guessing which keywords and metrics recruiters want.',
    rolefit:
      'Scores your live CV across 10 Business, Tech, Engineering, Marketing & Ops tracks, explains why each skill matters, and inserts XYZ bullets in 1 click.',
  },
  {
    icon: Layers,
    accent: 'from-indigo-500 to-violet-400',
    title: 'One Base CV → Every Application',
    typical: 'Forces you to overwrite a single resume file every time you apply to a new role.',
    rolefit:
      'Maintains your Base CV alongside unlimited local tailored versions with independent match scores and clean 1- or 2-page ATS PDF export.',
  },
];

const features = [
  {
    icon: Target,
    title: 'Live RoleFit Score (0–100%)',
    description:
      'Paste any job description and watch your match percentage, matched skills, and priority gaps update live as you edit.',
    gradient: 'from-blue-500 to-cyan-400',
  },
  {
    icon: Sparkles,
    title: '300+ Synonym-Aware Skills & 10 Presets',
    description:
      'Spans Business & Finance (HSG), Tech & Product, and Engineering, Marketing & Operations with smart alias normalization.',
    gradient: 'from-indigo-500 to-violet-400',
  },
  {
    icon: Wand2,
    title: '1-Click XYZ Bullets & Coaching Tips',
    description:
      'Click any missing keyword to see why it matters, add it to Skills, or insert tailored XYZ/STAR bullets directly into Experience or Projects.',
    gradient: 'from-amber-500 to-orange-400',
  },
  {
    icon: ShieldCheck,
    title: 'ATS Quick Check & Verb Swaps',
    description:
      'Count quantified impact bullets (%, CHF/$, numbers), check 1-page or 2-page density, and upgrade weak openers in 1 click.',
    gradient: 'from-emerald-500 to-teal-400',
  },
  {
    icon: Palette,
    title: '3 ATS-Safe Templates & 7 Self-Hosted Fonts',
    description:
      'Switch between Modern, Executive, and Minimalist A4 layouts with 1-Page / 2-Page fit guides, Day/Night UI mode, and clean PDF export.',
    gradient: 'from-purple-500 to-pink-400',
  },
  {
    icon: Layers,
    title: 'Local Multi-Role Workspace & CV Upload',
    description:
      'Upload US or European/DACH PDF/DOCX CVs locally, branch versions per application in your browser, and back up anytime as JSON.',
    gradient: 'from-rose-500 to-red-400',
  },
];

const steps = [
  {
    step: '01',
    title: 'Upload Your CV, Load a Sample, or Build Your Base CV',
    description:
      'Upload an existing US or European/DACH PDF/DOCX resume locally in your browser, launch a sample persona (Lukas Weber or Maya Lin), or start from scratch.',
  },
  {
    step: '02',
    title: 'Paste a Job Description & Branch a Tailored Version',
    description:
      'Try one of 10 built-in presets across Business, Tech, Engineering, Marketing & Ops—or paste any job posting—to reveal priority gaps and live RoleFit Score.',
  },
  {
    step: '03',
    title: 'Insert Impact Bullets & Export Clean ATS PDF',
    description:
      'Add skills and XYZ bullets in 1 click, replace placeholders with your real metrics, upgrade weak verbs, verify 1- or 2-page A4 fit, and save a selectable-text PDF.',
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-surface text-text-primary">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass no-print print:hidden">
        <div className="max-w-7xl mx-auto px-6 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-md">
              <Target className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold tracking-tight text-text-primary">
              RoleFit <span className="text-primary-light">Resume Tailor</span>
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <ThemeToggle />
            <StaticLink href="/builder" className="btn btn-ghost text-sm hidden sm:inline-flex">
              Start From Scratch
            </StaticLink>
            <StaticLink
              href="/builder?sample=true&mode=tailor"
              className="btn btn-primary text-sm"
            >
              Try Interactive Demo
              <ArrowRight className="w-4 h-4" />
            </StaticLink>
          </div>
        </div>
      </nav>

      {/* Hero (Above the Fold) */}
      <section className="relative pt-28 pb-16 px-6 overflow-hidden">
        {/* Subtle background decorations */}
        <div className="absolute top-16 left-1/4 w-96 h-96 bg-primary/10 light:bg-primary/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-accent/10 light:bg-accent/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/25 light:bg-blue-50 light:border-blue-200 text-primary-light text-xs sm:text-sm font-semibold mb-6 animate-fade-in-up">
            <Shield className="w-4 h-4" />
            100% Browser-Side Privacy &middot; Zero Uploads &middot; Zero Accounts
          </div>

          <h1
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.08] mb-5 animate-fade-in-up"
            style={{ animationDelay: '0.08s' }}
          >
            Tailor Your Resume
            <br />
            <span className="bg-gradient-to-r from-primary-light via-accent to-primary bg-clip-text text-transparent">
              to Any Job Description
            </span>
          </h1>

          <p
            className="text-base sm:text-lg text-text-secondary max-w-2xl mx-auto mb-7 animate-fade-in-up leading-relaxed"
            style={{ animationDelay: '0.14s' }}
          >
            Go beyond static resume templates. Upload your CV privately in your browser, match real
            job postings with a live RoleFit Score, insert customizable XYZ impact bullets in 1
            click, and export a crisp A4 ATS PDF.
          </p>

          {/* High-Contrast First-Screen Differentiator Bar */}
          <div
            data-testid="hero-differentiator-bar"
            className="grid grid-cols-1 md:grid-cols-3 gap-3 max-w-4xl mx-auto mb-8 text-left animate-fade-in-up"
            style={{ animationDelay: '0.2s' }}
          >
            {heroDifferentiators.map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-3 p-3.5 rounded-xl bg-surface-light/90 border border-border shadow-xs"
              >
                <div className="w-8 h-8 rounded-lg bg-primary/15 border border-primary/25 light:bg-blue-50 light:border-blue-200 flex items-center justify-center shrink-0 mt-0.5">
                  <item.icon className="w-4 h-4 text-primary-light" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-text-primary leading-snug">
                    {item.title}
                  </div>
                  <p className="text-[11px] text-text-secondary leading-relaxed mt-0.5">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Primary CTAs */}
          <div
            className="flex flex-wrap items-center justify-center gap-3.5 animate-fade-in-up"
            style={{ animationDelay: '0.26s' }}
          >
            <StaticLink
              href="/builder?sample=true&mode=tailor"
              className="btn btn-primary text-base px-7 py-3 animate-pulse-glow"
            >
              <Target className="w-5 h-5" />
              Try Interactive Demo
              <ArrowRight className="w-5 h-5" />
            </StaticLink>
            <StaticLink
              href="/builder?import=true"
              className="btn text-base px-7 py-3 bg-accent/15 text-accent border border-accent/35 hover:bg-accent/25 light:bg-cyan-50 light:text-cyan-800 light:border-cyan-300 light:hover:bg-cyan-100"
            >
              <Upload className="w-5 h-5" />
              Upload CV (PDF / DOCX)
            </StaticLink>
            <StaticLink href="/builder" className="btn btn-ghost text-base px-7 py-3">
              <FileText className="w-5 h-5" />
              Start From Scratch
            </StaticLink>
          </div>
        </div>
      </section>

      {/* Why RoleFit vs. Typical CV Builders (Right Below the Fold) */}
      <section
        data-testid="why-rolefit-comparison"
        className="py-16 px-6 bg-surface-light/60 border-y border-border/70"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-primary/10 text-primary-light border border-primary/25 light:bg-blue-50 light:border-blue-200 mb-3">
              Built Differently
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Why RoleFit vs. Typical CV Builders?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {comparisons.map((card) => (
              <div
                key={card.title}
                className="p-5 rounded-xl bg-surface-light border border-border flex flex-col gap-3.5 shadow-xs"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-9 h-9 rounded-lg bg-gradient-to-br ${card.accent} flex items-center justify-center shrink-0 shadow-sm`}
                  >
                    <card.icon className="w-4.5 h-4.5 text-white" />
                  </div>
                  <h3 className="text-base font-bold text-text-primary leading-snug">
                    {card.title}
                  </h3>
                </div>

                <div className="space-y-2.5 text-xs leading-relaxed flex-1">
                  <div className="flex items-start gap-2 p-2.5 rounded-lg bg-rose-500/8 border border-rose-500/20 light:bg-rose-50 light:border-rose-200 text-text-secondary">
                    <XCircle className="w-3.5 h-3.5 text-rose-400 light:text-rose-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-rose-300 light:text-rose-700">
                        Typical builders:{' '}
                      </span>
                      {card.typical}
                    </div>
                  </div>
                  <div className="flex items-start gap-2 p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/25 light:bg-emerald-50 light:border-emerald-200 text-text-primary">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 light:text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-emerald-300 light:text-emerald-800">
                        RoleFit:{' '}
                      </span>
                      {card.rolefit}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Built to Pass Student &amp; Graduate ATS Screens
            </h2>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              Real-time job description keyword matching paired with a clean split-screen resume
              studio — no paywalls, no data harvesting, and no broken PDF formatting.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, idx) => (
              <div
                key={feature.title}
                className="group relative p-6 rounded-xl bg-surface-light border border-border hover:border-border-light transition-all duration-300 hover:-translate-y-1 shadow-xs"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div
                  className={`w-11 h-11 rounded-lg bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                >
                  <feature.icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-text-primary mb-2">{feature.title}</h3>
                <p className="text-text-secondary text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3-Step Student Flow */}
      <section className="py-20 px-6 bg-surface-light/50 border-t border-border/60">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              The 3-Step Student Tailoring Flow
            </h2>
            <p className="text-text-secondary text-lg">
              Go from generic resume to role-tailored, ATS-ready A4 PDF in under 5 minutes.
            </p>
          </div>

          <div className="space-y-8">
            {steps.map((item) => (
              <div key={item.step} className="flex gap-6 items-start group">
                <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-xl font-bold text-white shadow-lg group-hover:scale-110 transition-transform">
                  {item.step}
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-1">{item.title}</h3>
                  <p className="text-text-secondary leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="p-10 sm:p-12 rounded-2xl bg-gradient-to-br from-primary/10 via-surface-light to-accent/10 border border-border">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Boost Your Role Match Score?
            </h2>
            <p className="text-text-secondary text-lg mb-8 max-w-lg mx-auto">
              Launch the interactive demo with sample student resumes and 10 preset job
              descriptions, or upload your own CV privately in your browser.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <StaticLink
                href="/builder?sample=true&mode=tailor"
                className="btn btn-primary text-base px-7 py-3.5"
              >
                <Zap className="w-5 h-5" />
                Try Interactive Demo
                <ArrowRight className="w-5 h-5" />
              </StaticLink>
              <StaticLink
                href="/builder?import=true"
                className="btn text-base px-7 py-3.5 bg-accent/15 text-accent border border-accent/35 hover:bg-accent/25 light:bg-cyan-50 light:text-cyan-800 light:border-cyan-300 light:hover:bg-cyan-100"
              >
                <Upload className="w-5 h-5" />
                Upload Existing CV
              </StaticLink>
              <StaticLink href="/builder" className="btn btn-ghost text-base px-7 py-3.5">
                <Download className="w-5 h-5" />
                Start From Scratch
              </StaticLink>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-6 mt-8 text-sm text-text-muted">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-success" /> 100% browser-local
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-success" /> Zero API keys
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-success" /> Clean A4 ATS PDF
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-border no-print print:hidden">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-text-muted">
          <div className="flex items-center gap-2">
            <Target className="w-4 h-4 text-primary-light" />
            <span className="font-medium text-text-secondary">RoleFit Resume Tailor</span>
          </div>
          <p>Built on Resume-Maker (MIT) &bull; Tailored with RoleFit</p>
        </div>
      </footer>
    </div>
  );
}
