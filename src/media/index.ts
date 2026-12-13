import type { HTTPClient } from '../http.js';
import type { APIResponse } from '../types.js';
import { post } from '../platform-helpers.js';

export class MediaAPI {
  constructor(private readonly http: HTTPClient) {}

  transcribe(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/media/transcribe', body);
  }
}
