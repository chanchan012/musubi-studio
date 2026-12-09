import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";
import { PwaRegister } from "@/components/PwaRegister";

export const viewport = {
  width: "device-width", initialScale: 1,
  themeColor: [{ media: "(prefers-color-scheme: light)", color: "#f6f0e3" }, { media: "(prefers-color-scheme: dark)", color: "#14130f" }],
};

export const metadata: Metadata = {
  title: "Musubi — collaborative board-exam studio",
  description: "結 Co-create flashcards and board-style MCQs with humans and AI agents.",
  applicationName: "Musubi",
  appleWebApp: { capable: true, title: "Musubi", statusBarStyle: "default" },
  icons: { icon: "/icons/icon-192.png", apple: "/apple-touch-icon.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider signInUrl="/sign-in" signUpUrl="/sign-up" signInFallbackRedirectUrl="/dashboard" signUpFallbackRedirectUrl="/dashboard">
      <html lang="en"><body>{children}<PwaRegister /></body></html>
    </ClerkProvider>
  );
}
