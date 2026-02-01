"use client";

import { useEffect, useState, useCallback } from "react";
import { supabase } from "@/lib/supabase";

export interface Match {
  id: string;
  createdAt: string;
  updatedAt: string;
  redCornerName: string;
  blueCornerName: string;
  redPunch: number;
  redKick: number;
  bluePunch: number;
  blueKick: number;
  redBinaan: number;
  redTeguran: number;
  redPeringatan: number;
  blueBinaan: number;
  blueTeguran: number;
  bluePeringatan: number;
  fallPendingVerification: boolean;
  fallCorner: string | null;
  status: string;
}

export function useMatchRealtime(matchId: string) {
  const [match, setMatch] = useState<Match | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch initial data
  const fetchMatch = useCallback(async () => {
    try {
      const response = await fetch(`/api/matches/${matchId}`);
      if (!response.ok) {
        throw new Error("Failed to fetch match");
      }
      const data = await response.json();
      setMatch(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }, [matchId]);

  // Subscribe to realtime changes
  useEffect(() => {
    fetchMatch();

    // Only subscribe if supabase client is available
    if (!supabase) {
      console.warn("Supabase client not available - realtime disabled");
      return;
    }

    // Subscribe to Supabase Realtime
    const channel = supabase
      .channel(`match-${matchId}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "Match",
          filter: `id=eq.${matchId}`,
        },
        (payload) => {
          if (payload.eventType === "UPDATE") {
            setMatch(payload.new as Match);
          } else if (payload.eventType === "DELETE") {
            setMatch(null);
          }
        }
      )
      .subscribe();

    return () => {
      if (supabase) supabase.removeChannel(channel);
    };
  }, [matchId, fetchMatch]);

  // Refetch function for manual refresh
  const refetch = useCallback(() => {
    setLoading(true);
    fetchMatch();
  }, [fetchMatch]);

  return { match, loading, error, refetch };
}

// Hook for listing all matches with realtime
export function useMatchesRealtime() {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchMatches = useCallback(async () => {
    try {
      const response = await fetch("/api/matches");
      if (!response.ok) {
        throw new Error("Failed to fetch matches");
      }
      const data = await response.json();
      setMatches(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMatches();

    // Only subscribe if supabase client is available
    if (!supabase) {
      console.warn("Supabase client not available - realtime disabled");
      return;
    }

    // Subscribe to all match table changes
    const channel = supabase
      .channel("matches-list")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "Match",
        },
        (payload) => {
          if (payload.eventType === "INSERT") {
            setMatches((prev) => [...prev, payload.new as Match]);
          } else if (payload.eventType === "UPDATE") {
            setMatches((prev) =>
              prev.map((m) =>
                m.id === (payload.new as Match).id ? (payload.new as Match) : m
              )
            );
          } else if (payload.eventType === "DELETE") {
            setMatches((prev) =>
              prev.filter((m) => m.id !== (payload.old as Match).id)
            );
          }
        }
      )
      .subscribe();

    return () => {
      if (supabase) supabase.removeChannel(channel);
    };
  }, [fetchMatches]);

  const refetch = useCallback(() => {
    setLoading(true);
    fetchMatches();
  }, [fetchMatches]);

  return { matches, loading, error, refetch };
}
