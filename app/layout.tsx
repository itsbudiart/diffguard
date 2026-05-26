import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DiffGuard",
  description: "Private diff checker for text, JSON, YAML, XML, and files.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="light" style={{ colorScheme: "light" }}>
      <body>{children}</body>
    </html>
  );
}
