import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Webdot — Creative Digital Experiences",
  description:
    "Webdot transforms ideas into brands, creative designs and engaging digital experiences.",
  applicationName: "Webdot",
  openGraph: {
    title: "Webdot — Creative Digital Experiences",
    description:
      "From an idea to an identity. From an identity to an experience.",
    siteName: "Webdot",
    type: "website",
    images: [{ url: "/webdot-logo.png", width: 610, height: 207, alt: "Webdot logo" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Webdot — Creative Digital Experiences",
    description:
      "From an idea to an identity. From an identity to an experience.",
    images: ["/webdot-logo.png"],
  },
  icons: {
    icon: "/icon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0d0b",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700;800&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
