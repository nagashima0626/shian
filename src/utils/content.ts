import rawSiteConfig from '../data/siteConfig.json';
import rawReleases from '../data/releases.json';
import rawInfo from '../data/info.json';
import rawBiography from '../data/biography.json';
import rawGoods from '../data/goods.json';
import type {
  BiographyData,
  GoodsData,
  GoodsItem,
  InfoItem,
  ReleaseItem,
  SiteConfig,
  SocialLink,
} from './types';

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function warnData(file: string, message: string): void {
  if (import.meta.env.DEV) {
    console.warn(`[shian data validation] ${file}: ${message}`);
  }
}

export function isValidDateString(value: unknown): value is string {
  if (typeof value !== 'string' || !DATE_PATTERN.test(value)) {
    return false;
  }
  const [y, m, d] = value.split('-').map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return (
    date.getUTCFullYear() === y &&
    date.getUTCMonth() === m - 1 &&
    date.getUTCDate() === d
  );
}

export function sanitizeExternalUrl(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim();
  if (!trimmed) return undefined;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return undefined;
  } catch {
    return undefined;
  }
}

export function sanitizeAssetPath(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim();
  if (!trimmed) return undefined;
  if (trimmed.startsWith('/')) {
    return trimmed;
  }
  return sanitizeExternalUrl(trimmed);
}

export function formatDate(dateString: string): string {
  if (!isValidDateString(dateString)) return dateString;
  return dateString.replace(/-/g, '.');
}

function getSortOrderValue(value: unknown): number {
  return typeof value === 'number' && Number.isFinite(value)
    ? value
    : Number.POSITIVE_INFINITY;
}

function compareDateDesc(a: string, b: string): number {
  const validA = isValidDateString(a);
  const validB = isValidDateString(b);
  if (validA && validB) return b.localeCompare(a);
  if (validA) return -1;
  if (validB) return 1;
  return 0;
}

function compareBySortOrderThenDateDesc(
  a: { sortOrder?: number; date: string },
  b: { sortOrder?: number; date: string },
): number {
  const orderDiff = getSortOrderValue(a.sortOrder) - getSortOrderValue(b.sortOrder);
  if (orderDiff !== 0) return orderDiff;
  return compareDateDesc(a.date, b.date);
}

