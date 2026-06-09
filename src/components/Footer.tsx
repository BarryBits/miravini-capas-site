import React from 'react';

export default function Footer() {
  return (
    <footer className="w-full bg-brand-black border-t border-brand-lightGray pt-12 pb-6 mt-20">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm text-gray-400">
        <div>
          <h3 className="text-white font-bold text-base mb-4 tracking-wide">MIRAVINI AUTO CAPAS</h3>
          <p className="leading-relaxed mb-4">
            Especialistas em revestimentos automotivos, capas sob medida e renovação de interiores com alta durabilidade, acabamento premium e tradição desde 2011.
          </p>
          <div className="flex flex-col gap-1 text-xs">
            <p>Instagram: <a href="https://instagram.com/capasmiravini" target="_blank" className="text-brand-red hover:underline">@capasmiravini</a></p>
            <p>Facebook: <span className="text-gray-300">/capasmiravini</span></p>
          </div>
        </div>

        <div>
          <h3 className="text-white font-bold text-base mb-4 tracking-wide">ONDE ESTAMOS</h3>
          <p className="leading-relaxed mb-2">
            Rua Campos Salles, 10-46<br />
            Vila Falcão — Bauru/SP<br />
            CEP: 17050-000
          </p>
          <div className="mt-4 flex flex-col gap-1">
            <p>Fixo: <span className="text-white">(14) 3243-7907</span></p>
            <p>WhatsApp: <span className="text-brand-red">(14) 99789-9952</span></p>
            <p className="text-[10px] text-gray-500 mt-1">CNPJ: 13.787.613/0001-62</p>
          </div>
        </div>

        <div>
          <h3 className="text-white font-bold text-base mb-4 tracking-wide">POLÍTICAS DA LOJA</h3>
          <ul className="flex flex-col gap-2">
            <li><a href="#" className="hover:text-brand-red transition-colors">Termos de Uso</a></li>
            <li><a href="#" className="hover:text-brand-red transition-colors">Política de Privacidade</a></li>
            <li><a href="#" className="hover:text-brand-red transition-colors">Trocas e Devoluções</a></li>
            <li><a href="#" className="hover:text-brand-red transition-colors">Garantia Miravini Capas</a></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 border-t border-brand-lightGray mt-12 pt-6 text-center text-xs text-gray-500 flex flex-col sm:flex-row justify-between items-center gap-2">
        <p>© 2026 Miravini Auto Capas. Todos os direitos reservados.</p>
        <p>Desenvolvido com Inteligência Artificial</p>
      </div>
    </footer>
  );
}