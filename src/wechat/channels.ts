import type { HTTPClient } from '../http.js';
import type { APIResponse } from '../types.js';
import { pageBody, post, searchBody } from './_helpers.js';

export class WechatChannelsAPI {
  constructor(private readonly http: HTTPClient) {}

  search(params: {
    keyword: string;
    page?: number;
    session?: string;
    [key: string]: unknown;
  }): Promise<APIResponse<unknown>> {
    return post(this.http, '/wechat/channels/search', searchBody(params));
  }

  resolve(body: Record<string, unknown>): Promise<APIResponse<unknown>> {
    return post(this.http, '/wechat/channels/resolve', body);
  }

  feeds(
    channelId: string,
    params: { cursor?: string; session?: string; [key: string]: unknown } = {},
  ): Promise<APIResponse<unknown>> {
    // 游标分页：首页不传 cursor，之后回传响应的 next_cursor 直到 has_more=false
    return post(this.http, '/wechat/channels/feeds/list', { ...params, channel_id: channelId });
  }

  feedsSearch(
    channelId: string,
    params: { keyword: string; page?: number; cursor?: string; [key: string]: unknown },
  ): Promise<APIResponse<unknown>> {
    return post(this.http, '/wechat/channels/feeds/search', pageBody({ ...params, channel_id: channelId }));
  }

  feedDownloadUrl(feedId: string, body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/wechat/channels/feeds/download', { feed_id: feedId, ...body });
  }

  liveDetail(liveId: string, body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/wechat/channels/live-detail', { live_id: liveId, ...body });
  }

  liveReplays(
    channelId: string,
    params: { page?: number; [key: string]: unknown } = {},
  ): Promise<APIResponse<unknown>> {
    return post(this.http, '/wechat/channels/live-replays', pageBody({ ...params, channel_id: channelId }));
  }

  comments(
    feedId: string,
    params: { page?: number; [key: string]: unknown } = {},
  ): Promise<APIResponse<unknown>> {
    return post(this.http, '/wechat/channels/feeds/comments', pageBody({ ...params, feed_id: feedId }));
  }

  commentReplies(
    feedId: string,
    commentId: string,
    params: { page?: number; [key: string]: unknown } = {},
  ): Promise<APIResponse<unknown>> {
    return post(
      this.http,
      '/wechat/channels/feeds/sub-comments',
      pageBody({ ...params, feed_id: feedId, comment_id: commentId }),
    );
  }

  resolveUrl(params: { url: string; [key: string]: unknown }): Promise<APIResponse<unknown>> {
    const { url, ...extra } = params;
    return post(this.http, '/wechat/channels/ids/resolve', { url, ...extra });
  }

  feedTitle(feedId: string, body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/wechat/channels/feeds/title', { feed_id: feedId, ...body });
  }

  feedMetrics(feedId: string, body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/wechat/channels/feeds/metrics', { feed_id: feedId, ...body });
  }

  feedConvertId(body: Record<string, unknown>): Promise<APIResponse<unknown>> {
    return post(this.http, '/wechat/channels/feeds/convert-id', body);
  }

  feedShortUrl(feedId: string, body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/wechat/channels/feeds/short-link', { feed_id: feedId, ...body });
  }

  feedMedia(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/wechat/channels/feeds/media', body);
  }

  profile(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/wechat/channels/profile', body);
  }

  principal(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/wechat/channels/principal', body);
  }

  collections(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/wechat/channels/collections', body);
  }

  collectionVideos(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/wechat/channels/collections/videos', body);
  }
}
