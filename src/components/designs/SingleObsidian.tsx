import { useState } from 'react';
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Clock,
  ExternalLink,
  FileText,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Pencil,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import {
  ATTRIBUTION_TEXT,
  DESIGN_OPTIONS,
  PORTFOLIO_IMAGES,
  getVisualSrc,
  safeExternalUrl,
} from '../../data/defaultData';
import type { PortfolioViewProps } from '../../types/portfolio';
import { ContactForm } from '../shared/ContactForm';
import { ProfilePhotoSlot } from '../shared/ProfilePhotoSlot';
import { TypingText } from '../shared/TypingText';

const NAV_ITEMS = [
  { id: 'obs-about', label: 'About' },
  { id: 'obs-courses', label: 'Courses' },
  { id: 'obs-publications', label: 'Publications' },
  { id: 'obs-credentials', label: 'Qualifications' },
  { id: 'obs-contact', label: 'Contact' },
];

export function SingleObsidian({
  data,
  onEditProfile,
  onAddCourse,
  onEditCourse,
  onDeleteCourse,
  onAddPublication,
  onEditPublication,
  onDeletePublication,
  onAddQualification,
  onEditQualification,
  onDeleteQualification,
  onAddCertificate,
  onEditCertificate,
  onDeleteCertificate,
  onPhotoChange,
  onSwitchDesign,
  onNotify,
}: PortfolioViewProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-[#070B14] text-slate-100 selection:bg-blue-500/30 selection:text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div className="absolute -top-40 left-1/4 h-[520px] w-[520px] rounded-full bg-blue-600/12 blur-[120px]" />
        <div className="absolute top-1/3 -right-32 h-[440px] w-[440px] rounded-full bg-sky-500/8 blur-[120px]" />
      </div>

      {/* 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-30 border-b border-white/8 bg-[#070B14]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4">
          <a
            href="#obs-home"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('obs-home');
            }}
            className="max-w-[200px] truncate text-base font-bold tracking-tight text-white whitespace-nowrap shrink-0"
          >
            {data.name}
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(item.id);
                }}
                className="transition-colors hover:text-white whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onEditProfile}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-blue-500 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-blue-400 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
              Edit Profile
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="inline-flex md:hidden items-center justify-center rounded-lg border border-white/12 p-2 text-slate-200 hover:bg-white/5 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-white/8 bg-[#070B14]/95 px-6 py-4 md:hidden">
            <nav className="flex flex-col gap-3">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(item.id);
                  }}
                  className="py-1.5 text-sm font-medium text-slate-200 hover:text-white"
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onEditProfile();
                }}
                className="mt-2 inline-flex w-fit items-center gap-1.5 rounded-lg bg-blue-500 px-4 py-2 text-xs font-medium text-white"
              >
                <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                Edit Profile
              </button>
            </nav>
          </div>
        )}
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-6">
        {/* 1. HOME / FACULTY HERO */}
        <section id="obs-home" className="scroll-mt-24 py-14 sm:py-20 lg:py-24">
          <div className="grid items-stretch gap-10 lg:grid-cols-12">
            <div className="flex flex-col justify-center lg:col-span-7 animate-fade-up">
              <p className="text-sm font-medium text-blue-400">
                {data.designation} · {data.department}
              </p>
              <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
                {data.name}
              </h1>
              <div className="mt-4 text-xl font-medium text-slate-200 sm:text-2xl">
                <TypingText
                  phrases={data.typingPhrases}
                  cursorClassName="bg-blue-400"
                />
              </div>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300">
                {data.about}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-slate-400" aria-hidden="true" />
                  {data.institution}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-slate-400" aria-hidden="true" />
                  {data.officeRoom}
                </span>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => scrollTo('obs-publications')}
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-500 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-400 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  View Publications
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollTo('obs-contact')}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-medium text-slate-100 backdrop-blur-md transition-colors hover:bg-white/[0.08] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Contact Faculty
                </button>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-6 lg:col-span-5 animate-fade-up delay-100">
              <div className="glass-dark flex flex-1 flex-col justify-between rounded-3xl p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <ProfilePhotoSlot
                    name={data.name}
                    photoDataUrl={data.photoDataUrl}
                    onPhotoChange={onPhotoChange}
                    variant="dark-sapphire"
                    size="md"
                  />
                  <div className="text-right text-xs text-slate-400">
                    <p className="font-medium text-slate-200">{data.designation}</p>
                    <p className="mt-1">{data.experienceYears}</p>
                  </div>
                </div>
                <div className="mt-6 overflow-hidden rounded-2xl border border-white/10">
                  <img
                    src={PORTFOLIO_IMAGES.darkDesk}
                    alt="Faculty academic study desk"
                    referrerPolicy="no-referrer"
                    className="h-44 w-full object-cover sm:h-48"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. ACADEMIC PROFILE */}
        <section
          id="obs-about"
          className="scroll-mt-24 border-t border-white/8 py-16 sm:py-20"
        >
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-medium text-blue-400">01. Academic Profile</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-white">
                Teaching, research, and student mentorship.
              </h2>
            </div>
            <div className="grid gap-6 lg:col-span-8">
              <div className="glass-dark rounded-2xl p-6 sm:p-8">
                <h3 className="text-base font-semibold text-white">
                  Overview & Affiliation
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {data.about}
                </p>
                <p className="mt-4 text-xs text-slate-400">
                  {data.department} · {data.institution} · {data.location}
                </p>
              </div>
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="glass-dark rounded-2xl p-6">
                  <h3 className="text-base font-semibold text-white">
                    Research Interests
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {data.researchInterests}
                  </p>
                </div>
                <div className="glass-dark rounded-2xl p-6">
                  <h3 className="text-base font-semibold text-white">
                    Teaching Philosophy
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {data.teachingPhilosophy}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. COURSES TAUGHT */}
        <section
          id="obs-courses"
          className="scroll-mt-24 border-t border-white/8 py-16 sm:py-20"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-blue-400">02. Teaching</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-white">
                Courses & Subjects Taught
              </h2>
            </div>
            <button
              type="button"
              onClick={onAddCourse}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-white hover:bg-white/[0.08] cursor-pointer whitespace-nowrap shrink-0"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              Add Course
            </button>
          </div>

          {data.courses.length === 0 ? (
            <div className="glass-dark mt-10 rounded-2xl p-10 text-center">
              <BookOpen className="mx-auto h-7 w-7 text-slate-500" />
              <p className="mt-3 text-sm text-slate-300">
                No courses added yet. Click Add Course to list your subjects.
              </p>
            </div>
          ) : (
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {data.courses.map((course, idx) => (
                <article
                  key={course.id}
                  className="glass-dark flex flex-col justify-between rounded-2xl p-6 transition-transform duration-200 hover:-translate-y-1"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                      <span className="font-mono-code tabular-nums">
                        0{idx + 1}
                      </span>
                      <span className="truncate">{course.level}</span>
                    </div>
                    <h3 className="mt-5 text-lg font-semibold text-white">
                      {course.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {course.summary}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-end gap-2 border-t border-white/8 pt-3">
                    <button
                      type="button"
                      onClick={() => onEditCourse(course)}
                      className="inline-flex items-center gap-1 rounded-lg border border-white/12 px-2.5 py-1 text-xs text-slate-200 hover:bg-white/6 cursor-pointer"
                    >
                      <Pencil className="h-3 w-3" />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteCourse(course.id)}
                      aria-label={`Delete ${course.title}`}
                      className="rounded-lg border border-white/12 p-1 text-slate-400 hover:text-rose-300 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* 4. PUBLICATIONS & RESEARCH */}
        <section
          id="obs-publications"
          className="scroll-mt-24 border-t border-white/8 py-16 sm:py-20"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-blue-400">
                03. Research & Publications
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-white">
                Publications, Grants & Projects
              </h2>
              <p className="mt-2 max-w-xl text-sm text-slate-400">
                Add peer-reviewed papers, patents, book chapters, or funded
                academic projects using the editable cards below.
              </p>
            </div>
            <button
              type="button"
              onClick={onAddPublication}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-500 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-400 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add Publication
            </button>
          </div>

          {data.publications.length === 0 ? (
            <div className="glass-dark mt-10 rounded-2xl p-10 text-center">
              <FileText className="mx-auto h-8 w-8 text-slate-500" />
              <p className="mt-3 text-sm text-slate-300">
                No publications added yet.
              </p>
            </div>
          ) : (
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {data.publications.map((pub) => {
                const imgSrc = getVisualSrc(pub.visual);
                return (
                  <article
                    key={pub.id}
                    className="glass-dark flex flex-col overflow-hidden rounded-2xl transition-transform duration-200 hover:-translate-y-1"
                  >
                    {imgSrc && (
                      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/8 bg-slate-900">
                        <img
                          src={imgSrc}
                          alt={pub.title}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#070B14]/70 via-transparent to-transparent" />
                      </div>
                    )}
                    <div className="flex flex-1 flex-col p-6">
                      <p className="text-xs text-slate-400">
                        {pub.category} · {pub.venue} · {pub.year}
                        {pub.isPlaceholder ? ' · Editable Template' : ''}
                      </p>
                      <h3 className="mt-2 text-xl font-semibold text-white">
                        {pub.title}
                      </h3>
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-300">
                        {pub.summary}
                      </p>

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-4">
                        {safeExternalUrl(pub.link) ? (
                          <a
                            href={safeExternalUrl(pub.link)!}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-400 hover:text-blue-300"
                          >
                            DOI / Link
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        ) : (
                          <span className="text-xs text-slate-500">
                            Add DOI or paper link in Edit
                          </span>
                        )}

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onEditPublication(pub)}
                            className="inline-flex items-center gap-1 rounded-lg border border-white/12 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-white/6 cursor-pointer"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeletePublication(pub.id)}
                            aria-label={`Delete ${pub.title}`}
                            className="inline-flex items-center justify-center rounded-lg border border-white/12 p-1.5 text-slate-400 hover:text-rose-300 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* 5. QUALIFICATIONS & 6. FDPS / CERTIFICATIONS */}
        <section
          id="obs-credentials"
          className="scroll-mt-24 border-t border-white/8 py-16 sm:py-20"
        >
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-blue-400">
                    04. Qualifications
                  </p>
                  <h2 className="mt-3 text-3xl font-bold tracking-tight text-white">
                    Education
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onAddQualification}
                  className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-white hover:bg-white/[0.08] cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add
                </button>
              </div>

              {data.qualifications.length === 0 ? (
                <div className="glass-dark mt-8 rounded-2xl p-8 text-center">
                  <GraduationCap className="mx-auto h-7 w-7 text-slate-500" />
                  <p className="mt-3 text-sm text-slate-300">
                    No qualifications added yet.
                  </p>
                </div>
              ) : (
                <div className="mt-8 space-y-4">
                  {data.qualifications.map((qual) => (
                    <div key={qual.id} className="glass-dark rounded-2xl p-6">
                      <div className="flex items-start justify-between gap-4">
                        <GraduationCap className="h-5 w-5 text-blue-400 shrink-0" />
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => onEditQualification(qual)}
                            className="rounded-md p-1 text-slate-400 hover:text-white cursor-pointer"
                            aria-label={`Edit ${qual.degree}`}
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteQualification(qual.id)}
                            className="rounded-md p-1 text-slate-400 hover:text-rose-300 cursor-pointer"
                            aria-label={`Delete ${qual.degree}`}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                      <h3 className="mt-3 text-lg font-semibold text-white">
                        {qual.degree}
                      </h3>
                      <p className="mt-1 text-sm text-slate-300">
                        {qual.institution} · {qual.year}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-blue-400">
                    05. FDPs & Certifications
                  </p>
                  <h2 className="mt-3 text-3xl font-bold tracking-tight text-white">
                    Workshops & Credentials
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onAddCertificate}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-white hover:bg-white/[0.08] cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add FDP
                </button>
              </div>

              {data.certifications.length === 0 ? (
                <div className="glass-dark mt-8 rounded-2xl p-8 text-center">
                  <Award className="mx-auto h-7 w-7 text-slate-500" />
                  <p className="mt-3 text-sm text-slate-300">
                    No FDPs or certifications recorded yet.
                  </p>
                </div>
              ) : (
                <div className="mt-8 space-y-4">
                  {data.certifications.map((cert) => (
                    <article key={cert.id} className="glass-dark rounded-2xl p-6">
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="min-w-0 flex-1">
                          <p className="text-xs text-slate-400">
                            {cert.issuer} · {cert.date}
                            {cert.isPlaceholder ? ' · Editable Template' : ''}
                          </p>
                          <h3 className="mt-1.5 text-lg font-semibold text-white">
                            {cert.title}
                          </h3>
                          {cert.notes && (
                            <p className="mt-2 text-sm leading-relaxed text-slate-300">
                              {cert.notes}
                            </p>
                          )}
                          {safeExternalUrl(cert.credentialUrl) && (
                            <a
                              href={safeExternalUrl(cert.credentialUrl)!}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-blue-400 hover:text-blue-300"
                            >
                              Verify Certificate
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          )}
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => onEditCertificate(cert)}
                            className="inline-flex items-center gap-1 rounded-lg border border-white/12 px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:bg-white/6 cursor-pointer"
                          >
                            <Pencil className="h-3 w-3" />
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteCertificate(cert.id)}
                            aria-label={`Delete ${cert.title}`}
                            className="rounded-lg border border-white/12 p-1.5 text-slate-400 hover:text-rose-300 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 7. CONTACT & OFFICE HOURS */}
        <section
          id="obs-contact"
          className="scroll-mt-24 border-t border-white/8 py-16 sm:py-20"
        >
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium text-blue-400">
                06. Contact & Office Hours
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-white">
                Academic & Student Inquiries
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                Office Hours: {data.officeHours}
                <br />
                Location: {data.officeRoom}, {data.department}
              </p>

              <div className="mt-8 space-y-3">
                <a
                  href={`mailto:${data.email}`}
                  className="glass-dark flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm text-slate-200 hover:border-blue-400/40"
                >
                  <Mail className="h-4 w-4 text-blue-400 shrink-0" />
                  <span className="truncate">{data.email}</span>
                </a>
                {safeExternalUrl(data.scholarUrl) && (
                  <a
                    href={safeExternalUrl(data.scholarUrl)!}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-dark flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm text-slate-200 hover:border-blue-400/40"
                  >
                    <BookOpen className="h-4 w-4 text-blue-400 shrink-0" />
                    <span className="truncate">Google Scholar / ORCID</span>
                  </a>
                )}
                {safeExternalUrl(data.linkedin) && (
                  <a
                    href={safeExternalUrl(data.linkedin)!}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-dark flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm text-slate-200 hover:border-blue-400/40"
                  >
                    <Linkedin className="h-4 w-4 text-blue-400 shrink-0" />
                    <span className="truncate">{data.linkedin}</span>
                  </a>
                )}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="glass-dark rounded-3xl p-6 sm:p-8">
                <ContactForm
                  recipientEmail={data.email}
                  variant="dark-sapphire"
                  onNotify={onNotify}
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/8 pb-24 pt-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-white">{data.name}</p>
            <p className="mt-1 text-xs text-slate-400">
              {data.designation} · {data.department}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
            {DESIGN_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => onSwitchDesign(opt.id)}
                className={`cursor-pointer transition-colors hover:text-white ${
                  opt.id === 'single-obsidian' ? 'font-semibold text-blue-400' : ''
                }`}
              >
                {opt.name}
              </button>
            ))}
          </div>

          <p className="text-xs font-medium text-slate-300">
            {ATTRIBUTION_TEXT}
          </p>
        </div>
      </footer>
    </div>
  );
}
