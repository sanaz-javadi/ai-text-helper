import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Toaster } from "react-hot-toast";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AI Text Helper — Transform Your Text with AI",
  description:
    "Summarize, formalize, simplify, translate, and improve your text using Claude. A clean, fast AI writing assistant.",
  keywords: ["AI", "text", "summarize", "translate", "rewrite", "Claude"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={inter.className}>
        <ThemeProvider>
          {children}
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                background: "#18181b",
                color: "#f4f4f5",
                border: "1px solid #3f3f46",
                borderRadius: "10px",
                fontSize: "13px",
              },
              success: {
                iconTheme: { primary: "#22c55e", secondary: "#18181b" },
              },
              error: {
                iconTheme: { primary: "#ef4444", secondary: "#18181b" },
              },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
