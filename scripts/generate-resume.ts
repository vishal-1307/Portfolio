import { once } from "node:events";
import { rename, rm, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import PDFDocument from "pdfkit";
import { resumeExperience, resumeProjects, resumeSummary } from "../src/content/resume";
import { site, skills } from "../src/content/site";

const ink = "#182332";
const accent = "#234d9d";
const muted = "#465365";
const doc = new PDFDocument({
  size: "A4",
  margins: { top: 52, right: 51, bottom: 48, left: 51 },
  bufferPages: true,
  lang: "en-IN",
  info: { Title: `${site.name} — Resume`, Author: site.name, Subject: site.title },
});

function heading(label: string) {
  doc.moveDown(0.75).font("Helvetica-Bold").fontSize(10.2).fillColor(accent);
  doc.text(label.toUpperCase());
  const y = doc.y + 1;
  doc.strokeColor("#d4dce6").lineWidth(0.55)
    .moveTo(doc.page.margins.left, y).lineTo(doc.page.width - doc.page.margins.right, y).stroke();
  doc.y = y + 5.5;
}

function body(value: string) {
  doc.font("Helvetica").fontSize(10.4).fillColor(ink).text(value, { lineGap: 1.45 });
}

function entry(label: string, dates?: string, link?: string) {
  const x = doc.page.margins.left;
  const width = doc.page.width - x - doc.page.margins.right;
  if (dates) {
    const top = doc.y;
    doc.font("Helvetica").fontSize(9.15);
    const dateWidth = doc.widthOfString(dates);
    doc.font("Helvetica-Bold").fontSize(10.65).fillColor(ink)
      .text(label, x, top, { width: width - dateWidth - 12, link: link ? new URL(link, site.url).href : undefined });
    const next = doc.y;
    doc.font("Helvetica").fontSize(9.15).fillColor(muted)
      .text(dates, x + width - dateWidth, top, { lineBreak: false });
    doc.x = x;
    doc.y = next;
    return;
  }
  doc.font("Helvetica-Bold").fontSize(10.65).fillColor(ink).text(label);
}

function linkLine(items: readonly { label: string; url?: string }[]) {
  doc.font("Helvetica").fontSize(9.2);
  items.forEach(({ label, url }, index) => {
    doc.fillColor(url ? accent : muted).text(label, { link: url, continued: index < items.length - 1 });
    if (index < items.length - 1) doc.fillColor(muted).text("   |   ", { continued: true });
  });
}

async function generate() {
  const chunks: Buffer[] = [];
  doc.on("data", (chunk: Buffer) => chunks.push(chunk));
  const finished = once(doc, "end");

  doc.font("Helvetica-Bold").fontSize(27).fillColor(ink).text(site.name);
  doc.moveDown(0.16).fontSize(13).fillColor(accent).text(site.title);
  doc.moveDown(0.32);
  linkLine([
    { label: site.location },
    { label: site.email, url: `mailto:${site.email}` },
    { label: site.domain, url: site.url },
  ]);
  doc.moveDown(0.18);
  linkLine([
    { label: "github.com/vishal-1307", url: site.github },
    { label: "linkedin.com/in/vishalthakur13", url: site.linkedin },
  ]);

  heading("Summary");
  body(resumeSummary);

  heading("Experience");
  resumeExperience.forEach((item, index) => {
    if (index > 0) doc.moveDown(0.35);
    entry(`${item.role} | ${item.name}`, item.dates, item.href);
    doc.font("Helvetica").fontSize(10.4).fillColor(ink).list([...item.points], {
      bulletRadius: 1.65, textIndent: 13, bulletIndent: 3, lineGap: 1.3,
    });
  });

  heading("Selected projects");
  resumeProjects.forEach((project, index) => {
    if (index > 0) doc.moveDown(0.31);
    doc.font("Helvetica-Bold").fontSize(10.65).fillColor(accent).text(project.name, {
      link: project.href, continued: true,
    });
    doc.fillColor(ink).text(` | ${project.role}`);
    body(project.description);
  });

  heading("Education");
  entry(`${site.education.degree} | ${site.education.institution}`, site.education.dates);

  heading("Leadership");
  entry(`${site.leadership.role} | ${site.leadership.name}`, site.leadership.dates, site.leadership.url);
  body(site.leadership.description);

  heading("Technical skills");
  skills.forEach(({ label, tools }) => {
    doc.font("Helvetica-Bold").fontSize(10.2).fillColor(ink).text(`${label}: `, { continued: true });
    doc.font("Helvetica").text(tools, { lineGap: 1.4 });
  });

  const pages = doc.bufferedPageRange().count;
  doc.end();
  await finished;
  if (pages !== 1) throw new Error(`Expected a one-page resume, got ${pages} pages`);

  const output = resolve("public/resume.pdf");
  const temporary = `${output}.${process.pid}.tmp`;
  try {
    await writeFile(temporary, Buffer.concat(chunks), { flag: "wx" });
    await rename(temporary, output);
  } finally {
    await rm(temporary, { force: true });
  }
  console.log(`Wrote ${output}`);
}

generate().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
