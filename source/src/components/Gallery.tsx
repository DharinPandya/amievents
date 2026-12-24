import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { getPhotos, getSections, norm, sb, Photo, Section } from '@/lib/site';

const PAGE = 24;

// Shows photos uploaded through the admin page for one category.
// "names" lists the category names (as written in the admin page); if several are given, tabs appear.
const Gallery = ({ names, title = 'Our Work Gallery' }: { names: string[]; title?: string }) => {
  const [secs, setSecs] = useState<Section[]>([]);
  const [active, setActive] = useState(0);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [more, setMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [lb, setLb] = useState<number | null>(null);

  useEffect(() => {
    getSections().then((all) => {
      const found = names.map((n) => all.find((s) => norm(s.name) === norm(n))).filter(Boolean) as Section[];
      setSecs(found);
      if (!found.length) setLoading(false);
    });
  }, [names.join('|')]);

  const sec = secs[active];
  useEffect(() => {
    if (!sec) return;
    setLoading(true); setPhotos([]);
    getPhotos(sec.id, 0, PAGE - 1).then((p) => { setPhotos(p); setMore(p.length === PAGE); setLoading(false); });
  }, [sec?.id]);

  const loadMore = async () => {
    const p = await getPhotos(sec.id, photos.length, photos.length + PAGE - 1);
    setPhotos((x) => [...x, ...p]); setMore(p.length === PAGE);
  };

  useEffect(() => {
    if (lb === null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLb(null);
      if (e.key === 'ArrowRight') setLb((i) => (i === null ? i : Math.min(photos.length - 1, i + 1)));
      if (e.key === 'ArrowLeft') setLb((i) => (i === null ? i : Math.max(0, i - 1)));
    };
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k);
  }, [lb, photos.length]);

  if (!sb) return null;
  return (
    <div className="mb-12">
      <h2 className="text-3xl font-bold text-red-900 text-center mb-6">{title}</h2>
      {secs.length > 1 && (
        <div className="flex flex-wrap justify-center gap-2 mb-6">
          {secs.map((s, i) => (
            <button key={s.id} onClick={() => setActive(i)}
              className={`px-5 py-2 rounded-full text-sm font-medium border transition-colors ${i === active ? 'bg-red-800 text-white border-red-800' : 'bg-white text-red-800 border-red-200 hover:bg-red-50'}`}>
              {s.name}
            </button>
          ))}
        </div>
      )}
      {!loading && !photos.length && (
        <p className="text-center text-red-700">Photos for this category will be added soon.</p>
      )}
      <div className="columns-2 md:columns-3 lg:columns-4 gap-3">
        {photos.map((p, i) => (
          <button key={p.url + i} onClick={() => setLb(i)} className="relative block w-full mb-3 overflow-hidden rounded-2xl shadow-md group">
            <img src={p.url} alt={p.caption || sec?.name} loading="lazy" className="w-full block transition-transform duration-500 group-hover:scale-105" />
            {p.caption && <span className="absolute inset-x-0 bottom-0 p-2 text-xs text-white text-left bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">{p.caption}</span>}
          </button>
        ))}
      </div>
      {more && <div className="text-center mt-4"><Button onClick={loadMore} className="bg-red-700 hover:bg-red-800">Load more photos</Button></div>}

      {lb !== null && photos[lb] && (
        <div className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4" onClick={() => setLb(null)}>
          <button className="absolute top-4 right-4 text-white" aria-label="Close"><X className="w-8 h-8" /></button>
          <button className="absolute left-3 text-white" aria-label="Previous" onClick={(e) => { e.stopPropagation(); setLb(Math.max(0, lb - 1)); }}><ChevronLeft className="w-10 h-10" /></button>
          <figure className="max-w-5xl max-h-full text-center" onClick={(e) => e.stopPropagation()}>
            <img src={photos[lb].url} alt={photos[lb].caption || ''} className="max-h-[85vh] max-w-full mx-auto rounded-lg" />
            {photos[lb].caption && <figcaption className="text-white mt-3">{photos[lb].caption}</figcaption>}
          </figure>
          <button className="absolute right-3 text-white" aria-label="Next" onClick={(e) => { e.stopPropagation(); setLb(Math.min(photos.length - 1, lb + 1)); }}><ChevronRight className="w-10 h-10" /></button>
        </div>
      )}
    </div>
  );
};
export default Gallery;
