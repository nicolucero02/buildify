import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Buildify",
  description: "Turn raw ideas into product concepts with a premium concept generator.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
