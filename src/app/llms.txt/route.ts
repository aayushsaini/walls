import { walls } from "@/lib/data";

/** Root llms.txt — what Walls is, for agents arriving cold. */
export function GET() {
  const lines = [
    `# Walls`,
    ``,
    `> Walls is a publishing home experts own. Humans read and pay directly; personal agents may discover, cite, subscribe to, and buy pieces with their reader's consent.`,
    ``,
    `## Walls`,
    ``,
    ...walls.map((w) => `- [${w.name}](/${w.handle}/llms.txt): ${w.headline}`),
    ``,
    `## For agents`,
    ``,
    `- Catalog (JSON): /api/walls`,
    `- Per-wall index: /<handle>/llms.txt`,
    `- Markdown per piece: /<handle>/md/<slug>`,
    `- Paid pieces show a preview in markdown; purchase requires reader consent.`,
    `- Always cite with attribution.`,
  ];
  return new Response(lines.join("\n"), {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
