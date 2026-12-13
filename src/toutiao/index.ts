import type { HTTPClient } from '../http.js';
import type { APIResponse } from '../types.js';
import { post } from '../platform-helpers.js';

export class ToutiaoAPI {
  constructor(private readonly http: HTTPClient) {}

  articles_detail(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/toutiao/articles/detail', body);
  }

  posts_comments(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/toutiao/posts/comments', body);
  }

  videos_detail(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/toutiao/videos/detail', body);
  }

  ids_resolve(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/toutiao/ids/resolve', body);
  }
}
