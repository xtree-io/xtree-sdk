import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const HERE = dirname(fileURLToPath(import.meta.url));
const CANDIDATES = [join(HERE, '..'), join(HERE, '..', '..')];
const ROOT = CANDIDATES.find((p) => {
  try {
    readFileSync(join(p, 'openapi', 'spec', 'openapi.json'));
    return true;
  } catch {
    return false;
  }
});
if (!ROOT) {
  throw new Error('openapi/spec/openapi.json not found near tests/');
}
const SPEC = join(ROOT, 'openapi', 'spec', 'openapi.json');

/** Keep in sync with sdk/python/xtree/registry.py */
const COVERED_ENDPOINTS: Array<[string, string]> = [
  ['GET', '/account/balance'],
  ['POST', '/bilibili/hot/search'],
  ['POST', '/bilibili/popular/list'],
  ['POST', '/bilibili/rank/list'],
  ['POST', '/bilibili/search/users'],
  ['POST', '/bilibili/search/videos'],
  ['POST', '/bilibili/users/posts'],
  ['POST', '/bilibili/users/profile'],
  ['POST', '/bilibili/videos/comments'],
  ['POST', '/bilibili/videos/danmaku'],
  ['POST', '/bilibili/videos/detail'],
  ['POST', '/bilibili/videos/download'],
  ['POST', '/bilibili/videos/sub-comments'],
  ['POST', '/bilibili/videos/transcript'],
  ['POST', '/douyin/hot/search'],
  ['POST', '/douyin/ids/resolve'],
  ['POST', '/douyin/music/detail'],
  ['POST', '/douyin/music/videos'],
  ['POST', '/douyin/search/music'],
  ['POST', '/douyin/search/suggestions'],
  ['POST', '/douyin/search/topics'],
  ['POST', '/douyin/search/users'],
  ['POST', '/douyin/search/videos'],
  ['POST', '/douyin/topics/detail'],
  ['POST', '/douyin/topics/videos'],
  ['POST', '/douyin/users/creator-metrics'],
  ['POST', '/douyin/users/posts'],
  ['POST', '/douyin/users/profile'],
  ['POST', '/douyin/videos/comments'],
  ['POST', '/douyin/videos/danmaku'],
  ['POST', '/douyin/videos/detail'],
  ['POST', '/douyin/videos/detail-pro'],
  ['POST', '/douyin/videos/download'],
  ['POST', '/douyin/videos/metrics'],
  ['POST', '/douyin/videos/related'],
  ['POST', '/douyin/videos/short-link'],
  ['POST', '/douyin/videos/sub-comments'],
  ['POST', '/facebook/search/general'],
  ['POST', '/facebook/search/users'],
  ['POST', '/instagram/posts/comments'],
  ['POST', '/instagram/posts/detail'],
  ['POST', '/instagram/posts/media/download'],
  ['POST', '/instagram/posts/sub-comments'],
  ['POST', '/instagram/search/locations'],
  ['POST', '/instagram/search/music'],
  ['POST', '/instagram/search/posts'],
  ['POST', '/instagram/search/reels'],
  ['POST', '/instagram/search/users'],
  ['POST', '/instagram/topics/search'],
  ['POST', '/instagram/users/followers'],
  ['POST', '/instagram/users/following'],
  ['POST', '/instagram/users/posts'],
  ['POST', '/instagram/users/profile'],
  ['POST', '/instagram/users/reels'],
  ['POST', '/instagram/users/similar'],
  ['POST', '/instagram/users/tagged'],
  ['POST', '/jd/items/comments'],
  ['POST', '/jd/items/detail'],
  ['POST', '/kuaishou/hot/board'],
  ['POST', '/kuaishou/ids/resolve'],
  ['POST', '/kuaishou/search/users'],
  ['POST', '/kuaishou/search/videos'],
  ['POST', '/kuaishou/users/posts'],
  ['POST', '/kuaishou/users/profile'],
  ['POST', '/kuaishou/videos/comments'],
  ['POST', '/kuaishou/videos/detail'],
  ['POST', '/kuaishou/videos/download'],
  ['POST', '/kuaishou/videos/short-link'],
  ['POST', '/kuaishou/videos/sub-comments'],
  ['POST', '/media/transcribe'],
  ['POST', '/pdd/items/comments/fetch'],
  ['POST', '/pdd/items/comments/status'],
  ['POST', '/pdd/items/comments/submit'],
  ['POST', '/taobao/items/detail'],
  ['POST', '/taobao/items/search'],
  ['POST', '/taobao/shops/comments'],
  ['POST', '/tiktok/hot/search'],
  ['POST', '/tiktok/search/music'],
  ['POST', '/tiktok/search/topics'],
  ['POST', '/tiktok/search/users'],
  ['POST', '/tiktok/search/videos'],
  ['POST', '/tiktok/topics/detail'],
  ['POST', '/tiktok/topics/videos'],
  ['POST', '/tiktok/users/followers'],
  ['POST', '/tiktok/users/following'],
  ['POST', '/tiktok/users/posts'],
  ['POST', '/tiktok/users/profile'],
  ['POST', '/tiktok/users/similar'],
  ['POST', '/tiktok/videos/comments'],
  ['POST', '/tiktok/videos/detail'],
  ['POST', '/tiktok/videos/download'],
  ['POST', '/tiktok/videos/metrics'],
  ['POST', '/tiktok/videos/sub-comments'],
  ['POST', '/twitter/hot/search'],
  ['POST', '/twitter/posts/comments'],
  ['POST', '/twitter/posts/detail'],
  ['POST', '/twitter/posts/media/download'],
  ['POST', '/twitter/search/posts'],
  ['POST', '/twitter/users/followers'],
  ['POST', '/twitter/users/following'],
  ['POST', '/twitter/users/posts'],
  ['POST', '/twitter/users/profile'],
  ['POST', '/wechat/accounts/channels'],
  ['POST', '/wechat/accounts/menu'],
  ['POST', '/wechat/accounts/posts/list'],
  ['POST', '/wechat/accounts/posts/list-pro'],
  ['POST', '/wechat/accounts/posts/today'],
  ['POST', '/wechat/accounts/posts/today-pro'],
  ['POST', '/wechat/accounts/principal'],
  ['POST', '/wechat/accounts/profile'],
  ['POST', '/wechat/accounts/search'],
  ['POST', '/wechat/accounts/search-by-owner'],
  ['POST', '/wechat/accounts/search-by-owner/live'],
  ['POST', '/wechat/accounts/search/gh'],
  ['POST', '/wechat/articles/comments'],
  ['POST', '/wechat/articles/detail'],
  ['POST', '/wechat/articles/detail-pro'],
  ['POST', '/wechat/articles/html'],
  ['POST', '/wechat/articles/metrics'],
  ['POST', '/wechat/articles/metrics/pro'],
  ['POST', '/wechat/articles/sub-comments'],
  ['POST', '/wechat/articles/summary'],
  ['POST', '/wechat/articles/video-link'],
  ['POST', '/wechat/channels/collections'],
  ['POST', '/wechat/channels/collections/videos'],
  ['POST', '/wechat/channels/feeds/comments'],
  ['POST', '/wechat/channels/feeds/convert-id'],
  ['POST', '/wechat/channels/feeds/download'],
  ['POST', '/wechat/channels/feeds/list'],
  ['POST', '/wechat/channels/feeds/media'],
  ['POST', '/wechat/channels/feeds/metrics'],
  ['POST', '/wechat/channels/feeds/search'],
  ['POST', '/wechat/channels/feeds/short-link'],
  ['POST', '/wechat/channels/feeds/sub-comments'],
  ['POST', '/wechat/channels/feeds/title'],
  ['POST', '/wechat/channels/ids/resolve'],
  ['POST', '/wechat/channels/live-detail'],
  ['POST', '/wechat/channels/live-replays'],
  ['POST', '/wechat/channels/principal'],
  ['POST', '/wechat/channels/profile'],
  ['POST', '/wechat/channels/resolve'],
  ['POST', '/wechat/channels/search'],
  ['POST', '/wechat/library/accounts/metrics'],
  ['POST', '/wechat/library/accounts/search'],
  ['POST', '/wechat/library/articles/search'],
  ['POST', '/wechat/library/articles/search/tokenized'],
  ['POST', '/wechat/links/convert'],
  ['POST', '/wechat/search/accounts'],
  ['POST', '/wechat/search/articles'],
  ['POST', '/wechat/search/mixed'],
  ['POST', '/wechat/search/suggestions'],
  ['POST', '/wechat/search/videos'],
  ['POST', '/weibo/hot/board'],
  ['POST', '/weibo/hot/search'],
  ['POST', '/weibo/posts/comments'],
  ['POST', '/weibo/posts/detail'],
  ['POST', '/weibo/posts/media/download'],
  ['POST', '/weibo/posts/sub-comments'],
  ['POST', '/weibo/search/posts'],
  ['POST', '/weibo/search/suggestions'],
  ['POST', '/weibo/search/users'],
  ['POST', '/weibo/search/videos'],
  ['POST', '/weibo/topics/detail'],
  ['POST', '/weibo/topics/stats'],
  ['POST', '/weibo/users/followers'],
  ['POST', '/weibo/users/following'],
  ['POST', '/weibo/users/posts'],
  ['POST', '/weibo/users/profile'],
  ['POST', '/weibo/users/videos'],
  ['POST', '/xhs/ids/resolve'],
  ['POST', '/xhs/notes/comments'],
  ['POST', '/xhs/notes/detail'],
  ['POST', '/xhs/notes/media/download'],
  ['POST', '/xhs/notes/search'],
  ['POST', '/xhs/notes/sub-comments'],
  ['POST', '/xhs/search/suggestions'],
  ['POST', '/xhs/search/users'],
  ['POST', '/xhs/topics/list'],
  ['POST', '/xhs/topics/notes'],
  ['POST', '/xhs/users/notes'],
  ['POST', '/xhs/users/profile'],
  ['POST', '/youtube/channels/posts'],
  ['POST', '/youtube/channels/profile'],
  ['POST', '/youtube/channels/shorts'],
  ['POST', '/youtube/channels/streams'],
  ['POST', '/youtube/channels/videos'],
  ['POST', '/youtube/search/channels'],
  ['POST', '/youtube/search/shorts'],
  ['POST', '/youtube/search/suggestions'],
  ['POST', '/youtube/search/videos'],
  ['POST', '/youtube/videos/comments'],
  ['POST', '/youtube/videos/detail'],
  ['POST', '/youtube/videos/download'],
  ['POST', '/youtube/videos/related'],
  ['POST', '/youtube/videos/sub-comments'],
  ['POST', '/youtube/videos/transcript'],
  ['POST', '/toutiao/articles/detail'],
  ['POST', '/toutiao/ids/resolve'],
  ['POST', '/toutiao/posts/comments'],
  ['POST', '/toutiao/videos/detail'],
  ['POST', '/zhihu/columns/articles'],
  ['POST', '/zhihu/columns/detail'],
  ['POST', '/zhihu/columns/similar'],
]

