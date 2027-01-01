import mesob from './patterns/mesob.svg';

const BASE = 'absolute -z-10 max-w-none pointer-events-none';
const SIDE = `${BASE} top-0 w-[300px] sm:w-[460px] lg:w-[620px] opacity-35 sm:opacity-50 [mask-image:radial-gradient(circle,#000_35%,transparent_69%)]`;

/**
 * The woven Ethiopian basket behind a page header. The parent needs "relative isolate overflow-clip".
 * "sides" frames the title from both edges; "end" leaves the side where the text starts clear; "emblem" surrounds the emblem at the top of the page.
 */
export function Mesob({ place = 'sides' }: { place?: 'sides' | 'end' | 'emblem' }) {
  if (place === 'emblem') {
    return (
      <img
        src={mesob}
        alt=""
        className={`${BASE} top-[104px] sm:top-[136px] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[640px] sm:w-[820px] opacity-60 [mask-image:radial-gradient(circle,#000_21%,rgba(0,0,0,0.28)_30%,transparent_66%)]`}
      />
    );
  }
  if (place === 'end') {
    return <img src={mesob} alt="" className={`${SIDE} end-0 translate-x-[62%] rtl:-translate-x-[62%]`} />;
  }
  return (
    <>
      <img src={mesob} alt="" className={`${SIDE} left-0 -translate-x-[62%]`} />
      <img src={mesob} alt="" className={`${SIDE} right-0 translate-x-[62%]`} />
    </>
  );
}
