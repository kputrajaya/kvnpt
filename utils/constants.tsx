import { Game, PhotoAlbum, SongAlbum } from './types';
import photoAlbums from '../data/photo-albums.json';
import songAlbums from '../data/song-albums.json';

export const BLOCK_LINK_IMAGE_SIZE = 75;

export const BLOCK_PHOTO_ALBUM_LINK_PREVIEW_COUNT = 6;

export const BLOCK_PHOTO_MAX_HEIGHT = 500;
export const BLOCK_PHOTO_MAX_WIDTH = 704;

export const BLOG_PER_PAGE = 20;

export const IMAGEKIT_ENDPOINT = 'https://ik.imagekit.io/kvn/';

export const INTRO_AVATAR_SIZE = 125;
export const INTRO_CONTACT_SIZE = 25;

export const PHOTO_ALBUM_IMAGE_SIZE = 1000;
export const PHOTO_ALBUM_PREVIEW_COUNT = 50;
export const PHOTO_ALBUM_TEASER_COUNT = 4;
export const PHOTO_ALBUM_TEASER_SIZE = 176;
export const PHOTO_ALBUM_THUMB_SIZE = 558;

export const RESUME_AVATAR_SIZE = 125;

export const SHORTIO_HOST = 'https://r.kvn.pt/';

export const SITE_DESCRIPTION =
  "I'm Kevin Putrajaya, a Software Engineer / Manager from Indonesia. I share my resume, blog, music, and photos here.";
export const SITE_IMAGE = IMAGEKIT_ENDPOINT + 'og_image_nbEDAvfHN8N.jpg';
export const SITE_TITLE = 'Kevin Putrajaya';
export const SITE_TWITTER_USER = '@kputrajaya';

export const STATIC_PROPS_REVALIDATE = parseInt(process.env.STATIC_PROPS_REVALIDATE || '30');

export const STORYBLOK_TOKEN = process.env.STORYBLOK_TOKEN || 'Not initialized';

export const SVG_INFO_SIZE = 15;
export const SVG_POST_SIZE = 15;
export const SVG_SCHEME_SIZE = 19;
export const SVG_SONG_SIZE = 10;

export const PHOTO_ALBUMS: PhotoAlbum[] = photoAlbums;
export const SONG_ALBUMS: SongAlbum[] = songAlbums;

export const GAMES_DESCRIPTION = 'Board game adaptations and tools to play online with friends.';
export const GAMES: Game[] = [
  { name: 'Codenames', url: 'https://codenames.game/room/create', players: '4–8', emoji: '🕵️' },
  { name: 'Decrypto', url: 'https://whoawhoa.github.io/decrypto/', players: '4–8', emoji: '🔐' },
  { name: 'Draw Battle', url: 'https://drawbattle.io/', players: '4–16', emoji: '✏️' },
  { name: 'Fiasco', url: 'https://fiasco.kvn.pt/', players: '3–5', emoji: '🖐️' },
  { name: 'For the Queen', url: 'https://www.forthedrama.com/', players: '2–6', emoji: '👸' },
  { name: 'Gartic', url: 'https://gartic.io/', players: '3–16', emoji: '🖌️' },
  { name: 'Gartic Phone', url: 'https://garticphone.com/', players: '4–16', emoji: '📞' },
  { name: 'Herd Mentality', url: 'https://bg.kvn.pt/prompts/?g=herd_mentality', players: '4–20', emoji: '🐄' },
  { name: 'Ito', url: 'https://bg.kvn.pt/prompts/?g=ito', players: '2–8', emoji: '💯' },
  { name: 'Just One', url: 'https://bg.kvn.pt/prompts/?g=just_one', players: '3–7', emoji: '1️⃣' },
  { name: 'Quiplash', url: 'https://www.qwiqwit.com', players: '3–30', emoji: '💬' },
  { name: 'Secret Hitler', url: 'https://secret-hitler.online/', players: '5–10', emoji: '🎩' },
  { name: 'Snake Oil', url: 'https://quackstanley.net/', players: '3–10', emoji: '🐍' },
  { name: 'The Resistance: Avalon', url: 'https://avalon.fun/', players: '5–10', emoji: '🛡️' },
  { name: 'Two Rooms and a Boom', url: 'https://www.roomroomboom.com/', players: '6–30', emoji: '💣' },
  { name: 'Wavelength', url: 'https://longwave.web.app/', players: '4–12', emoji: '🌊' },
  { name: 'Werewords', url: 'https://words.aroma1997.org/', players: '4–10', emoji: '🗣️' },
];
