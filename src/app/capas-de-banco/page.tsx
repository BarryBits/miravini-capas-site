"use client";
import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Camera, Filter, SlidersHorizontal, ChevronDown } from 'lucide-react';
import { produtos } from '@/lib/produtos';
import Image from 'next/image';

export default function CapasDeBancoPage() {
  // Filtramos apenas os produtos que são capas de banco do nosso mock
  const capas = produtos.filter(p => p.categoria === "Capas de Banco");

  // Estados para simular a abertura dos filtros no mobile
  const [showFilters, setShowFilters] = useState(false);

  return (
    <div className="min-h-screen bg-brand-black text-white flex flex-col">
      <Header />

      {/* Banner da Categoria */}
      <div className="bg-brand-darkGray border-b border-brand-lightGray py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-2">
            CAPAS DE <span className="text-brand-red">BANCO</span>
          </h1>
          <p className="text-gray-400">Encontre a modelagem perfeita para proteger e renovar o interior do seu veículo.</p>
        </div>
      </div>

      <main className="flex-grow max-w-7xl mx-auto px-4 py-8 w-full flex flex-col md:flex-row gap-8">
        
        {/* Botão de Filtros Mobile */}
        <button 
          className="md:hidden flex items-center justify-center gap-2 bg-brand-darkGray border border-brand-lightGray p-3 rounded-md font-bold"
          onClick={() => setShowFilters(!showFilters)}
        >
          <SlidersHorizontal size={20} className="text-brand-red" />
          {showFilters ? 'Ocultar Filtros' : 'Mostrar Filtros'}
        </button>

        {/* Sidebar de Filtros */}
        <aside className={`${showFilters ? 'block' : 'hidden'} md:block w-full md:w-64 flex-shrink-0 space-y-6`}>
          <div className="flex items-center gap-2 font-bold border-b border-brand-lightGray pb-4 mb-4">
            <Filter size={20} className="text-brand-red" />
            Filtre seu Carro
          </div>

          {/* Filtro: Montadora */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Montadora</label>
            <div className="relative">
              <select className="w-full bg-brand-darkGray border border-brand-lightGray rounded p-2.5 text-sm text-white appearance-none focus:border-brand-red focus:outline-none">
                <option>Todas as Marcas</option>
                <option>Volkswagen</option>
                <option>Chevrolet</option>
                <option>Fiat</option>
                <option>Ford</option>
                <option>Hyundai</option>
                <option>Toyota</option>
                <option>Honda</option>
              </select>
              <ChevronDown size={16} className="absolute right-3 top-3 text-gray-400 pointer-events-none" />
            </div>
          </div>

          {/* Filtro: Modelo */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Modelo</label>
            <div className="relative">
              <select className="w-full bg-brand-darkGray border border-brand-lightGray rounded p-2.5 text-sm text-white appearance-none focus:border-brand-red focus:outline-none">
                <option>Selecione a Montadora antes...</option>
              </select>
              <ChevronDown size={16} className="absolute right-3 top-3 text-gray-400 pointer-events-none" />
            </div>
          </div>

          {/* Filtro: Material */}
          <div className="space-y-3 pt-4 border-t border-brand-lightGray">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Material</label>
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm cursor-pointer hover:text-brand-red transition-colors">
                <input type="checkbox" className="accent-brand-red w-4 h-4" /> Couro Sintético
              </label>
              <label className="flex items-center gap-2 text-sm cursor-pointer hover:text-brand-red transition-colors">
                <input type="checkbox" className="accent-brand-red w-4 h-4" /> Veludo / Pluma
              </label>
              <label className="flex items-center gap-2 text-sm cursor-pointer hover:text-brand-red transition-colors">
                <input type="checkbox" className="accent-brand-red w-4 h-4" /> Tecido Original
              </label>
            </div>
          </div>

          <button className="w-full bg-brand-red text-white font-bold py-3 rounded hover:bg-brand-redHover transition-colors uppercase tracking-wide text-sm mt-4">
            Aplicar Filtros
          </button>
        </aside>

        {/* Grid de Produtos */}
        <div className="flex-grow">
          <div className="flex justify-between items-center mb-6 text-sm text-gray-400 border-b border-brand-lightGray pb-4">
            <p>Mostrando {capas.length} resultados</p>
            <div className="flex items-center gap-2">
              <span>Ordenar por:</span>
              <select className="bg-transparent border-none text-white focus:outline-none cursor-pointer">
                <option className="bg-brand-black">Mais Relevantes</option>
                <option className="bg-brand-black">Menor Preço</option>
                <option className="bg-brand-black">Maior Preço</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {capas.map((prod) => (
              <a 
                href={`/produto/${prod.id}`} 
                key={prod.id} 
                className="bg-brand-darkGray border border-brand-lightGray rounded-lg overflow-hidden p-4 flex flex-col justify-between group hover:border-brand-red/50 transition-colors block cursor-pointer"
              >
                <div className="bg-brand-lightGray aspect-square rounded-md mb-4 flex flex-col items-center justify-center p-4 text-center text-gray-600 relative overflow-hidden">
                  <Camera size={32} className="mb-2 opacity-50 z-10" />
                  <span className="text-xs z-10">Foto da {prod.nome}</span>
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
        </div>

      </main>

      <Footer />
    </div>
  );
}