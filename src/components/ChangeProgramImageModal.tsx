import React, { useState, useRef, useEffect } from 'react';
import { Language, ProgramImages, ProgramKey } from '../types';
import { DEFAULT_PROGRAM_IMAGES } from '../data/initialData';
import {
  Camera,
  UploadCloud,
  X,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  Image as ImageIcon,
  Link as LinkIcon,
} from 'lucide-react';

interface ChangeProgramImageModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentLang: Language;
  targetProgram?: ProgramKey;
  programKey?: ProgramKey;
  currentImages?: ProgramImages;
  currentImageUrl?: string;
  onSaveImage: (programKey: ProgramKey, newImageUrl: string) => void;
}

export const ChangeProgramImageModal: React.FC<ChangeProgramImageModalProps> = ({
  isOpen,
  onClose,
  currentLang,
  targetProgram,
  programKey,
  currentImages,
  currentImageUrl,
  onSaveImage,
}) => {
  const initialProgram: ProgramKey = targetProgram || programKey || 'childcare';
  const [selectedProgram, setSelectedProgram] = useState<ProgramKey>(initialProgram);
  const [previewUrl, setPreviewUrl] = useState<string>(() => {
    return currentImageUrl || currentImages?.[initialProgram] || (DEFAULT_PROGRAM_IMAGES as any)[initialProgram] || '';
  });
  const [customUrlInput, setCustomUrlInput] = useState<string>('');
  const [isUrlMode, setIsUrlMode] = useState<boolean>(false);
  const [savedSuccess, setSavedSuccess] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const prog: ProgramKey = targetProgram || programKey || 'childcare';
    setSelectedProgram(prog);
    const existingImg = currentImageUrl || currentImages?.[prog] || (DEFAULT_PROGRAM_IMAGES as any)[prog] || '';
    setPreviewUrl(existingImg);
    setSavedSuccess(false);
  }, [targetProgram, programKey, currentImages, currentImageUrl, isOpen]);

  if (!isOpen) return null;

  const programDetails: Record<
    ProgramKey,
    { en: string; ar: string; am: string; descEn: string; descAr: string; descAm: string }
  > = {
    childcare: {
      en: '01. Childcare & Protection',
      ar: '01. رعاية وحماية الأطفال',
      am: '01. የህፃናት እንክብካቤ እና ጥበቃ',
      descEn: 'Safe, nurturing care for young children while mothers pursue work and livelihoods.',
      descAr: 'رعاية آمنة وحاضنة للأطفال الصغار أثناء سعي أمهاتهم للعمل وكسب الرزق.',
      descAm: 'እናቶች ወደ ሥራ እና የገቢ ማስገኛ ሲሰማሩ ለህፃናት የሚሰጥ አስተማማኝ የቀን እንክብካቤ።',
    },
    education: {
      en: '02. Education Support',
      ar: '02. دعم التعليم',
      am: '02. የትምህርት ድጋፍ',
      descEn: 'Assisting school-age children to access, return to, and remain in education.',
      descAr: 'مساعدة الأطفال في سن الدراسة للالتحاق بالمدارس والعودة إليها والاستمرار فيها.',
      descAm: 'የትምህርት ዕድሜ ላይ የደረሱ ህፃናት ትምህርታቸውን እንዲከታተሉና እንዳያቋርጡ ድጋፍ መስጠት።',
    },
    economicEmpowerment: {
      en: '03. Women’s Economic Empowerment',
      ar: '03. التمكين الاقتصادي للمرأة',
      am: '03. የሴቶች ኢኮኖሚያዊ ማብቃት',
      descEn: 'Vocational training, business skills, and connecting women with income-generating opportunities.',
      descAr: 'التدريب المهني وتنمية مهارات الحياة وربط النساء بفرص العمل وكسب الدخل المستدام.',
      descAm: 'የሙያ እና የሕይወት ክህሎት ስልጠና በመስጠት እናቶችን ከገቢ ማስገኛ ዕድሎች ጋር ማገናኘት።',
    },
    womenProtection: {
      en: '04. Women’s Protection',
      ar: '04. حماية المرأة',
      am: '04. የሴቶች ጥበቃ',
      descEn: 'Supporting vulnerable women and contributing to the prevention of violence against women.',
      descAr: 'دعم النساء المعرضات للمخاطر والمساهمة الفاعلة في الوقاية من العنف ضد المرأة.',
      descAm: 'ተጋላጭ ሴቶችን መደገፍ እና በሴቶች ላይ የሚደርሱ ጥቃቶችን የመከላከል ሥራ።',
    },
    youthCommunity: {
      en: '05. Youth & Community Support',
      ar: '05. دعم الشباب والمجتمع',
      am: '05. የወጣቶችና ማህበረሰብ ድጋፍ',
      descEn: 'Pathways to independence and dignity for vulnerable youth, elders, and persons with disabilities.',
      descAr: 'مسارات نحو الاستقلالية والكرامة للشباب وكبار السن وذوي الإعاقة في المجتمع.',
      descAm: 'ለተጋላጭ ወጣቶች፣ ለአረጋውያንና ለአካል ጉዳተኞች የነጻነትና የክብር ጎዳና መፍጠር።',
    },
    foodAid: {
      en: 'Emergency Food Relief',
      ar: 'المساعدات الغذائية الطارئة',
      am: 'የአስቸኳይ ጊዜ የምግብ እርዳታ',
      descEn: 'Direct grain, flour, cooking oil, and nutritious meal distributions.',
      descAr: 'توزيع الحبوب الغذائية، الدقيق، زيت الطهي، والوجبات الساخنة للمحتاجين.',
      descAm: 'ቀጥተኛ የእህል፣ ዱቄት፣ ዘይት እና አልሚ ምግቦች ድጋፍ።',
    },
    maternal: {
      en: 'Maternal Welfare',
      ar: 'رعاية الأمهات',
      am: 'የእናቶች ደህንነት',
      descEn: 'Healthcare, counselling, and dignity support for single mothers.',
      descAr: 'الرعاية الصحية والدعم النفسي وكرامة الأمهات المعيلات.',
      descAm: 'ለብቸኛ እናቶች የሚሰጥ የጤና፣ የምክር እና የክብር ድጋፍ።',
    },
    childWelfare: {
      en: 'Child Welfare',
      ar: 'رعاية ورفاه الأطفال',
      am: 'የህፃናት ደህንነት',
      descEn: 'Child nourishment, shelter, and protective care.',
      descAr: 'تغذية الأطفال، الملاذ الآمن، والرعاية الوقائية.',
      descAm: 'የህፃናት አመጋገብ፣ ደህንነት እና ጥበቃ።',
    },
  };

  const handleProgramSwitch = (prog: ProgramKey) => {
    setSelectedProgram(prog);
    setPreviewUrl(currentImages?.[prog] || (DEFAULT_PROGRAM_IMAGES as any)[prog] || '');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setPreviewUrl(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setPreviewUrl(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleApplyCustomUrl = (e: React.FormEvent) => {
    e.preventDefault();
    if (customUrlInput.trim()) {
      setPreviewUrl(customUrlInput.trim());
      setIsUrlMode(false);
    }
  };

  const handleRestoreDefault = () => {
    const defaultUrl = (DEFAULT_PROGRAM_IMAGES as any)[selectedProgram] || '';
    setPreviewUrl(defaultUrl);
  };

  const handleSave = () => {
    if (!previewUrl) return;
    onSaveImage(selectedProgram, previewUrl);
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 1200);
  };

  const currentDetail = programDetails[selectedProgram] || programDetails.childcare;
  const programTitle =
    currentLang === 'ar' ? currentDetail.ar : currentLang === 'am' ? currentDetail.am : currentDetail.en;
  const programDesc =
    currentLang === 'ar' ? currentDetail.descAr : currentLang === 'am' ? currentDetail.descAm : currentDetail.descEn;

  const selectableKeys: ProgramKey[] = [
    'childcare',
    'education',
    'economicEmpowerment',
    'womenProtection',
    'youthCommunity',
  ];

  return (
    <div
      id="change-program-image-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto"
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
    >
      <div className="relative w-full max-w-2xl bg-[#140827] border border-purple-700/60 rounded-3xl shadow-2xl text-slate-100 my-auto overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Header Ribbon */}
        <div className="bg-gradient-to-r from-purple-950 via-slate-900 to-purple-950 px-6 py-4 border-b border-purple-800/40 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
              <Camera className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-heading text-lg font-bold text-white tracking-wide">
                {currentLang === 'am'
                  ? 'የፕሮግራም ሽፋን ፎቶ ይቀይሩ'
                  : currentLang === 'ar'
                  ? 'تغيير صورة غلاف البرنامج'
                  : 'Change Program Cover Photo'}
              </h3>
              <p className="text-[11px] text-amber-300 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-400" />
                <span>Salem Canaan Charity Organization • Addis Ababa</span>
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full text-slate-400 hover:text-white hover:bg-purple-900/60 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Program Tabs */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-2">
              {currentLang === 'ar' ? 'اختر البرنامج المستهدف' : 'Select Program to Customize'}:
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {selectableKeys.map((pKey) => {
                const det = programDetails[pKey];
                const lbl = currentLang === 'ar' ? det.ar : currentLang === 'am' ? det.am : det.en;
                const isSelected = selectedProgram === pKey;
                return (
                  <button
                    key={pKey}
                    type="button"
                    onClick={() => handleProgramSwitch(pKey)}
                    className={`py-2 px-2.5 rounded-xl text-xs font-semibold transition-all border text-left cursor-pointer truncate ${
                      isSelected
                        ? 'bg-purple-900 border-amber-400 text-amber-300 shadow-lg'
                        : 'bg-purple-950/40 border-purple-800/40 text-slate-300 hover:bg-purple-900/40'
                    }`}
                  >
                    {lbl}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Program Info */}
          <div className="p-3.5 rounded-2xl bg-purple-950/50 border border-purple-800/40">
            <h4 className="text-sm font-bold text-white">{programTitle}</h4>
            <p className="text-xs text-slate-300 mt-0.5">{programDesc}</p>
          </div>

          {/* Image Preview & Upload Zone */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="font-semibold">
                {currentLang === 'ar' ? 'معاينة الغلاف' : 'Current / Preview Photo'}:
              </span>
              <button
                type="button"
                onClick={handleRestoreDefault}
                className="text-[11px] text-pink-400 hover:text-pink-300 inline-flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>{currentLang === 'ar' ? 'استعادة الصورة الافتراضية' : 'Reset to Default'}</span>
              </button>
            </div>

            <div className="relative h-60 w-full rounded-2xl overflow-hidden border-2 border-dashed border-purple-600/50 bg-[#090312] flex items-center justify-center group">
              {previewUrl ? (
                <img
                  src={previewUrl}
                  alt={programTitle}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              ) : (
                <div className="text-center p-6 text-slate-400">
                  <ImageIcon className="w-10 h-10 mx-auto mb-2 text-slate-500" />
                  <span className="text-xs">No image selected</span>
                </div>
              )}

              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-4 py-2 rounded-xl bg-purple-950/90 hover:bg-purple-900 text-amber-300 border border-amber-400/50 text-xs font-semibold shadow flex items-center gap-1.5 cursor-pointer"
                >
                  <UploadCloud className="w-4 h-4" />
                  <span>{currentLang === 'ar' ? 'رفع من الجهاز' : 'Upload from Device'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsUrlMode(!isUrlMode)}
                  className="px-4 py-2 rounded-xl bg-purple-950/90 hover:bg-purple-900 text-slate-200 border border-purple-700 text-xs font-semibold shadow flex items-center gap-1.5 cursor-pointer"
                >
                  <LinkIcon className="w-4 h-4" />
                  <span>{currentLang === 'ar' ? 'رابط URL' : 'Image URL'}</span>
                </button>
              </div>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>

          {/* Image URL Input Drawer */}
          {isUrlMode && (
            <form onSubmit={handleApplyCustomUrl} className="flex gap-2">
              <input
                type="url"
                placeholder="https://images.unsplash.com/..."
                value={customUrlInput}
                onChange={(e) => setCustomUrlInput(e.target.value)}
                className="flex-1 px-3 py-2 rounded-xl bg-purple-950/70 border border-purple-800 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-amber-400 text-purple-950 font-bold text-xs hover:bg-amber-300 cursor-pointer"
              >
                Apply
              </button>
            </form>
          )}

          {/* Feedback & Actions */}
          <div className="pt-4 border-t border-purple-800/40 flex items-center justify-between">
            <div>
              {savedSuccess && (
                <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-semibold animate-in fade-in">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>
                    {currentLang === 'ar' ? 'تم حفظ الصورة بنجاح!' : 'Photo saved successfully!'}
                  </span>
                </div>
              )}
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-purple-950/60 hover:bg-purple-900 text-slate-300 text-xs font-semibold cursor-pointer"
              >
                {currentLang === 'ar' ? 'إلغاء' : 'Cancel'}
              </button>
              <button
                type="button"
                onClick={handleSave}
                className="px-6 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-purple-950 font-bold text-xs shadow-lg cursor-pointer flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{currentLang === 'ar' ? 'حفظ وتحديث الموقع' : 'Save Cover Photo'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
