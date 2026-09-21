import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/site/PageHeader";
import { Section } from "@/components/site/Section";
import heroImg from "@/assets/hero-kumite.jpg";
import kataImg from "@/assets/kata.jpg";
import youthImg from "@/assets/youth.jpg";
import medalsImg from "@/assets/medals.jpg";
import { Play, Image as ImageIcon, X, Filter } from "lucide-react";

export const Route = createFileRoute("/media")({
  head: () => ({
    meta: [
      { title: "Media Center & Photo Gallery — FERWAKA" },
      {
        name: "description",
        content:
          "Official photo and video gallery of Rwandan karate championships, training camps, belt ceremonies, and national team highlights.",
      },
    ],
  }),
  component: MediaPage,
});

interface MediaItem {
  id: number;
  title: string;
  category: "Competitions" | "Training" | "Awards" | "Kata" | "Kumite";
  year: number;
  src: string;
  type: "photo" | "video";
}

const mediaItems: MediaItem[] = [
  { id: 1, title: "Senior Kumite Finals — National Championship 2026", category: "Competitions", year: 2026, src: heroImg, type: "photo" },
  { id: 2, title: "Formal Kata Demonstration — Shotokan Masterclass", category: "Kata", year: 2026, src: kataImg, type: "photo" },
  { id: 3, title: "Grassroots Youth Training Camp — Musanze", category: "Training", year: 2026, src: youthImg, type: "photo" },
  { id: 4, title: "Medal & Podium Ceremony — Provincial Championship", category: "Awards", year: 2026, src: medalsImg, type: "photo" },
  { id: 5, title: "National Team Pre-Season Intensive Camp", category: "Training", year: 2025, src: heroImg, type: "photo" },
  { id: 6, title: "Cadet & Junior Selection Trials — BK Arena", category: "Competitions", year: 2025, src: youthImg, type: "photo" },
];

function MediaPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeMedia, setActiveMedia] = useState<MediaItem | null>(null);

  const filteredItems = selectedCategory === "All"
    ? mediaItems
    : mediaItems.filter((m) => m.category === selectedCategory);

  return (
    <>
      <PageHeader
        eyebrow="Visual Archives"
        title="Photo & Video Media Center"
        description="Capturing the intensity, discipline, and triumph of Rwandan karate athletes across national and international events."
      />

      <Section>
        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2 border-b border-border pb-4 mb-8">
          {["All", "Competitions", "Training", "Awards", "Kata"].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-sm px-3.5 py-1.5 font-display text-xs uppercase tracking-wider transition-colors ${
                selectedCategory === cat
                  ? "bg-primary text-primary-foreground font-bold"
                  : "border border-input bg-card text-muted-foreground hover:bg-muted"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveMedia(item)}
              className="group relative cursor-pointer overflow-hidden rounded-lg border border-border bg-ink shadow-sm hover:border-gold transition-all"
            >
              <img
                src={item.src}
                alt={item.title}
                className="h-64 w-full object-cover opacity-85 transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-4 flex flex-col justify-end">
                <span className="font-display text-[10px] uppercase tracking-widest text-gold font-bold">
                  {item.category} · {item.year}
                </span>
                <h4 className="font-display text-base font-bold text-white mt-1 group-hover:text-gold transition-colors">
                  {item.title}
                </h4>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Lightbox Modal */}
      {activeMedia && (
        <div
          onClick={() => setActiveMedia(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full overflow-hidden rounded-lg bg-card border border-white/20 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-border p-4 bg-ink text-white">
              <div>
                <span className="text-[10px] uppercase tracking-wider text-gold font-bold">
                  {activeMedia.category} · {activeMedia.year}
                </span>
                <h3 className="font-display text-lg font-bold">{activeMedia.title}</h3>
              </div>
              <button
                onClick={() => setActiveMedia(null)}
                className="rounded-sm p-1.5 text-white/70 hover:text-white"
              >
                <X className="size-5" />
              </button>
            </div>
            <img
              src={activeMedia.src}
              alt={activeMedia.title}
              className="w-full max-h-[75vh] object-contain bg-black"
            />
          </div>
        </div>
      )}
    </>
  );
}
