import { useEffect, useState } from 'react';
import { LogOut, Settings } from 'lucide-react';
import {
  CATEGORY_LABELS,
  DEFAULT_CREATOR_CREDENTIALS,
  DEFAULT_PORTFOLIO_DATA,
  STORAGE_KEYS,
} from './data/defaultData';
import type {
  AchievementItem,
  ContactSubmission,
  CreatorCredentials,
  LanguageMode,
  PortfolioItem,
  PortfolioStoreData,
  ThemeMode,
} from './types/portfolio';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { AchievementsSection } from './components/AchievementsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import {
  LightboxModal,
  type LightboxPayload,
} from './components/LightboxModal';
import { CreatorLoginModal } from './components/CreatorLoginModal';
import {
  CreatorDashboard,
  type DashboardTab,
} from './components/CreatorDashboard';

function sanitizeLegacyEducation(
  profile: PortfolioStoreData['profile'],
): PortfolioStoreData['profile'] {
  return {
    ...profile,
    aboutSummaryId: profile.aboutSummaryId.replace(
      /\s*\(Semester\s*\d+,\s*NIM\s*\d+\)/gi,
      '',
    ),
    aboutSummaryEn: profile.aboutSummaryEn.replace(
      /\s*\(Semester\s*\d+,\s*Student ID\s*\d+\)/gi,
      '',
    ),
    education: profile.education.map((edu) => ({
      ...edu,
      programId: edu.programId.replace(/\s*\(Semester\s*\d+\)/gi, ''),
      programEn: edu.programEn.replace(/\s*\(Semester\s*\d+\)/gi, ''),
      noteId: edu.noteId.replace(/NIM:\s*\d+\s*·?\s*/gi, ''),
      noteEn: edu.noteEn.replace(/Student ID:\s*\d+\s*·?\s*/gi, ''),
    })),
  };
}

function loadInitialData(): PortfolioStoreData {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.DATA);
    if (!raw) return DEFAULT_PORTFOLIO_DATA;
    const parsed = JSON.parse(raw) as Partial<PortfolioStoreData>;
    return {
      profile: sanitizeLegacyEducation(
        parsed.profile || DEFAULT_PORTFOLIO_DATA.profile,
      ),
      services: parsed.services || DEFAULT_PORTFOLIO_DATA.services,
      portfolio: parsed.portfolio || DEFAULT_PORTFOLIO_DATA.portfolio,
      achievements: parsed.achievements || DEFAULT_PORTFOLIO_DATA.achievements,
      contact: parsed.contact || DEFAULT_PORTFOLIO_DATA.contact,
      submissions: parsed.submissions || [],
    };
  } catch {
    return DEFAULT_PORTFOLIO_DATA;
  }
}

function loadInitialCredentials(): CreatorCredentials {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CREDENTIALS);
    if (!raw) return DEFAULT_CREATOR_CREDENTIALS;
    const parsed = JSON.parse(raw) as Partial<CreatorCredentials>;
    if (parsed.email && parsed.password) {
      return { email: parsed.email, password: parsed.password };
    }
    return DEFAULT_CREATOR_CREDENTIALS;
  } catch {
    return DEFAULT_CREATOR_CREDENTIALS;
  }
}

