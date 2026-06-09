import React from 'react';
import { Package, TrendingUp, Users } from 'lucide-react';

export default function AdminDashboard() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Visão Geral</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-brand-darkGray border border-brand-lightGray p-6 rounded-xl flex items-center gap-4">
          <div className="bg-brand-lightGray p-4 rounded-lg text-brand-red"><Package size={24} /></div>
          <div>
            <p className="text-gray-400 text-sm">Produtos Cadastrados</p>
            <h3 className="text-2xl font-bold">4</h3>
          </div>
        </div>
        <div className="bg-brand-darkGray border border-brand-lightGray p-6 rounded-xl flex items-center gap-4">
          <div className="bg-brand-lightGray p-4 rounded-lg text-brand-red"><TrendingUp size={24} /></div>
          <div>
            <p className="text-gray-400 text-sm">Acessos à Loja</p>
            <h3 className="text-2xl font-bold">128</h3>
          </div>
        </div>
        <div className="bg-brand-darkGray border border-brand-lightGray p-6 rounded-xl flex items-center gap-4">
          <div className="bg-brand-lightGray p-4 rounded-lg text-brand-red"><Users size={24} /></div>
          <div>
            <p className="text-gray-400 text-sm">Contatos no WhatsApp</p>
            <h3 className="text-2xl font-bold">12</h3>
          </div>
        </div>
      </div>

      <div className="bg-brand-darkGray border border-brand-lightGray rounded-xl p-8 text-center text-gray-500">
        <p>Os gráficos de vendas aparecerão aqui quando o sistema de pagamentos estiver integrado.</p>
      </div>
    </div>
  );
}