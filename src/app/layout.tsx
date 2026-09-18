import type { Metadata } from "next";

import "./matrix.css";
import "./interactions.css";

const description =
  "Matrix is an early-stage venture capital firm, investing from idea through Series A. As a close-knit team of former founders and company builders, we've partnered with companies from Apple and FedEx to Oculus and Canva.";

export const metadata: Metadata = {
  title: "Matrix",
  description,
  openGraph: {
    title: "Matrix",
    description,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Matrix",
    description,
  },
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
