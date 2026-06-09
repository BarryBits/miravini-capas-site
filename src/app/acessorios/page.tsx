"use client";
import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Camera, Shield, Disc, Car, ArrowRight } from 'lucide-react';
import { produtos } from '@/lib/produtos';

export default function AcessoriosPage() {
  // Filtramos os produtos removendo as "Capas de Banco"
  const acessorios = produtos.filter(p => p.categoria !== "Capas de Banco");

  return (
    <div className="min-h-screen bg-brand-black text-white flex flex-col">
      <Header />

      {/* Banner da Categoria */}
      <div className="bg-brand-darkGray border-b border-brand-lightGray py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-2">
            ACESSÓRIOS E <span className="text-brand-red">PROTEÇÃO</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Tudo o que você precisa para cuidar do seu carro por dentro e por fora. Tapetes, capas de cobertura e itens universais de alta qualidade.
          </p>
        </div>
      </div>

      <main className="flex-grow max-w-7xl mx-auto px-4 py-12 w-full">
        
        {/* Navegação por Blocos (Categorias) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <a href="#tapetes" className="bg-brand-darkGray border border-brand-lightGray p-6 rounded-xl flex items-center gap-4 hover:border-brand-red transition-colors group">
            <div className="bg-brand-lightGray p-4 rounded-lg text-brand-red group-hover:scale-110 transition-transform"><Disc size={32} /></div>
            <div>
              <h3 className="text-xl font-bold text-white">Tapetes Automotivos</h3>
              <p className="text-sm text-gray-400 mt-1 flex items-center gap-1 group-hover:text-brand-red transition-colors">
                Ver produtos <ArrowRight size={14} />
              </p>
            </div>
          </a>

          <a href="#cobertura" className="bg-brand-darkGray border border-brand-lightGray p-6 rounded-xl flex items-center gap-4 hover:border-brand-red transition-colors group">
            <div className="bg-brand-lightGray p-4 rounded-lg text-brand-red group-hover:scale-110 transition-transform"><Shield size={32} /></div>
            <div>
              <h3 className="text-xl font-bold text-white">Capas de Cobertura</h3>
              <p className="text-sm text-gray-400 mt-1 flex items-center gap-1 group-hover:text-brand-red transition-colors">
                Ver produtos <ArrowRight size={14} />
              </p>
            </div>
          </a>

          <a href="#volantes" className="bg-brand-darkGray border border-brand-lightGray p-6 rounded-xl flex items-center gap-4 hover:border-brand-red transition-colors group">
            <div className="bg-brand-lightGray p-4 rounded-lg text-brand-red group-hover:scale-110 transition-transform"><Car size={32} /></div>
            <div>
              <h3 className="text-xl font-bold text-white">Diversos / Volante</h3>
              <p className="text-sm text-gray-400 mt-1 flex items-center gap-1 group-hover:text-brand-red transition-colors">
                Ver produtos <ArrowRight size={14} />
              </p>
            </div>
          </a>
        </div>

        {/* Grid de Produtos Gerais */}
        <div>
          <div className="flex justify-between items-center mb-6 border-b border-brand-lightGray pb-4">
            <h2 className="text-2xl font-bold uppercase tracking-wide">Todos os Acessórios</h2>
            <div className="flex items-center gap-2 text-sm text-gray-400 hidden sm:flex">
              <span>Ordenar por:</span>
              <select className="bg-transparent border-none text-white focus:outline-none cursor-pointer">
                <option className="bg-brand-black">Mais Vendidos</option>
                <option className="bg-brand-black">Menor Preço</option>
                <option className="bg-brand-black">Maior Preço</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {acessorios.map((prod) => (
              <a 
                href={`/produto/${prod.id}`} 
                key={prod.id} 
                className="bg-brand-darkGray border border-brand-lightGray rounded-lg overflow-hidden p-4 flex flex-col justify-between group hover:border-brand-red/50 transition-colors block cursor-pointer"
              >
                <div className="bg-brand-lightGray aspect-square rounded-md mb-4 flex flex-col items-center justify-center p-4 text-center text-gray-600 relative overflow-hidden">
                  <Camera size={32} className="mb-2 opacity-50 z-10" />
                  <span className="text-xs z-10">Foto: {prod.nome}</span>
                </div>
                <div>
                  <span className="text-[10px] text-brand-red font-bold uppercase tracking-widest">{prod.categoria}</span>
                  <h4 className="font-bold text-white text-sm line-clamp-2 mt-1 group-hover:text-brand-red transition-colors">{prod.nome}</h4>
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
            
            {/* Card extra de "Produto em Breve" para preencher o Grid visualmente */}
            <div className="bg-brand-darkGray border border-brand-lightGray border-dashed rounded-lg p-4 flex flex-col items-center justify-center text-center opacity-50">
              <Camera size={32} className="mb-2 text-gray-500" />
              <h4 className="font-bold text-white text-sm">Novos Acessórios</h4>
              <p className="text-gray-400 text-xs mt-1">Sendo cadastrados...</p>
            </div>
          </div>
        </div>

      </main>

      <Footer />
    </div>
  );
}