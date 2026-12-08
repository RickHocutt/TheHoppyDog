import { Menu, X } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import logo from "../assets/hoppy-dog-logo.png";
import { Link, useLocation } from "react-router-dom";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const { pathname, hash } = useLocation();

  const pages = [
    { to: "/", label: "Home" },
    { to: "/#map", label: "Map" },
    { to: "/#about", label: "About Us" },
  ];

  const isPageActive = (to: string) => {
    const onHome = pathname === "/" || pathname === "/home";
    if (!onHome) return false;
    if (to === "/") return hash === "";
    return to === `/${hash}`;
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname, hash]);

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsMenuOpen(false);
      menuButtonRef.current?.focus();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  const linkClass = (isActive: boolean, layout: string) =>
    `${layout} rounded-lg font-medium cursor-pointer transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ale-300 ${
      isActive
        ? "bg-ale text-earthy-900 hover:bg-ale-hover"
        : "text-ale-300 hover:bg-charcoal-500 hover:text-ale-50"
    }`;

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-charcoal-700/80 backdrop-blur-md border-b border-ale-300/25"
          : "bg-charcoal-700 border-b border-ale-300/40"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center space-x-2 cursor-pointer hover:opacity-80 transition-opacity"
          >
            <img src={logo} alt="" className="h-14 w-14 rounded-full" />
            <div className="logo">
              <p className="font-display text-xl text-ale-50">The Hoppy Dog</p>
              <p className="font-accent text-xs tracking-wider text-ale-300">
                Indoor Dog Park & Taproom
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden md:flex space-x-8">
            {pages.map((page) => (
              <Link
                key={page.to}
                to={page.to}
                aria-current={isPageActive(page.to) ? "page" : undefined}
                className={linkClass(isPageActive(page.to), "px-4 py-2")}
              >
                {page.label}
              </Link>
            ))}
          </nav>

          <button
            ref={menuButtonRef}
            type="button"
            className="md:hidden cursor-pointer rounded-lg p-2 text-ale-50 transition-colors hover:bg-charcoal-500 hover:text-ale-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ale-300"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X size={24} aria-hidden="true" />
            ) : (
              <Menu size={24} aria-hidden="true" />
            )}
          </button>
        </div>

        <nav
          id="mobile-menu"
          aria-label="Primary"
          className={`md:hidden flex-col space-y-2 py-4 border-t transition-all duration-200 ${
            isMenuOpen ? "flex" : "hidden"
          } ${isScrolled ? "border-charcoal-500/50" : "border-charcoal-500"}`}
        >
          {pages.map((page) => (
            <Link
              key={page.to}
              to={page.to}
              aria-current={isPageActive(page.to) ? "page" : undefined}
              className={linkClass(
                isPageActive(page.to),
                "px-4 py-3 text-left",
              )}
            >
              {page.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
