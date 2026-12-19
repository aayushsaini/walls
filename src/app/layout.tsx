import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Walls — your Wall, your readers, your rules",
  description:
    "Walls is a publishing home experts own. Humans read and pay directly; their agents can find, cite, and buy pieces on their behalf.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-[#faf9f7] font-sans text-neutral-900">
        <header className="border-b border-neutral-200">
          <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-4">
            <Link href="/" className="text-xl font-bold tracking-tight">
              Walls<span className="text-orange-600">.</span>
            </Link>
            <nav className="flex items-center gap-6 text-sm text-neutral-600">
              <Link href="/aayush" className="hover:text-neutral-900">Demo wall</Link>
              <Link href="/api/walls" className="hover:text-neutral-900">Agent catalog</Link>
              <span className="rounded-full bg-neutral-900 px-4 py-1.5 font-medium text-white">
                Claim your wall
              </span>
            </nav>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-neutral-200 py-8">
          <div className="mx-auto w-full max-w-5xl px-6 text-sm text-neutral-500">
            Walls — Medium is a feed you rent. A wall is a place you own.
          </div>
        </footer>
      </body>
    </html>
  );
}
