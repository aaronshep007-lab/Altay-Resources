import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Download, Phone } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

const data = [
  { year: '2019', output: 3.2, revenue: 1.1 },
  { year: '2020', output: 3.5, revenue: 1.3 },
  { year: '2021', output: 3.8, revenue: 1.5 },
  { year: '2022', output: 4.2, revenue: 1.8 },
  { year: '2023', output: 4.5, revenue: 2.1 },
];

const Investors: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="bg-brand-light">
      <div className="relative bg-brand-navy py-20 px-4 overflow-hidden">
         {/* Background */}
         <div 
            className="absolute inset-0 bg-cover bg-center opacity-30"
            style={{backgroundImage: 'url("https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2070")'}} // Corporate skyscraper/finance feel
         ></div>
         <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/80 to-transparent"></div>

         <div className="relative z-10 max-w-7xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-2">{t.investors.header.title}</h1>
            <p className="text-brand-bronze text-lg">Financial Performance & Shareholder Information</p>
         </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-12">
            
            <div className="bg-white p-8 shadow-sm rounded-sm border border-gray-100">
              <h2 className="text-2xl font-heading font-bold text-brand-navy mb-8">{t.investors.chart.title}</h2>
              <div className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                    <XAxis dataKey="year" stroke="#9ca3af" tickLine={false} axisLine={false} dy={10} />
                    <YAxis stroke="#9ca3af" tickLine={false} axisLine={false} dx={-10} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                      itemStyle={{ color: '#001F3F' }}
                      cursor={{ fill: '#f3f4f6' }}
                    />
                    <Legend wrapperStyle={{ paddingTop: '20px' }} />
                    <Bar dataKey="output" name={t.investors.chart.output} fill="#001F3F" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="revenue" name={t.investors.chart.revenue} fill="#B8860B" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <p className="mt-8 text-xs text-gray-500 italic text-center border-t border-gray-100 pt-4">
                {t.investors.chart.footnote}
              </p>
            </div>

            <div className="bg-white p-8 shadow-sm rounded-sm border-l-4 border-brand-navy">
              <h2 className="text-xl font-heading font-bold text-brand-navy mb-4">{t.investors.case.title}</h2>
              <div className="space-y-4">
                 <p className="text-gray-600 text-sm leading-relaxed">
                   {t.investors.case.p1}
                 </p>
                 <p className="text-gray-600 text-sm leading-relaxed">
                   {t.investors.case.p2}
                 </p>
              </div>
            </div>

          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            
            <div className="bg-brand-charcoal text-white p-8 rounded-sm shadow-xl">
               <h3 className="font-bold text-xl mb-6 text-brand-bronze">{t.investors.docs.title}</h3>
               <ul className="space-y-4">
                 <li>
                   <a href="#" className="flex items-center p-4 bg-white/5 hover:bg-white/10 transition-colors rounded-sm border border-white/5 hover:border-brand-bronze/50 group">
                     <Download size={24} className="mr-4 text-brand-bronze group-hover:scale-110 transition-transform" />
                     <div>
                       <div className="font-bold text-sm group-hover:text-brand-bronze transition-colors">{t.investors.docs.r1}</div>
                       <div className="text-xs text-gray-400 mt-1">PDF, 4.5 MB</div>
                     </div>
                   </a>
                 </li>
                 <li>
                   <a href="#" className="flex items-center p-4 bg-white/5 hover:bg-white/10 transition-colors rounded-sm border border-white/5 hover:border-brand-bronze/50 group">
                     <Download size={24} className="mr-4 text-brand-bronze group-hover:scale-110 transition-transform" />
                     <div>
                       <div className="font-bold text-sm group-hover:text-brand-bronze transition-colors">{t.investors.docs.r2}</div>
                       <div className="text-xs text-gray-400 mt-1">PDF, 2.1 MB</div>
                     </div>
                   </a>
                 </li>
                 <li>
                   <a href="#" className="flex items-center p-4 bg-white/5 hover:bg-white/10 transition-colors rounded-sm border border-white/5 hover:border-brand-bronze/50 group">
                     <Download size={24} className="mr-4 text-brand-bronze group-hover:scale-110 transition-transform" />
                     <div>
                       <div className="font-bold text-sm group-hover:text-brand-bronze transition-colors">{t.investors.docs.r3}</div>
                       <div className="text-xs text-gray-400 mt-1">PDF, 1.8 MB</div>
                     </div>
                   </a>
                 </li>
               </ul>
            </div>

            <div className="bg-white border-2 border-brand-bronze/20 p-8 rounded-sm">
              <h3 className="font-bold text-lg text-brand-navy mb-2">{t.investors.contact.title}</h3>
              <p className="text-sm text-gray-600 mb-6 leading-relaxed">
                {t.investors.contact.text}
              </p>
              <a href="tel:+77125550199" className="flex items-center justify-center bg-brand-navy text-white font-bold py-3 px-4 rounded-sm hover:bg-brand-bronze transition-colors">
                 <Phone size={18} className="mr-2" />
                 +7 (712) 555-0199
              </a>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Investors;