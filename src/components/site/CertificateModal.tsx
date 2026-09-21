import React from "react";
import { X, Printer, Download, Award, CheckCircle2, ShieldCheck } from "lucide-react";

export interface CertificateData {
  certificateId: string;
  type: string;
  recipientName: string;
  achievement: string;
  issueDate: string;
  clubOrRole?: string;
  examinerOrSigner?: string;
}

interface CertificateModalProps {
  data: CertificateData | null;
  onClose: () => void;
}

export function CertificateModal({ data, onClose }: CertificateModalProps) {
  if (!data) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-4xl rounded-lg bg-card p-6 shadow-2xl border border-border my-8">
        {/* Modal Controls */}
        <div className="no-print flex items-center justify-between border-b border-border pb-4 mb-6">
          <div className="flex items-center gap-2">
            <Award className="size-5 text-gold" />
            <h2 className="font-display text-lg font-bold uppercase tracking-wider text-foreground">
              Official Certificate Verification
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-2 rounded-sm bg-primary px-4 py-2 text-xs font-display uppercase tracking-widest text-primary-foreground transition-opacity hover:opacity-90"
            >
              <Printer className="size-4" /> Print / Save PDF
            </button>
            <button
              onClick={onClose}
              className="rounded-sm p-2 text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <X className="size-5" />
            </button>
          </div>
        </div>

        {/* Certificate Body (Printable Area) */}
        <div
          id="official-certificate-print"
          className="relative overflow-hidden rounded-md border-8 border-double border-gold/70 bg-gradient-to-b from-amber-50/40 via-white to-amber-50/30 p-8 md:p-12 text-center text-slate-900 shadow-inner"
        >
          {/* Watermark Crest */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-5">
            <span className="font-display text-[180px] font-black tracking-widest text-slate-900">
              FERWAKA
            </span>
          </div>

          {/* Header */}
          <div className="mb-6 flex flex-col items-center">
            <div className="grid size-16 place-items-center rounded-full bg-primary font-display text-2xl font-bold text-white shadow-md mb-2">
              RK
            </div>
            <p className="font-display text-xs font-semibold tracking-[0.25em] text-slate-500 uppercase">
              Republic of Rwanda · Ministry of Sports
            </p>
            <h1 className="font-display text-2xl md:text-3xl font-bold tracking-widest uppercase text-slate-900 mt-1">
              Rwanda Karate Federation
            </h1>
            <p className="text-[11px] tracking-[0.2em] font-semibold text-primary uppercase">
              Fédération Rwandaise de Karaté (FERWAKA) · Affiliated with WKF & UFAK
            </p>
            <div className="my-3 h-0.5 w-32 bg-gold" />
            <p className="font-display text-sm tracking-widest uppercase text-gold/90 font-bold">
              {data.type}
            </p>
          </div>

          {/* Certificate Content */}
          <div className="my-6 space-y-3">
            <p className="text-xs uppercase tracking-widest text-slate-600">This is to officially certify that</p>
            <h2 className="font-display text-3xl md:text-5xl font-extrabold tracking-wide text-primary">
              {data.recipientName}
            </h2>
            {data.clubOrRole && (
              <p className="text-sm font-medium text-slate-600">
                Affiliated with <span className="font-semibold text-slate-900">{data.clubOrRole}</span>
              </p>
            )}
            <p className="mx-auto max-w-xl text-sm leading-relaxed text-slate-700 pt-2">
              Has duly fulfilled all technical, disciplinary and examination criteria mandated by the
              National Technical Committee of the Rwanda Karate Federation and is officially conferred:
            </p>
            <div className="inline-block rounded-sm bg-gold/20 border border-gold/40 px-6 py-2">
              <span className="font-display text-xl md:text-2xl font-bold tracking-wider text-slate-900 uppercase">
                {data.achievement}
              </span>
            </div>
          </div>

          {/* Signatures & Seal */}
          <div className="mt-12 grid grid-cols-3 items-end gap-4 border-t border-slate-300 pt-6">
            {/* Left Signer */}
            <div className="text-center">
              <p className="font-serif italic text-lg text-slate-800">Jean B. Habimana</p>
              <div className="mx-auto my-1 h-px w-28 bg-slate-400" />
              <p className="font-display text-[10px] uppercase tracking-wider text-slate-600">
                Technical Director
              </p>
              <p className="text-[9px] text-slate-500">FERWAKA National Board</p>
            </div>

            {/* Official Gold Seal & QR Code */}
            <div className="flex flex-col items-center justify-center">
              <div className="relative grid size-20 place-items-center rounded-full border-4 border-double border-gold bg-amber-100 text-gold shadow-md">
                <ShieldCheck className="size-10 text-gold" />
                <span className="absolute -bottom-2 bg-primary px-2 py-0.5 text-[8px] font-bold text-white uppercase tracking-widest rounded-full">
                  VERIFIED
                </span>
              </div>
              <p className="mt-3 font-mono text-[10px] font-semibold text-slate-600">
                {data.certificateId}
              </p>
            </div>

            {/* Right Signer */}
            <div className="text-center">
              <p className="font-serif italic text-lg text-slate-800">Theoneste Kayitare</p>
              <div className="mx-auto my-1 h-px w-28 bg-slate-400" />
              <p className="font-display text-[10px] uppercase tracking-wider text-slate-600">
                Federation President
              </p>
              <p className="text-[9px] text-slate-500">Rwanda Karate Federation</p>
            </div>
          </div>

          {/* Footer verification note */}
          <div className="mt-8 flex items-center justify-between text-[10px] text-slate-500 border-t border-slate-200 pt-3">
            <span>Issue Date: {data.issueDate}</span>
            <span>Electronic verification: ferwaka.rw/verify/{data.certificateId}</span>
            <span className="flex items-center gap-1 text-emerald-700 font-semibold">
              <CheckCircle2 className="size-3" /> Digitally Authenticated
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
