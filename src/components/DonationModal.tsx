import React, { useState } from 'react';
import { Language, Currency, DonationRecord } from '../types';
import { translations } from '../data/translations';
import { CURRENCY_SYMBOLS, BANK_DETAILS } from '../data/initialData';
import {
  X,
  CreditCard,
  Heart,
  ShieldCheck,
  CheckCircle2,
  Download,
  Printer,
  Smartphone,
  Building,
  Lock,
  Sparkles,
  Copy,
  Check,
} from 'lucide-react';

interface DonationModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentLang: Language;
  onDonationSuccess: (donation: DonationRecord) => void;
  preselectedProgram?: string;
}

export const DonationModal: React.FC<DonationModalProps> = ({
  isOpen,
  onClose,
  currentLang,
  onDonationSuccess,
  preselectedProgram = 'Where Needed Most',
}) => {
  const t = translations[currentLang];
  const [frequency, setFrequency] = useState<'one-time' | 'monthly'>('one-time');
  const [currency, setCurrency] = useState<Currency>('USD');
  const [selectedAmount, setSelectedAmount] = useState<number>(100);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'telebirr' | 'cbe_birr' | 'paypal' | 'bank_transfer'>('card');
  const [targetProgram, setTargetProgram] = useState<string>(preselectedProgram);

  // Form Fields
  const [donorName, setDonorName] = useState('');
  const [donorEmail, setDonorEmail] = useState('');
  const [donorPhone, setDonorPhone] = useState('');
  const [dedication, setDedication] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);

  // Card fields
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');

  // Telebirr / Mobile field
  const [mobileWalletNumber, setMobileWalletNumber] = useState('');
  const [copiedAccount, setCopiedAccount] = useState(false);

  // Status
  const [isProcessing, setIsProcessing] = useState(false);
  const [completedDonation, setCompletedDonation] = useState<DonationRecord | null>(null);

  if (!isOpen) return null;

  const currentSymbol = CURRENCY_SYMBOLS[currency] || '$';

  // Amount presets based on currency
  const getPresets = (curr: Currency) => {
    switch (curr) {
      case 'ETB':
        return [1000, 2500, 5000, 15000, 30000];
      case 'SAR':
        return [100, 250, 500, 1000, 2500];
      case 'EUR':
      case 'GBP':
      case 'USD':
      default:
        return [25, 50, 100, 250, 500];
    }
  };

  const presets = getPresets(currency);

  const finalAmount = customAmount ? parseFloat(customAmount) || 0 : selectedAmount;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (finalAmount <= 0) return;

    setIsProcessing(true);

    // Simulate safe electronic gateway settlement
    setTimeout(() => {
      const receiptId = `SC-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
      const newDonation: DonationRecord = {
        id: `don-${Date.now()}`,
        donorName: isAnonymous ? 'Anonymous Donor' : (donorName || 'Generous Donor'),
        donorEmail: donorEmail || 'donor@support.org',
        amount: finalAmount,
        currency,
        frequency,
        paymentMethod,
        date: new Date().toISOString().split('T')[0],
        status: 'completed',
        targetProgram,
        dedication: dedication.trim() || undefined,
        isAnonymous,
        receiptNumber: receiptId,
      };

      onDonationSuccess(newDonation);
      setCompletedDonation(newDonation);
      setIsProcessing(false);
    }, 1200);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      id="donation-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto"
    >
      <div
        id="donation-modal-content"
        className="relative w-full max-w-2xl bg-[#140827] border border-purple-700/60 rounded-3xl shadow-2xl text-slate-100 my-auto overflow-hidden animate-in fade-in zoom-in-95 duration-200"
      >
        {/* Header Ribbon */}
        <div className="bg-gradient-to-r from-purple-950 via-fuchsia-950 to-rose-950 px-6 py-4 border-b border-purple-800/40 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-pink-500/20 text-pink-400 border border-pink-500/30">
              <Heart className="w-5 h-5 fill-current" />
            </div>
            <div>
              <h3 className="font-heading text-lg font-bold text-white tracking-wide">
                {t.donations.secureDonationTitle}
              </h3>
              <p className="text-[11px] text-slate-300 flex items-center gap-1">
                <Lock className="w-3 h-3 text-emerald-400" />
                <span>256-Bit SSL Encrypted & Verified Humanitarian Gateway</span>
              </p>
            </div>
          </div>

          <button
            id="close-donation-modal-btn"
            onClick={onClose}
            className="p-2 rounded-xl bg-purple-900/40 hover:bg-purple-800/60 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body: Either Donation Form or Success Receipt */}
        <div className="p-6 sm:p-8 max-h-[82vh] overflow-y-auto">
          {completedDonation ? (
            /* Official Donation Certificate & Receipt */
            <div id="donation-receipt-container" className="space-y-6 text-center">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-9 h-9" />
              </div>

              <div>
                <h4 className="font-heading text-2xl font-bold text-white">
                  {t.donations.successMessage}
                </h4>
                <p className="text-sm text-slate-300 mt-1">
                  Salem Canaan Charity Organization thanks you for your compassion and trust.
                </p>
              </div>

              {/* Printable Certificate Card */}
              <div className="p-6 rounded-2xl bg-gradient-to-b from-[#1c0c35] to-[#120624] border-2 border-dashed border-purple-600/50 text-left relative overflow-hidden">
                <div className="flex justify-between items-start border-b border-purple-800/60 pb-4 mb-4">
                  <div>
                    <span className="font-heading text-base font-bold text-white tracking-wider block">
                      SALEM CANAAN CHARITY ORGANIZATION
                    </span>
                    <span className="text-[10px] tracking-widest text-pink-400 uppercase block">
                      TRUST • FAITH • LOVE • ADDIS ABABA, ETHIOPIA
                    </span>
                    <span className="text-[10px] text-slate-400">
                      Receipt #: {completedDonation.receiptNumber}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-slate-400 block">Date</span>
                    <span className="text-sm font-semibold text-amber-300">
                      {completedDonation.date}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs sm:text-sm mb-4">
                  <div>
                    <span className="text-slate-400 block text-[11px]">Donor Name</span>
                    <span className="font-semibold text-white">
                      {completedDonation.donorName}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[11px]">Donation Amount</span>
                    <span className="font-heading text-lg font-bold text-emerald-400">
                      {CURRENCY_SYMBOLS[completedDonation.currency]}
                      {completedDonation.amount.toLocaleString()} {completedDonation.currency}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[11px]">Designated Program</span>
                    <span className="text-slate-200">{completedDonation.targetProgram}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[11px]">Payment Mode</span>
                    <span className="text-slate-200 uppercase">
                      {completedDonation.paymentMethod.replace('_', ' ')} ({completedDonation.frequency})
                    </span>
                  </div>
                </div>

                {completedDonation.dedication && (
                  <div className="p-3 rounded-lg bg-purple-950/60 border border-purple-800/40 text-xs text-amber-200/90 italic mb-3">
                    Dedication: "{completedDonation.dedication}"
                  </div>
                )}

                <div className="pt-3 border-t border-purple-800/40 flex items-center justify-between text-[10px] text-slate-400">
                  <span>Official Humanitarian Tax Receipt • Addis Ababa</span>
                  <span className="text-emerald-400 font-semibold">STATUS: VERIFIED & COMPLETED</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <button
                  id="print-receipt-button"
                  onClick={handlePrint}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-purple-900/60 hover:bg-purple-800 text-slate-200 hover:text-white border border-purple-700/50 text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>{t.donations.printReceipt}</span>
                </button>

                <button
                  id="close-success-modal-btn"
                  onClick={() => {
                    setCompletedDonation(null);
                    onClose();
                  }}
                  className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-fuchsia-600 to-rose-600 text-white text-xs font-bold shadow-lg hover:brightness-110 cursor-pointer"
                >
                  {t.donations.close}
                </button>
              </div>
            </div>
          ) : (
            /* Donation Form */
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Frequency Selector: One-Time or Monthly */}
              <div className="flex rounded-xl bg-purple-950/70 p-1 border border-purple-800/50">
                <button
                  type="button"
                  onClick={() => setFrequency('one-time')}
                  className={`flex-1 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    frequency === 'one-time'
                      ? 'bg-gradient-to-r from-fuchsia-600 to-rose-600 text-white shadow'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {t.donations.frequency.oneTime}
                </button>
                <button
                  type="button"
                  onClick={() => setFrequency('monthly')}
                  className={`flex-1 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    frequency === 'monthly'
                      ? 'bg-gradient-to-r from-fuchsia-600 to-rose-600 text-white shadow'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {t.donations.frequency.monthly}
                </button>
              </div>

              {/* Currency Selector */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">
                  Select Currency / العملة
                </label>
                <div className="grid grid-cols-5 gap-2">
                  {(['USD', 'EUR', 'ETB', 'GBP', 'SAR'] as Currency[]).map((curr) => (
                    <button
                      key={curr}
                      type="button"
                      onClick={() => {
                        setCurrency(curr);
                        setCustomAmount('');
                        setSelectedAmount(getPresets(curr)[2]);
                      }}
                      className={`py-2 px-1 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                        currency === curr
                          ? 'bg-purple-900 border-amber-400 text-amber-300 shadow-md'
                          : 'bg-purple-950/40 border-purple-800/40 text-slate-300 hover:bg-purple-900/40'
                      }`}
                    >
                      <span>{curr}</span>
                      <span className="block text-[10px] text-slate-400">
                        {CURRENCY_SYMBOLS[curr]}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Amount Presets */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">
                  Choose Donation Amount ({currency})
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                  {presets.map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => {
                        setSelectedAmount(amt);
                        setCustomAmount('');
                      }}
                      className={`py-3 px-2 rounded-xl text-center font-bold text-sm sm:text-base border cursor-pointer transition-all ${
                        !customAmount && selectedAmount === amt
                          ? 'bg-gradient-to-b from-pink-600 to-rose-600 border-pink-400 text-white shadow-lg shadow-pink-950/50 scale-102'
                          : 'bg-purple-950/50 border-purple-800/50 text-slate-200 hover:border-purple-600'
                      }`}
                    >
                      {currentSymbol}
                      {amt.toLocaleString()}
                    </button>
                  ))}
                </div>

                {/* Custom Amount Input */}
                <div className="mt-3 relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-semibold">
                    {currentSymbol}
                  </span>
                  <input
                    type="number"
                    min="1"
                    placeholder={t.donations.customAmount}
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-purple-950/60 border border-purple-800/50 text-white placeholder:text-slate-500 text-sm focus:outline-none focus:border-amber-400 transition-colors"
                  />
                </div>
              </div>

              {/* Designated Program Selector */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Allocate Donation To
                </label>
                <select
                  value={targetProgram}
                  onChange={(e) => setTargetProgram(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-purple-950/70 border border-purple-800/50 text-white text-xs sm:text-sm focus:outline-none focus:border-amber-400"
                >
                  <option value="Where Needed Most">Where Needed Most (Highest Priority in Addis Ababa)</option>
                  <option value="Childcare & Protection">01. Childcare & Protection (Safe Daycare for Working Mothers)</option>
                  <option value="Education Support">02. Education Support (Books, Uniforms, Fees & Tutoring)</option>
                  <option value="Women’s Economic Empowerment">03. Women’s Economic Empowerment (Vocational & Micro-Grants)</option>
                  <option value="Women’s Protection">04. Women’s Protection (Safety & Gender Dignity Support)</option>
                  <option value="Youth & Community Support">05. Youth & Community Support (Elders & Disability Support)</option>
                  <option value="Community Food Aid & Support">Emergency Food Relief (Direct Nutrition Packages)</option>
                </select>
              </div>

              {/* Payment Methods */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">
                  Payment Method / طريقة الدفع
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`p-3 rounded-xl border text-xs font-medium flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                      paymentMethod === 'card'
                        ? 'bg-purple-900 border-amber-400 text-amber-300'
                        : 'bg-purple-950/40 border-purple-800/40 text-slate-300'
                    }`}
                  >
                    <CreditCard className="w-5 h-5" />
                    <span>Credit Card</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('telebirr')}
                    className={`p-3 rounded-xl border text-xs font-medium flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                      paymentMethod === 'telebirr'
                        ? 'bg-purple-900 border-amber-400 text-amber-300'
                        : 'bg-purple-950/40 border-purple-800/40 text-slate-300'
                    }`}
                  >
                    <Smartphone className="w-5 h-5 text-emerald-400" />
                    <span>Telebirr / CBE</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('paypal')}
                    className={`p-3 rounded-xl border text-xs font-medium flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                      paymentMethod === 'paypal'
                        ? 'bg-purple-900 border-amber-400 text-amber-300'
                        : 'bg-purple-950/40 border-purple-800/40 text-slate-300'
                    }`}
                  >
                    <span className="text-base font-bold text-sky-400">P</span>
                    <span>PayPal</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('bank_transfer')}
                    className={`p-3 rounded-xl border text-xs font-medium flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                      paymentMethod === 'bank_transfer'
                        ? 'bg-purple-900 border-amber-400 text-amber-300'
                        : 'bg-purple-950/40 border-purple-800/40 text-slate-300'
                    }`}
                  >
                    <Building className="w-5 h-5 text-amber-400" />
                    <span>Bank Transfer</span>
                  </button>
                </div>
              </div>

              {/* Dynamic Payment Details Area */}
              {paymentMethod === 'card' && (
                <div className="p-4 rounded-2xl bg-purple-950/40 border border-purple-800/40 space-y-3">
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">
                      {t.donations.cardNumber}
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        required
                        placeholder="4242 •••• •••• 4242"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-[#120622] border border-purple-700/50 text-white text-xs sm:text-sm font-mono focus:outline-none focus:border-amber-400"
                      />
                      <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1.5 text-[10px] text-slate-400 font-bold">
                        <span>VISA</span>
                        <span>MC</span>
                        <span>MADA</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] text-slate-400 mb-1">
                        {t.donations.expiry}
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="12 / 28"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-[#120622] border border-purple-700/50 text-white text-xs sm:text-sm font-mono focus:outline-none focus:border-amber-400"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-slate-400 mb-1">
                        {t.donations.cvc}
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="382"
                        maxLength={4}
                        value={cardCvc}
                        onChange={(e) => setCardCvc(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-[#120622] border border-purple-700/50 text-white text-xs sm:text-sm font-mono focus:outline-none focus:border-amber-400"
                      />
                    </div>
                  </div>
                </div>
              )}

              {paymentMethod === 'telebirr' && (
                <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-800/40 space-y-3">
                  <div className="flex items-center justify-between text-xs text-emerald-300">
                    <span className="font-semibold">Telebirr & CBE Birr Mobile Checkout</span>
                    <span className="bg-emerald-900/60 px-2 py-0.5 rounded text-[10px]">
                      Addis Ababa Instant
                    </span>
                  </div>
                  <p className="text-xs text-slate-300">
                    Official Merchant Code: <strong className="text-amber-300">{BANK_DETAILS.telebirrMerchant}</strong> or Phone: <strong className="text-amber-300">{BANK_DETAILS.telebirrPhone}</strong>
                  </p>
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">
                      Your Registered Mobile Number (for payment prompt)
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+251 9•• ••• •••"
                      value={mobileWalletNumber}
                      onChange={(e) => setMobileWalletNumber(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-[#120622] border border-purple-700/50 text-white text-xs sm:text-sm focus:outline-none focus:border-emerald-400"
                    />
                  </div>
                </div>
              )}

              {paymentMethod === 'paypal' && (
                <div className="p-4 rounded-2xl bg-sky-950/30 border border-sky-800/40 text-xs text-slate-200">
                  <p>
                    You will be directed to complete your secure PayPal payment for{' '}
                    <strong className="text-amber-300">
                      {currentSymbol}
                      {finalAmount.toLocaleString()} {currency}
                    </strong>
                    . Instant receipt will be provided upon confirmation.
                  </p>
                </div>
              )}

              {paymentMethod === 'bank_transfer' && (
                <div className="p-4 rounded-2xl bg-purple-950/60 border border-purple-800/40 text-xs text-slate-300 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="text-amber-300 font-bold text-sm">
                      {BANK_DETAILS.bankName}
                    </div>
                    <span className="text-[10px] bg-amber-400/20 text-amber-300 border border-amber-400/30 px-2 py-0.5 rounded-full font-semibold">
                      {currentLang === 'ar' ? 'حساب التبرع الرسمي' : currentLang === 'am' ? 'ኦፊሴላዊ የልገሳ ሂሳብ' : 'Official Donation Account'}
                    </span>
                  </div>
                  <div>Account Name: <strong className="text-white">{BANK_DETAILS.accountName}</strong></div>
                  <div className="flex items-center justify-between gap-2 p-2 rounded-xl bg-purple-900/60 border border-purple-700/50">
                    <div>
                      <span className="text-[11px] text-slate-400 block">{currentLang === 'ar' ? 'رقم الحساب البنكي' : 'Account Number'}:</span>
                      <strong className="text-white font-mono text-sm tracking-wider">{BANK_DETAILS.accountNumber}</strong>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard.writeText(BANK_DETAILS.accountNumber);
                        setCopiedAccount(true);
                        setTimeout(() => setCopiedAccount(false), 2000);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-purple-950 font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer shrink-0 shadow"
                    >
                      {copiedAccount ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-purple-950" />
                          <span>{currentLang === 'ar' ? 'تم النسخ!' : 'Copied!'}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-purple-950" />
                          <span>{currentLang === 'ar' ? 'نسخ الحساب' : 'Copy Account'}</span>
                        </>
                      )}
                    </button>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-slate-400">
                    <div>SWIFT / BIC: <strong className="text-slate-200 font-mono">{BANK_DETAILS.swiftCode}</strong></div>
                    <div>Branch: <strong className="text-slate-200">{BANK_DETAILS.branch}</strong></div>
                  </div>
                </div>
              )}

              {/* Donor Contact Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">
                    {t.donations.nameOnCard}
                  </label>
                  <input
                    type="text"
                    required={!isAnonymous}
                    placeholder="e.g. Johnathan Smith"
                    value={donorName}
                    onChange={(e) => setDonorName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-purple-950/50 border border-purple-800/50 text-white text-xs sm:text-sm focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">
                    {t.donations.email}
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="name@domain.com"
                    value={donorEmail}
                    onChange={(e) => setDonorEmail(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-purple-950/50 border border-purple-800/50 text-white text-xs sm:text-sm focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              {/* Dedication and Anonymous Options */}
              <div className="space-y-2 text-xs">
                <div>
                  <input
                    type="text"
                    placeholder={t.donations.dedicationOptional}
                    value={dedication}
                    onChange={(e) => setDedication(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-purple-950/40 border border-purple-800/40 text-slate-200 text-xs focus:outline-none focus:border-amber-400"
                  />
                </div>

                <label className="flex items-center gap-2 text-slate-400 cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    checked={isAnonymous}
                    onChange={(e) => setIsAnonymous(e.target.checked)}
                    className="rounded border-purple-700 text-pink-600 focus:ring-pink-500"
                  />
                  <span>{t.donations.anonymousCheckbox}</span>
                </label>
              </div>

              {/* Submit CTA */}
              <button
                id="submit-electronic-donation-btn"
                type="submit"
                disabled={isProcessing || finalAmount <= 0}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-fuchsia-600 via-pink-600 to-rose-600 hover:from-fuchsia-500 hover:to-rose-500 text-white font-bold text-base shadow-xl shadow-pink-950/50 hover:shadow-pink-700/50 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isProcessing ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>{t.donations.processing}</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-5 h-5" />
                    <span>
                      {t.donations.submitDonation} ({currentSymbol}
                      {finalAmount.toLocaleString()} {currency})
                    </span>
                  </>
                )}
              </button>

              <div className="text-center text-[10px] text-slate-400 flex items-center justify-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                <span>100% Tax-Deductible Non-Profit Donation • Direct Grassroots Impact</span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
