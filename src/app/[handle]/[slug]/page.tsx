import Link from "next/link";
import { notFound } from "next/navigation";
import { getPiece, gateLabel, walls } from "@/lib/data";

export function generateStaticParams() {
  return walls.flatMap((w) => w.pieces.map((p) => ({ handle: w.handle, slug: p.slug })));
}

export default async function PiecePage({
  params,
}: {
  params: Promise<{ handle: string; slug: string }>;
}) {
  const { handle, slug } = await params;
  const found = getPiece(handle, slug);
  if (!found) notFound();
  const { wall, piece } = found;
  const paid = piece.gate === "paid";

  return (
    <article className="mx-auto w-full max-w-3xl px-6 py-16">
      <Link href={`/${wall.handle}`} className="text-sm text-neutral-500 hover:text-neutral-900">
        ← {wall.name}&rsquo;s wall
      </Link>
      <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight">{piece.title}</h1>
      <p className="mt-4 text-lg leading-relaxed text-neutral-600">{piece.summary}</p>
      <p className="mt-4 text-sm text-neutral-500">
        {wall.name} · {piece.publishedAt}
        {wall.verified && " · verified human"}
        {piece.aiAssisted && " · AI-assisted, disclosed"}
      </p>

      <div className="mt-10 space-y-5 text-lg leading-relaxed text-neutral-800">
        {(paid ? piece.body.slice(0, 1) : piece.body).map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>

      {paid && (
        <div className="mt-10 rounded-2xl border border-neutral-200 bg-white p-6 text-center">
          <p className="text-lg font-semibold">This piece is behind {wall.name}&rsquo;s gate</p>
          <p className="mt-1 text-neutral-600">
            {gateLabel(piece)} — set by the author, not a platform formula.
          </p>
          <span className="mt-4 inline-block rounded-full bg-neutral-900 px-6 py-3 font-medium text-white">
            Unlock for {gateLabel(piece)}
          </span>
          <p className="mt-3 text-sm text-neutral-500">
            Your agent can buy this for you with your consent — UPI / card, audit receipt included.
          </p>
        </div>
      )}

      <div className="mt-12 rounded-2xl bg-neutral-100 p-5 text-sm text-neutral-600">
        <span className="font-semibold text-neutral-900">Cite this piece:</span>{" "}
        {wall.name}, &ldquo;{piece.title}&rdquo;, Walls, {piece.publishedAt}.{" "}
        <Link href={`/${wall.handle}/md/${piece.slug}`} className="underline">
          Markdown for agents
        </Link>
      </div>
    </article>
  );
}
