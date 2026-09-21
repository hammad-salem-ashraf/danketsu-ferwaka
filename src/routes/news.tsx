import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/site/PageHeader";
import { Section } from "@/components/site/Section";
import { news } from "@/data/federation";
import { Calendar, User, Tag, Share2, ArrowRight, X } from "lucide-react";
import heroImg from "@/assets/hero-kumite.jpg";
import kataImg from "@/assets/kata.jpg";
import youthImg from "@/assets/youth.jpg";
import medalsImg from "@/assets/medals.jpg";

export const Route = createFileRoute("/news")({
  head: () => ({
    meta: [
      { title: "Federation News & Official Announcements — FERWAKA" },
      {
        name: "description",
        content:
          "Official news, tournament coverage, national squad selections, and grassroots development stories from the Rwanda Karate Federation.",
      },
    ],
  }),
  component: NewsPage,
});

function NewsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedArticle, setSelectedArticle] = useState<(typeof news)[0] | null>(null);

  const filteredNews = selectedCategory === "All"
    ? news
    : news.filter((n) => n.category === selectedCategory);

  const getArticleImage = (index: number) => {
    const images = [heroImg, kataImg, youthImg, medalsImg];
    return images[index % images.length];
  };

  return (
    <>
      <PageHeader
        eyebrow="Media & Press"
        title="Official News & Press Announcements"
        description="Stay informed with updates from the executive committee, competition results, national team training camps, and grassroots club initiatives."
      />

      <Section>
        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2 border-b border-border pb-4 mb-8">
          {["All", "National News", "Competitions", "Training", "Announcements"].map((cat) => (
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

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredNews.map((article, idx) => (
            <article
              key={article.slug}
              className="flex flex-col justify-between overflow-hidden rounded-lg border border-border bg-card shadow-sm hover:border-primary transition-all"
            >
              <div>
                <div className="relative h-60 overflow-hidden bg-ink">
                  <img
                    src={getArticleImage(idx)}
                    alt={article.title}
                    className="size-full object-cover opacity-85 hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-3 left-3 rounded-sm bg-primary px-2.5 py-1 font-display text-[10px] font-bold uppercase tracking-widest text-primary-foreground shadow">
                    {article.category}
                  </span>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-3 text-xs text-muted-foreground mb-2">
                    <span className="flex items-center gap-1">
                      <Calendar className="size-3.5 text-primary" /> {article.date}
                    </span>
                    <span>·</span>
                    <span className="flex items-center gap-1">
                      <User className="size-3.5" /> {article.author}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-bold text-foreground hover:text-primary transition-colors">
                    {article.title}
                  </h3>

                  <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                    {article.excerpt}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 border-t border-border mt-4 flex items-center justify-between">
                <button
                  onClick={() => setSelectedArticle(article)}
                  className="inline-flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-widest text-primary hover:text-primary/80"
                >
                  Read Full Article <ArrowRight className="size-3.5" />
                </button>
                <button
                  onClick={() => {
                    navigator.clipboard?.writeText(window.location.href);
                    alert("Article link copied to clipboard!");
                  }}
                  className="rounded p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
                  title="Share Article"
                >
                  <Share2 className="size-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* Article Reader Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm overflow-y-auto">
          <div className="relative w-full max-w-2xl rounded-lg bg-card border border-border p-6 shadow-2xl my-6">
            <div className="flex items-start justify-between border-b border-border pb-4 mb-4">
              <div>
                <span className="font-display text-xs font-bold uppercase tracking-widest text-primary">
                  {selectedArticle.category}
                </span>
                <h2 className="font-display text-2xl font-bold text-foreground mt-1">
                  {selectedArticle.title}
                </h2>
                <p className="text-xs text-muted-foreground mt-1">
                  Published {selectedArticle.date} by {selectedArticle.author}
                </p>
              </div>
              <button
                onClick={() => setSelectedArticle(null)}
                className="rounded-sm p-1.5 text-muted-foreground hover:bg-muted"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs leading-relaxed text-foreground">
              <p className="text-sm font-semibold text-muted-foreground border-l-2 border-gold pl-3 italic">
                {selectedArticle.excerpt}
              </p>
              <p>{selectedArticle.body}</p>
            </div>

            <div className="mt-6 pt-4 border-t border-border flex justify-end">
              <button
                onClick={() => setSelectedArticle(null)}
                className="rounded-sm bg-primary px-4 py-2 font-display text-xs font-bold uppercase tracking-widest text-primary-foreground"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
