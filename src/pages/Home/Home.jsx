import React, { useEffect } from "react";
import Navbar from "../../components/Layout/Navbar";
import Hero from "./Hero";
import Dashboard from "./Dashboard";
import Companies from "./Companies";
import Features from "./Features";
import Analytics from "./Analytics";
import MobileApp from "./MobileApp";
import Statistics from "./Statistics";
import Testimonials from "./Testimonials";
import FAQ from "./FAQ";
import CTA from "./CTA";
import Footer from "../../components/Layout/Footer";

function Home() {
  return (
    <div className="w-full min-h-screen bg-white overflow-x-hidden flex flex-col">
      <Navbar />
      <main className="w-full shrink-0 flex flex-col items-center justify-start pt-[100px] md:pt-[140px] pb-[80px] gap-0">
        <div className="w-full flex flex-col items-center gap-0">
          <Hero />
          <Dashboard />
        </div>
        <Companies />
        <Features />
        <Analytics />
        <MobileApp />
        <Statistics />
        <Testimonials />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default Home;

