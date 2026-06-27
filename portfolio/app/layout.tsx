import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dipak Shah, AI Student & ML Engineer",
  description:
    "Portfolio of Dipak Shah, AI student at Kathmandu University building things with machine learning, computer vision, and NLP.",
  openGraph: {
    title: "Dipak Shah",
    description:
      "AI student at Kathmandu University. Building with Python, PyTorch, and whatever language the problem needs.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <body className="noise">{children}</body>
    </html>
  );
}
