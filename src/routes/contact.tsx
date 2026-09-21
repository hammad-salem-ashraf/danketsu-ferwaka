import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/site/PageHeader";
import { Section } from "@/components/site/Section";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Headquarters — Rwanda Karate Federation" },
      {
        name: "description",
        content:
          "Get in touch with the Rwanda Karate Federation secretariat at Amahoro National Stadium / Kigali Arena. Inquiries on club affiliation, licenses, and competitions.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "General Inquiry",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <PageHeader
        eyebrow="Get In Touch"
        title="Federation Headquarters & Secretariat"
        description="Have questions regarding athlete licensing, club affiliation, upcoming tournaments, or technical certifications? Our secretariat is here to help."
      />

      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Details Column */}
          <div className="space-y-6">
            <div className="rounded-lg border border-border bg-card p-6 shadow-sm space-y-4">
              <h3 className="font-display text-xl font-bold uppercase tracking-wider text-foreground">
                Headquarters Office
              </h3>
              <div className="flex items-start gap-3 text-xs">
                <MapPin className="size-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-foreground">Amahoro National Stadium Complex</p>
                  <p className="text-muted-foreground mt-0.5">Remera, Gasabo District, Kigali, Rwanda</p>
                  <p className="text-muted-foreground">P.O. Box 2482 Kigali</p>
                </div>
              </div>

              <div className="flex items-start gap-3 text-xs border-t border-border pt-4">
                <Phone className="size-5 text-gold shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-foreground">Telephone & WhatsApp</p>
                  <p className="text-muted-foreground mt-0.5">+250 (0) 788 302 400</p>
                  <p className="text-muted-foreground">+250 (0) 788 302 401</p>
                </div>
              </div>

              <div className="flex items-start gap-3 text-xs border-t border-border pt-4">
                <Mail className="size-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-foreground">Official Electronic Mail</p>
                  <p className="text-muted-foreground mt-0.5">info@ferwaka.rw</p>
                  <p className="text-muted-foreground">secretariat@ferwaka.rw</p>
                </div>
              </div>

              <div className="flex items-start gap-3 text-xs border-t border-border pt-4">
                <Clock className="size-5 text-gold shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-foreground">Secretariat Hours</p>
                  <p className="text-muted-foreground mt-0.5">Monday – Friday: 08:30 – 17:30</p>
                  <p className="text-muted-foreground">Saturday: 09:00 – 13:00 (Competitions)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Contact Form */}
          <div className="lg:col-span-2">
            <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
              <h3 className="font-display text-xl font-bold uppercase tracking-wider text-foreground mb-4">
                Send an Official Message
              </h3>

              {submitted ? (
                <div className="rounded-md border border-emerald-500/40 bg-emerald-500/10 p-8 text-center space-y-3">
                  <CheckCircle2 className="size-12 text-emerald-600 mx-auto" />
                  <h4 className="font-display text-xl font-bold text-foreground">Message Dispatched!</h4>
                  <p className="text-xs text-muted-foreground max-w-md mx-auto">
                    Thank you for contacting FERWAKA. Your inquiry has been routed to the Secretariat and an officer will respond within 24 business hours.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ name: "", email: "", subject: "General Inquiry", message: "" });
                    }}
                    className="rounded-sm bg-primary px-4 py-2 font-display text-xs font-bold uppercase tracking-widest text-primary-foreground"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="e.g. Jean Damascene"
                        className="w-full rounded-sm border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="e.g. name@example.rw"
                        className="w-full rounded-sm border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                      Subject / Department
                    </label>
                    <select
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="w-full rounded-sm border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    >
                      <option>General Inquiry</option>
                      <option>Club Affiliation & Licensing</option>
                      <option>Athlete Registration & Passport</option>
                      <option>Tournament Entry & Accreditation</option>
                      <option>Coach / Referee Examination</option>
                      <option>Media & Press Relations</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                      Your Message *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Please provide details of your request..."
                      className="w-full rounded-sm border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-sm bg-primary px-6 py-2.5 font-display text-xs font-bold uppercase tracking-widest text-primary-foreground hover:bg-primary/90 transition-opacity"
                  >
                    <Send className="size-3.5" /> Submit Inquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
