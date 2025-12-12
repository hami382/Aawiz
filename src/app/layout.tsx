import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Aawiz App App | Home",
  description: "A modern Aawiz application with form validation, dashboard, and dark mode support",
  keywords: ["Aawiz App", "react", "typescript", "dashboard", "form", "dark mode"],
  authors: [{ name: "Aawiz App App" }],
  openGraph: {
    title: "Aawiz App App",
    description: "A modern Aawiz App application with form validation, dashboard, and dark mode support",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aawiz App App",
    description: "A modern Aawiz App application with form validation, dashboard, and dark mode support",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <Script
          id="theme-script"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme') || 'light';
                  var root = document.documentElement;
                  root.classList.remove('dark', 'light');
                  if (theme === 'dark') {
                    root.classList.add('dark');
                  } else {
                    root.classList.add('light');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
