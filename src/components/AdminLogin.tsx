import React, { useState } from 'react';
import { Language } from '../types';
import { ShieldCheck, Lock, User, Eye, EyeOff, ArrowLeft, AlertCircle, ShieldAlert } from 'lucide-react';
import { Logo } from './Logo';

interface AdminLoginProps {
  currentLang: Language;
  onLoginSuccess: (adminName?: string) => void;
  onCancel: () => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({
  currentLang,
  onLoginSuccess,
  onCancel,
}) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isRtl = currentLang === 'ar';

  const t = {
    title:
      currentLang === 'am'
        ? 'የሳሌም ከነዓን አስተዳዳሪ ፖርታል'
        : currentLang === 'ar'
        ? 'بوابة إدارة منظمة سالم كنعان'
        : 'Salem Canaan Administrator Portal',
    badge:
      currentLang === 'am'
        ? 'የተፈቀደለት አስተዳዳሪ ብቻ'
        : currentLang === 'ar'
        ? 'تسجيل دخول المشرف المعتمد حصراً'
        : 'Authorized Administrator Access Only',
    subtitle:
      currentLang === 'am'
        ? 'ይህ ክፍል ለተፈቀደለት አስተዳዳሪ ብቻ በጥብቅ የተወሰነ ነው። ያለ ትክክለኛ የተጠቃሚ ስም እና ይለፍ ቃል መግባት አይቻልም።'
        : currentLang === 'ar'
        ? 'الدخول إلى هذا النظام محصور حصرياً بالمسؤول المعتمد. يرجى إدخال اسم المستخدم وكلمة المرور الرسمية.'
        : 'Access to this system is strictly restricted to the authorized administrator. Please enter your official credentials.',
    usernameLabel:
      currentLang === 'am'
        ? 'የተጠቃሚ ስም (Username)'
        : currentLang === 'ar'
        ? 'اسم المستخدم (User Name)'
        : 'Username',
    usernamePlaceholder:
      currentLang === 'ar'
        ? 'أدخل اسم المستخدم'
        : 'Enter username',
    passwordLabel:
      currentLang === 'am'
        ? 'የይለፍ ቃል (Password)'
        : currentLang === 'ar'
        ? 'كلمة المرور (Password)'
        : 'Administrator Password',
    passwordPlaceholder:
      currentLang === 'ar'
        ? 'أدخل كلمة المرور'
        : 'Enter password',
    submitBtn:
      currentLang === 'am'
        ? 'ወደ አስተዳዳሪ ሰሌዳ ግባ'
        : currentLang === 'ar'
        ? 'تسجيل الدخول كمسؤول'
        : 'Sign In to Admin Panel',
    cancelBtn:
      currentLang === 'am'
        ? 'ወደ መነሻ ገጽ ተመለስ'
        : currentLang === 'ar'
        ? 'الرجوع للموقع العام'
        : 'Return to Public Site',
    errorInvalid:
      currentLang === 'am'
        ? 'የተሳሳተ የተጠቃሚ ስም ወይም የይለፍ ቃል። መዳረሻ ለተፈቀደለት አስተዳዳሪ ብቻ የተወሰነ ነው።'
        : currentLang === 'ar'
        ? 'اسم المستخدم أو كلمة المرور غير صحيحة! التصريح مخصص حصرياً للمسؤول المعتمد ولا يقبل أي بيانات أخرى.'
        : 'Invalid username or password! Access is strictly authorized for the designated administrator only.',
    securityNotice:
      currentLang === 'am'
        ? 'ይህ ስርዓት የተጠበቀ ነው። የተፈቀደለት አስተዳዳሪ ምስክርነት ብቻ ተቀባይነት አለው።'
        : currentLang === 'ar'
        ? 'هذا النظام محمي؛ التصريح ممنوح حصرياً للمسؤول المعتمد ولن يتم قبول أي بيانات أخرى.'
        : 'Secured system: Authentication is strictly restricted to the authorized administrator credentials.',
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    const cleanUsername = username.trim().toLowerCase();
    const enteredPassword = password; // exact case sensitive

    // Strict validation requirement:
    // Username: alialfardan
    // Password: Ali34112119
    const isUserMatch = cleanUsername === 'alialfardan';
    const isPassMatch = enteredPassword === 'Ali34112119';

    if (isUserMatch && isPassMatch) {
      try {
        // Also authenticate with server endpoint
        await fetch('/api/admin/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            username: username.trim(),
            password: enteredPassword,
          }),
        }).catch((err) => console.warn('Server login notification fallback:', err));
      } catch (err) {
        console.warn(err);
      }

      setTimeout(() => {
        setIsSubmitting(false);
        try {
          localStorage.setItem('salem_canaan_admin_user', 'alialfardan');
          localStorage.setItem('salem_canaan_admin_name', 'Ali Al Fardan');
        } catch {}
        onLoginSuccess('alialfardan');
      }, 350);
    } else {
      setTimeout(() => {
        setIsSubmitting(false);
        setError(t.errorInvalid);
      }, 300);
    }
  };

  return (
    <div
      id="admin-login-view"
      dir={isRtl ? 'rtl' : 'ltr'}
      className="min-h-[80vh] flex items-center justify-center px-4 py-16 bg-[#0c0515]"
    >
      <div className="w-full max-w-md bg-[#160a2c] border border-purple-800/60 rounded-3xl p-8 sm:p-10 shadow-2xl relative overflow-hidden">
        {/* Background ambient lighting */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-pink-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 text-center space-y-6">
          {/* Official Emblem */}
          <div className="flex justify-center">
            <div className="transition-transform duration-300 hover:scale-105">
              <Logo variant="icon-only" size="lg" />
            </div>
          </div>

          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-[11px] font-bold text-amber-400 uppercase tracking-wider mb-2">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
              {t.badge}
            </span>
            <h2 className="font-heading text-2xl font-black text-white">
              {t.title}
            </h2>
            <p className="text-xs text-slate-300 mt-2 leading-relaxed">
              {t.subtitle}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4 text-left">
            {/* Username Input */}
            <div>
              <label className={`block text-xs font-semibold text-slate-300 mb-1.5 ${isRtl ? 'text-right' : 'text-left'}`}>
                {t.usernameLabel}
              </label>

              <div className="relative">
                <div className={`absolute inset-y-0 ${isRtl ? 'right-0 pr-3.5' : 'left-0 pl-3.5'} flex items-center pointer-events-none text-slate-400`}>
                  <User className="w-4 h-4 text-purple-400" />
                </div>

                <input
                  type="text"
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder={t.usernamePlaceholder}
                  autoFocus
                  required
                  autoCapitalize="none"
                  autoCorrect="off"
                  className={`w-full rounded-xl bg-purple-950/60 border ${
                    error ? 'border-red-500 ring-1 ring-red-500' : 'border-purple-700/60'
                  } ${isRtl ? 'pr-10 pl-4' : 'pl-10 pr-4'} py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all`}
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <label className={`block text-xs font-semibold text-slate-300 mb-1.5 ${isRtl ? 'text-right' : 'text-left'}`}>
                {t.passwordLabel}
              </label>

              <div className="relative">
                <div className={`absolute inset-y-0 ${isRtl ? 'right-0 pr-3.5' : 'left-0 pl-3.5'} flex items-center pointer-events-none text-slate-400`}>
                  <Lock className="w-4 h-4 text-purple-400" />
                </div>

                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder={t.passwordPlaceholder}
                  required
                  className={`w-full rounded-xl bg-purple-950/60 border ${
                    error ? 'border-red-500 ring-1 ring-red-500' : 'border-purple-700/60'
                  } ${isRtl ? 'pr-10 pl-10' : 'pl-10 pr-10'} py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all`}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className={`absolute inset-y-0 ${isRtl ? 'left-0 pl-3.5' : 'right-0 pr-3.5'} flex items-center text-slate-400 hover:text-white transition-colors cursor-pointer`}
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="p-3 rounded-xl bg-rose-950/80 border border-rose-700/60 text-xs text-rose-200 flex items-start gap-2 animate-in fade-in duration-200">
                <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed">{error}</span>
              </div>
            )}

            {/* Security Notice */}
            <div className="p-3 rounded-xl bg-purple-950/40 border border-purple-800/40 text-[11px] text-slate-400 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0" />
              <span className="leading-tight">{t.securityNotice}</span>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting || !username.trim() || !password}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 via-amber-600 to-amber-500 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-sm shadow-lg shadow-amber-950/60 hover:shadow-amber-900 transition-all cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? (currentLang === 'ar' ? 'جارٍ التحقق...' : 'Verifying...') : t.submitBtn}
            </button>

            {/* Return Button */}
            <button
              type="button"
              onClick={onCancel}
              className="w-full py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-purple-900/30 transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <ArrowLeft className={`w-3.5 h-3.5 ${isRtl ? 'rotate-180' : ''}`} />
              <span>{t.cancelBtn}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
