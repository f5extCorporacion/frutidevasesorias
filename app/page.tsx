"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SuccessCases from "@/components/SuccessCases";
import Services from "@/components/Services";
import About from "@/components/About";
import Contact from "@/components/Contact";
import ChatWidget from "@/components/ChatWidget";

export default function Home() {
  return (
    <main className="min-h-screen bg-base-100">
      <Navbar />
      <Hero />
      <div className="scroll-reveal"><SuccessCases /></div>
      <div className="scroll-reveal"><Services /></div>
      <div className="scroll-reveal"><About /></div>
      <div className="scroll-reveal"><Contact /></div>
     {/* <ChatWidget />*/}
    </main>
  );
}