function cleanString(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

export function getSiteConfig(): SiteConfig {
  const config = rawSiteConfig as Partial<SiteConfig>;
  const socialLinks: SocialLink[] = Array.isArray(config.socialLinks)
    ? config.socialLinks
        .map((item, idx) => {
          const label = cleanString(item?.label);
          const url = sanitizeExternalUrl(item?.url);
          if (!label || !url) {
            warnData('siteConfig.json', `socialLinks[${idx}] の label または url が不正です。`);
            return null;
          }
          return { label, url };
        })
        .filter((item): item is SocialLink => item !== null)
    : [];

  return {
    siteName: cleanString(config.siteName) ?? 'shian',
    siteDescription:
      cleanString(config.siteDescription) ??
      '音楽ユニット「shian」の公式サイト。リリース作品や活動情報をお届けします。',
    siteUrl: sanitizeExternalUrl(config.siteUrl),
    ogImage: sanitizeAssetPath(config.ogImage),
    logo: {
      text: cleanString(config.logo?.text) ?? 'shian',
      image: sanitizeAssetPath(config.logo?.image),
      alt: cleanString(config.logo?.alt) ?? cleanString(config.siteName) ?? 'shian',
    },
    keyvisual: {
      image: sanitizeAssetPath(config.keyvisual?.image),
      alt: cleanString(config.keyvisual?.alt) ?? cleanString(config.siteName) ?? 'shian',
    },
    contact: {
      email: cleanString(config.contact?.email),
      note: cleanString(config.contact?.note),
      formEnabled: Boolean(config.contact?.formEnabled),
      formName: cleanString(config.contact?.formName) ?? 'contact',
    },
    socialLinks,
    copyrightOwner: cleanString(config.copyrightOwner) ?? 'shian',
  };
}

export function getReleases(): ReleaseItem[] {
  if (!Array.isArray(rawReleases)) {
    warnData('releases.json', '配列形式である必要があります。');
    return [];
  }

  const seenSlugs = new Set<string>();
  const validItems: ReleaseItem[] = [];

  (rawReleases as unknown[]).forEach((entry, idx) => {
    if (!entry || typeof entry !== 'object') {
      warnData('releases.json', `[${idx}] がオブジェクトではありません。`);
      return;
    }

    const item = entry as Partial<ReleaseItem>;
    const slug = cleanString(item.slug);
    const title = cleanString(item.title);
    const releaseDate = cleanString(item.releaseDate);

    if (!slug) {
      warnData('releases.json', `[${idx}] の slug が未設定です。スキップします。`);
      return;
    }
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
      warnData(
        'releases.json',
        `slug "${slug}" は半角英数字とハイフンでの指定を推奨します。`,
      );
    }
    if (seenSlugs.has(slug)) {
      warnData('releases.json', `slug "${slug}" が重複しています。後の項目をスキップします。`);
      return;
    }
    if (!title) {
      warnData('releases.json', `slug "${slug}" の title が未設定です。スキップします。`);
      return;
    }
    if (!releaseDate || !isValidDateString(releaseDate)) {
      warnData(
        'releases.json',
        `slug "${slug}" の releaseDate ("${item.releaseDate ?? ''}") は YYYY-MM-DD 形式で指定してください。`,
      );
      return;
    }

    seenSlugs.add(slug);

    const tracks = Array.isArray(item.tracks)
      ? item.tracks
          .map((track, trackIdx) => {
            const trackTitle = cleanString(track?.title);
            const trackNumber =
              typeof track?.number === 'number' && Number.isFinite(track.number)
                ? track.number
                : trackIdx + 1;
            if (!trackTitle) {
              warnData(
                'releases.json',
                `slug "${slug}" の tracks[${trackIdx}] の title が未設定です。`,
              );
              return null;
            }
            const youtubeUrl = cleanString(track?.youtube);
            const safeYoutube = sanitizeExternalUrl(youtubeUrl);
            if (youtubeUrl && !safeYoutube) {
              warnData(
                'releases.json',
                `slug "${slug}" の tracks[${trackIdx}] の youtube URL が不正です。`,
              );
            }
            return {
              number: trackNumber,
              title: trackTitle,
              youtube: safeYoutube,
            };
          })
          .filter((track): track is NonNullable<typeof track> => track !== null)
          .sort((a, b) => a.number - b.number)
      : undefined;

    const credits = Array.isArray(item.credits)
      ? item.credits
          .map((credit, creditIdx) => {
            const role = cleanString(credit?.role);
            const name = cleanString(credit?.name);
            if (!role && !name) {
              warnData(
                'releases.json',
                `slug "${slug}" の credits[${creditIdx}] が空です。`,
              );
              return null;
            }
            return {
              role: role ?? 'Credit',
              name: name ?? '',
            };
          })
          .filter((credit): credit is NonNullable<typeof credit> => credit !== null && credit.name.length > 0)
      : undefined;

    const rawBooth = cleanString(item.booth);
    const booth = sanitizeExternalUrl(rawBooth);
    if (rawBooth && !booth) {
      warnData('releases.json', `slug "${slug}" の booth URL が不正です。`);
    }

    const rawYoutube = cleanString(item.youtube);
    const youtube = sanitizeExternalUrl(rawYoutube);
    if (rawYoutube && !youtube) {
      warnData('releases.json', `slug "${slug}" の youtube URL が不正です。`);
    }

    validItems.push({
      slug,
      title,
      releaseDate,
      event: cleanString(item.event),
      jacket: sanitizeAssetPath(item.jacket),
      sortOrder:
        typeof item.sortOrder === 'number' && Number.isFinite(item.sortOrder)
          ? item.sortOrder
          : undefined,
      tracks: tracks && tracks.length > 0 ? tracks : undefined,
      credits: credits && credits.length > 0 ? credits : undefined,
      youtube,
      booth,
      description: cleanString(item.description),
    });
  });

  return validItems.sort((a, b) =>
    compareBySortOrderThenDateDesc(
      { sortOrder: a.sortOrder, date: a.releaseDate },
      { sortOrder: b.sortOrder, date: b.releaseDate },
    ),
  );
}

/**
 * TOPページ用：発売日（releaseDate）が最も新しい1作品を返す。
 * 同日の場合は sortOrder が小さい順を優先する。
 */
export function getLatestRelease(): ReleaseItem | null {
  const releases = getReleases();
  if (releases.length === 0) return null;

  return [...releases].sort((a, b) => {
    const dateDiff = compareDateDesc(a.releaseDate, b.releaseDate);
    if (dateDiff !== 0) return dateDiff;
    return getSortOrderValue(a.sortOrder) - getSortOrderValue(b.sortOrder);
  })[0];
}

export function getReleaseBySlug(slug: string | undefined): ReleaseItem | undefined {
  if (!slug) return undefined;
  return getReleases().find((item) => item.slug === slug);
}

