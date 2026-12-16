/**
 * SEO向けの画像alt属性を自動生成するユーティリティ
 */

// 画像のalt属性を自動生成
export function generateImageAlt(
  title: string | null | undefined,
  type: 'news' | 'portfolio' | 'album' | 'profile' | 'sns' = 'news',
  additionalContext?: string,
  language: 'ja' | 'en' | 'zh' | 'es' | 'fr' | 'de' | 'it' | 'pt' | 'nl' | 'ko' | 'ar' | 'ru' | 'tr' | 'pl' | 'sv' | 'da' | 'fi' | 'no' | 'hu' | 'ro' | 'sk' | 'bg' | 'hr' | 'sl' | 'lt' | 'lv' = 'ja'
): string {
  if (!title) {
    // タイトルがない場合はデフォルトaltを返す
    return getDefaultAlt(type, language);
  }

  // タイトルをクリーンアップ（余分な記号を削除）
  const cleanTitle = title
    .replace(/[^\w\s\u00c0-\u024f\u3040-\u309f\u30a0-\u30ff\u4e00-\u9faf\uac00-\ud7a3\u0600-\u06ff\u0400-\u04ff]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  // コンテキストに基づいたalt属性を生成
  const context = getContextPrefix(type, language);
  const suffix = getContextSuffix(type, language);
  
  let alt = `${context}${cleanTitle}${suffix}`;
  
  // 追加コンテキストがある場合は追加
  if (additionalContext) {
    alt += ` - ${additionalContext}`;
  }

  // 長さを制限（125文字以内）
  if (alt.length > 125) {
    alt = alt.substring(0, 122) + '...';
  }

  return alt;
}

// デフォルトalt属性
function getDefaultAlt(type: string, language: 'ja' | 'en' | 'zh' | 'es' | 'fr' | 'de' | 'it' | 'pt' | 'nl' | 'ko' | 'ar' | 'ru' | 'tr' | 'pl' | 'sv' | 'da' | 'fi' | 'no' | 'hu' | 'ro' | 'sk' | 'bg' | 'hr' | 'sl' | 'lt' | 'lv' = 'ja'): string {
  if (language === 'zh') {
    const defaultsZh = {
      news: 'F1新闻文章 - rt18_formula1',
      portfolio: 'F1同人插画 - rt18_formula1',
      album: 'F1相册画廊 - rt18_formula1',
      profile: 'rt18_formula1 个人简介',
      sns: 'SNS链接 - rt18_formula1'
    };
    return defaultsZh[type as keyof typeof defaultsZh] || 'rt18_formula1';
  }
  if (language === 'es') {
    const defaultsEs = {
      news: 'Artículo de noticias de F1 - rt18_formula1',
      portfolio: 'Fan art de F1 - rt18_formula1',
      album: 'Galería de álbumes de F1 - rt18_formula1',
      profile: 'Perfil de rt18_formula1',
      sns: 'Enlace de redes sociales - rt18_formula1'
    };
    return defaultsEs[type as keyof typeof defaultsEs] || 'rt18_formula1';
  }
  if (language === 'fr') {
    const defaultsFr = {
      news: 'Article d’actualité F1 - rt18_formula1',
      portfolio: 'Fan art F1 - rt18_formula1',
      album: 'Galerie d’albums F1 - rt18_formula1',
      profile: 'Profil de rt18_formula1',
      sns: 'Lien vers les réseaux sociaux - rt18_formula1'
    };
    return defaultsFr[type as keyof typeof defaultsFr] || 'rt18_formula1';
  }
  if (language === 'de') {
    const defaultsDe = {
      news: 'F1-Newsartikel - rt18_formula1',
      portfolio: 'F1-Fanart - rt18_formula1',
      album: 'F1-Albumgalerie - rt18_formula1',
      profile: 'Profil von rt18_formula1',
      sns: 'Link zu sozialen Netzwerken - rt18_formula1'
    };
    return defaultsDe[type as keyof typeof defaultsDe] || 'rt18_formula1';
  }
  if (language === 'it') {
    const defaultsIt = {
      news: 'Articolo di notizie di F1 - rt18_formula1',
      portfolio: 'Fan art di F1 - rt18_formula1',
      album: 'Galleria di album di F1 - rt18_formula1',
      profile: 'Profilo di rt18_formula1',
      sns: 'Link ai social network - rt18_formula1'
    };
    return defaultsIt[type as keyof typeof defaultsIt] || 'rt18_formula1';
  }
  if (language === 'pt') {
    const defaultsPt = {
      news: 'Artigo de notícias de F1 - rt18_formula1',
      portfolio: 'Fan art de F1 - rt18_formula1',
      album: 'Galeria de álbuns de F1 - rt18_formula1',
      profile: 'Perfil de rt18_formula1',
      sns: 'Link para redes sociais - rt18_formula1'
    };
    return defaultsPt[type as keyof typeof defaultsPt] || 'rt18_formula1';
  }
  if (language === 'nl') {
    const defaultsNl = {
      news: 'F1-nieuwsartikel - rt18_formula1',
      portfolio: 'F1-fanart - rt18_formula1',
      album: 'F1-albumgalerij - rt18_formula1',
      profile: 'Profiel van rt18_formula1',
      sns: 'Link naar sociale media - rt18_formula1'
    };
    return defaultsNl[type as keyof typeof defaultsNl] || 'rt18_formula1';
  }
  if (language === 'ko') {
    const defaultsKo = {
      news: 'F1 뉴스 글 - rt18_formula1',
      portfolio: 'F1 팬아트 - rt18_formula1',
      album: 'F1 앨범 갤러리 - rt18_formula1',
      profile: 'rt18_formula1 프로필',
      sns: 'SNS 링크 - rt18_formula1'
    };
    return defaultsKo[type as keyof typeof defaultsKo] || 'rt18_formula1';
  }
  if (language === 'ar') {
    const defaultsAr = {
      news: 'مقالات أخبار F1 - rt18_formula1',
      portfolio: 'رسومات معجبي F1 - rt18_formula1',
      album: 'معرض ألبومات F1 - rt18_formula1',
      profile: 'ملف rt18_formula1',
      sns: 'روابط SNS - rt18_formula1'
    };
    return defaultsAr[type as keyof typeof defaultsAr] || 'rt18_formula1';
  }
  if (language === 'ru') {
    const defaultsRu = {
      news: 'Новостная статья о Формуле-1 - rt18_formula1',
      portfolio: 'Фан-арт Формулы-1 - rt18_formula1',
      album: 'Галерея альбомов Формулы-1 - rt18_formula1',
      profile: 'Профиль rt18_formula1',
      sns: 'Ссылка на соцсети - rt18_formula1'
    };
    return defaultsRu[type as keyof typeof defaultsRu] || 'rt18_formula1';
  }
  if (language === 'tr') {
    const defaultsTr = {
      news: 'Formula 1 haber makalesi - rt18_formula1',
      portfolio: 'Formula 1 hayran çizimi - rt18_formula1',
      album: 'Formula 1 albüm galerisi - rt18_formula1',
      profile: 'rt18_formula1 profili',
      sns: 'Sosyal medya bağlantısı - rt18_formula1'
    };
    return defaultsTr[type as keyof typeof defaultsTr] || 'rt18_formula1';
  }
  if (language === 'pl') {
    const defaultsPl = {
      news: 'Artykuł z aktualnościami o Formule 1 - rt18_formula1',
      portfolio: 'Fan art Formuły 1 - rt18_formula1',
      album: 'Galeria albumów Formuły 1 - rt18_formula1',
      profile: 'Profil rt18_formula1',
      sns: 'Link do mediów społecznościowych - rt18_formula1'
    };
    return defaultsPl[type as keyof typeof defaultsPl] || 'rt18_formula1';
  }
  if (language === 'sv') {
    const defaultsSv = {
      news: 'Formel 1-nyhetsartikel - rt18_formula1',
      portfolio: 'Formel 1-fanart - rt18_formula1',
      album: 'Formel 1-albumgalleri - rt18_formula1',
      profile: 'rt18_formula1-profil',
      sns: 'Länk till sociala medier - rt18_formula1'
    };
    return defaultsSv[type as keyof typeof defaultsSv] || 'rt18_formula1';
  }
  if (language === 'fi') {
    const defaultsFi = {
      news: 'Formula 1 -uutisartikkeli - rt18_formula1',
      portfolio: 'Formula 1 -fanitaide - rt18_formula1',
      album: 'Formula 1 -albumigalleria - rt18_formula1',
      profile: 'rt18_formula1-profiili',
      sns: 'Linkki sosiaaliseen mediaan - rt18_formula1'
    };
    return defaultsFi[type as keyof typeof defaultsFi] || 'rt18_formula1';
  }
  if (language === 'no') {
    const defaultsNo = {
      news: 'Formel 1-nyhetsartikkel - rt18_formula1',
      portfolio: 'Formel 1-fanart - rt18_formula1',
      album: 'Formel 1-albumgalleri - rt18_formula1',
      profile: 'rt18_formula1-profil',
      sns: 'Lenke til sosiale medier - rt18_formula1'
    };
    return defaultsNo[type as keyof typeof defaultsNo] || 'rt18_formula1';
  }
  if (language === 'hu') {
    const defaultsHu = {
      news: 'Forma–1-hírcikk - rt18_formula1',
      portfolio: 'Forma–1-fanart - rt18_formula1',
      album: 'Forma–1-albumgaléria - rt18_formula1',
      profile: 'rt18_formula1-profil',
      sns: 'Hivatkozás a közösségi médiára - rt18_formula1'
    };
    return defaultsHu[type as keyof typeof defaultsHu] || 'rt18_formula1';
  }
  if (language === 'ro') {
    const defaultsRo = {
      news: 'Articol de știri Formula 1 - rt18_formula1',
      portfolio: 'Fan art Formula 1 - rt18_formula1',
      album: 'Galerie de albume Formula 1 - rt18_formula1',
      profile: 'Profil rt18_formula1',
      sns: 'Link către rețelele sociale - rt18_formula1'
    };
    return defaultsRo[type as keyof typeof defaultsRo] || 'rt18_formula1';
  }
  if (language === 'sk') {
    const defaultsSk = {
      news: 'Článok so správami z Formuly 1 - rt18_formula1',
      portfolio: 'Fan art Formuly 1 - rt18_formula1',
      album: 'Galéria albumov Formuly 1 - rt18_formula1',
      profile: 'Profil rt18_formula1',
      sns: 'Odkaz na sociálne siete - rt18_formula1'
    };
    return defaultsSk[type as keyof typeof defaultsSk] || 'rt18_formula1';
  }
  if (language === 'bg') {
    const defaultsBg = {
      news: 'Статия с новини за Формула 1 - rt18_formula1',
      portfolio: 'Фен арт за Формула 1 - rt18_formula1',
      album: 'Галерия с албуми за Формула 1 - rt18_formula1',
      profile: 'Профил на rt18_formula1',
      sns: 'Връзка към социални мрежи - rt18_formula1'
    };
    return defaultsBg[type as keyof typeof defaultsBg] || 'rt18_formula1';
  }
  if (language === 'hr') {
    const defaultsHr = {
      news: 'Članak s vijestima o Formuli 1 - rt18_formula1',
      portfolio: 'Fan art Formule 1 - rt18_formula1',
      album: 'Galerija albuma Formule 1 - rt18_formula1',
      profile: 'Profil rt18_formula1',
      sns: 'Poveznica na društvene mreže - rt18_formula1'
    };
    return defaultsHr[type as keyof typeof defaultsHr] || 'rt18_formula1';
  }
  if (language === 'sl') {
    const defaultsSl = {
      news: 'Članek z novicami o Formuli 1 - rt18_formula1',
      portfolio: 'Fan art Formule 1 - rt18_formula1',
      album: 'Galerija albumov Formule 1 - rt18_formula1',
      profile: 'Profil rt18_formula1',
      sns: 'Povezava na družbena omrežja - rt18_formula1'
    };
    return defaultsSl[type as keyof typeof defaultsSl] || 'rt18_formula1';
  }
  if (language === 'lt') {
    const defaultsLt = {
      news: 'Formulės 1 naujienų straipsnis - rt18_formula1',
      portfolio: 'Formulės 1 fanų kūryba - rt18_formula1',
      album: 'Formulės 1 albumų galerija - rt18_formula1',
      profile: 'rt18_formula1 profilis',
      sns: 'Nuoroda į socialinius tinklus - rt18_formula1'
    };
    return defaultsLt[type as keyof typeof defaultsLt] || 'rt18_formula1';
  }
  if (language === 'lv') {
    const defaultsLv = {
      news: 'Formulas 1 jaunumu raksts - rt18_formula1',
      portfolio: 'Formulas 1 fanu māksla - rt18_formula1',
      album: 'Formulas 1 albumu galerija - rt18_formula1',
      profile: 'rt18_formula1 profils',
      sns: 'Saite uz sociālajiem tīkliem - rt18_formula1'
    };
    return defaultsLv[type as keyof typeof defaultsLv] || 'rt18_formula1';
  }
  if (language === 'da') {
    const defaultsDa = {
      news: 'Formel 1-nyhedsartikel - rt18_formula1',
      portfolio: 'Formel 1-fanart - rt18_formula1',
      album: 'Formel 1-albumgalleri - rt18_formula1',
      profile: 'rt18_formula1-profil',
      sns: 'Link til sociale medier - rt18_formula1'
    };
    return defaultsDa[type as keyof typeof defaultsDa] || 'rt18_formula1';
  }
  if (language === 'en') {
    const defaultsEn = {
      news: 'F1 news article - rt18_formula1',
      portfolio: 'F1 fan art - rt18_formula1',
      album: 'F1 album gallery - rt18_formula1',
      profile: 'rt18_formula1 profile',
      sns: 'SNS link - rt18_formula1'
    };
    return defaultsEn[type as keyof typeof defaultsEn] || 'rt18_formula1';
  }
  const defaults = {
    news: 'F1ニュース記事 - rt18_formula1',
    portfolio: 'F1ファンアート作品 - rt18_formula1',
    album: 'F1アルバムギャラリー - rt18_formula1',
    profile: 'rt18_formula1 プロフィール',
    sns: 'SNSリンク - rt18_formula1'
  };
  return defaults[type as keyof typeof defaults] || 'rt18_formula1';
}

// コンテキスト接頭辞
function getContextPrefix(type: string, language: 'ja' | 'en' | 'zh' | 'es' | 'fr' | 'de' | 'it' | 'pt' | 'nl' | 'ko' | 'ar' | 'ru' | 'tr' | 'pl' | 'sv' | 'da' | 'fi' | 'no' | 'hu' | 'ro' | 'sk' | 'bg' | 'hr' | 'sl' | 'lt' | 'lv' = 'ja'): string {
  if (language === 'zh') {
    const prefixesZh = {
      news: 'F1新闻：',
      portfolio: 'F1同人插画：',
      album: 'F1相册：',
      profile: '',
      sns: ''
    };
    return prefixesZh[type as keyof typeof prefixesZh] || '';
  }
  if (language === 'es') {
    const prefixesEs = {
      news: 'Noticias de F1: ',
      portfolio: 'Fan art de F1: ',
      album: 'Álbum de F1: ',
      profile: '',
      sns: ''
    };
    return prefixesEs[type as keyof typeof prefixesEs] || '';
  }
  if (language === 'fr') {
    const prefixesFr = {
      news: 'Actualités F1 : ',
      portfolio: 'Fan art F1 : ',
      album: 'Album F1 : ',
      profile: '',
      sns: ''
    };
    return prefixesFr[type as keyof typeof prefixesFr] || '';
  }
  if (language === 'de') {
    const prefixesDe = {
      news: 'F1-News: ',
      portfolio: 'F1-Fanart: ',
      album: 'F1-Album: ',
      profile: '',
      sns: ''
    };
    return prefixesDe[type as keyof typeof prefixesDe] || '';
  }
  if (language === 'it') {
    const prefixesIt = {
      news: 'Notizie di F1: ',
      portfolio: 'Fan art di F1: ',
      album: 'Album di F1: ',
      profile: '',
      sns: ''
    };
    return prefixesIt[type as keyof typeof prefixesIt] || '';
  }
  if (language === 'pt') {
    const prefixesPt = {
      news: 'Notícias de F1: ',
      portfolio: 'Fan art de F1: ',
      album: 'Álbum de F1: ',
      profile: '',
      sns: ''
    };
    return prefixesPt[type as keyof typeof prefixesPt] || '';
  }
  if (language === 'nl') {
    const prefixesNl = {
      news: 'F1-nieuws: ',
      portfolio: 'F1-fanart: ',
      album: 'F1-album: ',
      profile: '',
      sns: ''
    };
    return prefixesNl[type as keyof typeof prefixesNl] || '';
  }
  if (language === 'ko') {
    const prefixesKo = {
      news: 'F1 뉴스: ',
      portfolio: 'F1 팬아트: ',
      album: 'F1 앨범: ',
      profile: '',
      sns: ''
    };
    return prefixesKo[type as keyof typeof prefixesKo] || '';
  }
  if (language === 'ar') {
    const prefixesAr = {
      news: 'أخبار F1: ',
      portfolio: 'رسومات معجبي F1: ',
      album: 'ألبومات F1: ',
      profile: '',
      sns: ''
    };
    return prefixesAr[type as keyof typeof prefixesAr] || '';
  }
  if (language === 'ru') {
    const prefixesRu = {
      news: 'Новости Формулы-1: ',
      portfolio: 'Фан-арт Формулы-1: ',
      album: 'Альбом Формулы-1: ',
      profile: '',
      sns: ''
    };
    return prefixesRu[type as keyof typeof prefixesRu] || '';
  }
  if (language === 'tr') {
    const prefixesTr = {
      news: 'Formula 1 Haberleri: ',
      portfolio: 'Formula 1 Hayran Çizimi: ',
      album: 'Formula 1 Albümü: ',
      profile: '',
      sns: ''
    };
    return prefixesTr[type as keyof typeof prefixesTr] || '';
  }
  if (language === 'pl') {
    const prefixesPl = {
      news: 'Aktualności o Formule 1: ',
      portfolio: 'Fan art Formuły 1: ',
      album: 'Album Formuły 1: ',
      profile: '',
      sns: ''
    };
    return prefixesPl[type as keyof typeof prefixesPl] || '';
  }
  if (language === 'sv') {
    const prefixesSv = {
      news: 'Formel 1-nyheter: ',
      portfolio: 'Formel 1-fanart: ',
      album: 'Formel 1-album: ',
      profile: '',
      sns: ''
    };
    return prefixesSv[type as keyof typeof prefixesSv] || '';
  }
  if (language === 'fi') {
    const prefixesFi = {
      news: 'Formula 1 -uutiset: ',
      portfolio: 'Formula 1 -fanitaide: ',
      album: 'Formula 1 -albumi: ',
      profile: '',
      sns: ''
    };
    return prefixesFi[type as keyof typeof prefixesFi] || '';
  }
  if (language === 'no') {
    const prefixesNo = {
      news: 'Formel 1-nyheter: ',
      portfolio: 'Formel 1-fanart: ',
      album: 'Formel 1-album: ',
      profile: '',
      sns: ''
    };
    return prefixesNo[type as keyof typeof prefixesNo] || '';
  }
  if (language === 'hu') {
    const prefixesHu = {
      news: 'Forma–1-hírek: ',
      portfolio: 'Forma–1-fanart: ',
      album: 'Forma–1-album: ',
      profile: '',
      sns: ''
    };
    return prefixesHu[type as keyof typeof prefixesHu] || '';
  }
  if (language === 'ro') {
    const prefixesRo = {
      news: 'Știri Formula 1: ',
      portfolio: 'Fan art Formula 1: ',
      album: 'Album Formula 1: ',
      profile: '',
      sns: ''
    };
    return prefixesRo[type as keyof typeof prefixesRo] || '';
  }
  if (language === 'sk') {
    const prefixesSk = {
      news: 'Správy z Formuly 1: ',
      portfolio: 'Fan art Formuly 1: ',
      album: 'Album Formuly 1: ',
      profile: '',
      sns: ''
    };
    return prefixesSk[type as keyof typeof prefixesSk] || '';
  }
  if (language === 'bg') {
    const prefixesBg = {
      news: 'Новини за Формула 1: ',
      portfolio: 'Фен арт за Формула 1: ',
      album: 'Албум за Формула 1: ',
      profile: '',
      sns: ''
    };
    return prefixesBg[type as keyof typeof prefixesBg] || '';
  }
  if (language === 'hr') {
    const prefixesHr = {
      news: 'Vijesti o Formuli 1: ',
      portfolio: 'Fan art Formule 1: ',
      album: 'Album Formule 1: ',
      profile: '',
      sns: ''
    };
    return prefixesHr[type as keyof typeof prefixesHr] || '';
  }
  if (language === 'sl') {
    const prefixesSl = {
      news: 'Novice o Formuli 1: ',
      portfolio: 'Fan art Formule 1: ',
      album: 'Album Formule 1: ',
      profile: '',
      sns: ''
    };
    return prefixesSl[type as keyof typeof prefixesSl] || '';
  }
  if (language === 'lt') {
    const prefixesLt = {
      news: 'Formulės 1 naujienos: ',
      portfolio: 'Formulės 1 fanų kūryba: ',
      album: 'Formulės 1 albumas: ',
      profile: '',
      sns: ''
    };
    return prefixesLt[type as keyof typeof prefixesLt] || '';
  }
  if (language === 'lv') {
    const prefixesLv = {
      news: 'Formulas 1 jaunumi: ',
      portfolio: 'Formulas 1 fanu māksla: ',
      album: 'Formulas 1 albums: ',
      profile: '',
      sns: ''
    };
    return prefixesLv[type as keyof typeof prefixesLv] || '';
  }
  if (language === 'da') {
    const prefixesDa = {
      news: 'Formel 1-nyheder: ',
      portfolio: 'Formel 1-fanart: ',
      album: 'Formel 1-album: ',
      profile: '',
      sns: ''
    };
    return prefixesDa[type as keyof typeof prefixesDa] || '';
  }
  if (language === 'en') {
    const prefixesEn = {
      news: 'F1 News: ',
      portfolio: 'F1 Fan Art: ',
      album: 'F1 Album: ',
      profile: '',
      sns: ''
    };
    return prefixesEn[type as keyof typeof prefixesEn] || '';
  }
  const prefixes = {
    news: 'F1ニュース：',
    portfolio: 'F1ファンアート：',
    album: 'F1アルバム：',
    profile: '',
    sns: ''
  };
  return prefixes[type as keyof typeof prefixes] || '';
}

// コンテキスト接尾辞
function getContextSuffix(type: string, language: 'ja' | 'en' | 'zh' | 'es' | 'fr' | 'de' | 'it' | 'pt' | 'nl' | 'ko' | 'ar' | 'ru' | 'tr' | 'pl' | 'sv' | 'da' | 'fi' | 'no' | 'hu' | 'ro' | 'sk' | 'bg' | 'hr' | 'sl' | 'lt' | 'lv' = 'ja'): string {
  if (language === 'zh') {
    const suffixesZh = {
      news: ' - Formula 1最新新闻',
      portfolio: ' - Formula 1插画作品',
      album: ' - Formula 1画廊',
      profile: ' - rt18_formula1',
      sns: ' - rt18_formula1'
    };
    return suffixesZh[type as keyof typeof suffixesZh] || '';
  }
  if (language === 'es') {
    const suffixesEs = {
      news: ' - Últimas noticias de Fórmula 1',
      portfolio: ' - Ilustración de Fórmula 1',
      album: ' - Galería de Fórmula 1',
      profile: ' - rt18_formula1',
      sns: ' - rt18_formula1'
    };
    return suffixesEs[type as keyof typeof suffixesEs] || '';
  }
  if (language === 'fr') {
    const suffixesFr = {
      news: ' - Dernières actualités de Formule 1',
      portfolio: ' - Illustration de Formule 1',
      album: ' - Galerie de Formule 1',
      profile: ' - rt18_formula1',
      sns: ' - rt18_formula1'
    };
    return suffixesFr[type as keyof typeof suffixesFr] || '';
  }
  if (language === 'de') {
    const suffixesDe = {
      news: ' - Neueste Formel-1-News',
      portfolio: ' - Formel-1-Illustration',
      album: ' - Formel-1-Galerie',
      profile: ' - rt18_formula1',
      sns: ' - rt18_formula1'
    };
    return suffixesDe[type as keyof typeof suffixesDe] || '';
  }
  if (language === 'it') {
    const suffixesIt = {
      news: ' - Ultime notizie di Formula 1',
      portfolio: ' - Illustrazione di Formula 1',
      album: ' - Galleria di Formula 1',
      profile: ' - rt18_formula1',
      sns: ' - rt18_formula1'
    };
    return suffixesIt[type as keyof typeof suffixesIt] || '';
  }
  if (language === 'pt') {
    const suffixesPt = {
      news: ' - Últimas notícias de Fórmula 1',
      portfolio: ' - Ilustração de Fórmula 1',
      album: ' - Galeria de Fórmula 1',
      profile: ' - rt18_formula1',
      sns: ' - rt18_formula1'
    };
    return suffixesPt[type as keyof typeof suffixesPt] || '';
  }
  if (language === 'nl') {
    const suffixesNl = {
      news: ' - Laatste Formule 1-nieuws',
      portfolio: ' - Formule 1-illustratie',
      album: ' - Formule 1-galerij',
      profile: ' - rt18_formula1',
      sns: ' - rt18_formula1'
    };
    return suffixesNl[type as keyof typeof suffixesNl] || '';
  }
  if (language === 'ko') {
    const suffixesKo = {
      news: ' - 최신 포뮬러 1 뉴스',
      portfolio: ' - 포뮬러 1 일러스트',
      album: ' - 포뮬러 1 갤러리',
      profile: ' - rt18_formula1',
      sns: ' - rt18_formula1'
    };
    return suffixesKo[type as keyof typeof suffixesKo] || '';
  }
  if (language === 'ar') {
    const suffixesAr = {
      news: ' - أحدث أخبار الفورمولا 1',
      portfolio: ' - رسومات الفورمولا 1',
      album: ' - معرض الفورمولا 1',
      profile: ' - rt18_formula1',
      sns: ' - rt18_formula1'
    };
    return suffixesAr[type as keyof typeof suffixesAr] || '';
  }
  if (language === 'ru') {
    const suffixesRu = {
      news: ' - Последние новости Формулы-1',
      portfolio: ' - Иллюстрация Формулы-1',
      album: ' - Галерея Формулы-1',
      profile: ' - rt18_formula1',
      sns: ' - rt18_formula1'
    };
    return suffixesRu[type as keyof typeof suffixesRu] || '';
  }
  if (language === 'tr') {
    const suffixesTr = {
      news: ' - En Son Formula 1 Haberleri',
      portfolio: ' - Formula 1 İllüstrasyonu',
      album: ' - Formula 1 Galerisi',
      profile: ' - rt18_formula1',
      sns: ' - rt18_formula1'
    };
    return suffixesTr[type as keyof typeof suffixesTr] || '';
  }
  if (language === 'pl') {
    const suffixesPl = {
      news: ' - Najnowsze aktualności o Formule 1',
      portfolio: ' - Ilustracja Formuły 1',
      album: ' - Galeria Formuły 1',
      profile: ' - rt18_formula1',
      sns: ' - rt18_formula1'
    };
    return suffixesPl[type as keyof typeof suffixesPl] || '';
  }
  if (language === 'sv') {
    const suffixesSv = {
      news: ' - Senaste Formel 1-nyheterna',
      portfolio: ' - Formel 1-illustration',
      album: ' - Formel 1-galleri',
      profile: ' - rt18_formula1',
      sns: ' - rt18_formula1'
    };
    return suffixesSv[type as keyof typeof suffixesSv] || '';
  }
  if (language === 'fi') {
    const suffixesFi = {
      news: ' - Uusimmat Formula 1 -uutiset',
      portfolio: ' - Formula 1 -kuvitus',
      album: ' - Formula 1 -galleria',
      profile: ' - rt18_formula1',
      sns: ' - rt18_formula1'
    };
    return suffixesFi[type as keyof typeof suffixesFi] || '';
  }
  if (language === 'no') {
    const suffixesNo = {
      news: ' - Siste Formel 1-nyheter',
      portfolio: ' - Formel 1-illustrasjon',
      album: ' - Formel 1-galleri',
      profile: ' - rt18_formula1',
      sns: ' - rt18_formula1'
    };
    return suffixesNo[type as keyof typeof suffixesNo] || '';
  }
  if (language === 'hu') {
    const suffixesHu = {
      news: ' - Legfrissebb Forma–1-hírek',
      portfolio: ' - Forma–1-illusztráció',
      album: ' - Forma–1-galéria',
      profile: ' - rt18_formula1',
      sns: ' - rt18_formula1'
    };
    return suffixesHu[type as keyof typeof suffixesHu] || '';
  }
  if (language === 'ro') {
    const suffixesRo = {
      news: ' - Cele mai noi știri Formula 1',
      portfolio: ' - Ilustrație Formula 1',
      album: ' - Galerie Formula 1',
      profile: ' - rt18_formula1',
      sns: ' - rt18_formula1'
    };
    return suffixesRo[type as keyof typeof suffixesRo] || '';
  }
  if (language === 'sk') {
    const suffixesSk = {
      news: ' - Najnovšie správy z Formuly 1',
      portfolio: ' - Ilustrácia Formuly 1',
      album: ' - Galéria Formuly 1',
      profile: ' - rt18_formula1',
      sns: ' - rt18_formula1'
    };
    return suffixesSk[type as keyof typeof suffixesSk] || '';
  }
  if (language === 'bg') {
    const suffixesBg = {
      news: ' - Най-нови новини за Формула 1',
      portfolio: ' - Илюстрация за Формула 1',
      album: ' - Галерия за Формула 1',
      profile: ' - rt18_formula1',
      sns: ' - rt18_formula1'
    };
    return suffixesBg[type as keyof typeof suffixesBg] || '';
  }
  if (language === 'hr') {
    const suffixesHr = {
      news: ' - Najnovije vijesti o Formuli 1',
      portfolio: ' - Ilustracija Formule 1',
      album: ' - Galerija Formule 1',
      profile: ' - rt18_formula1',
      sns: ' - rt18_formula1'
    };
    return suffixesHr[type as keyof typeof suffixesHr] || '';
  }
  if (language === 'sl') {
    const suffixesSl = {
      news: ' - Najnovejše novice o Formuli 1',
      portfolio: ' - Ilustracija Formule 1',
      album: ' - Galerija Formule 1',
      profile: ' - rt18_formula1',
      sns: ' - rt18_formula1'
    };
    return suffixesSl[type as keyof typeof suffixesSl] || '';
  }
  if (language === 'lt') {
    const suffixesLt = {
      news: ' - Naujausios Formulės 1 naujienos',
      portfolio: ' - Formulės 1 iliustracija',
      album: ' - Formulės 1 galerija',
      profile: ' - rt18_formula1',
      sns: ' - rt18_formula1'
    };
    return suffixesLt[type as keyof typeof suffixesLt] || '';
  }
  if (language === 'lv') {
    const suffixesLv = {
      news: ' - Jaunākie Formulas 1 jaunumi',
      portfolio: ' - Formulas 1 ilustrācija',
      album: ' - Formulas 1 galerija',
      profile: ' - rt18_formula1',
      sns: ' - rt18_formula1'
    };
    return suffixesLv[type as keyof typeof suffixesLv] || '';
  }
  if (language === 'da') {
    const suffixesDa = {
      news: ' - Seneste Formel 1-nyheder',
      portfolio: ' - Formel 1-illustration',
      album: ' - Formel 1-galleri',
      profile: ' - rt18_formula1',
      sns: ' - rt18_formula1'
    };
    return suffixesDa[type as keyof typeof suffixesDa] || '';
  }
  if (language === 'en') {
    const suffixesEn = {
      news: ' - Latest Formula 1 News',
      portfolio: ' - Formula 1 Illustration',
      album: ' - Formula 1 Gallery',
      profile: ' - rt18_formula1',
      sns: ' - rt18_formula1'
    };
    return suffixesEn[type as keyof typeof suffixesEn] || '';
  }
  const suffixes = {
    news: ' - Formula 1最新ニュース',
    portfolio: ' - Formula 1イラスト作品',
    album: ' - Formula 1ギャラリー',
    profile: ' - rt18_formula1',
    sns: ' - rt18_formula1'
  };
  return suffixes[type as keyof typeof suffixes] || '';
}

// 画像ファイル名からalt属性を生成（フォールバック用）
export function generateAltFromFilename(filename: string): string {
  if (!filename) return 'rt18_formula1';
  
  // 拡張子を除去
  const nameWithoutExt = filename.replace(/\.[^/.]+$/, '');
  
  // ハイフンやアンダースコアをスペースに変換
  const cleanedName = nameWithoutExt.replace(/[-_]/g, ' ');
  
  // 数字を除去
  const finalName = cleanedName.replace(/\d+/g, '').trim();
  
  if (finalName.length === 0) return 'rt18_formula1';
  
  return `rt18_formula1 - ${finalName}`;
}

// SEO最適化された画像コンポーネント用propsを生成
export function generateImageProps(
  src: string | null,
  title: string | null | undefined,
  type: 'news' | 'portfolio' | 'album' | 'profile' | 'sns' = 'news',
  additionalContext?: string,
  language: 'ja' | 'en' | 'zh' | 'es' | 'fr' | 'de' | 'it' | 'pt' | 'nl' | 'ko' | 'ar' | 'ru' | 'tr' | 'pl' | 'sv' | 'da' | 'fi' | 'no' | 'hu' | 'ro' | 'sk' | 'bg' | 'hr' | 'sl' | 'lt' | 'lv' = 'ja'
) {
  const alt = generateImageAlt(title, type, additionalContext, language);
  
  // srcがnullの場合は返さない
  if (!src) {
    return null;
  }
  
  return {
    src,
    alt,
    loading: 'lazy' as const,
    decoding: 'async' as const,
  };
}
