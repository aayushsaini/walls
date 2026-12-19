import { walls } from "@/lib/data";

/**
 * Agent catalog: every wall and piece, with gates and prices,
 * so a personal agent can discover and (with consent) buy pieces.
 */
export function GET() {
  return Response.json({
    walls: walls.map((wall) => ({
      handle: wall.handle,
      name: wall.name,
      headline: wall.headline,
      verified: wall.verified,
      url: `/${wall.handle}`,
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
    })),
  });
}
