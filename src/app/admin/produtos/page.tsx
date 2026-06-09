import React from 'react';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { produtos } from '@/lib/produtos';

export default function AdminProdutosList() {
  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Gerenciar Produtos</h1>
        <a 
          href="/admin/produtos/novo" 
          className="bg-brand-red text-white px-4 py-2 rounded-md font-bold flex items-center gap-2 hover:bg-brand-redHover transition-colors"
        >
          <Plus size={20} />
          Novo Produto
        </a>
      </div>

      <div className="bg-brand-darkGray border border-brand-lightGray rounded-xl overflow-hidden">
        <table className="w-full text-left text-sm text-gray-300">
          <thead className="bg-brand-lightGray text-white text-xs uppercase font-semibold">
            <tr>
              <th className="px-6 py-4">Produto</th>
              <th className="px-6 py-4">Categoria</th>
              <th className="px-6 py-4">Preço (R$)</th>
              <th className="px-6 py-4 text-right">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-lightGray">
            {produtos.map((prod) => (
              <tr key={prod.id} className="hover:bg-brand-lightGray/50 transition-colors">
                <td className="px-6 py-4 font-medium text-white flex items-center gap-3">
                  <div className="w-10 h-10 bg-brand-lightGray rounded flex items-center justify-center text-[10px] text-gray-500">Foto</div>
                  {prod.nome}
                </td>
                <td className="px-6 py-4">{prod.categoria}</td>
                <td className="px-6 py-4 text-brand-red font-bold">{prod.preco}</td>
                <td className="px-6 py-4 text-right flex justify-end gap-3">
                  <button className="text-gray-400 hover:text-white transition-colors" title="Editar">
                    <Edit size={18} />
                  </button>
                  <button className="text-gray-400 hover:text-red-500 transition-colors" title="Excluir">
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}