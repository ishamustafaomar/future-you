import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SimulationProvider } from "@/context/SimulationContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "FutureYou - See the Consequences of Your Decisions",
  description:
    "AI-powered simulation of long-term consequences. Enter a decision, see two possible futures. Realistic projections at 6 months, 2 years, and 5 years.",
  keywords: ["decision making", "AI simulation", "future projection", "habit tracking"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="font-sans antialiased">
        <SimulationProvider>
          <Header />
          <main className="relative z-10 min-h-screen">{children}</main>
          <Footer />
        </SimulationProvider>
      </body>
    </html>
  );
}
