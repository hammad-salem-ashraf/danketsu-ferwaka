import React, { useState } from "react";
import { X, CheckCircle, Trophy, CreditCard, Smartphone, Building, Printer } from "lucide-react";
import { Competition, athletes, clubs } from "@/data/federation";

interface RegistrationModalProps {
  competition: Competition;
  onClose: () => void;
}

export function RegistrationModal({ competition, onClose }: RegistrationModalProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedAthlete, setSelectedAthlete] = useState(athletes[0]?.name || "");
  const [selectedClub, setSelectedClub] = useState(clubs[0]?.name || "");
  const [selectedCategory, setSelectedCategory] = useState("Senior Male Kumite -75 kg");
  const [paymentMethod, setPaymentMethod] = useState<"momo" | "airtel" | "bank" | "card">("momo");
  const [phone, setPhone] = useState("+250 788 123 456");
  const [registrationCode, setRegistrationCode] = useState("");

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    const code = `REG-2026-${Math.floor(100000 + Math.random() * 900000)}`;
    setRegistrationCode(code);
    setStep(3);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-xl rounded-lg bg-card border border-border p-6 shadow-2xl my-6">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border pb-4 mb-4">
          <div>
            <span className="font-display text-xs uppercase tracking-widest text-primary font-bold">
              Tournament Entry Portal
            </span>
            <h2 className="font-display text-lg font-bold text-foreground mt-0.5">
              {competition.name}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-sm p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Step Indicator */}
        <div className="flex items-center justify-between border-b border-border pb-3 mb-6 text-xs font-display uppercase tracking-wider">
          <span className={step >= 1 ? "text-primary font-bold" : "text-muted-foreground"}>
            1. Select Category
          </span>
          <span className="text-muted-foreground">→</span>
          <span className={step >= 2 ? "text-primary font-bold" : "text-muted-foreground"}>
            2. Payment & Waiver
          </span>
          <span className="text-muted-foreground">→</span>
          <span className={step === 3 ? "text-gold font-bold" : "text-muted-foreground"}>
            3. Official Receipt
          </span>
        </div>

        {/* Step 1: Category & Athlete Selection */}
        {step === 1 && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setStep(2);
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                Represented Club / Dojo
              </label>
              <select
                value={selectedClub}
                onChange={(e) => setSelectedClub(e.target.value)}
                className="w-full rounded-sm border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              >
                {clubs.map((c) => (
                  <option key={c.slug} value={c.name}>
                    {c.name} ({c.province})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                Registered Athlete
              </label>
              <select
                value={selectedAthlete}
                onChange={(e) => setSelectedAthlete(e.target.value)}
                className="w-full rounded-sm border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              >
                {athletes.map((a) => (
                  <option key={a.id} value={a.name}>
                    {a.name} ({a.id} · {a.belt})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                Competition Division / Weight Category
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full rounded-sm border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option>Senior Male Kumite -75 kg</option>
                <option>Senior Male Kumite -67 kg</option>
                <option>Senior Female Kumite -55 kg</option>
                <option>Senior Female Kumite -61 kg</option>
                <option>Senior Male Kata (Individual)</option>
                <option>Senior Female Kata (Individual)</option>
                <option>Cadet Male Kumite -52 kg</option>
                <option>Junior Female Kumite -48 kg</option>
              </select>
            </div>

            <div className="rounded-sm bg-muted/40 p-3 text-xs text-muted-foreground border border-border">
              <div className="flex justify-between font-semibold text-foreground mb-1">
                <span>Entry Fee:</span>
                <span className="font-mono text-primary font-bold">{competition.fee}</span>
              </div>
              <span>Includes official accreditation badge, tatami medical insurance, and scoring registration.</span>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                className="rounded-sm bg-primary px-6 py-2.5 font-display text-xs font-bold uppercase tracking-widest text-primary-foreground hover:bg-primary/90 transition-opacity"
              >
                Continue to Payment →
              </button>
            </div>
          </form>
        )}

        {/* Step 2: Payment and Waiver */}
        {step === 2 && (
          <form onSubmit={handleConfirm} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                Select Payment Method
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setPaymentMethod("momo")}
                  className={`flex items-center gap-2 rounded border p-3 text-xs font-semibold text-left transition-all ${
                    paymentMethod === "momo"
                      ? "border-primary bg-primary/10 text-primary ring-1 ring-primary"
                      : "border-border hover:bg-muted"
                  }`}
                >
                  <Smartphone className="size-4" /> MTN Mobile Money
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod("airtel")}
                  className={`flex items-center gap-2 rounded border p-3 text-xs font-semibold text-left transition-all ${
                    paymentMethod === "airtel"
                      ? "border-primary bg-primary/10 text-primary ring-1 ring-primary"
                      : "border-border hover:bg-muted"
                  }`}
                >
                  <Smartphone className="size-4" /> Airtel Money
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod("bank")}
                  className={`flex items-center gap-2 rounded border p-3 text-xs font-semibold text-left transition-all ${
                    paymentMethod === "bank"
                      ? "border-primary bg-primary/10 text-primary ring-1 ring-primary"
                      : "border-border hover:bg-muted"
                  }`}
                >
                  <Building className="size-4" /> Bank Transfer / BK
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod("card")}
                  className={`flex items-center gap-2 rounded border p-3 text-xs font-semibold text-left transition-all ${
                    paymentMethod === "card"
                      ? "border-primary bg-primary/10 text-primary ring-1 ring-primary"
                      : "border-border hover:bg-muted"
                  }`}
                >
                  <CreditCard className="size-4" /> Visa / Mastercard
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                Account / Phone Number
              </label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                className="w-full rounded-sm border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <label className="flex items-start gap-2 pt-2 text-xs text-muted-foreground cursor-pointer">
              <input type="checkbox" required className="mt-0.5 rounded border-border text-primary focus:ring-0" />
              <span>
                I certify that the athlete is medically certified fit for national tournament combat and agrees to comply
                with the FERWAKA anti-doping and competition code of conduct.
              </span>
            </label>

            <div className="flex justify-between items-center pt-3 border-t border-border">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="rounded-sm border border-input px-4 py-2 text-xs font-display uppercase tracking-widest text-foreground hover:bg-muted"
              >
                Back
              </button>
              <button
                type="submit"
                className="rounded-sm bg-gold px-6 py-2.5 font-display text-xs font-bold uppercase tracking-widest text-gold-foreground hover:opacity-90"
              >
                Authorize Payment ({competition.fee})
              </button>
            </div>
          </form>
        )}

        {/* Step 3: Confirmation Receipt */}
        {step === 3 && (
          <div className="space-y-4 text-center">
            <div className="mx-auto grid size-12 place-items-center rounded-full bg-emerald-100 text-emerald-600">
              <CheckCircle className="size-8" />
            </div>
            <h3 className="font-display text-xl font-bold text-foreground">
              Registration Confirmed!
            </h3>
            <p className="text-xs text-muted-foreground">
              Your registration receipt has been recorded and accredited for entry.
            </p>

            <div className="rounded-md border border-dashed border-border bg-muted/30 p-4 text-left font-mono text-xs space-y-1.5">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Receipt #:</span>
                <span className="font-bold text-foreground">{registrationCode}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Athlete:</span>
                <span className="font-semibold text-foreground">{selectedAthlete}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Club:</span>
                <span className="text-foreground">{selectedClub}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Category:</span>
                <span className="text-foreground">{selectedCategory}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Tournament:</span>
                <span className="text-foreground">{competition.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Amount Paid:</span>
                <span className="font-bold text-emerald-600">{competition.fee} (SUCCESS)</span>
              </div>
            </div>

            <div className="flex justify-center gap-3 pt-3">
              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 rounded-sm border border-input px-4 py-2 text-xs font-display uppercase tracking-widest text-foreground hover:bg-muted"
              >
                <Printer className="size-4" /> Print Receipt
              </button>
              <button
                onClick={onClose}
                className="rounded-sm bg-primary px-6 py-2 text-xs font-display font-bold uppercase tracking-widest text-primary-foreground hover:opacity-90"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
