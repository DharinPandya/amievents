import { useEffect, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Play } from 'lucide-react';
import { K, sb } from '@/lib/site';

type V = { id: string; title: string; youtube_id: string };

const VideosSection = () => {
  const [rows, setRows] = useState<V[]>([]);
  const [playing, setPlaying] = useState<string | null>(null);
  useEffect(() => {
    if (!sb) return;
    Promise.resolve(sb.from('videos').select('*').order('sort').order('created_at', { ascending: false }))
      .then(({ data, error }: any) => { if (!error && data) setRows(data); });
  }, []);

  return (
    <section id="videos" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Badge className="bg-red-100 text-red-800 mb-4">Watch Our Work</Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-red-900 mb-4">
            Event <span className="text-yellow-600">Videos</span>
          </h2>
          <p className="text-lg text-red-700 max-w-2xl mx-auto">A glimpse of the celebrations we have created for our families.</p>
        </div>
        {rows.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rows.map((v) => (
              <div key={v.id} className="rounded-2xl overflow-hidden shadow-lg bg-white border border-yellow-100">
                <div className="relative aspect-video bg-black">
                  {playing === v.id ? (
                    <iframe className="absolute inset-0 w-full h-full" src={`https://www.youtube-nocookie.com/embed/${v.youtube_id}?autoplay=1&rel=0`}
                      title={v.title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
                  ) : (
                    <button onClick={() => setPlaying(v.id)} className="absolute inset-0 w-full h-full group" aria-label={`Play ${v.title}`}>
                      <img src={`https://i.ytimg.com/vi/${v.youtube_id}/hqdefault.jpg`} alt={v.title} loading="lazy" className="w-full h-full object-cover" />
                      <span className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/30 transition-colors">
                        <span className="w-16 h-16 rounded-full bg-red-700 text-white flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform"><Play className="w-7 h-7 ml-1" fill="currentColor" /></span>
                      </span>
                    </button>
                  )}
                </div>
                <div className="p-4 font-semibold text-red-900">{v.title}</div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-red-700">Our event videos are on YouTube. Tap the button below to watch them.</p>
        )}
        <div className="text-center mt-10">
          <a href={K.YOUTUBE} target="_blank" rel="noopener noreferrer">
            <Button className="bg-red-700 hover:bg-red-800 rounded-2xl px-8">More on our YouTube channel</Button>
          </a>
        </div>
      </div>
    </section>
  );
};
export default VideosSection;
