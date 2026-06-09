import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { MapPin, Phone, MessageCircle, Clock } from 'lucide-react';

export default function ContatoPage() {
  return (
    <div className="min-h-screen bg-brand-black text-white flex flex-col">
      <Header />

      <main className="flex-grow max-w-7xl mx-auto px-4 py-16 w-full">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
            FALE <span className="text-brand-red">CONOSCO</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Dúvidas sobre modelos, orçamentos personalizados ou agendamentos? Nossa equipe está pronta para te atender.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Informações de Contato */}
          <div className="space-y-8">
            <div className="bg-brand-darkGray border border-brand-lightGray p-6 rounded-xl flex items-start gap-4">
              <div className="bg-brand-lightGray p-3 rounded-lg text-brand-red"><Phone size={24} /></div>
              <div>
                <h3 className="font-bold text-lg">Telefone Comercial</h3>
                <p className="text-gray-400 mt-1">Fixo: (14) 3243-7907</p>
              </div>
            </div>

            <div className="bg-brand-darkGray border border-brand-lightGray p-6 rounded-xl flex items-start gap-4">
              <div className="bg-[#25D366]/10 p-3 rounded-lg text-[#25D366]"><MessageCircle size={24} /></div>
              <div>
                <h3 className="font-bold text-lg">WhatsApp (Orçamentos e Dúvidas)</h3>
                <p className="text-gray-400 mt-1">(14) 99789-9952</p>
                <p className="text-[11px] text-gray-500 mt-1">Clique para iniciar uma conversa direta.</p>
              </div>
            </div>

            <div className="bg-brand-darkGray border border-brand-lightGray p-6 rounded-xl flex items-start gap-4">
              <div className="bg-brand-lightGray p-3 rounded-lg text-brand-red"><MapPin size={24} /></div>
              <div>
                <h3 className="font-bold text-lg">Nossa Loja / Oficina</h3>
                <p className="text-gray-400 mt-1">Rua Campos Salles, 10-46</p>
                <p className="text-gray-400">Vila Falcão, Bauru - SP</p>
                <p className="text-gray-400">CEP: 17050-000</p>
              </div>
            </div>
            
            <div className="bg-brand-darkGray border border-brand-lightGray p-6 rounded-xl flex items-start gap-4">
              <div className="bg-brand-lightGray p-3 rounded-lg text-brand-red"><Clock size={24} /></div>
              <div>
                <h3 className="font-bold text-lg">Horário de Funcionamento</h3>
                <p className="text-gray-400 mt-1">Segunda a Sexta: 08:00 às 18:00</p>
                <p className="text-gray-400">Sábado: 08:00 às 12:00</p>
              </div>
            </div>
          </div>

          {/* Mapa ou Formulário */}
          <div className="bg-brand-darkGray border border-brand-lightGray rounded-xl p-8 flex flex-col">
            <h3 className="text-2xl font-bold mb-6">Envie uma Mensagem</h3>
            <form className="flex flex-col gap-4 flex-grow">
              <div>
                <label className="text-sm font-bold text-gray-400 mb-1 block">Seu Nome</label>
                <input type="text" className="w-full bg-brand-black border border-gray-700 rounded p-3 text-white focus:border-brand-red focus:outline-none" />
              </div>
              <div>
                <label className="text-sm font-bold text-gray-400 mb-1 block">Telefone / WhatsApp</label>
                <input type="text" className="w-full bg-brand-black border border-gray-700 rounded p-3 text-white focus:border-brand-red focus:outline-none" />
              </div>
              <div className="flex-grow">
                <label className="text-sm font-bold text-gray-400 mb-1 block">Mensagem</label>
                <textarea className="w-full h-32 bg-brand-black border border-gray-700 rounded p-3 text-white focus:border-brand-red focus:outline-none resize-none"></textarea>
              </div>
              <button type="button" className="bg-brand-red text-white font-bold py-4 rounded-md mt-auto hover:bg-brand-redHover transition-colors uppercase tracking-wider">
                Enviar Mensagem
              </button>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}