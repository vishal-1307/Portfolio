import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { LetterWheel } from "@/components/LetterWheel";
import { Footer } from "@/components/layout/Footer";
import { Contact } from "@/components/sections/Contact";
import { additionalWork, diamondJewellers, dkom, hungriees, type Project } from "@/content/projects";
import { site, skills } from "@/content/site";
import { resumeExperience } from "@/content/resume";
import { pageMetadata, profileSchema } from "@/content/metadata";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = pageMetadata("portfolio");

function ProjectCard({ project }: { project: Project }) {
  if (!project.image) return null;
  return (
    <article className="project-card">
      <Link className="project-title-link" href={`/work/${project.slug}`}>
        <div className="project-image">
          <Image
            {...project.image}
            alt=""
            sizes="(max-width: 700px) 94vw, (max-width: 979px) 47vw, (max-width: 1180px) 31vw, 360px"
          />
        </div>
        <h3>{project.name}</h3>
      </Link>
      <div className="card-body">
        <p className="meta">{project.role} · {project.status}</p>
        <p>{project.summary}</p>
        <p className="project-stack">{project.tools.slice(0, 3).join(" · ")}</p>
        <div className="card-links">
          {project.links.map(({ href, label }) => (
            <a className="quiet-link" key={href} href={href} aria-label={`${label} · ${project.name}`}>{label}</a>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function HomePage() {
  return (
    <>
      <JsonLd data={profileSchema()} />
      <Navbar trackSections />
      <main id="main" tabIndex={-1}>
        <section className="hero wrap" id="about" aria-labelledby="name">
          <div className="hero-copy">
            <p className="eyebrow">{site.title}</p>
            <h1 id="name">Vishal Kumar{" "}<br />Thakur</h1>
            <p className="hero-lead">{site.introduction}</p>
            <p className="hero-availability"><span aria-hidden="true" />{site.availability}</p>
            <div className="actions">
              <a className="button button-primary" href="#work">View my work</a>
              <a className="button button-outline" href={site.resume} download="Vishal-Kumar-Thakur-Resume.pdf">
                Download Resume
              </a>
            </div>
            <div className="hero-profiles">
              <a className="quiet-link" href={site.github}>GitHub</a>
              <a className="quiet-link" href={site.linkedin}>LinkedIn</a>
            </div>
          </div>
          <Link className="featured" href="/work/kryptonite">
            <LetterWheel />
            <span className="feature-caption">
              <strong>Explore Kryptonite</strong>
              <span>Interactive cryptography visualizer</span>
            </span>
          </Link>
        </section>

        <section className="wrap section" id="work" aria-labelledby="work-title">
          <div className="section-heading">
            <h2 id="work-title">Selected work</h2>
          </div>
          <div className="project-grid">
            <ProjectCard project={hungriees} />
            <ProjectCard project={diamondJewellers} />
            <ProjectCard project={dkom} />
          </div>

          <div className="more-work">
            <h3>More projects</h3>
            <ul className="work-list">
              {additionalWork.map((project) => (
                <li key={project.name}>
                  <div className="work-list-name">
                    <h4>{project.name}</h4>
                    <p className="meta">{project.status}</p>
                  </div>
                  <p className="work-list-description">{project.description}</p>
                  <a className="text-link" href={project.link.href} aria-label={`${project.link.label} · ${project.name}`}>
                    {project.link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="experience-section" id="experience" aria-labelledby="experience-title">
          <div className="wrap section">
            <div className="section-heading">
              <h2 id="experience-title">Experience & education</h2>
            </div>
            <div className="experience-grid">
              {resumeExperience.map(({ dates, role, name, href, points }) => (
                <article className="experience-item" key={name}>
                  <p className="meta">{dates}</p>
                  <h3><Link className="experience-link" href={href}>{name}</Link></h3>
                  <p className="experience-place">{role}</p>
                  <p>{points[0]}</p>
                </article>
              ))}
              <article className="experience-item" id="founder">
                <p className="meta">{site.leadership.dates}</p>
                <h3>{site.leadership.role}</h3>
                <p className="experience-place">{site.leadership.name}</p>
                <p>{site.leadership.description}</p>
                <a className="text-link" href={site.leadership.url}>Visit Mithila KritiKala</a>
              </article>
              <article className="experience-item">
                <p className="meta">{site.education.dates}</p>
                <h3>{site.education.degree}</h3>
                <p className="experience-place">{site.education.institution}</p>
                <p>My studies in cybersecurity inform how I build authentication, access controls, and payment flows.</p>
              </article>
              <div className="experience-item stack-item" id="stack">
                <h3>Technical skills</h3>
                <dl>
                  {skills.map(({ label, tools }) => (
                    <div key={label}><dt>{label}</dt><dd>{tools}</dd></div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
