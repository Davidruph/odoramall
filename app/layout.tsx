import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ODORAMALL | Your business deserves a bigger market",
  description: "A trusted marketplace connecting Nigerian sellers and shoppers.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
