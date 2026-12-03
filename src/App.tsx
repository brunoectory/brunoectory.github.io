import { useState } from 'react';
import {
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  Code2,
  ExternalLink,
  Github,
  Globe,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Terminal,
} from 'lucide-react';
import { Locale, PORTFOLIO_COPY, SOCIAL_LINKS } from './data/content';

export function App() {
  const [locale, setLocale] = useState<Locale>('pt');
  const copy = PORTFOLIO_COPY[locale];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Subtle background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[420px] bg-[radial-gradient(ellipse_at_top,_rgba(56,189,248,0.14),_transparent_65%)]"
      />

      {/* Sticky Header */}
      <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <a
            href="#top"
            className="flex items-center gap-2.5 text-sm font-bold tracking-tight text-white"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-500/20 font-mono text-xs font-bold text-sky-400 ring-1 ring-sky-500/30">
              BE
            </span>
            <span>Bruno Ectory</span>
          </a>

          <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
            <a href="#projects" className="transition hover:text-white">
              {copy.nav.projects}
            </a>
            <a href="#stack" className="transition hover:text-white">
              {copy.nav.stack}
            </a>
            <a href="#experience" className="transition hover:text-white">
              {copy.nav.experience}
            </a>
            <a href="#contact" className="transition hover:text-white">
              {copy.nav.contact}
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <div
              role="group"
              aria-label="Selecionar idioma"
              className="flex items-center rounded-lg border border-slate-800 bg-slate-900 p-0.5 text-xs"
            >
              <button
                type="button"
                onClick={() => setLocale('pt')}
                className={`rounded-md px-2.5 py-1 font-semibold transition ${
                  locale === 'pt'
                    ? 'bg-sky-600 text-white'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                PT
              </button>
              <button
                type="button"
                onClick={() => setLocale('en')}
                className={`rounded-md px-2.5 py-1 font-semibold transition ${
                  locale === 'en'
                    ? 'bg-sky-600 text-white'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Hero */}
        <section className="py-16 sm:py-24">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            {copy.hero.availability}
          </div>

          <h1 className="mt-6 max-w-4xl text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Bruno Ectory
            <span className="mt-2 block bg-gradient-to-r from-sky-400 to-emerald-400 bg-clip-text text-2xl font-semibold text-transparent sm:text-3xl lg:text-4xl">
              {copy.hero.role}
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-lg font-medium text-slate-200 sm:text-xl">
            {copy.hero.headline}
          </p>

          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
            {copy.hero.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-500"
            >
              <Code2 className="h-4 w-4" />
              {copy.hero.ctaProjects}
            </a>
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-slate-500 hover:bg-slate-800"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-slate-500 hover:bg-slate-800"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-sky-400 transition hover:text-sky-300"
            >
              {copy.hero.ctaContact}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          {/* 3 Engineering Pillars */}
          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            {copy.hero.pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5"
              >
                <p className="text-sm font-semibold text-white">{pillar.title}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  {pillar.subtitle}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="border-t border-slate-800/80 py-16">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-400">
            <Terminal className="h-4 w-4" />
            Portfolio
          </div>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {copy.sections.projectsTitle}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            {copy.sections.projectsSubtitle}
          </p>

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {copy.projects.map((project) => (
              <article
                key={project.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/60 p-6 transition hover:border-sky-500/40"
              >
                <div>
                  <span className="inline-flex rounded-full border border-sky-500/30 bg-sky-500/10 px-2.5 py-0.5 text-[11px] font-medium text-sky-300">
                    {project.badge}
                  </span>

                  <h3 className="mt-3 text-lg font-bold text-white">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {project.description}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-relaxed text-slate-400"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-slate-800 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-slate-800 px-2 py-0.5 text-[11px] font-medium text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2.5">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs font-semibold text-slate-100 transition hover:border-sky-500 hover:text-sky-300"
                      >
                        <Github className="h-3.5 w-3.5" />
                        {copy.sections.codeButton}
                      </a>
                    ) : (
                      <span className="text-xs font-medium text-slate-500">
                        {copy.sections.privateCaseLabel}
                      </span>
                    )}

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600/90 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-500"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        {copy.sections.liveButton}
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Tech Stack */}
        <section id="stack" className="border-t border-slate-800/80 py-16">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-400">
            <Layers className="h-4 w-4" />
            Stack
          </div>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {copy.sections.stackTitle}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            {copy.sections.stackSubtitle}
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {copy.stackGroups.map((group) => (
              <div
                key={group.title}
                className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5"
              >
                <h3 className="text-sm font-semibold text-white">
                  {group.title}
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-slate-800 bg-slate-950 px-2.5 py-1 text-xs font-medium text-slate-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Experience & Education */}
        <section id="experience" className="border-t border-slate-800/80 py-16">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-400">
                <Briefcase className="h-4 w-4" />
                Career
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-white">
                {copy.sections.experienceTitle}
              </h2>

              <div className="mt-6 space-y-5">
                {copy.experience.map((exp) => (
                  <div
                    key={exp.company}
                    className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-base font-bold text-white">
                        {exp.role}
                      </h3>
                      <span className="text-xs font-medium text-sky-400">
                        {exp.period}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-slate-300">
                      {exp.company} • {exp.location}
                    </p>
                    <ul className="mt-4 space-y-2">
                      {exp.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2 text-xs leading-relaxed text-slate-400"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-400">
                <GraduationCap className="h-4 w-4" />
                Academic
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-white">
                {copy.sections.educationTitle}
              </h2>

              <div className="mt-6 space-y-3.5">
                {copy.education.map((edu) => (
                  <div
                    key={edu.degree}
                    className="rounded-2xl border border-slate-800 bg-slate-900/50 p-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <h3 className="text-sm font-semibold text-white">
                        {edu.degree}
                      </h3>
                      <span className="rounded-full border border-slate-700 bg-slate-950 px-2.5 py-0.5 text-[11px] font-medium text-slate-300">
                        {edu.status}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-400">
                      {edu.institution} • {edu.period}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="border-t border-slate-800/80 py-16">
          <div className="rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-sky-950/40 p-8 sm:p-10">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-400">
              <Globe className="h-4 w-4" />
              Contact
            </div>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {copy.sections.contactTitle}
            </h2>
            <p className="mt-2 max-w-xl text-sm text-slate-300">
              {copy.sections.contactSubtitle}
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <a
                href={`mailto:${SOCIAL_LINKS.email}`}
                className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-950/80 p-4 text-sm font-medium text-slate-200 transition hover:border-sky-500/50 hover:text-white"
              >
                <Mail className="h-4 w-4 text-sky-400" />
                <span className="truncate">{SOCIAL_LINKS.email}</span>
              </a>

              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-950/80 p-4 text-sm font-medium text-slate-200 transition hover:border-sky-500/50 hover:text-white"
              >
                <Linkedin className="h-4 w-4 text-sky-400" />
                <span>linkedin.com/in/bruno-ectory</span>
              </a>

              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-950/80 p-4 text-sm font-medium text-slate-200 transition hover:border-sky-500/50 hover:text-white"
              >
                <Github className="h-4 w-4 text-sky-400" />
                <span>github.com/brunoectory</span>
              </a>

              <a
                href={SOCIAL_LINKS.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-950/80 p-4 text-sm font-medium text-slate-200 transition hover:border-emerald-500/50 hover:text-white"
              >
                <MessageCircle className="h-4 w-4 text-emerald-400" />
                <span>{SOCIAL_LINKS.phoneDisplay}</span>
              </a>
            </div>

            <div className="mt-6 flex items-center gap-1.5 text-xs text-slate-400">
              <MapPin className="h-3.5 w-3.5 text-slate-500" />
              {SOCIAL_LINKS.location}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-800/80 py-6 text-center text-xs text-slate-500">
        <div className="mx-auto max-w-6xl px-4">
          © {new Date().getFullYear()} Bruno Ectory. {copy.sections.footerNote}
        </div>
      </footer>
    </div>
  );
}
