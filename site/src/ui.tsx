import type { ReactNode } from 'react';
import type { Language } from './config.ts';
import { Mesob } from './Mesob.tsx';
import type { Text } from './translations.ts';

export interface PageProps {
  t: Text;
  lang: Language;
}

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative isolate overflow-clip py-12 sm:py-20 bg-[#0e0717]">
      <Mesob place="end" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">{children}</div>
    </div>
  );
}
