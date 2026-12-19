import { getPiece, pieceToMarkdown, walls } from "@/lib/data";

export function generateStaticParams() {
  return walls.flatMap((w) => w.pieces.map((p) => ({ handle: w.handle, slug: p.slug })));
}

/** Clean markdown for agents. Paid pieces return preview + citation only. */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ handle: string; slug: string }> },
) {
  const { handle, slug } = await params;
  const found = getPiece(handle, slug);
  if (!found) return new Response("piece not found", { status: 404 });
  return new Response(pieceToMarkdown(found.wall, found.piece), {
    headers: { "content-type": "text/markdown; charset=utf-8" },
  });
}
