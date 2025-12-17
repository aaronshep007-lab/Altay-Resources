import React from 'react';
import { Target, Users, Globe, Award, Camera } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

const About: React.FC = () => {
  const { t } = useLanguage();

  const galleryImages = [
    "https://images.unsplash.com/photo-1563251214-72a0f823158c?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1535581652167-3d6b98c0d993?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1565514020125-99d799d5402c?auto=format&fit=crop&q=80&w=800"
  ];

  return (
    <div className="bg-white">
      {/* Header */}
      <div className="bg-brand-navy py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">{t.about.header.title}</h1>
          <p className="text-brand-bronze text-lg font-light tracking-wide">{t.about.header.subtitle}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="text-2xl font-heading font-bold text-brand-navy mb-4">{t.about.main.legacy_title}</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                {t.about.main.p1}
              </p>
              <p className="text-gray-600 leading-relaxed">
                {t.about.main.p2}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              <div className="bg-brand-light p-6 border-l-4 border-brand-bronze">
                <h3 className="font-heading font-bold text-brand-navy mb-2 flex items-center"><Target className="w-5 h-5 mr-2" /> {t.about.main.mission_title}</h3>
                <p className="text-sm text-gray-600">{t.about.main.mission_text}</p>
              </div>
              <div className="bg-brand-light p-6 border-l-4 border-brand-navy">
                <h3 className="font-heading font-bold text-brand-navy mb-2 flex items-center"><Globe className="w-5 h-5 mr-2" /> {t.about.main.vision_title}</h3>
                <p className="text-sm text-gray-600">{t.about.main.vision_text}</p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-heading font-bold text-brand-navy mb-6 mt-4">{t.about.main.values_title}</h2>
              <ul className="space-y-4">
                {[
                  t.about.main.val1,
                  t.about.main.val2,
                  t.about.main.val3
                ].map((val, idx) => (
                  <li key={idx} className="flex items-start">
                    <div className="bg-brand-navy text-white p-2 rounded-full mr-4 mt-1">
                      <Award size={16} />
                    </div>
                    <div>
                      <h4 className="font-bold text-brand-navy">{val.title}</h4>
                      <p className="text-sm text-gray-600">{val.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sidebar / Stats */}
          <div className="space-y-8">
             <div className="bg-brand-charcoal text-white p-8 rounded-sm shadow-xl">
               <h3 className="font-heading font-bold text-xl mb-6 text-brand-bronze">{t.about.sidebar.key_figures}</h3>
               <div className="space-y-6">
                 <div>
                   <div className="text-3xl font-bold">2,400+</div>
                   <div className="text-xs text-gray-400 uppercase">{t.about.sidebar.employees}</div>
                 </div>
                 <div className="w-full h-px bg-white/10"></div>
                 <div>
                   <div className="text-3xl font-bold">4.5M</div>
                   <div className="text-xs text-gray-400 uppercase">{t.about.sidebar.capacity}</div>
                 </div>
                 <div className="w-full h-px bg-white/10"></div>
                 <div>
                   <div className="text-3xl font-bold">12</div>
                   <div className="text-xs text-gray-400 uppercase">{t.about.sidebar.markets}</div>
                 </div>
               </div>
             </div>

             <div className="bg-gray-100 p-8 border border-gray-200">
               <h3 className="font-heading font-bold text-xl mb-4 text-brand-navy">{t.about.sidebar.leadership}</h3>
               <p className="text-sm text-gray-600 mb-6">
                 {t.about.sidebar.leadership_text}
               </p>
               <button className="text-brand-navy font-bold text-sm border-b border-brand-navy pb-1 hover:text-brand-bronze hover:border-brand-bronze transition-colors">
                 {t.about.sidebar.view_board}
               </button>
             </div>
          </div>
        </div>

        {/* Facility Gallery */}
        <div className="mt-24">
          <div className="flex items-center space-x-2 mb-8">
             <Camera className="text-brand-bronze" />
             <h2 className="text-2xl font-heading font-bold text-brand-navy">Industrial Complex Gallery</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
             {galleryImages.map((src, i) => (
                <div key={i} className="group relative overflow-hidden rounded-sm h-64 shadow-md bg-gray-200">
                   <img 
                      src={src} 
                      alt={`Facility ${i}`} 
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                    />
                    <div className="absolute inset-0 bg-brand-navy/0 group-hover:bg-brand-navy/20 transition-colors duration-300"></div>
                </div>
             ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;