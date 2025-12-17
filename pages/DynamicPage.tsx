import React from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import { useLanguage } from '../LanguageContext';
import { ChevronRight } from 'lucide-react';

const { useParams, Link } = ReactRouterDOM as any;

const DynamicPage: React.FC = () => {
  const { pageId } = useParams();
  const { t, language } = useLanguage();
  
  // Safe access to dynamic keys in translations
  // In a real app we would have more strict types, but for this mock we cast or check existence
  const pageData = (t.pages as any)[pageId || ''];

  if (!pageData) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center">
        <h1 className="text-3xl font-heading font-bold text-brand-navy mb-4">Page Under Construction</h1>
        <p className="text-gray-600 mb-8">This section is currently being updated with the latest corporate data.</p>
        <Link to="/" className="text-brand-bronze font-bold underline">Return Home</Link>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <div className="bg-brand-navy py-16 px-4">
        <div className="max-w-7xl mx-auto">
           <div className="flex items-center text-xs text-gray-400 mb-4 uppercase tracking-widest">
              <Link to="/" className="hover:text-white">Home</Link> 
              <ChevronRight size={12} className="mx-2" />
              <span className="text-brand-bronze">{pageData.title}</span>
           </div>
           <h1 className="text-3xl md:text-5xl font-heading font-bold text-white mb-2">{pageData.title}</h1>
           {pageData.subtitle && <p className="text-xl text-gray-300 font-light">{pageData.subtitle}</p>}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
           {/* Sidebar Navigation */}
           <div className="hidden lg:block">
              <div className="bg-gray-50 p-6 border-l-2 border-brand-bronze">
                 <h3 className="font-heading font-bold text-brand-navy mb-4 text-sm uppercase">Related Links</h3>
                 <ul className="space-y-3 text-sm text-gray-600">
                    <li><Link to="/about" className="hover:text-brand-bronze transition-colors">Corporate Profile</Link></li>
                    <li><Link to="/operations" className="hover:text-brand-bronze transition-colors">Operations</Link></li>
                    <li><Link to="/contact" className="hover:text-brand-bronze transition-colors">Contact Us</Link></li>
                 </ul>
              </div>
           </div>

           {/* Main Content */}
           <div className="lg:col-span-3 space-y-12">
              {pageData.sections.map((section: any, idx: number) => (
                <div key={idx} className="animate-fade-in-up" style={{ animationDelay: `${idx * 0.1}s` }}>
                   {section.heading && <h2 className="text-2xl font-heading font-bold text-brand-navy mb-4 pb-2 border-b border-gray-100">{section.heading}</h2>}
                   <p className="text-gray-700 leading-relaxed text-lg font-light whitespace-pre-line">
                     {section.content}
                   </p>
                </div>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
};

export default DynamicPage;