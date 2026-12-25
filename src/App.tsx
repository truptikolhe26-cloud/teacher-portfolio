import { Component, Suspense, lazy, useEffect, useState } from 'react';
import type { ErrorInfo, ReactNode } from 'react';
import { DesignSwitcher } from './components/shared/DesignSwitcher';
import {
  CertificateModal,
  CourseModal,
  ProfileModal,
  PublicationModal,
  QualificationModal,
} from './components/shared/EditorModals';
import { DEFAULT_BY_DESIGN } from './data/defaultData';
import type {
  CertificateItem,
  CourseItem,
  DesignId,
  FacultyData,
  MultiPageKey,
  PublicationItem,
  QualificationItem,
} from './types/portfolio';

const SingleObsidian = lazy(() =>
  import('./components/designs/SingleObsidian').then((m) => ({
    default: m.SingleObsidian,
  })),
);
const SinglePearl = lazy(() =>
  import('./components/designs/SinglePearl').then((m) => ({
    default: m.SinglePearl,
  })),
);
const MultiBento = lazy(() =>
  import('./components/designs/MultiBento').then((m) => ({
    default: m.MultiBento,
  })),
);
const MultiNoir = lazy(() =>
  import('./components/designs/MultiNoir').then((m) => ({
    default: m.MultiNoir,
  })),
);

const STORAGE_KEY_MAP = 'faculty-portfolio-v2-by-design';
const DESIGN_STORAGE_KEY = 'faculty-portfolio-v2-active-design';

function cloneFacultyData(data: FacultyData): FacultyData {
  return JSON.parse(JSON.stringify(data)) as FacultyData;
}

function cloneDefaults(): Record<DesignId, FacultyData> {
  return {
    'single-obsidian': cloneFacultyData(DEFAULT_BY_DESIGN['single-obsidian']),
    'single-pearl': cloneFacultyData(DEFAULT_BY_DESIGN['single-pearl']),
    'multi-bento': cloneFacultyData(DEFAULT_BY_DESIGN['multi-bento']),
    'multi-noir': cloneFacultyData(DEFAULT_BY_DESIGN['multi-noir']),
  };
}

function loadAllData(): Record<DesignId, FacultyData> {
  const defaults = cloneDefaults();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_MAP);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<
      Record<DesignId, Partial<FacultyData>>
    >;
    const ids: DesignId[] = [
      'single-obsidian',
      'single-pearl',
      'multi-bento',
      'multi-noir',
    ];
    for (const id of ids) {
      const saved = parsed?.[id];
      if (!saved || typeof saved !== 'object') continue;
      defaults[id] = {
        ...defaults[id],
        ...saved,
        typingPhrases:
          Array.isArray(saved.typingPhrases) && saved.typingPhrases.length > 0
            ? saved.typingPhrases
            : defaults[id].typingPhrases,
        courses: Array.isArray(saved.courses)
          ? saved.courses
          : defaults[id].courses,
        publications: Array.isArray(saved.publications)
          ? saved.publications
          : defaults[id].publications,
        qualifications: Array.isArray(saved.qualifications)
          ? saved.qualifications
          : defaults[id].qualifications,
        certifications: Array.isArray(saved.certifications)
          ? saved.certifications
          : defaults[id].certifications,
      };
    }
    return defaults;
  } catch {
    return defaults;
  }
}

