import type { Metadata } from "next";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

const ownerTitle = `${site.name} — ${site.title}`;
export const personId = `${site.url}/#person`;
export const person = {
  "@type": "Person",
  "@id": personId,
  name: site.name,
  alternateName: site.shortName,
  url: `${site.url}/`,
  jobTitle: site.title,
  description: site.description,
  sameAs: [site.github, site.linkedin],
};

export const socialPages = [
  { key: "portfolio", path: "/", title: ownerTitle, heading: site.name, description: site.description, label: site.title },
  { key: "resume", path: "/resume", title: `Resume | ${site.name}`, heading: site.name, description: "Resume of Vishal Kumar Thakur, a full-stack and applied AI developer and BCA Cybersecurity student at Lovely Professional University.", label: "Resume" },
  ...projects.map(({ slug, name, summary, category }) => ({
    key: slug, path: `/work/${slug}`, title: `${name} | ${site.name}`, heading: name, description: summary, label: category,
  })),
] as const;

export function pageMetadata(key: string): Metadata {
  const page = socialPages.find((entry) => entry.key === key);
  if (!page) return {};
  const image = { url: `/social/${page.key}`, width: 1200, height: 630, alt: `${page.heading} — ${page.label}`, type: "image/png" };
  return {
    title: { absolute: page.title },
    description: page.description,
    alternates: { canonical: page.path },
    openGraph: { type: "website", url: page.path, siteName: site.name, title: page.title, description: page.description, images: [image] },
    twitter: { card: "summary_large_image", title: page.title, description: page.description, images: [image] },
  };
}

export function profileSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${site.url}/#profile`,
    url: `${site.url}/`,
    mainEntity: person,
  };
}
