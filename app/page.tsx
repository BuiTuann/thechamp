"use client";

import Feature from "@/components/LandingPage/Features";
import Hero from "@/components/LandingPage/Hero";
import { useLanguage } from "@/context/LanguageContext";
import Programs from "@/components/LandingPage/Programs";
import Footer from "@/components/LandingPage/Footer";

export default function Home() {
  const { t } = useLanguage();

  return (
    <>
      <Hero />

      <Feature />
      <Programs />
      <Footer />
    </>
  );
}