import React from 'react';
import { LayoutDashboard, Package, ShoppingCart, LogOut } from 'lucide-react';
import Image from 'next/image';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-brand-black text-white flex">
      {/* Menu Lateral (Sidebar) */}
      <aside className="w-64 bg-brand-darkGray border-r border-brand-lightGray flex flex-col">
        <div className="p-6 border-b border-brand-lightGray">
          {/* LOGO MIRAVINI NO ADMIN */}
          <div className="w-16 h-10 relative bg-white rounded border border-brand-lightGray overflow-hidden mb-3">
            <Image 
              src="/logo.jpg" 
              alt="Logo Miravini Capas" 
              fill 
              className="object-contain p-0.5"
            />
          </div>
          <h2 className="text-sm font-bold text-gray-300">Painel Admin</h2>
          <p className="text-[10px] text-gray-500">Miravini Auto Capas</p>
        </div>

        <nav className="flex-grow p-4 space-y-2">
          <a href="/admin" className="flex items-center gap-3 text-sm font-medium p-3 rounded-md hover:bg-brand-lightGray hover:text-brand-red transition-colors">
            <LayoutDashboard size={18} />
            Dashboard
          </a>
          <a href="/admin/produtos" className="flex items-center gap-3 text-sm font-medium p-3 rounded-md bg-brand-lightGray text-brand-red transition-colors">
            <Package size={18} />
            Meus Produtos
          </a>
          <a href="#" className="flex items-center gap-3 text-sm font-medium p-3 rounded-md hover:bg-brand-lightGray hover:text-brand-red transition-colors text-gray-400">
            <ShoppingCart size={18} />
            Pedidos (Em breve)
          </a>
        </nav>

        <div className="p-4 border-t border-brand-lightGray">
          <a href="/" className="flex items-center gap-3 text-sm font-medium p-3 rounded-md text-red-400 hover:bg-red-400/10 transition-colors">
            <LogOut size={18} />
            Sair / Ver Loja
          </a>
        </div>
      </aside>

      {/* Área de Conteúdo Principal */}
      <main className="flex-grow p-8 bg-brand-black overflow-y-auto">
        {children}
      </main>
    </div>
  );
}