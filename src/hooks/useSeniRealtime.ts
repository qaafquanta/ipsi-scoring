"use client";

import { useEffect, useState, useCallback } from "react";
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

// Hook for single seni session with all scores
export function useSeniSession(sessionId: string) {
  const [session, setSession] = useState<SeniSession | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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

    if (!supabase) {
      console.warn("Supabase client not available - realtime disabled");
      return;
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
          fetchSession();
        }
      )
      .subscribe();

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
          fetchSession();
        }
      )
      .subscribe();

    return () => {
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

    if (!supabase) {
      console.warn("Supabase client not available - realtime disabled");
      return;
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
          fetchSessions();
        }
      )
      .subscribe();

    return () => {
      if (supabase) supabase.removeChannel(channel);
    };
  }, [fetchSessions]);

  const refetch = useCallback(() => {
    setLoading(true);
    fetchSessions();
  }, [fetchSessions]);

  return { sessions, loading, error, refetch };
}

// Hook for single jury score
export function useSeniScore(sessionId: string, juriNumber: number) {
  const [score, setScore] = useState<SeniScore | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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

    if (!supabase) {
      console.warn("Supabase client not available - realtime disabled");
      return;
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
          const newScore = payload.new as SeniScore;
          if (newScore && newScore.juriNumber === juriNumber) {
            setScore(newScore);
          }
        }
      )
      .subscribe();

    return () => {
      if (supabase) supabase.removeChannel(channel);
    };
  }, [sessionId, juriNumber, fetchScore]);

  const refetch = useCallback(() => {
    setLoading(true);
    fetchScore();
  }, [fetchScore]);

  return { score, loading, error, refetch };
}
