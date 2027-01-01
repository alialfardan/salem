import { type FormEvent, useEffect, useRef, useState } from 'react';
import { Building, Check, Copy, Heart, Send, ShieldCheck, Smartphone, X } from 'lucide-react';
import { whatsappLink } from './links.ts';
import { BANK_DETAILS, CURRENCY_SYMBOLS } from './originalContent.ts';
import { useSay } from './phrases.ts';
import type { Text } from './translations.ts';

type Currency = keyof typeof CURRENCY_SYMBOLS;

const CURRENCIES = Object.keys(CURRENCY_SYMBOLS) as Currency[];
const PROGRAM_OPTIONS = [
  ['Where Needed Most', 'Where Needed Most (Highest Priority in Addis Ababa)'],
  ['Childcare & Protection', '01. Childcare & Protection (Safe Daycare for Working Mothers)'],
  ['Education Support', '02. Education Support (Books, Uniforms, Fees & Tutoring)'],
  ['Women’s Economic Empowerment', '03. Women’s Economic Empowerment (Vocational & Micro-Grants)'],
  ['Women’s Protection', '04. Women’s Protection (Safety & Gender Dignity Support)'],
  ['Youth & Community Support', '05. Youth & Community Support (Elders & Disability Support)'],
  ['Community Food Aid & Support', 'Emergency Food Relief (Direct Nutrition Packages)'],
];

const presetsFor = (currency: Currency) => {
  if (currency === 'ETB') return [1000, 2500, 5000, 15000, 30000];
  if (currency === 'SAR') return [100, 250, 500, 1000, 2500];
  return [25, 50, 100, 250, 500];
};

/**
 * The original donation window. The site cannot take payments, so it gives the
 * bank and Telebirr details and sends the donor's choices by WhatsApp.
 */
