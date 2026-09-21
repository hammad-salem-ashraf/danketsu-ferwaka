import React, { useState } from "react";
import { X, Trophy, Swords, RefreshCw, CheckCircle, Flame } from "lucide-react";

export interface MatchNode {
  id: string;
  round: "Quarter Final" | "Semi Final" | "Final";
  tatami: number;
  matchNumber: number;
  athleteA: { name: string; club: string; score: number };
  athleteB: { name: string; club: string; score: number };
  winner?: string | undefined;
  status: "Upcoming" | "Live" | "Completed";
}

interface DrawModalProps {
  competitionName: string;
  categoryName?: string;
  onClose: () => void;
}

const initialMatches: MatchNode[] = [
  // Quarter Finals
  {
    id: "QF1",
    round: "Quarter Final",
    tatami: 1,
    matchNumber: 101,
    athleteA: { name: "Eric Mugabo", club: "Kigali Shotokan", score: 4 },
    athleteB: { name: "Olivier Nkurunziza", club: "Musanze Academy", score: 1 },
    winner: "Eric Mugabo",
    status: "Completed",
  },
  {
    id: "QF2",
    round: "Quarter Final",
    tatami: 1,
    matchNumber: 102,
    athleteA: { name: "Fabrice Iradukunda", club: "Huye Dojo", score: 3 },
    athleteB: { name: "Kevin Hakizimana", club: "Nyarugenge Budokan", score: 2 },
    winner: "Fabrice Iradukunda",
    status: "Completed",
  },
  {
    id: "QF3",
    round: "Quarter Final",
    tatami: 2,
    matchNumber: 103,
    athleteA: { name: "Patrick Niyonzima", club: "Huye Dojo", score: 2 },
    athleteB: { name: "Daniel Rukundo", club: "Rwamagana Kai", score: 5 },
    winner: "Daniel Rukundo",
    status: "Completed",
  },
  {
    id: "QF4",
    round: "Quarter Final",
    tatami: 2,
    matchNumber: 104,
    athleteA: { name: "Alphonse Nsengimana", club: "Musanze Academy", score: 1 },
    athleteB: { name: "Eric Mugisha", club: "Nyarugenge Budokan", score: 3 },
    winner: "Eric Mugisha",
    status: "Completed",
  },
  // Semi Finals
  {
    id: "SF1",
    round: "Semi Final",
    tatami: 1,
    matchNumber: 201,
    athleteA: { name: "Eric Mugabo", club: "Kigali Shotokan", score: 6 },
    athleteB: { name: "Fabrice Iradukunda", club: "Huye Dojo", score: 2 },
    winner: "Eric Mugabo",
    status: "Completed",
  },
  {
    id: "SF2",
    round: "Semi Final",
    tatami: 2,
    matchNumber: 202,
    athleteA: { name: "Daniel Rukundo", club: "Rwamagana Kai", score: 3 },
    athleteB: { name: "Eric Mugisha", club: "Nyarugenge Budokan", score: 1 },
    winner: "Daniel Rukundo",
    status: "Completed",
  },
  // Final
  {
    id: "F1",
    round: "Final",
    tatami: 1,
    matchNumber: 301,
    athleteA: { name: "Eric Mugabo", club: "Kigali Shotokan", score: 3 },
    athleteB: { name: "Daniel Rukundo", club: "Rwamagana Kai", score: 2 },
    winner: "Eric Mugabo",
    status: "Live",
  },
];

