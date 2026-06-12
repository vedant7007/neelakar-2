import type { Metadata } from "next";
import { Inter, Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import LoadingScreen from "@/components/LoadingScreen";
import PageTransition from "@/components/PageTransition";
import ScrollToTop from "@/components/ScrollToTop";
import ThemeProvider from "@/components/ThemeProvider";
import ClickSpark from "@/components/ClickSpark";

const inter = Inter({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Neelakar Creative House | Creative Media House",
  description:
    "Neelakar Creative House crafts unbreakable digital presence through end to end mastery, elevating brands with visuals and strategies that dominate online landscapes effortlessly.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${bricolage.variable} h-full`}
    >
      <body className="min-h-full flex flex-col font-sans antialiased">
        <ThemeProvider>
          <ClickSpark sparkColor="#cb5d2c" sparkSize={14} sparkRadius={40} sparkCount={10} duration={700}>
            <LoadingScreen />
            <ScrollToTop />
            <main className="flex-1">
              <PageTransition>{children}</PageTransition>
            </main>
          </ClickSpark>
        </ThemeProvider>
      </body>
    </html>
  );
}
