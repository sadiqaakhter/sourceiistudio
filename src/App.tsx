/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import Home from './components/Home';
import { BOOK_PROJECTS, AUTHOR_GUIDE_PATH } from './projectContent';
import ExploreStudio from './components/ExploreStudio';
import PageMetadata from './components/PageMetadata';
import ScrollToTop from './components/ScrollToTop';


import { useState, useEffect, lazy, Suspense, type ComponentType } from 'react';
import { Menu, X } from 'lucide-react';

function routeComponent<Props extends object>(load: () => Promise<{default: ComponentType<Props>}>) {
  let Ready: ComponentType<Props> | undefined;
  let pending: ReturnType<typeof load> | undefined;
  const preload = () => pending ??= load().then(module => { Ready = module.default; return module; });
  const Lazy = lazy(preload);
  return Object.assign((props: Props) => {
    const Component = Ready ?? Lazy;
    return <Component {...props} />;
  }, { preload });
}

const Portfolio = routeComponent(() => import('./components/Portfolio'));
const Services = routeComponent(() => import('./components/Services'));
const About = routeComponent(() => import('./components/About'));
const BookProject = routeComponent(() => import('./components/BookProject'));
const Automation = routeComponent(() => import('./components/Automation'));
const ColoringBooks = routeComponent(() => import('./components/ColoringBooks'));
const AuthorGuide = routeComponent(() => import('./components/AuthorGuide'));
const Contact = routeComponent(() => import('./components/Contact'));

export async function preloadEntryRoute(pathname: string) {
  const path = pathname.replace(/\/$/, '');
  switch (path) {
    case '/portfolio': return Portfolio.preload();
    case '/services': return Services.preload();
    case '/about': return About.preload();
    case '/ai-automation': return Automation.preload();
    case '/coloring-books': return ColoringBooks.preload();
    case '/contact': return Contact.preload();
    case AUTHOR_GUIDE_PATH: return AuthorGuide.preload();
    default: if (BOOK_PROJECTS.some(book => book.path === path)) return BookProject.preload();
  }
}

function NotFound() {
  return <section className="min-h-screen px-6 pt-40 text-center">
    <h1 className="text-4xl font-bold mb-6">Page not found</h1>
    <p className="mb-6">Explore our illustration portfolio or tell us about your book.</p>
    <Link to="/" className="underline mr-6">Home</Link>
    <Link to="/portfolio" className="underline">Portfolio</Link>
  </section>;
}

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'About', to: '/about' },
  { label: 'AI Automation', to: '/ai-automation' },
  { label: 'Shop', to: '/coloring-books' },
  { label: 'Contact', to: '/contact' },
];

function Navbar() {
  const location = useLocation();
  const currentPath = location.pathname.replace(/\/$/, '') || '/';
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menu on route change
  useEffect(() => setMenuOpen(false), [location.pathname]);

  return (
    <>
      {/* Floating Glassmorphism Navbar */}
      <nav



        className={`studio-topnav fixed top-4 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-6xl px-5 py-3 flex justify-between items-center rounded-2xl transition-all duration-300 ${
          scrolled
            ? 'bg-studio-bg/75 backdrop-blur-2xl border border-white/20 shadow-[0_8px_32px_rgba(44,36,33,0.10)]'
            : 'bg-studio-bg/55 backdrop-blur-xl border border-studio-ink/8 shadow-[0_4px_24px_rgba(44,36,33,0.06)]'
        }`}
      >
        {/* Logo */}
        <Link
          to="/"
          className="text-xl font-bold tracking-tighter uppercase group text-studio-ink flex items-center shrink-0"
        >
          <span className="group-hover:tracking-widest transition-all duration-500">
            Source <span className="text-studio-accent">II</span> Studio
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = currentPath === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                aria-current={isActive ? 'page' : undefined}
                className={`relative px-2.5 xl:px-3.5 py-1.5 text-[13px] xl:text-[15px] font-mono font-bold uppercase tracking-wide xl:tracking-widest whitespace-nowrap transition-colors duration-200 rounded-lg ${
                  isActive
                    ? 'text-studio-accent'
                    : 'text-studio-ink/60 hover:text-studio-accent hover:bg-studio-accent/5'
                }`}
              >
                {isActive && (
                  <span

                    className="absolute inset-0 bg-studio-accent/8 rounded-lg"

                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </Link>
            );
          })}
        </div>

        {/* Start your book CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className="nav-enquiry px-5 py-2 bg-studio-accent text-white text-[11px] font-bold uppercase tracking-wider rounded-xl hover:bg-studio-ink transition-colors duration-300 shadow-[0_2px_12px_rgba(26,147,145,0.25)]"
          >
            Start your book
          </Link>
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="lg:hidden p-2 rounded-lg text-studio-ink/70 hover:text-studio-accent hover:bg-studio-accent/8 transition-colors"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}

        {menuOpen && (
          <div




            className="lg:hidden fixed top-[5rem] left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-sm bg-studio-bg/90 backdrop-blur-2xl border border-white/20 shadow-[0_16px_48px_rgba(44,36,33,0.12)] rounded-2xl p-4 flex flex-col gap-1"
          >
            {NAV_LINKS.map((link) => {
              const isActive = currentPath === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                aria-current={isActive ? 'page' : undefined}
                  className={`px-4 py-3 text-[15px] font-mono font-bold uppercase tracking-widest rounded-xl transition-colors ${
                    isActive
                      ? 'text-studio-accent bg-studio-accent/8'
                      : 'text-studio-ink/70 hover:text-studio-accent hover:bg-studio-accent/5'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        )}

    </>
  );
}

export default function App() {

  return (
    <Router>
      <PageMetadata />
      <ScrollToTop />
      <div className="relative min-h-screen bg-studio-bg text-studio-ink selection:bg-studio-accent selection:text-studio-bg">
        {/* Global Background Elements */}
        

        {/* Custom Animated Cursor */}
        


        {/* Floating Glassmorphism Navigation */}
        <Navbar />

        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-0 focus:left-0 focus:z-50 focus:bg-white focus:p-4">Skip to content</a>
        <main id="main-content">
          <Suspense fallback={<p role="status" className="min-h-screen px-6 pt-40 text-center">Loading page…</p>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/ai-automation" element={<Automation />} />
            <Route path="/coloring-books" element={<ColoringBooks />} />
            <Route path="/contact" element={<Contact />} />
            {BOOK_PROJECTS.map(book => <Route key={book.path} path={book.path} element={<BookProject path={book.path} />} />)}
            <Route path={AUTHOR_GUIDE_PATH} element={<AuthorGuide />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          </Suspense>
          <ExploreStudio />
        </main>
      </div>
    </Router>
  );
}


