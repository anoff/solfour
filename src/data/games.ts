import source from '../../data/games.json';

export type Studio = {
  name: string;
  wordmark: string;
  tagline: string;
  taglineStatus: string;
  url: string;
  intro: string;
  authorName: string;
  authorUrl: string;
  about: string;
  sourceLabel: string;
  sourceUrl: string;
};

export type PlatformIconId =
  | 'browser'
  | 'desktop'
  | 'phone'
  | 'phone-tablet'
  | 'touch';

export type PlatformSupport = {
  icon: PlatformIconId;
  label: string;
};

export type Game = {
  slug: string;
  name: string;
  signature: string;
  url: string;
  urlStatus: string;
  genre: string;
  body: string;
  runsOn: PlatformSupport[];
  playLabel: string;
  statusLabel: string;
};

const PLATFORM_ICONS = [
  'browser',
  'desktop',
  'phone',
  'phone-tablet',
  'touch',
] as const satisfies readonly PlatformIconId[];

function asPlatformIcon(icon: string): PlatformIconId {
  if ((PLATFORM_ICONS as readonly string[]).includes(icon)) {
    return icon as PlatformIconId;
  }
  throw new Error(`Unknown platform icon: ${icon}`);
}

export const studio: Studio = source.studio;
export const games: Game[] = source.games.map((game) => ({
  ...game,
  runsOn: game.runsOn.map((item) => ({
    icon: asPlatformIcon(item.icon),
    label: item.label,
  })),
}));
