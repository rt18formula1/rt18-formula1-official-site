import { NextResponse } from 'next/server';
import { getNewsList, getPortfolioList, getAllAlbums, getEvents } from '@/lib/supabase-queries';

interface SitemapPage {
  url: string;
  priority: string;
  changefreq: string;
  lastmod?: string;
  /** Japanese path when this page has ja/en/zh-CN/es/fr/de/it/pt/nl/ko/ar/ru/tr/pl/sv/da/fi alternates. */
  alternateBase?: string;
}

function toLastmod(value?: string | null): string {
  if (!value) return new Date().toISOString();
  const normalized = value.endsWith('Z') || /[+-]\d{2}:\d{2}$/.test(value) ? value : value + 'Z';
  const d = new Date(normalized);
  return isNaN(d.getTime()) ? new Date().toISOString() : d.toISOString();
}

function englishPath(path: string): string {
  return path === '/' ? '/en' : `/en${path}`;
}

function chinesePath(path: string): string {
  return path === '/' ? '/zh' : `/zh${path}`;
}

function spanishPath(path: string): string {
  return path === '/' ? '/es' : `/es${path}`;
}

function frenchPath(path: string): string {
  return path === '/' ? '/fr' : `/fr${path}`;
}

function germanPath(path: string): string {
  return path === '/' ? '/de' : `/de${path}`;
}

function italianPath(path: string): string {
  return path === '/' ? '/it' : `/it${path}`;
}

function portuguesePath(path: string): string {
  return path === '/' ? '/pt' : `/pt${path}`;
}

function dutchPath(path: string): string {
  return path === '/' ? '/nl' : `/nl${path}`;
}

function koreanPath(path: string): string {
  return path === '/' ? '/ko' : `/ko${path}`;
}

function arabicPath(path: string): string {
  return path === '/' ? '/ar' : `/ar${path}`;
}

function russianPath(path: string): string {
  return path === '/' ? '/ru' : `/ru${path}`;
}

function turkishPath(path: string): string {
  return path === '/' ? '/tr' : `/tr${path}`;
}

function polishPath(path: string): string {
  return path === '/' ? '/pl' : `/pl${path}`;
}

function swedishPath(path: string): string {
  return path === '/' ? '/sv' : `/sv${path}`;
}

function danishPath(path: string): string {
  return path === '/' ? '/da' : `/da${path}`;
}

function finnishPath(path: string): string {
  return path === '/' ? '/fi' : `/fi${path}`;
}

/** Expand ja pages that have localized versions into ja + en + zh + es + fr + de + it + pt + nl + ko + ar + ru + tr + pl + sv + da + fi entries with hreflang alternates. */
function withLocalizedAlternates(pages: SitemapPage[]): SitemapPage[] {
  return pages.flatMap((page) =>
    page.alternateBase
      ? [
          page,
          { ...page, url: englishPath(page.alternateBase) },
          { ...page, url: chinesePath(page.alternateBase) },
          { ...page, url: spanishPath(page.alternateBase) },
          { ...page, url: frenchPath(page.alternateBase) },
          { ...page, url: germanPath(page.alternateBase) },
          { ...page, url: italianPath(page.alternateBase) },
          { ...page, url: portuguesePath(page.alternateBase) },
          { ...page, url: dutchPath(page.alternateBase) },
          { ...page, url: koreanPath(page.alternateBase) },
          { ...page, url: arabicPath(page.alternateBase) },
          { ...page, url: russianPath(page.alternateBase) },
          { ...page, url: turkishPath(page.alternateBase) },
          { ...page, url: polishPath(page.alternateBase) },
          { ...page, url: swedishPath(page.alternateBase) },
          { ...page, url: danishPath(page.alternateBase) },
          { ...page, url: finnishPath(page.alternateBase) },
        ]
      : [page]
  );
}