export function DrawModal({ competitionName, categoryName = "Senior Male Kumite -75 kg", onClose }: DrawModalProps) {
  const [matches, setMatches] = useState<MatchNode[]>(initialMatches);
  const [selectedMatch, setSelectedMatch] = useState<MatchNode | null>(matches.find((m) => m.id === "F1") || null);

  const updateScore = (matchId: string, side: "A" | "B", delta: number) => {
    setMatches((prev) =>
      prev.map((m) => {
        if (m.id !== matchId) return m;
        const newScoreA = side === "A" ? Math.max(0, m.athleteA.score + delta) : m.athleteA.score;
        const newScoreB = side === "B" ? Math.max(0, m.athleteB.score + delta) : m.athleteB.score;
        const winner = newScoreA > newScoreB ? m.athleteA.name : newScoreB > newScoreA ? m.athleteB.name : undefined;
        return {
          ...m,
          status: "Live",
          athleteA: { ...m.athleteA, score: newScoreA },
          athleteB: { ...m.athleteB, score: newScoreB },
          winner,
        };
      })
    );

    if (selectedMatch && selectedMatch.id === matchId) {
      setSelectedMatch((curr) => {
        if (!curr) return null;
        const newScoreA = side === "A" ? Math.max(0, curr.athleteA.score + delta) : curr.athleteA.score;
        const newScoreB = side === "B" ? Math.max(0, curr.athleteB.score + delta) : curr.athleteB.score;
        const winner = newScoreA > newScoreB ? curr.athleteA.name : newScoreB > newScoreA ? curr.athleteB.name : undefined;
        return {
          ...curr,
          status: "Live",
          athleteA: { ...curr.athleteA, score: newScoreA },
          athleteB: { ...curr.athleteB, score: newScoreB },
          winner,
        };
      });
    }
  };

  const markCompleted = (matchId: string) => {
    setMatches((prev) =>
      prev.map((m) => (m.id === matchId ? { ...m, status: "Completed" as const } : m))
    );
    if (selectedMatch && selectedMatch.id === matchId) {
      setSelectedMatch((curr) => curr ? { ...curr, status: "Completed" } : null);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-5xl rounded-lg bg-card border border-border p-6 shadow-2xl my-6">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4 mb-6">
          <div>
            <div className="flex items-center gap-2">
              <Swords className="size-5 text-primary" />
              <h2 className="font-display text-xl font-bold uppercase tracking-wide text-foreground">
                Tournament Draw & Live Tatami
              </h2>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {competitionName} · <span className="text-gold font-semibold">{categoryName}</span>
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-sm p-2 text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Live Tatami Controller / Scoring Banner */}
        {selectedMatch && (
          <div className="mb-8 rounded-md bg-ink p-5 text-ink-foreground border border-white/10 shadow-lg">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <span className="grid size-6 place-items-center rounded-full bg-primary font-display text-xs font-bold text-white">
                  T{selectedMatch.tatami}
                </span>
                <span className="font-display text-sm uppercase tracking-wider text-gold font-semibold">
                  Tatami {selectedMatch.tatami} · Match #{selectedMatch.matchNumber} · {selectedMatch.round}
                </span>
              </div>
              <div className="flex items-center gap-2">
                {selectedMatch.status === "Live" && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-red-600/90 px-2.5 py-0.5 text-[10px] font-bold text-white uppercase tracking-widest animate-pulse">
                    <Flame className="size-3" /> LIVE TATAMI
                  </span>
                )}
                {selectedMatch.status === "Completed" && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600/90 px-2.5 py-0.5 text-[10px] font-bold text-white uppercase tracking-widest">
                    <CheckCircle className="size-3" /> COMPLETED
                  </span>
                )}
              </div>
            </div>

            {/* Score Display */}
            <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-6 text-center">
              {/* Athlete A (AKA / RED) */}
              <div className="rounded-md bg-red-950/40 border border-red-800/50 p-4">
                <span className="text-[10px] font-bold uppercase tracking-widest text-red-400">AKA (Red)</span>
                <h4 className="font-display text-lg font-bold text-white mt-1">{selectedMatch.athleteA.name}</h4>
                <p className="text-xs text-white/60">{selectedMatch.athleteA.club}</p>
                <div className="font-display text-5xl font-black text-red-400 my-2">
                  {selectedMatch.athleteA.score}
                </div>
                {/* Official Score Buttons */}
                <div className="flex justify-center gap-1 mt-2">
                  <button
                    onClick={() => updateScore(selectedMatch.id, "A", 1)}
                    className="rounded bg-red-800 hover:bg-red-700 text-white text-xs px-2 py-1 font-bold"
                    title="Yuko (1 pt)"
                  >
                    +1 Yuko
                  </button>
                  <button
                    onClick={() => updateScore(selectedMatch.id, "A", 2)}
                    className="rounded bg-red-800 hover:bg-red-700 text-white text-xs px-2 py-1 font-bold"
                    title="Waza-ari (2 pts)"
                  >
                    +2 Waza
                  </button>
                  <button
                    onClick={() => updateScore(selectedMatch.id, "A", 3)}
                    className="rounded bg-red-800 hover:bg-red-700 text-white text-xs px-2 py-1 font-bold"
                    title="Ippon (3 pts)"
                  >
                    +3 Ippon
                  </button>
                  <button
                    onClick={() => updateScore(selectedMatch.id, "A", -1)}
                    className="rounded bg-black/40 hover:bg-black/60 text-white text-xs px-2 py-1"
                  >
                    -1
                  </button>
                </div>
              </div>

              {/* Center VS & Actions */}
              <div className="flex flex-col items-center">
                <span className="font-display text-2xl font-bold tracking-widest text-white/40">VS</span>
                {selectedMatch.winner && (
                  <div className="mt-3 text-center">
                    <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Declared Winner</p>
                    <p className="font-display text-base font-bold text-gold flex items-center justify-center gap-1">
                      <Trophy className="size-4" /> {selectedMatch.winner}
                    </p>
                  </div>
                )}
                <button
                  onClick={() => markCompleted(selectedMatch.id)}
                  className="mt-4 rounded-sm border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-display uppercase tracking-widest text-white hover:bg-white/20 transition-colors"
                >
                  Finalize Bout
                </button>
              </div>

              {/* Athlete B (AO / BLUE) */}
              <div className="rounded-md bg-blue-950/40 border border-blue-800/50 p-4">
                <span className="text-[10px] font-bold uppercase tracking-widest text-blue-400">AO (Blue)</span>
                <h4 className="font-display text-lg font-bold text-white mt-1">{selectedMatch.athleteB.name}</h4>
                <p className="text-xs text-white/60">{selectedMatch.athleteB.club}</p>
                <div className="font-display text-5xl font-black text-blue-400 my-2">
                  {selectedMatch.athleteB.score}
                </div>
                {/* Official Score Buttons */}
                <div className="flex justify-center gap-1 mt-2">
                  <button
                    onClick={() => updateScore(selectedMatch.id, "B", 1)}
                    className="rounded bg-blue-800 hover:bg-blue-700 text-white text-xs px-2 py-1 font-bold"
                    title="Yuko (1 pt)"
                  >
                    +1 Yuko
                  </button>
                  <button
                    onClick={() => updateScore(selectedMatch.id, "B", 2)}
                    className="rounded bg-blue-800 hover:bg-blue-700 text-white text-xs px-2 py-1 font-bold"
                    title="Waza-ari (2 pts)"
                  >
                    +2 Waza
                  </button>
                  <button
                    onClick={() => updateScore(selectedMatch.id, "B", 3)}
                    className="rounded bg-blue-800 hover:bg-blue-700 text-white text-xs px-2 py-1 font-bold"
                    title="Ippon (3 pts)"
                  >
                    +3 Ippon
                  </button>
                  <button
                    onClick={() => updateScore(selectedMatch.id, "B", -1)}
                    className="rounded bg-black/40 hover:bg-black/60 text-white text-xs px-2 py-1"
                  >
                    -1
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Elimination Tournament Bracket Visual Tree */}
        <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">
          Elimination Tree (Single Elimination System)
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
          {/* Quarter Finals Column */}
          <div className="space-y-3">
            <p className="font-display text-xs font-bold uppercase tracking-widest text-primary text-center">
              Quarter Finals
            </p>
            {matches
              .filter((m) => m.round === "Quarter Final")
              .map((m) => (
                <div
                  key={m.id}
                  onClick={() => setSelectedMatch(m)}
                  className={`cursor-pointer rounded border p-3 transition-all ${
                    selectedMatch?.id === m.id
                      ? "border-gold bg-gold/10 ring-1 ring-gold"
                      : "border-border bg-card hover:border-primary/50"
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] text-muted-foreground mb-1">
                    <span>M#{m.matchNumber} · T{m.tatami}</span>
                    <span className={m.status === "Completed" ? "text-emerald-600 font-semibold" : "text-amber-500"}>
                      {m.status}
                    </span>
                  </div>
                  <div className={`flex justify-between items-center text-xs py-0.5 ${m.winner === m.athleteA.name ? "font-bold text-foreground" : "text-muted-foreground"}`}>
                    <span className="truncate">{m.athleteA.name}</span>
                    <span className="font-mono ml-2">{m.athleteA.score}</span>
                  </div>
                  <div className={`flex justify-between items-center text-xs py-0.5 border-t border-border/50 ${m.winner === m.athleteB.name ? "font-bold text-foreground" : "text-muted-foreground"}`}>
                    <span className="truncate">{m.athleteB.name}</span>
                    <span className="font-mono ml-2">{m.athleteB.score}</span>
                  </div>
                </div>
              ))}
          </div>

          {/* Semi Finals Column */}
          <div className="space-y-6">
            <p className="font-display text-xs font-bold uppercase tracking-widest text-primary text-center">
              Semi Finals
            </p>
            {matches
              .filter((m) => m.round === "Semi Final")
              .map((m) => (
                <div
                  key={m.id}
                  onClick={() => setSelectedMatch(m)}
                  className={`cursor-pointer rounded border p-3 transition-all ${
                    selectedMatch?.id === m.id
                      ? "border-gold bg-gold/10 ring-1 ring-gold"
                      : "border-border bg-card hover:border-primary/50"
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] text-muted-foreground mb-1">
                    <span>M#{m.matchNumber} · T{m.tatami}</span>
                    <span className={m.status === "Completed" ? "text-emerald-600 font-semibold" : "text-amber-500"}>
                      {m.status}
                    </span>
                  </div>
                  <div className={`flex justify-between items-center text-xs py-0.5 ${m.winner === m.athleteA.name ? "font-bold text-foreground" : "text-muted-foreground"}`}>
                    <span className="truncate">{m.athleteA.name}</span>
                    <span className="font-mono ml-2">{m.athleteA.score}</span>
                  </div>
                  <div className={`flex justify-between items-center text-xs py-0.5 border-t border-border/50 ${m.winner === m.athleteB.name ? "font-bold text-foreground" : "text-muted-foreground"}`}>
                    <span className="truncate">{m.athleteB.name}</span>
                    <span className="font-mono ml-2">{m.athleteB.score}</span>
                  </div>
                </div>
              ))}
          </div>

          {/* Final Match Column */}
          <div className="space-y-4">
            <p className="font-display text-xs font-bold uppercase tracking-widest text-gold text-center">
              Gold Medal Final
            </p>
            {matches
              .filter((m) => m.round === "Final")
              .map((m) => (
                <div
                  key={m.id}
                  onClick={() => setSelectedMatch(m)}
                  className={`cursor-pointer rounded-lg border-2 p-4 transition-all ${
                    selectedMatch?.id === m.id
                      ? "border-gold bg-gold/15 shadow-md ring-2 ring-gold"
                      : "border-gold/50 bg-card hover:border-gold"
                  }`}
                >
                  <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
                    <span className="font-bold text-gold">CHAMPIONSHIP BOUT</span>
                    <span className="text-red-500 font-semibold uppercase animate-pulse">
                      {m.status}
                    </span>
                  </div>
                  <div className={`flex justify-between items-center text-sm py-1 ${m.winner === m.athleteA.name ? "font-bold text-foreground" : "text-muted-foreground"}`}>
                    <span className="truncate">{m.athleteA.name}</span>
                    <span className="font-mono text-base font-bold ml-2">{m.athleteA.score}</span>
                  </div>
                  <div className={`flex justify-between items-center text-sm py-1 border-t border-border/50 ${m.winner === m.athleteB.name ? "font-bold text-foreground" : "text-muted-foreground"}`}>
                    <span className="truncate">{m.athleteB.name}</span>
                    <span className="font-mono text-base font-bold ml-2">{m.athleteB.score}</span>
                  </div>
                  {m.winner && (
                    <div className="mt-3 pt-2 border-t border-gold/30 text-center">
                      <span className="text-[10px] uppercase tracking-wider text-muted-foreground">Champion</span>
                      <p className="font-display text-sm font-bold text-gold">🥇 {m.winner}</p>
                    </div>
                  )}
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
