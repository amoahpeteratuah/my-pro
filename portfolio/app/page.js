"use client";

import dynamic from "next/dynamic";
import { useCallback, useState } from "react";
import Intro from "../components/Intro";
import Navbar from "../components/Navbar";
import Cursor from "../components/Cursor";
import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Journey from "../components/Journey";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

const Scene3D = dynamic(() => import("../components/Scene3D"), {
  ssr: false,
});

export default function HomePage() {
  const [introComplete, setIntroComplete] = useState(false);
  const handleIntroComplete = useCallback(() => setIntroComplete(true), []);

  return (
    <>
      <Intro onComplete={handleIntroComplete} />
      <Cursor />
      <Navbar introComplete={introComplete} />
      <Scene3D introComplete={introComplete} />
      <main className="relative z-10" data-intro-complete={introComplete}>
        <Hero introComplete={introComplete} />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
