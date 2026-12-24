import { K } from '@/lib/site';

const ICONS: Record<string, string> = {
  Instagram: 'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 0 1 12 7.5zm0 2a2.5 2.5 0 1 0 2.5 2.5A2.5 2.5 0 0 0 12 9.5zM17.2 6a1.1 1.1 0 1 1-1.1 1.1A1.1 1.1 0 0 1 17.2 6z',
  YouTube: 'M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3L10 15z',
  Facebook: 'M14 8.5V6.8c0-.8.2-1.3 1.4-1.3H17V2.2C16.7 2.2 15.8 2 14.7 2 12.3 2 10.7 3.4 10.7 6v2.5H8v3.4h2.7V22H14V11.9h2.6l.4-3.4H14z',
};

export const socials = (): [string, string][] =>
  ([['Instagram', K.INSTAGRAM], ['YouTube', K.YOUTUBE], ['Facebook', K.FACEBOOK]] as [string, string][]).filter((x) => x[1]);

export const SocialRow = ({ className = '', btn = 'w-12 h-12' }: { className?: string; btn?: string }) => (
  <div className={`flex gap-3 ${className}`}>
    {socials().map(([name, url]) => (
      <a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={`Ami Events on ${name}`} title={name}
         className={`${btn} rounded-full flex items-center justify-center border-2 border-white/80 text-white bg-white/10 backdrop-blur hover:bg-yellow-400 hover:border-yellow-400 hover:text-red-900 transition-all duration-300 hover:scale-110`}>
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d={ICONS[name]} /></svg>
      </a>
    ))}
  </div>
);

// Left-side bar: appears only after the visitor scrolls past the first page.
import { useEffect, useState } from 'react';
export const SideSocial = () => {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const f = () => setShow(window.scrollY > Math.max(200, window.innerHeight * 0.7));
    f(); window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);
  return (
    <div className={`fixed left-3 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-3 transition-all duration-300 ${show ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-6 pointer-events-none'}`}>
      {socials().map(([name, url]) => (
        <a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={`Ami Events on ${name}`} title={name}
           className="w-11 h-11 rounded-full flex items-center justify-center bg-red-900 text-white shadow-lg hover:bg-yellow-500 transition-colors">
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d={ICONS[name]} /></svg>
        </a>
      ))}
    </div>
  );
};
