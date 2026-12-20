import { STORYBLOK_TOKEN } from './constants';

const STORYBLOK_TIMEOUT_MS = 30000;

const _get = (path, param = '') => {
  const timestamp = Date.now();
  const url = `https://api.storyblok.com/v1/cdn/stories/${path}?token=${STORYBLOK_TOKEN}&${param}&t=${timestamp}`;
  return fetch(url, { signal: AbortSignal.timeout(STORYBLOK_TIMEOUT_MS) }).then((res) => {
    if (!res.ok) {
      throw new Error(`Storyblok request failed (${res.status})`);
    }
    return res;
  });
};
const _getJson = (path, param = '') => _get(path, param).then((res) => res.json());

export const getHome = () => _getJson('site');

export const getResume = () => _getJson('site/resume');

export const getPosts = async (page, perPage) => {
  const resPosts = await _get('', `starts_with=posts&page=${page}&per_page=${perPage}&sort_by=position`);
  const resPostsJson = await resPosts.json();
  return {
    count: Number(resPosts.headers.get('total')) || 0,
    stories: resPostsJson.stories,
  };
};

export const getPostCount = async () => {
  const posts = await getPosts(1, 1);
  return posts.count;
};

export const getPost = (slug) => _getJson(`posts/${slug}`, 'resolve_relations=photo_album_link.photo_album');
