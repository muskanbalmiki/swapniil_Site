import { useState } from "react";
import Preloader from "./components/Preloader.jsx";
import { Progress, ToTop } from "./components/Extras.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import LogoStrip from "./components/LogoStrip.jsx";
import Ventures from "./components/Ventures.jsx";
import Work from "./components/Work.jsx";
import Journey from "./components/Journey.jsx";
import Giving from "./components/Giving.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import Lightbox from "./components/LightBox.jsx";

// Order follows the brief: Intro > Ventures > Selected Work > Journey > Contact
export default function App() {
  const [zoomSrc, setZoomSrc] = useState(null);

  return (
    <>
      <Preloader />
      <Progress />
      <Lightbox src={zoomSrc} onClose={() => setZoomSrc(null)} />
      <ToTop />

      <Navbar />
      <main>
        <Hero />
        <LogoStrip />
        <Ventures />
        <Work onZoom={setZoomSrc} />
        <Journey onZoom={setZoomSrc} />
        <Giving onZoom={setZoomSrc} />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