function loadActiveDesign(): DesignId {
  try {
    const raw = window.localStorage.getItem(DESIGN_STORAGE_KEY);
    if (
      raw === 'single-obsidian' ||
      raw === 'single-pearl' ||
      raw === 'multi-bento' ||
      raw === 'multi-noir'
    ) {
      return raw;
    }
    return 'single-obsidian';
  } catch {
    return 'single-obsidian';
  }
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class PortfolioErrorBoundary extends Component<
  { children: ReactNode; onReset: () => void },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Handled gracefully by fallback UI
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-6 text-center text-slate-100">
          <h1 className="text-2xl font-semibold">Unable to display portfolio</h1>
          <p className="mt-2 max-w-md text-sm text-slate-400">
            Saved browser data may be corrupted or an asset failed to load.
            Resetting restores the default faculty portfolios.
          </p>
          <button
            type="button"
            onClick={() => {
              this.props.onReset();
              this.setState({ hasError: false });
            }}
            className="mt-6 rounded-lg bg-blue-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-400 cursor-pointer"
          >
            Reset Portfolio Data
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  const [dataByDesign, setDataByDesign] = useState<
    Record<DesignId, FacultyData>
  >(() => loadAllData());
  const [activeDesign, setActiveDesign] = useState<DesignId>(() =>
    loadActiveDesign(),
  );
  const [activePage, setActivePage] = useState<MultiPageKey>('home');

  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [courseModalOpen, setCourseModalOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState<CourseItem | null>(null);
  const [pubModalOpen, setPubModalOpen] = useState(false);
  const [editingPub, setEditingPub] = useState<PublicationItem | null>(null);
  const [qualModalOpen, setQualModalOpen] = useState(false);
  const [editingQual, setEditingQual] = useState<QualificationItem | null>(
    null,
  );
  const [certModalOpen, setCertModalOpen] = useState(false);
  const [editingCert, setEditingCert] = useState<CertificateItem | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const currentData = dataByDesign[activeDesign];

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY_MAP,
        JSON.stringify(dataByDesign),
      );
    } catch {
      setToast('Storage is full. Try removing or using a smaller photo.');
    }
  }, [dataByDesign]);

  useEffect(() => {
    try {
      window.localStorage.setItem(DESIGN_STORAGE_KEY, activeDesign);
    } catch {
      // Ignore storage errors
    }
  }, [activeDesign]);

  const notify = (message: string) => setToast(message);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const updateCurrent = (updater: (prev: FacultyData) => FacultyData) => {
    setDataByDesign((all) => ({
      ...all,
      [activeDesign]: updater(all[activeDesign]),
    }));
  };

  const handleResetAll = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY_MAP);
    } catch {
      // Ignore
    }
    setDataByDesign(cloneDefaults());
    notify('All faculty portfolios reset to defaults.');
  };

  const handleSwitchDesign = (id: DesignId) => {
    setActiveDesign(id);
    setActivePage('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveProfile = (patch: Partial<FacultyData>) => {
    updateCurrent((prev) => ({ ...prev, ...patch }));
    notify('Saved for this faculty portfolio.');
  };

  const handleReset = () => {
    updateCurrent(() => cloneFacultyData(DEFAULT_BY_DESIGN[activeDesign]));
    notify('Current design reset to its default template.');
  };

  const handlePhotoChange = (photoDataUrl: string | null) => {
    updateCurrent((prev) => ({ ...prev, photoDataUrl }));
    notify(photoDataUrl ? 'Faculty photo updated.' : 'Faculty photo removed.');
  };

  const handleSaveCourse = (course: CourseItem) => {
    updateCurrent((prev) => {
      const exists = prev.courses.some((c) => c.id === course.id);
      return {
        ...prev,
        courses: exists
          ? prev.courses.map((c) => (c.id === course.id ? course : c))
          : [...prev.courses, course],
      };
    });
    notify('Course saved.');
  };

  const handleDeleteCourse = (id: string) => {
    updateCurrent((prev) => ({
      ...prev,
      courses: prev.courses.filter((c) => c.id !== id),
    }));
    notify('Course removed.');
  };

  const handleSavePublication = (pub: PublicationItem) => {
    updateCurrent((prev) => {
      const exists = prev.publications.some((p) => p.id === pub.id);
      return {
        ...prev,
        publications: exists
          ? prev.publications.map((p) => (p.id === pub.id ? pub : p))
          : [pub, ...prev.publications],
      };
    });
    notify('Publication saved.');
  };

  const handleDeletePublication = (id: string) => {
    updateCurrent((prev) => ({
      ...prev,
      publications: prev.publications.filter((p) => p.id !== id),
    }));
    notify('Publication removed.');
  };

  const handleSaveQualification = (qual: QualificationItem) => {
    updateCurrent((prev) => {
      const exists = prev.qualifications.some((q) => q.id === qual.id);
      return {
        ...prev,
        qualifications: exists
          ? prev.qualifications.map((q) => (q.id === qual.id ? qual : q))
          : [qual, ...prev.qualifications],
      };
    });
    notify('Qualification saved.');
  };

  const handleDeleteQualification = (id: string) => {
    updateCurrent((prev) => ({
      ...prev,
      qualifications: prev.qualifications.filter((q) => q.id !== id),
    }));
    notify('Qualification removed.');
  };

  const handleSaveCertificate = (cert: CertificateItem) => {
    updateCurrent((prev) => {
      const exists = prev.certifications.some((c) => c.id === cert.id);
      return {
        ...prev,
        certifications: exists
          ? prev.certifications.map((c) => (c.id === cert.id ? cert : c))
          : [cert, ...prev.certifications],
      };
    });
    notify('Record saved.');
  };

  const handleDeleteCertificate = (id: string) => {
    updateCurrent((prev) => ({
      ...prev,
      certifications: prev.certifications.filter((c) => c.id !== id),
    }));
    notify('Record removed.');
  };

  const sharedProps = {
    data: currentData,
    activePage,
    onPageChange: setActivePage,
    onEditProfile: () => setProfileModalOpen(true),
    onAddCourse: () => {
      setEditingCourse(null);
      setCourseModalOpen(true);
    },
    onEditCourse: (course: CourseItem) => {
      setEditingCourse(course);
      setCourseModalOpen(true);
    },
    onDeleteCourse: handleDeleteCourse,
    onAddPublication: () => {
      setEditingPub(null);
      setPubModalOpen(true);
    },
    onEditPublication: (pub: PublicationItem) => {
      setEditingPub(pub);
      setPubModalOpen(true);
    },
    onDeletePublication: handleDeletePublication,
    onAddQualification: () => {
      setEditingQual(null);
      setQualModalOpen(true);
    },
    onEditQualification: (qual: QualificationItem) => {
      setEditingQual(qual);
      setQualModalOpen(true);
    },
    onDeleteQualification: handleDeleteQualification,
    onAddCertificate: () => {
      setEditingCert(null);
      setCertModalOpen(true);
    },
    onEditCertificate: (cert: CertificateItem) => {
      setEditingCert(cert);
      setCertModalOpen(true);
    },
    onDeleteCertificate: handleDeleteCertificate,
    onPhotoChange: handlePhotoChange,
    onSwitchDesign: handleSwitchDesign,
    onNotify: notify,
  };

  const isDark =
    activeDesign === 'single-obsidian' || activeDesign === 'multi-noir';

  return (
    <PortfolioErrorBoundary onReset={handleResetAll}>
      <Suspense
        fallback={
          <div
            className={`flex min-h-screen items-center justify-center text-sm ${
              isDark
                ? 'bg-[#070B14] text-slate-400'
                : 'bg-[#FAF9F6] text-slate-500'
            }`}
          >
            Loading portfolio...
          </div>
        }
      >
        {activeDesign === 'single-obsidian' && (
          <SingleObsidian {...sharedProps} />
        )}
        {activeDesign === 'single-pearl' && <SinglePearl {...sharedProps} />}
        {activeDesign === 'multi-bento' && <MultiBento {...sharedProps} />}
        {activeDesign === 'multi-noir' && <MultiNoir {...sharedProps} />}
      </Suspense>

      <DesignSwitcher
        activeDesign={activeDesign}
        onSelect={handleSwitchDesign}
      />

      <ProfileModal
        data={currentData}
        isOpen={profileModalOpen}
        onClose={() => setProfileModalOpen(false)}
        onSave={handleSaveProfile}
        onReset={handleReset}
      />

      <CourseModal
        course={editingCourse}
        isOpen={courseModalOpen}
        onClose={() => setCourseModalOpen(false)}
        onSave={handleSaveCourse}
      />

      <PublicationModal
        publication={editingPub}
        isOpen={pubModalOpen}
        onClose={() => setPubModalOpen(false)}
        onSave={handleSavePublication}
      />

      <QualificationModal
        qualification={editingQual}
        isOpen={qualModalOpen}
        onClose={() => setQualModalOpen(false)}
        onSave={handleSaveQualification}
      />

      <CertificateModal
        certificate={editingCert}
        isOpen={certModalOpen}
        onClose={() => setCertModalOpen(false)}
        onSave={handleSaveCertificate}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-4 top-20 z-50 rounded-xl border border-slate-700/80 bg-slate-900/95 px-4 py-2.5 text-xs font-medium text-white shadow-xl backdrop-blur-md"
        >
          {toast}
        </div>
      )}
    </PortfolioErrorBoundary>
  );
}
