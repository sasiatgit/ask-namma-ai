import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NammaTravelAssist | Every journey is better with a helping hand",
  description: "Find a travel companion for yourself or a loved one, or help someone travelling your way. Join NammaTravelAssist for free.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
