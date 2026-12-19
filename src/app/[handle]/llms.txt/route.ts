import { getWall, wallToLlmsTxt, walls } from "@/lib/data";

export function generateStaticParams() {
  return walls.map((w) => ({ handle: w.handle }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ handle: string }> },
) {
  const { handle } = await params;
  const wall = getWall(handle);
  if (!wall) return new Response("wall not found", { status: 404 });
  return new Response(wallToLlmsTxt(wall), {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
