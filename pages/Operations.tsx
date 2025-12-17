import React from 'react';
import { FileText, Truck, Anchor, Zap } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

const Operations: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="bg-brand-light">
      <div className="relative bg-brand-navy py-24 px-4 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20 bg-cover bg-center" style={{backgroundImage: 'url("https://images.unsplash.com/photo-1504633273314-6a929fcdce77?auto=format&fit=crop&q=80&w=2000")'}}></div>
        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">{t.operations.header.title}</h1>
          <p className="text-gray-300 max-w-2xl mx-auto text-lg">
            {t.operations.header.subtitle}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Refining Process Highlight */}
        <section className="mb-20">
          <div className="bg-white p-8 shadow-lg rounded-sm border-l-8 border-brand-bronze flex flex-col md:flex-row items-center gap-10">
            <div className="flex-1">
              <h2 className="text-3xl font-heading font-bold text-brand-navy mb-6">{t.operations.refining.title}</h2>
              <p className="text-gray-600 leading-relaxed mb-8 text-lg">
                {t.operations.refining.text}
              </p>
              <div className="grid grid-cols-3 gap-8">
                 <div className="text-center p-4 bg-gray-50 rounded-sm">
                    <div className="text-brand-bronze font-bold text-3xl mb-1">92%</div>
                    <div className="text-xs text-brand-navy font-bold uppercase tracking-wider">{t.operations.refining.stats.depth}</div>
                 </div>
                 <div className="text-center p-4 bg-gray-50 rounded-sm">
                    <div className="text-brand-bronze font-bold text-3xl mb-1">Euro 5</div>
                    <div className="text-xs text-brand-navy font-bold uppercase tracking-wider">{t.operations.refining.stats.standard}</div>
                 </div>
                 <div className="text-center p-4 bg-gray-50 rounded-sm">
                    <div className="text-brand-bronze font-bold text-3xl mb-1">24/7</div>
                    <div className="text-xs text-brand-navy font-bold uppercase tracking-wider">{t.operations.refining.stats.monitor}</div>
                 </div>
              </div>
            </div>
            <div className="w-full md:w-5/12">
               <img 
                 src="https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&q=80&w=1200" 
                 alt="Industrial Laboratory Analysis" 
                 className="rounded-sm shadow-xl h-80 w-full object-cover" 
                 loading="lazy"
               />
            </div>
          </div>
        </section>

        {/* Visual Break - Operation Scale */}
        <div className="relative w-full h-[450px] mb-20 rounded-sm overflow-hidden group shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=2070" 
              alt="Refinery Infrastructure" 
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/90 via-brand-navy/40 to-transparent flex items-end justify-center pb-12">
                <div className="text-center max-w-3xl px-6">
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4 drop-shadow-lg">Operational Excellence</h2>
                    <p className="text-gray-100 text-lg drop-shadow-md">Our facilities operate with a 99.9% uptime, ensuring consistent supply for critical energy markets across Central Asia and Europe.</p>
                </div>
            </div>
        </div>

        {/* Product Specifications */}
        <section className="mb-20">
          <div className="flex items-center justify-between mb-10 border-b border-gray-300 pb-4">
             <h2 className="text-3xl font-heading font-bold text-brand-navy">{t.operations.specs.title}</h2>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Diesel Spec Card */}
            <div className="bg-white p-8 shadow-lg border-t-4 border-brand-bronze hover:-translate-y-1 transition-transform duration-300">
               <div className="flex justify-between items-start mb-6">
                 <div>
                   <h3 className="text-2xl font-bold text-brand-navy">{t.operations.specs.diesel.name}</h3>
                   <span className="inline-block mt-2 bg-brand-light text-brand-navy text-xs px-3 py-1 font-bold rounded-full border border-brand-navy/10">{t.operations.specs.diesel.tag}</span>
                 </div>
                 <div className="bg-brand-light p-3 rounded-full text-brand-bronze">
                    <Zap className="h-6 w-6" />
                 </div>
               </div>
               
               <table className="w-full text-sm text-left text-gray-600 mb-8">
                 <tbody>
                   {t.operations.specs.diesel.rows.map((row, i) => (
                    <tr key={i} className="border-b border-gray-100 last:border-0">
                      <td className="py-3 font-bold text-brand-charcoal">{row.k}</td>
                      <td className={`py-3 text-right ${i === 1 ? 'text-brand-orange font-bold' : ''}`}>{row.v}</td>
                    </tr>
                   ))}
                 </tbody>
               </table>
               <button className="w-full py-3 border border-brand-navy text-brand-navy font-bold text-sm uppercase tracking-wider hover:bg-brand-navy hover:text-white transition-colors flex items-center justify-center gap-2">
                 <FileText className="w-4 h-4" /> {t.operations.specs.download}
               </button>
            </div>

            {/* Jet Fuel Spec Card */}
            <div className="bg-white p-8 shadow-lg border-t-4 border-brand-charcoal hover:-translate-y-1 transition-transform duration-300">
               <div className="flex justify-between items-start mb-6">
                 <div>
                   <h3 className="text-2xl font-bold text-brand-navy">{t.operations.specs.jet.name}</h3>
                   <span className="inline-block mt-2 bg-brand-light text-brand-navy text-xs px-3 py-1 font-bold rounded-full border border-brand-navy/10">{t.operations.specs.jet.tag}</span>
                 </div>
                 <div className="bg-brand-light p-3 rounded-full text-brand-charcoal">
                    <Zap className="h-6 w-6" />
                 </div>
               </div>
               
               <table className="w-full text-sm text-left text-gray-600 mb-8">
                 <tbody>
                    {t.operations.specs.jet.rows.map((row, i) => (
                      <tr key={i} className="border-b border-gray-100 last:border-0">
                        <td className="py-3 font-bold text-brand-charcoal">{row.k}</td>
                        <td className="py-3 text-right">{row.v}</td>
                      </tr>
                    ))}
                 </tbody>
               </table>
               <button className="w-full py-3 border border-brand-navy text-brand-navy font-bold text-sm uppercase tracking-wider hover:bg-brand-navy hover:text-white transition-colors flex items-center justify-center gap-2">
                 <FileText className="w-4 h-4" /> {t.operations.specs.download}
               </button>
            </div>
          </div>
        </section>

        {/* Logistics */}
        <section>
          <div className="bg-brand-charcoal text-white rounded-sm overflow-hidden shadow-2xl">
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="p-12 flex flex-col justify-center">
                <h2 className="text-3xl font-heading font-bold text-brand-bronze mb-6">{t.operations.logistics.title}</h2>
                <p className="text-gray-300 mb-8 leading-relaxed text-lg">
                  {t.operations.logistics.text}
                </p>
                <div className="space-y-6">
                  <div className="flex items-center group">
                    <div className="bg-white/10 p-4 rounded-full mr-5 group-hover:bg-brand-bronze transition-colors"><Truck size={24} /></div>
                    <div>
                      <h4 className="font-bold text-lg">{t.operations.logistics.rail.title}</h4>
                      <p className="text-sm text-gray-400">{t.operations.logistics.rail.desc}</p>
                    </div>
                  </div>
                  <div className="flex items-center group">
                    <div className="bg-white/10 p-4 rounded-full mr-5 group-hover:bg-brand-bronze transition-colors"><Anchor size={24} /></div>
                    <div>
                      <h4 className="font-bold text-lg">{t.operations.logistics.port.title}</h4>
                      <p className="text-sm text-gray-400">{t.operations.logistics.port.desc}</p>
                    </div>
                  </div>
                </div>
              </div>
              <div 
                className="h-full min-h-[400px] bg-cover bg-center relative" 
                style={{backgroundImage: 'url("https://images.unsplash.com/photo-1474487548417-781cb714c223?auto=format&fit=crop&q=80&w=2070")'}}
              >
                {/* Overlay for text readability on hover or static */}
                <div className="absolute inset-0 bg-brand-navy/40 transition-colors hover:bg-brand-navy/20"></div>
                
                <div className="absolute inset-0 flex items-center justify-center">
                   <button className="bg-white/90 backdrop-blur text-brand-navy px-8 py-3 font-bold uppercase text-sm hover:bg-brand-bronze hover:text-white transition-all shadow-lg transform hover:scale-105">
                     {t.operations.logistics.map_btn}
                   </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Operations;