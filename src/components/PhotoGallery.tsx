import React, { useState, useRef } from 'react';
import { Language, GalleryPhoto } from '../types';
import { translations } from '../data/translations';
import {
  Camera,
  Plus,
  X,
  UploadCloud,
  MapPin,
  Calendar,
  Filter,
  CheckCircle2,
  Trash2,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Edit3,
  Check,
} from 'lucide-react';

interface PhotoGalleryProps {
  currentLang: Language;
  photos: GalleryPhoto[];
  onAddPhoto: (photo: GalleryPhoto) => void;
  onDeletePhoto: (id: string) => void;
  onRenamePhoto?: (id: string, updates: Partial<GalleryPhoto>) => void;
  onDeleteAllUploadedPhotos?: () => void;
  isAdmin?: boolean;
}

export const PhotoGallery: React.FC<PhotoGalleryProps> = ({
  currentLang,
  photos,
  onAddPhoto,
  onDeletePhoto,
  onRenamePhoto,
  onDeleteAllUploadedPhotos,
  isAdmin = false,
}) => {
  const t = translations[currentLang];
  const isRtl = currentLang === 'ar';

  const uploadedPhotosCount = photos.filter(
    (p) => p.isUserUploaded || p.imageUrl?.startsWith('/uploads/') || p.imageUrl?.startsWith('data:')
  ).length;

  const [activeFilter, setActiveFilter] = useState<'all' | 'food_aid' | 'maternal' | 'education' | 'community'>('all');
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  // Edit / Rename Photo State
  const [editingPhoto, setEditingPhoto] = useState<GalleryPhoto | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editLocation, setEditLocation] = useState('');
  const [editCategory, setEditCategory] = useState<'food_aid' | 'maternal' | 'education' | 'community'>('food_aid');

  // Upload Form State
  const [uploadTitle, setUploadTitle] = useState('');
  const [uploadCategory, setUploadCategory] = useState<'food_aid' | 'maternal' | 'education' | 'community'>('food_aid');
  const [uploadDescription, setUploadDescription] = useState('');
  const [uploadLocation, setUploadLocation] = useState('Addis Ababa, Ethiopia');
  const [previewDataUrl, setPreviewDataUrl] = useState<string | null>(null);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const quickFileInputRef = useRef<HTMLInputElement | null>(null);

  const filterOptions = [
    { id: 'all', label: t.gallery.filterAll },
    { id: 'food_aid', label: t.gallery.filterFood },
    { id: 'maternal', label: t.gallery.filterMaternal },
    { id: 'education', label: t.gallery.filterEducation },
    { id: 'community', label: t.gallery.filterCommunity },
  ];

  const filteredPhotos = activeFilter === 'all'
    ? photos
    : photos.filter((p) => p.category === activeFilter);

  // Handle Quick Files from device (Supports 1 or multiple files)
  const handleQuickFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    
    if (files.length === 1) {
      const file = files[0];
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setPreviewDataUrl(reader.result);
          const cleanName = file.name.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " ");
          setUploadTitle(
            cleanName ||
              (currentLang === 'am'
                ? 'አዲስ የማህበረሰብ ፎቶ'
                : currentLang === 'ar'
                ? 'صورة ميدانية جديدة'
                : 'New Community Photo')
          );
          setIsUploadModalOpen(true);
        }
      };
      reader.readAsDataURL(file);
    } else {
      // Multiple files uploaded at once
      Array.from(files).forEach((file, idx) => {
        const reader = new FileReader();
        reader.onload = () => {
          if (typeof reader.result === 'string') {
            const cleanName = file.name.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " ");
            const newPhoto: GalleryPhoto = {
              id: `photo-${Date.now()}-${idx}-${Math.random().toString(36).substr(2, 4)}`,
              title: cleanName || `Salem Canaan Field Photo ${idx + 1}`,
              category: activeFilter === 'all' ? 'community' : activeFilter,
              imageUrl: reader.result,
              description:
                currentLang === 'am'
                  ? 'የሳሌም ከነዓን የበጎ አድራጎት ማህበር የመስክ ስራዎች ሰነድ ፎቶ፣ አዲስ አበባ፣ ኢትዮጵያ።'
                  : currentLang === 'ar'
                  ? 'صورة ميدانية توثق أنشطة منظمة سالم كنعان في أديس أبابا، إثيوبيا.'
                  : 'Field photo documenting Salem Canaan community activities in Addis Ababa, Ethiopia.',
              location: 'Sub City, Addis Ababa, Ethiopia',
              date: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
              isUserUploaded: true,
            };
            onAddPhoto(newPhoto);
          }
        };
        reader.readAsDataURL(file);
      });
    }
  };

  // Handle File selection in modal
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setPreviewDataUrl(reader.result as string);
        if (!uploadTitle.trim()) {
          const cleanName = file.name.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " ");
          setUploadTitle(cleanName);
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
        setPreviewDataUrl(reader.result as string);
        if (!uploadTitle.trim()) {
          const cleanName = file.name.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " ");
          setUploadTitle(cleanName);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleQuickDropzone = (e: React.DragEvent) => {
    e.preventDefault();
    handleQuickFiles(e.dataTransfer.files);
  };

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!previewDataUrl) return;

    const defaultTitle =
      currentLang === 'am'
        ? 'የሳሌም ከነዓን የመስክ ስራዎች ፎቶ'
        : currentLang === 'ar'
        ? 'صورة ميدانية - سالم كنعان'
        : 'Salem Canaan Field Activity';

    const newPhoto: GalleryPhoto = {
      id: `photo-${Date.now()}`,
      title: uploadTitle.trim() || defaultTitle,
      category: uploadCategory,
      imageUrl: previewDataUrl,
      description:
        uploadDescription.trim() ||
        (currentLang === 'am'
          ? 'የሳሌም ከነዓን የበጎ አድራጎት ማህበር የመስክ ስራዎች ሰነድ ፎቶ፣ አዲስ አበባ፣ ኢትዮጵያ።'
          : currentLang === 'ar'
          ? 'صورة توثيقية لأنشطة منظمة سالم كنعان في أديس أبابا.'
          : 'Salem Canaan community photo, Addis Ababa, Ethiopia.'),
      location: uploadLocation.trim() || 'Sub City, Addis Ababa, Ethiopia',
      date: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
      isUserUploaded: true,
    };

    onAddPhoto(newPhoto);
    setUploadSuccess(true);

    setTimeout(() => {
      setUploadSuccess(false);
      setIsUploadModalOpen(false);
      setUploadTitle('');
      setUploadDescription('');
      setPreviewDataUrl(null);
    }, 900);
  };

  const handleStartRename = (photo: GalleryPhoto, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setEditingPhoto(photo);
    setEditTitle(photo.title);
    setEditDescription(photo.description || '');
    setEditLocation(photo.location || '');
    setEditCategory(photo.category);
  };

  const handleSaveRename = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPhoto || !editTitle.trim()) return;

    onRenamePhoto?.(editingPhoto.id, {
      title: editTitle.trim(),
      description: editDescription.trim(),
      location: editLocation.trim(),
      category: editCategory,
    });

    if (selectedPhoto && selectedPhoto.id === editingPhoto.id) {
      setSelectedPhoto({
        ...selectedPhoto,
        title: editTitle.trim(),
        description: editDescription.trim(),
        location: editLocation.trim(),
        category: editCategory,
      });
    }

    setEditingPhoto(null);
  };

  // Lightbox Navigation
  const currentIndex = selectedPhoto ? filteredPhotos.findIndex((p) => p.id === selectedPhoto.id) : -1;

  const handlePrevPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (currentIndex > 0) {
      setSelectedPhoto(filteredPhotos[currentIndex - 1]);
    } else {
      setSelectedPhoto(filteredPhotos[filteredPhotos.length - 1]);
    }
  };

  const handleNextPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (currentIndex < filteredPhotos.length - 1) {
      setSelectedPhoto(filteredPhotos[currentIndex + 1]);
    } else {
      setSelectedPhoto(filteredPhotos[0]);
    }
  };

  return (
    <div id="photo-gallery-page" className="py-12 sm:py-20 bg-[#0e0717]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Attach Photo Button */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-950/80 border border-purple-700/50 text-amber-300 text-xs font-semibold tracking-widest uppercase mb-3">
              <Camera className="w-3.5 h-3.5 text-amber-400" />
              <span>{t.gallery.subtitle}</span>
            </div>
            <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-white tracking-wide">
              {t.gallery.title}
            </h1>
            <p className="mt-2 text-slate-300 text-sm sm:text-base max-w-xl">
              {t.gallery.subtitle}
            </p>
          </div>

          {/* Admin / Action Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            {isAdmin && (
              <button
                id="attach-photo-open-modal-btn"
                onClick={() => setIsUploadModalOpen(true)}
                className="px-6 py-3.5 rounded-full bg-gradient-to-r from-fuchsia-600 via-pink-600 to-rose-600 hover:from-fuchsia-500 hover:to-rose-500 text-white font-bold text-sm shadow-xl shadow-pink-950/50 hover:shadow-pink-700/50 flex items-center gap-2 transition-all cursor-pointer group"
                title={
                  currentLang === 'ar'
                    ? 'إضافة صور للألبوم (خاص بصاحب الموقع / المسؤول)'
                    : 'Add photos to gallery (Admin only)'
                }
              >
                <ShieldCheck className="w-4 h-4 text-amber-300" />
                <span>
                  {currentLang === 'am'
                    ? 'አስተዳዳሪ፡ ፎቶዎችን ጨምር'
                    : currentLang === 'ar'
                    ? 'إدارة: إضافة صور للألبوم'
                    : 'Admin: Add Photos'}
                </span>
                <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform" />
              </button>
            )}
          </div>
        </div>

        {/* Filter Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 no-scrollbar">
          <Filter className="w-4 h-4 text-slate-400 shrink-0 mr-1" />
          {filterOptions.map((opt) => (
            <button
              key={opt.id}
              id={`gallery-filter-${opt.id}`}
              onClick={() => setActiveFilter(opt.id as any)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer border ${
                activeFilter === opt.id
                  ? 'bg-purple-900 border-amber-400 text-amber-300 shadow-md'
                  : 'bg-purple-950/40 border-purple-800/40 text-slate-300 hover:bg-purple-900/40 hover:text-white'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Hidden Quick File Input (supports multiple files from user device) */}
        <input
          ref={quickFileInputRef}
          type="file"
          accept="image/*"
          multiple
          onChange={(e) => handleQuickFiles(e.target.files)}
          className="hidden"
        />

        {/* Admin Exclusive: Direct Upload Banner & Dropzone */}
        {isAdmin && (
          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleQuickDropzone}
            onClick={() => quickFileInputRef.current?.click()}
            className="mb-10 p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-[#1c0936] via-[#240a3e] to-[#18072b] border-2 border-dashed border-amber-500/60 hover:border-pink-400 shadow-xl transition-all duration-300 cursor-pointer flex flex-col sm:flex-row items-center justify-between gap-4 group"
          >
            <div className="flex items-center gap-4 text-center sm:text-left">
              <div className="p-3.5 rounded-2xl bg-gradient-to-br from-amber-500 via-pink-600 to-purple-600 text-white shadow-lg shadow-pink-900/50 group-hover:scale-105 transition-transform shrink-0">
                <UploadCloud className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-2 justify-center sm:justify-start">
                  <span className="font-heading font-bold text-white text-sm sm:text-base">
                    {currentLang === 'am'
                      ? 'አስተዳዳሪ፡ ፎቶዎችን ከመሳሪያዎ ወደዚህ የፎቶ ማህደር ይስቀሉ'
                      : currentLang === 'ar'
                      ? 'إدارة الموقع: رفع وحفظ صور جديدة للألبوم مباشرة'
                      : 'Admin Portal: Upload Photos to Gallery & Save to Site'}
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-400 text-slate-950 flex items-center gap-1 shadow">
                    <ShieldCheck className="w-3 h-3" />
                    <span>{currentLang === 'am' ? 'አስተዳዳሪ ብቻ' : currentLang === 'ar' ? 'خاص بالمسؤول فقط' : 'Admin Only'}</span>
                  </span>
                </div>
                <p className="text-xs text-slate-300 mt-1">
                  {currentLang === 'am'
                    ? 'ከመሳሪያዎ አንድ ወይም ብዙ ፎቶዎችን ለመምረጥ እዚህ ጠቅ ያድርጉ ወይም ፋይሎችን ይጎትቱ (JPG, PNG, WebP) - በራስ-ሰር በመላው ጣቢያ ላይ ይቀመጣሉ'
                    : currentLang === 'ar'
                    ? 'انقر لاختيار صورة أو عدة صور من جهازك، أو اسحب وأفلت الملفات مباشرة - يتم حفظها على خادم الموقع لتظهر لجميع الزوار'
                    : 'Click to select photos from device or drag & drop files - automatically saved to the official site for all visitors'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-pink-600 hover:from-amber-400 hover:to-pink-500 text-slate-950 font-bold text-xs shadow-md shadow-amber-950/50 flex items-center gap-2 pointer-events-none"
              >
                <Camera className="w-4 h-4 text-slate-950" />
                <span>{currentLang === 'am' ? 'ከመሳሪያዎ ይምረጡ' : currentLang === 'ar' ? 'رفع من جهازك' : 'Choose from Device'}</span>
              </button>
            </div>
          </div>
        )}

        {/* Photos Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {/* Admin Exclusive: Direct Upload Card inside the Grid */}
          {isAdmin && (
            <div
              onClick={() => quickFileInputRef.current?.click()}
              className="group min-h-[16rem] rounded-2xl border-2 border-dashed border-amber-500/50 hover:border-pink-500 bg-gradient-to-b from-[#18092e]/60 to-[#120524]/60 hover:bg-[#1f0a3b]/60 flex flex-col items-center justify-center p-6 text-center transition-all duration-300 cursor-pointer shadow-lg hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-2xl bg-amber-500/20 group-hover:bg-pink-600/30 border border-amber-500/50 group-hover:border-pink-500 flex items-center justify-center text-amber-300 group-hover:text-pink-300 transition-colors mb-3">
                <Plus className="w-6 h-6 group-hover:rotate-90 transition-transform duration-300" />
              </div>
              <span className="font-heading text-sm font-bold text-white group-hover:text-amber-300 transition-colors flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                <span>{currentLang === 'am' ? 'አዲስ ፎቶ ጨምር' : currentLang === 'ar' ? 'أضف صورة جديدة' : 'Add New Photo'}</span>
              </span>
              <p className="text-[11px] text-slate-400 mt-1 max-w-[160px]">
                {currentLang === 'am' ? 'ከስልክዎ ወይም ከኮምፒውተርዎ ፎቶ ይምረጡ' : currentLang === 'ar' ? 'اختر صورة من هاتفك أو كمبيوترك' : 'Upload photo from your phone or PC'}
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-[10px] font-semibold text-amber-400 group-hover:text-pink-300">
                <Camera className="w-3 h-3" />
                <span>{currentLang === 'am' ? 'የአስተዳዳሪ ጭነት' : currentLang === 'ar' ? 'خاص بالمسؤول' : 'Admin Upload'}</span>
              </span>
            </div>
          )}

          {filteredPhotos.map((photo) => (
            <div
              key={photo.id}
              id={`gallery-item-${photo.id}`}
              onClick={() => setSelectedPhoto(photo)}
              className="group relative rounded-2xl bg-[#15092a] border border-purple-800/40 overflow-hidden shadow-xl hover:border-pink-500/60 transition-all duration-300 cursor-pointer hover:-translate-y-1"
            >
              <div
                className="h-64 overflow-hidden relative select-none"
                onContextMenu={(e) => {
                  if (!isAdmin) {
                    e.preventDefault();
                    return false;
                  }
                }}
              >
                <img
                  src={photo.imageUrl}
                  alt={photo.title}
                  referrerPolicy="no-referrer"
                  draggable={isAdmin}
                  onContextMenu={(e) => {
                    if (!isAdmin) {
                      e.preventDefault();
                      return false;
                    }
                  }}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 pointer-events-auto select-none protected-gallery-image"
                />
                {/* Transparent overlay for non-admin to prevent drag & save */}
                {!isAdmin && (
                  <div
                    className="absolute inset-0 z-10"
                    onContextMenu={(e) => {
                      e.preventDefault();
                      return false;
                    }}
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#15092a] via-[#15092a]/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                {/* Badge */}
                <div className="absolute top-3 left-3 flex items-center gap-1.5 z-20">
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-purple-950/90 text-amber-300 border border-purple-700/50 backdrop-blur-md">
                    {photo.category.replace('_', ' ').toUpperCase()}
                  </span>
                  {photo.isUserUploaded && (
                    <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-pink-600 text-white">
                      ATTACHED
                    </span>
                  )}
                </div>

                {/* Hover Icon */}
                <div className="absolute top-3 right-3 p-2 rounded-xl bg-purple-950/80 text-white opacity-0 group-hover:opacity-100 transition-opacity z-20">
                  <Maximize2 className="w-4 h-4" />
                </div>
              </div>

              <div className="p-4 space-y-1.5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-heading text-base font-bold text-white group-hover:text-amber-300 transition-colors line-clamp-1 flex-1">
                    {photo.title}
                  </h3>
                  {isAdmin && (
                    <button
                      type="button"
                      onClick={(e) => handleStartRename(photo, e)}
                      title={currentLang === 'ar' ? 'تعديل واعادة تسمية الصورة' : 'Rename / Edit Photo details'}
                      className="p-1 rounded-lg bg-purple-900/60 hover:bg-amber-400 hover:text-purple-950 text-amber-300 border border-purple-700/60 transition-colors cursor-pointer shrink-0"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
                <p className="text-xs text-slate-300 line-clamp-2">
                  {photo.description}
                </p>
                <div className="pt-2 flex items-center justify-between text-[11px] text-slate-400">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-pink-400" />
                    <span className="truncate max-w-[140px]">{photo.location}</span>
                  </span>
                  <span>{photo.date}</span>
                </div>
              </div>

              {photo.isUserUploaded && isAdmin && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeletePhoto(photo.id);
                  }}
                  title="Delete Attached Photo (Admin Only)"
                  className="absolute bottom-3 right-3 p-1.5 rounded-lg bg-red-950/80 hover:bg-red-800 text-red-300 hover:text-white border border-red-700/50 transition-colors z-20 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          ))}
          </div>

        {/* Lightbox Modal */}
        {selectedPhoto && (
          <div
            id="photo-lightbox-modal"
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-lg animate-in fade-in duration-200"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-[#15092a] border border-purple-700/60 rounded-3xl overflow-hidden shadow-2xl"
            >
              <div
                className="relative max-h-[65vh] overflow-hidden bg-black flex items-center justify-center select-none"
                onContextMenu={(e) => {
                  if (!isAdmin) {
                    e.preventDefault();
                    return false;
                  }
                }}
              >
                <img
                  src={selectedPhoto.imageUrl}
                  alt={selectedPhoto.title}
                  referrerPolicy="no-referrer"
                  draggable={isAdmin}
                  onContextMenu={(e) => {
                    if (!isAdmin) {
                      e.preventDefault();
                      return false;
                    }
                  }}
                  className="max-h-[65vh] w-auto object-contain mx-auto select-none protected-gallery-image"
                />
                {!isAdmin && (
                  <div
                    className="absolute inset-0 z-10"
                    onContextMenu={(e) => {
                      e.preventDefault();
                      return false;
                    }}
                  />
                )}

                {/* Lightbox Nav Prev / Next */}
                <button
                  onClick={handlePrevPhoto}
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-purple-950/80 hover:bg-purple-900 text-white border border-purple-700/50 cursor-pointer z-20"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={handleNextPhoto}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-purple-950/80 hover:bg-purple-900 text-white border border-purple-700/50 cursor-pointer z-20"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                <button
                  onClick={() => setSelectedPhoto(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-purple-950/80 hover:bg-purple-800 text-white border border-purple-700/50 cursor-pointer z-20"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 bg-gradient-to-b from-[#180a31] to-[#120624]">
                <div className="flex items-center justify-between mb-2">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-purple-950 text-amber-300 border border-purple-700/50">
                    {selectedPhoto.category.replace('_', ' ').toUpperCase()}
                  </span>
                  <div className="flex items-center gap-3 text-xs text-slate-400">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-pink-400" />
                      <span>{selectedPhoto.location}</span>
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-amber-400" />
                      <span>{selectedPhoto.date}</span>
                    </span>
                  </div>
                </div>

                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3 className="font-heading text-xl sm:text-2xl font-bold text-white">
                    {selectedPhoto.title}
                  </h3>
                  {isAdmin && (
                    <button
                      type="button"
                      onClick={() => handleStartRename(selectedPhoto)}
                      className="px-3 py-1.5 rounded-xl bg-purple-900/80 hover:bg-amber-400 hover:text-purple-950 text-amber-300 border border-purple-700/60 font-semibold text-xs flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>{currentLang === 'ar' ? 'تعديل الصورة' : 'Edit Details'}</span>
                    </button>
                  )}
                </div>
                <p className="text-slate-200 text-sm leading-relaxed">
                  {selectedPhoto.description}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Upload / Attach Photo Modal (Prompt Requirement: "واريد ان ارفق الصور في قسم الصور") */}
        {isUploadModalOpen && (
          <div
            id="attach-photo-modal"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto"
          >
            <div
              className="relative w-full max-w-xl bg-[#15092a] border border-purple-700/60 rounded-3xl shadow-2xl p-6 sm:p-8 text-slate-100 my-auto animate-in fade-in zoom-in-95 duration-200"
            >
              <div className="flex items-center justify-between border-b border-purple-800/40 pb-4 mb-6">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-pink-500/20 text-pink-400 border border-pink-500/30">
                    <Camera className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-bold text-white">
                      {t.gallery.modalTitle}
                    </h3>
                    <p className="text-xs text-slate-400">
                      Attach photo directly to Salem Canaan gallery with instant preview
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setIsUploadModalOpen(false)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {uploadSuccess ? (
                <div className="py-12 text-center space-y-3">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="font-heading text-xl font-bold text-white">
                    Photo Added Successfully!
                  </h4>
                  <p className="text-xs text-slate-300">
                    Your photo has been attached and is now visible in the gallery.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleUploadSubmit} className="space-y-4">
                  {/* Drag & Drop File Zone */}
                  <div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                    />

                    {previewDataUrl ? (
                      <div className="relative rounded-2xl overflow-hidden border-2 border-purple-600 max-h-56">
                        <img
                          src={previewDataUrl}
                          alt="Upload Preview"
                          className="w-full h-56 object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => setPreviewDataUrl(null)}
                          className="absolute top-3 right-3 p-1.5 rounded-full bg-red-600 text-white hover:bg-red-700"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <div
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={handleDrop}
                        onClick={() => fileInputRef.current?.click()}
                        className="border-2 border-dashed border-purple-700/60 hover:border-pink-500/60 rounded-2xl p-6 text-center cursor-pointer bg-purple-950/30 hover:bg-purple-950/50 transition-colors"
                      >
                        <UploadCloud className="w-10 h-10 text-purple-400 mx-auto mb-2" />
                        <span className="text-xs sm:text-sm font-semibold text-white block">
                          {t.gallery.chooseFile}
                        </span>
                        <span className="text-[11px] text-slate-400 mt-1 block">
                          {t.gallery.dragDropText}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Title */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      {t.gallery.photoTitleInput} *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Food Relief Distribution in District 3"
                      value={uploadTitle}
                      onChange={(e) => setUploadTitle(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-purple-950/60 border border-purple-800/60 text-white text-xs sm:text-sm focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  {/* Category */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">
                        {t.gallery.categoryInput}
                      </label>
                      <select
                        value={uploadCategory}
                        onChange={(e) => setUploadCategory(e.target.value as any)}
                        className="w-full px-3 py-2 rounded-xl bg-purple-950/60 border border-purple-800/60 text-white text-xs sm:text-sm focus:outline-none focus:border-amber-400"
                      >
                        <option value="food_aid">Food Aid & Nutrition</option>
                        <option value="maternal">Maternal Empowerment</option>
                        <option value="education">Child Welfare & Education</option>
                        <option value="community">Community Gathering</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">
                        Location in Addis Ababa
                      </label>
                      <input
                        type="text"
                        placeholder="Sub City, Addis Ababa"
                        value={uploadLocation}
                        onChange={(e) => setUploadLocation(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-purple-950/60 border border-purple-800/60 text-white text-xs sm:text-sm focus:outline-none focus:border-amber-400"
                      />
                    </div>
                  </div>

                  {/* Description */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      {t.gallery.descInput}
                    </label>
                    <textarea
                      rows={2}
                      placeholder="Share details about this community activity or relief moment..."
                      value={uploadDescription}
                      onChange={(e) => setUploadDescription(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-purple-950/60 border border-purple-800/60 text-white text-xs sm:text-sm focus:outline-none focus:border-amber-400 resize-none"
                    />
                  </div>

                  {/* Buttons */}
                  <div className="pt-3 flex items-center justify-end gap-3 border-t border-purple-800/40">
                    <button
                      type="button"
                      onClick={() => setIsUploadModalOpen(false)}
                      className="px-4 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-white"
                    >
                      {t.gallery.cancel}
                    </button>

                    <button
                      type="submit"
                      disabled={!previewDataUrl || !uploadTitle.trim()}
                      className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-fuchsia-600 to-rose-600 hover:brightness-110 text-white text-xs font-bold shadow-lg disabled:opacity-40 cursor-pointer"
                    >
                      {t.gallery.uploadSubmit}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}

        {/* Modal: Edit / Rename Photo (Admin Only) */}
        {editingPhoto && isAdmin && (
          <div
            id="rename-photo-modal"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
          >
            <div className="relative w-full max-w-lg bg-[#15092a] border border-purple-700/60 rounded-3xl shadow-2xl p-6 sm:p-8 text-slate-100 animate-in fade-in zoom-in-95">
              <div className="flex items-center justify-between border-b border-purple-800/40 pb-4 mb-5">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    <Edit3 className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-bold text-white">
                      {currentLang === 'ar' ? 'تعديل بيانات وإعادة تسمية الصورة' : 'Edit & Rename Photo'}
                    </h3>
                    <p className="text-xs text-slate-400">
                      {currentLang === 'ar'
                        ? 'تحديث العنوان والوصف والتصنيف للصورة على الخادم'
                        : 'Update title, description, and details for this photo'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setEditingPhoto(null)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mb-4 flex items-center gap-3 p-3 rounded-2xl bg-purple-950/60 border border-purple-800/40">
                <img
                  src={editingPhoto.imageUrl}
                  alt={editingPhoto.title}
                  className="w-16 h-16 object-cover rounded-xl border border-purple-700/60 shrink-0"
                />
                <div className="overflow-hidden">
                  <span className="text-[10px] text-amber-400 font-bold uppercase block">
                    {editingPhoto.category.replace('_', ' ')}
                  </span>
                  <p className="text-xs text-slate-200 font-semibold truncate">
                    {editingPhoto.title}
                  </p>
                  <p className="text-[11px] text-slate-400 truncate">
                    {editingPhoto.location}
                  </p>
                </div>
              </div>

              <form onSubmit={handleSaveRename} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    {currentLang === 'ar' ? 'عنوان الصورة الجديد' : 'Photo Title'} *
                  </label>
                  <input
                    type="text"
                    required
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-purple-950/60 border border-purple-800/60 text-white text-xs sm:text-sm focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      {currentLang === 'ar' ? 'التصنيف' : 'Category'}
                    </label>
                    <select
                      value={editCategory}
                      onChange={(e) => setEditCategory(e.target.value as any)}
                      className="w-full px-3 py-2 rounded-xl bg-purple-950/60 border border-purple-800/60 text-white text-xs sm:text-sm focus:outline-none focus:border-amber-400"
                    >
                      <option value="food_aid">Food Aid & Nutrition</option>
                      <option value="maternal">Maternal Empowerment</option>
                      <option value="education">Child Welfare & Education</option>
                      <option value="community">Community Gathering</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      {currentLang === 'ar' ? 'الموقع' : 'Location'}
                    </label>
                    <input
                      type="text"
                      value={editLocation}
                      onChange={(e) => setEditLocation(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-purple-950/60 border border-purple-800/60 text-white text-xs sm:text-sm focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    {currentLang === 'ar' ? 'الوصف والتفاصيل' : 'Description'}
                  </label>
                  <textarea
                    rows={3}
                    value={editDescription}
                    onChange={(e) => setEditDescription(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-purple-950/60 border border-purple-800/60 text-white text-xs sm:text-sm focus:outline-none focus:border-amber-400 resize-none"
                  />
                </div>

                <div className="pt-3 flex items-center justify-end gap-3 border-t border-purple-800/40">
                  <button
                    type="button"
                    onClick={() => setEditingPhoto(null)}
                    className="px-4 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-white"
                  >
                    {t.gallery.cancel}
                  </button>

                  <button
                    type="submit"
                    disabled={!editTitle.trim()}
                    className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-pink-600 hover:brightness-110 text-white text-xs font-bold shadow-lg disabled:opacity-40 cursor-pointer flex items-center gap-1.5"
                  >
                    <Check className="w-4 h-4" />
                    <span>{currentLang === 'ar' ? 'حفظ التعديلات' : 'Save Changes'}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
