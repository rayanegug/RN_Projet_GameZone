import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

import type { Viewport } from "next";

export const metadata: Metadata = {
  title: "GameZone - Games & Toys Store",
  description: "Your one-stop shop for video games, consoles, gaming accessories, and toys!",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
        />
      </head>
      <body className="bg-[#0A0A0F] text-[#F8FAFC] antialiased">
        {children}
      </body>
    </html>
  );
}
