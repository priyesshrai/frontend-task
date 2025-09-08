import type { Metadata } from "next";
import "./globals.css";
import SmoothScrollProvider from "./utils/SmoothScroll";
import NavBar from "@/components/NavBar";
import QueryProvider from "@/lib/QueryProvider";

export const metadata: Metadata = {
  title: "Interview Task by dMACQ",
  description: "Interview Task by dMACQ",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap"
          rel="stylesheet"
        ></link>
      </head>
      <body>
        <SmoothScrollProvider>
          <QueryProvider>
            <NavBar />
            {children}
          </QueryProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
