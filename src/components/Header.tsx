"use client";
import React, { useState } from 'react';
import { ShoppingCart, Search, Phone } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import CartDrawer from './CartDrawer';
import Image from 'next/image';

export default function Header() {
  const [searchTerm, setSearchTerm] = useState('');
  const { cartCount, openCart } = useCart();

  return (
    <>
      <header className="w-full bg-brand-black border-b border-brand-lightGray sticky top-0 z-50">
        <div className="bg-brand-darkGray text-xs text-gray-400 py-2 px-4 flex justify-between items-center max-w-7xl mx-auto">
          <p>✅ Faça seu orçamento direto pelo WhatsApp ou monte sua lista de interesse!</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Phone size={14} className="text-brand-red" /> (14) 99789-9952 (WhatsApp)
            </span>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {/* LOGO MIRAVINI */}
            <div className="w-16 h-10 relative bg-white rounded border border-brand-lightGray overflow-hidden flex-shrink-0">
              <Image 
                src="/logo.jpg" 
                alt="Logo Miravini Capas" 
                fill 
                className="object-contain p-0.5"
                priority
              />
            </div>
            <div className="border-l border-brand-lightGray pl-3">
              <p className="text-[10px] text-gray-400 uppercase tracking-widest leading-none">Bauru - SP</p>
              <p className="text-[8px] text-brand-red font-bold uppercase tracking-wider mt-0.5">Acessórios Automotivos</p>
            </div>
          </div>

          <div className="w-full md:w-1/2 relative">
            <input
              type="text"
              placeholder="Digite a marca ou modelo do seu carro... (Ex: Gol, Onix, Civic)"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-brand-darkGray text-white text-sm pl-4 pr-10 py-2.5 rounded-md border border-brand-lightGray focus:outline-none focus:border-brand-red transition-colors"
            />
            <Search className="absolute right-3 top-3 text-gray-400" size={18} />
          </div>

          <div className="flex items-center gap-6">
            <div className="text-sm hidden lg:block">
              <p className="text-gray-400 text-xs">Olá, seja bem-vindo</p>
              <p className="font-medium text-brand-red">Atendimento Especializado</p>
            </div>
            
            <button 
              onClick={openCart} 
              className="relative p-2.5 bg-brand-darkGray rounded-full border border-brand-lightGray hover:border-brand-red transition-colors"
              title="Meu Orçamento"
            >
              <ShoppingCart size={20} className="text-white" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-brand-red text-white font-bold text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        <nav className="bg-brand-darkGray border-t border-brand-lightGray">
          <div className="max-w-7xl mx-auto px-4 flex justify-start md:justify-center gap-8 text-sm font-medium overflow-x-auto py-3 text-gray-300">
            <a href="/" className="hover:text-brand-red transition-colors whitespace-nowrap">HOME</a>
            <a href="/capas-de-banco" className="hover:text-brand-red transition-colors whitespace-nowrap">CAPAS DE BANCO</a>            
            <a href="/acessorios" className="hover:text-brand-red transition-colors whitespace-nowrap">ACESSÓRIOS</a>            
            <a href="/sobre" className="hover:text-brand-red transition-colors whitespace-nowrap">SOBRE NÓS</a>
            <a href="/contato" className="hover:text-brand-red transition-colors whitespace-nowrap">CONTATO</a>
          </div>
        </nav>
      </header>

      <CartDrawer />
    </>
  );
}