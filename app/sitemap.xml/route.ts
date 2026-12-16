import { NextResponse } from 'next/server';
import { getNewsList, getPortfolioList, getAllAlbums, getEvents } from '@/lib/supabase-queries';

interface SitemapPage {
  url: string;
  priority: string;
  changefreq: string;
  lastmod?: string;
  /** Japanese path when this page has ja/en/zh-CN/es/fr/de/it/pt/nl/ko/ar/ru/tr/pl/sv/da/fi/no/hu/ro/sk/bg/hr/sl/lt/lv alternates. */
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

function norwegianPath(path: string): string {
  return path === '/' ? '/no' : `/no${path}`;
}

function hungarianPath(path: string): string {
  return path === '/' ? '/hu' : `/hu${path}`;
}

function romanianPath(path: string): string {
  return path === '/' ? '/ro' : `/ro${path}`;
}

function slovakPath(path: string): string {
  return path === '/' ? '/sk' : `/sk${path}`;
}

function bulgarianPath(path: string): string {
  return path === '/' ? '/bg' : `/bg${path}`;
}

function croatianPath(path: string): string {
  return path === '/' ? '/hr' : `/hr${path}`;
}

function slovenianPath(path: string): string {
  return path === '/' ? '/sl' : `/sl${path}`;
}

function lithuanianPath(path: string): string {
  return path === '/' ? '/lt' : `/lt${path}`;
}

function latvianPath(path: string): string {
  return path === '/' ? '/lv' : `/lv${path}`;
}

/** Expand ja pages that have localized versions into ja + en + zh + es + fr + de + it + pt + nl + ko + ar + ru + tr + pl + sv + da + fi + no + hu + ro + sk + bg + hr + sl + lt + lv entries with hreflang alternates. */
const LOCALIZED_PATH_FNS = [
  englishPath,
  chinesePath,
  spanishPath,
  frenchPath,
  germanPath,
  italianPath,
  portuguesePath,
  dutchPath,
  koreanPath,
  arabicPath,
  russianPath,
  turkishPath,
  polishPath,
  swedishPath,
  danishPath,
  finnishPath,
  norwegianPath,
  hungarianPath,
  romanianPath,
  slovakPath,
  bulgarianPath,
  croatianPath,
  slovenianPath,
  lithuanianPath,
  latvianPath,
];

function withLocalizedAlternates(pages: SitemapPage[]): SitemapPage[] {
  return pages.flatMap((page) => {
    if (!page.alternateBase) return [page];
    // Detail pages (news articles, portfolio works, albums/backnumbers) are
    // the bulk of the sitemap: to stay under the ISR 20MB limit, only the
    // Japanese entry carries the full hreflang alternate set and each
    // localized entry is listed with loc + lastmod only. Reciprocity is
    // still provided by the hreflang tags in each page's HTML head.
    // Static pages keep alternates on every entry.
    const isDetailPage = /^\/(news|portfolio|albums|backnumber)\//.test(page.alternateBase);
    return [
      page,
      ...LOCALIZED_PATH_FNS.map((pathFn) => ({
        ...page,
        url: pathFn(page.alternateBase as string),
        alternateBase: isDetailPage ? undefined : page.alternateBase,
      })),
    ];
  });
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

    // 全ページを結合し、ローカライズ版のあるページは /en・/zh・/es・/fr・/de・/it・/pt・/nl・/ko・/ar・/ru・/tr・/pl・/sv・/da・/fi・/no・/hu・/ro・/sk・/bg・/hr・/sl・/lt・/lv エントリも追加
    const allPages = withLocalizedAlternates([...staticPages, ...dynamicPages]);
    const now = new Date().toISOString();

    // XMLサイトマップを生成（hreflang alternate 付き、lastmod は Z 付き ISO 形式。ISR 20MB 上限のため空白・changefreq・priority は省略）
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${allPages
  .map(page => {
    const alternates = page.alternateBase
      ? [
          ['ja', page.alternateBase],
          ['en', englishPath(page.alternateBase)],
          ['zh-CN', chinesePath(page.alternateBase)],
          ['es', spanishPath(page.alternateBase)],
          ['fr', frenchPath(page.alternateBase)],
          ['de', germanPath(page.alternateBase)],
          ['it', italianPath(page.alternateBase)],
          ['pt', portuguesePath(page.alternateBase)],
          ['nl', dutchPath(page.alternateBase)],
          ['ko', koreanPath(page.alternateBase)],
          ['ar', arabicPath(page.alternateBase)],
          ['ru', russianPath(page.alternateBase)],
          ['tr', turkishPath(page.alternateBase)],
          ['pl', polishPath(page.alternateBase)],
          ['sv', swedishPath(page.alternateBase)],
          ['da', danishPath(page.alternateBase)],
          ['fi', finnishPath(page.alternateBase)],
          ['no', norwegianPath(page.alternateBase)],
          ['hu', hungarianPath(page.alternateBase)],
          ['ro', romanianPath(page.alternateBase)],
          ['sk', slovakPath(page.alternateBase)],
          ['bg', bulgarianPath(page.alternateBase)],
          ['hr', croatianPath(page.alternateBase)],
          ['sl', slovenianPath(page.alternateBase)],
          ['lt', lithuanianPath(page.alternateBase)],
          ['lv', latvianPath(page.alternateBase)],
          ['x-default', page.alternateBase],
        ]
          .map(([hreflang, path]) => `<xhtml:link rel="alternate" hreflang="${hreflang}" href="${baseUrl}${path}"/>`)
          .join('')
      : '';
    return `<url><loc>${baseUrl}${page.url}</loc>${alternates}<lastmod>${page.lastmod || now}</lastmod></url>`;
  })
  .join('')}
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
      ? [
          ['ja', page.alternateBase],
          ['en', englishPath(page.alternateBase)],
          ['zh-CN', chinesePath(page.alternateBase)],
          ['es', spanishPath(page.alternateBase)],
          ['fr', frenchPath(page.alternateBase)],
          ['de', germanPath(page.alternateBase)],
          ['it', italianPath(page.alternateBase)],
          ['pt', portuguesePath(page.alternateBase)],
          ['nl', dutchPath(page.alternateBase)],
          ['ko', koreanPath(page.alternateBase)],
          ['ar', arabicPath(page.alternateBase)],
          ['ru', russianPath(page.alternateBase)],
          ['tr', turkishPath(page.alternateBase)],
          ['pl', polishPath(page.alternateBase)],
          ['sv', swedishPath(page.alternateBase)],
          ['da', danishPath(page.alternateBase)],
          ['fi', finnishPath(page.alternateBase)],
          ['no', norwegianPath(page.alternateBase)],
          ['hu', hungarianPath(page.alternateBase)],
          ['ro', romanianPath(page.alternateBase)],
          ['sk', slovakPath(page.alternateBase)],
          ['bg', bulgarianPath(page.alternateBase)],
          ['hr', croatianPath(page.alternateBase)],
          ['sl', slovenianPath(page.alternateBase)],
          ['lt', lithuanianPath(page.alternateBase)],
          ['lv', latvianPath(page.alternateBase)],
          ['x-default', page.alternateBase],
        ]
          .map(([hreflang, path]) => `<xhtml:link rel="alternate" hreflang="${hreflang}" href="${baseUrl}${path}"/>`)
          .join('')
      : '';
    return `<url><loc>${baseUrl}${page.url}</loc>${alternates}<lastmod>${now}</lastmod></url>`;
  })
  .join('')}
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