export function getInfoList(): InfoItem[] {
  if (!Array.isArray(rawInfo)) {
    warnData('info.json', '配列形式である必要があります。');
    return [];
  }

  const validItems: InfoItem[] = [];

  (rawInfo as unknown[]).forEach((entry, idx) => {
    if (!entry || typeof entry !== 'object') {
      warnData('info.json', `[${idx}] がオブジェクトではありません。`);
      return;
    }

    const item = entry as Partial<InfoItem>;
    const date = cleanString(item.date);
    const title = cleanString(item.title);
    const body = cleanString(item.body);

    if (!date || !isValidDateString(date)) {
      warnData(
        'info.json',
        `[${idx}] の date ("${item.date ?? ''}") は YYYY-MM-DD 形式で指定してください。`,
      );
      return;
    }
    if (!title) {
      warnData('info.json', `[${idx}] の title が未設定です。スキップします。`);
      return;
    }

    const rawLink = cleanString(item.link);
    const link = sanitizeExternalUrl(rawLink);
    if (rawLink && !link) {
      warnData('info.json', `[${idx}] ("${title}") の link URL が不正です。`);
    }

    validItems.push({
      id: cleanString(item.id) ?? `${date}-${idx}`,
      date,
      title,
      body: body ?? '',
      link,
      linkLabel: cleanString(item.linkLabel),
      image: sanitizeAssetPath(item.image),
      imageAlt: cleanString(item.imageAlt) ?? title,
      sortOrder:
        typeof item.sortOrder === 'number' && Number.isFinite(item.sortOrder)
          ? item.sortOrder
          : undefined,
    });
  });

  return validItems.sort((a, b) =>
    compareBySortOrderThenDateDesc(
      { sortOrder: a.sortOrder, date: a.date },
      { sortOrder: b.sortOrder, date: b.date },
    ),
  );
}

export function getBiography(): BiographyData {
  const bio = rawBiography as Partial<BiographyData>;
  const sections = Array.isArray(bio.sections)
    ? bio.sections
        .map((section) => {
          const body = cleanString(section?.body);
          const heading = cleanString(section?.heading);
          if (!body && !heading) return null;
          return { heading, body: body ?? '' };
        })
        .filter((s): s is NonNullable<typeof s> => s !== null)
    : [];

  const members = Array.isArray(bio.members)
    ? bio.members
        .map((member) => {
          const name = cleanString(member?.name);
          if (!name) return null;
          return {
            name,
            role: cleanString(member?.role),
            bio: cleanString(member?.bio),
          };
        })
        .filter((m): m is NonNullable<typeof m> => m !== null)
    : [];

  return {
    image: sanitizeAssetPath(bio.image),
    imageAlt: cleanString(bio.imageAlt) ?? 'shian',
    summary: cleanString(bio.summary),
    sections,
    members,
  };
}

export function getGoods(): GoodsData {
  const data = rawGoods as Partial<GoodsData>;
  const items: GoodsItem[] = Array.isArray(data.items)
    ? data.items
        .map((entry, idx) => {
          const name = cleanString(entry?.name);
          if (!name) {
            warnData('goods.json', `items[${idx}] の name が未設定です。スキップします。`);
            return null;
          }
          const rawUrl = cleanString(entry?.url);
          const url = sanitizeExternalUrl(rawUrl);
          if (rawUrl && !url) {
            warnData('goods.json', `items[${idx}] ("${name}") の url が不正です。`);
          }
          return {
            id: cleanString(entry?.id) ?? `goods-${idx}`,
            name,
            description: cleanString(entry?.description),
            price: cleanString(entry?.price),
            image: sanitizeAssetPath(entry?.image),
            imageAlt: cleanString(entry?.imageAlt) ?? name,
            url,
            linkLabel: cleanString(entry?.linkLabel),
            sortOrder:
              typeof entry?.sortOrder === 'number' && Number.isFinite(entry.sortOrder)
                ? entry.sortOrder
                : undefined,
          };
        })
        .filter((item): item is NonNullable<typeof item> => item !== null)
        .sort((a, b) => getSortOrderValue(a.sortOrder) - getSortOrderValue(b.sortOrder))
    : [];

  const rawShopUrl = cleanString(data.shopUrl);
  const shopUrl = sanitizeExternalUrl(rawShopUrl);
  if (rawShopUrl && !shopUrl) {
    warnData('goods.json', 'shopUrl が不正です。');
  }

  return {
    shopUrl,
    shopLabel: cleanString(data.shopLabel) ?? 'BOOTH',
    items,
  };
}
