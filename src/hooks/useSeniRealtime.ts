"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { supabase } from "@/lib/supabase";

export interface SeniScore {
  id: string;
  createdAt: string;
  updatedAt: string;
  sessionId: string;
  juriNumber: number;
  currentJurus: number;
  wrongMovements: string;
  nilaiA: number;
  nilaiB: number | null;
  isCompleted: boolean;
}

export interface SeniSession {
  id: string;
  createdAt: string;
  updatedAt: string;
  participantName: string;
  juryCount: number;
  status: string;
  scores: SeniScore[];
}

// Polling interval for fallback (in ms)
const POLLING_INTERVAL = 1000;

// Hook for single seni session with all scores (with realtime + polling fallback)
export function useSeniSession(sessionId: string) {
  const [session, setSession] = useState<SeniSession | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const pollingRef = useRef<NodeJS.Timeout | null>(null);
  const isRealtimeConnected = useRef(false);

  const fetchSession = useCallback(async () => {
    try {
      const response = await fetch(`/api/seni/${sessionId}`);
      if (!response.ok) {
        throw new Error("Failed to fetch seni session");
      }
      const data = await response.json();
      setSession(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }, [sessionId]);

  useEffect(() => {
    fetchSession();

    // Always run polling to ensure realtime updates work reliably
    // Supabase realtime with filters may not always trigger correctly
    pollingRef.current = setInterval(() => {
      fetchSession();
    }, POLLING_INTERVAL);

    if (!supabase) {
      console.warn("Supabase client not available - using polling only");
      return () => {
        if (pollingRef.current) clearInterval(pollingRef.current);
      };
    }

    // Subscribe to SeniSession changes
    const sessionChannel = supabase
      .channel(`seni-session-${sessionId}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "SeniSession",
          filter: `id=eq.${sessionId}`,
        },
        () => {
          isRealtimeConnected.current = true;
          fetchSession();
        }
      )
      .subscribe((status) => {
        if (status === "SUBSCRIBED") {
          isRealtimeConnected.current = true;
        }
      });

    // Subscribe to SeniScore changes for this session
    const scoresChannel = supabase
      .channel(`seni-scores-${sessionId}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "SeniScore",
          filter: `sessionId=eq.${sessionId}`,
        },
        () => {
          isRealtimeConnected.current = true;
          fetchSession();
        }
      )
      .subscribe((status) => {
        if (status === "SUBSCRIBED") {
          isRealtimeConnected.current = true;
        }
      });

    return () => {
      if (pollingRef.current) clearInterval(pollingRef.current);
      if (supabase) {
        supabase.removeChannel(sessionChannel);
        supabase.removeChannel(scoresChannel);
      }
    };
  }, [sessionId, fetchSession]);

  const refetch = useCallback(() => {
    setLoading(true);
    fetchSession();
  }, [fetchSession]);

  return { session, loading, error, refetch };
}

// Hook for listing all seni sessions
export function useSeniSessions() {
  const [sessions, setSessions] = useState<SeniSession[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const pollingRef = useRef<NodeJS.Timeout | null>(null);
  const isRealtimeConnected = useRef(false);

  const fetchSessions = useCallback(async () => {
    try {
      const response = await fetch("/api/seni");
      if (!response.ok) {
        throw new Error("Failed to fetch seni sessions");
      }
      const data = await response.json();
      setSessions(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSessions();

    // Start polling as fallback
    pollingRef.current = setInterval(() => {
      if (!isRealtimeConnected.current) {
        fetchSessions();
      }
    }, POLLING_INTERVAL * 2);

    if (!supabase) {
      console.warn("Supabase client not available - using polling only");
      return () => {
        if (pollingRef.current) clearInterval(pollingRef.current);
      };
    }

    // Subscribe to all SeniSession changes
    const channel = supabase
      .channel("seni-sessions-list")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "SeniSession",
        },
        () => {
          isRealtimeConnected.current = true;
          fetchSessions();
        }
      )
      .subscribe((status) => {
        if (status === "SUBSCRIBED") {
          isRealtimeConnected.current = true;
        }
      });

    return () => {
      if (pollingRef.current) clearInterval(pollingRef.current);
      if (supabase) supabase.removeChannel(channel);
    };
  }, [fetchSessions]);

  const refetch = useCallback(() => {
    setLoading(true);
    fetchSessions();
  }, [fetchSessions]);

  return { sessions, loading, error, refetch };
}

// Hook for single jury score (with realtime + polling fallback)
export function useSeniScore(sessionId: string, juriNumber: number) {
  const [score, setScore] = useState<SeniScore | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const pollingRef = useRef<NodeJS.Timeout | null>(null);
  const isRealtimeConnected = useRef(false);

  const fetchScore = useCallback(async () => {
    try {
      const response = await fetch(`/api/seni/${sessionId}/score?juri=${juriNumber}`);
      if (!response.ok) {
        throw new Error("Failed to fetch seni score");
      }
      const data = await response.json();
      setScore(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }, [sessionId, juriNumber]);

  useEffect(() => {
    fetchScore();

    // Start polling as fallback
    pollingRef.current = setInterval(() => {
      if (!isRealtimeConnected.current) {
        fetchScore();
      }
    }, POLLING_INTERVAL);

    if (!supabase) {
      console.warn("Supabase client not available - using polling only");
      return () => {
        if (pollingRef.current) clearInterval(pollingRef.current);
      };
    }

    // Subscribe to SeniScore changes for this specific jury
    const channel = supabase
      .channel(`seni-score-${sessionId}-${juriNumber}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "SeniScore",
          filter: `sessionId=eq.${sessionId}`,
        },
        (payload) => {
          isRealtimeConnected.current = true;
          const newScore = payload.new as SeniScore;
          if (newScore && newScore.juriNumber === juriNumber) {
            setScore(newScore);
          }
        }
      )
      .subscribe((status) => {
        if (status === "SUBSCRIBED") {
          isRealtimeConnected.current = true;
        }
      });

    return () => {
      if (pollingRef.current) clearInterval(pollingRef.current);
      if (supabase) supabase.removeChannel(channel);
    };
  }, [sessionId, juriNumber, fetchScore]);

  const refetch = useCallback(() => {
    setLoading(true);
    fetchScore();
  }, [fetchScore]);

  return { score, loading, error, refetch };
}
