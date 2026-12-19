/**
 * Walls — core domain types and seed data.
 *
 * A Wall is an expert's persistent publishing home. Pieces are pinned to it,
 * each behind a gate the author controls. Every Wall is readable by humans
 * and by their personal agents (markdown, llms.txt, JSON catalog).
 *
 * Seed data only for now — replace with a database (see docs/PLAN.md).
 */

export type Gate = "public" | "followers" | "paid";

export interface Piece {
  slug: string;
  title: string;
  summary: string;
  body: string[];
  gate: Gate;
  /** Price in INR for paid pieces; undefined otherwise. */
  priceInr?: number;
  pinned: boolean;
  publishedAt: string;
  aiAssisted: boolean;
  tags: string[];
}

export interface Wall {
  handle: string;
  name: string;
  headline: string;
  bio: string;
  verified: boolean;
  followers: number;
  pieces: Piece[];
}

export const walls: Wall[] = [
  {
    handle: "aayush",
    name: "Aayush Saini",
    headline: "AI Engineering — agentic AI, React, Python",
    bio: "Building consumer agents and the trust rails they need: identity, consent, payment, audit.",
    verified: true,
    followers: 128,
    pieces: [
      {
        slug: "consumer-agent-loop",
        title: "The consumer agent loop: identity → consent → payment → audit",
        summary:
          "The four rails every personal agent needs before it can act for you — and why they're the skill the next three years will pay for.",
        body: [
          "A personal agent that can only chat is a toy. The moment it books, buys, or subscribes on your behalf, it needs four things: an identity businesses can verify, consent you actually granted, a payment it is allowed to make, and an audit trail you can inspect.",
          "This piece walks the full loop end to end, with the protocols that exist today — agent identity (Entra Agent ID), agent-to-business protocols (Poppy/PAP), tool access (MCP), and per-request payments (x402) — and where each one stops short.",
        ],
        gate: "paid",
        priceInr: 499,
        pinned: true,
        publishedAt: "2026-12-20",
        aiAssisted: true,
        tags: ["agents", "identity", "payments"],
      },
      {
        slug: "own-the-reader-relationship",
        title: "Own the reader relationship",
        summary:
          "Writers don't leave platforms over price. They leave over who owns the reader.",
        body: [
          "On a feed you publish into someone else's stream, for someone else's members, paid by a formula you cannot see. Your best work sinks under recency, and your audience is not yours to take with you.",
          "A Wall inverts that: a place you own, best work pinned, gates you set, followers you can export. Humans read it directly. Their agents can find, cite, and buy pieces on their behalf.",
        ],
        gate: "public",
        pinned: true,
        publishedAt: "2026-12-20",
        aiAssisted: true,
        tags: ["publishing", "walls"],
      },
    ],
  },
  {
    handle: "demo-tax",
    name: "Demo Expert — Tax",
    headline: "Chartered accountant, startup taxation (demo wall)",
    bio: "Placeholder wall showing how a niche expert's paid deep-dives look.",
    verified: false,
    followers: 42,
    pieces: [
      {
        slug: "esop-tax-india",
        title: "ESOP taxation in India, without the folklore",
        summary: "Perquisite, capital gains, and the two dates that decide your bill.",
        body: ["Demo content. A real expert's deep-dive would live here, behind the gate they set."],
        gate: "paid",
        priceInr: 299,
        pinned: true,
        publishedAt: "2026-12-20",
        aiAssisted: false,
        tags: ["tax", "startups"],
      },
    ],
  },
];

export function getWall(handle: string): Wall | undefined {
  return walls.find((w) => w.handle === handle);
}

export function getPiece(handle: string, slug: string): { wall: Wall; piece: Piece } | undefined {
  const wall = getWall(handle);
  const piece = wall?.pieces.find((p) => p.slug === slug);
  return wall && piece ? { wall, piece } : undefined;
}

export function gateLabel(piece: Piece): string {
  switch (piece.gate) {
    case "public":
      return "Free";
    case "followers":
      return "Followers";
    case "paid":
      return piece.priceInr ? `₹${piece.priceInr}` : "Paid";
  }
}

/** Clean markdown for agents. Paid pieces return the preview only. */
export function pieceToMarkdown(wall: Wall, piece: Piece): string {
  const lines = [
    `# ${piece.title}`,
    ``,
    `> ${piece.summary}`,
    ``,
    `- Author: ${wall.name} (@${wall.handle})${wall.verified ? " — verified human" : ""}`,
    `- Published: ${piece.publishedAt}`,
    `- Gate: ${piece.gate}${piece.priceInr ? ` (₹${piece.priceInr})` : ""}`,
    `- AI-assisted: ${piece.aiAssisted ? "yes, disclosed" : "no"}`,
    `- Tags: ${piece.tags.join(", ")}`,
    ``,
  ];
  if (piece.gate === "paid") {
    lines.push(
      `This piece is paid. Agents may purchase access on a reader's behalf with consent; see the Wall catalog for pricing.`,
      ``,
      `Citation: ${wall.name}, "${piece.title}", Walls, ${piece.publishedAt}. /${wall.handle}/${piece.slug}`,
    );
  } else {
    lines.push(...piece.body.flatMap((p) => [p, ``]));
    lines.push(`Citation: ${wall.name}, "${piece.title}", Walls, ${piece.publishedAt}. /${wall.handle}/${piece.slug}`);
  }
  return lines.join("\n");
}

/** llms.txt — the read layer that tells agents what a Wall contains. */
export function wallToLlmsTxt(wall: Wall): string {
  const lines = [
    `# ${wall.name} — Wall`,
    ``,
    `> ${wall.headline}. ${wall.bio}`,
    ``,
    `## Pieces`,
    ``,
    ...wall.pieces.map(
      (p) => `- [${p.title}](/${wall.handle}/md/${p.slug}): ${p.summary} [${gateLabel(p)}]`,
    ),
    ``,
    `## For agents`,
    ``,
    `- Catalog (JSON): /api/walls/${wall.handle}`,
    `- Markdown for each piece: /${wall.handle}/md/<slug>`,
    `- Paid pieces: purchase with reader consent; cite with attribution.`,
  ];
  return lines.join("\n");
}
