import type { HTTPClient } from '../http.js';
import type { APIResponse } from '../types.js';
import { post } from '../platform-helpers.js';

export class InstagramAPI {
  constructor(private readonly http: HTTPClient) {}

  users_profile(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/instagram/users/profile', body);
  }

  users_posts(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/instagram/users/posts', body);
  }

  posts_detail(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/instagram/posts/detail', body);
  }

  posts_comments(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/instagram/posts/comments', body);
  }

  search_users(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/instagram/search/users', body);
  }

  posts_sub_comments(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/instagram/posts/sub-comments', body);
  }

  users_followers(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/instagram/users/followers', body);
  }

  users_following(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/instagram/users/following', body);
  }

  users_reels(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/instagram/users/reels', body);
  }

  users_tagged(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/instagram/users/tagged', body);
  }

  search_reels(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/instagram/search/reels', body);
  }

  topics_search(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/instagram/topics/search', body);
  }

  search_posts(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/instagram/search/posts', body);
  }

  search_music(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/instagram/search/music', body);
  }

  search_locations(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/instagram/search/locations', body);
  }

  users_similar(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/instagram/users/similar', body);
  }

  posts_media_download(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/instagram/posts/media/download', body);
  }
}
