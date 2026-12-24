import { Phone } from 'lucide-react';
import { callHref, waHref } from '@/lib/site';

const FloatingContact = () => (
  <div className="fixed right-3 bottom-4 z-50 flex flex-col gap-3">
    <a href={callHref} aria-label="Call Ami Events" className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-red-900 text-white flex items-center justify-center shadow-xl hover:scale-110 transition-transform">
      <Phone className="w-6 h-6" />
    </a>
    <a href={waHref()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp Ami Events" className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-green-500 text-white flex items-center justify-center shadow-xl hover:scale-110 transition-transform">
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7"><path d="M20.5 3.5A11.8 11.8 0 0 0 2.1 17.8L1 23l5.3-1.4A11.8 11.8 0 1 0 20.5 3.5zM12 21.1a9.1 9.1 0 0 1-4.6-1.3l-.3-.2-3.1.8.8-3-.2-.3A9.1 9.1 0 1 1 12 21.1zm5-6.8c-.3-.1-1.6-.8-1.9-.9-.3-.1-.4-.1-.6.1l-.9 1.1c-.2.2-.3.2-.6.1a7.4 7.4 0 0 1-3.7-3.2c-.3-.5.3-.5.8-1.5.1-.2 0-.3 0-.5l-.9-2c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2c0 1.3.9 2.5 1 2.7.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.6-.7 1.8-1.3.2-.6.2-1.1.2-1.3-.1-.1-.3-.2-.6-.3z"/></svg>
    </a>
  </div>
);
export default FloatingContact;
