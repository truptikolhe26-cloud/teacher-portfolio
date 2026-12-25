import { useEffect, useState } from 'react';
import { RotateCcw, X } from 'lucide-react';
import type {
  CertificateItem,
  CourseItem,
  FacultyData,
  PublicationItem,
  QualificationItem,
  VisualKey,
} from '../../types/portfolio';

function useEscapeClose(isOpen: boolean, onClose: () => void) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);
}

interface CourseModalProps {
  course: CourseItem | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (course: CourseItem) => void;
}

export function CourseModal({
  course,
  isOpen,
  onClose,
  onSave,
}: CourseModalProps) {
  const [title, setTitle] = useState('');
  const [level, setLevel] = useState('');
  const [summary, setSummary] = useState('');

  useEffect(() => {
    if (isOpen) {
      setTitle(course?.title ?? '');
      setLevel(course?.level ?? '');
      setSummary(course?.summary ?? '');
    }
  }, [isOpen, course]);

  useEscapeClose(isOpen, onClose);
  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSave({
      id: course?.id ?? `course-${Date.now()}`,
      title: title.trim(),
      level: level.trim() || 'Undergraduate',
      summary: summary.trim(),
      isPlaceholder: false,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="course-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <h2 id="course-modal-title" className="text-lg font-semibold">
            {course ? 'Edit Course' : 'Add Course Taught'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">
              Subject / Course Name
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Data Structures & Algorithms"
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">
              Level / Semester
            </label>
            <input
              type="text"
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              placeholder="e.g., Second Year · Semester III"
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">
              Course Summary
            </label>
            <textarea
              rows={3}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Key syllabus topics and lab work"
              className="w-full resize-none rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-3 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 cursor-pointer"
            >
              Save Course
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface PublicationModalProps {
  publication: PublicationItem | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (pub: PublicationItem) => void;
}

export function PublicationModal({
  publication,
  isOpen,
  onClose,
  onSave,
}: PublicationModalProps) {
  const [title, setTitle] = useState('');
  const [venue, setVenue] = useState('');
  const [year, setYear] = useState('');
  const [category, setCategory] = useState('Journal / Conference');
  const [summary, setSummary] = useState('');
  const [link, setLink] = useState('');
  const [visual, setVisual] = useState<VisualKey>('python');

  useEffect(() => {
    if (isOpen) {
      setTitle(publication?.title ?? '');
      setVenue(publication?.venue ?? '');
      setYear(publication?.year ?? '');
      setCategory(publication?.category ?? 'Journal / Conference');
      setSummary(publication?.summary ?? '');
      setLink(publication?.link ?? '');
      setVisual(publication?.visual ?? 'python');
    }
  }, [isOpen, publication]);

  useEscapeClose(isOpen, onClose);
  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSave({
      id: publication?.id ?? `pub-${Date.now()}`,
      title: title.trim(),
      venue: venue.trim() || '[Journal / Conference]',
      year: year.trim() || '[Year]',
      category: category.trim() || 'Publication',
      summary: summary.trim(),
      link: link.trim(),
      visual,
      isPlaceholder: false,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pub-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <h2 id="pub-modal-title" className="text-lg font-semibold">
            {publication ? 'Edit Publication / Project' : 'Add Publication / Project'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">
              Title
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Paper, patent, or research project title"
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">
                Journal / Conference / Agency
              </label>
              <input
                type="text"
                value={venue}
                onChange={(e) => setVenue(e.target.value)}
                placeholder="Venue name"
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">
                Year
              </label>
              <input
                type="text"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                placeholder="e.g., 2025"
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
            >
              <option value="Journal / Conference">Journal / Conference Paper</option>
              <option value="Research Project">Research Project / Grant</option>
              <option value="Book Chapter">Book / Book Chapter</option>
              <option value="Patent">Patent</option>
              <option value="Student Guidance">Guided Capstone Project</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">
              Abstract / Summary
            </label>
            <textarea
              rows={3}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Brief overview, co-authors, or outcome"
              className="w-full resize-none rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">
              DOI / Publication Link (optional)
            </label>
            <input
              type="url"
              value={link}
              onChange={(e) => setLink(e.target.value)}
              placeholder="https://doi.org/..."
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">
              Card Cover Style
            </label>
            <select
              value={visual}
              onChange={(e) => setVisual(e.target.value as VisualKey)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
            >
              <option value="python">Algorithmic Glass Grid</option>
              <option value="web">Frosted Architectural Panes</option>
              <option value="dark-desk">Evening Study Desk</option>
              <option value="light-desk">Daylight Academic Desk</option>
              <option value="none">Clean Typographic Card (No Image)</option>
            </select>
          </div>

          <div className="flex items-center justify-end gap-3 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 cursor-pointer"
            >
              Save Entry
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface QualificationModalProps {
  qualification: QualificationItem | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (qual: QualificationItem) => void;
}

export function QualificationModal({
  qualification,
  isOpen,
  onClose,
  onSave,
}: QualificationModalProps) {
  const [degree, setDegree] = useState('');
  const [institution, setInstitution] = useState('');
  const [year, setYear] = useState('');

  useEffect(() => {
    if (isOpen) {
      setDegree(qualification?.degree ?? '');
      setInstitution(qualification?.institution ?? '');
      setYear(qualification?.year ?? '');
    }
  }, [isOpen, qualification]);

  useEscapeClose(isOpen, onClose);
  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!degree.trim()) return;
    onSave({
      id: qualification?.id ?? `qual-${Date.now()}`,
      degree: degree.trim(),
      institution: institution.trim() || '[University / Institute]',
      year: year.trim() || '[Year]',
      isPlaceholder: false,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="qual-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <h2 id="qual-modal-title" className="text-lg font-semibold">
            {qualification ? 'Edit Qualification' : 'Add Qualification'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">
              Degree & Specialization
            </label>
            <input
              type="text"
              required
              value={degree}
              onChange={(e) => setDegree(e.target.value)}
              placeholder="e.g., M.Tech. in Computer Engineering"
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-medium text-slate-700">
                University / Institute
              </label>
              <input
                type="text"
                value={institution}
                onChange={(e) => setInstitution(e.target.value)}
                placeholder="Institution name"
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">
                Year
              </label>
              <input
                type="text"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                placeholder="Year"
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 cursor-pointer"
            >
              Save Qualification
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface CertificateModalProps {
  certificate: CertificateItem | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (cert: CertificateItem) => void;
}

export function CertificateModal({
  certificate,
  isOpen,
  onClose,
  onSave,
}: CertificateModalProps) {
  const [title, setTitle] = useState('');
  const [issuer, setIssuer] = useState('');
  const [date, setDate] = useState('');
  const [credentialUrl, setCredentialUrl] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (isOpen) {
      setTitle(certificate?.title ?? '');
      setIssuer(certificate?.issuer ?? '');
      setDate(certificate?.date ?? '');
      setCredentialUrl(certificate?.credentialUrl ?? '');
      setNotes(certificate?.notes ?? '');
    }
  }, [isOpen, certificate]);

  useEscapeClose(isOpen, onClose);
  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSave({
      id: certificate?.id ?? `fdp-${Date.now()}`,
      title: title.trim(),
      issuer: issuer.trim() || '[Organizing Body]',
      date: date.trim() || '[Month Year]',
      credentialUrl: credentialUrl.trim(),
      notes: notes.trim(),
      isPlaceholder: false,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <h2 id="cert-modal-title" className="text-lg font-semibold">
            {certificate ? 'Edit FDP / Certificate' : 'Add FDP / Certificate'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">
              FDP / Workshop / Certificate Title
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., AICTE ATAL FDP on..."
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">
                Organizing Body / Institute
              </label>
              <input
                type="text"
                value={issuer}
                onChange={(e) => setIssuer(e.target.value)}
                placeholder="AICTE, NPTEL, University..."
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">
                Date / Duration
              </label>
              <input
                type="text"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                placeholder="e.g., Jan 2026"
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">
              Verification Link (optional)
            </label>
            <input
              type="url"
              value={credentialUrl}
              onChange={(e) => setCredentialUrl(e.target.value)}
              placeholder="https://..."
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">
              Notes (optional)
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Summary or key focus"
              className="w-full resize-none rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-3 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 cursor-pointer"
            >
              Save Record
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface ProfileModalProps {
  data: FacultyData;
  isOpen: boolean;
  onClose: () => void;
  onSave: (patch: Partial<FacultyData>) => void;
  onReset: () => void;
}

export function ProfileModal({
  data,
  isOpen,
  onClose,
  onSave,
  onReset,
}: ProfileModalProps) {
  const [name, setName] = useState(data.name);
  const [designation, setDesignation] = useState(data.designation);
  const [department, setDepartment] = useState(data.department);
  const [institution, setInstitution] = useState(data.institution);
  const [location, setLocation] = useState(data.location);
  const [officeRoom, setOfficeRoom] = useState(data.officeRoom);
  const [officeHours, setOfficeHours] = useState(data.officeHours);
  const [experienceYears, setExperienceYears] = useState(data.experienceYears);
  const [about, setAbout] = useState(data.about);
  const [researchInterests, setResearchInterests] = useState(
    data.researchInterests,
  );
  const [teachingPhilosophy, setTeachingPhilosophy] = useState(
    data.teachingPhilosophy,
  );
  const [email, setEmail] = useState(data.email);
  const [scholarUrl, setScholarUrl] = useState(data.scholarUrl);
  const [linkedin, setLinkedin] = useState(data.linkedin);

  useEffect(() => {
    if (isOpen) {
      setName(data.name);
      setDesignation(data.designation);
      setDepartment(data.department);
      setInstitution(data.institution);
      setLocation(data.location);
      setOfficeRoom(data.officeRoom);
      setOfficeHours(data.officeHours);
      setExperienceYears(data.experienceYears);
      setAbout(data.about);
      setResearchInterests(data.researchInterests);
      setTeachingPhilosophy(data.teachingPhilosophy);
      setEmail(data.email);
      setScholarUrl(data.scholarUrl);
      setLinkedin(data.linkedin);
    }
  }, [isOpen, data]);

  useEscapeClose(isOpen, onClose);
  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      name: name.trim() || 'Prof. [Faculty Name]',
      designation: designation.trim() || 'Assistant Professor',
      department: department.trim() || 'Department of Computer Engineering',
      institution: institution.trim() || '[Enter College / Institute Name]',
      location: location.trim() || 'Pune, Maharashtra, India',
      officeRoom: officeRoom.trim() || '[Cabin / Room Number]',
      officeHours: officeHours.trim(),
      experienceYears: experienceYears.trim() || '[Years of Experience]',
      about: about.trim(),
      researchInterests: researchInterests.trim(),
      teachingPhilosophy: teachingPhilosophy.trim(),
      email: email.trim() || 'faculty.name@college.edu',
      scholarUrl: scholarUrl.trim() || 'https://scholar.google.com/',
      linkedin: linkedin.trim() || 'https://linkedin.com/in/your-username',
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h2 id="profile-modal-title" className="text-lg font-semibold">
              Edit Faculty Profile
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Changes save independently for this design in your browser.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">
                Faculty Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">
                Designation
              </label>
              <input
                type="text"
                value={designation}
                onChange={(e) => setDesignation(e.target.value)}
                placeholder="Assistant Professor / Associate Professor / HOD"
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">
                Department
              </label>
              <input
                type="text"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">
                College / Institute Name
              </label>
              <input
                type="text"
                value={institution}
                onChange={(e) => setInstitution(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">
                Experience
              </label>
              <input
                type="text"
                value={experienceYears}
                onChange={(e) => setExperienceYears(e.target.value)}
                placeholder="e.g., 8 Years"
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">
                Cabin / Room
              </label>
              <input
                type="text"
                value={officeRoom}
                onChange={(e) => setOfficeRoom(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">
                Location
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">
              Office Hours
            </label>
            <input
              type="text"
              value={officeHours}
              onChange={(e) => setOfficeHours(e.target.value)}
              placeholder="e.g., Mon – Fri · 2:00 PM – 4:00 PM"
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">
              Academic Overview
            </label>
            <textarea
              rows={3}
              value={about}
              onChange={(e) => setAbout(e.target.value)}
              className="w-full resize-none rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">
                Research Interests
              </label>
              <textarea
                rows={2}
                value={researchInterests}
                onChange={(e) => setResearchInterests(e.target.value)}
                className="w-full resize-none rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">
                Teaching Philosophy
              </label>
              <textarea
                rows={2}
                value={teachingPhilosophy}
                onChange={(e) => setTeachingPhilosophy(e.target.value)}
                className="w-full resize-none rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">
                Institutional Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">
                Google Scholar / ORCID URL
              </label>
              <input
                type="url"
                value={scholarUrl}
                onChange={(e) => setScholarUrl(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">
                LinkedIn URL
              </label>
              <input
                type="url"
                value={linkedin}
                onChange={(e) => setLinkedin(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={() => {
                onReset();
                onClose();
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Defaults
            </button>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 cursor-pointer"
              >
                Save Changes
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
