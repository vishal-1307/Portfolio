import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { projects } from "@/content/projects";
import { pageMetadata, personId } from "@/content/metadata";
import { site } from "@/content/site";
import { JsonLd } from "@/components/JsonLd";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return pageMetadata(slug);
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  const position = projects.indexOf(project);
  const previous = projects[position - 1];
  const next = projects[position + 1];
  const url = `${site.url}/work/${project.slug}`;
  const articleId = `${url}#case-study`;
  const cover = project.evidenceImage ?? project.image;

  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "WebPage",
        "@id": url,
        url,
        name: `${project.name} case study`,
        description: project.summary,
        mainEntity: {
          "@type": "Article",
          "@id": articleId,
          headline: `${project.name} case study`,
          description: project.summary,
          author: { "@type": "Person", "@id": personId, name: site.name, url: site.url },
          ...(cover ? { image: new URL(cover.src, site.url).href } : {}),
        },
      }} />
      <Navbar />
      <main key={project.slug} id="main" tabIndex={-1} className="wrap case-study">
        <Link className="quiet-link case-back" href="/#work">Back to work</Link>
        <header className="case-heading">
          <p className="eyebrow">{project.category}</p>
          <h1>{project.name}</h1>
          <p>{project.summary}</p>
          <div className="case-actions actions">
            {project.links.map((link, index) => (
              <a className={index === 0 ? "button button-primary" : "text-link"} key={link.href} href={link.href}>{link.label}</a>
            ))}
          </div>
        </header>
        <div className={`case-grid${cover ? "" : " case-grid-text"}`}>
          {cover && (
            <figure className="case-image">
              <Image {...cover} alt={cover.alt} preload sizes="(max-width: 760px) 93vw, (max-width: 1200px) 67vw, 785px" />
              {project.evidenceImage && <figcaption>Screenshot from the public project</figcaption>}
            </figure>
          )}
          <aside className="case-facts" aria-label="Project details">
            <dl>
              <div><dt>My role</dt><dd>{project.role}</dd></div>
              {project.dates && <div><dt>Project dates</dt><dd>{project.dates}</dd></div>}
              <div><dt>Status</dt><dd>{project.status}</dd></div>
              <div><dt>Tools</dt><dd>{project.tools.join(", ")}</dd></div>
            </dl>
          </aside>
        </div>
        <div className="case-notes">
          <section aria-labelledby="problem"><h2 id="problem">The problem</h2><p>{project.context}</p></section>
          <section aria-labelledby="contribution">
            <h2 id="contribution">My contribution</h2>
            <ul>{project.contributions.map((line) => <li key={line}>{line}</li>)}</ul>
          </section>
          <section aria-labelledby="decisions"><h2 id="decisions">{project.decisions.title}</h2><p>{project.decisions.detail}</p></section>
          <section aria-labelledby="verification"><h2 id="verification">Evidence and current status</h2><p>{project.verification}</p></section>
        </div>
        <nav className="case-navigation" aria-label="More case studies">
          {previous && <Link href={`/work/${previous.slug}`}><span>Previous project</span>{previous.name}</Link>}
          {next && <Link href={`/work/${next.slug}`}><span>Next project</span>{next.name}</Link>}
          {!next && <Link href="/#work"><span>Portfolio</span>All projects</Link>}
        </nav>
      </main>
      <Footer />
    </>
  );
}
