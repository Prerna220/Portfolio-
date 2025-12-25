import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import SplashScreen from "./Components/Splash";
import Hero from "./Components/Hero";
import About from "./Components/About";
import Experience from "./Components/Experience";
import Contact from "./Components/Contact";
import Faq from "./Components/Faq";
import Skills from "./Components/Skills";
import Process from "./Components/Process";
import Work from "./Components/Work";
import Testimonials from "./Components/Testimonial";
import Footer from "./Components/Footer";
// import Nav from "./Components/Nav";

/* HOME PAGE (all sections) */
const Home = () => {
  return (
    <>
   {/* <Nav /> */}
      <Hero />
      <About />
      <Skills />
      <Work />
      {/* <Process /> */}
      {/* <Experience /> */}
      <Faq />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  );
};

function App() {
  const [showSplash, setShowSplash] = useState(true);

  if (showSplash) {
    return <SplashScreen onFinish={() => setShowSplash(false)} />;
  }

  return (
    <BrowserRouter>
      <Routes>
        {/* HOME */}
        <Route path="/" element={<Home />} />

        {/* WORK PAGE */}
        <Route path="/work" element={<Work />} />

          <Route path="/contact" element={<Contact />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
