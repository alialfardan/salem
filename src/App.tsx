import React, { useState, useEffect } from 'react';
import {
  Language,
  PageId,
  DonationRecord,
  GalleryPhoto,
  ContactMessage,
  ProgramImages,
  ProgramKey,
  CertificateItem,
} from './types';
import {
  INITIAL_GALLERY_PHOTOS,
  INITIAL_DONATIONS,
  INITIAL_MESSAGES,
  DEFAULT_PROGRAM_IMAGES,
  INITIAL_CERTIFICATES,
} from './data/initialData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { WelcomeSection } from './components/WelcomeSection';
import { ActivitiesSection } from './components/ActivitiesSection';
import { AboutPage } from './components/AboutPage';
import { ActivitiesPage } from './components/ActivitiesPage';
import { DonationsPage } from './components/DonationsPage';
import { PhotoGallery } from './components/PhotoGallery';
import { ContactPage } from './components/ContactPage';
import { AdminDashboard } from './components/AdminDashboard';
import { AdminLogin } from './components/AdminLogin';
import { DonationModal } from './components/DonationModal';
import { ChangeProgramImageModal } from './components/ChangeProgramImageModal';
import { Footer } from './components/Footer';
import { ADMIN_REQUEST_FAILED, adminFetch } from './lib/adminApi';
import { Heart, CheckCircle2, X } from 'lucide-react';

