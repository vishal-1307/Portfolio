import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { projects } from "@/content/projects";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.summary,
    alternates: { canonical: `/work/${slug}` },
  };
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <>
      <Navbar />
      <main key={project.slug} id="main" className="wrap case-study">
        <Link className="quiet-link case-back" href="/#work">Back to work</Link>
        <header className="case-heading">
          <p className="eyebrow">{project.category}</p>
          <h1>{project.name}</h1>
          <p>{project.summary}</p>
        </header>
        <div className="case-grid">
          <div className="case-image">
            <Image {...project.image} alt={project.image.alt} preload sizes="(max-width: 760px) 93vw, 785px" />
          </div>
          <aside className="case-facts" aria-label="Project details">
            <dl>
              <div><dt>My role</dt><dd>{project.role}</dd></div>
              <div><dt>Status</dt><dd>{project.status}</dd></div>
              <div><dt>Tools</dt><dd>{project.tools.join(", ")}</dd></div>
            </dl>
            <div className="case-links">
              {project.links.map((link) => (
                <a className="text-link" key={link.href} href={link.href}>{link.label}</a>
              ))}
            </div>
          </aside>
        </div>
        <div className="case-notes">
          <section aria-labelledby="problem"><h2 id="problem">The problem</h2><p>{project.context}</p></section>
          <section aria-labelledby="contribution">
            <h2 id="contribution">The build</h2>
            <ul>{project.contributions.map((line) => <li key={line}>{line}</li>)}</ul>
          </section>
        </div>
        {next && next !== project && (
          <Link className="next-case text-link" href={`/work/${next.slug}`}>
            <span className="eyebrow">Next project</span>
            <span>{next.name}</span>
          </Link>
        )}
      </main>
      <Footer />
    </>
  );
}
