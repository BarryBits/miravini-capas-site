import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { ShieldCheck, Truck, Wrench, ArrowRight, Camera } from 'lucide-react';
import { produtos } from '@/lib/produtos';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="min-h-screen bg-brand-black text-white flex flex-col">
      <Header />

      <main className="flex-grow">
        <section className="relative w-full bg-brand-darkGray py-20 lg:py-32 border-b border-brand-lightGray">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
            <div className="space-y-6">
              <span className="inline-block bg-brand-red/10 text-brand-red font-semibold text-xs px-3 py-1.5 rounded-full border border-brand-red/20 uppercase tracking-widest">
                Desde 2011 em Bauru - SP
              </span>
              <h2 className="text-4xl lg:text-6xl font-extrabold tracking-tight leading-tight">
                RENOVE O SEU CARRO COM <span className="text-brand-red">AS MELHORES CAPAS</span> AUTOMOTIVAS
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed max-w-xl">
                Qualidade, durabilidade e sofisticação sob medida. Proteja seus bancos originais ou transforme totalmente o visual interno do seu patrimônio com quem é especialista no assunto.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <a href="/capas-de-banco" className="bg-brand-red text-white font-bold px-6 py-3 rounded-md hover:bg-brand-redHover transition-all shadow-lg hover:scale-[1.01] text-center inline-block">
                  VER MODELOS DISPONÍVEIS
                </a>
                <a 
                  href="https://wa.me/5514997899952" 
                  target="_blank" 
                  className="bg-transparent border border-gray-600 hover:border-brand-red text-white font-medium px-6 py-3 rounded-md transition-all flex items-center gap-2"
                >
                  FALAR COM ESPECIALISTA
                </a>
              </div>
            </div>

            {/* BANNER ATUALIZADO AQUI */}
            <div className="relative rounded-xl overflow-hidden shadow-2xl border border-brand-lightGray aspect-[16/10] w-full">
              <Image 
                src="/banner.png" 
                alt="Interior de carro renovado com banco de couro" 
                fill 
                className="object-cover"
                priority
              />
            </div>
          </div>
        </section>

        <section className="bg-brand-darkGray border-b border-brand-lightGray py-8">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-start gap-4 p-4">
              <div className="p-3 bg-brand-lightGray text-brand-red rounded-lg"><Truck size={24} /></div>
              <div>
                <h4 className="font-bold text-white text-base">Atendimento Especializado</h4>
                <p className="text-gray-400 text-xs mt-1">Desenvolvemos o projeto perfeito para as necessidades do seu veículo.</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4">
              <div className="p-3 bg-brand-lightGray text-brand-red rounded-lg"><Wrench size={24} /></div>
              <div>
                <h4 className="font-bold text-white text-base">Opções Sob Medida</h4>
                <p className="text-gray-400 text-xs mt-1">Perfeita modelagem para as principais marcas do mercado.</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4">
              <div className="p-3 bg-brand-lightGray text-brand-red rounded-lg"><ShieldCheck size={24} /></div>
              <div>
                <h4 className="font-bold text-white text-base">Garantia Miravini Capas</h4>
                <p className="text-gray-400 text-xs mt-1">Tradição, reputação sólida e satisfação garantida.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 py-16">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h3 className="text-2xl lg:text-3xl font-extrabold tracking-wide uppercase">Lançamentos em Destaque</h3>
            </div>
            <a href="/capas-de-banco" className="text-brand-red font-semibold text-sm hover:underline flex items-center gap-1 group">
              Ver Todos <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {produtos.map((prod) => (
              <a 
                href={`/produto/${prod.id}`} 
                key={prod.id} 
                className="bg-brand-darkGray border border-brand-lightGray rounded-lg overflow-hidden p-4 flex flex-col justify-between group hover:border-brand-red/50 transition-colors block cursor-pointer"
              >
                <div className="bg-brand-lightGray aspect-square rounded-md mb-4 flex flex-col items-center justify-center p-4 text-center text-gray-600">
                  <Camera size={32} className="mb-2 opacity-50" />
                  <span className="text-xs">Foto do Produto</span>
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm line-clamp-2 group-hover:text-brand-red transition-colors">{prod.nome}</h4>
                  <p className="text-gray-400 text-xs mt-1 line-clamp-2">{prod.descCurta}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-brand-lightGray/60">
                  <p className="text-xl font-extrabold text-white">R$ {prod.preco}</p>
                  <button className="w-full bg-brand-lightGray group-hover:bg-brand-red group-hover:text-white text-white font-bold text-xs py-2.5 rounded mt-3 transition-colors uppercase tracking-wider">
                    Ver Detalhes
                  </button>
                </div>
              </a>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}