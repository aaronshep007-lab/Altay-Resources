import React from 'react';
import { Shield, Leaf, Heart, CheckCircle } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

const Sustainability: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="bg-white">
      {/* Header */}
      <div className="relative bg-brand-charcoal py-24 px-4 overflow-hidden">
        {/* Background Image */}
        <div 
            className="absolute inset-0 bg-cover bg-center z-0 opacity-40"
            style={{backgroundImage: 'url("https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&q=80&w=2070")'}}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/90 to-brand-navy/70 z-0"></div>
        
        <div className="max-w-7xl mx-auto relative z-10 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">{t.sustainability.header.title}</h1>
          <p className="text-brand-bronze text-xl font-light tracking-wide">{t.sustainability.header.subtitle}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Intro Text */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-xl text-gray-600 leading-relaxed font-light">
            {t.sustainability.intro}
          </p>
        </div>

        {/* Three Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          
          <div className="bg-brand-light p-8 rounded-sm text-center hover:shadow-xl transition-shadow border-t-4 border-brand-orange group">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-full text-brand-orange mb-6 shadow-sm group-hover:scale-110 transition-transform">
              <Shield size={32} />
            </div>
            <h3 className="text-xl font-heading font-bold text-brand-navy mb-4">{t.sustainability.pillars.safety.title}</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              {t.sustainability.pillars.safety.desc}
            </p>
          </div>

          <div className="bg-brand-light p-8 rounded-sm text-center hover:shadow-xl transition-shadow border-t-4 border-green-600 group">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-full text-green-600 mb-6 shadow-sm group-hover:scale-110 transition-transform">
              <Leaf size={32} />
            </div>
            <h3 className="text-xl font-heading font-bold text-brand-navy mb-4">{t.sustainability.pillars.env.title}</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              {t.sustainability.pillars.env.desc}
            </p>
          </div>

          <div className="bg-brand-light p-8 rounded-sm text-center hover:shadow-xl transition-shadow border-t-4 border-blue-500 group">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-full text-blue-500 mb-6 shadow-sm group-hover:scale-110 transition-transform">
              <Heart size={32} />
            </div>
            <h3 className="text-xl font-heading font-bold text-brand-navy mb-4">{t.sustainability.pillars.social.title}</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              {t.sustainability.pillars.social.desc}
            </p>
          </div>

        </div>

        {/* Certifications Block */}
        <div className="relative bg-brand-navy text-white p-12 rounded-sm overflow-hidden">
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-left">
              <h2 className="text-2xl font-heading font-bold mb-2">{t.sustainability.compliance.title}</h2>
              <p className="text-gray-400 text-sm max-w-md">{t.sustainability.compliance.subtitle}</p>
            </div>
            <div className="flex flex-wrap gap-4 justify-center">
               <div className="flex items-center space-x-3 bg-white/10 px-6 py-3 rounded-sm border border-white/5 hover:bg-white/20 transition-colors cursor-default">
                 <CheckCircle size={20} className="text-brand-bronze" />
                 <span className="font-bold tracking-wide">ISO 9001:2015</span>
               </div>
               <div className="flex items-center space-x-3 bg-white/10 px-6 py-3 rounded-sm border border-white/5 hover:bg-white/20 transition-colors cursor-default">
                 <CheckCircle size={20} className="text-brand-bronze" />
                 <span className="font-bold tracking-wide">ISO 14001:2015</span>
               </div>
               <div className="flex items-center space-x-3 bg-white/10 px-6 py-3 rounded-sm border border-white/5 hover:bg-white/20 transition-colors cursor-default">
                 <CheckCircle size={20} className="text-brand-bronze" />
                 <span className="font-bold tracking-wide">OHSAS 18001</span>
               </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Sustainability;