import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, Globe, ArrowLeft } from "lucide-react";
import { useLanguage, type Language } from "@/contexts/LanguageContext";

interface HeaderProps {
  onOpenDossier: () => void;
}

export function Header({ onOpenDossier }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#oportunidad", label: t.header.opportunity },
    { href: "#activos", label: t.header.assets },
    { href: "#negocio", label: t.header.business },
    { href: "#ubicacion", label: t.header.location },
    { href: "#contacto", label: t.header.contact },
  ];

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "es" : "en");
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled 
          ? "bg-card/95 backdrop-blur-md shadow-soft py-3" 
          : "bg-transparent py-5"
      }`}
    >
      <div className="container-narrow flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="font-serif text-xl md:text-2xl">
          <span className={isScrolled ? "text-foreground" : "text-primary-foreground"}>
            Los Patos
          </span>
          <span className={`ml-1 ${isScrolled ? "text-primary" : "text-sea-light"}`}>
            Investment
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:opacity-80 ${
                isScrolled ? "text-foreground" : "text-primary-foreground"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA + Language Switcher */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/"
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 hover:scale-105 ${
              isScrolled
                ? "text-foreground bg-secondary hover:bg-secondary/80"
                : "text-primary-foreground bg-primary-foreground/15 hover:bg-primary-foreground/25 backdrop-blur-sm"
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
            Inicio
          </Link>
          <button
            onClick={toggleLanguage}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 hover:scale-105 ${
              isScrolled
                ? "text-foreground bg-secondary hover:bg-secondary/80"
                : "text-primary-foreground bg-primary-foreground/15 hover:bg-primary-foreground/25 backdrop-blur-sm"
            }`}
            aria-label="Switch language"
          >
            <Globe className="w-4 h-4" />
            {language === "en" ? "ES" : "EN"}
          </button>
          <Button 
            onClick={onOpenDossier}
            size="sm"
            className={isScrolled 
              ? "bg-primary text-primary-foreground hover:bg-primary/90" 
              : "bg-card text-foreground hover:bg-card/90"
            }
          >
            {t.header.requestDossier}
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className={`md:hidden p-2 ${isScrolled ? "text-foreground" : "text-primary-foreground"}`}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-card border-t border-border">
          <nav className="container-narrow py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-foreground text-sm font-medium py-2"
              >
                {link.label}
              </a>
            ))}
            <Link
              to="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-foreground text-sm font-medium py-2 flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Inicio
            </Link>
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-2 text-foreground text-sm font-medium py-2"
            >
              <Globe className="w-4 h-4" />
              {language === "en" ? "Cambiar a Español" : "Switch to English"}
            </button>
            <Button onClick={onOpenDossier} className="mt-2">
              {t.header.requestDossier}
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
