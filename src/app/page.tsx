import Link from "next/link";
import { walls, gateLabel } from "@/lib/data";

const pillars = [
  {
    title: "Own your readers",
    body: "Followers are yours — exportable from day one. No platform holding your audience hostage, no formula deciding what a piece earns.",
  },
  {
    title: "Gates you set",
    body: "Each piece is public, followers-only, or paid at your price. Per-piece deep-dives without running a newsletter.",
  },
  {
    title: "Readable by agents",
    body: "Every wall ships markdown, llms.txt, and a JSON catalog. Personal agents can find, cite, subscribe, and buy pieces with consent.",
  },
  {
    title: "Verified human",
    body: "Identity-verified experts, provenance on every piece, AI assistance disclosed — not hidden. Trust is the product.",
  },
];

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-5xl px-6">
      <section className="py-20">
        <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-orange-600">
          For experts, not feeds
        </p>
        <h1 className="max-w-3xl text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
          Medium is a feed you rent. A wall is a place you own.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-neutral-600">
          Walls is a publishing home for people with real expertise. Pin your best work,
          set your gates, get paid per piece — by human readers directly, and by their
          personal agents acting with consent.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/aayush"
            className="rounded-full bg-neutral-900 px-6 py-3 font-medium text-white hover:bg-neutral-700"
          >
            See a wall
          </Link>
          <Link
            href="/llms.txt"
            className="rounded-full border border-neutral-300 px-6 py-3 font-medium hover:border-neutral-900"
          >
            Read it as an agent
          </Link>
        </div>
      </section>

      <section className="grid gap-4 pb-20 sm:grid-cols-2">
        {pillars.map((p) => (
          <div key={p.title} className="rounded-2xl border border-neutral-200 bg-white p-6">
            <h2 className="text-lg font-semibold">{p.title}</h2>
            <p className="mt-2 leading-relaxed text-neutral-600">{p.body}</p>
          </div>
        ))}
      </section>

      <section className="pb-24">
        <h2 className="mb-6 text-2xl font-bold tracking-tight">Walls</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {walls.map((wall) => (
            <Link
              key={wall.handle}
              href={`/${wall.handle}`}
              className="rounded-2xl border border-neutral-200 bg-white p-6 transition hover:border-neutral-900"
            >
              <div className="flex items-center justify-between">
                <span className="font-semibold">
                  {wall.name}
                  {wall.verified && (
                    <span className="ml-2 text-orange-600" title="Verified human">●</span>
                  )}
                </span>
                <span className="text-sm text-neutral-500">@{wall.handle}</span>
              </div>
              <p className="mt-1 text-sm text-neutral-600">{wall.headline}</p>
              <ul className="mt-4 space-y-2">
                {wall.pieces.map((piece) => (
                  <li key={piece.slug} className="flex items-center justify-between gap-3 text-sm">
                    <span className="truncate">{piece.title}</span>
                    <span className="shrink-0 rounded-full bg-neutral-100 px-2.5 py-0.5 font-medium">
                      {gateLabel(piece)}
                    </span>
                  </li>
                ))}
              </ul>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
