import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Geist,
  Geist_Mono,
  Luxurious_Script,
  Manrope,
} from "next/font/google";
import "./globals.css";
import ReactQueryClient from "@/lib/reactQueryClient";
import Providers from "@/lib/providers";
import { auth } from "@/lib/auth";
import ThemeProvider from "@/components/Theme/ThemeProvider";
import { Toaster } from "sonner";
import { ScrollRestoration } from "@/components/ui/ScrollRestoration";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const luxuriousScript = Luxurious_Script({
  subsets: ["latin"], // required
  weight: ["400"], // choose the weights you need
  variable: "--font-luxurious-script", // optional: CSS variable
});

const manrope = Manrope({
  subsets: ["latin"], // required
  weight: ["400"], // choose the weights you need
  variable: "--font-manrope", // optional: CSS variable
});

const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ["latin"], // required
  variable: "--font-bricolage-grotesque", // optional: CSS variable
});

export const metadata: Metadata = {
  title: "Roots and Routes App",
  description: "Your gateway to seamless travel experiences.",
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const session = await auth();

  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${bricolageGrotesque.variable} ${manrope.variable} ${luxuriousScript.variable} antialiased`}
      >
        <ReactQueryClient>
          <Providers session={session}>
            <ThemeProvider
              attribute="class"
              defaultTheme="system"
              enableSystem
              disableTransitionOnChange
            >
              <ScrollRestoration />
              {children}
            </ThemeProvider>
            <Toaster richColors position="top-right" />
          </Providers>
        </ReactQueryClient>
      </body>
    </html>
  );
}
