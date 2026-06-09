"use client";
import React from 'react';
import { X, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';

export default function CartDrawer() {
  const { isCartOpen, closeCart, cartItems, removeFromCart, cartTotal } = useCart();

  // Mensagem pronta para o WhatsApp com os itens do carrinho
  const fecharPedidoWhatsApp = () => {
    const itensTexto = cartItems.map(item => `${item.quantidade}x ${item.nome} (R$ ${item.preco})`).join('%0A');
    const texto = `Olá Miravini Auto Capas! Gostaria de solicitar um orçamento para os seguintes itens:%0A%0A${itensTexto}%0A%0ATotal Estimado: R$ ${cartTotal}%0A%0AMeu carro é um (Marca, Modelo, Ano): `;
    window.open(`https://wa.me/5514997899952?text=${texto}`, '_blank');
  };

  return (
    <>
      {/* Fundo escuro (Overlay) */}
      {isCartOpen && (
        <div 
          className="fixed inset-0 bg-black/70 z-[60] transition-opacity"
          onClick={closeCart}
        />
      )}

      {/* Gaveta Lateral */}
      <div 
        className={`fixed top-0 right-0 h-full w-full sm:w-[400px] bg-brand-darkGray border-l border-brand-lightGray z-[70] transform transition-transform duration-300 ease-in-out flex flex-col ${
          isCartOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Cabeçalho do Carrinho */}
        <div className="flex items-center justify-between p-4 border-b border-brand-lightGray">
          <div className="flex items-center gap-2 text-white font-bold text-lg">
            <ShoppingBag className="text-brand-red" />
            Lista de Orçamento
          </div>
          <button onClick={closeCart} className="text-gray-400 hover:text-white transition-colors p-2">
            <X size={24} />
          </button>
        </div>

        {/* Lista de Itens */}
        <div className="flex-grow overflow-y-auto p-4 space-y-4">
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-500">
              <ShoppingBag size={48} className="mb-4 opacity-20" />
              <p>Sua lista de orçamento está vazia.</p>
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="flex gap-4 bg-brand-black p-3 rounded-lg border border-brand-lightGray relative">
                {/* Imagem (Placeholder) */}
                <div className="w-16 h-16 bg-brand-lightGray rounded flex-shrink-0 flex items-center justify-center text-[10px] text-gray-600 text-center p-1">
                  Sem foto
                </div>
                
                {/* Infos do Produto */}
                <div className="flex-grow pr-6">
                  <h4 className="text-sm font-bold text-white leading-tight line-clamp-2 mb-1">{item.nome}</h4>
                  <p className="text-xs text-gray-400 mb-1">Qtd: {item.quantidade}</p>
                  <p className="text-sm font-bold text-brand-red">R$ {item.preco}</p>
                </div>

                {/* Botão Remover */}
                <button 
                  onClick={() => removeFromCart(item.id)}
                  className="absolute top-3 right-3 text-gray-500 hover:text-red-500 transition-colors"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Rodapé (Total e Botão de Checkout) */}
        {cartItems.length > 0 && (
          <div className="p-6 border-t border-brand-lightGray bg-brand-black">
            <div className="flex justify-between items-center mb-4">
              <span className="text-gray-400">Total Estimado:</span>
              <span className="text-2xl font-black text-white">R$ {cartTotal}</span>
            </div>
            <button 
              onClick={fecharPedidoWhatsApp}
              className="w-full bg-[#25D366] text-white font-bold py-4 rounded-md hover:bg-[#20ba59] transition-colors uppercase tracking-wider shadow-lg"
            >
              Solicitar Orçamento no WhatsApp
            </button>
            <p className="text-[10px] text-center text-gray-500 mt-3">Você falará diretamente com a equipe Miravini.</p>
          </div>
        )}
      </div>
    </>
  );
}