export async function GET() {
  const baseUrl = 'https://rt18-formula1.meteora-cs.com';

  try {
    // データベースから全コンテンツを取得
    const [news, portfolio, albums, events] = await Promise.all([
      getNewsList(),
      getPortfolioList(),
      getAllAlbums(),
      getEvents(),
    ]);

    // 静的ページ（英語版があるものは alternateBase を付ける）
    const staticPages: SitemapPage[] = [
      { url: '/', priority: '1.0', changefreq: 'daily', alternateBase: '/' },
      { url: '/news', priority: '0.8', changefreq: 'daily', alternateBase: '/news' },
      { url: '/portfolio', priority: '0.8', changefreq: 'weekly', alternateBase: '/portfolio' },
      { url: '/calendar', priority: '0.7', changefreq: 'daily', alternateBase: '/calendar' },
      { url: '/f1-database', priority: '0.7', changefreq: 'weekly', alternateBase: '/f1-database' },
      { url: '/shop', priority: '0.7', changefreq: 'weekly', alternateBase: '/shop' },
      { url: '/shop/commission', priority: '0.6', changefreq: 'monthly', alternateBase: '/shop/commission' },
      { url: '/shop/inquiry', priority: '0.5', changefreq: 'monthly', alternateBase: '/shop/inquiry' },
      { url: '/cookie-privacy-policy', priority: '0.3', changefreq: 'yearly', alternateBase: '/cookie-privacy-policy' },
    ];

    // 動的ページを生成
    const dynamicPages: SitemapPage[] = [
      // Newsページ
      ...news.map(item => ({
        url: `/news/${item.id}`,
        priority: '0.6',
        changefreq: 'weekly',
        lastmod: toLastmod(item.created_at),
        alternateBase: `/news/${item.id}`,
      })),

      // Portfolioページ
      ...portfolio.map(item => ({
        url: `/portfolio/${item.id}`,
        priority: '0.6',
        changefreq: 'weekly',
        lastmod: toLastmod(item.created_at),
        alternateBase: `/portfolio/${item.id}`,
      })),

      // Albumページ
      ...albums.map(album => {
        const path = album.type === 'backnumber' ? `/backnumber/${album.id}` : `/albums/${album.id}`;
        return {
          url: path,
          priority: '0.6',
          changefreq: 'monthly',
          lastmod: toLastmod(album.created_at),
          alternateBase: path,
        };
      }),

      // Eventページ（もし個別ページがある場合）
      ...events.map(event => ({
        url: `/events/${event.id}`,
        priority: '0.5',
        changefreq: 'weekly',
        lastmod: toLastmod(event.created_at),
      })),
    ];

    // 全ページを結合し、ローカライズ版のあるページは /en・/zh・/es・/fr・/de・/it・/pt・/nl・/ko・/ar・/ru・/tr・/pl・/sv・/da・/fi エントリも追加
    const allPages = withLocalizedAlternates([...staticPages, ...dynamicPages]);
    const now = new Date().toISOString();

    // XMLサイトマップを生成（hreflang alternate 付き、lastmod は Z 付き ISO 形式）
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${allPages
  .map(page => {
    const alternates = page.alternateBase
      ? `
    <xhtml:link rel="alternate" hreflang="ja" href="${baseUrl}${page.alternateBase}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${baseUrl}${englishPath(page.alternateBase)}"/>
    <xhtml:link rel="alternate" hreflang="zh-CN" href="${baseUrl}${chinesePath(page.alternateBase)}"/>
    <xhtml:link rel="alternate" hreflang="es" href="${baseUrl}${spanishPath(page.alternateBase)}"/>
    <xhtml:link rel="alternate" hreflang="fr" href="${baseUrl}${frenchPath(page.alternateBase)}"/>
    <xhtml:link rel="alternate" hreflang="de" href="${baseUrl}${germanPath(page.alternateBase)}"/>
    <xhtml:link rel="alternate" hreflang="it" href="${baseUrl}${italianPath(page.alternateBase)}"/>
    <xhtml:link rel="alternate" hreflang="pt" href="${baseUrl}${portuguesePath(page.alternateBase)}"/>
    <xhtml:link rel="alternate" hreflang="nl" href="${baseUrl}${dutchPath(page.alternateBase)}"/>
    <xhtml:link rel="alternate" hreflang="ko" href="${baseUrl}${koreanPath(page.alternateBase)}"/>
    <xhtml:link rel="alternate" hreflang="ar" href="${baseUrl}${arabicPath(page.alternateBase)}"/>
    <xhtml:link rel="alternate" hreflang="ru" href="${baseUrl}${russianPath(page.alternateBase)}"/>
    <xhtml:link rel="alternate" hreflang="tr" href="${baseUrl}${turkishPath(page.alternateBase)}"/>
    <xhtml:link rel="alternate" hreflang="pl" href="${baseUrl}${polishPath(page.alternateBase)}"/>
    <xhtml:link rel="alternate" hreflang="sv" href="${baseUrl}${swedishPath(page.alternateBase)}"/>
    <xhtml:link rel="alternate" hreflang="da" href="${baseUrl}${danishPath(page.alternateBase)}"/>
    <xhtml:link rel="alternate" hreflang="fi" href="${baseUrl}${finnishPath(page.alternateBase)}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${baseUrl}${page.alternateBase}"/>`
      : '';
    return `  <url>
    <loc>${baseUrl}${page.url}</loc>${alternates}
    <lastmod>${page.lastmod || now}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`;
  })
  .join('\n')}
</urlset>`;

    return new NextResponse(sitemap, {
      status: 200,
      headers: {
        'Content-Type': 'application/xml',
        'Cache-Control': 'public, max-age=3600, s-maxage=3600', // 1時間キャッシュ
      },
    });
  } catch (error) {
    console.error('Sitemap generation error:', error);

    // エラー時は最小限のサイトマップを返す
    const now = new Date().toISOString();
    const fallbackPages = withLocalizedAlternates([
      { url: '/', priority: '1.0', changefreq: 'daily', alternateBase: '/' },
      { url: '/news', priority: '0.8', changefreq: 'daily', alternateBase: '/news' },
      { url: '/portfolio', priority: '0.8', changefreq: 'weekly', alternateBase: '/portfolio' },
    ]);
    const fallbackSitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${fallbackPages
  .map(page => {
    const alternates = page.alternateBase
      ? `
    <xhtml:link rel="alternate" hreflang="ja" href="${baseUrl}${page.alternateBase}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${baseUrl}${englishPath(page.alternateBase)}"/>
    <xhtml:link rel="alternate" hreflang="zh-CN" href="${baseUrl}${chinesePath(page.alternateBase)}"/>
    <xhtml:link rel="alternate" hreflang="es" href="${baseUrl}${spanishPath(page.alternateBase)}"/>
    <xhtml:link rel="alternate" hreflang="fr" href="${baseUrl}${frenchPath(page.alternateBase)}"/>
    <xhtml:link rel="alternate" hreflang="de" href="${baseUrl}${germanPath(page.alternateBase)}"/>
    <xhtml:link rel="alternate" hreflang="it" href="${baseUrl}${italianPath(page.alternateBase)}"/>
    <xhtml:link rel="alternate" hreflang="pt" href="${baseUrl}${portuguesePath(page.alternateBase)}"/>
    <xhtml:link rel="alternate" hreflang="nl" href="${baseUrl}${dutchPath(page.alternateBase)}"/>
    <xhtml:link rel="alternate" hreflang="ko" href="${baseUrl}${koreanPath(page.alternateBase)}"/>
    <xhtml:link rel="alternate" hreflang="ar" href="${baseUrl}${arabicPath(page.alternateBase)}"/>
    <xhtml:link rel="alternate" hreflang="ru" href="${baseUrl}${russianPath(page.alternateBase)}"/>
    <xhtml:link rel="alternate" hreflang="tr" href="${baseUrl}${turkishPath(page.alternateBase)}"/>
    <xhtml:link rel="alternate" hreflang="pl" href="${baseUrl}${polishPath(page.alternateBase)}"/>
    <xhtml:link rel="alternate" hreflang="sv" href="${baseUrl}${swedishPath(page.alternateBase)}"/>
    <xhtml:link rel="alternate" hreflang="da" href="${baseUrl}${danishPath(page.alternateBase)}"/>
    <xhtml:link rel="alternate" hreflang="fi" href="${baseUrl}${finnishPath(page.alternateBase)}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${baseUrl}${page.alternateBase}"/>`
      : '';
    return `  <url>
    <loc>${baseUrl}${page.url}</loc>${alternates}
    <lastmod>${now}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`;
  })
  .join('\n')}
</urlset>`;

    return new NextResponse(fallbackSitemap, {
      status: 200,
      headers: {
        'Content-Type': 'application/xml',
        'Cache-Control': 'public, max-age=300', // エラー時は5分キャッシュ
      },
    });
  }
}
