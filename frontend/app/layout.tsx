import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ask Namma AI | NammaTravelAssist",
  description: "Your NammaTravelAssist AI assistant for traveller verification, travel assistance, platform rules and safety.",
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
