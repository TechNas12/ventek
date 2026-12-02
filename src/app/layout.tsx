import type { Metadata } from "next";

// The home page (/) is served by src/app/route.ts from public/index.html.
// This layout only wraps Next's own pages, such as the 404 page.
export const metadata: Metadata = {
  title: "VenTek: AI automation and websites for small businesses",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#0a0a0c", color: "#f4f4f5", fontFamily: "system-ui, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
