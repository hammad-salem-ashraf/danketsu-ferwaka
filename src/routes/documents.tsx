import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/site/PageHeader";
import { Section } from "@/components/site/Section";
import { documents } from "@/data/federation";
import { FileText, Download, Eye, Search, X } from "lucide-react";

export const Route = createFileRoute("/documents")({
  head: () => ({
    meta: [
      { title: "Official Documents & Regulations — FERWAKA" },
      {
        name: "description",
        content:
          "Download official statutes, tournament rules, registration forms, circulars, and annual reports published by the Rwanda Karate Federation.",
      },
    ],
  }),
  component: DocumentsPage,
});

function DocumentsPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [previewDoc, setPreviewDoc] = useState<(typeof documents)[0] | null>(null);

  const categories = ["All", ...Array.from(new Set(documents.map((d) => d.category)))];

  const filteredDocs = documents.filter((d) => {
    const matchSearch = d.title.toLowerCase().includes(search.toLowerCase());
    const matchCategory = selectedCategory === "All" || d.category === selectedCategory;
    return matchSearch && matchCategory;
  });

  return (
    <>
      <PageHeader
        eyebrow="Governance & Rules"
        title="Official Statutes, Rules & Federation Documents"
        description="Access public statutes, competition rules, administrative forms, and policy documents authorized by the Rwanda Karate Federation."
      />

      <Section>
        {/* Search & Filter */}
        <div className="rounded-lg border border-border bg-card p-4 shadow-sm mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="relative flex-1 min-w-[260px]">
            <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search document title or regulation..."
              className="w-full rounded-sm border border-input bg-background pl-9 pr-3 py-2 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="rounded-sm border border-input bg-background px-3 py-2 text-xs text-foreground"
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        {/* Documents Table */}
        <div className="overflow-x-auto rounded-lg border border-border bg-card shadow-sm">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-border bg-muted/40 font-display uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-3">Document Title</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Format / Size</th>
                <th className="px-4 py-3">Last Updated</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredDocs.map((doc) => (
                <tr key={doc.title} className="hover:bg-muted/20 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2 font-display text-sm font-semibold text-foreground">
                      <FileText className="size-4 text-primary shrink-0" />
                      {doc.title}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">
                      {doc.category}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-mono text-muted-foreground">{doc.size}</td>
                  <td className="px-4 py-3 font-mono text-muted-foreground">{doc.updated}</td>
                  <td className="px-4 py-3 text-right space-x-2 whitespace-nowrap">
                    <button
                      onClick={() => setPreviewDoc(doc)}
                      className="inline-flex items-center gap-1 rounded-sm border border-input px-2.5 py-1 text-[11px] font-display uppercase tracking-wider text-foreground hover:bg-muted"
                    >
                      <Eye className="size-3.5" /> Preview
                    </button>
                    <button
                      onClick={() => {
                        alert(`Downloading official PDF: ${doc.title}`);
                      }}
                      className="inline-flex items-center gap-1 rounded-sm bg-primary px-2.5 py-1 text-[11px] font-display uppercase tracking-wider text-primary-foreground hover:bg-primary/90"
                    >
                      <Download className="size-3.5" /> Download
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {/* Document Preview Modal */}
      {previewDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-lg rounded-lg bg-card border border-border p-6 shadow-2xl">
            <div className="flex items-start justify-between border-b border-border pb-3 mb-4">
              <div>
                <span className="text-[10px] uppercase font-bold text-primary tracking-wider">
                  Document Preview
                </span>
                <h3 className="font-display text-xl font-bold text-foreground mt-0.5">
                  {previewDoc.title}
                </h3>
              </div>
              <button
                onClick={() => setPreviewDoc(null)}
                className="rounded-sm p-1.5 text-muted-foreground hover:bg-muted"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="rounded-md border border-border bg-muted/20 p-6 text-center space-y-3">
              <FileText className="size-16 text-primary mx-auto" />
              <p className="font-display text-base font-bold text-foreground">{previewDoc.title}</p>
              <p className="text-xs text-muted-foreground">
                Category: {previewDoc.category} · Updated: {previewDoc.updated}
              </p>
              <p className="text-xs text-muted-foreground">
                Official document certified by the FERWAKA Secretariat. Click download below to save the full document.
              </p>
            </div>

            <div className="mt-6 flex justify-end gap-2 border-t border-border pt-4">
              <button
                onClick={() => {
                  alert(`Downloading: ${previewDoc.title}`);
                  setPreviewDoc(null);
                }}
                className="rounded-sm bg-primary px-4 py-2 font-display text-xs font-bold uppercase tracking-widest text-primary-foreground"
              >
                Download PDF
              </button>
              <button
                onClick={() => setPreviewDoc(null)}
                className="rounded-sm border border-input px-4 py-2 text-xs font-display uppercase tracking-widest text-foreground hover:bg-muted"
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