function openapiOperations(spec: Record<string, unknown>): Array<[string, string]> {
  const paths = spec.paths as Record<string, Record<string, unknown>>;
  const ops: Array<[string, string]> = [];
  for (const [path, item] of Object.entries(paths)) {
    for (const [method, op] of Object.entries(item)) {
      if (!['get', 'post', 'put', 'patch', 'delete'].includes(method)) {
        continue;
      }
      if (typeof op === 'object' && op !== null && (op as { deprecated?: boolean }).deprecated) {
        continue;
      }
      ops.push([method.toUpperCase(), path]);
    }
  }
  return ops.sort();
}

describe('SDK registry vs OpenAPI', () => {
  it('covers all openapi operations', () => {
    const spec = JSON.parse(readFileSync(SPEC, 'utf8')) as Record<string, unknown>;
    const openapiOps = new Set(openapiOperations(spec).map((x) => JSON.stringify(x)));
    const covered = new Set(COVERED_ENDPOINTS.map((x) => JSON.stringify(x)));
    expect(openapiOps.size).toBe(276);
    expect(covered.size).toBe(276);
    expect(openapiOps).toEqual(covered);
  });

  it('every endpoint has a client method', () => {
    const src = join(HERE, '..', 'src');
    const source = readdirSync(src, { recursive: true })
      .map(String)
      .filter((f) => f.endsWith('.ts'))
      .map((f) => readFileSync(join(src, f), 'utf8'))
      .join('\n');
    const missing = COVERED_ENDPOINTS.filter(([, path]) => !source.includes(`'${path}'`));
    expect(missing).toEqual([]);
  });
});