export function DonationModal({ t, program, onClose }: { t: Text; program: string; onClose: () => void }) {
  const say = useSay();
  const ref = useRef<HTMLDialogElement>(null);
  const [frequency, setFrequency] = useState<'oneTime' | 'monthly'>('oneTime');
  const [currency, setCurrency] = useState<Currency>('USD');
  const [amount, setAmount] = useState(100);
  const [custom, setCustom] = useState('');
  const [method, setMethod] = useState<'telebirr' | 'bank'>('bank');
  const [target, setTarget] = useState(program);
  const [name, setName] = useState('');
  const [dedication, setDedication] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    ref.current?.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  const symbol = CURRENCY_SYMBOLS[currency];
  const finalAmount = custom ? Number(custom) || 0 : amount;
  const options = PROGRAM_OPTIONS.some(([value]) => value === program) ? PROGRAM_OPTIONS : [[program, program.split(': ').map(say).join(': ')], ...PROGRAM_OPTIONS];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const lines = [
      'Hello Salem Canaan, I would like to donate.',
      `Amount: ${finalAmount.toLocaleString('en')} ${currency} (${frequency === 'monthly' ? 'monthly' : 'one-time'})`,
      `For: ${target}`,
      `By: ${method === 'bank' ? 'bank transfer' : 'Telebirr / CBE Birr'}`,
      name.trim() && `Name: ${name.trim()}`,
      dedication.trim() && `Dedication: ${dedication.trim()}`,
    ];
    window.open(whatsappLink(lines.filter(Boolean).join('\n')), '_blank', 'noopener');
  };

  const copyAccount = async () => {
    try {
      await navigator.clipboard.writeText(BANK_DETAILS.accountNumber);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: the number stays selectable on the page.
    }
  };

  const choice = (on: boolean) =>
    on ? 'bg-purple-900 border-amber-400 text-amber-300' : 'bg-purple-950/40 border-purple-800/40 text-slate-300 hover:bg-purple-900/40';
  const field =
    'w-full px-3 py-2.5 rounded-xl bg-purple-950/60 border border-purple-800/50 text-white placeholder:text-slate-400 text-sm';

  return (
    <dialog
      ref={ref}
      aria-labelledby="donation-title"
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
      className="m-auto w-[calc(100%-1.5rem)] max-w-2xl bg-[#140827] border border-purple-700/60 rounded-3xl shadow-2xl text-slate-100 overflow-hidden backdrop:bg-black/80"
    >
      <div className="bg-gradient-to-r from-purple-950 via-fuchsia-950 to-rose-950 px-6 py-4 border-b border-purple-800/40 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-pink-500/20 text-pink-400 border border-pink-500/30">
            <Heart className="w-5 h-5 fill-current" aria-hidden />
          </div>
          <div>
            <h2 id="donation-title" className="text-lg font-bold text-white">{t.nav.donateNow}</h2>
            <p className="text-[11px] text-slate-300">{t.ui.bankTitle}</p>
          </div>
        </div>
        <button type="button" onClick={() => ref.current?.close()} aria-label={t.donations.close} className="p-2 rounded-xl bg-purple-900/40 hover:bg-purple-800/60 text-slate-300 hover:text-white cursor-pointer">
          <X className="w-5 h-5" aria-hidden />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="p-6 sm:p-8 max-h-[75vh] overflow-y-auto space-y-6">
        <div className="flex rounded-xl bg-purple-950/70 p-1 border border-purple-800/50">
          {(['oneTime', 'monthly'] as const).map((value) => (
            <button
              key={value}
              type="button"
              aria-pressed={frequency === value}
              onClick={() => setFrequency(value)}
              className={`flex-1 py-2 rounded-lg text-xs sm:text-sm font-semibold cursor-pointer ${
                frequency === value ? 'bg-gradient-to-r from-fuchsia-600 to-rose-600 text-white shadow' : 'text-slate-300 hover:text-white'
              }`}
            >
              {t.donations.frequency[value]}
            </button>
          ))}
        </div>

        <fieldset>
          <legend className="text-xs font-semibold text-slate-300 mb-2">{say('Select Currency')}</legend>
          <div className="grid grid-cols-5 gap-2">
            {CURRENCIES.map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={currency === value}
                onClick={() => {
                  setCurrency(value);
                  setCustom('');
                  setAmount(presetsFor(value)[2]);
                }}
                className={`py-2 px-1 rounded-xl text-xs font-bold border cursor-pointer ${choice(currency === value)}`}
              >
                <span>{value}</span>
                <span className="block text-[10px] text-slate-400">{CURRENCY_SYMBOLS[value]}</span>
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="text-xs font-semibold text-slate-300 mb-2">{say('Choose Donation Amount')} ({currency})</legend>
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
            {presetsFor(currency).map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={!custom && amount === value}
                onClick={() => {
                  setAmount(value);
                  setCustom('');
                }}
                className={`py-3 px-2 rounded-xl text-center font-bold text-sm border cursor-pointer ${
                  !custom && amount === value
                    ? 'bg-gradient-to-b from-pink-600 to-rose-600 border-pink-400 text-white shadow-lg shadow-pink-950/50'
                    : 'bg-purple-950/50 border-purple-800/50 text-slate-200 hover:border-purple-600'
                }`}
              >
                {symbol}{value.toLocaleString('en')}
              </button>
            ))}
          </div>
          <input
            type="number"
            min="1"
            step="any"
            aria-label={t.donations.customAmount}
            placeholder={`${symbol} ${t.donations.customAmount}`}
            value={custom}
            onChange={(e) => setCustom(e.target.value)}
            className={`mt-3 ${field}`}
          />
        </fieldset>

        <label className="block text-xs font-semibold text-slate-300">
          {say('Allocate Donation To')}
          <select value={target} onChange={(e) => setTarget(e.target.value)} className={`mt-1.5 ${field}`}>
            {options.map(([value, label]) => <option key={value} value={value}>{say(label)}</option>)}
          </select>
        </label>

        <fieldset>
          <legend className="text-xs font-semibold text-slate-300 mb-2">{say('Payment Method')}</legend>
          <div className="grid grid-cols-2 gap-2">
            {([['bank', Building, 'text-amber-400', 'Bank Transfer'], ['telebirr', Smartphone, 'text-emerald-400', 'Telebirr / CBE']] as const).map(
              ([value, Icon, color, label]) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={method === value}
                  onClick={() => setMethod(value)}
                  className={`p-3 rounded-xl border text-xs font-medium flex flex-col items-center gap-1.5 cursor-pointer ${choice(method === value)}`}
                >
                  <Icon className={`w-5 h-5 ${color}`} aria-hidden />
                  {say(label)}
                </button>
              )
            )}
          </div>
        </fieldset>

        {method === 'bank' ? (
          <div className="p-4 rounded-2xl bg-purple-950/60 border border-purple-800/40 text-xs text-slate-300 space-y-2.5">
            <div className="text-amber-300 font-bold text-sm">{say(BANK_DETAILS.bankName)}</div>
            <div>{t.ui.accountName}: <strong className="text-white">{BANK_DETAILS.accountName}</strong></div>
            <div className="flex items-center justify-between gap-2 p-2 rounded-xl bg-purple-900/60 border border-purple-700/50">
              <div>
                <span className="text-[11px] text-slate-300 block">{t.ui.accountNumber}</span>
                <strong dir="ltr" className="text-white font-mono text-sm tracking-wider">{BANK_DETAILS.accountNumber}</strong>
              </div>
              <button type="button" onClick={copyAccount} className="px-3 py-2 rounded-lg bg-amber-400 hover:bg-amber-300 text-purple-950 font-bold flex items-center gap-1.5 cursor-pointer">
                {copied ? <Check className="w-3.5 h-3.5" aria-hidden /> : <Copy className="w-3.5 h-3.5" aria-hidden />}
                <span aria-live="polite">{copied ? t.ui.copied : t.ui.copy}</span>
              </button>
            </div>
            <div>SWIFT / BIC: <strong className="text-slate-200 font-mono">{BANK_DETAILS.swiftCode}</strong></div>
            <div>{say('Branch')}: <strong className="text-slate-200">{say(BANK_DETAILS.branch)}</strong></div>
          </div>
        ) : (
          <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-800/40 text-xs text-slate-300 space-y-2">
            <div className="font-semibold text-emerald-300">Telebirr & CBE Birr</div>
            <div>Telebirr: <strong dir="ltr" className="text-white font-mono">{BANK_DETAILS.telebirrPhone}</strong></div>
            <div>CBE Birr: <strong dir="ltr" className="text-white font-mono">{BANK_DETAILS.cbeBirrAccount}</strong></div>
          </div>
        )}

        <div className="space-y-3">
          <input aria-label={t.contact.form.name} placeholder={t.contact.form.name} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className={field} />
          <input aria-label={t.donations.dedicationOptional} placeholder={t.donations.dedicationOptional} value={dedication} onChange={(e) => setDedication(e.target.value)} className={field} />
        </div>

        <button
          type="submit"
          disabled={finalAmount <= 0}
          className="w-full py-4 rounded-2xl bg-gradient-to-r from-fuchsia-600 via-pink-600 to-rose-600 hover:from-fuchsia-500 hover:to-rose-500 disabled:opacity-50 text-white font-bold text-base shadow-xl flex items-center justify-center gap-2 cursor-pointer"
        >
          <Send className="w-5 h-5" aria-hidden />
          {t.ui.sendWhatsapp} ({symbol}{finalAmount.toLocaleString('en')} {currency})
        </button>
        <p className="text-center text-xs text-slate-300">{t.ui.after}</p>
        <p className="text-center text-xs text-slate-400 flex items-center justify-center gap-2">
          <ShieldCheck className="w-3.5 h-3.5 text-amber-400 shrink-0" aria-hidden />
          {t.ui.safety}
        </p>
      </form>
    </dialog>
  );
}
