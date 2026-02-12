import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useRef } from "react";

import Page1 from "./pages/page1/Page1";
import Page2 from "./pages/page2/Page2";
import Page3 from "./pages/page3/Page3";
import Page4 from "./pages/page4/Page4";
import Loader from "./pages/loader/Loader";
import Page5 from "./pages/page5/Page5";
import Page6 from "./pages/page6/Page6";
// import Page7 from "./pages/page7/page7";

export default function App() {
  const audioRef = useRef(null);

  return (
    <>
      {/* 🔥 GLOBAL AUDIO – NEVER UNMOUNTS */}
      <audio
        ref={audioRef}
        src="/music.mp3"
        loop
        preload="auto"
      />

      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Page5 audioRef={audioRef} />} />
          <Route path="/loader" element={<Loader />} />
          <Route path="/page1" element={<Page1 audioRef={audioRef} />} />
          <Route path="/page2" element={<Page2 audioRef={audioRef} />} />
          <Route path="/page3" element={<Page3 audioRef={audioRef} />} />
          <Route path="/page4" element={<Page4 audioRef={audioRef} />} />
          <Route path="/page6" element={<Page6 audioRef={audioRef} />} />
           {/* <Route path="/page7" element={<Page7 audioRef={audioRef} />} /> */}
        </Routes>
      </BrowserRouter>
    </>
  );
}
