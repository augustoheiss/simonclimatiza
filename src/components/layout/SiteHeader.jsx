import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, MessageCircle, X } from 'lucide-react';
import { linkWhatsApp } from '../../data/contato';

const LINKS = [
  { nome: 'Início', to: '/', fim: true },
  { nome: 'Serviços', to: '/servicos' },
  { nome: 'Academia', to: '/academia' },
  { nome: 'Validar certificado', to: '/validar' },
  { nome: 'Contato', to: '/contato' },
];

const classeLink = ({ isActive }) =>
  `relative py-1.5 text-[0.9375rem] font-medium border-b-2 transition-colors ${
    isActive
      ? 'text-tinta border-refrigerante-escuro font-semibold'
      : 'text-aco-escuro border-transparent hover:text-tinta hover:border-filete'
  }`;

export default function SiteHeader() {
  const [aberto, setAberto] = useState(false);
  const fechar = () => setAberto(false);

  return (
    <header className="tema-laudo sticky top-0 z-40 bg-laudo/95 backdrop-blur-md border-b border-filete shadow-[0_1px_2px_rgba(18,48,63,0.04)]">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-50 focus:rounded-md focus:bg-tinta focus:px-4 focus:py-2 focus:text-white"
      >
        Pular para o conteúdo
      </a>

      <div className="max-w-6xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-4">
        <Link
          to="/"
          onClick={fechar}
          className="group flex items-center gap-2 sm:gap-2.5 min-w-0 focus-visible:rounded-md"
          aria-label="Simon Climatização — Página inicial"
        >
          <img
            src="/images/logo-simon.jpg"
            alt=""
            width="40"
            height="40"
            aria-hidden="true"
            className="h-9 w-9 sm:h-10 sm:w-10 object-contain mix-blend-multiply shrink-0"
          />
          <span className="flex flex-col leading-tight min-w-0">
            <span className="font-serif-laudo text-[0.9375rem] sm:text-[1.0625rem] font-semibold text-tinta tracking-[-0.01em] truncate group-hover:text-refrigerante-escuro transition-colors">
              Simon Climatização
            </span>
            <span className="hidden sm:block text-xs font-medium text-aco-escuro tracking-[0.01em]">
              Engenharia Térmica &amp; PMOC
            </span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Principal">
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.fim} className={classeLink}>
              {l.nome}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <a
            href={linkWhatsApp('Olá! Gostaria de pedir um diagnóstico técnico.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 sm:gap-2 rounded-md bg-refrigerante-escuro hover:bg-tinta text-white text-xs sm:text-sm font-semibold px-2.5 sm:px-4 py-2 sm:py-2.5 min-h-[2.5rem] shadow-[0_1px_2px_rgba(18,48,63,0.16)] transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">Chamar no WhatsApp</span>
            <span className="sm:hidden">WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setAberto((v) => !v)}
            aria-expanded={aberto}
            aria-controls="menu-mobile"
            aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 shrink-0 rounded-md border border-filete bg-papel/70 text-tinta hover:bg-papel transition-colors"
          >
            {aberto ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {aberto && (
        <nav
          id="menu-mobile"
          aria-label="Principal"
          className="lg:hidden border-t border-filete bg-laudo px-4 pt-2 pb-4 shadow-[0_12px_32px_rgba(18,48,63,0.12)]"
        >
          <ul>
            {LINKS.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  end={l.fim}
                  onClick={fechar}
                  className={({ isActive }) =>
                    `flex items-center justify-between py-3.5 text-base font-medium border-b border-filete ${
                      isActive ? 'text-refrigerante-escuro font-semibold' : 'text-tinta'
                    }`
                  }
                >
                  <span>{l.nome}</span>
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-col gap-2">
            <a
              href={linkWhatsApp('Olá! Gostaria de pedir um diagnóstico técnico.')}
              target="_blank"
              rel="noopener noreferrer"
              onClick={fechar}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-refrigerante-escuro hover:bg-tinta text-white text-sm font-semibold px-4 py-3 transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              Pedir diagnóstico pelo WhatsApp
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
