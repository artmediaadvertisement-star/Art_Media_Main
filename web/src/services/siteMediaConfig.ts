// Shared, browser-safe contract. Only registered sources can be replaced.
export interface SiteImageReplacement {
  imagePath: string;
  alt: string | null;
  updatedAt: string;
}
export type SiteImageOverrides = Record<string, SiteImageReplacement>;
export interface SiteImageSlot {
  source: string;
  preview: string;
  title: string;
  group: string;
  uses: string[];
  replacement?: SiteImageReplacement;
  inherited?: boolean;
}
export function teamImageKey(name: string) {
  return 'team:' + name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}
export function siteImageKey(source: string): string {
  if (!source) return '';
  if (source.startsWith('team:')) return source;
  try {
    const u = new URL(source, 'https://artmediaadvt.com');
    if (!['https:', 'http:'].includes(u.protocol) || u.username || u.password) return '';
    const youtube = u.hostname === 'i.ytimg.com' && /^\/vi\/([\w-]+)\/[^/]+\.jpg$/.exec(u.pathname);
    if (youtube) return 'https://i.ytimg.com/vi/' + youtube[1] + '/maxresdefault.jpg';
    if (/^\/api\/gallery\/[a-z0-9-]+\/(image|thumbnail)$/.test(u.pathname)) return u.pathname.replace(/\/thumbnail$/, '/image');
    if (u.pathname.startsWith('/api/media/')) return u.pathname;
    if (['artmediaadvt.com','www.artmediaadvt.com','art-media-main.artmediaadvertisement.workers.dev','localhost','127.0.0.1'].includes(u.hostname)
      && /^\/(?:media|brand)\//.test(u.pathname)) return u.pathname;
    return source.startsWith('/') && !source.startsWith('//') ? source : u.href;
  } catch { return ''; }
}
