'use client';

import { useCallback, useEffect, useState } from 'react';
import type { FeedPage } from '@/lib/types';
import {
  createPost as createPostRequest,
  deletePost as deletePostRequest,
  loadPosts,
  updatePost as updatePostRequest,
} from '@/lib/posts-api';

type PendingAction = number | 'create' | null;

export function usePosts(enabled: boolean) {
  const [feed, setFeed] = useState<FeedPage | null>(null);
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [error, setError] = useState('');
  const [actionError, setActionError] = useState('');
  const [pendingAction, setPendingAction] = useState<PendingAction>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    if (!enabled) return;
    let active = true;
    loadPosts(page)
      .then((result) => {
        if (!active) return;
        setFeed(result);
        setStatus('ready');
        setError('');
      })
      .catch((requestError: unknown) => {
        if (!active) return;
        setError(
          requestError instanceof Error ? requestError.message : 'Could not load posts.',
        );
        setStatus('error');
      });
    return () => {
      active = false;
    };
  }, [enabled, page, refreshKey]);

  const retry = useCallback(() => {
    setStatus('loading');
    setRefreshKey((current) => current + 1);
  }, []);

  async function createPost(body: string): Promise<boolean> {
    setPendingAction('create');
    setActionError('');
    try {
      const result = await createPostRequest(body);
      if (page !== 1) {
        setPage(1);
      } else {
        setFeed((current) =>
          current
            ? {
                ...current,
                items: [result.post, ...current.items].slice(0, current.limit),
                total: current.total + 1,
                pages: Math.ceil((current.total + 1) / current.limit),
              }
            : current,
        );
      }
      return true;
    } catch (requestError) {
      setActionError(
        requestError instanceof Error ? requestError.message : 'Could not publish your post.',
      );
      return false;
    } finally {
      setPendingAction(null);
    }
  }

  async function updatePost(postId: number, body: string): Promise<boolean> {
    setPendingAction(postId);
    setActionError('');
    try {
      const result = await updatePostRequest(postId, body);
      setFeed((current) =>
        current
          ? {
              ...current,
              items: current.items.map((post) => (post.id === postId ? result.post : post)),
            }
          : current,
      );
      return true;
    } catch (requestError) {
      setActionError(
        requestError instanceof Error ? requestError.message : 'Could not update your post.',
      );
      return false;
    } finally {
      setPendingAction(null);
    }
  }

  async function removePost(postId: number): Promise<boolean> {
    setPendingAction(postId);
    setActionError('');
    try {
      await deletePostRequest(postId);
      if (feed?.items.length === 1 && page > 1) {
        setPage(page - 1);
      } else {
        setFeed((current) =>
          current
            ? {
                ...current,
                items: current.items.filter((post) => post.id !== postId),
                total: Math.max(0, current.total - 1),
                pages: Math.ceil(Math.max(0, current.total - 1) / current.limit),
              }
            : current,
        );
      }
      return true;
    } catch (requestError) {
      setActionError(
        requestError instanceof Error ? requestError.message : 'Could not delete your post.',
      );
      return false;
    } finally {
      setPendingAction(null);
    }
  }

  function changePage(nextPage: number) {
    if (nextPage < 1 || (feed && nextPage > feed.pages)) return;
    setStatus('loading');
    setPage(nextPage);
  }

  return {
    feed,
    page,
    status,
    error,
    actionError,
    pendingAction,
    retry,
    createPost,
    updatePost,
    removePost,
    changePage,
  };
}
