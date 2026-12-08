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
      <div className="min-h-screen bg-charcoal-700">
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
        <footer className="border-t border-charcoal-500 text-neutral-200 p-8">
          <div className="bg-charcoal-700 text-center md:flex justify-between">
            <div className="flex items-center space-x-2 mb-4">
              <img src={logo} alt="" className="h-14 w-14 rounded-full" />
              <div>
                <h3>The Hoppy Dog</h3>
                <p className="font-accent text-xs tracking-wider text-ale-300">
                  New Hampshire's Premier Indoor Dog Park &amp; Taproom
                </p>
              </div>
            </div>

            <div className="container mx-auto px-4">
              <p className="text-sm">
                <a
                  href={PARK_DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-sm text-ale-300 transition-colors hover:text-ale-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ale-300"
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
          <p className="text-sm text-neutral-200 text-center mt-4">
            © 2025 The Hoppy Dog. All rights reserved. | A tail-wagging good
            time guaranteed! | Proudly serving New Hampshire since 2025
          </p>
        </footer>
      </div>
    </BrowserRouter>
  );
}
