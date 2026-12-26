import type { Metadata } from "next";
import Link from "next/link";
import { resumeExperience, resumeProjects, resumeSummary } from "@/content/resume";
import { site, skills } from "@/content/site";

export const metadata: Metadata = {
  title: "Resume",
  description: "Resume of Vishal Kumar Thakur, full-stack and applied AI developer.",
  alternates: { canonical: "/resume" },
};

export default function ResumePage() {
  return (
    <main id="main" className="resume-page">
      <div className="resume-toolbar">
        <Link className="quiet-link" href="/">Portfolio</Link>
        <a className="button button-primary" href={site.resume} download="Vishal-Kumar-Thakur-Resume.pdf">
          Download PDF
        </a>
      </div>
      <article className="resume-sheet" aria-label={`Resume of ${site.name}`}>
        <header className="resume-heading">
          <h1>{site.name}</h1>
          <p className="resume-title">{site.title}</p>
          <address>
            <span>{site.location}</span>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={site.url}>{site.domain}</a>
            <a href={site.github}>GitHub</a>
            <a href={site.linkedin}>LinkedIn</a>
          </address>
        </header>

        <section aria-labelledby="resume-summary"><h2 id="resume-summary">Summary</h2><p>{resumeSummary}</p></section>

        <section aria-labelledby="resume-experience">
          <h2 id="resume-experience">Experience</h2>
          {resumeExperience.map((item) => (
            <div className="resume-entry" key={item.name}>
              <div className="resume-entry-heading">
                <h3>{item.role} · <a href={item.href}>{item.name}</a></h3>
                <span>{item.dates}</span>
              </div>
              <ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul>
            </div>
          ))}
        </section>

        <section aria-labelledby="resume-projects">
          <h2 id="resume-projects">Selected projects</h2>
          {resumeProjects.map((project) => (
            <div className="resume-entry" key={project.name}>
              <h3><a href={project.href}>{project.name}</a> · {project.role}</h3>
              <p>{project.description}</p>
            </div>
          ))}
        </section>

        <section aria-labelledby="resume-education">
          <h2 id="resume-education">Education</h2>
          <div className="resume-entry-heading">
            <h3>{site.education.degree} · {site.education.institution}</h3>
            <span>{site.education.dates}</span>
          </div>
        </section>

        <section aria-labelledby="resume-leadership">
          <h2 id="resume-leadership">Leadership</h2>
          <div className="resume-entry-heading">
            <h3>{site.leadership.role} · <a href={site.leadership.url}>{site.leadership.name}</a></h3>
            <span>{site.leadership.dates}</span>
          </div>
          <p>{site.leadership.description}</p>
        </section>

        <section aria-labelledby="resume-skills">
          <h2 id="resume-skills">Technical skills</h2>
          <dl className="resume-skills">
            {skills.map(({ label, tools }) => <div key={label}><dt>{label}</dt><dd>{tools}</dd></div>)}
          </dl>
        </section>
      </article>
    </main>
  );
}
