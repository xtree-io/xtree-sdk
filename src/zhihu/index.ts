import type { HTTPClient } from '../http.js';
import type { APIResponse } from '../types.js';
import { post } from '../platform-helpers.js';

export class ZhihuAPI {
  constructor(private readonly http: HTTPClient) {}

  columns_articles(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/zhihu/columns/articles', body);
  }

  columns_detail(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/zhihu/columns/detail', body);
  }

  columns_similar(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/zhihu/columns/similar', body);
  }
}
