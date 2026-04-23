import React from 'react';
import { motion } from 'motion/react';
import { Phone, MapPin, Mail, Clock } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-light tracking-tight text-slate-900 sm:text-4xl">
              Agende sua consulta
            </h2>
            <p className="mt-4 text-lg text-slate-500 mb-8">
              Estamos prontos para cuidar do seu sorriso. Entre em contato conosco e agende a sua avaliação.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 flex flex-shrink-0 items-center justify-center bg-white rounded-2xl shadow-sm text-cyan-600 border border-slate-100">
                  <MapPin className="w-6 h-6" />
                </div>
                <div className="pt-1">
                  <h3 className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter mb-1">Endereço</h3>
                  <p className="text-sm font-semibold text-slate-700">Av. Paulista, 1000 - Bela Vista<br />São Paulo - SP, 01310-100</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 flex flex-shrink-0 items-center justify-center bg-white rounded-2xl shadow-sm text-cyan-600 border border-slate-100">
                  <Phone className="w-6 h-6" />
                </div>
                <div className="pt-1">
                  <h3 className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter mb-1">Telefone / WhatsApp</h3>
                  <p className="text-sm font-semibold text-slate-700">(11) 98765-4321</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 flex flex-shrink-0 items-center justify-center bg-white rounded-2xl shadow-sm text-cyan-600 border border-slate-100">
                  <Clock className="w-6 h-6" />
                </div>
                <div className="pt-1">
                  <h3 className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter mb-1">Horário de Funcionamento</h3>
                  <p className="text-sm font-semibold text-slate-700">Seg. a Sex. das 8h às 19h<br />Sábados das 8h às 13h</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-slate-50 p-8 rounded-3xl border border-slate-100 shadow-sm"
          >
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label htmlFor="name" className="block text-[10px] text-slate-400 font-bold uppercase tracking-tighter mb-2">Nome Completo</label>
                <input
                  type="text"
                  id="name"
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-600 focus:border-transparent transition-shadow text-sm text-slate-700 bg-white"
                  placeholder="Seu nome"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-[10px] text-slate-400 font-bold uppercase tracking-tighter mb-2">Telefone</label>
                <input
                  type="tel"
                  id="phone"
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-600 focus:border-transparent transition-shadow text-sm text-slate-700 bg-white"
                  placeholder="(11) 90000-0000"
                />
              </div>
              <div>
                <label htmlFor="service" className="block text-[10px] text-slate-400 font-bold uppercase tracking-tighter mb-2">Serviço de Interesse</label>
                <select id="service" className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-600 focus:border-transparent transition-shadow text-sm text-slate-700 bg-white">
                  <option>Avaliação Geral</option>
                  <option>Limpeza</option>
                  <option>Clareamento</option>
                  <option>Ortodontia</option>
                  <option>Emergência</option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full mt-4 bg-slate-900 text-white font-semibold tracking-wide text-sm py-4 rounded-full hover:bg-cyan-700 transition-colors shadow-lg shadow-slate-200"
              >
                Solicitar Agendamento
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
