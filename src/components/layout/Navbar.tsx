import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { siteConfig } from '../../config/site';
import { Menu, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const isActive = (path: string) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        isScrolled
          ? 'bg-background-surface/95 backdrop-blur-md border-b border-border'
          : 'bg-background/85 backdrop-blur-sm border-b border-border/60'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand */}
          <Link
            to="/"
            className="flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue rounded-md py-1"
          >
            <img
              src={`${import.meta.env.BASE_URL}logo.png`}
              alt="Stellar Alignment"
              className="w-7 h-7 object-contain"
            />
            <span className="font-display font-semibold text-lg tracking-tight text-ink-primary">
              Stellar Alignment
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Primary">
            {siteConfig.navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`text-sm transition-colors py-1 border-b-2 ${
                    active
                      ? 'text-ink-primary font-medium border-accent-blue'
                      : 'text-ink-secondary hover:text-ink-primary border-transparent'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right External Links */}
          <div className="hidden md:flex items-center gap-5 text-sm">
            <a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-secondary hover:text-ink-primary transition-colors"
            >
              GitHub
            </a>
            <a
              href={siteConfig.huggingFaceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-secondary hover:text-ink-primary transition-colors"
            >
              Hugging Face
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-md text-ink-secondary hover:text-ink-primary hover:bg-background-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-background-surface border-b border-border px-5 py-5 space-y-4">
          <nav className="flex flex-col space-y-1" aria-label="Mobile">
            {siteConfig.navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`px-3 py-2 rounded-md text-sm transition-colors ${
                    active
                      ? 'bg-background-deep text-ink-primary font-medium'
                      : 'text-ink-secondary hover:text-ink-primary hover:bg-background-deep/60'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="pt-3 border-t border-border flex items-center gap-5 px-3 text-sm">
            <a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-secondary hover:text-ink-primary"
            >
              GitHub
            </a>
            <a
              href={siteConfig.huggingFaceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-secondary hover:text-ink-primary"
            >
              Hugging Face
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
