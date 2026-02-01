"use client";

import { useState } from "react";
import Link from "next/link";
import { useMatchesRealtime, type Match } from "@/hooks/useMatchRealtime";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Toaster, toast } from "sonner";
import { Plus, Tv, Users, Shield, Trash2 } from "lucide-react";

export default function AdminPage() {
  const { matches, loading, refetch } = useMatchesRealtime();
  const [redCornerName, setRedCornerName] = useState("");
  const [blueCornerName, setBlueCornerName] = useState("");
  const [isCreating, setIsCreating] = useState(false);

  const handleCreateMatch = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!redCornerName.trim() || !blueCornerName.trim()) {
      toast.error("Mohon isi nama kedua sudut");
      return;
    }

    setIsCreating(true);

    try {
      const response = await fetch("/api/matches", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ redCornerName, blueCornerName }),
      });

      if (!response.ok) {
        throw new Error("Gagal membuat pertandingan");
      }

      toast.success("Pertandingan berhasil dibuat");
      setRedCornerName("");
      setBlueCornerName("");
      refetch();
    } catch {
      toast.error("Gagal membuat pertandingan");
    } finally {
      setIsCreating(false);
    }
  };

  const handleEndMatch = async (matchId: string) => {
    try {
      const response = await fetch(`/api/matches/${matchId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "finished" }),
      });

      if (!response.ok) {
        throw new Error("Gagal mengakhiri pertandingan");
      }

      toast.success("Pertandingan diakhiri");
      refetch();
    } catch {
      toast.error("Gagal mengakhiri pertandingan");
    }
  };

  const handleDeleteMatch = async (matchId: string) => {
    if (!confirm("Yakin ingin menghapus pertandingan ini?")) return;

    try {
      const response = await fetch(`/api/matches/${matchId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Gagal menghapus pertandingan");
      }

      toast.success("Pertandingan dihapus");
      refetch();
    } catch {
      toast.error("Gagal menghapus pertandingan");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <Toaster position="top-center" richColors />

      <div className="max-w-4xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Admin Panel
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Kelola pertandingan pencak silat
          </p>
        </header>

        {/* Create Match Form */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Plus className="w-5 h-5" />
              Buat Pertandingan Baru
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleCreateMatch} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2 text-red-600">
                    Sudut Merah
                  </label>
                  <input
                    type="text"
                    value={redCornerName}
                    onChange={(e) => setRedCornerName(e.target.value)}
                    placeholder="Nama fighter merah"
                    className="w-full px-4 py-3 border-2 border-red-200 rounded-lg focus:border-red-500 focus:outline-none bg-white dark:bg-gray-800"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-blue-600">
                    Sudut Biru
                  </label>
                  <input
                    type="text"
                    value={blueCornerName}
                    onChange={(e) => setBlueCornerName(e.target.value)}
                    placeholder="Nama fighter biru"
                    className="w-full px-4 py-3 border-2 border-blue-200 rounded-lg focus:border-blue-500 focus:outline-none bg-white dark:bg-gray-800"
                  />
                </div>
              </div>
              <Button type="submit" disabled={isCreating} className="w-full h-12">
                {isCreating ? "Membuat..." : "Buat Pertandingan"}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Matches List */}
        <Card>
          <CardHeader>
            <CardTitle>Pertandingan Berlangsung</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <p className="text-center py-8 text-gray-500">Memuat...</p>
            ) : matches.length === 0 ? (
              <p className="text-center py-8 text-gray-500">
                Belum ada pertandingan
              </p>
            ) : (
              <div className="space-y-4">
                {matches
                  .filter((m) => m.status === "ongoing")
                  .map((match) => (
                    <MatchCard
                      key={match.id}
                      match={match}
                      onEnd={() => handleEndMatch(match.id)}
                      onDelete={() => handleDeleteMatch(match.id)}
                    />
                  ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

interface MatchCardProps {
  match: Match;
  onEnd: () => void;
  onDelete: () => void;
}

function MatchCard({ match, onEnd, onDelete }: MatchCardProps) {
  const redTotal = match.redPunch + match.redKick * 2;
  const blueTotal = match.bluePunch + match.blueKick * 2;

  return (
    <div className="border rounded-lg p-4 bg-white dark:bg-gray-800">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-4">
          <div className="text-center">
            <Badge variant="destructive" className="mb-1">
              Merah
            </Badge>
            <p className="font-bold">{match.redCornerName}</p>
            <p className="text-2xl font-black text-red-600">{redTotal}</p>
          </div>
          <span className="text-xl font-bold text-gray-400">VS</span>
          <div className="text-center">
            <Badge className="mb-1 bg-blue-600">Biru</Badge>
            <p className="font-bold">{match.blueCornerName}</p>
            <p className="text-2xl font-black text-blue-600">{blueTotal}</p>
          </div>
        </div>

        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={onEnd}>
            Akhiri
          </Button>
          <Button
            variant="destructive"
            size="sm"
            onClick={onDelete}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="grid grid-cols-3 gap-2">
        <Link href={`/juri/${match.id}`}>
          <Button variant="outline" className="w-full h-12">
            <Users className="w-4 h-4 mr-2" />
            Juri
          </Button>
        </Link>
        <Link href={`/dewan/${match.id}`}>
          <Button variant="outline" className="w-full h-12">
            <Shield className="w-4 h-4 mr-2" />
            Dewan
          </Button>
        </Link>
        <Link href={`/display/${match.id}`}>
          <Button variant="outline" className="w-full h-12">
            <Tv className="w-4 h-4 mr-2" />
            Display
          </Button>
        </Link>
      </div>
    </div>
  );
}
