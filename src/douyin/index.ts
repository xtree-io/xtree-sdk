import type { HTTPClient } from '../http.js';
import type { APIResponse } from '../types.js';
import { post } from '../platform-helpers.js';

export class DouyinAPI {
  constructor(private readonly http: HTTPClient) {}

  videos_detail(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/douyin/videos/detail', body);
  }

  users_profile(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/douyin/users/profile', body);
  }

  users_posts(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/douyin/users/posts', body);
  }

  videos_comments(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/douyin/videos/comments', body);
  }

  videos_sub_comments(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/douyin/videos/sub-comments', body);
  }

  search_videos(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/douyin/search/videos', body);
  }

  search_suggestions(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/douyin/search/suggestions', body);
  }

  users_creator_metrics(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/douyin/users/creator-metrics', body);
  }

  ids_resolve(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/douyin/ids/resolve', body);
  }

  hot_search(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/douyin/hot/search', body);
  }

  videos_metrics(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/douyin/videos/metrics', body);
  }

  topics_detail(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/douyin/topics/detail', body);
  }

  topics_videos(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/douyin/topics/videos', body);
  }

  videos_download(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/douyin/videos/download', body);
  }

  search_users(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/douyin/search/users', body);
  }

  videos_related(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/douyin/videos/related', body);
  }

  videos_short_link(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/douyin/videos/short-link', body);
  }

  music_detail(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/douyin/music/detail', body);
  }

  music_videos(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/douyin/music/videos', body);
  }

  search_music(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/douyin/search/music', body);
  }

  videos_danmaku(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/douyin/videos/danmaku', body);
  }

  videos_detail_pro(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/douyin/videos/detail-pro', body);
  }

  search_topics(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/douyin/search/topics', body);
  }
}
