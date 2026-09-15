import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import Header from "@/components/LandingPage/Header";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "The Champ MMA",
  description: "The Champ MMA is a premier martial arts training facility dedicated to helping individuals of all skill levels achieve their fitness and self-defense goals. Our expert coaches provide top-notch instruction in various martial arts disciplines, fostering a supportive and empowering environment for personal growth and development.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <LanguageProvider>
        
        <body className="min-h-full flex flex-col">
          <Header />
          {children}
        </body>
      </LanguageProvider>
    </html>
  );
}
