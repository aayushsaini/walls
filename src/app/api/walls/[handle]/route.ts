import { getWall } from "@/lib/data";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ handle: string }> },
) {
  const { handle } = await params;
  const wall = getWall(handle);
  if (!wall) return Response.json({ error: "wall not found" }, { status: 404 });

  return Response.json({
    handle: wall.handle,
    name: wall.name,
    headline: wall.headline,
    bio: wall.bio,
    verified: wall.verified,
    followers: wall.followers,
    llms_txt: `/${wall.handle}/llms.txt`,
    pieces: wall.pieces.map((p) => ({
      slug: p.slug,
      title: p.title,
      summary: p.summary,
      gate: p.gate,
      price_inr: p.priceInr ?? null,
      url: `/${wall.handle}/${p.slug}`,
      markdown: `/${wall.handle}/md/${p.slug}`,
      published_at: p.publishedAt,
      ai_assisted: p.aiAssisted,
      tags: p.tags,
    })),
  });
}