export default function App() {
  const [data, setData] = useState<PortfolioStoreData>(loadInitialData);
  const [credentials, setCredentials] = useState<CreatorCredentials>(
    loadInitialCredentials,
  );
  const [lang, setLang] = useState<LanguageMode>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.LANG);
      if (saved === 'id' || saved === 'en' || saved === 'bilingual') {
        return saved;
      }
    } catch {}
    return 'bilingual';
  });
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.THEME);
      if (saved === 'dark' || saved === 'light') return saved;
      if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
      }
    } catch {}
    return 'light';
  });
  const [isCreator, setIsCreator] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.AUTH) === 'true';
    } catch {
      return false;
    }
  });

  const [lightbox, setLightbox] = useState<LightboxPayload | null>(null);
  const [loginOpen, setLoginOpen] = useState(false);
  const [dashboardOpen, setDashboardOpen] = useState(false);
  const [dashboardTab, setDashboardTab] = useState<DashboardTab>('portfolio');
  const [pendingPfEdit, setPendingPfEdit] = useState<
    PortfolioItem | 'new' | null
  >(null);
  const [pendingAchEdit, setPendingAchEdit] = useState<
    AchievementItem | 'new' | null
  >(null);

  // Sync theme to <html class="dark"> & localStorage
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, theme);
    } catch {}
  }, [theme]);

  // Persist language
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.LANG, lang);
    } catch {}
  }, [lang]);

  // Auto-save store data
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.DATA, JSON.stringify(data));
    } catch {}
  }, [data]);

  const handleUpdateCredentials = (next: CreatorCredentials) => {
    setCredentials(next);
    try {
      localStorage.setItem(STORAGE_KEYS.CREDENTIALS, JSON.stringify(next));
    } catch {}
  };

  const handleLoginSuccess = () => {
    setIsCreator(true);
    try {
      localStorage.setItem(STORAGE_KEYS.AUTH, 'true');
    } catch {}
    setLoginOpen(false);
    setDashboardTab('portfolio');
    setPendingPfEdit(null);
    setPendingAchEdit(null);
    setDashboardOpen(true);
  };

  const handleLogout = () => {
    setIsCreator(false);
    try {
      localStorage.removeItem(STORAGE_KEYS.AUTH);
    } catch {}
    setDashboardOpen(false);
  };

  const handleResetDefault = () => {
    setData(DEFAULT_PORTFOLIO_DATA);
    try {
      localStorage.removeItem(STORAGE_KEYS.DATA);
    } catch {}
  };

  const openDashboardFor = (
    tab: DashboardTab,
    pfEdit: PortfolioItem | 'new' | null = null,
    achEdit: AchievementItem | 'new' | null = null,
  ) => {
    setDashboardTab(tab);
    setPendingPfEdit(pfEdit);
    setPendingAchEdit(achEdit);
    setDashboardOpen(true);
  };

  const handleOpenCv = () => {
    setLightbox({
      title: `Curriculum Vitae — ${data.profile.fullName}`,
      subtitle: 'Dokumen Resmi 1 Halaman / Official 1-Page PDF',
      imageUrl: data.profile.cvImageUrl,
      pdfUrl: data.profile.cvPdfUrl,
      meta: [
        'S1 Teknik Industri (UNPAM)',
        'TOEFL 493',
        'MS Office Intermediate',
      ],
    });
  };

  const handleOpenQr = () => {
    setLightbox({
      title: `QR Code — ${data.profile.fullName}`,
      subtitle:
        lang === 'en' ? data.contact.qrCaptionEn : data.contact.qrCaptionId,
      imageUrl: data.contact.qrImageUrl,
      isQr: true,
      meta: [data.contact.phone, data.contact.email],
    });
  };

  const handleSelectPortfolio = (item: PortfolioItem) => {
    const cat = CATEGORY_LABELS[item.category];
    setLightbox({
      title: lang === 'en' ? item.titleEn : item.titleId,
      subtitle:
        lang === 'bilingual' && item.titleId !== item.titleEn
          ? item.titleEn
          : item.clientOrContext,
      description:
        lang === 'en' ? item.descriptionEn : item.descriptionId,
      imageUrl: item.imageUrl,
      externalUrl: item.linkUrl,
      meta: [
        lang === 'en' ? cat.en : cat.id,
        item.year,
        item.clientOrContext,
        item.tools,
      ],
    });
  };

  const handleSelectAchievement = (ach: AchievementItem) => {
    setLightbox({
      title: lang === 'en' ? ach.titleEn : ach.titleId,
      subtitle: ach.issuer,
      description: lang === 'en' ? ach.descriptionEn : ach.descriptionId,
      imageUrl: ach.imageUrl,
      secondaryImageUrl: ach.secondaryImageUrl,
      secondaryImageLabel: ach.secondaryImageLabel,
      pdfUrl: ach.pdfUrl,
      breakdown: ach.breakdown,
      meta: [
        ach.dateLabel,
        ach.scoreOrLevel || '',
        ach.certificateNo ? `No: ${ach.certificateNo}` : '',
        ach.validUntil ? `Berlaku s.d. ${ach.validUntil}` : '',
      ],
    });
  };

  const handleAddSubmission = (entry: ContactSubmission) => {
    setData((prev) => ({
      ...prev,
      submissions: [entry, ...prev.submissions],
    }));
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#090D16] dark:text-slate-100 transition-colors">
      <Header brandName={data.profile.fullName} lang={lang} />

      <main>
        <HeroSection
          profile={data.profile}
          lang={lang}
          onLangChange={setLang}
          theme={theme}
          onThemeToggle={() =>
            setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
          }
          onOpenCv={handleOpenCv}
        />

        <AboutSection
          profile={data.profile}
          lang={lang}
          isCreator={isCreator}
          onEditProfile={() => openDashboardFor('profile')}
          onOpenCv={handleOpenCv}
        />

        <ServicesSection
          services={data.services}
          contact={data.contact}
          lang={lang}
          isCreator={isCreator}
          onEditServices={() => openDashboardFor('services')}
        />

        <PortfolioSection
          items={data.portfolio}
          lang={lang}
          isCreator={isCreator}
          onSelect={handleSelectPortfolio}
          onAdd={() => openDashboardFor('portfolio', 'new', null)}
          onEdit={(item) => openDashboardFor('portfolio', item, null)}
          onDelete={(id) =>
            setData((prev) => ({
              ...prev,
              portfolio: prev.portfolio.filter((it) => it.id !== id),
            }))
          }
        />

        <AchievementsSection
          items={data.achievements}
          lang={lang}
          isCreator={isCreator}
          onSelect={handleSelectAchievement}
          onAdd={() => openDashboardFor('achievements', null, 'new')}
          onEdit={(ach) => openDashboardFor('achievements', null, ach)}
          onDelete={(id) =>
            setData((prev) => ({
              ...prev,
              achievements: prev.achievements.filter((it) => it.id !== id),
            }))
          }
        />

        <ContactSection
          contact={data.contact}
          services={data.services}
          lang={lang}
          isCreator={isCreator}
          onEditContact={() => openDashboardFor('contact')}
          onOpenQr={handleOpenQr}
          onSubmitMessage={handleAddSubmission}
        />
      </main>

      <Footer
        fullName={data.profile.fullName}
        lang={lang}
        isCreator={isCreator}
        onOpenCreator={() => {
          if (isCreator) {
            openDashboardFor('portfolio');
          } else {
            setLoginOpen(true);
          }
        }}
      />

      {/* Compact Creator Toolbar when logged in */}
      {isCreator && !dashboardOpen && (
        <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/95 dark:bg-slate-900/95 px-3 py-2 shadow-lg backdrop-blur-sm">
          <span className="hidden sm:inline text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            Mode Pembuat Aktif
          </span>
          <button
            type="button"
            onClick={() => openDashboardFor('portfolio')}
            className="inline-flex items-center gap-1.5 rounded-lg gradient-brand-bg px-3 py-1.5 text-xs font-semibold text-white cursor-pointer"
          >
            <Settings className="h-3.5 w-3.5" aria-hidden="true" />
            Dashboard
          </button>
          <button
            type="button"
            onClick={handleLogout}
            aria-label="Keluar Mode Pembuat"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-red-200 dark:border-red-900/60 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      <LightboxModal item={lightbox} onClose={() => setLightbox(null)} />

      <CreatorLoginModal
        open={loginOpen}
        credentials={credentials}
        onClose={() => setLoginOpen(false)}
        onSuccess={handleLoginSuccess}
      />

      {dashboardOpen && (
        <CreatorDashboard
          key={`${dashboardTab}-${pendingPfEdit === 'new' ? 'new-pf' : pendingPfEdit?.id || ''}-${pendingAchEdit === 'new' ? 'new-ach' : pendingAchEdit?.id || ''}`}
          open={dashboardOpen}
          activeTab={dashboardTab}
          onTabChange={setDashboardTab}
          data={data}
          credentials={credentials}
          initialEditPortfolio={pendingPfEdit}
          initialEditAchievement={pendingAchEdit}
          onClose={() => {
            setDashboardOpen(false);
            setPendingPfEdit(null);
            setPendingAchEdit(null);
          }}
          onUpdateData={setData}
          onUpdateCredentials={handleUpdateCredentials}
          onResetDefault={handleResetDefault}
          onLogout={handleLogout}
        />
      )}
    </div>
  );
}
