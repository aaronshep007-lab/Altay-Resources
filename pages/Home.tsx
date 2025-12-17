import React, { useState, useEffect } from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import { ArrowRight, Activity, Droplet, ShieldCheck, TrendingUp, ChevronRight, ChevronLeft } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

const { Link } = ReactRouterDOM as any;

const Home: React.FC = () => {
  const { t } = useLanguage();

  // Slider State
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    {
      img: "https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?auto=format&fit=crop&q=80&w=2070", // Refinery Night
      title: t.home.hero.title,
      subtitle: t.home.hero.subtitle,
      align: "center"
    },
    {
      img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=2070", // Logistics/Shipping
      title: "STRATEGIC \nLOGISTICS.",
      subtitle: "Connecting the Caspian Sea to global markets through an integrated network of rail, pipeline, and marine terminals.",
      align: "left"
    },
    {
      img: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80&w=2070", // Engineering/Worker
      title: "ENGINEERING \nEXCELLENCE.",
      subtitle: "Employing over 2,400 skilled professionals dedicated to operational safety and continuous improvement.",
      align: "right"
    },
    {
      img: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&q=80&w=2070", // Sustainable/Industry Mix
      title: "SUSTAINABLE \nFUTURE.",
      subtitle: "Investing in green technologies to reduce carbon footprint while maintaining maximum efficiency.",
      align: "center"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000); // 6 seconds per slide
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <div className="flex flex-col">
      {/* Hero Slider Section */}
      <div className="relative h-[85vh] w-full bg-brand-navy overflow-hidden group">
        
        {/* Slides */}
        {slides.map((slide, index) => (
           <div 
             key={index}
             className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
           >
              <div 
                className="absolute inset-0 bg-cover bg-center transform scale-105 transition-transform duration-[10000ms] ease-linear"
                style={{ 
                  backgroundImage: `url("${slide.img}")`,
                  transform: index === currentSlide ? 'scale(1.1)' : 'scale(1.0)' 
                }}
              ></div>
              <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/90 via-brand-navy/60 to-transparent"></div>
              
              <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center">
                <div className={`max-w-3xl space-y-6 ${slide.align === 'right' ? 'ml-auto text-right' : ''}`}>
                  <span className={`block text-brand-bronze font-heading tracking-[0.2em] uppercase font-bold text-sm opacity-0 ${index === currentSlide ? 'animate-fade-in-up' : ''}`} style={{animationDelay: '0.3s'}}>
                    {t.home.hero.eyebrow}
                  </span>
                  <h1 className={`text-5xl md:text-7xl font-heading font-bold text-white leading-tight whitespace-pre-line opacity-0 ${index === currentSlide ? 'animate-fade-in-up' : ''}`} style={{animationDelay: '0.5s'}}>
                    {slide.title}
                  </h1>
                  <p className={`text-xl text-gray-300 max-w-2xl font-light opacity-0 ${index === currentSlide ? 'animate-fade-in-up' : ''} ${slide.align === 'right' ? 'ml-auto' : ''}`} style={{animationDelay: '0.7s'}}>
                    {slide.subtitle}
                  </p>
                  <div className={`pt-8 flex flex-col sm:flex-row gap-4 opacity-0 ${index === currentSlide ? 'animate-fade-in-up' : ''} ${slide.align === 'right' ? 'justify-end' : ''}`} style={{animationDelay: '0.9s'}}>
                    <Link to="/operations" className="bg-brand-bronze hover:bg-yellow-600 text-brand-navy px-8 py-4 rounded-sm font-heading font-bold uppercase tracking-wider transition-colors text-center">
                      {t.home.hero.cta_products}
                    </Link>
                    <Link to="/investors" className="border border-white text-white hover:bg-white hover:text-brand-navy px-8 py-4 rounded-sm font-heading font-bold uppercase tracking-wider transition-colors text-center">
                      {t.home.hero.cta_investors}
                    </Link>
                  </div>
                </div>
              </div>
           </div>
        ))}

        {/* Navigation Arrows */}
        <button 
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 text-white/30 hover:text-white transition-colors bg-black/20 hover:bg-brand-bronze p-2 rounded-full hidden md:block"
        >
          <ChevronLeft size={40} />
        </button>
        <button 
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 text-white/30 hover:text-white transition-colors bg-black/20 hover:bg-brand-bronze p-2 rounded-full hidden md:block"
        >
          <ChevronRight size={40} />
        </button>

        {/* Dots */}
        <div className="absolute bottom-28 left-1/2 -translate-x-1/2 z-20 flex space-x-3">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${idx === currentSlide ? 'bg-brand-bronze w-8' : 'bg-white/50 hover:bg-white'}`}
            />
          ))}
        </div>

        {/* Ticker / Stats Bar */}
        <div className="absolute bottom-0 w-full z-20 bg-brand-navy/95 border-t border-white/10 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="flex items-center space-x-3">
                 <Activity className="text-brand-bronze" />
                 <div>
                    <div className="text-2xl font-heading font-bold text-white">{t.home.stats.capacity.val}</div>
                    <div className="text-xs text-gray-400 uppercase tracking-wider">{t.home.stats.capacity.label}</div>
                 </div>
              </div>
              <div className="flex items-center space-x-3">
                 <TrendingUp className="text-brand-bronze" />
                 <div>
                    <div className="text-2xl font-heading font-bold text-white">{t.home.stats.tax.val}</div>
                    <div className="text-xs text-gray-400 uppercase tracking-wider">{t.home.stats.tax.label}</div>
                 </div>
              </div>
              <div className="flex items-center space-x-3">
                 <ShieldCheck className="text-brand-bronze" />
                 <div>
                    <div className="text-2xl font-heading font-bold text-white">{t.home.stats.safety.val}</div>
                    <div className="text-xs text-gray-400 uppercase tracking-wider">{t.home.stats.safety.label}</div>
                 </div>
              </div>
              <div className="flex items-center space-x-3">
                 <Droplet className="text-brand-bronze" />
                 <div>
                    <div className="text-2xl font-heading font-bold text-white">{t.home.stats.standard.val}</div>
                    <div className="text-xs text-gray-400 uppercase tracking-wider">{t.home.stats.standard.label}</div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* About Brief */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-brand-bronze font-heading font-bold tracking-widest text-sm uppercase mb-2">{t.home.mission.label}</h2>
              <h3 className="text-4xl font-heading font-bold text-brand-navy mb-6">{t.home.mission.title}</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {t.home.mission.p1}
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                {t.home.mission.p2}
              </p>
              <Link to="/about" className="group inline-flex items-center font-heading font-bold text-brand-navy border-b-2 border-brand-bronze pb-1 hover:text-brand-bronze transition-colors">
                {t.home.mission.cta} <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&q=80&w=1200" 
                alt="Refinery Worker" 
                loading="lazy"
                className="w-full h-[500px] object-cover rounded-sm shadow-2xl bg-gray-200"
              />
              <div className="absolute -bottom-6 -left-6 bg-brand-navy p-8 text-white shadow-xl max-w-xs hidden md:block">
                <p className="font-heading font-bold text-2xl mb-2">{t.home.mission.img_overlay_title}</p>
                <p className="text-sm text-gray-300">{t.home.mission.img_overlay_desc}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Strategic Partners Section (NEW) */}
      <section className="py-12 bg-gray-50 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
             <h3 className="text-brand-navy font-heading font-bold uppercase tracking-widest text-sm opacity-70">{t.home.partners_title}</h3>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
             {/* Simple Text/Icon representations for mock purposes, in a real app would be SVGs */}
             <div className="flex items-center space-x-2 font-bold text-xl font-heading text-brand-navy"><div className="w-8 h-8 bg-blue-600 rounded-full"></div><span>CHEVRON</span></div>
             <div className="flex items-center space-x-2 font-bold text-xl font-heading text-brand-navy"><div className="w-8 h-8 bg-yellow-500 rounded-full"></div><span>SHELL</span></div>
             <div className="flex items-center space-x-2 font-bold text-xl font-heading text-brand-navy"><div className="w-8 h-8 bg-red-600 rounded-full"></div><span>LUKOIL</span></div>
             <div className="flex items-center space-x-2 font-bold text-xl font-heading text-brand-navy"><div className="w-8 h-8 bg-green-600 rounded-full"></div><span>ENI</span></div>
             <div className="flex items-center space-x-2 font-bold text-xl font-heading text-brand-navy"><div className="w-8 h-8 bg-red-800 rounded-full"></div><span>CNPC</span></div>
          </div>
        </div>
      </section>

      {/* Products Preview */}
      <section className="py-20 bg-brand-light border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
           <h2 className="text-brand-navy font-heading font-bold text-3xl md:text-4xl mb-12">{t.home.products.title}</h2>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { name: t.home.products.diesel.title, desc: t.home.products.diesel.desc, img: "https://images.unsplash.com/photo-1526550518335-939762a4d04a?auto=format&fit=crop&q=80&w=800" },
                { name: t.home.products.jet.title, desc: t.home.products.jet.desc, img: "https://images.unsplash.com/photo-1542296332-2e44a996aa0b?auto=format&fit=crop&q=80&w=800" },
                { name: t.home.products.gasoline.title, desc: t.home.products.gasoline.desc, img: "https://images.unsplash.com/photo-1616401784845-180882ba9ba8?auto=format&fit=crop&q=80&w=800" }
              ].map((prod, idx) => (
                <div key={idx} className="bg-white shadow-lg group hover:-translate-y-2 transition-transform duration-300">
                  <div className="h-48 overflow-hidden bg-gray-200">
                    <img src={prod.img} alt={prod.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-8 text-left">
                    <h3 className="font-heading font-bold text-xl text-brand-navy mb-3">{prod.name}</h3>
                    <p className="text-gray-600 text-sm mb-6">{prod.desc}</p>
                    <Link to="/operations" className="text-brand-bronze font-bold text-sm uppercase tracking-wider flex items-center">
                      {t.home.products.view_specs} <ChevronRight size={16} />
                    </Link>
                  </div>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-brand-charcoal text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-brand-navy/80 z-0"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-4">
           <h2 className="font-heading font-bold text-4xl mb-6">{t.home.cta_section.title}</h2>
           <p className="text-lg text-gray-300 mb-8">
             {t.home.cta_section.text}
           </p>
           <Link to="/contact" className="inline-block bg-brand-bronze hover:bg-white hover:text-brand-navy text-white px-10 py-4 font-heading font-bold uppercase tracking-widest transition-all">
             {t.home.cta_section.btn}
           </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;