import React, { useState, useRef } from 'react';
import { Language, CertificateItem } from '../types';
import {
  Award,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  Building2,
  Plus,
  Trash2,
  Maximize2,
  X,
  Upload,
  FileText,
  Eye,
  Download,
  AlertTriangle,
} from 'lucide-react';

interface CertificateSectionProps {
  currentLang: Language;
  certificates: CertificateItem[];
  isAdmin: boolean;
  onAddCertificate?: (cert: CertificateItem) => void;
  onDeleteCertificate?: (id: string) => void;
}

export const CertificateSection: React.FC<CertificateSectionProps> = ({
  currentLang,
  certificates,
  isAdmin,
  onAddCertificate,
  onDeleteCertificate,
}) => {
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [certToDelete, setCertToDelete] = useState<CertificateItem | null>(null);

  // Form state
  const [title, setTitle] = useState('');
  const [issuer, setIssuer] = useState('');
  const [issueDate, setIssueDate] = useState('');
  const [regNumber, setRegNumber] = useState('');
  const [description, setDescription] = useState('');
  const [imageDataUrl, setImageDataUrl] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const quickInputRef = useRef<HTMLInputElement>(null);

  const isRtl = currentLang === 'ar';

  const t = {
    badge:
      currentLang === 'ar'
        ? 'الشهادات والاعتمادات الرسمية'
        : currentLang === 'am'
        ? 'ኦፊሴላዊ ምስክር ወረቀቶች እና ፍቃዶች'
        : 'Official Certificates & Accreditations',
    title:
      currentLang === 'ar'
        ? 'الشهادات والتراخيص القانونية'
        : currentLang === 'am'
        ? 'ህጋዊ የምስክር ወረቀቶች እና የብቃት ማረጋገጫዎች'
        : 'Official Certificates & Legal Accreditations',
    subtitle:
      currentLang === 'ar'
        ? 'وثائق التسجيل والاعتماد الحكومي لمنظمة سالم كنعان الخيرية بموجب ترخيص رقم 7455 الصادر عن هيئة منظمات المجتمع المدني الإثيوبية.'
        : currentLang === 'am'
        ? 'የሳሌም ከነዓን የበጎ አድራጎት ድርጅት ህጋዊ የኢትዮጵያ ሲቪል ማህበረሰብ ድርጅቶች ባለስልጣን ምዝገባ ቁጥር 7455 ሰነዶች።'
        : 'Official legal registration and governmental certifications authorizing Salem Canaan Charity Organization under Reg. No. 7455 from the Authority for Civil Society Organizations (ACSO).',
    addBtn:
      currentLang === 'ar'
        ? 'إضافة شهادة جديدة'
        : currentLang === 'am'
        ? 'አዲስ ምስክር ወረቀት ጨምር'
        : 'Add New Certificate',
    uploadPrompt:
      currentLang === 'ar'
        ? 'سحب وإفلات صورة الشهادة هنا، أو استعراض من جهازك'
        : currentLang === 'am'
        ? 'የምስክር ወረቀት ፎቶ እዚህ ይጎትቱ ወይም ይምረጡ'
        : 'Drag and drop certificate photo here, or browse computer',
    viewFull:
      currentLang === 'ar'
        ? 'معاينة الشهادة بدقة كاملة'
        : currentLang === 'am'
        ? 'ሙሉ ምስል ይመልከቱ'
        : 'View Full Certificate',
    deleteBtn:
      currentLang === 'ar' ? 'حذف الشهادة' : currentLang === 'am' ? 'ሰርዝ' : 'Delete',
    confirmDeleteTitle:
      currentLang === 'ar'
        ? 'تأكيد حذف الشهادة'
        : currentLang === 'am'
        ? 'ምስክር ወረቀቱን መሰረዝ ያረጋግጡ'
        : 'Confirm Certificate Deletion',
    confirmDeleteDesc:
      currentLang === 'ar'
        ? 'هل أنت متأكد من رغبتك في حذف هذه الشهادة من الموقع بشكل نهائي؟'
        : currentLang === 'am'
        ? 'እርግጠኛ ነዎት ይህንን የምስክር ወረቀት ከድረ-ገጹ በቋሚነት መሰረዝ ይፈልጋሉ?'
        : 'Are you sure you want to permanently delete this certificate from the site?',
    cancel: currentLang === 'ar' ? 'إلغاء' : currentLang === 'am' ? 'ሰርዝ' : 'Cancel',
    save: currentLang === 'ar' ? 'حفظ ونشر الشهادة' : currentLang === 'am' ? 'አስቀምጥ' : 'Save Certificate',
    titleLabel: currentLang === 'ar' ? 'عنوان الشهادة / الوثيقة' : 'Certificate Title',
    issuerLabel: currentLang === 'ar' ? 'الجهة المصدرة / الوزارة' : 'Issuing Authority / Ministry',
    dateLabel: currentLang === 'ar' ? 'تاريخ أو سنة الإصدار' : 'Issue Date / Year',
    regLabel: currentLang === 'ar' ? 'رقم القيد / الترخيص' : 'Registration / License Number',
    descLabel: currentLang === 'ar' ? 'وصف أو ملخص الاعتماد' : 'Description / Scope of Accreditation',
  };

  const handleFileSelect = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageDataUrl(reader.result);
        if (!title) {
          const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ');
          setTitle(cleanName);
        }
      }
    };
    reader.readAsDataURL(file);
  };

  const handleQuickUpload = (files: FileList | null) => {
    if (!files || files.length === 0 || !isAdmin) return;
    const file = files[0];
    handleFileSelect(file);
    setIsUploadModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!imageDataUrl || !title.trim()) return;

    setIsSubmitting(true);
    const newCert: CertificateItem = {
      id: `cert-${Date.now()}`,
      title: title.trim(),
      issuer: issuer.trim() || 'Official Authority',
      issueDate: issueDate.trim() || new Date().getFullYear().toString(),
      registrationNumber: regNumber.trim() || 'Reg. 7455',
      imageUrl: imageDataUrl,
      description: description.trim(),
      isUserUploaded: true,
      createdAt: new Date().toISOString(),
    };

    onAddCertificate?.(newCert);

    // Reset
    setTitle('');
    setIssuer('');
    setIssueDate('');
    setRegNumber('');
    setDescription('');
    setImageDataUrl('');
    setIsSubmitting(false);
    setIsUploadModalOpen(false);
  };

  return (
    <div id="certificates-section" className="mt-20 pt-16 border-t border-purple-900/40">
      {/* Header Container */}
      <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-12">
        <div>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-500/20 via-purple-900/40 to-pink-500/20 border border-amber-400/40 text-amber-300 text-xs font-bold uppercase tracking-wider mb-3">
            <Award className="w-4 h-4 text-amber-400" />
            <span>{t.badge}</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white tracking-wide">
            {t.title}
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Admin Only: Add Certificate Action Button */}
        {isAdmin && (
          <div className="shrink-0 flex items-center gap-3">
            <button
              id="admin-add-certificate-btn"
              onClick={() => setIsUploadModalOpen(true)}
              className="px-5 py-3 rounded-full bg-gradient-to-r from-amber-500 via-pink-600 to-purple-600 hover:from-amber-400 hover:to-pink-500 text-white font-bold text-sm shadow-xl flex items-center gap-2 transition-all cursor-pointer transform hover:scale-[1.02]"
            >
              <Plus className="w-4 h-4" />
              <span>{t.addBtn}</span>
            </button>
            <input
              ref={quickInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handleQuickUpload(e.target.files)}
            />
          </div>
        )}
      </div>

      {/* Admin Fast Upload Banner */}
      {isAdmin && (
        <div
          onClick={() => quickInputRef.current?.click()}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            handleQuickUpload(e.dataTransfer.files);
          }}
          className="mb-10 p-6 rounded-3xl bg-gradient-to-r from-[#1e0a38] via-[#240c42] to-[#17062a] border-2 border-dashed border-amber-500/50 hover:border-amber-400 shadow-xl cursor-pointer flex flex-col sm:flex-row items-center justify-between gap-4 group transition-all"
        >
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="w-14 h-14 rounded-2xl bg-amber-500/15 border border-amber-400/30 flex items-center justify-center text-amber-400 group-hover:scale-110 transition-transform shrink-0">
              <Upload className="w-7 h-7" />
            </div>
            <div>
              <h4 className="font-heading font-bold text-white text-base sm:text-lg flex items-center justify-center sm:justify-start gap-2">
                <span>{t.uploadPrompt}</span>
                <span className="px-2 py-0.5 rounded-md bg-amber-400 text-slate-950 text-[10px] font-extrabold uppercase">
                  Admin Exclusive
                </span>
              </h4>
              <p className="text-xs text-slate-300 mt-1">
                Supports JPG, PNG, WEBP, or scanned official certificate documents.
              </p>
            </div>
          </div>
          <button
            type="button"
            className="shrink-0 px-5 py-2.5 rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-md transition-all flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>Select File</span>
          </button>
        </div>
      )}

      {/* Certificates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {certificates.map((cert) => (
          <div
            key={cert.id}
            id={`cert-card-${cert.id}`}
            className="group relative rounded-3xl bg-gradient-to-b from-[#1c0936] to-[#120524] border border-purple-800/50 hover:border-amber-400/70 shadow-2xl overflow-hidden transition-all duration-300 flex flex-col"
          >
            {/* Image & Preview Container */}
            <div className="relative aspect-[4/3] bg-slate-950 overflow-hidden cursor-pointer"
                 onClick={() => setSelectedCert(cert)}>
              <img
                src={cert.imageUrl}
                alt={cert.title}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 opacity-95 group-hover:opacity-100"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#120524] via-transparent to-black/30 pointer-events-none" />

              {/* Verified Ribbon / Seal Badge */}
              <div className="absolute top-3.5 left-3.5 flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#16062a]/90 backdrop-blur-md border border-amber-400/60 text-amber-300 text-xs font-bold shadow-lg">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                <span>Verified Official</span>
              </div>

              {/* Registration Number Pill */}
              {cert.registrationNumber && (
                <div className="absolute top-3.5 right-3.5 px-2.5 py-1 rounded-full bg-purple-950/90 backdrop-blur-md border border-purple-700/60 text-purple-200 text-[11px] font-mono font-semibold">
                  {cert.registrationNumber}
                </div>
              )}

              {/* Hover View Full Button */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                <div className="px-4 py-2 rounded-full bg-amber-500 text-slate-950 font-bold text-xs shadow-2xl flex items-center gap-2 transform translate-y-2 group-hover:translate-y-0 transition-transform">
                  <Maximize2 className="w-4 h-4" />
                  <span>{t.viewFull}</span>
                </div>
              </div>
            </div>

            {/* Certificate Details */}
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-heading text-lg sm:text-xl font-bold text-white leading-snug group-hover:text-amber-300 transition-colors">
                  {cert.title}
                </h3>

                <div className="mt-3 space-y-2 text-xs text-slate-300">
                  {cert.issuer && (
                    <div className="flex items-center gap-2 text-amber-200/90">
                      <Building2 className="w-4 h-4 text-amber-400 shrink-0" />
                      <span className="font-medium">{cert.issuer}</span>
                    </div>
                  )}

                  {cert.issueDate && (
                    <div className="flex items-center gap-2 text-slate-400">
                      <Calendar className="w-4 h-4 text-pink-400 shrink-0" />
                      <span>{cert.issueDate}</span>
                    </div>
                  )}
                </div>

                {cert.description && (
                  <p className="mt-4 text-xs sm:text-sm text-slate-300/90 leading-relaxed line-clamp-3">
                    {cert.description}
                  </p>
                )}
              </div>

              {/* Card Footer Actions */}
              <div className="mt-6 pt-4 border-t border-purple-900/50 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 hover:text-amber-300 transition-colors cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>{t.viewFull}</span>
                </button>

                {/* ADMIN ONLY: Delete button */}
                {isAdmin && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setCertToDelete(cert);
                    }}
                    id={`delete-cert-${cert.id}`}
                    className="p-2 rounded-xl bg-red-950/70 hover:bg-red-900 border border-red-800/60 text-red-300 hover:text-white transition-all cursor-pointer shadow-md flex items-center gap-1 text-xs font-semibold"
                    title={t.deleteBtn}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{t.deleteBtn}</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {certificates.length === 0 && (
        <div className="p-12 text-center rounded-3xl bg-[#140626] border border-purple-900/40 text-slate-400">
          <FileText className="w-12 h-12 mx-auto text-purple-400 mb-3 opacity-60" />
          <p className="text-base font-semibold text-slate-200">No certificates uploaded yet.</p>
          {isAdmin && (
            <p className="text-xs text-amber-400 mt-1">
              Click the button above to upload official registration documents and certificates.
            </p>
          )}
        </div>
      )}

      {/* Lightbox / High-Res Fullscreen Modal */}
      {selectedCert && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
          <div className="relative max-w-4xl w-full max-h-[90vh] bg-[#16062a] border border-amber-500/40 rounded-3xl shadow-2xl flex flex-col overflow-hidden">
            {/* Modal Header */}
            <div className="p-4 sm:p-5 border-b border-purple-800/60 flex items-center justify-between gap-4 bg-[#1a0733]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-400/15 border border-amber-400/30 flex items-center justify-center text-amber-400 shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading text-base sm:text-lg font-bold text-white">
                    {selectedCert.title}
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-slate-300 mt-0.5">
                    {selectedCert.issuer && <span>{selectedCert.issuer}</span>}
                    {selectedCert.registrationNumber && (
                      <>
                        <span>•</span>
                        <span className="text-amber-400 font-mono font-semibold">
                          {selectedCert.registrationNumber}
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={selectedCert.imageUrl}
                  download={`Certificate-${selectedCert.registrationNumber || 'SalemCanaan'}.jpg`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-xl bg-purple-900/60 hover:bg-purple-800 text-slate-200 hover:text-white transition-colors"
                  title="Download / Open Full File"
                >
                  <Download className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  className="p-2 rounded-xl bg-purple-900/60 hover:bg-purple-800 text-slate-200 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Image Body */}
            <div className="flex-1 overflow-auto p-4 sm:p-6 flex items-center justify-center bg-black/40">
              <img
                src={selectedCert.imageUrl}
                alt={selectedCert.title}
                className="max-h-[65vh] w-auto max-w-full object-contain rounded-xl shadow-2xl border border-purple-800/40"
              />
            </div>

            {/* Modal Description Footer */}
            {selectedCert.description && (
              <div className="p-4 sm:p-5 border-t border-purple-800/60 bg-[#120524] text-xs sm:text-sm text-slate-200">
                <p className="leading-relaxed">{selectedCert.description}</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Admin Only: Upload Certificate Modal */}
      {isUploadModalOpen && isAdmin && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#18072e] border border-amber-500/50 rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl animate-in fade-in zoom-in-95 max-h-[92vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-purple-800/60 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-bold text-white">
                    {t.addBtn}
                  </h3>
                  <p className="text-xs text-slate-400">Admin Control Panel</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsUploadModalOpen(false)}
                className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-purple-900/50"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* File Upload Area */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-2">
                  Certificate Document / Image <span className="text-pink-400">*</span>
                </label>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) handleFileSelect(f);
                  }}
                  className="hidden"
                />

                {imageDataUrl ? (
                  <div className="relative rounded-2xl overflow-hidden border border-amber-500/50 aspect-video bg-black/40">
                    <img
                      src={imageDataUrl}
                      alt="Preview"
                      className="w-full h-full object-contain"
                    />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="absolute bottom-3 right-3 px-3 py-1.5 rounded-lg bg-black/70 hover:bg-black/90 text-white text-xs font-semibold"
                    >
                      Change Photo
                    </button>
                  </div>
                ) : (
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-purple-700/60 hover:border-amber-400 rounded-2xl p-8 text-center cursor-pointer bg-purple-950/30 transition-colors"
                  >
                    <Upload className="w-8 h-8 text-amber-400 mx-auto mb-2" />
                    <p className="text-sm font-semibold text-white">
                      Click to choose photo or certificate from your computer
                    </p>
                    <p className="text-xs text-slate-400 mt-1">PNG, JPG, WEBP, or scanned document</p>
                  </div>
                )}
              </div>

              {/* Title Input */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  {t.titleLabel} <span className="text-pink-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Authority for Civil Society Organizations Certificate"
                  className="w-full px-4 py-2.5 rounded-xl bg-purple-950/60 border border-purple-800 text-white text-sm focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Issuer */}
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    {t.issuerLabel}
                  </label>
                  <input
                    type="text"
                    value={issuer}
                    onChange={(e) => setIssuer(e.target.value)}
                    placeholder="e.g. ACSO / Bole Sub-City"
                    className="w-full px-4 py-2.5 rounded-xl bg-purple-950/60 border border-purple-800 text-white text-sm focus:outline-none focus:border-amber-400"
                  />
                </div>

                {/* Reg Number */}
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    {t.regLabel}
                  </label>
                  <input
                    type="text"
                    value={regNumber}
                    onChange={(e) => setRegNumber(e.target.value)}
                    placeholder="e.g. Reg. No. 7455"
                    className="w-full px-4 py-2.5 rounded-xl bg-purple-950/60 border border-purple-800 text-white text-sm focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              {/* Date */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  {t.dateLabel}
                </label>
                <input
                  type="text"
                  value={issueDate}
                  onChange={(e) => setIssueDate(e.target.value)}
                  placeholder="e.g. 2024 / January 2024"
                  className="w-full px-4 py-2.5 rounded-xl bg-purple-950/60 border border-purple-800 text-white text-sm focus:outline-none focus:border-amber-400"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  {t.descLabel}
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Details about the accreditation, official recognition, or operational scope..."
                  className="w-full px-4 py-2.5 rounded-xl bg-purple-950/60 border border-purple-800 text-white text-sm focus:outline-none focus:border-amber-400"
                />
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-purple-800/60 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsUploadModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white"
                >
                  {t.cancel}
                </button>
                <button
                  type="submit"
                  disabled={!imageDataUrl || !title.trim() || isSubmitting}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-pink-600 hover:from-amber-400 hover:to-pink-500 disabled:opacity-50 text-white text-xs font-bold shadow-lg transition-all cursor-pointer"
                >
                  {isSubmitting ? 'Saving...' : t.save}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Admin Confirmation Modal for Deleting Certificate */}
      {certToDelete && isAdmin && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#180829] border border-red-700/60 rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4 animate-in fade-in zoom-in-95">
            <div className="w-12 h-12 rounded-2xl bg-red-950/80 border border-red-700/60 flex items-center justify-center text-red-400 mx-auto">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div className="text-center space-y-2">
              <h3 className="font-heading text-lg font-bold text-white">
                {t.confirmDeleteTitle}
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                {t.confirmDeleteDesc}
              </p>
              <div className="p-3 rounded-xl bg-purple-950/60 border border-purple-800/40 text-xs font-medium text-amber-300">
                "{certToDelete.title}"
              </div>
            </div>
            <div className="pt-2 flex items-center justify-end gap-3 border-t border-purple-900/50">
              <button
                type="button"
                onClick={() => setCertToDelete(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white"
              >
                {t.cancel}
              </button>
              <button
                type="button"
                onClick={() => {
                  onDeleteCertificate?.(certToDelete.id);
                  setCertToDelete(null);
                }}
                className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold shadow-lg transition-colors cursor-pointer"
              >
                {t.deleteBtn}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
