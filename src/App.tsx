import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Header } from "./components/Header";
import { HomePage } from "./components/HomePage";
import { ContactPage } from "./components/ContactPage";
import { PARK_DIRECTIONS_URL } from "./components/Map";
import { ScrollToTop } from "./components/ScrollToTop";
import logo from "./assets/hoppy-dog-logo.png";

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen bg-foam">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/home" element={<HomePage />} />
            <Route path="/about" element={<Navigate to="/#about" replace />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="border-t border-vintage-700 text-foam-light">
          <div className="bg-vintage-100 text-vintage-700">
            <div className="container mx-auto px-4">
              <div className="flex justify-between flex-wrap md:flex-nowrap py-8">
                <div className="w-full mb-8 md:mb-0 md:w-1/2">
                  <div className="flex items-center space-x-2 mb-4">
                    <img src={logo} alt="" className="h-14 w-14 rounded-full" />
                    <div>
                      <h3>The Hoppy Dog</h3>
                      <p className="font-accent text-xs tracking-wider text-ale-900">
                        New Hampshire's Premier Indoor Dog Park &amp; Taproom
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <p className="text-sm leading-relaxed">
                    Where your four-legged friends can play freely while you
                    enjoy wicked good craft beer and wine. Proudly serving the
                    Granite State!
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-vintage-700 pt-8 text-center bg-vintage">
            <div className="container mx-auto px-4">
              <p className="text-sm text-neutral-100">
                © 2025 The Hoppy Dog. All rights reserved. | A tail-wagging good
                time guaranteed! | Proudly serving New Hampshire since 2025
              </p>
              <p className="text-sm">
                <a
                  href={PARK_DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-sm text-ale-100 transition-colors hover:text-ale-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ale-300"
                >
                  134 Hall Street, Suite H <br />
                  Concord, NH 03301
                </a>
              </p>
              <p className="mt-2 font-accent text-xs tracking-wide text-ale-300">
                "Live Free or Die" - and drink wicked good beer with your best
                friend! 🐕
              </p>
            </div>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}
