"use client";

import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { produtos } from '@/lib/produtos';
import { Camera, Truck, ShieldCheck, MessageCircle } from 'lucide-react';
import { notFound } from 'next/navigation';
import { useCart } from '@/contexts/CartContext';

export default function ProdutoPage({ params }: { params: { id: string } }) {
  const produto = produtos.find(p => p.id === params.id);
  const { addToCart } = useCart(); // <-- Trazendo a função do nosso contexto

  if (!produto) {
    return notFound();
  }

  const mensagemWhatsapp = encodeURIComponent(`Olá Miravini Auto Capas! Gostaria de solicitar um orçamento para o produto *${produto.nome}* no valor de R$ ${produto.preco}.%0A%0AMeu carro é um (Marca, Modelo, Ano): `);

  const handleAddToCart = () => {
    addToCart({
      id: produto.id,
      nome: produto.nome,
      preco: produto.preco
    });
  };

  return (
    <div className="min-h-screen bg-brand-black text-white flex flex-col">
      <Header />

      <main className="flex-grow max-w-7xl mx-auto px-4 py-12 w-full">
        <div className="text-xs text-gray-400 mb-8">
          Home / {produto.categoria} / <span className="text-brand-red">{produto.nome}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-brand-darkGray border border-brand-lightGray rounded-xl aspect-square flex flex-col items-center justify-center p-8 text-center text-gray-500">
            <Camera size={64} className="mb-4 text-gray-600" />
            <p className="font-semibold text-gray-400">Galeria de Fotos do Produto</p>
          </div>

          <div className="flex flex-col space-y-6">
            <div>
              <span className="text-xs font-bold text-brand-red uppercase tracking-widest">{produto.categoria}</span>
              <h1 className="text-3xl md:text-4xl font-extrabold mt-2 leading-tight">{produto.nome}</h1>
              <p className="text-2xl font-black mt-4">R$ {produto.preco}</p>
              <p className="text-sm text-gray-400 mt-1">Orçamento personalizado sem compromisso</p>
            </div>

            <p className="text-gray-300 leading-relaxed text-sm md:text-base border-y border-brand-lightGray py-6">
              {produto.descLonga}
            </p>

            <div className="space-y-3">
              <label className="text-sm font-bold block">Selecione a Montadora do seu Veículo:</label>
              <select className="w-full bg-brand-darkGray border border-brand-lightGray text-white p-3 rounded-md focus:outline-none focus:border-brand-red">
                <option>Selecione...</option>
                <option>Chevrolet</option>
                <option>Volkswagen</option>
                <option>Fiat</option>
                <option>Ford</option>
                <option>Toyota</option>
                <option>Honda</option>
              </select>
            </div>

            <div className="flex flex-col gap-3 pt-4">
              <button 
                onClick={handleAddToCart}
                className="w-full bg-brand-red text-white font-bold text-lg py-4 rounded-md hover:bg-brand-redHover transition-colors uppercase tracking-wider shadow-lg"
              >
                Adicionar ao Orçamento
              </button>
              
              <a 
                href={`https://wa.me/5514997899952?text=${mensagemWhatsapp}`} 
                target="_blank"
                className="w-full bg-[#25D366] text-white font-bold text-base py-4 rounded-md hover:bg-[#20ba59] transition-colors uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <MessageCircle size={20} /> Solicitar via WhatsApp
              </a>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-brand-lightGray">
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <Truck className="text-brand-red" size={24} />
                <span>Enviamos para todo o Brasil.</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <ShieldCheck className="text-brand-red" size={24} />
                <span>Atendimento 100% humanizado e sob medida.</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}