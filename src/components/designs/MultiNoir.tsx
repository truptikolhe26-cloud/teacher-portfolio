import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  ExternalLink,
  GraduationCap,
  Linkedin,
  Mail,
  Pencil,
  Plus,
  Trash2,
} from 'lucide-react';
import {
  ATTRIBUTION_TEXT,
  DESIGN_OPTIONS,
  getVisualSrc,
  safeExternalUrl,
} from '../../data/defaultData';
import type { MultiPageKey, PortfolioViewProps } from '../../types/portfolio';
import { ContactForm } from '../shared/ContactForm';
import { ProfilePhotoSlot } from '../shared/ProfilePhotoSlot';
import { TypingText } from '../shared/TypingText';

const CHAPTERS: { key: MultiPageKey; num: string; title: string }[] = [
  { key: 'home', num: '01', title: 'Leadership' },
  { key: 'about', num: '02', title: 'Vision & Courses' },
  { key: 'research', num: '03', title: 'Publications' },
  { key: 'credentials', num: '04', title: 'Governance' },
  { key: 'contact', num: '05', title: 'Office' },
];

export function MultiNoir({
  data,
  activePage,
  onPageChange,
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
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const navigate = (page: MultiPageKey) => {
    onPageChange(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentIdx = CHAPTERS.findIndex((c) => c.key === activePage);
  const current = CHAPTERS[currentIdx] ?? CHAPTERS[0];
  const prevChapter = currentIdx > 0 ? CHAPTERS[currentIdx - 1] : null;
  const nextChapter =
    currentIdx < CHAPTERS.length - 1 ? CHAPTERS[currentIdx + 1] : null;

  return (
    <div className="min-h-screen bg-[#08080A] text-zinc-100 selection:bg-amber-400/25 selection:text-amber-100">
      {/* Top Executive Stepper Bar */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#08080A]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-3.5">
          <button
            type="button"
            onClick={() => navigate('home')}
            className="font-display-serif max-w-[180px] truncate text-base font-semibold text-white cursor-pointer whitespace-nowrap shrink-0"
          >
            {data.name}
          </button>

          <nav
            aria-label="Deck chapters"
            className="flex items-center gap-1.5 overflow-x-auto"
          >
            {CHAPTERS.map((ch, idx) => {
              const active = ch.key === activePage;
              return (
                <button
                  key={ch.key}
                  type="button"
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  onClick={() => navigate(ch.key)}
                  className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-amber-400 text-zinc-950'
                      : hoveredIdx === idx
                      ? 'bg-white/10 text-white'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <span className="font-mono-code tabular-nums">{ch.num}</span>
                  <span className="hidden sm:inline">{ch.title}</span>
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={onEditProfile}
            aria-label="Edit Deck"
            className="inline-flex items-center gap-1.5 rounded-md border border-amber-400/40 px-2.5 sm:px-3 py-1.5 text-xs font-medium text-amber-300 hover:bg-amber-400/10 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Pencil className="h-3.5 w-3.5" />
            <span className="hidden md:inline">Edit Deck</span>
          </button>
        </div>
      </header>

      {/* Split-Stage Keynote Slide Layout */}
      <main className="mx-auto max-w-7xl px-6 py-10 sm:py-16">
        <div
          key={activePage}
          className="grid min-h-[62vh] items-stretch gap-10 lg:grid-cols-12 animate-page-enter"
        >
          {/* Left Stage: Oversized Chapter Numeral & Statement */}
          <section className="flex flex-col justify-between border-b border-white/10 pb-8 lg:col-span-5 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-10">
            <div>
              <p className="font-mono-code text-5xl font-medium tracking-tight text-amber-400/90 tabular-nums sm:text-7xl">
                {current.num}
              </p>
              <p className="mt-4 text-xs font-medium text-zinc-400">
                {data.department} · {data.institution}
              </p>

              {activePage === 'home' && (
                <>
                  <h1 className="font-display-serif mt-5 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                    {data.name}
                  </h1>
                  <p className="mt-3 text-base font-medium text-amber-300">
                    {data.designation}
                  </p>
                  <div className="mt-4 text-lg text-zinc-300">
                    <TypingText
                      phrases={data.typingPhrases}
                      cursorClassName="bg-amber-400"
                    />
                  </div>
                </>
              )}

              {activePage === 'about' && (
                <>
                  <h1 className="font-display-serif mt-5 text-4xl font-semibold tracking-tight text-white">
                    Vision & Postgraduate Teaching
                  </h1>
                  <p className="mt-5 text-sm leading-relaxed text-zinc-400">
                    {data.teachingPhilosophy}
                  </p>
                </>
              )}

              {activePage === 'research' && (
                <>
                  <h1 className="font-display-serif mt-5 text-4xl font-semibold tracking-tight text-white">
                    Books, Grants & Advisory Work
                  </h1>
                  <p className="mt-5 text-sm leading-relaxed text-zinc-400">
                    {data.researchInterests}
                  </p>
                </>
              )}

              {activePage === 'credentials' && (
                <>
                  <h1 className="font-display-serif mt-5 text-4xl font-semibold tracking-tight text-white">
                    Academic Qualifications & Governance
                  </h1>
                  <p className="mt-5 text-sm leading-relaxed text-zinc-400">
                    Degrees, doctoral credentials, Board of Studies roles, and
                    accreditation leadership committees.
                  </p>
                </>
              )}

              {activePage === 'contact' && (
                <>
                  <h1 className="font-display-serif mt-5 text-4xl font-semibold tracking-tight text-white">
                    Department Office & Appointments
                  </h1>
                  <p className="mt-5 text-sm leading-relaxed text-zinc-400">
                    {data.officeHours}
                    <br />
                    {data.officeRoom}
                  </p>
                </>
              )}
            </div>

            <div className="mt-10 flex items-center justify-between pt-6">
              {prevChapter ? (
                <button
                  type="button"
                  onClick={() => navigate(prevChapter.key)}
                  className="inline-flex items-center gap-2 text-xs font-medium text-zinc-400 hover:text-amber-400 cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                  {prevChapter.num} {prevChapter.title}
                </button>
              ) : (
                <span className="text-xs text-zinc-600">Opening Slide</span>
              )}

              {nextChapter ? (
                <button
                  type="button"
                  onClick={() => navigate(nextChapter.key)}
                  className="inline-flex items-center gap-2 text-xs font-medium text-amber-400 hover:text-amber-300 cursor-pointer"
                >
                  {nextChapter.num} {nextChapter.title}
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <span className="text-xs text-zinc-600">Final Slide</span>
              )}
            </div>
          </section>

          {/* Right Stage: Interactive Smoked-Glass Dossier */}
          <section className="flex flex-col justify-center lg:col-span-7">
            {activePage === 'home' && (
              <div className="glass-noir rounded-3xl p-7 sm:p-10 space-y-8">
                <div className="flex flex-wrap items-center gap-8">
                  <ProfilePhotoSlot
                    name={data.name}
                    photoDataUrl={data.photoDataUrl}
                    onPhotoChange={onPhotoChange}
                    variant="dark-amber"
                    size="md"
                  />
                  <div className="min-w-[220px] flex-1 space-y-2 text-sm text-zinc-300">
                    <p>{data.about}</p>
                    <p className="text-xs text-zinc-500">
                      {data.experienceYears} · {data.location}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3 border-t border-white/10 pt-6">
                  <button
                    type="button"
                    onClick={() => navigate('research')}
                    className="rounded-lg bg-amber-400 px-5 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-amber-300 cursor-pointer"
                  >
                    Inspect Publications
                  </button>
                  <button
                    type="button"
                    onClick={onEditProfile}
                    className="rounded-lg border border-white/15 px-5 py-2.5 text-sm font-medium text-zinc-200 hover:bg-white/6 cursor-pointer"
                  >
                    Edit Executive Profile
                  </button>
                </div>
              </div>
            )}

            {activePage === 'about' && (
              <div className="space-y-4">
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={onAddCourse}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-amber-400 px-3.5 py-2 text-xs font-semibold text-zinc-950 cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Subject
                  </button>
                </div>
                {data.courses.length === 0 ? (
                  <div className="glass-noir rounded-2xl p-8 text-center text-sm text-zinc-400">
                    No subjects added yet. Click Add Subject to list courses.
                  </div>
                ) : (
                  data.courses.map((course) => (
                    <div
                      key={course.id}
                      className="glass-noir flex items-start justify-between gap-4 rounded-2xl p-6"
                    >
                      <div>
                        <p className="text-xs text-amber-400">{course.level}</p>
                        <h2 className="font-display-serif mt-1.5 text-2xl font-semibold text-white">
                          {course.title}
                        </h2>
                        <p className="mt-2 text-sm text-zinc-400">
                          {course.summary}
                        </p>
                      </div>
                      <div className="flex gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => onEditCourse(course)}
                          className="rounded-md border border-white/15 px-2.5 py-1 text-xs text-zinc-200 cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteCourse(course.id)}
                          aria-label={`Delete ${course.title}`}
                          className="rounded-md border border-white/15 p-1 text-zinc-400 hover:text-rose-300 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {activePage === 'research' && (
              <div className="space-y-5">
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={onAddPublication}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-amber-400 px-3.5 py-2 text-xs font-semibold text-zinc-950 cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Publication
                  </button>
                </div>
                {data.publications.length === 0 ? (
                  <div className="glass-noir rounded-2xl p-8 text-center text-sm text-zinc-400">
                    No publications added yet. Click Add Publication to add an entry.
                  </div>
                ) : (
                  data.publications.map((pub) => {
                    const imgSrc = getVisualSrc(pub.visual);
                    const validLink = safeExternalUrl(pub.link);
                    return (
                      <article
                        key={pub.id}
                        className="glass-noir grid overflow-hidden rounded-2xl sm:grid-cols-12"
                      >
                        {imgSrc && (
                          <div className="sm:col-span-4">
                            <img
                              src={imgSrc}
                              alt={pub.title}
                              referrerPolicy="no-referrer"
                              className="h-40 w-full object-cover sm:h-full"
                            />
                          </div>
                        )}
                        <div
                          className={`p-6 ${
                            imgSrc ? 'sm:col-span-8' : 'sm:col-span-12'
                          }`}
                        >
                          <p className="text-xs text-zinc-400">
                            {pub.category} · {pub.venue} · {pub.year}
                          </p>
                          <h2 className="font-display-serif mt-1 text-xl font-semibold text-white">
                            {pub.title}
                          </h2>
                          <p className="mt-2 text-sm text-zinc-400">
                            {pub.summary}
                          </p>
                          <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                            {validLink ? (
                              <a
                                href={validLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-xs font-medium text-amber-400"
                              >
                                View Record
                                <ExternalLink className="h-3 w-3" />
                              </a>
                            ) : (
                              <span className="text-xs text-zinc-500">
                                {pub.isPlaceholder ? 'Editable Template' : 'No link set'}
                              </span>
                            )}
                            <div className="flex gap-1.5">
                              <button
                                type="button"
                                onClick={() => onEditPublication(pub)}
                                className="rounded border border-white/15 px-2.5 py-1 text-xs text-zinc-200 cursor-pointer"
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                onClick={() => onDeletePublication(pub.id)}
                                aria-label={`Delete ${pub.title}`}
                                className="rounded border border-white/15 p-1 text-zinc-400 hover:text-rose-300 cursor-pointer"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </article>
                    );
                  })
                )}
              </div>
            )}

            {activePage === 'credentials' && (
              <div className="space-y-6">
                <div className="glass-noir rounded-2xl p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <h2 className="flex items-center gap-2 text-sm font-semibold text-amber-400">
                      <GraduationCap className="h-4 w-4" />
                      Qualifications
                    </h2>
                    <button
                      type="button"
                      onClick={onAddQualification}
                      className="text-xs text-zinc-300 hover:text-white cursor-pointer"
                    >
                      + Add Degree
                    </button>
                  </div>
                  {data.qualifications.length === 0 ? (
                    <p className="py-4 text-sm text-zinc-400">
                      No qualifications added yet.
                    </p>
                  ) : (
                    <div className="divide-y divide-white/8">
                      {data.qualifications.map((qual) => (
                        <div key={qual.id} className="flex items-center justify-between py-3">
                          <div>
                            <p className="font-medium text-white">{qual.degree}</p>
                            <p className="text-xs text-zinc-400">
                              {qual.institution} · {qual.year}
                            </p>
                          </div>
                          <div className="flex gap-1.5">
                            <button
                              type="button"
                              onClick={() => onEditQualification(qual)}
                              aria-label={`Edit ${qual.degree}`}
                              className="p-1 text-zinc-400 hover:text-white cursor-pointer"
                            >
                              <Pencil className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => onDeleteQualification(qual.id)}
                              aria-label={`Delete ${qual.degree}`}
                              className="p-1 text-zinc-400 hover:text-rose-300 cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="glass-noir rounded-2xl p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <h2 className="flex items-center gap-2 text-sm font-semibold text-amber-400">
                      <Award className="h-4 w-4" />
                      Committees & FDPs
                    </h2>
                    <button
                      type="button"
                      onClick={onAddCertificate}
                      className="text-xs text-zinc-300 hover:text-white cursor-pointer"
                    >
                      + Add Role
                    </button>
                  </div>
                  {data.certifications.length === 0 ? (
                    <p className="py-4 text-sm text-zinc-400">
                      No committee or FDP roles added yet.
                    </p>
                  ) : (
                    <div className="divide-y divide-white/8">
                      {data.certifications.map((cert) => (
                        <div key={cert.id} className="flex items-start justify-between gap-4 py-3">
                          <div>
                            <p className="font-medium text-white">{cert.title}</p>
                            <p className="text-xs text-zinc-400">
                              {cert.issuer} · {cert.date}
                            </p>
                            {cert.notes && (
                              <p className="mt-1 text-xs text-zinc-500">{cert.notes}</p>
                            )}
                            {safeExternalUrl(cert.credentialUrl) && (
                              <a
                                href={safeExternalUrl(cert.credentialUrl)!}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-amber-400 hover:underline"
                              >
                                Verify Certificate
                                <ExternalLink className="h-3 w-3" />
                              </a>
                            )}
                          </div>
                          <div className="flex gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => onEditCertificate(cert)}
                              aria-label={`Edit ${cert.title}`}
                              className="p-1 text-zinc-400 hover:text-white cursor-pointer"
                            >
                              <Pencil className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => onDeleteCertificate(cert.id)}
                              aria-label={`Delete ${cert.title}`}
                              className="p-1 text-zinc-400 hover:text-rose-300 cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {activePage === 'contact' && (
              <div className="glass-noir rounded-3xl p-7 space-y-6">
                <div className="flex flex-wrap gap-5 text-xs text-zinc-300">
                  <a
                    href={`mailto:${data.email}`}
                    className="inline-flex items-center gap-1.5 hover:text-amber-400"
                  >
                    <Mail className="h-3.5 w-3.5 text-amber-400" />
                    {data.email}
                  </a>
                  {safeExternalUrl(data.scholarUrl) && (
                    <a
                      href={safeExternalUrl(data.scholarUrl)!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 hover:text-amber-400"
                    >
                      <BookOpen className="h-3.5 w-3.5 text-amber-400" />
                      Google Scholar
                    </a>
                  )}
                  {safeExternalUrl(data.linkedin) && (
                    <a
                      href={safeExternalUrl(data.linkedin)!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 hover:text-amber-400"
                    >
                      <Linkedin className="h-3.5 w-3.5 text-amber-400" />
                      LinkedIn
                    </a>
                  )}
                </div>
                <ContactForm
                  recipientEmail={data.email}
                  variant="dark-amber"
                  onNotify={onNotify}
                />
              </div>
            )}
          </section>
        </div>
      </main>

      <footer className="border-t border-white/10 pb-24 pt-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-zinc-500">
            {data.name} · {data.department}
          </p>
          <div className="flex flex-wrap gap-4 text-xs text-zinc-400">
            {DESIGN_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => onSwitchDesign(opt.id)}
                className={`cursor-pointer hover:text-white ${
                  opt.id === 'multi-noir' ? 'font-semibold text-amber-400' : ''
                }`}
              >
                {opt.name}
              </button>
            ))}
          </div>
          <p className="text-xs font-medium text-zinc-300">
            {ATTRIBUTION_TEXT}
          </p>
        </div>
      </footer>
    </div>
  );
}
