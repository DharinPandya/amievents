import { createClient } from '@supabase/supabase-js';

declare global { interface Window { SITE?: any; CONTENT?: any } }

// Phone numbers, address, social links etc. come from public/content.js (easy to edit).
export const K: any = window.CONTENT || {};
const S: any = window.SITE || {};

export const sb = S.SUPABASE_URL && S.SUPABASE_ANON_KEY && !String(S.SUPABASE_URL).includes('PASTE')
  ? createClient(S.SUPABASE_URL, S.SUPABASE_ANON_KEY) : null;

export const norm = (n: string) => String(n || '').toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, ' ').trim();

export const phones: { display: string; tel: string }[] = (K.PHONES || []).filter(
  (p: any, i: number, a: any[]) => a.findIndex((x) => x.tel === p.tel) === i);
export const callHref = 'tel:' + (phones[0]?.tel || '');
export const waHref = (text = 'Hello Ami Events, I would like to know more about your event services.') =>
  `https://wa.me/${K.WHATSAPP}?text=${encodeURIComponent(text)}`;
export const mapsHref = K.MAPS_LINK ||
  'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(K.MAP_QUERY || '');
export const yearsCount = () => (new Date().getFullYear() - (K.SINCE || 2010)) + '+';

export type Section = { id: string; name: string; parent_id: string | null; sort: number };
export type Photo = { url: string; caption?: string | null };

let sectionsCache: Promise<Section[]> | null = null;
export const getSections = (): Promise<Section[]> => {
  if (!sb) return Promise.resolve([]);
  if (!sectionsCache) {
    sectionsCache = Promise.resolve(sb.from('sections').select('id,name,parent_id,sort').order('sort').order('created_at'))
      .then(({ data }: any) => (data || []) as Section[]).catch(() => []);
  }
  return sectionsCache;
};

export async function getPhotos(sectionId: string, from: number, to: number): Promise<Photo[]> {
  if (!sb) return [];
  const q = (cols: string) => sb.from('photos').select(cols).eq('section_id', sectionId)
    .order('created_at', { ascending: false }).range(from, to);
  let { data, error }: any = await q('url, caption');
  if (error) ({ data } = await q('url'));
  return data || [];
}
