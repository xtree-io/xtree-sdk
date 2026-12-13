import type { HTTPClient } from '../http.js';
import type { APIResponse } from '../types.js';
import { post } from '../platform-helpers.js';

export class TiktokAPI {
  constructor(private readonly http: HTTPClient) {}

  videos_detail(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/tiktok/videos/detail', body);
  }

  videos_comments(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/tiktok/videos/comments', body);
  }

  videos_sub_comments(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/tiktok/videos/sub-comments', body);
  }

  search_videos(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/tiktok/search/videos', body);
  }

  users_profile(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/tiktok/users/profile', body);
  }

  users_posts(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/tiktok/users/posts', body);
  }

  videos_download(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/tiktok/videos/download', body);
  }

  search_users(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/tiktok/search/users', body);
  }

  topics_detail(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/tiktok/topics/detail', body);
  }

  topics_videos(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/tiktok/topics/videos', body);
  }

  videos_metrics(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/tiktok/videos/metrics', body);
  }

  users_followers(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/tiktok/users/followers', body);
  }

  users_following(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/tiktok/users/following', body);
  }

  search_music(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/tiktok/search/music', body);
  }

  search_topics(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/tiktok/search/topics', body);
  }

  users_similar(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/tiktok/users/similar', body);
  }

  hot_search(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/tiktok/hot/search', body);
  }
}
