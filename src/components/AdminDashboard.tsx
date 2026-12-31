import React, { useState, useRef } from 'react';
import {
  Language,
  DonationRecord,
  GalleryPhoto,
  ContactMessage,
  ProgramImages,
  ProgramKey,
  CertificateItem,
  SiteContent,
} from '../types';
import { CURRENCY_SYMBOLS, BANK_DETAILS, DEFAULT_PROGRAM_IMAGES } from '../data/initialData';
import {
  LayoutDashboard,
  Heart,
  Camera,
  MessageSquare,
  Building,
  Plus,
  Trash2,
  CheckCircle,
  Clock,
  Search,
  Download,
  Filter,
  Eye,
  X,
  ShieldCheck,
  Smartphone,
  CreditCard,
  Printer,
  Sparkles,
  Image as ImageIcon,
  LogOut,
  RotateCcw,
  UploadCloud,
  Check,
  Edit3,
  FileText,
  Hash,
  Save,
  Award,
  Upload,
} from 'lucide-react';
import { Logo } from './Logo';
import { adminFetch } from '../lib/adminApi';

interface AdminDashboardProps {
  currentLang: Language;
  adminUser: string;
  donations: DonationRecord[];
  photos: GalleryPhoto[];
  messages: ContactMessage[];
  certificates?: CertificateItem[];
  programImages?: ProgramImages;
  siteContent?: SiteContent;
  onUpdateSiteContent?: (updates: Partial<SiteContent>) => void;
  onAddDonation: (donation: DonationRecord) => void;
  onDeletePhoto: (id: string) => void;
  onRenamePhoto?: (id: string, updates: Partial<GalleryPhoto>) => void;
  onDeleteAllUploadedPhotos?: () => void;
  onAddPhoto: (photo: GalleryPhoto) => void;
  onAddCertificate?: (cert: CertificateItem) => void;
  onDeleteCertificate?: (id: string) => void;
  onUpdateMessageStatus: (id: string, status: 'new' | 'read' | 'replied') => void;
  onChangeProgramImage?: (programKey: ProgramKey) => void;
  onResetProgramImage?: (programKey: ProgramKey) => void;
  onLogout?: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  currentLang,
  adminUser,
  donations,
  photos,
  messages,
  certificates = [],
  programImages = DEFAULT_PROGRAM_IMAGES,
  siteContent,
  onUpdateSiteContent,
  onAddDonation,
  onDeletePhoto,
  onRenamePhoto,
  onDeleteAllUploadedPhotos,
  onAddPhoto,
  onAddCertificate,
  onDeleteCertificate,
  onUpdateMessageStatus,
  onChangeProgramImage,
  onResetProgramImage,
  onLogout,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'donations' | 'programs' | 'gallery' | 'certificates' | 'messages' | 'settings' | 'content'>('overview');

  // Donation Search & Filter
  const [donationSearch, setDonationSearch] = useState('');
  const [donationMethodFilter, setDonationMethodFilter] = useState('all');

  // Manual Donation Entry Modal
  const [isAddDonationOpen, setIsAddDonationOpen] = useState(false);
  const [manualDonor, setManualDonor] = useState('');
  const [manualAmount, setManualAmount] = useState('');
  const [manualCurrency, setManualCurrency] = useState('USD');
  const [manualMethod, setManualMethod] = useState<'card' | 'telebirr' | 'cbe_birr' | 'bank_transfer'>('telebirr');
  const [manualProgram, setManualProgram] = useState('Community Food Aid & Support');
  const [logoUploadStatus, setLogoUploadStatus] = useState('');

  // Edit / Rename Photo in Admin Gallery
  const [adminEditingPhoto, setAdminEditingPhoto] = useState<GalleryPhoto | null>(null);
  const [adminEditTitle, setAdminEditTitle] = useState('');
  const [adminEditDescription, setAdminEditDescription] = useState('');
  const [adminEditLocation, setAdminEditLocation] = useState('');
  const [adminEditCategory, setAdminEditCategory] = useState<'food_aid' | 'maternal' | 'education' | 'community'>('food_aid');

  // Site Content State (Texts, Numbers, Bank info)
  const [contentFormData, setContentFormData] = useState<SiteContent>({
    mothersCount: siteContent?.mothersCount ?? '150',
    childrenCount: siteContent?.childrenCount ?? '318',
    educationCount: siteContent?.educationCount ?? '38',
    regNumber: siteContent?.regNumber ?? 'Reg. 7455',
    bankName: siteContent?.bankName ?? BANK_DETAILS.bankName,
    accountName: siteContent?.accountName ?? BANK_DETAILS.accountName,
    accountNumber: siteContent?.accountNumber ?? BANK_DETAILS.accountNumber,
    swiftCode: siteContent?.swiftCode ?? BANK_DETAILS.swiftCode,
    branch: siteContent?.branch ?? BANK_DETAILS.branch,
    telebirrMerchant: siteContent?.telebirrMerchant ?? BANK_DETAILS.telebirrMerchant,
    telebirrPhone: siteContent?.telebirrPhone ?? BANK_DETAILS.telebirrPhone,
    cbeBirrAccount: siteContent?.cbeBirrAccount ?? BANK_DETAILS.cbeBirrAccount,
    motto: siteContent?.motto ?? 'Faith, Hope, and Charity in Addis Ababa',
    tagline: siteContent?.tagline ?? 'Empowering vulnerable mothers, nurturing orphans, and advancing community education with transparent grassroots integrity.',
    welcomeIntro: siteContent?.welcomeIntro ?? 'Salem Canaan Charity Organization (SCCO) is an officially registered non-profit NGO dedicated to providing continuous nutritional security, maternal vocational empowerment, and child education in Addis Ababa, Ethiopia.',
    aboutMission: siteContent?.aboutMission ?? 'To restore dignity, provide food security, and ensure sustainable education and livelihoods for vulnerable mothers and orphans in Addis Ababa.',
    aboutVision: siteContent?.aboutVision ?? 'A self-reliant, compassionate society where no mother or child is left behind in poverty.',
  });

  const [contentSaveStatus, setContentSaveStatus] = useState<string | null>(null);

  // Certificate state in Admin Dashboard
  const [isAddCertModalOpen, setIsAddCertModalOpen] = useState(false);
  const [certToDelete, setCertToDelete] = useState<CertificateItem | null>(null);
  const [selectedPreviewCert, setSelectedPreviewCert] = useState<CertificateItem | null>(null);
  const [adminCertTitle, setAdminCertTitle] = useState('');
  const [adminCertIssuer, setAdminCertIssuer] = useState('');
  const [adminCertDate, setAdminCertDate] = useState('');
  const [adminCertReg, setAdminCertReg] = useState('');
  const [adminCertDesc, setAdminCertDesc] = useState('');
  const [adminCertImage, setAdminCertImage] = useState('');
  const adminCertFileRef = useRef<HTMLInputElement>(null);
  const adminQuickCertRef = useRef<HTMLInputElement>(null);

