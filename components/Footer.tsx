import React from 'react';
import { Sparkles, Linkedin, Twitter, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <Sparkles size={20} className="text-brand-500" />
            <span className="text-xl font-bold text-white">Experienc<span className="text-brand-500">IA</span></span>
          </div>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-brand-400 transition-colors"><Linkedin size={20} /></a>
            <a href="#" className="hover:text-brand-400 transition-colors"><Twitter size={20} /></a>
            <a href="#" className="hover:text-brand-400 transition-colors"><Mail size={20} /></a>
          </div>
        </div>
        <div className="mt-8 border-t border-slate-800 pt-8 text-center text-sm text-slate-500">
          &copy; {new Date().getFullYear()} ExperiencIA. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
};

export default Footer;