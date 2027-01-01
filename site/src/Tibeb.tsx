import thin from './patterns/tibeb-thin.svg';
import full from './patterns/tibeb.svg';

/** A band of tibeb, the embroidered hem of traditional Ethiopian dress. Decoration only. */
export function Tibeb({ narrow = false, className = '' }: { narrow?: boolean; className?: string }) {
  return (
    <div
      aria-hidden
      className={`w-full bg-repeat-x bg-center ${narrow ? 'h-2.5' : 'h-[42px]'} ${className}`}
      style={{ backgroundImage: `url("${narrow ? thin : full}")` }}
    />
  );
}
