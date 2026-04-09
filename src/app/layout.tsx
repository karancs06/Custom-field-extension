import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Contentstack custom field routes",
  description:
    "App SDK custom fields: text, boolean, number, date, JSON, file, and reference.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
