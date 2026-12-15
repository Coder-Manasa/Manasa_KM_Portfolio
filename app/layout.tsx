import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Manasa K M | Software & AI Engineer",
  description:
    "Portfolio of Manasa K M — BCA graduate and aspiring Software Engineer focused on full-stack development, AI, and practical product building.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
