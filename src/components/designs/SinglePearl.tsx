import { useState } from 'react';
import {
  Award,
  BookOpen,
  ExternalLink,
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
  safeExternalUrl,
} from '../../data/defaultData';
import type { PortfolioViewProps } from '../../types/portfolio';
import { ContactForm } from '../shared/ContactForm';
import { ProfilePhotoSlot } from '../shared/ProfilePhotoSlot';
import { TypingText } from '../shared/TypingText';

const CV_SECTIONS = [
  { id: 'cv-bio', label: 'Biography' },
  { id: 'cv-teaching', label: 'Teaching' },
  { id: 'cv-pubs', label: 'Bibliography' },
  { id: 'cv-edu', label: 'Qualifications' },
  { id: 'cv-fdp', label: 'Service & FDPs' },
  { id: 'cv-contact', label: 'Correspondence' },
];

export function SinglePearl({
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
    <div className="min-h-screen bg-[#FAF9F6] text-stone-900 selection:bg-blue-900/15 selection:text-blue-950">
      {/* Classic ruled top bar */}
      <header className="sticky top-0 z-30 border-b border-stone-900/12 bg-[#FAF9F6]/90 backdrop-blur-lg">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-8 px-6 py-4">
          <a
            href="#cv-top"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('cv-top');
            }}
            className="font-display-serif max-w-[200px] truncate text-base font-semibold tracking-tight text-stone-950 whitespace-nowrap shrink-0"
          >
            {data.name}
          </a>

          <nav className="hidden md:flex items-center gap-6 text-xs font-medium tracking-wide text-stone-600">
            {CV_SECTIONS.slice(0, 5).map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(sec.id);
                }}
                className="transition-colors hover:text-blue-900 whitespace-nowrap shrink-0"
              >
                {sec.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onEditProfile}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-md border border-stone-900 bg-stone-900 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-blue-900 hover:border-blue-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
              Edit CV
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="inline-flex md:hidden items-center justify-center rounded-md border border-stone-300 p-1.5 text-stone-800 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-stone-200 bg-[#FAF9F6] px-6 py-4 md:hidden">
            <nav className="flex flex-col gap-2.5">
              {CV_SECTIONS.map((sec) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(sec.id);
                  }}
                  className="text-sm font-medium text-stone-700 hover:text-blue-900"
                >
                  {sec.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onEditProfile();
                }}
                className="mt-2 w-fit rounded-md bg-stone-900 px-3.5 py-1.5 text-xs font-medium text-white"
              >
                Edit CV
              </button>
            </nav>
          </div>
        )}
      </header>

      {/* Centered Academic Monograph Masthead */}
      <section
        id="cv-top"
        className="border-b border-stone-900/12 bg-white/60 py-14 sm:py-18"
      >
        <div className="mx-auto flex max-w-4xl flex-col items-center px-6 text-center">
          <p className="text-xs font-medium tracking-wider text-blue-900">
            Curriculum Vitae · {data.department}
          </p>
          <h1 className="font-display-serif mt-4 text-4xl font-semibold tracking-tight text-stone-950 sm:text-5xl">
            {data.name}
          </h1>
          <p className="mt-2 text-base text-stone-600">
            {data.designation} · {data.institution}
          </p>
          <div className="mt-3 text-base italic font-display-serif text-blue-900 sm:text-lg">
            <TypingText
              phrases={data.typingPhrases}
              cursorClassName="bg-blue-900"
            />
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => scrollTo('cv-pubs')}
              className="rounded-md bg-blue-900 px-5 py-2.5 text-xs font-medium text-white transition-colors hover:bg-stone-900 cursor-pointer"
            >
              Read Bibliography
            </button>
            <button
              type="button"
              onClick={() => scrollTo('cv-contact')}
              className="rounded-md border border-stone-300 bg-white px-5 py-2.5 text-xs font-medium text-stone-800 transition-colors hover:border-stone-900 cursor-pointer"
            >
              Office Correspondence
            </button>
          </div>
        </div>
      </section>

      {/* Two-Column Ruled Monograph: Sticky Quick Facts Rail + Dossier */}
      <main className="mx-auto max-w-5xl px-6 py-12 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Sticky Left Academic Dossier Rail */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-24 space-y-8">
              <ProfilePhotoSlot
                name={data.name}
                photoDataUrl={data.photoDataUrl}
                onPhotoChange={onPhotoChange}
                variant="light-cobalt"
                size="md"
              />

              <dl className="divide-y divide-stone-900/10 border-y border-stone-900/10 text-sm">
                <div className="py-3">
                  <dt className="text-xs text-stone-500">Appointment</dt>
                  <dd className="mt-0.5 font-medium text-stone-900">
                    {data.designation}
                  </dd>
                </div>
                <div className="py-3">
                  <dt className="text-xs text-stone-500">Experience</dt>
                  <dd className="mt-0.5 font-medium text-stone-900">
                    {data.experienceYears}
                  </dd>
                </div>
                <div className="py-3">
                  <dt className="text-xs text-stone-500">Office Location</dt>
                  <dd className="mt-0.5 text-stone-800">{data.officeRoom}</dd>
                </div>
                <div className="py-3">
                  <dt className="text-xs text-stone-500">Consultation Hours</dt>
                  <dd className="mt-0.5 text-stone-800">{data.officeHours}</dd>
                </div>
                <div className="py-3">
                  <dt className="text-xs text-stone-500">City</dt>
                  <dd className="mt-0.5 flex items-center gap-1.5 text-stone-800">
                    <MapPin className="h-3.5 w-3.5 text-stone-400" />
                    {data.location}
                  </dd>
                </div>
              </dl>

              <div className="space-y-2.5 text-xs">
                <a
                  href={`mailto:${data.email}`}
                  className="flex items-center gap-2 text-stone-700 hover:text-blue-900"
                >
                  <Mail className="h-3.5 w-3.5 text-blue-900 shrink-0" />
                  <span className="truncate">{data.email}</span>
                </a>
                {safeExternalUrl(data.scholarUrl) && (
                  <a
                    href={safeExternalUrl(data.scholarUrl)!}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-stone-700 hover:text-blue-900"
                  >
                    <BookOpen className="h-3.5 w-3.5 text-blue-900 shrink-0" />
                    <span>ORCID / Scholar Record</span>
                  </a>
                )}
                {safeExternalUrl(data.linkedin) && (
                  <a
                    href={safeExternalUrl(data.linkedin)!}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-stone-700 hover:text-blue-900"
                  >
                    <Linkedin className="h-3.5 w-3.5 text-blue-900 shrink-0" />
                    <span>LinkedIn Profile</span>
                  </a>
                )}
              </div>
            </div>
          </aside>

          {/* Right Ruled Scholarly Column */}
          <div className="space-y-14 lg:col-span-8">
            {/* Biography */}
            <section id="cv-bio" className="scroll-mt-24">
              <div className="border-b border-stone-900/15 pb-2.5">
                <h2 className="font-display-serif text-2xl font-semibold text-stone-950">
                  I. Academic Biography
                </h2>
              </div>
              <p className="mt-5 text-base leading-relaxed text-stone-700">
                {data.about}
              </p>
              <div className="mt-6 grid gap-6 border-t border-stone-900/10 pt-5 sm:grid-cols-2">
                <div>
                  <h3 className="text-xs font-semibold tracking-wide text-blue-900">
                    Research Domains
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600">
                    {data.researchInterests}
                  </p>
                </div>
                <div>
                  <h3 className="text-xs font-semibold tracking-wide text-blue-900">
                    Pedagogical Approach
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600">
                    {data.teachingPhilosophy}
                  </p>
                </div>
              </div>
            </section>

            {/* Teaching */}
            <section id="cv-teaching" className="scroll-mt-24">
              <div className="flex items-end justify-between border-b border-stone-900/15 pb-2.5">
                <h2 className="font-display-serif text-2xl font-semibold text-stone-950">
                  II. Courses Instructed
                </h2>
                <button
                  type="button"
                  onClick={onAddCourse}
                  className="inline-flex items-center gap-1 text-xs font-medium text-blue-900 hover:underline cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Course
                </button>
              </div>
              {data.courses.length === 0 ? (
                <p className="py-6 text-sm text-stone-500">
                  No courses listed yet. Use Add Course to record subjects taught.
                </p>
              ) : (
                <div className="divide-y divide-stone-900/10">
                  {data.courses.map((course) => (
                    <div key={course.id} className="flex items-start justify-between gap-4 py-5">
                      <div>
                        <p className="text-xs text-stone-500">{course.level}</p>
                        <h3 className="font-display-serif mt-1 text-lg font-semibold text-stone-950">
                          {course.title}
                        </h3>
                        <p className="mt-1.5 text-sm text-stone-600">
                          {course.summary}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => onEditCourse(course)}
                          className="rounded border border-stone-300 px-2 py-1 text-[11px] text-stone-700 hover:bg-white cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteCourse(course.id)}
                          aria-label={`Delete ${course.title}`}
                          className="rounded border border-stone-300 p-1 text-stone-500 hover:text-rose-700 cursor-pointer"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Bibliography / Publications */}
            <section id="cv-pubs" className="scroll-mt-24">
              <div className="flex items-end justify-between border-b border-stone-900/15 pb-2.5">
                <h2 className="font-display-serif text-2xl font-semibold text-stone-950">
                  III. Selected Bibliography & Patents
                </h2>
                <button
                  type="button"
                  onClick={onAddPublication}
                  className="inline-flex items-center gap-1 text-xs font-medium text-blue-900 hover:underline cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Entry
                </button>
              </div>
              {data.publications.length === 0 ? (
                <p className="py-6 text-sm text-stone-500">
                  No bibliography entries added yet. Use Add Entry to include papers or patents.
                </p>
              ) : (
                <ol className="divide-y divide-stone-900/10">
                  {data.publications.map((pub, idx) => (
                    <li key={pub.id} className="grid gap-4 py-5 sm:grid-cols-12">
                      <div className="font-mono-code text-xs text-stone-400 tabular-nums sm:col-span-2">
                        [{idx + 1}] {pub.year}
                      </div>
                      <div className="sm:col-span-8">
                        <h3 className="font-display-serif text-lg font-semibold text-stone-950">
                          {pub.title}
                        </h3>
                        <p className="mt-0.5 text-xs italic text-stone-600">
                          {pub.venue} · {pub.category}
                          {pub.isPlaceholder ? ' · Editable Template' : ''}
                        </p>
                        <p className="mt-2 text-sm text-stone-600">
                          {pub.summary}
                        </p>
                        {safeExternalUrl(pub.link) && (
                          <a
                            href={safeExternalUrl(pub.link)!}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-blue-900 hover:underline"
                          >
                            DOI / Record
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                      <div className="flex items-start gap-1.5 sm:col-span-2 sm:justify-end">
                        <button
                          type="button"
                          onClick={() => onEditPublication(pub)}
                          className="rounded border border-stone-300 px-2 py-1 text-[11px] text-stone-700 hover:bg-white cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeletePublication(pub.id)}
                          aria-label={`Delete ${pub.title}`}
                          className="rounded border border-stone-300 p-1 text-stone-500 hover:text-rose-700 cursor-pointer"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ol>
              )}
            </section>

            {/* Qualifications */}
            <section id="cv-edu" className="scroll-mt-24">
              <div className="flex items-end justify-between border-b border-stone-900/15 pb-2.5">
                <h2 className="font-display-serif text-2xl font-semibold text-stone-950">
                  IV. Academic Qualifications
                </h2>
                <button
                  type="button"
                  onClick={onAddQualification}
                  className="inline-flex items-center gap-1 text-xs font-medium text-blue-900 hover:underline cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Degree
                </button>
              </div>
              {data.qualifications.length === 0 ? (
                <p className="py-6 text-sm text-stone-500">
                  No degrees listed yet. Click Add Degree to record academic qualifications.
                </p>
              ) : (
                <div className="divide-y divide-stone-900/10">
                  {data.qualifications.map((qual) => (
                    <div key={qual.id} className="flex items-center justify-between gap-4 py-4">
                      <div className="flex items-start gap-3">
                        <GraduationCap className="mt-0.5 h-4 w-4 text-blue-900 shrink-0" />
                        <div>
                          <p className="font-medium text-stone-950">{qual.degree}</p>
                          <p className="text-xs text-stone-600">
                            {qual.institution} · {qual.year}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => onEditQualification(qual)}
                          className="rounded border border-stone-300 px-2 py-1 text-[11px] text-stone-700 cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteQualification(qual.id)}
                          aria-label={`Delete ${qual.degree}`}
                          className="rounded border border-stone-300 p-1 text-stone-500 hover:text-rose-700 cursor-pointer"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* FDPs & Service */}
            <section id="cv-fdp" className="scroll-mt-24">
              <div className="flex items-end justify-between border-b border-stone-900/15 pb-2.5">
                <h2 className="font-display-serif text-2xl font-semibold text-stone-950">
                  V. Academic Service & STTPs
                </h2>
                <button
                  type="button"
                  onClick={onAddCertificate}
                  className="inline-flex items-center gap-1 text-xs font-medium text-blue-900 hover:underline cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Record
                </button>
              </div>
              {data.certifications.length === 0 ? (
                <p className="py-6 text-sm text-stone-500">
                  No service or STTP records yet. Click Add Record to append one.
                </p>
              ) : (
                <div className="divide-y divide-stone-900/10">
                  {data.certifications.map((cert) => (
                    <div key={cert.id} className="flex items-start justify-between gap-4 py-4">
                      <div className="flex items-start gap-3">
                        <Award className="mt-0.5 h-4 w-4 text-blue-900 shrink-0" />
                        <div>
                          <p className="font-medium text-stone-950">{cert.title}</p>
                          <p className="text-xs text-stone-600">
                            {cert.issuer} · {cert.date}
                            {cert.isPlaceholder ? ' · Editable Template' : ''}
                          </p>
                          {cert.notes && (
                            <p className="mt-1 text-xs text-stone-500">{cert.notes}</p>
                          )}
                          {safeExternalUrl(cert.credentialUrl) && (
                            <a
                              href={safeExternalUrl(cert.credentialUrl)!}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-blue-900 hover:underline"
                            >
                              Verify Certificate
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => onEditCertificate(cert)}
                          className="rounded border border-stone-300 px-2 py-1 text-[11px] text-stone-700 cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteCertificate(cert.id)}
                          aria-label={`Delete ${cert.title}`}
                          className="rounded border border-stone-300 p-1 text-stone-500 hover:text-rose-700 cursor-pointer"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Contact */}
            <section id="cv-contact" className="scroll-mt-24">
              <div className="border-b border-stone-900/15 pb-2.5">
                <h2 className="font-display-serif text-2xl font-semibold text-stone-950">
                  VI. Correspondence
                </h2>
              </div>
              <div className="mt-6 rounded-xl border border-stone-200 bg-white p-6">
                <ContactForm
                  recipientEmail={data.email}
                  variant="light-cobalt"
                  onNotify={onNotify}
                />
              </div>
            </section>
          </div>
        </div>
      </main>

      <footer className="border-t border-stone-900/12 bg-white/60 pb-24 pt-9">
        <div className="mx-auto flex max-w-5xl flex-col gap-5 px-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display-serif text-sm text-stone-800">
            {data.name} — {data.department}
          </p>
          <div className="flex flex-wrap items-center gap-4 text-xs text-stone-500">
            {DESIGN_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => onSwitchDesign(opt.id)}
                className={`cursor-pointer hover:text-stone-950 ${
                  opt.id === 'single-pearl' ? 'font-semibold text-blue-900' : ''
                }`}
              >
                {opt.name}
              </button>
            ))}
          </div>
          <p className="text-xs font-medium text-stone-700">
            {ATTRIBUTION_TEXT}
          </p>
        </div>
      </footer>
    </div>
  );
}
