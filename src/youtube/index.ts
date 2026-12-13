import type { HTTPClient } from '../http.js';
import type { APIResponse } from '../types.js';
import { post } from '../platform-helpers.js';

export class YoutubeAPI {
  constructor(private readonly http: HTTPClient) {}

  channels_videos(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/youtube/channels/videos', body);
  }

  channels_shorts(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/youtube/channels/shorts', body);
  }

  channels_streams(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/youtube/channels/streams', body);
  }

  search_channels(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/youtube/search/channels', body);
  }

  videos_detail(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/youtube/videos/detail', body);
  }

  videos_comments(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/youtube/videos/comments', body);
  }

  channels_profile(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/youtube/channels/profile', body);
  }

  videos_download(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/youtube/videos/download', body);
  }

  videos_transcript(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/youtube/videos/transcript', body);
  }

  search_videos(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/youtube/search/videos', body);
  }

  videos_sub_comments(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/youtube/videos/sub-comments', body);
  }

  search_shorts(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/youtube/search/shorts', body);
  }

  videos_related(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/youtube/videos/related', body);
  }

  search_suggestions(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/youtube/search/suggestions', body);
  }

  channels_posts(body: Record<string, unknown> = {}): Promise<APIResponse<unknown>> {
    return post(this.http, '/youtube/channels/posts', body);
  }
}
