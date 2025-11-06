"use client";

import { useState } from "react";
import Hero from "@/components/Hero";
import EventInfo from "@/components/EventInfo";
import RegistrationForm from "@/components/RegistrationForm";
import Gallery from "@/components/Gallery";
import Navigation from "@/components/Navigation";

export default function Home() {
  const [showForm, setShowForm] = useState(true);

  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <EventInfo />
      {showForm && <RegistrationForm onTimeout={() => setShowForm(false)} />}
      <Gallery />
    </main>
  );
}
