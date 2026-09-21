import React from "react";
import { X, MapPin, Users, Calendar, Phone, Mail, Clock, Shield } from "lucide-react";
import { Club } from "@/data/federation";

interface ClubModalProps {
  club: Club | null;
  onClose: () => void;
}

export function ClubModal({ club, onClose }: ClubModalProps) {
  if (!club) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-xl rounded-lg bg-card border border-border p-6 shadow-2xl my-6">
        <div className="flex items-start justify-between border-b border-border pb-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="grid size-12 place-items-center rounded-sm bg-primary font-display text-lg font-bold text-primary-foreground">
              {club.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
            </div>
            <div>
              <span className="font-display text-xs uppercase tracking-widest text-primary font-semibold">
                Affiliated Dojo
              </span>
              <h2 className="font-display text-2xl font-bold text-foreground">{club.name}</h2>
              <p className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
                <MapPin className="size-3 text-gold" /> {club.district}, {club.province}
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

        {/* Club Quick Stats */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          <div className="rounded border border-border bg-muted/30 p-2.5 text-center">
            <span className="text-[10px] uppercase tracking-wider text-muted-foreground">Athletes</span>
            <p className="font-display text-xl font-bold text-primary">{club.athletes}</p>
          </div>
          <div className="rounded border border-border bg-muted/30 p-2.5 text-center">
            <span className="text-[10px] uppercase tracking-wider text-muted-foreground">Founded</span>
            <p className="font-display text-xl font-bold text-foreground">{club.founded}</p>
          </div>
          <div className="rounded border border-border bg-muted/30 p-2.5 text-center">
            <span className="text-[10px] uppercase tracking-wider text-muted-foreground">Status</span>
            <p className="font-display text-xs font-bold text-emerald-600 mt-1 uppercase">FERWAKA Certified</p>
          </div>
        </div>

        {/* Details */}
        <div className="space-y-3 text-xs">
          <p className="text-muted-foreground leading-relaxed">{club.description}</p>

          <div className="space-y-2 rounded border border-border p-3">
            <div className="flex items-center gap-2">
              <Shield className="size-4 text-primary" />
              <span className="font-semibold text-foreground">Head Coach: {club.headCoach}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="size-4 text-gold" />
              <span className="text-muted-foreground">Schedule: {club.schedule}</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="size-4 text-muted-foreground" />
              <span className="text-muted-foreground">{club.email}</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="size-4 text-muted-foreground" />
              <span className="text-muted-foreground">{club.phone}</span>
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-2 border-t border-border pt-4">
          <a
            href={`mailto:${club.email}`}
            className="rounded-sm bg-primary px-4 py-2 font-display text-xs font-bold uppercase tracking-widest text-primary-foreground hover:bg-primary/90 transition-opacity"
          >
            Contact Club
          </a>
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
