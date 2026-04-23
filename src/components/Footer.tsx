import React from 'react';
import { Stethoscope, Facebook, Instagram, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-100 text-slate-500 py-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8 text-sm">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4 text-slate-900">
              <div className="w-10 h-10 bg-cyan-600 rounded-lg flex items-center justify-center">
                <Stethoscope className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900 underline-offset-4">Odonto<span className="text-cyan-600">Prime</span></span>
            </div>
            <p className="mb-4 max-w-sm leading-relaxed text-slate-500">
              Transformando sorrisos com excelência, tecnologia e atendimento humanizado. A sua saúde bucal é a nossa prioridade.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="#" className="text-slate-400 hover:text-cyan-600 transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="text-slate-400 hover:text-cyan-600 transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="text-slate-400 hover:text-cyan-600 transition-colors"><Twitter className="w-5 h-5" /></a>
            </div>
          </div>
          
          <div>
            <h4 className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter mb-4">Links Rápidos</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="text-sm font-semibold text-slate-700 hover:text-cyan-600 transition-colors">Início</a></li>
              <li><a href="#services" className="text-sm font-semibold text-slate-700 hover:text-cyan-600 transition-colors">Serviços</a></li>
              <li><a href="#about" className="text-sm font-semibold text-slate-700 hover:text-cyan-600 transition-colors">Sobre Nós</a></li>
              <li><a href="#contact" className="text-sm font-semibold text-slate-700 hover:text-cyan-600 transition-colors">Contato</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter mb-4">Serviços</h4>
            <ul className="space-y-3">
              <li><a href="#services" className="text-sm font-semibold text-slate-700 hover:text-cyan-600 transition-colors">Limpeza</a></li>
              <li><a href="#services" className="text-sm font-semibold text-slate-700 hover:text-cyan-600 transition-colors">Clareamento</a></li>
              <li><a href="#services" className="text-sm font-semibold text-slate-700 hover:text-cyan-600 transition-colors">Ortodontia</a></li>
              <li><a href="#services" className="text-sm font-semibold text-slate-700 hover:text-cyan-600 transition-colors">Implantes</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-200 pt-8 mt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] font-bold uppercase tracking-tighter text-slate-400">
          <p>© {new Date().getFullYear()} OdontoPrime Clínica Odontológica. Todos os direitos reservados.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-cyan-600 transition-colors">Termos de Uso</a>
            <a href="#" className="hover:text-cyan-600 transition-colors">Política de Privacidade</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
