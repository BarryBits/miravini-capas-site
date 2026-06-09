import React from 'react';
import { ArrowLeft, UploadCloud } from 'lucide-react';

export default function AdminNovoProduto() {
  return (
    <div className="max-w-4xl">
      <div className="flex items-center gap-4 mb-8">
        <a href="/admin/produtos" className="text-gray-400 hover:text-brand-red transition-colors">
          <ArrowLeft size={24} />
        </a>
        <h1 className="text-3xl font-bold">Cadastrar Novo Produto</h1>
      </div>

      <div className="bg-brand-darkGray border border-brand-lightGray rounded-xl p-8">
        <form className="space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-300 block">Nome do Produto</label>
              <input type="text" placeholder="Ex: Capa de Couro Nivus" className="w-full bg-brand-black border border-gray-700 rounded p-3 text-white focus:border-brand-red focus:outline-none" />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-300 block">Preço (R$)</label>
              <input type="text" placeholder="Ex: 249,90" className="w-full bg-brand-black border border-gray-700 rounded p-3 text-white focus:border-brand-red focus:outline-none" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-300 block">Categoria</label>
            <select className="w-full bg-brand-black border border-gray-700 rounded p-3 text-white focus:border-brand-red focus:outline-none">
              <option>Capas de Banco</option>
              <option>Acessórios Internos</option>
              <option>Capas de Cobertura</option>
              <option>Serviço / Forração</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-300 block">Descrição Curta (Vitrine)</label>
            <input type="text" placeholder="Ex: Proteção total com costura em losango." className="w-full bg-brand-black border border-gray-700 rounded p-3 text-white focus:border-brand-red focus:outline-none" />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-300 block">Descrição Longa (Página do Produto)</label>
            <textarea rows={4} className="w-full bg-brand-black border border-gray-700 rounded p-3 text-white focus:border-brand-red focus:outline-none resize-none"></textarea>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-300 block">Upload de Fotos</label>
            <div className="border-2 border-dashed border-gray-700 rounded-xl p-10 flex flex-col items-center justify-center text-gray-500 hover:border-brand-red transition-colors cursor-pointer bg-brand-black">
              <UploadCloud size={40} className="mb-3 text-gray-400" />
              <p className="text-sm">Clique ou arraste as fotos reais do produto aqui</p>
            </div>
          </div>

          <div className="pt-6 border-t border-gray-800 flex justify-end gap-4">
            <a href="/admin/produtos" className="px-6 py-3 text-white font-bold rounded-md hover:bg-gray-800 transition-colors">
              Cancelar
            </a>
            <button type="button" className="bg-brand-red text-white px-8 py-3 rounded-md font-bold hover:bg-brand-redHover transition-colors">
              Salvar Produto
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}