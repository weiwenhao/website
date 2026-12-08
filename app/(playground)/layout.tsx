import type { Metadata } from "next";
import "@/globals.css";
import { Header } from "@/components/features/header";
import { ibmPlexMono, outfit } from "@/lib/fonts";

export const metadata: Metadata = {
  title: "Playground - Nax Programming Language",
  description: "Write and run Nax programs in your browser",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${ibmPlexMono.variable}`}>
      <body className="antialiased min-h-screen flex flex-col font-sans">
        <Header />

        {/* Main Content */}
        <main className="flex-1">
          {children}
        </main>
      </body>
    </html>
  );
}
