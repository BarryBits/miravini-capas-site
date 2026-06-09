import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Shield, Wrench, Star } from 'lucide-react';
import Image from 'next/image';

export default function SobrePage() {
  return (
    <div className="min-h-screen bg-brand-black text-white flex flex-col">
      <Header />

      <main className="flex-grow max-w-5xl mx-auto px-4 py-16 w-full">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
            NOSSA <span className="text-brand-red">HISTÓRIA</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Tradição, qualidade e paixão por carros. Conheça quem está por trás da excelência em revestimentos automotivos em Bauru.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
          <div className="relative aspect-video w-full rounded-xl overflow-hidden shadow-xl border border-brand-lightGray">
            <Image 
              src="/institucional.jpg" 
              alt="Fachada da loja Miravini Auto Capas em Bauru" 
              fill 
              className="object-cover"
            />
          </div>
          <div className="space-y-6 text-gray-300 leading-relaxed">
            <p>
              Sediada em Bauru/SP, a <strong className="text-white">Miravini Auto Capas</strong> nasceu em 2011 do compromisso em entregar proteção, conforto e elegância para veículos de todas as marcas e modelos.
            </p>
            <p>
              Com mais de 15 anos de atuação no mercado de tapeçaria e revestimentos, nossa missão é transformar o interior do seu veículo, garantindo perfeita modelagem e alta durabilidade para os bancos e um visual totalmente renovado, seja com capas sob medida ou acessórios automotivos selecionados.
            </p>
            <p>
              Não vendemos apenas capas; nós entregamos cuidado, personalização e valorização para o seu patrimônio.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-brand-darkGray p-8 rounded-xl border border-brand-lightGray text-center">
            <Shield size={40} className="text-brand-red mx-auto mb-4" />
            <h3 className="text-white font-bold text-xl mb-2">Confiança</h3>
            <p className="text-gray-400 text-sm">Materiais de alta durabilidade que realmente protegem o seu veículo.</p>
          </div>
          <div className="bg-brand-darkGray p-8 rounded-xl border border-brand-lightGray text-center">
            <Wrench size={40} className="text-brand-red mx-auto mb-4" />
            <h3 className="text-white font-bold text-xl mb-2">Especialistas</h3>
            <p className="text-gray-400 text-sm">Mão de obra qualificada para instalações e confecções precisas sob medida.</p>
          </div>
          <div className="bg-brand-darkGray p-8 rounded-xl border border-brand-lightGray text-center">
            <Star size={40} className="text-brand-red mx-auto mb-4" />
            <h3 className="text-white font-bold text-xl mb-2">Tradição</h3>
            <p className="text-gray-400 text-sm">Desde 2011 atendendo Bauru e região com excelência e compromisso.</p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}