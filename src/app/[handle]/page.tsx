import Link from "next/link";
import { notFound } from "next/navigation";
import { getWall, gateLabel, walls } from "@/lib/data";

export function generateStaticParams() {
  return walls.map((w) => ({ handle: w.handle }));
}

export default async function WallPage({ params }: { params: Promise<{ handle: string }> }) {
  const { handle } = await params;
  const wall = getWall(handle);
  if (!wall) notFound();

  return (
    <div className="mx-auto w-full max-w-3xl px-6 py-16">
      <p className="text-sm text-neutral-500">@{wall.handle}</p>
      <h1 className="mt-1 text-4xl font-bold tracking-tight">
        {wall.name}
        {wall.verified && <span className="ml-3 align-middle text-lg text-orange-600">● verified human</span>}
      </h1>
      <p className="mt-2 text-lg text-neutral-600">{wall.headline}</p>
      <p className="mt-4 leading-relaxed text-neutral-700">{wall.bio}</p>

      <div className="mt-6 flex flex-wrap items-center gap-3 text-sm">
        <span className="rounded-full bg-neutral-900 px-5 py-2 font-medium text-white">Follow</span>
        <span className="text-neutral-500">{wall.followers} followers · exportable by the author</span>
      </div>

      <h2 className="mt-14 text-sm font-semibold uppercase tracking-widest text-neutral-500">
        Pinned to this wall
      </h2>
      <div className="mt-4 space-y-4">
        {wall.pieces.map((piece) => (
          <Link
            key={piece.slug}
            href={`/${wall.handle}/${piece.slug}`}
            className="block rounded-2xl border border-neutral-200 bg-white p-6 transition hover:border-neutral-900"
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-xl font-semibold leading-snug">{piece.title}</h3>
              <span className="shrink-0 rounded-full bg-neutral-100 px-3 py-1 text-sm font-medium">
                {gateLabel(piece)}
              </span>
            </div>
            <p className="mt-2 leading-relaxed text-neutral-600">{piece.summary}</p>
            <p className="mt-3 text-sm text-neutral-500">
              {piece.publishedAt}
              {piece.aiAssisted && " · AI-assisted, disclosed"}
              {" · "}
              {piece.tags.join(", ")}
            </p>
          </Link>
        ))}
      </div>

      <div className="mt-14 rounded-2xl bg-neutral-900 p-6 text-neutral-200">
        <h2 className="font-semibold text-white">For agents</h2>
        <p className="mt-2 text-sm leading-relaxed">
          This wall is machine-readable. Catalog:{" "}
          <Link href={`/api/walls/${wall.handle}`} className="underline">/api/walls/{wall.handle}</Link>
          {" · "}Index:{" "}
          <Link href={`/${wall.handle}/llms.txt`} className="underline">/{wall.handle}/llms.txt</Link>
          {" · "}Markdown per piece: /{wall.handle}/md/&lt;slug&gt;
        </p>
      </div>
    </div>
  );
}