  const handleAdminCertFileSelect = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setAdminCertImage(reader.result);
        if (!adminCertTitle) {
          const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ');
          setAdminCertTitle(cleanName);
        }
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAdminQuickUploadCert = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    handleAdminCertFileSelect(files[0]);
    setIsAddCertModalOpen(true);
  };

  const handleAdminCreateCert = (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminCertImage || !adminCertTitle.trim()) return;

    const newCert: CertificateItem = {
      id: `cert-${Date.now()}`,
      title: adminCertTitle.trim(),
      issuer: adminCertIssuer.trim() || 'Official Authority',
      issueDate: adminCertDate.trim() || new Date().getFullYear().toString(),
      registrationNumber: adminCertReg.trim() || 'Reg. 7455',
      imageUrl: adminCertImage,
      description: adminCertDesc.trim(),
      isUserUploaded: true,
      createdAt: new Date().toISOString(),
    };

    onAddCertificate?.(newCert);

    // Reset
    setAdminCertTitle('');
    setAdminCertIssuer('');
    setAdminCertDate('');
    setAdminCertReg('');
    setAdminCertDesc('');
    setAdminCertImage('');
    setIsAddCertModalOpen(false);
  };

  // Sync when siteContent prop changes
  React.useEffect(() => {
    if (siteContent) {
      setContentFormData((prev) => ({
        ...prev,
        ...siteContent,
      }));
    }
  }, [siteContent]);

  const handleSaveSiteContent = async (e: React.FormEvent) => {
    e.preventDefault();
    setContentSaveStatus(currentLang === 'ar' ? 'جارٍ حفظ التعديلات...' : 'Saving changes...');
    try {
      if (onUpdateSiteContent) {
        onUpdateSiteContent(contentFormData);
      }
      const res = await adminFetch('/api/site-content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contentFormData),
      });
      if (res.ok) {
        setContentSaveStatus(
          currentLang === 'ar'
            ? 'تم حفظ وتحديث الأرقام والنصوص والمحتوى بنجاح!'
            : 'Numbers, texts, and site content updated successfully!'
        );
        setTimeout(() => setContentSaveStatus(null), 3000);
      } else {
        setContentSaveStatus(currentLang === 'ar' ? 'حدث خطأ أثناء الحفظ' : 'Error saving content');
      }
    } catch (err) {
      console.error('Error saving site content:', err);
      setContentSaveStatus(currentLang === 'ar' ? 'حدث خطأ في الاتصال' : 'Connection error');
    }
  };

  const handleStartAdminEditPhoto = (photo: GalleryPhoto) => {
    setAdminEditingPhoto(photo);
    setAdminEditTitle(photo.title);
    setAdminEditDescription(photo.description || '');
    setAdminEditLocation(photo.location || '');
    setAdminEditCategory(photo.category);
  };

  const handleSaveAdminEditPhoto = (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminEditingPhoto || !adminEditTitle.trim()) return;

    if (onRenamePhoto) {
      onRenamePhoto(adminEditingPhoto.id, {
        title: adminEditTitle.trim(),
        description: adminEditDescription.trim(),
        location: adminEditLocation.trim(),
        category: adminEditCategory,
      });
    }
    setAdminEditingPhoto(null);
  };

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setLogoUploadStatus(currentLang === 'ar' ? 'جارٍ رفع وحفظ الشعار...' : 'Uploading official logo...');
    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = reader.result as string;
      try {
        const res = await adminFetch('/api/logo', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ logoDataUrl: dataUrl }),
        });
        if (res.ok) {
          try {
            localStorage.setItem('scco_custom_logo', dataUrl);
          } catch {
            // ignore
          }
          setLogoUploadStatus(
            currentLang === 'ar'
              ? 'تم حفظ واعتماد الشعار الرسمي بنجاح! يتم الآن تحديث العرض...'
              : 'Official logo saved successfully! Refreshing view...'
          );
          setTimeout(() => {
            window.location.reload();
          }, 800);
        } else {
          setLogoUploadStatus(currentLang === 'ar' ? 'فشل حفظ الشعار' : 'Failed to save logo');
        }
      } catch (err) {
        console.error(err);
        setLogoUploadStatus(currentLang === 'ar' ? 'حدث خطأ أثناء الرفع' : 'Upload error occurred');
      }
    };
    reader.readAsDataURL(file);
  };

  // Admin Gallery File Input Ref
  const adminFileInputRef = React.useRef<HTMLInputElement>(null);

  const handleAdminUploadFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        const dataUrl = reader.result as string;
        const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ');
        const newPhoto: GalleryPhoto = {
          id: `photo-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
          title: cleanName || (currentLang === 'ar' ? 'صورة ميدانية جديدة' : 'Salem Canaan Field Photo'),
          category: 'community',
          imageUrl: dataUrl,
          description:
            currentLang === 'ar'
              ? 'صورة توثيقية لأنشطة منظمة سالم كنعان في أديس أبابا، إثيوبيا.'
              : 'Field photo documenting Salem Canaan community activities in Addis Ababa, Ethiopia.',
          location: 'Sub City, Addis Ababa, Ethiopia',
          date: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
          isUserUploaded: true,
        };
        onAddPhoto(newPhoto);
      };
      reader.readAsDataURL(file);
    });
  };

  // Filtered donations
  const filteredDonations = donations.filter((d) => {
    const matchesSearch =
      d.donorName.toLowerCase().includes(donationSearch.toLowerCase()) ||
      d.donorEmail.toLowerCase().includes(donationSearch.toLowerCase()) ||
      d.receiptNumber.toLowerCase().includes(donationSearch.toLowerCase());
    const matchesMethod =
      donationMethodFilter === 'all' || d.paymentMethod === donationMethodFilter;
    return matchesSearch && matchesMethod;
  });

  // Calculate totals
  const totalUSD = donations.reduce((acc, d) => {
    if (d.currency === 'USD') return acc + d.amount;
    if (d.currency === 'ETB') return acc + d.amount / 125; // Approx rate for KPI overview
    if (d.currency === 'EUR') return acc + d.amount * 1.08;
    if (d.currency === 'GBP') return acc + d.amount * 1.28;
    if (d.currency === 'SAR') return acc + d.amount / 3.75;
    return acc + d.amount;
  }, 0);

  const newMessagesCount = messages.filter((m) => m.status === 'new').length;

  const handleCreateManualDonation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualAmount || !manualDonor) return;

    const receiptId = `SC-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const newDon: DonationRecord = {
      id: `manual-${Date.now()}`,
      donorName: manualDonor.trim(),
      donorEmail: 'admin-entry@salemcanaan.org',
      amount: parseFloat(manualAmount),
      currency: manualCurrency as any,
      frequency: 'one-time',
      paymentMethod: manualMethod,
      date: new Date().toISOString().split('T')[0],
      status: 'completed',
      targetProgram: manualProgram,
      receiptNumber: receiptId,
    };

    onAddDonation(newDon);
    setIsAddDonationOpen(false);
    setManualDonor('');
    setManualAmount('');
  };

  const exportDonationsCSV = () => {
    const headers = ['Receipt #', 'Date', 'Donor Name', 'Email', 'Amount', 'Currency', 'Payment Method', 'Program', 'Status'];
    const rows = donations.map((d) => [
      d.receiptNumber,
      d.date,
      `"${d.donorName}"`,
      d.donorEmail,
      d.amount,
      d.currency,
      d.paymentMethod,
      `"${d.targetProgram}"`,
      d.status,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `salem_canaan_donations_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div id="admin-dashboard-container" className="py-10 bg-[#0c0515] min-h-[85vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-purple-900/40">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-400 uppercase tracking-widest">
              <ShieldCheck className="w-4 h-4" />
              <span>Administrative Control Center</span>
            </div>
            <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-white mt-1">
              Salem Canaan Operations Dashboard
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
              Manage donations, review humanitarian messages, and oversee Addis Ababa gallery assets.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Authenticated Admin Badge */}
            <div className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl bg-[#1a0c36] border border-amber-500/40 text-amber-300 text-xs shadow-inner">
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <div className="flex flex-col text-left">
                <span className="font-mono font-bold text-white leading-none">{adminUser}</span>
                <span className="text-[10px] text-amber-400/90 leading-tight">
                  {currentLang === 'ar' ? 'المسؤول المعتمد' : 'Authorized Admin'}
                </span>
              </div>
            </div>

            <button
              onClick={() => setIsAddDonationOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-fuchsia-600 to-rose-600 text-white text-xs font-bold shadow-md hover:brightness-110 flex items-center gap-2 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Record Offline Donation</span>
            </button>

            {onLogout && (
              <button
                type="button"
                onClick={onLogout}
                className="px-3.5 py-2.5 rounded-xl bg-purple-950/80 hover:bg-purple-900/90 border border-purple-700/60 text-slate-300 hover:text-white text-xs font-semibold flex items-center gap-2 cursor-pointer transition-colors shadow-sm"
                title={currentLang === 'ar' ? 'تسجيل الخروج ومعاينة الموقع كزائر' : 'Log out & preview as visitor'}
              >
                <LogOut className="w-4 h-4 text-rose-400" />
                <span>
                  {currentLang === 'am'
                    ? 'ውጣ'
                    : currentLang === 'ar'
                    ? 'تسجيل الخروج'
                    : 'Log Out'}
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 border-b border-purple-900/40 mt-6 pb-2 overflow-x-auto no-scrollbar">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 cursor-pointer transition-all ${
              activeTab === 'overview'
                ? 'bg-purple-900 text-amber-300 border border-purple-700/60'
                : 'text-slate-400 hover:text-white hover:bg-purple-950/40'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Overview KPI</span>
          </button>

          <button
            onClick={() => setActiveTab('programs')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 cursor-pointer transition-all ${
              activeTab === 'programs'
                ? 'bg-purple-900 text-amber-300 border border-purple-700/60 shadow-lg'
                : 'text-slate-400 hover:text-white hover:bg-purple-950/40'
            }`}
          >
            <ImageIcon className="w-4 h-4 text-pink-400" />
            <span>
              {currentLang === 'am'
                ? 'የፕሮግራም ሽፋኖች'
                : currentLang === 'ar'
                ? 'أغلفة وصور البرامج'
                : 'Program Cover Photos'}
            </span>
            <span className="px-1.5 py-0.2 rounded-full bg-pink-600 text-white text-[10px] font-bold">3</span>
          </button>

          <button
            onClick={() => setActiveTab('donations')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 cursor-pointer transition-all ${
              activeTab === 'donations'
                ? 'bg-purple-900 text-amber-300 border border-purple-700/60'
                : 'text-slate-400 hover:text-white hover:bg-purple-950/40'
            }`}
          >
            <Heart className="w-4 h-4" />
            <span>Donations Ledger ({donations.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('gallery')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 cursor-pointer transition-all ${
              activeTab === 'gallery'
                ? 'bg-purple-900 text-amber-300 border border-purple-700/60'
                : 'text-slate-400 hover:text-white hover:bg-purple-950/40'
            }`}
          >
            <Camera className="w-4 h-4" />
            <span>Photo Assets ({photos.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('certificates')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 cursor-pointer transition-all ${
              activeTab === 'certificates'
                ? 'bg-purple-900 text-amber-300 border border-purple-700/60 shadow-lg'
                : 'text-slate-400 hover:text-white hover:bg-purple-950/40'
            }`}
          >
            <Award className="w-4 h-4 text-amber-400" />
            <span>
              {currentLang === 'am'
                ? 'የምስክር ወረቀቶች'
                : currentLang === 'ar'
                ? 'الشهادات والاعتمادات'
                : 'Certificates'}
            </span>
            <span className="px-1.5 py-0.5 rounded-full bg-amber-500 text-slate-950 text-[10px] font-bold">
              {certificates.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('messages')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 cursor-pointer transition-all relative ${
              activeTab === 'messages'
                ? 'bg-purple-900 text-amber-300 border border-purple-700/60'
                : 'text-slate-400 hover:text-white hover:bg-purple-950/40'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>Inquiries ({messages.length})</span>
            {newMessagesCount > 0 && (
              <span className="px-1.5 py-0.5 rounded-full bg-rose-600 text-white text-[10px] font-bold">
                {newMessagesCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 cursor-pointer transition-all ${
              activeTab === 'settings'
                ? 'bg-purple-900 text-amber-300 border border-purple-700/60'
                : 'text-slate-400 hover:text-white hover:bg-purple-950/40'
            }`}
          >
            <Building className="w-4 h-4" />
            <span>Bank & Credentials</span>
          </button>

          <button
            onClick={() => setActiveTab('content')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 cursor-pointer transition-all ${
              activeTab === 'content'
                ? 'bg-purple-900 text-amber-300 border border-purple-700/60 shadow-lg'
                : 'text-slate-400 hover:text-white hover:bg-purple-950/40'
            }`}
          >
            <FileText className="w-4 h-4 text-amber-400" />
            <span>
              {currentLang === 'ar'
                ? 'تعديل نصوص وأرقام الموقع'
                : currentLang === 'am'
                ? 'የድረ-ገጽ ጽሑፎችንና ቁጥሮችን አርትዕ'
                : 'Site Content & Numbers'}
            </span>
          </button>
        </div>

        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="mt-8 space-y-8 animate-in fade-in duration-200">
            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="p-6 rounded-2xl bg-[#15092a] border border-purple-800/40 shadow-xl">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    Total Funds Mobilized
                  </span>
                  <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400">
                    <Heart className="w-5 h-5" />
                  </div>
                </div>
                <div className="font-heading text-2xl sm:text-3xl font-bold text-white">
                  ${Math.round(totalUSD).toLocaleString()} <span className="text-xs text-slate-400 font-normal">est. USD</span>
                </div>
                <p className="text-xs text-emerald-400 mt-2 flex items-center gap-1">
                  <span>From {donations.length} global & local donors</span>
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#15092a] border border-purple-800/40 shadow-xl">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    Telebirr & Local ETB
                  </span>
                  <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400">
                    <Smartphone className="w-5 h-5" />
                  </div>
                </div>
                <div className="font-heading text-2xl sm:text-3xl font-bold text-amber-300">
                  {donations
                    .filter((d) => d.paymentMethod === 'telebirr' || d.paymentMethod === 'cbe_birr' || d.currency === 'ETB')
                    .length}{' '}
                  <span className="text-xs text-slate-400 font-normal">Transactions</span>
                </div>
                <p className="text-xs text-slate-400 mt-2">
                  Direct Ethiopian mobile & CBE birr gateway
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#15092a] border border-purple-800/40 shadow-xl">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    Published Photos
                  </span>
                  <div className="p-2 rounded-xl bg-purple-500/20 text-purple-400">
                    <Camera className="w-5 h-5" />
                  </div>
                </div>
                <div className="font-heading text-2xl sm:text-3xl font-bold text-white">
                  {photos.length}{' '}
                  <span className="text-xs text-slate-400 font-normal">Photos</span>
                </div>
                <p className="text-xs text-purple-300 mt-2">
                  Addis Ababa field relief documentation
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#15092a] border border-purple-800/40 shadow-xl">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    Inquiries & Messages
                  </span>
                  <div className="p-2 rounded-xl bg-sky-500/20 text-sky-400">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                </div>
                <div className="font-heading text-2xl sm:text-3xl font-bold text-white">
                  {messages.length}{' '}
                  <span className="text-xs text-slate-400 font-normal">Total</span>
                </div>
                <p className="text-xs text-pink-400 mt-2">
                  {newMessagesCount} require response
                </p>
              </div>
            </div>

            {/* Recent Donations Mini Table */}
            <div className="p-6 rounded-2xl bg-[#15092a] border border-purple-800/40 shadow-xl">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-heading text-lg font-bold text-white">
                  Recent Contributions & Receipts
                </h3>
                <button
                  onClick={() => setActiveTab('donations')}
                  className="text-xs text-amber-400 hover:text-amber-300 font-semibold"
                >
                  View Full Ledger →
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-purple-950/60 text-slate-400 uppercase text-[10px]">
                    <tr>
                      <th className="py-3 px-4">Receipt</th>
                      <th className="py-3 px-4">Donor</th>
                      <th className="py-3 px-4">Amount</th>
                      <th className="py-3 px-4">Channel</th>
                      <th className="py-3 px-4">Program</th>
                      <th className="py-3 px-4">Date</th>
                      <th className="py-3 px-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-purple-900/30">
                    {donations.slice(0, 5).map((d) => (
                      <tr key={d.id} className="hover:bg-purple-950/30 transition-colors">
                        <td className="py-3 px-4 font-mono text-amber-300">{d.receiptNumber}</td>
                        <td className="py-3 px-4 font-medium text-white">{d.donorName}</td>
                        <td className="py-3 px-4 font-bold text-emerald-400">
                          {CURRENCY_SYMBOLS[d.currency]}
                          {d.amount.toLocaleString()} {d.currency}
                        </td>
                        <td className="py-3 px-4 uppercase text-[11px]">
                          {d.paymentMethod.replace('_', ' ')}
                        </td>
                        <td className="py-3 px-4 truncate max-w-[150px]">{d.targetProgram}</td>
                        <td className="py-3 px-4 text-slate-400">{d.date}</td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800">
                            {d.status.toUpperCase()}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB: PROGRAM COVER PHOTOS (ADMIN ONLY) */}
        {activeTab === 'programs' && (
          <div className="mt-8 space-y-6 animate-in fade-in duration-200">
            {/* Header Banner */}
            <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#1b0a33] via-[#240a42] to-[#16072a] border border-purple-800/60 shadow-xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-wider">
                    <ShieldCheck className="w-4 h-4" />
                    <span>
                      {currentLang === 'am'
                        ? 'የአስተዳዳሪ ብቻ መብት'
                        : currentLang === 'ar'
                        ? 'صلاحية خاصة بالمسؤولين فقط'
                        : 'Restricted Administrator Control'}
                    </span>
                  </div>
                  <h2 className="font-heading text-xl sm:text-2xl font-black text-white mt-1">
                    {currentLang === 'am'
                      ? 'የሰብአዊ ፕሮግራሞች ሽፋን ፎቶዎች አስተዳደር'
                      : currentLang === 'ar'
                      ? 'إدارة الصور الخلفية وأغلفة البرامج الإنسانية الثلاثة'
                      : 'Official Program Background & Cover Photos Management'}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-3xl leading-relaxed">
                    {currentLang === 'am'
                      ? 'እነዚህ ፎቶዎች በዋናው ገጽ እና በፕሮግራሞች ገጽ ላይ በይፋ ይታያሉ። ጎብኚዎች እና ተራ ተጠቃሚዎች የመቀየር አዝራሮችን ፈጽሞ አያዩም፤ እዚህ ብቻ ነው ፎቶዎችን ከመሳሪያዎ መስቀል ወይም መቀየር የሚችሉት።'
                      : currentLang === 'ar'
                      ? 'هذه الصور هي الأغلفة الرسمية التي تظهر للزوار في الصفحة الرئيسية وصفحة الأنشطة. تم إخفاء أزرار تغيير الصور تماماً عن العامة والزوار، ويمكنك أنت فقط كمسؤول تحديثها ورفع صور من جهازك هنا.'
                      : 'These photos serve as official covers across public Home and Activities pages. "Change photo" controls are strictly hidden from visitors and only accessible to administrators in this panel.'}
                  </p>
                </div>
              </div>
            </div>

            {/* 5 SCCO Programs Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  key: 'childcare' as const,
                  title:
                    currentLang === 'am'
                      ? '01. የህፃናት እንክብካቤ እና ጥበቃ'
                      : currentLang === 'ar'
                      ? '01. رعاية وحماية الأطفال'
                      : '01. Childcare & Protection',
                  englishName: 'Childcare & Protection',
                  category: 'Safe Daycare',
                  tag: 'Program 01',
                  image: programImages.childcare || DEFAULT_PROGRAM_IMAGES.childcare,
                  isCustom: (programImages.childcare || '') !== DEFAULT_PROGRAM_IMAGES.childcare,
                },
                {
                  key: 'education' as const,
                  title:
                    currentLang === 'am'
                      ? '02. የትምህርት ድጋፍ'
                      : currentLang === 'ar'
                      ? '02. دعم التعليم'
                      : '02. Education Support',
                  englishName: 'Education Support',
                  category: 'School Access',
                  tag: 'Program 02',
                  image: programImages.education || DEFAULT_PROGRAM_IMAGES.education,
                  isCustom: (programImages.education || '') !== DEFAULT_PROGRAM_IMAGES.education,
                },
                {
                  key: 'economicEmpowerment' as const,
                  title:
                    currentLang === 'am'
                      ? '03. የሴቶች ኢኮኖሚያዊ ማብቃት'
                      : currentLang === 'ar'
                      ? '03. التمكين الاقتصادي للمرأة'
                      : '03. Women’s Economic Empowerment',
                  englishName: 'Women’s Economic Empowerment',
                  category: 'Vocational & Livelihood',
                  tag: 'Program 03',
                  image: programImages.economicEmpowerment || DEFAULT_PROGRAM_IMAGES.economicEmpowerment,
                  isCustom: (programImages.economicEmpowerment || '') !== DEFAULT_PROGRAM_IMAGES.economicEmpowerment,
                },
                {
                  key: 'womenProtection' as const,
                  title:
                    currentLang === 'am'
                      ? '04. የሴቶች ጥበቃ'
                      : currentLang === 'ar'
                      ? '04. حماية المرأة'
                      : '04. Women’s Protection',
                  englishName: 'Women’s Protection',
                  category: 'Dignity & Prevention',
                  tag: 'Program 04',
                  image: programImages.womenProtection || DEFAULT_PROGRAM_IMAGES.womenProtection,
                  isCustom: (programImages.womenProtection || '') !== DEFAULT_PROGRAM_IMAGES.womenProtection,
                },
                {
                  key: 'youthCommunity' as const,
                  title:
                    currentLang === 'am'
                      ? '05. የወጣቶችና ማህበረሰብ ድጋፍ'
                      : currentLang === 'ar'
                      ? '05. دعم الشباب والمجتمع'
                      : '05. Youth & Community Support',
                  englishName: 'Youth & Community Support',
                  category: 'Independence & Inclusion',
                  tag: 'Program 05',
                  image: programImages.youthCommunity || DEFAULT_PROGRAM_IMAGES.youthCommunity,
                  isCustom: (programImages.youthCommunity || '') !== DEFAULT_PROGRAM_IMAGES.youthCommunity,
                },
              ].map((prog) => (
                <div
                  key={prog.key}
                  className="rounded-2xl bg-[#160a2c] border border-purple-800/50 overflow-hidden shadow-xl flex flex-col justify-between group"
                >
                  <div>
                    {/* Image Preview Container */}
                    <div className="relative h-52 overflow-hidden bg-black">
                      <img
                        src={prog.image}
                        alt={prog.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#160a2c] via-transparent to-transparent" />

                      {/* Tag */}
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold bg-purple-950/90 text-amber-300 border border-purple-700/50">
                        {prog.tag}
                      </span>

                      {/* Status indicator */}
                      <span
                        className={`absolute top-3 right-3 px-2 py-0.5 rounded-full text-[10px] font-bold flex items-center gap-1 ${
                          prog.isCustom
                            ? 'bg-emerald-600 text-white shadow'
                            : 'bg-black/70 text-slate-300 border border-white/20'
                        }`}
                      >
                        {prog.isCustom ? (
                          <>
                            <Check className="w-3 h-3" />
                            <span>
                              {currentLang === 'am'
                                ? 'ብጁ ፎቶ'
                                : currentLang === 'ar'
                                ? 'صورة مخصصة'
                                : 'Custom Image'}
                            </span>
                          </>
                        ) : (
                          <span>
                            {currentLang === 'am'
                              ? 'ነባሪ ፎቶ'
                              : currentLang === 'ar'
                              ? 'الصورة الافتراضية'
                              : 'Default Image'}
                          </span>
                        )}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="p-5 space-y-2">
                      <span className="text-[10px] font-bold text-pink-400 uppercase tracking-wider block">
                        {prog.category}
                      </span>
                      <h3 className="font-heading text-base font-bold text-white leading-snug">
                        {prog.title}
                      </h3>
                      <p className="text-[11px] text-slate-400 font-mono">
                        {prog.englishName}
                      </p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="p-5 pt-0 space-y-2">
                    {onChangeProgramImage && (
                      <button
                        type="button"
                        onClick={() => onChangeProgramImage(prog.key)}
                        className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-fuchsia-600 to-rose-600 hover:from-fuchsia-500 hover:to-rose-500 text-white font-bold text-xs shadow-md shadow-pink-950 flex items-center justify-center gap-2 cursor-pointer transition-all"
                      >
                        <Camera className="w-4 h-4" />
                        <span>
                          {currentLang === 'am'
                            ? 'ፎቶውን ከመሳሪያዎ ይቀይሩ'
                            : currentLang === 'ar'
                            ? 'تغيير الصورة من جهازك'
                            : 'Change Photo from Device'}
                        </span>
                      </button>
                    )}

                    {prog.isCustom && onResetProgramImage && (
                      <button
                        type="button"
                        onClick={() => onResetProgramImage(prog.key)}
                        className="w-full py-2 px-3 rounded-xl bg-purple-950/60 hover:bg-purple-900 border border-purple-800/60 text-slate-300 hover:text-white text-[11px] font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                      >
                        <RotateCcw className="w-3.5 h-3.5 text-amber-400" />
                        <span>
                          {currentLang === 'am'
                            ? 'ወደ ነባሪ ፎቶ መልስ'
                            : currentLang === 'ar'
                            ? 'استعادة الصورة الافتراضية'
                            : 'Reset to Default'}
                        </span>
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: DONATIONS LEDGER */}
        {activeTab === 'donations' && (
          <div className="mt-8 space-y-6 animate-in fade-in duration-200">
            {/* Filter Bar */}
            <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-[#15092a] p-4 rounded-2xl border border-purple-800/40">
              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search donor, email, receipt #..."
                  value={donationSearch}
                  onChange={(e) => setDonationSearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 rounded-xl bg-purple-950/60 border border-purple-800/50 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <select
                  value={donationMethodFilter}
                  onChange={(e) => setDonationMethodFilter(e.target.value)}
                  className="px-3 py-2 rounded-xl bg-purple-950/60 border border-purple-800/50 text-xs text-white focus:outline-none focus:border-amber-400"
                >
                  <option value="all">All Payment Methods</option>
                  <option value="card">Credit / Debit Card</option>
                  <option value="telebirr">Telebirr (Ethiopia)</option>
                  <option value="cbe_birr">CBE Birr</option>
                  <option value="paypal">PayPal</option>
                  <option value="bank_transfer">Direct Bank Transfer</option>
                </select>

                <button
                  onClick={exportDonationsCSV}
                  className="px-4 py-2 rounded-xl bg-purple-900/60 hover:bg-purple-800 text-slate-200 hover:text-white border border-purple-700/50 text-xs font-semibold flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export CSV</span>
                </button>
              </div>
            </div>

            {/* Table */}
            <div className="rounded-2xl bg-[#15092a] border border-purple-800/40 shadow-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-purple-950/80 text-slate-300 uppercase text-[10px] tracking-wider">
                    <tr>
                      <th className="py-3.5 px-4">Receipt #</th>
                      <th className="py-3.5 px-4">Date</th>
                      <th className="py-3.5 px-4">Donor Name</th>
                      <th className="py-3.5 px-4">Email</th>
                      <th className="py-3.5 px-4">Amount</th>
                      <th className="py-3.5 px-4">Method</th>
                      <th className="py-3.5 px-4">Program</th>
                      <th className="py-3.5 px-4">Type</th>
                      <th className="py-3.5 px-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-purple-900/30">
                    {filteredDonations.length === 0 ? (
                      <tr>
                        <td colSpan={9} className="py-8 text-center text-slate-400">
                          No matching donation records found.
                        </td>
                      </tr>
                    ) : (
                      filteredDonations.map((d) => (
                        <tr key={d.id} className="hover:bg-purple-950/40 transition-colors">
                          <td className="py-3.5 px-4 font-mono font-bold text-amber-300">
                            {d.receiptNumber}
                          </td>
                          <td className="py-3.5 px-4 text-slate-400">{d.date}</td>
                          <td className="py-3.5 px-4 font-semibold text-white">
                            {d.donorName}
                            {d.isAnonymous && (
                              <span className="ml-1.5 text-[9px] bg-purple-900/80 text-pink-300 px-1.5 py-0.5 rounded">
                                Anon
                              </span>
                            )}
                          </td>
                          <td className="py-3.5 px-4 text-slate-400">{d.donorEmail}</td>
                          <td className="py-3.5 px-4 font-bold text-emerald-400 font-heading text-sm">
                            {CURRENCY_SYMBOLS[d.currency]}
                            {d.amount.toLocaleString()} {d.currency}
                          </td>
                          <td className="py-3.5 px-4">
                            <span className="px-2 py-1 rounded bg-purple-950 border border-purple-800/60 uppercase text-[10px] font-semibold text-slate-300">
                              {d.paymentMethod.replace('_', ' ')}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-slate-300 max-w-[160px] truncate">
                            {d.targetProgram}
                          </td>
                          <td className="py-3.5 px-4 capitalize text-slate-400">
                            {d.frequency}
                          </td>
                          <td className="py-3.5 px-4">
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800">
                              {d.status.toUpperCase()}
                            </span>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: GALLERY ASSETS */}
        {activeTab === 'gallery' && (
          <div className="mt-8 space-y-6 animate-in fade-in duration-200">
            {/* Hidden File Input for Admin Direct Upload */}
            <input
              ref={adminFileInputRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => {
                handleAdminUploadFiles(e.target.files);
                if (e.target) e.target.value = '';
              }}
            />

            {/* Header & Upload Action */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#15092a] p-5 rounded-2xl border border-purple-800/40">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-heading text-xl font-bold text-white">
                    {currentLang === 'ar'
                      ? `إدارة وسائط الألبوم (${photos.length} صورة)`
                      : `Manage Gallery Media (${photos.length} Total)`}
                  </h3>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-950/80 text-emerald-300 border border-emerald-800">
                    {currentLang === 'ar' ? 'محفوظة على الخادم' : 'Saved on Server'}
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-1">
                  {currentLang === 'ar'
                    ? 'الصور المرفوعة تُحفظ على خادم الموقع وتظهر لكافة الزوار في الألبوم الرسمي.'
                    : 'Uploaded photos are stored permanently on the server and visible to all site visitors.'}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 self-start sm:self-auto">
                {photos.some((p) => p.isUserUploaded || p.imageUrl?.startsWith('/uploads/') || p.imageUrl?.startsWith('data:')) && (
                  <button
                    type="button"
                    onClick={() => {
                      if (window.confirm(
                        currentLang === 'ar'
                          ? 'هل أنت متأكد من حذف كافة الصور المحمّلة من الألبوم؟ سيتم الاحتفاظ بالصور الأساسية فقط.'
                          : 'Are you sure you want to delete all uploaded photos from the gallery? Default photos will remain intact.'
                      )) {
                        onDeleteAllUploadedPhotos?.();
                      }
                    }}
                    className="px-4 py-2.5 rounded-xl bg-red-950/80 hover:bg-red-900 border border-red-700/60 text-red-200 hover:text-white font-bold text-xs shadow-lg flex items-center justify-center gap-2 cursor-pointer transition-all"
                  >
                    <Trash2 className="w-4 h-4 text-red-400" />
                    <span>
                      {currentLang === 'ar'
                        ? 'حذف كل الصور المحمّلة'
                        : currentLang === 'am'
                        ? 'ሁሉንም የተጫኑ ፎቶዎች ሰርዝ'
                        : 'Delete All Uploaded Photos'}
                    </span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => adminFileInputRef.current?.click()}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-500 hover:to-rose-500 text-white font-bold text-xs shadow-lg shadow-pink-950 flex items-center justify-center gap-2 cursor-pointer transition-all"
                >
                  <Plus className="w-4 h-4" />
                  <span>
                    {currentLang === 'ar'
                      ? 'رفع صور جديدة للألبوم'
                      : currentLang === 'am'
                      ? 'አዳዲስ ፎቶዎችን ይጫኑ'
                      : 'Upload New Photos'}
                  </span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {photos.map((photo) => (
                <div
                  key={photo.id}
                  className="rounded-2xl bg-[#15092a] border border-purple-800/40 overflow-hidden shadow-xl relative group"
                >
                  <img
                    src={photo.imageUrl}
                    alt={photo.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4 space-y-1">
                    <span className="text-[10px] font-bold text-amber-300 uppercase">
                      {photo.category.replace('_', ' ')}
                    </span>
                    <h4 className="font-heading text-sm font-bold text-white truncate">
                      {photo.title}
                    </h4>
                    <p className="text-[11px] text-slate-400 line-clamp-2">
                      {photo.description}
                    </p>
                    <div className="pt-2 text-[10px] text-slate-500 flex justify-between">
                      <span>{photo.location}</span>
                      <span>{photo.date}</span>
                    </div>
                  </div>

                  <div className="absolute top-2 right-2 flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleStartAdminEditPhoto(photo)}
                      title={currentLang === 'ar' ? 'تعديل أو إعادة تسمية الصورة' : 'Edit or rename photo'}
                      className="p-2 rounded-xl bg-purple-950/90 text-amber-300 hover:bg-amber-400 hover:text-purple-950 border border-purple-700/60 cursor-pointer shadow transition-colors"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onDeletePhoto(photo.id)}
                      title="Delete photo"
                      className="p-2 rounded-xl bg-red-950/90 text-red-300 hover:bg-red-800 hover:text-white border border-red-700/60 cursor-pointer shadow transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB: CERTIFICATES & ACCREDITATIONS */}
        {activeTab === 'certificates' && (
          <div className="mt-8 space-y-6 animate-in fade-in duration-200">
            {/* Header & Actions */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl bg-[#160a2c] border border-purple-800/50 shadow-xl">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-amber-400" />
                  <h3 className="font-heading text-lg sm:text-xl font-bold text-white">
                    {currentLang === 'am'
                      ? 'የይፋዊ የምስክር ወረቀቶች አስተዳደር (ስለ እኛ)'
                      : currentLang === 'ar'
                      ? 'إدارة الشهادات والتراخيص الرسمية (باب من نحن)'
                      : 'Official Certificates & Accreditations (About Us)'}
                  </h3>
                </div>
                <p className="text-xs text-slate-300">
                  {currentLang === 'ar'
                    ? 'الشهادات تظهر للزوار في قسم "الشهادات والاعتمادات" في صفحة من نحن. فقط الإدارة تمتلك صلاحية الإضافة والحذف.'
                    : currentLang === 'am'
                    ? 'ምስክር ወረቀቶች በ"ስለ እኛ" ገጽ ላይ ለጎብኚዎች ይታያሉ። አስተዳዳሪው ብቻ የመጨመር እና የመሰረዝ ፈቃድ አለው።'
                    : 'Certificates appear for visitors under the "Certificates" section in the About Us page. Only administrators can add and delete.'}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="file"
                  ref={adminQuickCertRef}
                  accept="image/*"
                  onChange={(e) => handleAdminQuickUploadCert(e.target.files)}
                  className="hidden"
                />

                <button
                  type="button"
                  onClick={() => setIsAddCertModalOpen(true)}
                  className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-xs sm:text-sm flex items-center gap-2 cursor-pointer shadow-lg shadow-amber-500/20 transition-all"
                >
                  <Plus className="w-4 h-4" />
                  <span>
                    {currentLang === 'am'
                      ? 'አዲስ ምስክር ወረቀት አክል'
                      : currentLang === 'ar'
                      ? 'إضافة شهادة جديدة من الجهاز'
                      : 'Upload New Certificate'}
                  </span>
                </button>
              </div>
            </div>

            {/* Certificates List */}
            {certificates.length === 0 ? (
              <div className="p-12 text-center rounded-2xl bg-[#140826] border border-purple-900/40 space-y-4">
                <Award className="w-12 h-12 text-amber-400/40 mx-auto" />
                <h4 className="text-base font-bold text-white">
                  {currentLang === 'ar' ? 'لا توجد شهادات مسجلة حالياً' : 'No certificates uploaded yet'}
                </h4>
                <p className="text-xs text-slate-400 max-w-md mx-auto">
                  {currentLang === 'ar'
                    ? 'اضغط على زر إضافة شهادة جديدة لرفع صورة الشهادة الرسمية أو التراخيص الحكومية من جهاز الكمبيوتر.'
                    : 'Click "Upload New Certificate" to upload official license scans or certificates from your computer.'}
                </p>
                <button
                  type="button"
                  onClick={() => setIsAddCertModalOpen(true)}
                  className="px-4 py-2 rounded-xl bg-purple-900/80 hover:bg-purple-800 text-amber-300 text-xs font-semibold inline-flex items-center gap-2 cursor-pointer transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>{currentLang === 'ar' ? 'رفع شهادة الآن' : 'Upload certificate now'}</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {certificates.map((cert) => (
                  <div
                    key={cert.id}
                    className="rounded-2xl bg-[#15092a] border border-purple-800/40 overflow-hidden shadow-xl hover:border-amber-500/40 transition-all flex flex-col group"
                  >
                    {/* Thumbnail */}
                    <div
                      className="relative h-56 bg-slate-950/70 overflow-hidden cursor-pointer"
                      onClick={() => setSelectedPreviewCert(cert)}
                      title={currentLang === 'ar' ? 'انقر لتكبير الشهادة' : 'Click to view full certificate'}
                    >
                      <img
                        src={cert.imageUrl}
                        alt={cert.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60" />
                      
                      <div className="absolute top-3 left-3">
                        <span className="px-2.5 py-1 rounded-lg bg-slate-950/80 backdrop-blur-md text-amber-300 border border-amber-500/30 text-[11px] font-mono font-bold flex items-center gap-1.5">
                          <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                          {cert.registrationNumber || 'Reg. 7455'}
                        </span>
                      </div>

                      <div className="absolute bottom-3 right-3">
                        <span className="px-2.5 py-1 rounded-lg bg-purple-950/80 backdrop-blur-md text-slate-200 border border-purple-700/50 text-[10px] font-semibold flex items-center gap-1">
                          <Eye className="w-3 h-3 text-pink-400" />
                          {currentLang === 'ar' ? 'معاينة' : 'Enlarge'}
                        </span>
                      </div>
                    </div>

                    {/* Content Details */}
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <h4 className="font-heading text-base font-bold text-white group-hover:text-amber-300 transition-colors">
                          {cert.title}
                        </h4>
                        
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300">
                          <span className="px-2 py-0.5 rounded-md bg-purple-950/80 border border-purple-800 text-[11px] text-purple-200">
                            {cert.issuer}
                          </span>
                          {cert.issueDate && (
                            <span className="text-[11px] text-slate-400 flex items-center gap-1">
                              <Clock className="w-3 h-3 text-slate-500" />
                              {cert.issueDate}
                            </span>
                          )}
                        </div>

                        {cert.description && (
                          <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed">
                            {cert.description}
                          </p>
                        )}
                      </div>

                      {/* Actions */}
                      <div className="pt-3 border-t border-purple-900/40 flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => setSelectedPreviewCert(cert)}
                          className="text-xs text-amber-400 hover:text-amber-300 font-semibold flex items-center gap-1.5 cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>{currentLang === 'ar' ? 'عرض الشهادة' : 'View Full Image'}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setCertToDelete(cert)}
                          className="px-3 py-1.5 rounded-lg bg-rose-950/80 hover:bg-rose-900 text-rose-300 hover:text-white border border-rose-800/60 text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors"
                          title={currentLang === 'ar' ? 'حذف الشهادة' : 'Delete Certificate'}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>{currentLang === 'ar' ? 'حذف' : 'Delete'}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 4: CONTACT MESSAGES */}
        {activeTab === 'messages' && (
          <div className="mt-8 space-y-4 animate-in fade-in duration-200">
            <h3 className="font-heading text-xl font-bold text-white mb-4">
              Humanitarian Inquiries & Community Outreach ({messages.length})
            </h3>

            <div className="space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`p-6 rounded-2xl border transition-all ${
                    msg.status === 'new'
                      ? 'bg-[#1a0a33] border-pink-500/50 shadow-lg'
                      : 'bg-[#15092a] border-purple-800/40'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <span className="font-heading text-base font-bold text-white">
                        {msg.name}
                      </span>
                      <span className="text-xs text-slate-400 font-mono">
                        ({msg.email} {msg.phone ? `• ${msg.phone}` : ''})
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] uppercase font-bold bg-purple-900/80 text-amber-300 border border-purple-700">
                        {msg.purpose}
                      </span>
                      <span className="text-xs text-slate-400">{msg.date}</span>
                    </div>
                  </div>

                  <h4 className="text-sm font-semibold text-pink-300 mb-2">
                    Subject: {msg.subject}
                  </h4>

                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed bg-purple-950/40 p-3 rounded-xl border border-purple-900/40">
                    "{msg.message}"
                  </p>

                  <div className="mt-4 flex items-center justify-between pt-2 border-t border-purple-900/30">
                    <span className="text-[11px] text-slate-400">
                      Status:{' '}
                      <strong className={msg.status === 'new' ? 'text-pink-400' : 'text-emerald-400'}>
                        {msg.status.toUpperCase()}
                      </strong>
                    </span>

                    <div className="flex items-center gap-2">
                      {msg.status === 'new' ? (
                        <button
                          onClick={() => onUpdateMessageStatus(msg.id, 'read')}
                          className="px-3 py-1 rounded-lg bg-purple-900/70 hover:bg-purple-800 text-xs text-slate-200 cursor-pointer"
                        >
                          Mark as Read
                        </button>
                      ) : (
                        <span className="flex items-center gap-1 text-xs text-emerald-400">
                          <CheckCircle className="w-3.5 h-3.5" />
                          <span>Reviewed</span>
                        </span>
                      )}

                      <a
                        href={`mailto:${msg.email}?subject=Reply from Salem Canaan Charity: ${encodeURIComponent(msg.subject)}`}
                        className="px-3 py-1 rounded-lg bg-pink-600 hover:bg-pink-500 text-xs font-semibold text-white transition-colors"
                      >
                        Reply via Email
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: BANK & CREDENTIALS */}
        {activeTab === 'settings' && (
          <div className="mt-8 max-w-4xl space-y-6 animate-in fade-in duration-200">
            <div className="p-8 rounded-3xl bg-[#15092a] border border-purple-800/40 shadow-xl space-y-6">
              <div>
                <h3 className="font-heading text-xl font-bold text-white">
                  Official Organization Banking & Mobile Gateway
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Active accounts configured for direct bank transfers and Telebirr in Ethiopia.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-4 rounded-xl bg-purple-950/50 border border-purple-800/50 space-y-2">
                  <span className="text-[10px] uppercase tracking-wider text-amber-300 font-bold block">
                    Commercial Bank of Ethiopia (CBE)
                  </span>
                  <div>Account Name: <strong className="text-white block">{BANK_DETAILS.accountName}</strong></div>
                  <div>Account Number: <strong className="text-white font-mono block text-sm">{BANK_DETAILS.accountNumber}</strong></div>
                  <div>SWIFT Code: <strong className="text-white font-mono block">{BANK_DETAILS.swiftCode}</strong></div>
                  <div>Branch: <strong className="text-white block">{BANK_DETAILS.branch}</strong></div>
                </div>

                <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-800/50 space-y-2">
                  <span className="text-[10px] uppercase tracking-wider text-emerald-300 font-bold block">
                    Ethiopian Mobile Money Gateway
                  </span>
                  <div>Telebirr Merchant Code: <strong className="text-white font-mono block text-sm">{BANK_DETAILS.telebirrMerchant}</strong></div>
                  <div>Official Phone Number: <strong className="text-white font-mono block">{BANK_DETAILS.telebirrPhone}</strong></div>
                  <div>CBE Birr Account: <strong className="text-white font-mono block">{BANK_DETAILS.cbeBirrAccount}</strong></div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-purple-950/30 border border-purple-900/50 text-xs text-slate-300 flex items-center gap-3">
                <Sparkles className="w-5 h-5 text-amber-400 shrink-0" />
                <span>
                  All transactions entered online generate cryptographic receipt numbers prefixed with{' '}
                  <code className="text-pink-300 font-mono">SC-2026-XXXX</code> for annual tax and audit compliance.
                </span>
              </div>

              {/* Official Organization Emblem Card */}
              <div className="p-6 rounded-2xl bg-gradient-to-r from-purple-950/70 via-[#190831] to-purple-950/70 border border-purple-700/50 space-y-4">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-5">
                  <div className="space-y-1 text-center sm:text-left">
                    <span className="text-[10px] uppercase tracking-wider text-amber-300 font-bold block">
                      {currentLang === 'ar' ? 'الشعار الرسمي المعتمد للمنظمة' : 'Official Registered Emblem'}
                    </span>
                    <h4 className="text-white font-bold text-base">
                      {currentLang === 'ar' ? 'شعار منظمة سالم كنعان (طبق الأصل)' : 'Salem Canaan Official 3D Emblem'}
                    </h4>
                    <p className="text-slate-300 text-xs max-w-lg leading-relaxed">
                      {currentLang === 'ar'
                        ? 'هذا هو الشعار الرسمي المعتمد للمنظمة المعروض في كافة صفحات الموقع طبق الأصل. يمكنك أيضاً رفع ملف الشعار الأصلي (logo1.jpeg) لحفظه مباشرة.'
                        : 'Official registered emblem displayed across all pages. You can also upload your exact logo1.jpeg file directly.'}
                    </p>
                  </div>

                  <div className="shrink-0 transition-transform duration-300 hover:scale-105">
                    <Logo variant="icon-only" size="lg" />
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-purple-800/40">
                  <label className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-700 to-pink-600 hover:from-purple-600 hover:to-pink-500 text-white text-xs font-bold cursor-pointer transition-all flex items-center gap-2 shadow-lg hover:shadow-purple-700/50">
                    <UploadCloud className="w-4 h-4" />
                    <span>
                      {currentLang === 'ar' ? 'رفع ملف الشعار الأصلي (Upload logo1.jpeg)' : 'Upload Official Logo File'}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleLogoUpload}
                    />
                  </label>

                  {logoUploadStatus && (
                    <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1.5 bg-emerald-950/60 px-3 py-1.5 rounded-lg border border-emerald-800/50">
                      <Check className="w-4 h-4 text-emerald-400" />
                      <span>{logoUploadStatus}</span>
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: SITE CONTENT & NUMBERS (تعديل على الارقام والكلمات والمقاطع الكتابيه) */}
        {activeTab === 'content' && (
          <div className="mt-8 space-y-6 animate-in fade-in duration-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#15092a] p-5 rounded-2xl border border-purple-800/40">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-heading text-xl font-bold text-white">
                    {currentLang === 'ar'
                      ? 'لوحة إدارة وتعديل نصوص وأرقام الموقع'
                      : currentLang === 'am'
                      ? 'የድረ-ገጽ ጽሑፎችንና ቁጥሮችን የማስተካከያ ክፍል'
                      : 'Site Texts, Metrics & Financial Data Editor'}
                  </h3>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-400/20 text-amber-300 border border-amber-400/30">
                    {currentLang === 'ar' ? 'صلاحيات المدير الكاملة' : 'Admin CRUD Access'}
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-1">
                  {currentLang === 'ar'
                    ? 'من هنا يمكنك تعديل كافة الأرقام والإحصائيات، الحسابات البنكية، والمقاطع الكتابية والنصوص في كامل الموقع بنقرة واحدة.'
                    : 'Edit key impact numbers, bank details, and editorial texts across the entire website instantly.'}
                </p>
              </div>

              {contentSaveStatus && (
                <div className="px-4 py-2 rounded-xl bg-emerald-950/70 border border-emerald-700/60 text-emerald-300 text-xs font-semibold flex items-center gap-2 shadow-lg">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>{contentSaveStatus}</span>
                </div>
              )}
            </div>

            <form onSubmit={handleSaveSiteContent} className="space-y-6">
              {/* SECTION 1: KEY IMPACT METRICS & NUMBERS */}
              <div className="p-6 rounded-2xl bg-[#140827] border border-purple-800/40 shadow-xl space-y-4">
                <div className="flex items-center gap-2.5 border-b border-purple-800/40 pb-3">
                  <div className="p-2 rounded-xl bg-amber-400/10 text-amber-400 border border-amber-400/20">
                    <Hash className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-heading text-base font-bold text-white">
                      {currentLang === 'ar' ? '1. إحصائيات وأرقام الأثر الإنساني الرئيسية' : '1. Core Impact Numbers & Metrics'}
                    </h4>
                    <p className="text-xs text-slate-400">
                      {currentLang === 'ar'
                        ? 'الأرقام الظاهرة في الواجهة الرئيسية (Hero) وقسم الإنجازات'
                        : 'Displayed prominently on the Hero and statistics widgets'}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      {currentLang === 'ar' ? 'عدد الأمهات المكفولات' : 'Mothers Supported'}
                    </label>
                    <input
                      type="text"
                      value={contentFormData.mothersCount ?? ''}
                      onChange={(e) => setContentFormData({ ...contentFormData, mothersCount: e.target.value })}
                      placeholder="150"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-purple-950/60 border border-purple-800/60 text-white font-mono font-bold text-sm focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      {currentLang === 'ar' ? 'عدد الأطفال والأيتام' : 'Children & Orphans'}
                    </label>
                    <input
                      type="text"
                      value={contentFormData.childrenCount ?? ''}
                      onChange={(e) => setContentFormData({ ...contentFormData, childrenCount: e.target.value })}
                      placeholder="318"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-purple-950/60 border border-purple-800/60 text-white font-mono font-bold text-sm focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      {currentLang === 'ar' ? 'منح ومقاعد التعليم' : 'Educational Scholarships'}
                    </label>
                    <input
                      type="text"
                      value={contentFormData.educationCount ?? ''}
                      onChange={(e) => setContentFormData({ ...contentFormData, educationCount: e.target.value })}
                      placeholder="38"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-purple-950/60 border border-purple-800/60 text-white font-mono font-bold text-sm focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      {currentLang === 'ar' ? 'رقم السجل والترخيص الرسمي' : 'Official NGO Reg Number'}
                    </label>
                    <input
                      type="text"
                      value={contentFormData.regNumber ?? ''}
                      onChange={(e) => setContentFormData({ ...contentFormData, regNumber: e.target.value })}
                      placeholder="Reg. 7455"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-purple-950/60 border border-purple-800/60 text-white font-mono font-bold text-sm focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>
              </div>

              {/* SECTION 2: BANK ACCOUNTS & FINANCIAL CREDENTIALS */}
              <div className="p-6 rounded-2xl bg-[#140827] border border-purple-800/40 shadow-xl space-y-4">
                <div className="flex items-center gap-2.5 border-b border-purple-800/40 pb-3">
                  <div className="p-2 rounded-xl bg-pink-500/10 text-pink-400 border border-pink-500/20">
                    <Building className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-heading text-base font-bold text-white">
                      {currentLang === 'ar' ? '2. بيانات الحساب البنكي ووسائل الدفع الرسمية' : '2. Bank & Wire Transfer Credentials'}
                    </h4>
                    <p className="text-xs text-slate-400">
                      {currentLang === 'ar'
                        ? 'تحديث رقم الحساب (CBE) وأرقام Telebirr الرسمية في صفحة التبرع ونافذة الدفع'
                        : 'Updated across all donation checkout and wire transfer instructions'}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      {currentLang === 'ar' ? 'اسم البنك' : 'Bank Name'}
                    </label>
                    <input
                      type="text"
                      value={contentFormData.bankName ?? ''}
                      onChange={(e) => setContentFormData({ ...contentFormData, bankName: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-purple-950/60 border border-purple-800/60 text-white text-xs sm:text-sm focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      {currentLang === 'ar' ? 'اسم صاحب الحساب' : 'Account Name'}
                    </label>
                    <input
                      type="text"
                      value={contentFormData.accountName ?? ''}
                      onChange={(e) => setContentFormData({ ...contentFormData, accountName: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-purple-950/60 border border-purple-800/60 text-white text-xs sm:text-sm focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-amber-300 mb-1.5">
                      {currentLang === 'ar' ? 'رقم الحساب البنكي (CBE Account)' : 'Bank Account Number'}
                    </label>
                    <input
                      type="text"
                      value={contentFormData.accountNumber ?? ''}
                      onChange={(e) => setContentFormData({ ...contentFormData, accountNumber: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-purple-950/90 border-2 border-amber-400/80 text-amber-200 font-mono font-bold text-sm tracking-wider focus:outline-none focus:border-amber-300 shadow-inner"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      SWIFT / BIC Code
                    </label>
                    <input
                      type="text"
                      value={contentFormData.swiftCode ?? ''}
                      onChange={(e) => setContentFormData({ ...contentFormData, swiftCode: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-purple-950/60 border border-purple-800/60 text-white font-mono text-xs sm:text-sm focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      {currentLang === 'ar' ? 'الفرع' : 'Branch'}
                    </label>
                    <input
                      type="text"
                      value={contentFormData.branch ?? ''}
                      onChange={(e) => setContentFormData({ ...contentFormData, branch: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-purple-950/60 border border-purple-800/60 text-white text-xs sm:text-sm focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Telebirr Merchant Code
                    </label>
                    <input
                      type="text"
                      value={contentFormData.telebirrMerchant ?? ''}
                      onChange={(e) => setContentFormData({ ...contentFormData, telebirrMerchant: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-purple-950/60 border border-purple-800/60 text-white font-mono text-xs sm:text-sm focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Telebirr Official Phone
                    </label>
                    <input
                      type="text"
                      value={contentFormData.telebirrPhone ?? ''}
                      onChange={(e) => setContentFormData({ ...contentFormData, telebirrPhone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-purple-950/60 border border-purple-800/60 text-white font-mono text-xs sm:text-sm focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      CBE Birr Mobile Account
                    </label>
                    <input
                      type="text"
                      value={contentFormData.cbeBirrAccount ?? ''}
                      onChange={(e) => setContentFormData({ ...contentFormData, cbeBirrAccount: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-purple-950/60 border border-purple-800/60 text-white font-mono text-xs sm:text-sm focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>
              </div>

              {/* SECTION 3: EDITORIAL HEADLINES & TEXTS */}
              <div className="p-6 rounded-2xl bg-[#140827] border border-purple-800/40 shadow-xl space-y-4">
                <div className="flex items-center gap-2.5 border-b border-purple-800/40 pb-3">
                  <div className="p-2 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/20">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-heading text-base font-bold text-white">
                      {currentLang === 'ar' ? '3. المقاطع والعبارات النصية للموقع' : '3. Editorial Headlines & Text Sections'}
                    </h4>
                    <p className="text-xs text-slate-400">
                      {currentLang === 'ar'
                        ? 'تعديل شعار المنظمة (Motto)، الوصف التعريفي، ومقدمة رسالة المنظمة'
                        : 'Customise high-level messaging, motto, tagline, and organizational narrative'}
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      {currentLang === 'ar' ? 'شعار المنظمة (Motto / Shiar)' : 'Organization Motto'}
                    </label>
                    <input
                      type="text"
                      value={contentFormData.motto ?? ''}
                      onChange={(e) => setContentFormData({ ...contentFormData, motto: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-purple-950/60 border border-purple-800/60 text-white text-xs sm:text-sm focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      {currentLang === 'ar' ? 'الوصف التعريفي المختصر (Tagline)' : 'Tagline / Short Summary'}
                    </label>
                    <textarea
                      rows={2}
                      value={contentFormData.tagline ?? ''}
                      onChange={(e) => setContentFormData({ ...contentFormData, tagline: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-purple-950/60 border border-purple-800/60 text-white text-xs sm:text-sm focus:outline-none focus:border-amber-400 resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      {currentLang === 'ar' ? 'مقدمة الترحيب ورسالة المنظمة (Welcome Intro)' : 'Welcome Intro Paragraph'}
                    </label>
                    <textarea
                      rows={3}
                      value={contentFormData.welcomeIntro ?? ''}
                      onChange={(e) => setContentFormData({ ...contentFormData, welcomeIntro: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-purple-950/60 border border-purple-800/60 text-white text-xs sm:text-sm focus:outline-none focus:border-amber-400 resize-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                        {currentLang === 'ar' ? 'رسالة المنظمة (Mission)' : 'Mission Statement'}
                      </label>
                      <textarea
                        rows={3}
                        value={contentFormData.aboutMission ?? ''}
                        onChange={(e) => setContentFormData({ ...contentFormData, aboutMission: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-purple-950/60 border border-purple-800/60 text-white text-xs sm:text-sm focus:outline-none focus:border-amber-400 resize-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                        {currentLang === 'ar' ? 'رؤية المنظمة (Vision)' : 'Vision Statement'}
                      </label>
                      <textarea
                        rows={3}
                        value={contentFormData.aboutVision ?? ''}
                        onChange={(e) => setContentFormData({ ...contentFormData, aboutVision: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-purple-950/60 border border-purple-800/60 text-white text-xs sm:text-sm focus:outline-none focus:border-amber-400 resize-none"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* SAVE BUTTON BAR */}
              <div className="flex items-center justify-between p-4 rounded-2xl bg-gradient-to-r from-purple-950 to-[#1e0a36] border border-purple-700/60 shadow-xl">
                <div className="text-xs text-slate-400 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>
                    {currentLang === 'ar'
                      ? 'يتم تطبيق وحفظ كافة التعديلات على الخادم فوراً'
                      : 'Changes are written to server persistent storage'}
                  </span>
                </div>

                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 via-pink-600 to-rose-600 hover:brightness-110 text-white font-bold text-xs sm:text-sm shadow-xl flex items-center gap-2 cursor-pointer transition-all"
                >
                  <Save className="w-4 h-4" />
                  <span>
                    {currentLang === 'ar'
                      ? 'حفظ وتطبيق التعديلات على الموقع'
                      : 'Save & Deploy Content Updates'}
                  </span>
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Modal: Admin Edit / Rename Photo */}
        {adminEditingPhoto && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <div className="relative w-full max-w-lg bg-[#15092a] border border-purple-700/60 rounded-3xl p-6 sm:p-8 shadow-2xl animate-in fade-in">
              <div className="flex justify-between items-center mb-4 border-b border-purple-800/40 pb-3">
                <div className="flex items-center gap-2">
                  <Edit3 className="w-5 h-5 text-amber-400" />
                  <h3 className="font-heading text-lg font-bold text-white">
                    {currentLang === 'ar' ? 'تعديل بيانات وتسمية الصورة' : 'Edit & Rename Photo'}
                  </h3>
                </div>
                <button
                  onClick={() => setAdminEditingPhoto(null)}
                  className="p-1 rounded text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mb-4 flex items-center gap-3 p-3 rounded-2xl bg-purple-950/60 border border-purple-800/50">
                <img
                  src={adminEditingPhoto.imageUrl}
                  alt={adminEditingPhoto.title}
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 rounded-xl object-cover"
                />
                <div className="text-xs">
                  <span className="text-amber-300 font-semibold block">{adminEditingPhoto.category.toUpperCase()}</span>
                  <span className="text-slate-300 truncate max-w-xs block font-bold">{adminEditingPhoto.title}</span>
                  <span className="text-slate-500 block">{adminEditingPhoto.location}</span>
                </div>
              </div>

              <form onSubmit={handleSaveAdminEditPhoto} className="space-y-4 text-xs sm:text-sm">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">
                    {currentLang === 'ar' ? 'عنوان الصورة الجديد' : 'Photo Title'}
                  </label>
                  <input
                    type="text"
                    required
                    value={adminEditTitle}
                    onChange={(e) => setAdminEditTitle(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-purple-950/60 border border-purple-800/60 text-white text-xs sm:text-sm focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-300 font-semibold mb-1">
                      {currentLang === 'ar' ? 'التصنيف' : 'Category'}
                    </label>
                    <select
                      value={adminEditCategory}
                      onChange={(e) => setAdminEditCategory(e.target.value as any)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-purple-950/60 border border-purple-800/60 text-white text-xs sm:text-sm focus:outline-none focus:border-amber-400"
                    >
                      <option value="food_aid">Food Aid & Nutrition</option>
                      <option value="maternal">Maternal Empowerment</option>
                      <option value="education">Child Welfare & Education</option>
                      <option value="community">Community Gathering</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-300 font-semibold mb-1">
                      {currentLang === 'ar' ? 'الموقع الجغرافي' : 'Location'}
                    </label>
                    <input
                      type="text"
                      value={adminEditLocation}
                      onChange={(e) => setAdminEditLocation(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-purple-950/60 border border-purple-800/60 text-white text-xs sm:text-sm focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">
                    {currentLang === 'ar' ? 'الوصف والتفاصيل الميدانية' : 'Description'}
                  </label>
                  <textarea
                    rows={3}
                    value={adminEditDescription}
                    onChange={(e) => setAdminEditDescription(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-purple-950/60 border border-purple-800/60 text-white text-xs sm:text-sm focus:outline-none focus:border-amber-400 resize-none"
                  />
                </div>

                <div className="pt-2 flex justify-end gap-3 border-t border-purple-800/40">
                  <button
                    type="button"
                    onClick={() => setAdminEditingPhoto(null)}
                    className="px-4 py-2 rounded-xl text-slate-400 hover:text-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-pink-600 hover:brightness-110 text-white font-bold cursor-pointer flex items-center gap-1.5 shadow-lg"
                  >
                    <Check className="w-4 h-4" />
                    <span>{currentLang === 'ar' ? 'حفظ التعديل' : 'Save Changes'}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Modal: Record Offline Donation */}
        {isAddDonationOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <div className="relative w-full max-w-md bg-[#15092a] border border-purple-700/60 rounded-3xl p-6 shadow-2xl animate-in fade-in">
              <div className="flex justify-between items-center mb-4 border-b border-purple-800/40 pb-3">
                <h3 className="font-heading text-lg font-bold text-white">
                  Record Offline Donation
                </h3>
                <button
                  onClick={() => setIsAddDonationOpen(false)}
                  className="p-1 rounded text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleCreateManualDonation} className="space-y-4 text-xs">
                <div>
                  <label className="block text-slate-300 mb-1">Donor Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Samuel Bekele"
                    value={manualDonor}
                    onChange={(e) => setManualDonor(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-purple-950/60 border border-purple-800/60 text-white text-xs focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-300 mb-1">Amount *</label>
                    <input
                      type="number"
                      required
                      min="1"
                      placeholder="e.g. 500"
                      value={manualAmount}
                      onChange={(e) => setManualAmount(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-purple-950/60 border border-purple-800/60 text-white text-xs focus:outline-none focus:border-amber-400"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-300 mb-1">Currency</label>
                    <select
                      value={manualCurrency}
                      onChange={(e) => setManualCurrency(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-purple-950/60 border border-purple-800/60 text-white text-xs focus:outline-none focus:border-amber-400"
                    >
                      <option value="USD">USD ($)</option>
                      <option value="ETB">ETB (Birr)</option>
                      <option value="EUR">EUR (€)</option>
                      <option value="GBP">GBP (£)</option>
                      <option value="SAR">SAR (ر.س)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-slate-300 mb-1">Payment Method</label>
                  <select
                    value={manualMethod}
                    onChange={(e) => setManualMethod(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl bg-purple-950/60 border border-purple-800/60 text-white text-xs focus:outline-none focus:border-amber-400"
                  >
                    <option value="telebirr">Telebirr (Ethiopian Mobile)</option>
                    <option value="cbe_birr">CBE Birr</option>
                    <option value="bank_transfer">Direct Bank Transfer</option>
                    <option value="card">Card / Terminal</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 mb-1">Program</label>
                  <select
                    value={manualProgram}
                    onChange={(e) => setManualProgram(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-purple-950/60 border border-purple-800/60 text-white text-xs focus:outline-none focus:border-amber-400"
                  >
                    <option value="Where Needed Most">Where Needed Most</option>
                    <option value="Community Food Aid & Support">Community Food Aid & Support</option>
                    <option value="Maternal Support & Empowerment">Maternal Support & Empowerment</option>
                    <option value="Child Welfare & Educational Care">Child Welfare & Educational Care</option>
                  </select>
                </div>

                <div className="pt-2 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setIsAddDonationOpen(false)}
                    className="px-4 py-2 rounded-xl text-slate-400 hover:text-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-gradient-to-r from-fuchsia-600 to-rose-600 text-white font-bold cursor-pointer"
                  >
                    Save Record
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* MODAL: ADD CERTIFICATE */}
        {isAddCertModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
            <div className="bg-[#170b2e] border border-amber-500/40 w-full max-w-xl rounded-3xl p-6 shadow-2xl space-y-5 animate-in fade-in zoom-in-95 duration-200">
              <div className="flex items-center justify-between border-b border-purple-800/40 pb-4">
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-amber-400" />
                  <h3 className="font-heading text-lg font-bold text-white">
                    {currentLang === 'am'
                      ? 'አዲስ ይፋዊ የምስክር ወረቀት ስቀል'
                      : currentLang === 'ar'
                      ? 'إضافة شهادة أو ترخيص رسمي جديد'
                      : 'Upload New Official Certificate'}
                  </h3>
                </div>
                <button
                  onClick={() => setIsAddCertModalOpen(false)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-purple-900/50 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleAdminCreateCert} className="space-y-4 text-xs">
                {/* File Upload Zone */}
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">
                    {currentLang === 'ar' ? 'صورة الشهادة من الكمبيوتر *' : 'Certificate Image from Computer *'}
                  </label>
                  <input
                    type="file"
                    ref={adminCertFileRef}
                    accept="image/*"
                    onChange={(e) => {
                      if (e.target.files && e.target.files[0]) {
                        handleAdminCertFileSelect(e.target.files[0]);
                      }
                    }}
                    className="hidden"
                  />
                  {adminCertImage ? (
                    <div className="relative rounded-2xl overflow-hidden border border-amber-500/40 bg-slate-950/80 p-2 group">
                      <img
                        src={adminCertImage}
                        alt="Preview"
                        className="w-full h-44 object-contain rounded-xl"
                      />
                      <button
                        type="button"
                        onClick={() => adminCertFileRef.current?.click()}
                        className="absolute bottom-4 right-4 px-3 py-1.5 rounded-lg bg-purple-950/90 hover:bg-purple-900 text-amber-300 border border-purple-700/60 text-xs font-semibold cursor-pointer shadow"
                      >
                        {currentLang === 'ar' ? 'تغيير الصورة' : 'Change Image'}
                      </button>
                    </div>
                  ) : (
                    <div
                      onClick={() => adminCertFileRef.current?.click()}
                      className="border-2 border-dashed border-purple-700/60 hover:border-amber-400/80 rounded-2xl p-6 text-center cursor-pointer transition-all bg-purple-950/30 hover:bg-purple-950/50 flex flex-col items-center justify-center gap-2"
                    >
                      <Upload className="w-8 h-8 text-amber-400" />
                      <p className="font-semibold text-slate-200">
                        {currentLang === 'ar'
                          ? 'انقر لاختيار ملف الشهادة من جهازك (JPG, PNG)'
                          : 'Click to select certificate image (JPG, PNG)'}
                      </p>
                      <p className="text-[11px] text-slate-400">
                        {currentLang === 'ar'
                          ? 'يمكنك سحب وإفلات أو تصفح الملفات'
                          : 'Drag and drop or browse files'}
                      </p>
                    </div>
                  )}
                </div>

                {/* Title */}
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">
                    {currentLang === 'ar' ? 'عنوان أو اسم الشهادة *' : 'Certificate Title *'}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={
                      currentLang === 'ar'
                        ? 'مثال: شهادة تجديد الترخيص الرسمي'
                        : 'e.g. Official NGO Registration Certificate'
                    }
                    value={adminCertTitle}
                    onChange={(e) => setAdminCertTitle(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-purple-950/60 border border-purple-800/60 text-white text-xs focus:outline-none focus:border-amber-400"
                  />
                </div>

                {/* 2-column details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-300 font-semibold mb-1">
                      {currentLang === 'ar' ? 'الجهة المصدرة' : 'Issuing Authority'}
                    </label>
                    <input
                      type="text"
                      placeholder={
                        currentLang === 'ar'
                          ? 'هيئة منظمات المجتمع المدني'
                          : 'Civil Society Organizations Authority'
                      }
                      value={adminCertIssuer}
                      onChange={(e) => setAdminCertIssuer(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl bg-purple-950/60 border border-purple-800/60 text-white text-xs focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-300 font-semibold mb-1">
                      {currentLang === 'ar' ? 'رقم التسجيل / القيد' : 'Registration Number'}
                    </label>
                    <input
                      type="text"
                      placeholder="Reg. No. 7455"
                      value={adminCertReg}
                      onChange={(e) => setAdminCertReg(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl bg-purple-950/60 border border-purple-800/60 text-white text-xs focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">
                    {currentLang === 'ar' ? 'سنة أو تاريخ الإصدار' : 'Issue Date / Year'}
                  </label>
                  <input
                    type="text"
                    placeholder="2024"
                    value={adminCertDate}
                    onChange={(e) => setAdminCertDate(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-purple-950/60 border border-purple-800/60 text-white text-xs focus:outline-none focus:border-amber-400"
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">
                    {currentLang === 'ar' ? 'وصف أو ملاحظات الشهادة' : 'Description / Notes'}
                  </label>
                  <textarea
                    rows={2}
                    placeholder={
                      currentLang === 'ar'
                        ? 'تفاصيل توثيقية إضافية تظهر مع الشهادة...'
                        : 'Official notes or scope of this accreditation...'
                    }
                    value={adminCertDesc}
                    onChange={(e) => setAdminCertDesc(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-purple-950/60 border border-purple-800/60 text-white text-xs focus:outline-none focus:border-amber-400"
                  />
                </div>

                {/* Buttons */}
                <div className="pt-2 flex justify-end gap-2 border-t border-purple-900/40">
                  <button
                    type="button"
                    onClick={() => setIsAddCertModalOpen(false)}
                    className="px-4 py-2.5 rounded-xl text-slate-400 hover:text-white cursor-pointer"
                  >
                    {currentLang === 'ar' ? 'إلغاء' : 'Cancel'}
                  </button>
                  <button
                    type="submit"
                    disabled={!adminCertImage || !adminCertTitle.trim()}
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 disabled:opacity-50 text-slate-950 font-bold text-xs cursor-pointer shadow-lg transition-all"
                  >
                    {currentLang === 'ar' ? 'حفظ ونشر الشهادة' : 'Save & Publish Certificate'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* MODAL: PREVIEW CERTIFICATE LIGHTBOX */}
        {selectedPreviewCert && (
          <div
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer"
            onClick={() => setSelectedPreviewCert(null)}
          >
            <div
              className="relative max-w-4xl w-full bg-[#130626] border border-amber-500/40 rounded-3xl overflow-hidden shadow-2xl p-4 sm:p-6 cursor-default"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between pb-3 border-b border-purple-900/50 mb-4">
                <div>
                  <h3 className="font-heading text-lg font-bold text-white">
                    {selectedPreviewCert.title}
                  </h3>
                  <p className="text-xs text-amber-300">
                    {selectedPreviewCert.issuer} • {selectedPreviewCert.registrationNumber}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedPreviewCert(null)}
                  className="p-2 rounded-xl bg-purple-950/80 hover:bg-purple-900 text-slate-300 hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="max-h-[70vh] overflow-auto flex items-center justify-center rounded-2xl bg-slate-950 p-2">
                <img
                  src={selectedPreviewCert.imageUrl}
                  alt={selectedPreviewCert.title}
                  referrerPolicy="no-referrer"
                  className="max-h-[65vh] w-auto object-contain rounded-xl"
                />
              </div>

              {selectedPreviewCert.description && (
                <p className="text-xs text-slate-300 mt-4 leading-relaxed bg-purple-950/40 p-3 rounded-xl border border-purple-900/40">
                  {selectedPreviewCert.description}
                </p>
              )}
            </div>
          </div>
        )}

        {/* MODAL: DELETE CONFIRMATION */}
        {certToDelete && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
            <div className="bg-[#180a2b] border border-rose-500/40 w-full max-w-md rounded-3xl p-6 shadow-2xl space-y-4 animate-in fade-in zoom-in-95 duration-200">
              <div className="flex items-center gap-3 text-rose-400">
                <div className="p-3 rounded-2xl bg-rose-950/80 border border-rose-800/60">
                  <Trash2 className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-heading text-base font-bold text-white">
                    {currentLang === 'ar' ? 'تأكيد حذف الشهادة' : 'Confirm Certificate Deletion'}
                  </h4>
                  <p className="text-xs text-rose-300/80">
                    {currentLang === 'ar' ? 'هذا الإجراء نهائي ولا يمكن التراجع عنه' : 'This action cannot be undone'}
                  </p>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-purple-950/40 border border-purple-900/50 text-xs text-slate-200 space-y-1">
                <p className="font-bold text-white">{certToDelete.title}</p>
                <p className="text-slate-400">{certToDelete.issuer} • {certToDelete.registrationNumber}</p>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setCertToDelete(null)}
                  className="px-4 py-2 rounded-xl text-slate-400 hover:text-white text-xs font-semibold cursor-pointer"
                >
                  {currentLang === 'ar' ? 'إلغاء' : 'Cancel'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (onDeleteCertificate) {
                      onDeleteCertificate(certToDelete.id);
                    }
                    setCertToDelete(null);
                  }}
                  className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold cursor-pointer shadow transition-colors"
                >
                  {currentLang === 'ar' ? 'نعم، احذف الشهادة' : 'Yes, Delete Certificate'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
