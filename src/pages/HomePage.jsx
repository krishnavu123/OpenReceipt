import React from "react";
import Navbar from "../components/Navbar";
import Hero from "./Home/Hero";
import Dashboard from "./Home/Dashboard";
import Features from "./Home/Features"; // This is your printer compatibility/feature section
import Companies from "./Home/Companies"; // This is your "Built for the real counter" section
import Statistics from "./Home/Statistics"; // This is your "Merchant Stats" section
import Customers from "./Home/Customers"; // This is your "Never lose a receipt" section
import FAQ from "./Home/FAQ"; // Assuming you built this based on our previous step

function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <main>
        <Hero />
        <Dashboard />
        
        {/* These components are already built and styled */}
        <Features />      {/* Works with the printer you have */}
        <Companies />     {/* Built for the real counter */}
        <Statistics />    {/* Plug it in / Merchant stats */}
        <Customers />     {/* Never lose a receipt again */}
        <FAQ />           {/* Good questions, answered */}
        
        {/* You can add future sections below this point */}
      </main>
    </div>
  );
}

export default HomePage;