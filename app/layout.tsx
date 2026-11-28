import { ClerkProvider } from "@clerk/nextjs";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { themeInitScript } from "@/lib/theme";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Atlas",
  description: "A dependency map of a public GitHub repository.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // data-theme is set by the head script before paint, so the server markup
    // intentionally differs from the DOM React hydrates into.
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-full flex-col text-[13px]">
        {/* Clerk's screens take their colours from the same tokens as the app. */}
        <ClerkProvider
          appearance={{
            variables: {
              colorPrimary: "var(--accent)",
              colorBackground: "var(--panel)",
              colorForeground: "var(--ink)",
              colorMutedForeground: "var(--ink-muted)",
              colorInput: "var(--canvas)",
              colorInputForeground: "var(--ink)",
              colorBorder: "var(--line)",
              colorNeutral: "var(--ink)",
              borderRadius: "4px",
              fontSize: "13px",
            },
          }}
        >
          {children}
        </ClerkProvider>
      </body>
    </html>
  );
}
