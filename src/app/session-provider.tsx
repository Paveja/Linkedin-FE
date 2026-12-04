'use client';

import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { ApiRequestError, apiRequest } from '@/lib/api';
import type { Member } from '@/lib/types';

type SessionStatus = 'loading' | 'ready' | 'error';
type SessionContextValue = {
  member: Member | null;
  status: SessionStatus;
  error: string;
  refreshSession: () => Promise<void>;
  updateMember: (member: Member) => void;
  clearMember: () => void;
};

const SessionContext = createContext<SessionContextValue | null>(null);

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [member, setMember] = useState<Member | null>(null);
  const [status, setStatus] = useState<SessionStatus>('loading');
  const [error, setError] = useState('');

  const refreshSession = useCallback(async () => {
    setStatus('loading');
    setError('');
    try {
      const result = await apiRequest<{ member: Member }>('/api/auth/me');
      setMember(result.member);
      setStatus('ready');
    } catch (requestError) {
      if (requestError instanceof ApiRequestError && requestError.status === 401) {
        setMember(null);
        setStatus('ready');
        return;
      }
      setError(
        requestError instanceof Error ? requestError.message : 'Could not load your account.',
      );
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    let active = true;
    apiRequest<{ member: Member }>('/api/auth/me')
      .then((result) => {
        if (!active) return;
        setMember(result.member);
        setStatus('ready');
      })
      .catch((requestError: unknown) => {
        if (!active) return;
        if (requestError instanceof ApiRequestError && requestError.status === 401) {
          setMember(null);
          setStatus('ready');
          return;
        }
        setError(
          requestError instanceof Error
            ? requestError.message
            : 'Could not load your account.',
        );
        setStatus('error');
      });
    return () => {
      active = false;
    };
  }, []);

  const value: SessionContextValue = {
    member,
    status,
    error,
    refreshSession,
    updateMember: setMember,
    clearMember: () => setMember(null),
  };

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession(): SessionContextValue {
  const value = useContext(SessionContext);
  if (!value) throw new Error('useSession must be used within SessionProvider.');
  return value;
}
