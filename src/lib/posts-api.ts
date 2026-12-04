import { apiRequest } from './api';
import type { FeedPage, Post } from './types';

export function loadPosts(page: number): Promise<FeedPage> {
  return apiRequest<FeedPage>(`/api/posts?page=${page}&limit=10`);
}

export function createPost(body: string): Promise<{ post: Post }> {
  return apiRequest<{ post: Post }>('/api/posts', {
    method: 'POST',
    body: JSON.stringify({ body }),
  });
}

export function updatePost(postId: number, body: string): Promise<{ post: Post }> {
  return apiRequest<{ post: Post }>(`/api/posts/${postId}`, {
    method: 'PUT',
    body: JSON.stringify({ body }),
  });
}

export function deletePost(postId: number): Promise<void> {
  return apiRequest<void>(`/api/posts/${postId}`, { method: 'DELETE' });
}
