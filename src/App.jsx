import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Backdrop from "./components/Backdrop.jsx";
import CodeCursor from "./components/CodeCursor.jsx";
import Navbar from "./components/navbar.jsx";
import Footer from "./components/footer.jsx";
import Homepage from "./pages/Homepage.jsx";
import Projectpage from "./pages/Projectpage.jsx";
import Aboutpage from "./pages/Aboutpage.jsx";
import Contactpage from "./pages/Contactpage.jsx";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function LoadingScreen({ ready }) {
  const [visible, setVisible] = useState(true);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    if (!ready) return;
    // Small delay so the transition feels intentional, not a flash.
    const t = setTimeout(() => setVisible(false), 350);
    return () => clearTimeout(t);
  }, [ready]);

  useEffect(() => {
    if (visible) return;
    const t = setTimeout(() => setGone(true), 700);
    return () => clearTimeout(t);
  }, [visible]);

  if (gone) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-black transition-opacity duration-700 ${visible ? "opacity-100" : "pointer-events-none opacity-0"}`}
      aria-live="polite"
      aria-busy={visible}
    >
      <div className="wrap flex max-w-xl flex-col items-center text-center">
        <p className="font-sans text-xs tracking-[0.35em] text-muted uppercase">// initializing</p>
        <h1 className="mt-5 text-[clamp(2.75rem,10vw,6rem)] leading-[0.95]">
          <span className="block">Keng</span>
          <span className="block font-sans text-[0.52em] font-extrabold tracking-tight text-paper/90">Puthearith</span>
        </h1>
        <div className="mt-10 flex w-full max-w-xs flex-col gap-4">
          <div className="h-px w-full overflow-hidden bg-edge/40">
            <div className="loader-bar h-full w-1/3 bg-paper" />
          </div>
          <p className="flex items-center justify-center gap-3 font-sans text-sm text-muted">
            <span className="live-dot" aria-hidden="true" />
            <span>loading 3D experience</span>
          </p>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    document.body.style.overflow = ready ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [ready]);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <LoadingScreen ready={ready} />
      <Backdrop onReady={() => setReady(true)} />
      <CodeCursor />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/projects" element={<Projectpage />} />
          <Route path="/about" element={<Aboutpage />} />
          <Route path="/contact" element={<Contactpage />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
