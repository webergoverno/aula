import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export function Hero() {
  const benefits = ['Atendimento Humanizado', 'Tecnologia de Ponta', 'Ambiente Acolhedor'];

  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-cyan-50 via-white to-white" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-50 text-cyan-700 text-xs font-bold rounded-md tracking-tighter uppercase mb-6">
              <span className="flex w-2 h-2 rounded-full bg-cyan-500"></span>
              Clínica Especializada
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-light tracking-tight text-slate-900 leading-[1.1]">
              Sorria com <span className="font-bold text-cyan-600">confiança</span>. Cuidamos de você.
            </h1>
            
            <p className="mt-6 text-lg text-slate-500 leading-relaxed max-w-md">
              Oferecemos tratamentos odontológicos de excelência em um ambiente moderno e acolhedor. Transforme sua saúde bucal conosco.
            </p>
            
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <a 
                href="#contact" 
                className="inline-flex justify-center items-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-full text-sm font-semibold tracking-wide hover:bg-cyan-700 transition-colors shadow-lg shadow-slate-200"
              >
                Agendar Consulta
                <ArrowRight className="w-5 h-5" />
              </a>
              <a 
                href="#services" 
                className="inline-flex justify-center items-center px-6 py-3 rounded-full text-sm font-semibold tracking-wide text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 transition-colors"
              >
                Conhecer Serviços
              </a>
            </div>

            <div className="mt-12 flex flex-col sm:flex-row gap-6">
              {benefits.map((benefit, i) => (
                <div key={i} className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-cyan-500" />
                  <span className="text-sm font-medium text-slate-700">{benefit}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative lg:ml-auto w-full max-w-md lg:max-w-none aspect-[4/5] lg:aspect-auto lg:h-[600px] rounded-3xl overflow-hidden"
          >
            <img 
              src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=2000&auto=format&fit=crop" 
              alt="Dentista sorrindo no consultório"
              className="absolute inset-0 w-full h-full object-cover"
            />
            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent rounded-3xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
