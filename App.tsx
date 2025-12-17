import React, { useState, useEffect } from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import { Menu, X, Globe, ChevronRight, Phone, Mail, MapPin, Download, ArrowRight, ChevronDown, Droplet } from 'lucide-react';
import Home from './pages/Home';
import About from './pages/About';
import Operations from './pages/Operations';
import Sustainability from './pages/Sustainability';
import Investors from './pages/Investors';
import Contact from './pages/Contact';
import DynamicPage from './pages/DynamicPage'; // New generic page handler
import { LanguageProvider, useLanguage } from './LanguageContext';
import { NavItem } from './types';

const { HashRouter, Routes, Route, Link, useLocation } = ReactRouterDOM as any;

// --- Shared Components ---

const Preloader: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 2500); // 2.5s loading time
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[100] bg-brand-navy flex flex-col items-center justify-center">
      <div className="relative">
        {/* Ripple Effect */}
        <div className="absolute inset-0 border-2 border-brand-bronze rounded-full loader-ripple"></div>
        <div className="absolute inset-0 border-2 border-brand-bronze rounded-full loader-ripple" style={{ animationDelay: '0.5s' }}></div>
        
        {/* Central Logo/Drop */}
        <div className="relative z-10 w-24 h-24 bg-brand-charcoal rounded-full flex items-center justify-center shadow-2xl border-4 border-brand-navy">
          <Droplet className="text-brand-bronze w-10 h-10 fill-current loader-drop" />
        </div>
      </div>
      
      <div className="mt-8 text-center space-y-2">
        <h1 className="text-3xl font-heading font-bold text-white tracking-widest">ALTAY</h1>
        <p className="text-brand-bronze text-xs tracking-[0.3em] uppercase animate-pulse">Initializing Resources...</p>
      </div>
    </div>
  );
};

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const { language, setLanguage, t } = useLanguage();
  const location = useLocation();

  // Mega Menu Structure
  const navStructure: NavItem[] = [
    {
      label: t.nav.corporate,
      path: '/corporate',
      children: [
        { label: t.nav.corp_about, path: '/about' },
        { label: t.nav.corp_history, path: '/page/history' },
        { label: t.nav.corp_leadership, path: '/page/leadership' },
        { label: t.nav.corp_gov, path: '/page/governance' },
        { label: t.nav.corp_ethics, path: '/page/ethics' },
        { label: t.nav.corp_careers, path: '/page/careers' },
      ]
    },
    {
      label: t.nav.operations,
      path: '/operations',
      children: [
        { label: t.nav.op_refining, path: '/operations' }, // Main Operations Page
        { label: t.nav.op_modern, path: '/page/modernization' },
        { label: t.nav.op_tech, path: '/page/technology' },
        { label: t.nav.op_lab, path: '/page/quality' },
        { label: t.nav.op_digital, path: '/page/digital' },
      ]
    },
    {
      label: t.nav.products,
      path: '/products',
      children: [
        { label: t.nav.prod_cat, path: '/operations' }, // Anchor to products
        { label: t.nav.prod_diesel, path: '/operations' },
        { label: t.nav.prod_jet, path: '/operations' },
        { label: t.nav.prod_lpg, path: '/page/lpg' },
        { label: t.nav.prod_bitumen, path: '/page/bitumen' },
        { label: t.nav.prod_sulfur, path: '/page/sulfur' },
      ]
    },
     {
      label: t.nav.logistics,
      path: '/logistics',
      children: [
        { label: t.nav.log_net, path: '/operations' },
        { label: t.nav.log_rail, path: '/page/rail' },
        { label: t.nav.log_marine, path: '/page/marine' },
        { label: t.nav.log_incoterms, path: '/page/incoterms' },
      ]
    },
    {
      label: t.nav.sustainability,
      path: '/sustainability',
      children: [
        { label: t.nav.sus_hse, path: '/page/hse' },
        { label: t.nav.sus_env, path: '/sustainability' },
        { label: t.nav.sus_social, path: '/page/social' },
        { label: t.nav.sus_carbon, path: '/page/carbon' },
      ]
    },
    {
      label: t.nav.investors,
      path: '/investors',
      children: [
        { label: t.nav.inv_fin, path: '/investors' },
        { label: t.nav.inv_share, path: '/page/shareholders' },
        { label: t.nav.inv_gov, path: '/page/disclosure' },
      ]
    },
    { label: t.nav.contact, path: '/contact' },
  ];

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
    setActiveDropdown(null);
  }, [location]);

  return (
    <nav className="fixed w-full z-50 bg-brand-navy/95 backdrop-blur-md border-b border-white/10 text-white shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center space-x-3 group">
            <div className="w-10 h-10 bg-brand-bronze flex items-center justify-center rounded-sm">
              <span className="font-heading font-bold text-brand-navy text-2xl">A</span>
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-bold text-xl tracking-widest leading-none group-hover:text-brand-bronze transition-colors">ALTAY</span>
              <span className="font-sans text-xs tracking-[0.2em] text-gray-300">RESOURCES</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          {/* Added pl-16 for gap between logo and menu */}
          <div className="hidden xl:flex items-center space-x-6 pl-16">
            {navStructure.map((item) => (
              <div 
                key={item.label} 
                className="relative group"
                onMouseEnter={() => setActiveDropdown(item.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  to={item.path}
                  className={`flex items-center font-heading text-xs uppercase tracking-wider hover:text-brand-bronze transition-colors py-8 ${location.pathname.startsWith(item.path) ? 'text-brand-bronze' : 'text-gray-200'}`}
                >
                  {item.label}
                  {item.children && <ChevronDown size={12} className="ml-1" />}
                </Link>
                
                {/* Dropdown */}
                {item.children && activeDropdown === item.label && (
                  <div className="absolute top-full left-0 w-56 bg-brand-navy border-t-2 border-brand-bronze shadow-2xl py-2">
                    {item.children.map((child) => (
                       <Link
                         key={child.label}
                         to={child.path}
                         className="block px-4 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
                       >
                         {child.label}
                       </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            
            {/* Language Toggle */}
            <div className="flex items-center space-x-1 border-l border-gray-600 pl-4 ml-2">
              <Globe size={16} className="text-brand-bronze" />
              <button onClick={() => setLanguage('EN')} className={`text-xs font-bold ${language === 'EN' ? 'text-white' : 'text-gray-500'}`}>EN</button>
              <span className="text-gray-600">|</span>
              <button onClick={() => setLanguage('RU')} className={`text-xs font-bold ${language === 'RU' ? 'text-white' : 'text-gray-500'}`}>RU</button>
              <span className="text-gray-600">|</span>
              <button onClick={() => setLanguage('KZ')} className={`text-xs font-bold ${language === 'KZ' ? 'text-white' : 'text-gray-500'}`}>KZ</button>
            </div>

            <Link to="/contact" className="bg-brand-bronze hover:bg-yellow-600 text-brand-navy px-4 py-2 rounded-sm font-heading font-bold text-xs uppercase tracking-wide transition-colors whitespace-nowrap">
              {t.nav.partner}
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="xl:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-200 hover:text-white p-2">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="xl:hidden bg-brand-navy border-t border-gray-800 max-h-[80vh] overflow-y-auto">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navStructure.map((item) => (
              <div key={item.label}>
                <Link
                  to={item.path}
                  className="block px-3 py-3 text-base font-heading font-bold text-white hover:bg-brand-charcoal"
                >
                  {item.label}
                </Link>
                {item.children && (
                  <div className="pl-6 space-y-1 bg-black/20 pb-2">
                    {item.children.map(child => (
                      <Link key={child.label} to={child.path} className="block py-2 text-sm text-gray-400 hover:text-brand-bronze">
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            
            <div className="mt-4 pt-4 border-t border-gray-700 px-3 flex items-center space-x-4">
               <span className="text-brand-bronze font-bold">{t.nav.lang}:</span>
               <div className="flex space-x-2 text-white">
                  <button onClick={() => setLanguage('EN')} className={language === 'EN' ? 'text-brand-bronze font-bold' : ''}>EN</button>
                  <button onClick={() => setLanguage('RU')} className={language === 'RU' ? 'text-brand-bronze font-bold' : ''}>RU</button>
                  <button onClick={() => setLanguage('KZ')} className={language === 'KZ' ? 'text-brand-bronze font-bold' : ''}>KZ</button>
               </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

const Footer: React.FC = () => {
  const { t } = useLanguage();
  
  return (
    <footer className="bg-brand-navy text-white pt-16 pb-8 border-t-4 border-brand-bronze">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          {/* Brand */}
          <div className="space-y-4">
             <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-brand-bronze flex items-center justify-center rounded-sm">
                <span className="font-heading font-bold text-brand-navy text-xl">A</span>
              </div>
              <span className="font-heading font-bold text-lg tracking-widest">ALTAY RESOURCES</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              {t.footer.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-4 text-brand-bronze">{t.footer.quickLinks}</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link to="/about" className="hover:text-white transition-colors">{t.nav.corporate}</Link></li>
              <li><Link to="/operations" className="hover:text-white transition-colors">{t.nav.operations}</Link></li>
              <li><Link to="/sustainability" className="hover:text-white transition-colors">{t.nav.sustainability}</Link></li>
              <li><Link to="/investors" className="hover:text-white transition-colors">{t.nav.investors}</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">{t.nav.contact}</Link></li>
            </ul>
          </div>

          {/* Contact Short */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-4 text-brand-bronze">{t.footer.headquarters}</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="mt-1 flex-shrink-0" />
                <span className="whitespace-pre-line">{t.footer.address_loc}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} />
                <span>+7 (712) 555-0199</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} />
                <span>partnerships@atayresources.com</span>
              </li>
            </ul>
          </div>

          {/* Certification */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-4 text-brand-bronze">{t.footer.certifications}</h3>
            <div className="flex gap-4 opacity-70">
              <div className="border border-white/30 p-2 text-xs text-center w-16">ISO 9001</div>
              <div className="border border-white/30 p-2 text-xs text-center w-16">ISO 14001</div>
              <div className="border border-white/30 p-2 text-xs text-center w-16">OHSAS 18001</div>
            </div>
            <div className="mt-6">
              <button className="text-sm text-brand-bronze hover:text-white flex items-center space-x-2 transition-colors">
                <Download size={16} />
                <span>{t.footer.downloadBrochure}</span>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>© {new Date().getFullYear()} {t.footer.rights}</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">{t.footer.privacy}</a>
            <a href="#" className="hover:text-white">{t.footer.terms}</a>
            <a href="#" className="hover:text-white">{t.footer.sitemap}</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }, [pathname]);
  return null;
}

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);

  return (
    <LanguageProvider>
      {loading ? (
        <Preloader onComplete={() => setLoading(false)} />
      ) : (
        <HashRouter>
          <ScrollToTop />
          <div className="flex flex-col min-h-screen font-sans bg-brand-light text-brand-charcoal selection:bg-brand-bronze selection:text-white">
            <Navbar />
            <main className="flex-grow pt-20 animate-fade-in-up">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/corporate" element={<About />} />
                <Route path="/operations" element={<Operations />} />
                <Route path="/products" element={<Operations />} />
                <Route path="/logistics" element={<Operations />} />
                <Route path="/sustainability" element={<Sustainability />} />
                <Route path="/investors" element={<Investors />} />
                <Route path="/contact" element={<Contact />} />
                {/* Dynamic Route Handler for the long-tail pages */}
                <Route path="/page/:pageId" element={<DynamicPage />} />
              </Routes>
            </main>
            <div className="animate-fade-in-up">
              <Footer />
            </div>
          </div>
        </HashRouter>
      )}
    </LanguageProvider>
  );
};

export default App;