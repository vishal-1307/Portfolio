import { ImageResponse } from "next/og";
import sharp from "sharp";
import { socialPages } from "@/content/metadata";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return socialPages.map(({ key }) => ({ slug: key }));
}

export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = socialPages.find(({ key }) => key === slug);
  if (!page) return new Response(null, { status: 404 });
  const project = projects.find((entry) => entry.slug === slug);
  const source = project?.evidenceImage;
  const thumb = source
    ? await sharp(`public${source.src}`).resize(552, 350, { fit: "fill" }).jpeg({ quality: 88 }).toBuffer()
    : null;

  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", width: "100%", height: "100%", padding: "76px 88px", justifyContent: "space-between", background: "#faf9f6", color: "#151f30", borderTop: "12px solid #1c49b9" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 22, fontSize: 28, color: "#1c49b9" }}>
        <span style={{ fontSize: 47, fontWeight: 750 }}>V</span>
        {page.label}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 44 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 22, width: thumb ? 508 : "100%" }}>
          <div style={{ fontSize: thumb ? 58 : page.heading.length > 25 ? 63 : 76, fontWeight: 700, lineHeight: 1.06 }}>{page.heading}</div>
          <div style={{ fontSize: thumb ? 25 : 30, color: "#4d5969", lineHeight: 1.35 }}>{page.description}</div>
        </div>
        {thumb && (
          // ImageResponse uses an inline image rather than the browser's Next Image component.
          // eslint-disable-next-line @next/next/no-img-element
          <img src={`data:image/jpeg;base64,${thumb.toString("base64")}`} alt="" width={462} height={293} style={{ border: "2px solid #dcdfe3" }} />
        )}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", borderTop: "2px solid #dcdfe3", paddingTop: 19, color: "#1c49b9", fontSize: 24 }}>
        <span>{site.domain}</span><span>{page.key === "portfolio" ? "Portfolio" : site.name}</span>
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
