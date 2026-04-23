import React from 'react';
import { motion } from 'motion/react';
import { Shield, Sparkles, Smile, HeartPulse } from 'lucide-react';

const services = [
  {
    title: 'Limpeza e Prevenção',
    description: 'Manutenção da saúde bucal com profilaxia profissional, removendo placa e tártaro.',
    icon: Shield,
  },
  {
    title: 'Clareamento Dental',
    description: 'Tratamentos seguros e eficazes para um sorriso mais branco e iluminado.',
    icon: Sparkles,
  },
  {
    title: 'Ortodontia',
    description: 'Aparelhos estéticos e alinhadores invisíveis para corrigir a posição dos dentes.',
    icon: Smile,
  },
  {
    title: 'Implantes',
    description: 'Soluções definitivas e estéticas para reposição de dentes perdidos.',
    icon: HeartPulse,
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-light tracking-tight text-slate-900 sm:text-4xl"
          >
            Nossas Especialidades
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-lg text-slate-500"
          >
            Oferecemos um atendimento completo e humanizado para garantir que seu sorriso esteja sempre saudável.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const isHighlighted = index === 1;
            return (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`p-6 rounded-3xl space-y-3 ${
                isHighlighted 
                  ? 'bg-cyan-600 text-white shadow-xl shadow-cyan-100' 
                  : 'bg-slate-50 border border-slate-100'
              }`}
            >
              <div className={`w-12 h-12 flex items-center justify-center rounded-2xl mb-4 ${
                isHighlighted ? 'bg-cyan-500 text-white' : 'bg-white shadow-sm text-cyan-600'
              }`}>
                <service.icon className="w-6 h-6" />
              </div>
              <h3 className={`font-bold ${isHighlighted ? 'text-white' : 'text-slate-900'}`}>
                {service.title}
              </h3>
              <p className={`text-xs sm:text-sm ${isHighlighted ? 'text-cyan-100' : 'text-slate-500'}`}>
                {service.description}
              </p>
            </motion.div>
          )})}
        </div>
      </div>
    </section>
  );
}
