import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Content ROI Calculator — Know Exactly What Your Content Earns",
  description: "Track content performance across platforms and calculate revenue attribution per piece. Built for content creators, marketing teams, and agencies."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="de63dc7d-16cd-4b6e-b14f-9962f2f5c520"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  );
}
