import type { Metadata, Viewport } from "next";

/* The opening is switched off. To restore it, uncomment this, the loader.css import and <Loader /> below. */
// import Loader from "./components/Loader";

import "./matrix.css";
import "./interactions.css";
import "./articles.css";
// import "./loader.css";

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

/* Mobile browser chrome takes the page's canvas grey rather than white. */
export const viewport: Viewport = {
  themeColor: "#f6f6f6",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {/* <Loader /> */}
        {children}
      </body>
    </html>
  );
}
