import React from 'react';
import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    content: "Melhor experiência odontológica que já tive. A equipe é super atenciosa e o ambiente te deixa muito tranquilo.",
    author: "Mariana Silva",
    role: "Paciente",
  },
  {
    content: "O tratamento de implante foi perfeitamente executado. Recuperar meu sorriso com essa equipe não tem preço.",
    author: "Roberto Mendes",
    role: "Paciente",
  },
  {
    content: "Fiz clareamento e fiquei muito satisfeita. Explicaram todo o processo com clareza. Recomendo muito!",
    author: "Juliana Costa",
    role: "Paciente",
  },
];

export function Testimonials() {
  return (
    <section className="py-24 bg-slate-50 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-light tracking-tight text-slate-900 sm:text-4xl"
          >
            O que nossos pacientes dizem
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm flex flex-col justify-between"
            >
              <div>
                <Quote className="w-8 h-8 text-cyan-200 mb-6 opacity-30" />
                <p className="text-sm text-slate-500 mb-6 leading-relaxed">"{testimonial.content}"</p>
              </div>
              <div>
                <p className="font-bold text-slate-900">{testimonial.author}</p>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter mt-1">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
