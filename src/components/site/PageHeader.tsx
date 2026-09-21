import { Link } from "@tanstack/react-router";

export function PageHeader({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="bg-ink text-ink-foreground">
      <div className="container-page py-14">
        <nav className="mb-4 text-xs tracking-widest text-ink-muted uppercase">
          <Link to="/" className="hover:text-gold">
            Home
          </Link>
          <span className="px-2">/</span>
          <span className="text-gold">{eyebrow}</span>
        </nav>
        <h1 className="max-w-3xl text-3xl font-bold md:text-5xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-sm text-ink-muted md:text-base">{description}</p>
        {children && <div className="mt-6">{children}</div>}
      </div>
    </section>
  );
}
