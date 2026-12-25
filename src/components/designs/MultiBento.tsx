import { useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Clock,
  ExternalLink,
  FileText,
  GraduationCap,
  Home,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Pencil,
  Plus,
  Trash2,
  UserCheck,
  X,
} from 'lucide-react';
import {
  ATTRIBUTION_TEXT,
  DESIGN_OPTIONS,
  PORTFOLIO_IMAGES,
  getVisualSrc,
  safeExternalUrl,
} from '../../data/defaultData';
import type { MultiPageKey, PortfolioViewProps } from '../../types/portfolio';
import { ContactForm } from '../shared/ContactForm';
import { ProfilePhotoSlot } from '../shared/ProfilePhotoSlot';
import { TypingText } from '../shared/TypingText';

const NAV_PAGES: { key: MultiPageKey; label: string; icon: typeof Home }[] = [
  { key: 'home', label: 'Overview', icon: Home },
  { key: 'about', label: 'Teaching', icon: BookOpen },
  { key: 'research', label: 'Research', icon: FileText },
  { key: 'credentials', label: 'Credentials', icon: GraduationCap },
  { key: 'contact', label: 'Contact', icon: Mail },
];

export function MultiBento({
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigate = (page: MultiPageKey) => {
    setMobileMenuOpen(false);
    onPageChange(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#EDF1F5] text-slate-900 selection:bg-teal-700/15 selection:text-teal-950">
      {/* Mobile Header */}
      <header className="sticky top-0 z-30 border-b border-slate-900/8 bg-white/85 backdrop-blur-xl lg:hidden">
        <div className="flex items-center justify-between px-5 py-3.5">
          <button
            type="button"
            onClick={() => navigate('home')}
            className="max-w-[200px] truncate text-sm font-bold text-slate-950 cursor-pointer"
          >
            {data.name}
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="rounded-lg border border-slate-300 p-1.5 text-slate-800 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-slate-200 bg-white px-5 py-4">
            <nav className="flex flex-col gap-1">
              {NAV_PAGES.map((item) => {
                const Icon = item.icon;
                const active = activePage === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => navigate(item.key)}
                    className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium ${
                      active
                        ? 'bg-teal-50 text-teal-800'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onEditProfile();
                }}
                className="mt-2 inline-flex w-fit items-center gap-1.5 rounded-lg bg-teal-700 px-3.5 py-2 text-xs font-medium text-white"
              >
                <Pencil className="h-3.5 w-3.5" />
                Edit Profile
              </button>
            </nav>
          </div>
        )}
      </header>

      {/* Desktop Fixed Left Sidebar Portal Layout */}
      <div className="mx-auto flex max-w-[1440px]">
        <aside className="hidden lg:flex lg:w-[272px] lg:shrink-0 lg:flex-col lg:justify-between lg:sticky lg:top-0 lg:h-screen border-r border-slate-900/8 bg-white/75 backdrop-blur-xl px-6 py-8 pb-24">
          <div className="space-y-8">
            <div>
              <p className="text-[11px] font-medium text-teal-800">
                Faculty Portal
              </p>
              <h2 className="mt-1.5 text-lg font-bold tracking-tight text-slate-950">
                {data.name}
              </h2>
              <p className="mt-1 text-xs text-slate-500">{data.designation}</p>
              <p className="mt-0.5 text-xs text-slate-500">{data.department}</p>
            </div>

            <nav className="space-y-1">
              {NAV_PAGES.map((item) => {
                const Icon = item.icon;
                const active = activePage === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => navigate(item.key)}
                    className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-teal-700 text-white'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={onEditProfile}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 hover:border-teal-700 hover:text-teal-800 cursor-pointer"
            >
              <Pencil className="h-3.5 w-3.5" />
              Edit Faculty Profile
            </button>
          </div>

          <div className="space-y-4 border-t border-slate-900/8 pt-5 text-xs text-slate-500">
            <div>
              <p className="font-medium text-slate-800">Office Hours</p>
              <p className="mt-0.5">{data.officeHours}</p>
              <p className="mt-0.5">{data.officeRoom}</p>
            </div>
            <p className="font-medium text-slate-700">{ATTRIBUTION_TEXT}</p>
          </div>
        </aside>

        {/* Main Workspace Canvas */}
        <main className="min-w-0 flex-1 px-6 py-8 pb-28 sm:px-10 sm:py-12">
          <div key={activePage} className="mx-auto max-w-4xl animate-page-enter">
            {/* OVERVIEW */}
            {activePage === 'home' && (
              <div className="space-y-6">
                <div className="grid gap-6 md:grid-cols-12">
                  <div className="glass-light rounded-3xl p-7 md:col-span-8">
                    <p className="text-xs font-medium text-teal-800">
                      {data.institution}
                    </p>
                    <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                      {data.name}
                    </h1>
                    <div className="mt-2.5 text-lg font-medium text-slate-700">
                      <TypingText
                        phrases={data.typingPhrases}
                        cursorClassName="bg-teal-700"
                      />
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-slate-600">
                      {data.about}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => navigate('about')}
                        className="rounded-xl bg-teal-700 px-4 py-2.5 text-xs font-semibold text-white hover:bg-teal-800 cursor-pointer"
                      >
                        Explore Courses
                      </button>
                      <button
                        type="button"
                        onClick={() => navigate('contact')}
                        className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer"
                      >
                        Book Office Hour
                      </button>
                    </div>
                  </div>

                  <div className="glass-light flex flex-col items-center justify-center rounded-3xl p-6 md:col-span-4">
                    <ProfilePhotoSlot
                      name={data.name}
                      photoDataUrl={data.photoDataUrl}
                      onPhotoChange={onPhotoChange}
                      variant="light-teal"
                      size="md"
                    />
                  </div>
                </div>

                {/* Portal summary tiles */}
                <div className="grid gap-5 sm:grid-cols-3">
                  <button
                    type="button"
                    onClick={() => navigate('about')}
                    className="glass-light rounded-2xl p-5 text-left transition-transform hover:-translate-y-0.5 cursor-pointer"
                  >
                    <BookOpen className="h-5 w-5 text-teal-700" />
                    <p className="mt-4 text-2xl font-bold tabular-nums text-slate-950">
                      {data.courses.length}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-600">
                      Courses & Lab Subjects
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('research')}
                    className="glass-light rounded-2xl p-5 text-left transition-transform hover:-translate-y-0.5 cursor-pointer"
                  >
                    <FileText className="h-5 w-5 text-teal-700" />
                    <p className="mt-4 text-2xl font-bold tabular-nums text-slate-950">
                      {data.publications.length}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-600">
                      Research & Consultancy Slots
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('credentials')}
                    className="glass-light rounded-2xl p-5 text-left transition-transform hover:-translate-y-0.5 cursor-pointer"
                  >
                    <UserCheck className="h-5 w-5 text-teal-700" />
                    <p className="mt-4 text-2xl font-bold tabular-nums text-slate-950">
                      {data.qualifications.length}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-600">
                      Academic Qualifications
                    </p>
                  </button>
                </div>

                <div className="glass-light grid overflow-hidden rounded-3xl sm:grid-cols-12">
                  <div className="sm:col-span-5">
                    <img
                      src={PORTFOLIO_IMAGES.lightDesk}
                      alt="Mechanical engineering faculty workspace"
                      referrerPolicy="no-referrer"
                      className="h-48 w-full object-cover sm:h-full"
                    />
                  </div>
                  <div className="flex flex-col justify-between p-6 sm:col-span-7">
                    <div>
                      <p className="text-xs font-medium text-teal-800">
                        Research Domains
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-slate-700">
                        {data.researchInterests}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigate('research')}
                      className="mt-5 inline-flex w-fit items-center gap-1.5 text-sm font-medium text-teal-800 hover:underline cursor-pointer"
                    >
                      Open Research Workspace
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* TEACHING */}
            {activePage === 'about' && (
              <div className="space-y-6">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-teal-800">Teaching</p>
                    <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-950">
                      Courses & Laboratory Instruction
                    </h1>
                  </div>
                  <button
                    type="button"
                    onClick={onAddCourse}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-800 cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Course
                  </button>
                </div>

                <div className="glass-light rounded-2xl p-6">
                  <h2 className="text-sm font-semibold text-slate-950">
                    Teaching Philosophy
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {data.teachingPhilosophy}
                  </p>
                </div>

                {data.courses.length === 0 ? (
                  <div className="glass-light rounded-2xl p-8 text-center text-sm text-slate-600">
                    No courses listed yet. Click Add Course to add your subjects.
                  </div>
                ) : (
                  <div className="grid gap-5 md:grid-cols-2">
                    {data.courses.map((course) => (
                      <article
                        key={course.id}
                        className="glass-light flex flex-col justify-between rounded-2xl p-6"
                      >
                        <div>
                          <p className="text-xs text-teal-800">{course.level}</p>
                          <h3 className="mt-2 text-lg font-semibold text-slate-950">
                            {course.title}
                          </h3>
                          <p className="mt-2 text-sm text-slate-600">
                            {course.summary}
                          </p>
                        </div>
                        <div className="mt-5 flex justify-end gap-2 border-t border-slate-900/8 pt-3">
                          <button
                            type="button"
                            onClick={() => onEditCourse(course)}
                            className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs text-slate-700 cursor-pointer"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteCourse(course.id)}
                            aria-label={`Delete ${course.title}`}
                            className="rounded-lg border border-slate-300 bg-white p-1 text-slate-500 hover:text-rose-700 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* RESEARCH */}
            {activePage === 'research' && (
              <div className="space-y-6">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-teal-800">Research</p>
                    <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-950">
                      Consultancy, Lab Projects & Papers
                    </h1>
                  </div>
                  <button
                    type="button"
                    onClick={onAddPublication}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-800 cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Entry
                  </button>
                </div>

                {data.publications.length === 0 ? (
                  <div className="glass-light rounded-3xl p-10 text-center text-sm text-slate-600">
                    No research entries added yet. Click Add Entry to begin.
                  </div>
                ) : (
                  <div className="space-y-5">
                    {data.publications.map((pub) => {
                      const imgSrc = getVisualSrc(pub.visual);
                      const validLink = safeExternalUrl(pub.link);
                      return (
                        <article
                          key={pub.id}
                          className="glass-light grid overflow-hidden rounded-3xl sm:grid-cols-12"
                        >
                          {imgSrc && (
                            <div className="sm:col-span-4">
                              <img
                                src={imgSrc}
                                alt={pub.title}
                                referrerPolicy="no-referrer"
                                className="h-44 w-full object-cover sm:h-full"
                              />
                            </div>
                          )}
                          <div
                            className={`flex flex-col justify-between p-6 ${
                              imgSrc ? 'sm:col-span-8' : 'sm:col-span-12'
                            }`}
                          >
                            <div>
                              <p className="text-xs text-slate-500">
                                {pub.category} · {pub.venue} · {pub.year}
                                {pub.isPlaceholder ? ' · Editable Template' : ''}
                              </p>
                              <h2 className="mt-1.5 text-xl font-semibold text-slate-950">
                                {pub.title}
                              </h2>
                              <p className="mt-2 text-sm text-slate-600">
                                {pub.summary}
                              </p>
                            </div>
                            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-900/8 pt-3">
                              {validLink ? (
                                <a
                                  href={validLink}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-xs font-medium text-teal-800 hover:underline"
                                >
                                  Open Link
                                  <ExternalLink className="h-3 w-3" />
                                </a>
                              ) : (
                                <span className="text-xs text-slate-400">
                                  Add link via Edit
                                </span>
                              )}
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => onEditPublication(pub)}
                                  className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs text-slate-700 cursor-pointer"
                                >
                                  Edit
                                </button>
                                <button
                                  type="button"
                                  onClick={() => onDeletePublication(pub.id)}
                                  aria-label={`Delete ${pub.title}`}
                                  className="rounded-lg border border-slate-300 bg-white p-1 text-slate-500 hover:text-rose-700 cursor-pointer"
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
              </div>
            )}

            {/* CREDENTIALS */}
            {activePage === 'credentials' && (
              <div className="space-y-8">
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <h1 className="text-2xl font-bold text-slate-950">
                      Degrees & Qualifications
                    </h1>
                    <button
                      type="button"
                      onClick={onAddQualification}
                      className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Add Degree
                    </button>
                  </div>
                  {data.qualifications.length === 0 ? (
                    <div className="glass-light rounded-2xl p-6 text-sm text-slate-600">
                      No degrees added yet. Click Add Degree to record qualifications.
                    </div>
                  ) : (
                    <div className="grid gap-4 sm:grid-cols-2">
                      {data.qualifications.map((qual) => (
                        <div key={qual.id} className="glass-light rounded-2xl p-5">
                          <div className="flex items-center justify-between">
                            <GraduationCap className="h-5 w-5 text-teal-700" />
                            <div className="flex gap-1.5">
                              <button
                                type="button"
                                onClick={() => onEditQualification(qual)}
                                aria-label={`Edit ${qual.degree}`}
                                className="p-1 text-slate-500 hover:text-slate-900 cursor-pointer"
                              >
                                <Pencil className="h-3.5 w-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => onDeleteQualification(qual.id)}
                                aria-label={`Delete ${qual.degree}`}
                                className="p-1 text-slate-500 hover:text-rose-700 cursor-pointer"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                          <h3 className="mt-3 font-semibold text-slate-950">
                            {qual.degree}
                          </h3>
                          <p className="mt-1 text-xs text-slate-600">
                            {qual.institution} · {qual.year}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-slate-950">
                      Certifications & Workshops
                    </h2>
                    <button
                      type="button"
                      onClick={onAddCertificate}
                      className="inline-flex items-center gap-1 rounded-xl bg-teal-700 px-3.5 py-2 text-xs font-semibold text-white cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Add Workshop
                    </button>
                  </div>
                  {data.certifications.length === 0 ? (
                    <div className="glass-light rounded-2xl p-6 text-sm text-slate-600">
                      No certifications or workshops added yet.
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {data.certifications.map((cert) => (
                        <article key={cert.id} className="glass-light rounded-2xl p-5">
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <Award className="mb-2 h-4 w-4 text-teal-700" />
                              <h3 className="font-semibold text-slate-950">
                                {cert.title}
                              </h3>
                              <p className="mt-0.5 text-xs text-slate-600">
                                {cert.issuer} · {cert.date}
                                {cert.isPlaceholder ? ' · Editable Template' : ''}
                              </p>
                              {cert.notes && (
                                <p className="mt-2 text-xs text-slate-500">
                                  {cert.notes}
                                </p>
                              )}
                              {safeExternalUrl(cert.credentialUrl) && (
                                <a
                                  href={safeExternalUrl(cert.credentialUrl)!}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-teal-800 hover:underline"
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
                                className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs text-slate-700 cursor-pointer"
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                onClick={() => onDeleteCertificate(cert.id)}
                                aria-label={`Delete ${cert.title}`}
                                className="rounded-lg border border-slate-300 bg-white p-1 text-slate-500 hover:text-rose-700 cursor-pointer"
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
            )}

            {/* CONTACT */}
            {activePage === 'contact' && (
              <div className="space-y-6">
                <div>
                  <p className="text-xs font-medium text-teal-800">Contact</p>
                  <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-950">
                    Connect with {data.name}
                  </h1>
                </div>
                <div className="grid gap-6 md:grid-cols-3">
                  <a
                    href={`mailto:${data.email}`}
                    className="glass-light flex items-center gap-3 rounded-2xl p-4 text-xs text-slate-800 hover:bg-white"
                  >
                    <Mail className="h-4 w-4 text-teal-700 shrink-0" />
                    <span className="truncate">{data.email}</span>
                  </a>
                  <div className="glass-light flex items-center gap-3 rounded-2xl p-4 text-xs text-slate-700">
                    <Clock className="h-4 w-4 text-teal-700 shrink-0" />
                    <span className="truncate">{data.officeRoom}</span>
                  </div>
                  <div className="glass-light flex items-center gap-3 rounded-2xl p-4 text-xs text-slate-700">
                    <MapPin className="h-4 w-4 text-teal-700 shrink-0" />
                    <span className="truncate">{data.location}</span>
                  </div>
                </div>

                <div className="glass-light rounded-3xl p-7">
                  <ContactForm
                    recipientEmail={data.email}
                    variant="light-teal"
                    onNotify={onNotify}
                  />
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
                  {safeExternalUrl(data.scholarUrl) && (
                    <a
                      href={safeExternalUrl(data.scholarUrl)!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-teal-800"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      Google Scholar
                    </a>
                  )}
                  {safeExternalUrl(data.linkedin) && (
                    <a
                      href={safeExternalUrl(data.linkedin)!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-teal-800"
                    >
                      <Linkedin className="h-3.5 w-3.5" />
                      LinkedIn
                    </a>
                  )}
                </div>
              </div>
            )}

            {/* Mobile attribution & quick switcher */}
            <div className="mt-12 flex flex-col gap-4 border-t border-slate-900/10 pt-6 lg:hidden">
              <div className="flex flex-wrap gap-3 text-xs text-slate-500">
                {DESIGN_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onSwitchDesign(opt.id)}
                    className={
                      opt.id === 'multi-bento'
                        ? 'font-semibold text-teal-800'
                        : ''
                    }
                  >
                    {opt.name}
                  </button>
                ))}
              </div>
              <p className="text-xs font-medium text-slate-700">
                {ATTRIBUTION_TEXT}
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
