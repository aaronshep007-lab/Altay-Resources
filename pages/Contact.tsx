import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

const Contact: React.FC = () => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    subject: 'Sales',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    // Simulate API call to partnerships@atayresources.com
    setTimeout(() => {
      setIsSending(false);
      setSubmitted(true);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-white">
      <div className="relative bg-brand-navy py-16 px-4 overflow-hidden">
         <div className="absolute inset-0 bg-cover bg-center opacity-20" style={{backgroundImage: 'url("https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=2070")'}}></div>
         <div className="relative z-10 max-w-7xl mx-auto text-center">
            <h1 className="text-4xl font-heading font-bold text-white">{t.contact.header.title}</h1>
            <p className="text-gray-300 mt-2 text-lg">{t.contact.header.subtitle}</p>
         </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Form */}
          <div>
            <h2 className="text-2xl font-heading font-bold text-brand-navy mb-6">{t.contact.form.title}</h2>
            
            {submitted ? (
              <div className="bg-green-50 border border-green-200 text-green-800 p-8 text-center rounded-sm animate-fade-in-up">
                <h3 className="font-bold text-xl mb-2">{t.contact.form.success_title}</h3>
                <p>{t.contact.form.success_text}</p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-sm underline text-green-700 hover:text-green-900"
                >
                  {t.contact.form.another}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">{t.contact.form.labels.name}</label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      className="w-full border border-gray-300 px-4 py-3 rounded-sm focus:outline-none focus:border-brand-bronze bg-gray-50 focus:bg-white transition-colors"
                      placeholder={t.contact.form.placeholders.name}
                      onChange={handleChange}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">{t.contact.form.labels.company}</label>
                    <input 
                      type="text" 
                      name="company"
                      required
                      className="w-full border border-gray-300 px-4 py-3 rounded-sm focus:outline-none focus:border-brand-bronze bg-gray-50 focus:bg-white transition-colors"
                      placeholder={t.contact.form.placeholders.company}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">{t.contact.form.labels.email}</label>
                  <input 
                    type="email" 
                    name="email"
                    required
                    className="w-full border border-gray-300 px-4 py-3 rounded-sm focus:outline-none focus:border-brand-bronze bg-gray-50 focus:bg-white transition-colors"
                    placeholder={t.contact.form.placeholders.email}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">{t.contact.form.labels.dept}</label>
                  <div className="relative">
                    <select 
                        name="subject"
                        className="w-full border border-gray-300 px-4 py-3 rounded-sm focus:outline-none focus:border-brand-bronze bg-gray-50 focus:bg-white transition-colors appearance-none"
                        onChange={handleChange}
                    >
                        <option value="Sales">{t.contact.form.options.sales}</option>
                        <option value="Logistics">{t.contact.form.options.logistics}</option>
                        <option value="IR">{t.contact.form.options.ir}</option>
                        <option value="HR">{t.contact.form.options.hr}</option>
                        <option value="General">{t.contact.form.options.gen}</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                        <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">{t.contact.form.labels.msg}</label>
                  <textarea 
                    name="message"
                    required
                    rows={5}
                    className="w-full border border-gray-300 px-4 py-3 rounded-sm focus:outline-none focus:border-brand-bronze bg-gray-50 focus:bg-white transition-colors"
                    placeholder={t.contact.form.placeholders.msg}
                    onChange={handleChange}
                  ></textarea>
                </div>

                <div className="text-xs text-gray-500 bg-gray-50 p-3 rounded-sm border border-gray-100">
                   Submitting this form sends your data securely to <span className="font-bold">partnerships@atayresources.com</span>
                </div>

                <button 
                  type="submit"
                  disabled={isSending}
                  className={`bg-brand-navy hover:bg-brand-charcoal text-white font-bold py-4 px-8 rounded-sm w-full transition-all flex items-center justify-center uppercase tracking-wider shadow-lg hover:shadow-xl ${isSending ? 'opacity-70 cursor-wait' : ''}`}
                >
                  <Send size={18} className="mr-2" /> {isSending ? 'Transmitting...' : t.contact.form.btn}
                </button>
              </form>
            )}
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-heading font-bold text-brand-navy mb-6">{t.contact.info.title}</h2>
              <div className="bg-brand-light p-8 rounded-sm space-y-8 border border-gray-200 shadow-sm">
                
                <div className="flex items-start group">
                  <div className="bg-brand-bronze text-white p-3 rounded-sm mr-5 shadow-md group-hover:scale-110 transition-transform">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-navy text-lg">{t.contact.info.address.title}</h4>
                    <p className="text-gray-600 whitespace-pre-line mt-1">
                      {t.contact.info.address.val}
                    </p>
                  </div>
                </div>

                <div className="flex items-start group">
                  <div className="bg-brand-bronze text-white p-3 rounded-sm mr-5 shadow-md group-hover:scale-110 transition-transform">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-navy text-lg">{t.contact.info.phone.title}</h4>
                    <p className="text-gray-600 whitespace-pre-line mt-1">
                      {t.contact.info.phone.val}
                    </p>
                  </div>
                </div>

                <div className="flex items-start group">
                  <div className="bg-brand-bronze text-white p-3 rounded-sm mr-5 shadow-md group-hover:scale-110 transition-transform">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-navy text-lg">{t.contact.info.email.title}</h4>
                    <p className="text-gray-600 whitespace-pre-line mt-1">
                      {t.contact.info.email.val}
                    </p>
                  </div>
                </div>

                <div className="flex items-start group">
                  <div className="bg-brand-charcoal text-white p-3 rounded-sm mr-5 shadow-md group-hover:scale-110 transition-transform">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-navy text-lg">{t.contact.info.hours.title}</h4>
                    <p className="text-gray-600 whitespace-pre-line mt-1">
                      {t.contact.info.hours.val}
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Simulated Map */}
            <div className="bg-gray-200 h-80 w-full rounded-sm relative overflow-hidden group shadow-lg border-2 border-white">
               <img 
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=2070" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                alt="Satellite view of industrial zone"
                loading="lazy"
               />
               <div className="absolute inset-0 bg-brand-navy/20 group-hover:bg-transparent transition-colors"></div>
               <div className="absolute inset-0 flex items-center justify-center">
                 <a 
                   href="https://maps.google.com" 
                   target="_blank" 
                   rel="noopener noreferrer"
                   className="bg-white/90 backdrop-blur-md px-6 py-3 font-bold text-brand-navy rounded-full flex items-center shadow-2xl hover:bg-brand-bronze hover:text-white transition-all transform hover:scale-105"
                 >
                   <MapPin size={18} className="mr-2 text-red-600" /> {t.contact.map}
                 </a>
               </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;