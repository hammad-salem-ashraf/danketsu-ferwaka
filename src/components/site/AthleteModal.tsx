import React from "react";
import { X, Medal, Trophy, Calendar, MapPin, UserCheck, Shield } from "lucide-react";
import { Athlete } from "@/data/federation";

interface AthleteModalProps {
  athlete: Athlete | null;
  onClose: () => void;
  onViewCertificate?: (athlete: Athlete) => void;
}

export function AthleteModal({ athlete, onClose, onViewCertificate }: AthleteModalProps) {
  if (!athlete) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-2xl rounded-lg bg-card border border-border p-6 shadow-2xl my-6">
        <div className="flex items-start justify-between border-b border-border pb-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="grid size-12 place-items-center rounded-full bg-primary/10 font-display text-lg font-bold text-primary">
              {athlete.name.split(" ").map((n) => n[0]).join("")}
            </div>
            <div>
              <span className="font-mono text-xs font-semibold text-primary">{athlete.id}</span>
              <h2 className="font-display text-2xl font-bold text-foreground">{athlete.name}</h2>
              <p className="text-xs text-muted-foreground">
                {athlete.club} · {athlete.province}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-sm p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Core Stats Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6">
          <div className="rounded-sm bg-muted/40 p-3 text-center border border-border">
            <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Rank Points</span>
            <p className="font-display text-2xl font-bold text-primary mt-0.5">{athlete.points}</p>
          </div>
          <div className="rounded-sm bg-muted/40 p-3 text-center border border-border">
            <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Gold Medals</span>
            <p className="font-display text-2xl font-bold text-amber-500 mt-0.5">🥇 {athlete.gold}</p>
          </div>
          <div className="rounded-sm bg-muted/40 p-3 text-center border border-border">
            <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Silver Medals</span>
            <p className="font-display text-2xl font-bold text-slate-400 mt-0.5">🥈 {athlete.silver}</p>
          </div>
          <div className="rounded-sm bg-muted/40 p-3 text-center border border-border">
            <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Bronze Medals</span>
            <p className="font-display text-2xl font-bold text-amber-700 mt-0.5">🥉 {athlete.bronze}</p>
          </div>
        </div>

        {/* Detailed Info Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="space-y-2 rounded border border-border p-3">
            <p className="font-display text-[11px] font-bold uppercase tracking-wider text-primary">
              Athlete Profile
            </p>
            <div className="flex justify-between border-b border-border/50 pb-1">
              <span className="text-muted-foreground">Discipline:</span>
              <span className="font-semibold text-foreground">{athlete.discipline}</span>
            </div>
            <div className="flex justify-between border-b border-border/50 pb-1">
              <span className="text-muted-foreground">Belt Grade:</span>
              <span className="font-semibold text-gold">{athlete.belt}</span>
            </div>
            <div className="flex justify-between border-b border-border/50 pb-1">
              <span className="text-muted-foreground">Weight Division:</span>
              <span className="font-semibold text-foreground">{athlete.weight}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Age Category:</span>
              <span className="font-semibold text-foreground">{athlete.ageCategory} ({athlete.born})</span>
            </div>
          </div>

          <div className="space-y-2 rounded border border-border p-3">
            <p className="font-display text-[11px] font-bold uppercase tracking-wider text-primary">
              Club & Coaching
            </p>
            <div className="flex justify-between border-b border-border/50 pb-1">
              <span className="text-muted-foreground">Club / Dojo:</span>
              <span className="font-semibold text-foreground">{athlete.club}</span>
            </div>
            <div className="flex justify-between border-b border-border/50 pb-1">
              <span className="text-muted-foreground">Head Coach:</span>
              <span className="font-semibold text-foreground">{athlete.coach}</span>
            </div>
            <div className="flex justify-between border-b border-border/50 pb-1">
              <span className="text-muted-foreground">Competitions Entered:</span>
              <span className="font-semibold text-foreground">{athlete.competitions} tournaments</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Federation Status:</span>
              <span className="inline-flex items-center gap-1 font-bold text-emerald-600">
                <UserCheck className="size-3" /> Certified Active
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex flex-wrap justify-end gap-3 border-t border-border pt-4">
          {onViewCertificate && (
            <button
              onClick={() => {
                onViewCertificate(athlete);
              }}
              className="inline-flex items-center gap-2 rounded-sm bg-gold px-4 py-2 font-display text-xs font-bold uppercase tracking-widest text-gold-foreground hover:opacity-90 transition-opacity"
            >
              <Shield className="size-4" /> View Belt Certificate
            </button>
          )}
          <button
            onClick={onClose}
            className="rounded-sm border border-input px-4 py-2 text-xs font-display uppercase tracking-widest text-foreground hover:bg-muted"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
