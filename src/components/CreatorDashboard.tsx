import { useRef, useState } from 'react';
import {
  Download,
  LogOut,
  Pencil,
  Plus,
  RotateCcw,
  Save,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { CATEGORY_LABELS } from '../data/defaultData';
import { readFileAsDataUrl } from '../lib/i18n';
import type {
  AchievementItem,
  ContactInfo,
  CreatorCredentials,
  PortfolioCategory,
  PortfolioItem,
  PortfolioStoreData,
  ProfileData,
  ServiceItem,
} from '../types/portfolio';

export type DashboardTab =
  | 'portfolio'
  | 'achievements'
  | 'profile'
  | 'services'
  | 'contact'
  | 'messages'
  | 'backup';

const INPUT_CLS =
  'w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20';

const LABEL_CLS =
  'block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1';

export function CreatorDashboard({
  open,
  activeTab,
  onTabChange,
  data,
  credentials,
  initialEditPortfolio,
  initialEditAchievement,
  onClose,
  onUpdateData,
  onUpdateCredentials,
  onResetDefault,
  onLogout,
}: {
  open: boolean;
  activeTab: DashboardTab;
  onTabChange: (tab: DashboardTab) => void;
  data: PortfolioStoreData;
  credentials: CreatorCredentials;
  initialEditPortfolio: PortfolioItem | 'new' | null;
  initialEditAchievement: AchievementItem | 'new' | null;
  onClose: () => void;
  onUpdateData: (next: PortfolioStoreData) => void;
  onUpdateCredentials: (next: CreatorCredentials) => void;
  onResetDefault: () => void;
  onLogout: () => void;
}) {
  const [notice, setNotice] = useState<string>('');
  const importInputRef = useRef<HTMLInputElement | null>(null);

  // Portfolio editor state
  const [editingPf, setEditingPf] = useState<PortfolioItem | null>(
    initialEditPortfolio === 'new'
      ? {
          id: `pf-${Date.now()}`,
          titleId: '',
          titleEn: '',
          category: 'digital',
          year: '2026',
          clientOrContext: '',
          descriptionId: '',
          descriptionEn: '',
          tools: '',
          imageUrl: '',
          linkUrl: '',
        }
      : initialEditPortfolio,
  );
  const [isNewPf, setIsNewPf] = useState(initialEditPortfolio === 'new');

  // Achievement editor state
  const [editingAch, setEditingAch] = useState<AchievementItem | null>(
    initialEditAchievement === 'new'
      ? {
          id: `ach-${Date.now()}`,
          titleId: '',
          titleEn: '',
          issuer: '',
          dateLabel: '2026',
          category: 'award',
          scoreOrLevel: '',
          certificateNo: '',
          descriptionId: '',
          descriptionEn: '',
          imageUrl: '',
          pdfUrl: '',
        }
      : initialEditAchievement,
  );
  const [isNewAch, setIsNewAch] = useState(initialEditAchievement === 'new');

  // Profile / Contact / Credentials drafts
  const [profileDraft, setProfileDraft] = useState<ProfileData>(data.profile);
  const [servicesDraft, setServicesDraft] = useState<ServiceItem[]>(data.services);
  const [contactDraft, setContactDraft] = useState<ContactInfo>(data.contact);
  const [credEmail, setCredEmail] = useState(credentials.email);
  const [credPassword, setCredPassword] = useState(credentials.password);

  if (!open) return null;

  const flash = (msg: string) => {
    setNotice(msg);
    window.setTimeout(() => setNotice(''), 3200);
  };

  const handleUploadImage = async (
    file: File | undefined,
    onDone: (dataUrl: string) => void,
  ) => {
    if (!file) return;
    if (file.size > 2.5 * 1024 * 1024) {
      flash('Ukuran file maksimal ~2.5 MB agar aman disimpan di browser.');
      return;
    }
    try {
      const url = await readFileAsDataUrl(file);
      onDone(url);
      flash('Gambar berhasil dimuat.');
    } catch {
      flash('Gagal membaca file gambar.');
    }
  };

  const savePortfolioItem = () => {
    if (!editingPf || !editingPf.titleId.trim()) {
      flash('Judul Bahasa Indonesia wajib diisi.');
      return;
    }
    const normalized: PortfolioItem = {
      ...editingPf,
      titleEn: editingPf.titleEn.trim() || editingPf.titleId.trim(),
      descriptionEn:
        editingPf.descriptionEn.trim() || editingPf.descriptionId.trim(),
    };
    const nextList = isNewPf
      ? [normalized, ...data.portfolio]
      : data.portfolio.map((it) => (it.id === normalized.id ? normalized : it));
    onUpdateData({ ...data, portfolio: nextList });
    setEditingPf(null);
    flash('Item portofolio berhasil disimpan.');
  };

  const saveAchievementItem = () => {
    if (!editingAch || !editingAch.titleId.trim()) {
      flash('Judul prestasi Bahasa Indonesia wajib diisi.');
      return;
    }
    const normalized: AchievementItem = {
      ...editingAch,
      titleEn: editingAch.titleEn.trim() || editingAch.titleId.trim(),
      descriptionEn:
        editingAch.descriptionEn.trim() || editingAch.descriptionId.trim(),
    };
    const nextList = isNewAch
      ? [normalized, ...data.achievements]
      : data.achievements.map((it) => (it.id === normalized.id ? normalized : it));
    onUpdateData({ ...data, achievements: nextList });
    setEditingAch(null);
    flash('Prestasi / sertifikat berhasil disimpan.');
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `abdul-kosim-portfolio-backup-${new Date()
      .toISOString()
      .slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    flash('Backup JSON berhasil diunduh.');
  };

  const handleImportJson = async (file: File | undefined) => {
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as PortfolioStoreData;
      if (!parsed.profile || !Array.isArray(parsed.portfolio)) {
        throw new Error('Invalid format');
      }
      onUpdateData(parsed);
      setProfileDraft(parsed.profile);
      setServicesDraft(parsed.services || data.services);
      setContactDraft(parsed.contact || data.contact);
      flash('Data backup JSON berhasil diimpor.');
    } catch {
      flash('File JSON tidak valid. Pastikan file berasal dari Export Backup.');
    }
  };

  const tabs: { key: DashboardTab; label: string }[] = [
    { key: 'portfolio', label: 'Portofolio' },
    { key: 'achievements', label: 'Prestasi' },
    { key: 'profile', label: 'Profil / Tentang' },
    { key: 'services', label: 'Layanan' },
    { key: 'contact', label: 'Kontak & QR' },
    { key: 'messages', label: `Pesan (${data.submissions.length})` },
    { key: 'backup', label: 'Backup & Akun' },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-2 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label="Dashboard Pembuat"
    >
      <div className="flex h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 px-5 py-3.5 bg-slate-50 dark:bg-slate-950">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Dashboard Pembuat · Abdul Kosim
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Tersimpan otomatis di browser (localStorage)
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 dark:border-red-900/60 px-3 py-1.5 text-xs font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              Keluar / Logout
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto border-b border-slate-200 dark:border-slate-800 px-4 py-2 bg-white dark:bg-slate-900">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => {
                onTabChange(tab.key);
                setProfileDraft(data.profile);
                setServicesDraft(data.services);
                setContactDraft(data.contact);
              }}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeTab === tab.key
                  ? 'gradient-brand-bg text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {notice && (
          <div className="border-b border-emerald-200 dark:border-emerald-900 bg-emerald-50 dark:bg-emerald-950/50 px-5 py-2 text-xs font-medium text-emerald-800 dark:text-emerald-200">
            {notice}
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          {/* PORTFOLIO TAB */}
          {activeTab === 'portfolio' && (
            <div className="space-y-5">
              {!editingPf ? (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-sm text-slate-600 dark:text-slate-300">
                      Kelola daftar portofolio ({data.portfolio.length} item).
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setIsNewPf(true);
                        setEditingPf({
                          id: `pf-${Date.now()}`,
                          titleId: '',
                          titleEn: '',
                          category: 'digital',
                          year: '2026',
                          clientOrContext: '',
                          descriptionId: '',
                          descriptionEn: '',
                          tools: '',
                          imageUrl: '',
                          linkUrl: '',
                        });
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg gradient-brand-bg px-4 py-2 text-xs font-semibold text-white cursor-pointer"
                    >
                      <Plus className="h-4 w-4" />
                      Tambah Portofolio
                    </button>
                  </div>

                  <div className="divide-y divide-slate-200 dark:divide-slate-800 border rounded-xl border-slate-200 dark:border-slate-800">
                    {data.portfolio.map((it) => (
                      <div
                        key={it.id}
                        className="flex flex-wrap items-center justify-between gap-3 p-4"
                      >
                        <div className="min-w-0">
                          <div className="font-display text-sm font-bold text-slate-900 dark:text-white truncate">
                            {it.titleId}
                          </div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">
                            {CATEGORY_LABELS[it.category].id} · {it.year}
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => {
                              setIsNewPf(false);
                              setEditingPf(it);
                            }}
                            className="inline-flex items-center gap-1 rounded-md border border-slate-300 dark:border-slate-700 px-2.5 py-1.5 text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              onUpdateData({
                                ...data,
                                portfolio: data.portfolio.filter(
                                  (p) => p.id !== it.id,
                                ),
                              });
                              flash('Item portofolio dihapus.');
                            }}
                            className="inline-flex items-center gap-1 rounded-md border border-red-200 dark:border-red-900/60 px-2.5 py-1.5 text-xs font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            Hapus
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <div className="space-y-4">
                  <h3 className="font-display text-base font-bold">
                    {isNewPf ? 'Tambah Item Portofolio' : 'Edit Item Portofolio'}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={LABEL_CLS}>Judul (Bahasa Indonesia)</label>
                      <input
                        className={INPUT_CLS}
                        value={editingPf.titleId}
                        onChange={(e) =>
                          setEditingPf({ ...editingPf, titleId: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLS}>Title (English)</label>
                      <input
                        className={INPUT_CLS}
                        value={editingPf.titleEn}
                        onChange={(e) =>
                          setEditingPf({ ...editingPf, titleEn: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLS}>Kategori</label>
                      <select
                        className={INPUT_CLS}
                        value={editingPf.category}
                        onChange={(e) =>
                          setEditingPf({
                            ...editingPf,
                            category: e.target.value as PortfolioCategory,
                          })
                        }
                      >
                        <option value="digital">Digital &amp; Konten</option>
                        <option value="livestream">Live Streaming</option>
                        <option value="video">Video Editing</option>
                        <option value="office">Admin Kantor</option>
                        <option value="drafting">Gambar Teknik</option>
                      </select>
                    </div>
                    <div>
                      <label className={LABEL_CLS}>Tahun / Periode</label>
                      <input
                        className={INPUT_CLS}
                        value={editingPf.year}
                        onChange={(e) =>
                          setEditingPf({ ...editingPf, year: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLS}>Tools / Perangkat</label>
                      <input
                        className={INPUT_CLS}
                        value={editingPf.tools}
                        onChange={(e) =>
                          setEditingPf({ ...editingPf, tools: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLS}>Link Proyek (opsional)</label>
                      <input
                        className={INPUT_CLS}
                        value={editingPf.linkUrl || ''}
                        onChange={(e) =>
                          setEditingPf({ ...editingPf, linkUrl: e.target.value })
                        }
                        placeholder="https://..."
                      />
                    </div>
                  </div>
                  <div>
                    <label className={LABEL_CLS}>Deskripsi (Bahasa Indonesia)</label>
                    <textarea
                      rows={3}
                      className={INPUT_CLS}
                      value={editingPf.descriptionId}
                      onChange={(e) =>
                        setEditingPf({
                          ...editingPf,
                          descriptionId: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLS}>Description (English)</label>
                    <textarea
                      rows={3}
                      className={INPUT_CLS}
                      value={editingPf.descriptionEn}
                      onChange={(e) =>
                        setEditingPf({
                          ...editingPf,
                          descriptionEn: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                    <div>
                      <label className={LABEL_CLS}>URL Gambar (opsional)</label>
                      <input
                        className={INPUT_CLS}
                        value={editingPf.imageUrl || ''}
                        onChange={(e) =>
                          setEditingPf({ ...editingPf, imageUrl: e.target.value })
                        }
                        placeholder="/assets/... atau https://..."
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLS}>Atau Upload Foto Lokal</label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                          handleUploadImage(e.target.files?.[0], (url) =>
                            setEditingPf({ ...editingPf, imageUrl: url }),
                          )
                        }
                        className="text-xs text-slate-600 dark:text-slate-300"
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-2 pt-2">
                    <button
                      type="button"
                      onClick={savePortfolioItem}
                      className="inline-flex items-center gap-1.5 rounded-lg gradient-brand-bg px-4 py-2 text-xs font-semibold text-white cursor-pointer"
                    >
                      <Save className="h-4 w-4" />
                      Simpan
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingPf(null)}
                      className="rounded-lg border border-slate-300 dark:border-slate-700 px-4 py-2 text-xs font-semibold cursor-pointer"
                    >
                      Batal
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ACHIEVEMENTS TAB */}
          {activeTab === 'achievements' && (
            <div className="space-y-5">
              {!editingAch ? (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-sm text-slate-600 dark:text-slate-300">
                      Kelola sertifikat &amp; prestasi ({data.achievements.length} item).
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setIsNewAch(true);
                        setEditingAch({
                          id: `ach-${Date.now()}`,
                          titleId: '',
                          titleEn: '',
                          issuer: '',
                          dateLabel: '2026',
                          category: 'award',
                          scoreOrLevel: '',
                          certificateNo: '',
                          descriptionId: '',
                          descriptionEn: '',
                          imageUrl: '',
                          pdfUrl: '',
                        });
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg gradient-brand-bg px-4 py-2 text-xs font-semibold text-white cursor-pointer"
                    >
                      <Plus className="h-4 w-4" />
                      Tambah Prestasi
                    </button>
                  </div>

                  <div className="divide-y divide-slate-200 dark:divide-slate-800 border rounded-xl border-slate-200 dark:border-slate-800">
                    {data.achievements.map((it) => (
                      <div
                        key={it.id}
                        className="flex flex-wrap items-center justify-between gap-3 p-4"
                      >
                        <div className="min-w-0">
                          <div className="font-display text-sm font-bold text-slate-900 dark:text-white truncate">
                            {it.titleId}
                          </div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">
                            {it.issuer} · {it.dateLabel}
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => {
                              setIsNewAch(false);
                              setEditingAch(it);
                            }}
                            className="inline-flex items-center gap-1 rounded-md border border-slate-300 dark:border-slate-700 px-2.5 py-1.5 text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              onUpdateData({
                                ...data,
                                achievements: data.achievements.filter(
                                  (a) => a.id !== it.id,
                                ),
                              });
                              flash('Prestasi berhasil dihapus.');
                            }}
                            className="inline-flex items-center gap-1 rounded-md border border-red-200 dark:border-red-900/60 px-2.5 py-1.5 text-xs font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            Hapus
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <div className="space-y-4">
                  <h3 className="font-display text-base font-bold">
                    {isNewAch ? 'Tambah Prestasi / Sertifikat' : 'Edit Prestasi / Sertifikat'}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={LABEL_CLS}>Judul (ID)</label>
                      <input
                        className={INPUT_CLS}
                        value={editingAch.titleId}
                        onChange={(e) =>
                          setEditingAch({ ...editingAch, titleId: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLS}>Title (EN)</label>
                      <input
                        className={INPUT_CLS}
                        value={editingAch.titleEn}
                        onChange={(e) =>
                          setEditingAch({ ...editingAch, titleEn: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLS}>Penyelenggara / Issuer</label>
                      <input
                        className={INPUT_CLS}
                        value={editingAch.issuer}
                        onChange={(e) =>
                          setEditingAch({ ...editingAch, issuer: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLS}>Tanggal</label>
                      <input
                        className={INPUT_CLS}
                        value={editingAch.dateLabel}
                        onChange={(e) =>
                          setEditingAch({ ...editingAch, dateLabel: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLS}>Skor / Level / Juara</label>
                      <input
                        className={INPUT_CLS}
                        value={editingAch.scoreOrLevel || ''}
                        onChange={(e) =>
                          setEditingAch({
                            ...editingAch,
                            scoreOrLevel: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLS}>No. Sertifikat</label>
                      <input
                        className={INPUT_CLS}
                        value={editingAch.certificateNo || ''}
                        onChange={(e) =>
                          setEditingAch({
                            ...editingAch,
                            certificateNo: e.target.value,
                          })
                        }
                      />
                    </div>
                  </div>
                  <div>
                    <label className={LABEL_CLS}>Deskripsi (ID)</label>
                    <textarea
                      rows={3}
                      className={INPUT_CLS}
                      value={editingAch.descriptionId}
                      onChange={(e) =>
                        setEditingAch({
                          ...editingAch,
                          descriptionId: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLS}>Description (EN)</label>
                    <textarea
                      rows={3}
                      className={INPUT_CLS}
                      value={editingAch.descriptionEn}
                      onChange={(e) =>
                        setEditingAch({
                          ...editingAch,
                          descriptionEn: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                    <div>
                      <label className={LABEL_CLS}>URL Gambar Sertifikat</label>
                      <input
                        className={INPUT_CLS}
                        value={editingAch.imageUrl || ''}
                        onChange={(e) =>
                          setEditingAch({ ...editingAch, imageUrl: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLS}>Atau Upload Gambar Lokal</label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                          handleUploadImage(e.target.files?.[0], (url) =>
                            setEditingAch({ ...editingAch, imageUrl: url }),
                          )
                        }
                        className="text-xs text-slate-600 dark:text-slate-300"
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-2 pt-2">
                    <button
                      type="button"
                      onClick={saveAchievementItem}
                      className="inline-flex items-center gap-1.5 rounded-lg gradient-brand-bg px-4 py-2 text-xs font-semibold text-white cursor-pointer"
                    >
                      <Save className="h-4 w-4" />
                      Simpan
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingAch(null)}
                      className="rounded-lg border border-slate-300 dark:border-slate-700 px-4 py-2 text-xs font-semibold cursor-pointer"
                    >
                      Batal
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* PROFILE TAB */}
          {activeTab === 'profile' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={LABEL_CLS}>Nama Lengkap</label>
                  <input
                    className={INPUT_CLS}
                    value={profileDraft.fullName}
                    onChange={(e) =>
                      setProfileDraft({ ...profileDraft, fullName: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={LABEL_CLS}>Nama Panggilan</label>
                  <input
                    className={INPUT_CLS}
                    value={profileDraft.nicknames}
                    onChange={(e) =>
                      setProfileDraft({ ...profileDraft, nicknames: e.target.value })
                    }
                  />
                </div>
              </div>
              <div>
                <label className={LABEL_CLS}>Tagline Hero (ID)</label>
                <textarea
                  rows={2}
                  className={INPUT_CLS}
                  value={profileDraft.taglineId}
                  onChange={(e) =>
                    setProfileDraft({ ...profileDraft, taglineId: e.target.value })
                  }
                />
              </div>
              <div>
                <label className={LABEL_CLS}>Hero Tagline (EN)</label>
                <textarea
                  rows={2}
                  className={INPUT_CLS}
                  value={profileDraft.taglineEn}
                  onChange={(e) =>
                    setProfileDraft({ ...profileDraft, taglineEn: e.target.value })
                  }
                />
              </div>
              <div>
                <label className={LABEL_CLS}>Ringkasan Tentang Saya (ID)</label>
                <textarea
                  rows={3}
                  className={INPUT_CLS}
                  value={profileDraft.aboutSummaryId}
                  onChange={(e) =>
                    setProfileDraft({
                      ...profileDraft,
                      aboutSummaryId: e.target.value,
                    })
                  }
                />
              </div>
              <div>
                <label className={LABEL_CLS}>About Me Summary (EN)</label>
                <textarea
                  rows={3}
                  className={INPUT_CLS}
                  value={profileDraft.aboutSummaryEn}
                  onChange={(e) =>
                    setProfileDraft({
                      ...profileDraft,
                      aboutSummaryEn: e.target.value,
                    })
                  }
                />
              </div>
              <div>
                <label className={LABEL_CLS}>Nilai Tambah &amp; Ketersediaan (ID)</label>
                <textarea
                  rows={2}
                  className={INPUT_CLS}
                  value={profileDraft.valueNoteId}
                  onChange={(e) =>
                    setProfileDraft({
                      ...profileDraft,
                      valueNoteId: e.target.value,
                    })
                  }
                />
              </div>
              <button
                type="button"
                onClick={() => {
                  onUpdateData({ ...data, profile: profileDraft });
                  flash('Profil & Tentang Saya berhasil disimpan.');
                }}
                className="inline-flex items-center gap-1.5 rounded-lg gradient-brand-bg px-5 py-2.5 text-xs font-semibold text-white cursor-pointer"
              >
                <Save className="h-4 w-4" />
                Simpan Perubahan Profil
              </button>
            </div>
          )}

          {/* SERVICES TAB */}
          {activeTab === 'services' && (
            <div className="space-y-5">
              {servicesDraft.map((srv, idx) => (
                <div
                  key={srv.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-3"
                >
                  <div className="font-mono text-xs font-semibold text-blue-700 dark:text-blue-400">
                    Layanan {srv.number}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className={LABEL_CLS}>Judul (ID)</label>
                      <input
                        className={INPUT_CLS}
                        value={srv.titleId}
                        onChange={(e) => {
                          const next = [...servicesDraft];
                          next[idx] = { ...srv, titleId: e.target.value };
                          setServicesDraft(next);
                        }}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLS}>Title (EN)</label>
                      <input
                        className={INPUT_CLS}
                        value={srv.titleEn}
                        onChange={(e) => {
                          const next = [...servicesDraft];
                          next[idx] = { ...srv, titleEn: e.target.value };
                          setServicesDraft(next);
                        }}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLS}>Label Tarif (ID)</label>
                      <input
                        className={INPUT_CLS}
                        value={srv.priceLabelId}
                        onChange={(e) => {
                          const next = [...servicesDraft];
                          next[idx] = { ...srv, priceLabelId: e.target.value };
                          setServicesDraft(next);
                        }}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLS}>Tools</label>
                      <input
                        className={INPUT_CLS}
                        value={srv.tools}
                        onChange={(e) => {
                          const next = [...servicesDraft];
                          next[idx] = { ...srv, tools: e.target.value };
                          setServicesDraft(next);
                        }}
                      />
                    </div>
                  </div>
                  <div>
                    <label className={LABEL_CLS}>Deskripsi (ID)</label>
                    <textarea
                      rows={2}
                      className={INPUT_CLS}
                      value={srv.descriptionId}
                      onChange={(e) => {
                        const next = [...servicesDraft];
                        next[idx] = { ...srv, descriptionId: e.target.value };
                        setServicesDraft(next);
                      }}
                    />
                  </div>
                </div>
              ))}
              <button
                type="button"
                onClick={() => {
                  onUpdateData({ ...data, services: servicesDraft });
                  flash('Daftar layanan berhasil disimpan.');
                }}
                className="inline-flex items-center gap-1.5 rounded-lg gradient-brand-bg px-5 py-2.5 text-xs font-semibold text-white cursor-pointer"
              >
                <Save className="h-4 w-4" />
                Simpan Daftar Layanan
              </button>
            </div>
          )}

          {/* CONTACT TAB */}
          {activeTab === 'contact' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={LABEL_CLS}>Lokasi (ID)</label>
                  <input
                    className={INPUT_CLS}
                    value={contactDraft.locationId}
                    onChange={(e) =>
                      setContactDraft({ ...contactDraft, locationId: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={LABEL_CLS}>Location (EN)</label>
                  <input
                    className={INPUT_CLS}
                    value={contactDraft.locationEn}
                    onChange={(e) =>
                      setContactDraft({ ...contactDraft, locationEn: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={LABEL_CLS}>Telepon Tampil</label>
                  <input
                    className={INPUT_CLS}
                    value={contactDraft.phone}
                    onChange={(e) =>
                      setContactDraft({ ...contactDraft, phone: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={LABEL_CLS}>Nomor WhatsApp (628...)</label>
                  <input
                    className={INPUT_CLS}
                    value={contactDraft.whatsappNumber}
                    onChange={(e) =>
                      setContactDraft({
                        ...contactDraft,
                        whatsappNumber: e.target.value,
                      })
                    }
                  />
                </div>
                <div>
                  <label className={LABEL_CLS}>Email</label>
                  <input
                    className={INPUT_CLS}
                    value={contactDraft.email}
                    onChange={(e) =>
                      setContactDraft({ ...contactDraft, email: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={LABEL_CLS}>Nama Channel YouTube</label>
                  <input
                    className={INPUT_CLS}
                    value={contactDraft.youtubeName}
                    onChange={(e) =>
                      setContactDraft({
                        ...contactDraft,
                        youtubeName: e.target.value,
                      })
                    }
                  />
                </div>
                <div>
                  <label className={LABEL_CLS}>URL YouTube</label>
                  <input
                    className={INPUT_CLS}
                    value={contactDraft.youtubeUrl}
                    onChange={(e) =>
                      setContactDraft({
                        ...contactDraft,
                        youtubeUrl: e.target.value,
                      })
                    }
                  />
                </div>
                <div>
                  <label className={LABEL_CLS}>Ganti Foto QR Code</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                      handleUploadImage(e.target.files?.[0], (url) =>
                        setContactDraft({ ...contactDraft, qrImageUrl: url }),
                      )
                    }
                    className="text-xs text-slate-600 dark:text-slate-300"
                  />
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  onUpdateData({ ...data, contact: contactDraft });
                  flash('Informasi kontak & QR berhasil disimpan.');
                }}
                className="inline-flex items-center gap-1.5 rounded-lg gradient-brand-bg px-5 py-2.5 text-xs font-semibold text-white cursor-pointer"
              >
                <Save className="h-4 w-4" />
                Simpan Kontak
              </button>
            </div>
          )}

          {/* MESSAGES TAB */}
          {activeTab === 'messages' && (
            <div className="space-y-4">
              {data.submissions.length === 0 ? (
                <p className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 p-8 text-center text-sm text-slate-500 dark:text-slate-400">
                  Belum ada pesan masuk yang tersimpan di browser ini.
                </p>
              ) : (
                <div className="divide-y divide-slate-200 dark:divide-slate-800 rounded-xl border border-slate-200 dark:border-slate-800">
                  {data.submissions.map((msg) => (
                    <div key={msg.id} className="p-4 space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-display text-sm font-bold text-slate-900 dark:text-white">
                          {msg.name} ·{' '}
                          <span className="font-mono text-xs font-normal text-blue-700 dark:text-blue-400">
                            {msg.contact}
                          </span>
                        </span>
                        <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                          {msg.createdAt}
                        </span>
                      </div>
                      <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                        Topik: {msg.service}
                      </p>
                      <p className="text-sm text-slate-700 dark:text-slate-300">
                        {msg.message}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* BACKUP & ACCOUNT TAB */}
          {activeTab === 'backup' && (
            <div className="space-y-6">
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-5 space-y-4">
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  Backup &amp; Restore Data (JSON)
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  Unduh seluruh data portofolio ke file JSON untuk cadangan atau memindahkannya ke perangkat lain.
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleExportJson}
                    className="inline-flex items-center gap-2 rounded-lg gradient-brand-bg px-4 py-2 text-xs font-semibold text-white cursor-pointer"
                  >
                    <Download className="h-4 w-4" />
                    Export JSON Backup
                  </button>
                  <button
                    type="button"
                    onClick={() => importInputRef.current?.click()}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 px-4 py-2 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    <Upload className="h-4 w-4" />
                    Import JSON
                  </button>
                  <input
                    ref={importInputRef}
                    type="file"
                    accept="application/json"
                    className="hidden"
                    onChange={(e) => handleImportJson(e.target.files?.[0])}
                  />
                  <button
                    type="button"
                    onClick={() => {
                      onResetDefault();
                      flash('Data dikembalikan ke bawaan awal.');
                    }}
                    className="inline-flex items-center gap-2 rounded-lg border border-amber-300 dark:border-amber-800 px-4 py-2 text-xs font-semibold text-amber-800 dark:text-amber-300 hover:bg-amber-50 dark:hover:bg-amber-950/40 cursor-pointer"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Reset ke Data Awal
                  </button>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-5 space-y-4">
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  Ubah Akun Login Pembuat (Browser Ini)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={LABEL_CLS}>Email / Username Baru</label>
                    <input
                      className={INPUT_CLS}
                      value={credEmail}
                      onChange={(e) => setCredEmail(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLS}>Kata Sandi Baru</label>
                    <input
                      className={INPUT_CLS}
                      value={credPassword}
                      onChange={(e) => setCredPassword(e.target.value)}
                    />
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (!credEmail.trim() || !credPassword.trim()) {
                      flash('Email dan kata sandi tidak boleh kosong.');
                      return;
                    }
                    onUpdateCredentials({
                      email: credEmail.trim(),
                      password: credPassword,
                    });
                    flash('Kredensial akun pembuat berhasil diperbarui.');
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-blue-600/40 bg-blue-50 dark:bg-blue-950/40 px-4 py-2 text-xs font-semibold text-blue-700 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-900/50 cursor-pointer"
                >
                  <Save className="h-4 w-4" />
                  Simpan Akun Login
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