export default function App() {
  // Language State with persistence
  const [currentLang, setCurrentLang] = useState<Language>(() => {
    const saved = localStorage.getItem('salem_canaan_lang');
    return (saved as Language) || 'en';
  });

  // Active Page Navigation
  const [activePage, setActivePage] = useState<PageId>('home');

  // Administrator Authentication State
  // The server owns the session (HttpOnly cookie); this only mirrors it for the UI.
  const [adminUser, setAdminUser] = useState<string | null>(null);
  const isAdmin = adminUser !== null;

  // Program Background Images (5 Official Programs + Community Relatives)
  const [programImages, setProgramImages] = useState<ProgramImages>(() => {
    try {
      const saved = localStorage.getItem('salem_canaan_program_images');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          return {
            ...DEFAULT_PROGRAM_IMAGES,
            ...parsed,
          };
        }
      }
    } catch (e) {
      console.error('Error parsing program images', e);
    }
    return DEFAULT_PROGRAM_IMAGES;
  });

  const [isChangeProgramModalOpen, setIsChangeProgramModalOpen] = useState(false);
  const [targetProgramKey, setTargetProgramKey] = useState<ProgramKey>('childcare');

  // Core Data Collections with localStorage persistence
  const [donations, setDonations] = useState<DonationRecord[]>(() => {
    try {
      const saved = localStorage.getItem('salem_canaan_donations');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) {
      console.error('Error parsing donations', e);
    }
    return INITIAL_DONATIONS;
  });

  const [photos, setPhotos] = useState<GalleryPhoto[]>(() => {
    try {
      const saved = localStorage.getItem('salem_canaan_photos');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          // Keep only official standard photos, removing any previously uploaded photos
          const clean = parsed.filter(
            (p: GalleryPhoto) => !p.isUserUploaded && !p.imageUrl?.startsWith('/uploads/') && !p.imageUrl?.startsWith('data:')
          );
          if (clean.length > 0) return clean;
        }
      }
    } catch (e) {
      console.error('Error parsing photos', e);
    }
    return INITIAL_GALLERY_PHOTOS;
  });

  const [messages, setMessages] = useState<ContactMessage[]>(() => {
    try {
      const saved = localStorage.getItem('salem_canaan_messages');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) {
      console.error('Error parsing messages', e);
    }
    return INITIAL_MESSAGES;
  });

  const [certificates, setCertificates] = useState<CertificateItem[]>(() => {
    try {
      const saved = localStorage.getItem('salem_canaan_certificates');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error('Error parsing certificates', e);
    }
    return INITIAL_CERTIFICATES;
  });

  // Donation Modal State
  const [isDonationModalOpen, setIsDonationModalOpen] = useState(false);
  const [preselectedProgram, setPreselectedProgram] = useState<string>('Where Needed Most');

  // Toast Notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const loadServerData = () => {
    // 1. Fetch persistent photos from server
    fetch('/api/photos')
      .then((res) => {
        if (!res.ok) throw new Error('Network response was not ok');
        return res.json();
      })
      .then((data) => {
        if (data && data.success && Array.isArray(data.photos)) {
          setPhotos(data.photos);
          try {
            localStorage.setItem('salem_canaan_photos', JSON.stringify(data.photos));
          } catch (e) {
            console.warn('LocalStorage quota limit reached:', e);
          }
        }
      })
      .catch((err) => {
        console.warn('Could not reach /api/photos server endpoint (offline or static preview mode):', err);
      });

    // 2. Fetch persistent program images from server
    fetch('/api/program-images')
      .then((res) => {
        if (!res.ok) throw new Error('Network response was not ok');
        return res.json();
      })
      .then((data) => {
        if (data && data.success && data.programImages) {
          setProgramImages((prev) => ({
            ...prev,
            ...data.programImages,
          }));
        }
      })
      .catch((err) => {
        console.warn('Could not reach /api/program-images server endpoint:', err);
      });

    // 3. Fetch persistent certificates from server
    fetch('/api/certificates')
      .then((res) => {
        if (!res.ok) throw new Error('Network response was not ok');
        return res.json();
      })
      .then((data) => {
        if (data && data.success && Array.isArray(data.certificates)) {
          setCertificates(data.certificates);
          try {
            localStorage.setItem('salem_canaan_certificates', JSON.stringify(data.certificates));
          } catch (e) {
            console.warn('LocalStorage quota limit reached for certificates:', e);
          }
        }
      })
      .catch((err) => {
        console.warn('Could not reach /api/certificates endpoint:', err);
      });
  };

  // On mount: load server data, restore the admin session, drop the old login flags
  useEffect(() => {
    loadServerData();
    fetch('/api/admin/session')
      .then((res) => res.json())
      .then((data) => {
        if (data.authenticated) setAdminUser(data.username);
      })
      .catch((err) => console.warn('Could not check admin session:', err));
    for (const key of ['auth', 'user', 'name']) {
      localStorage.removeItem(`salem_canaan_admin_${key}`);
    }
  }, []);

  // A refused admin change was already shown optimistically: say so and reload the truth
  useEffect(() => {
    const onFailure = (event: Event) => {
      const expired = (event as CustomEvent<number>).detail === 401;
      if (expired) setAdminUser(null);
      loadServerData();
      showToast(
        currentLang === 'ar'
          ? expired
            ? 'انتهت جلسة المشرف ولم يُحفظ التغيير. يرجى تسجيل الدخول مرة أخرى.'
            : 'لم يُحفظ التغيير على الخادم. يرجى المحاولة مرة أخرى.'
          : currentLang === 'am'
          ? expired
            ? 'የአስተዳዳሪ ክፍለ ጊዜ አብቅቷል፤ ለውጡ አልተቀመጠም። እባክዎ እንደገና ይግቡ።'
            : 'ለውጡ በአገልጋዩ ላይ አልተቀመጠም። እባክዎ እንደገና ይሞክሩ።'
          : expired
          ? 'Your admin session expired and the change was not saved. Please sign in again.'
          : 'The change was not saved on the server. Please try again.'
      );
    };
    window.addEventListener(ADMIN_REQUEST_FAILED, onFailure);
    return () => window.removeEventListener(ADMIN_REQUEST_FAILED, onFailure);
  }, [currentLang]);

  // Sync Language & RTL direction
  useEffect(() => {
    localStorage.setItem('salem_canaan_lang', currentLang);
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = currentLang;
  }, [currentLang]);

  // Sync Collections to LocalStorage as offline fallback
  useEffect(() => {
    localStorage.setItem('salem_canaan_donations', JSON.stringify(donations));
  }, [donations]);

  useEffect(() => {
    try {
      localStorage.setItem('salem_canaan_photos', JSON.stringify(photos));
    } catch (e) {
      console.warn('LocalStorage quota limit reached for photos (photos are safely stored on the server):', e);
    }
  }, [photos]);

  useEffect(() => {
    localStorage.setItem('salem_canaan_messages', JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    try {
      localStorage.setItem('salem_canaan_certificates', JSON.stringify(certificates));
    } catch (e) {
      console.warn('LocalStorage quota limit reached for certificates:', e);
    }
  }, [certificates]);

  useEffect(() => {
    try {
      localStorage.setItem('salem_canaan_program_images', JSON.stringify(programImages));
    } catch (e) {
      console.warn('LocalStorage quota limit reached for program images:', e);
    }
  }, [programImages]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Administrator Auth Handlers
  const handleAdminLoginSuccess = (user: string) => {
    setAdminUser(user);
    showToast(
      currentLang === 'am'
        ? `እንኳን ደህና መጡ! እንደ አስተዳዳሪ (${user}) በተሳካ ሁኔታ ገብተዋል`
        : currentLang === 'ar'
        ? `مرحباً بك! تم تسجيل الدخول كمسؤول (${user}) بنجاح`
        : `Welcome! Logged in as Administrator (${user}) successfully`
    );
  };

  const handleAdminLogout = async () => {
    try {
      const res = await fetch('/api/admin/logout', { method: 'POST' });
      if (!res.ok) throw new Error(`Logout failed: ${res.status}`);
    } catch (err) {
      console.error(err);
      showToast(
        currentLang === 'ar'
          ? 'تعذر تسجيل الخروج. تحقق من الاتصال وحاول مرة أخرى.'
          : currentLang === 'am'
          ? 'መውጣት አልተቻለም። ግንኙነትዎን ያረጋግጡና እንደገና ይሞክሩ።'
          : 'Could not log out. Check your connection and try again.'
      );
      return;
    }
    setAdminUser(null);
    setActivePage('home');
    showToast(
      currentLang === 'am'
        ? 'ከአስተዳዳሪ ወጥተዋል። ጣቢያውን እንደ ጎብኚ እያዩት ነው'
        : currentLang === 'ar'
        ? 'تم تسجيل الخروج بنجاح. أنت الآن تتصفح كزائر عادي'
        : 'Logged out. You are now browsing as a visitor'
    );
  };

  // Program Image Handlers (Restricted to Admin)
  const handleOpenChangeProgramImage = (programKey: ProgramKey) => {
    if (!isAdmin) {
      setActivePage('admin');
      showToast(
        currentLang === 'ar'
          ? 'عذراً، تغيير صور البرامج متاح فقط للمسؤولين. يرجى تسجيل الدخول.'
          : 'Changing program photos is restricted to administrators.'
      );
      return;
    }
    setTargetProgramKey(programKey);
    setIsChangeProgramModalOpen(true);
  };

  const handleResetProgramImage = (programKey: ProgramKey) => {
    if (!isAdmin) return;
    const defaultUrl = (DEFAULT_PROGRAM_IMAGES as any)[programKey];
    if (!defaultUrl) return;
    setProgramImages((prev) => {
      const updated = {
        ...prev,
        [programKey]: defaultUrl,
      };
      try {
        localStorage.setItem('salem_canaan_program_images', JSON.stringify(updated));
      } catch {}
      return updated;
    });

    // Sync to server
    adminFetch('/api/program-images', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ programKey, imageUrl: defaultUrl }),
    }).catch((err) => console.warn('Failed to reset program image on server:', err));

    showToast(
      currentLang === 'am'
        ? 'የፕሮግራሙ ነባሪ ሽፋን ፎቶ ተመልሷል'
        : currentLang === 'ar'
        ? 'تمت استعادة صورة الغلاف الافتراضية بنجاح'
        : 'Program default cover photo restored'
    );
  };

  const handleSaveProgramImage = (programKey: ProgramKey, newImageUrl: string) => {
    setProgramImages((prev) => ({
      ...prev,
      [programKey]: newImageUrl,
    }));
    const programLabels: Record<string, string> = {
      childcare: currentLang === 'ar' ? 'رعاية وحماية الأطفال' : 'Childcare & Protection',
      education: currentLang === 'ar' ? 'دعم التعليم' : 'Education Support',
      economicEmpowerment: currentLang === 'ar' ? 'التمكين الاقتصادي للمرأة' : 'Women’s Economic Empowerment',
      womenProtection: currentLang === 'ar' ? 'حماية المرأة' : 'Women’s Protection',
      youthCommunity: currentLang === 'ar' ? 'دعم الشباب والمجتمع' : 'Youth & Community Support',
      foodAid: currentLang === 'ar' ? 'المساعدات الغذائية' : 'Food Aid',
      maternal: currentLang === 'ar' ? 'دعم الأمهات' : 'Maternal Support',
      childWelfare: currentLang === 'ar' ? 'رعاية الأطفال' : 'Child Welfare',
    };

    // Save to server
    adminFetch('/api/program-images', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ programKey, imageUrl: newImageUrl }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data && data.success && data.programImages) {
          setProgramImages((prev) => ({
            ...prev,
            ...data.programImages,
          }));
        }
      })
      .catch((err) => console.warn('Failed to save program image on server:', err));

    showToast(
      currentLang === 'ar'
        ? `تم تحديث صورة غلاف برنامج "${programLabels[programKey] || programKey}" وحفظها على خادم الموقع بنجاح!`
        : `Background image for "${programLabels[programKey] || programKey}" updated and saved to site successfully!`
    );
  };

  // Handlers
  const handlePageChange = (page: PageId) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenDonateModal = (program: string = 'Where Needed Most') => {
    setPreselectedProgram(program);
    setIsDonationModalOpen(true);
  };

  const handleDonationSuccess = (newDonation: DonationRecord) => {
    setDonations((prev) => [newDonation, ...prev]);
    showToast(`Thank you! Donation receipt #${newDonation.receiptNumber} generated.`);
  };

  const handleAddPhoto = (newPhoto: GalleryPhoto) => {
    // 1. Optimistic local state update
    setPhotos((prev) => [newPhoto, ...prev]);
    showToast(
      currentLang === 'ar'
        ? 'تم رفع الصورة وحفظها بنجاح على خادم الموقع الرسمي لتظهر لجميع الزوار!'
        : currentLang === 'am'
        ? 'ፎቶው በተሳካ ሁኔታ ተጭኗል እና በጣቢያው ላይ ተቀምጧል!'
        : 'Photo uploaded and saved to official site for all visitors!'
    );

    // 2. Persist to server
    adminFetch('/api/photos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newPhoto),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data && data.success && data.photo) {
          // Replace optimistic photo with server-saved photo (which has permanent /uploads/... url)
          setPhotos((prev) =>
            prev.map((p) => (p.id === newPhoto.id ? data.photo : p))
          );
        }
      })
      .catch((err) => {
        console.warn('Could not persist photo to server (offline fallback active):', err);
      });
  };

  const handleDeletePhoto = (photoId: string) => {
    setPhotos((prev) => prev.filter((p) => p.id !== photoId));
    showToast(
      currentLang === 'ar'
        ? 'تم حذف الصورة من الألبوم بنجاح'
        : 'Photo removed from gallery.'
    );

    // Delete from server
    adminFetch(`/api/photos/${encodeURIComponent(photoId)}`, {
      method: 'DELETE',
    }).catch((err) => console.warn('Failed to delete photo on server:', err));
  };

  const handleDeleteAllUploadedPhotos = async () => {
    // Keep only official non-uploaded photos
    const remaining = photos.filter(
      (p) => !p.isUserUploaded && !p.imageUrl?.startsWith('/uploads/') && !p.imageUrl?.startsWith('data:')
    );
    setPhotos(remaining);

    try {
      localStorage.setItem('salem_canaan_photos', JSON.stringify(remaining));
    } catch {}

    // Call server bulk-clear endpoint
    try {
      await adminFetch('/api/photos/clear-uploaded', { method: 'POST' });
    } catch (err) {
      console.warn('Failed to clear uploaded photos on server:', err);
    }

    showToast(
      currentLang === 'ar'
        ? 'تم حذف كافة الصور المحمّلة من ألبوم الصور بنجاح'
        : currentLang === 'am'
        ? 'የተጫኑት ፎቶዎች በሙሉ በተሳካ ሁኔታ ተሰርዘዋል'
        : 'All uploaded photos have been removed from the gallery successfully'
    );
  };

  const handleSendMessage = (newMsg: ContactMessage) => {
    setMessages((prev) => [newMsg, ...prev]);
    showToast('Message sent! It is now stored in the Admin Dashboard.');
  };

  const handleAddCertificate = async (newCert: CertificateItem) => {
    setCertificates((prev) => [newCert, ...prev]);
    showToast(
      currentLang === 'ar'
        ? 'تمت إضافة الشهادة بنجاح إلى قسم من نحن'
        : currentLang === 'am'
        ? 'ምስክር ወረቀቱ በተሳካ ሁኔታ ተጨምሯል'
        : 'Certificate added successfully.'
    );

    try {
      const res = await adminFetch('/api/certificates', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newCert),
      });
      if (res.ok) {
        const data = await res.json();
        if (data && data.certificate) {
          setCertificates((prev) =>
            prev.map((c) => (c.id === newCert.id ? data.certificate : c))
          );
        }
      }
    } catch (err) {
      console.warn('Failed to save certificate to server:', err);
    }
  };

  const handleDeleteCertificate = (certId: string) => {
    setCertificates((prev) => prev.filter((c) => c.id !== certId));
    showToast(
      currentLang === 'ar'
        ? 'تم حذف الشهادة بنجاح'
        : currentLang === 'am'
        ? 'ምስክር ወረቀቱ ተሰርዟል'
        : 'Certificate removed successfully.'
    );

    adminFetch(`/api/certificates/${encodeURIComponent(certId)}`, {
      method: 'DELETE',
    }).catch((err) => console.warn('Failed to delete certificate on server:', err));
  };

  const handleUpdateMessageStatus = (id: string, status: 'new' | 'read' | 'replied') => {
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, status } : m))
    );
  };

  return (
    <div
      id="salem-canaan-app"
      className="min-h-screen flex flex-col bg-[#0d0618] text-slate-100 font-sans antialiased selection:bg-pink-600 selection:text-white"
    >
      {/* Toast Notification Banner */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 max-w-md p-4 rounded-2xl bg-[#1d0a38] border border-pink-500/50 shadow-2xl flex items-center justify-between gap-3 text-sm text-white animate-in slide-in-from-bottom-5">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>{toastMessage}</span>
          </div>
          <button
            onClick={() => setToastMessage(null)}
            className="p-1 text-slate-400 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Main Navbar */}
      <Navbar
        currentLang={currentLang}
        currentPage={activePage}
        onLanguageChange={setCurrentLang}
        onPageChange={handlePageChange}
        onOpenDonateModal={() => handleOpenDonateModal('Where Needed Most')}
        donationCount={donations.length}
        isAdmin={isAdmin}
      />

      {/* Main Content Router */}
      <main className="flex-grow">
        {activePage === 'home' && (
          <>
            <Hero
              currentLang={currentLang}
              onPageChange={handlePageChange}
              onOpenDonateModal={() => handleOpenDonateModal('Where Needed Most')}
            />
            <WelcomeSection currentLang={currentLang} />
            <ActivitiesSection
              currentLang={currentLang}
              onPageChange={handlePageChange}
              onOpenDonateModal={() => handleOpenDonateModal('Community Food Aid & Support')}
              programImages={programImages}
              onChangeProgramImage={handleOpenChangeProgramImage}
              isAdmin={isAdmin}
            />
          </>
        )}

        {activePage === 'about' && (
          <AboutPage
            currentLang={currentLang}
            onPageChange={handlePageChange}
            onOpenDonateModal={() => handleOpenDonateModal('Where Needed Most')}
            certificates={certificates}
            isAdmin={isAdmin}
            onAddCertificate={handleAddCertificate}
            onDeleteCertificate={handleDeleteCertificate}
          />
        )}

        {activePage === 'activities' && (
          <ActivitiesPage
            currentLang={currentLang}
            onPageChange={handlePageChange}
            onOpenDonateModal={() => handleOpenDonateModal('Community Food Aid & Support')}
            programImages={programImages}
            onChangeProgramImage={handleOpenChangeProgramImage}
            isAdmin={isAdmin}
          />
        )}

        {activePage === 'donations' && (
          <DonationsPage
            currentLang={currentLang}
            onPageChange={handlePageChange}
            onOpenDonateModal={handleOpenDonateModal}
            onDonationSuccess={handleDonationSuccess}
          />
        )}

        {activePage === 'gallery' && (
          <PhotoGallery
            currentLang={currentLang}
            photos={photos}
            onAddPhoto={handleAddPhoto}
            onDeletePhoto={handleDeletePhoto}
            onDeleteAllUploadedPhotos={handleDeleteAllUploadedPhotos}
            isAdmin={isAdmin}
          />
        )}

        {activePage === 'contact' && (
          <ContactPage
            currentLang={currentLang}
            onSendMessage={handleSendMessage}
          />
        )}

        {activePage === 'admin' &&
          (isAdmin ? (
            <AdminDashboard
              currentLang={currentLang}
              adminUser={adminUser}
              donations={donations}
              photos={photos}
              messages={messages}
              certificates={certificates}
              programImages={programImages}
              onAddDonation={handleDonationSuccess}
              onDeletePhoto={handleDeletePhoto}
              onDeleteAllUploadedPhotos={handleDeleteAllUploadedPhotos}
              onAddPhoto={handleAddPhoto}
              onAddCertificate={handleAddCertificate}
              onDeleteCertificate={handleDeleteCertificate}
              onUpdateMessageStatus={handleUpdateMessageStatus}
              onChangeProgramImage={handleOpenChangeProgramImage}
              onResetProgramImage={handleResetProgramImage}
              onLogout={handleAdminLogout}
            />
          ) : (
            <AdminLogin
              currentLang={currentLang}
              onLoginSuccess={handleAdminLoginSuccess}
              onCancel={() => handlePageChange('home')}
            />
          ))}
      </main>

      {/* Footer */}
      <Footer
        currentLang={currentLang}
        onPageChange={handlePageChange}
        onOpenDonateModal={() => handleOpenDonateModal('Where Needed Most')}
        onLanguageChange={setCurrentLang}
      />

      {/* Safe Electronic Payment Modal */}
      <DonationModal
        isOpen={isDonationModalOpen}
        onClose={() => setIsDonationModalOpen(false)}
        currentLang={currentLang}
        onDonationSuccess={handleDonationSuccess}
        preselectedProgram={preselectedProgram}
      />

      {/* Program Cover Background Image Customizer Modal */}
      <ChangeProgramImageModal
        isOpen={isChangeProgramModalOpen}
        onClose={() => setIsChangeProgramModalOpen(false)}
        currentLang={currentLang}
        targetProgram={targetProgramKey}
        currentImages={programImages}
        onSaveImage={handleSaveProgramImage}
      />

      {/* Floating Action Button for Instant Giving (Visible when not in admin) */}
      {activePage !== 'admin' && (
        <button
          id="floating-donate-button"
          onClick={() => handleOpenDonateModal('Where Needed Most')}
          aria-label="Make a Donation"
          className="fixed bottom-6 left-6 z-40 px-4 py-3 sm:px-5 sm:py-3.5 rounded-full bg-gradient-to-r from-fuchsia-600 via-pink-600 to-rose-600 hover:from-fuchsia-500 hover:to-rose-500 text-white font-bold text-xs sm:text-sm shadow-2xl shadow-pink-950 hover:shadow-pink-800/80 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-2 cursor-pointer group"
        >
          <Heart className="w-4 h-4 fill-white group-hover:animate-ping" />
          <span className="hidden sm:inline">Support Salem Canaan</span>
          <span className="sm:hidden">Donate</span>
        </button>
      )}
    </div>
  );
}
