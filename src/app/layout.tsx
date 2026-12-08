import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Song Meaning App",
  description: "Discover the stories and meanings behind your favorite songs.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
