// Serviços: uma página que se lê de cima para baixo. Os textos ficam em src/data/servicos.js.

import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, ArrowRight, Award, BarChart3, MessageCircle } from 'lucide-react';
import { SERVICOS, PILARES } from '../data/servicos';
import ServicoDetalhe from '../components/servicos/ServicoDetalhe';
import EspecialistaPerfil from '../components/servicos/EspecialistaPerfil';
import ProvasGaleria from '../components/servicos/ProvasGaleria';
import IndiceSecoes from '../components/layout/IndiceSecoes';
import { linkWhatsApp } from '../data/contato';

const SECOES = [
  { id: 'inicio', nome: 'Início' },
  { id: 'servicos', nome: 'Os 6 serviços' },
  { id: 'especialista', nome: 'Especialista' },
  { id: 'provas', nome: 'Provas de campo' },
  { id: 'diagnostico', nome: 'Diagnóstico' },
];

const ICONES_PILARES = {
  Activity,
  BarChart3,
  Award,
};

export default function Servicos() {
  return (
    <>
      <IndiceSecoes secoes={SECOES} />

      <section
        id="inicio"
        className="tema-laudo secao-laudo secao-laudo--papel fundo-grade-tecnica"
        aria-labelledby="servicos-h1"
        style={{ borderTop: 0 }}
      >
        <div className="miolo">
          <p className="eyebrow-laudo">Engenharia térmica B2B &amp; industrial</p>
          <h1 id="servicos-h1" className="mt-3 text-4xl sm:text-5xl text-tinta max-w-[44rem] leading-[1.08]">
            Serviços de engenharia térmica para quem não pode parar
          </h1>
          <p className="texto-corrido mt-5 text-lg text-aco-escuro">
            Implantamos protocolos de engenharia térmica, conformidade com o PMOC e gestão preventiva dos equipamentos,
            para proteger a operação e o orçamento.
          </p>

          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {PILARES.map((p) => {
              const Icone = ICONES_PILARES[p.icone] || Activity;
              return (
                <li
                  key={p.title}
                  className="cartao-laudo cartao-laudo-interativo border-t-[3px] border-t-refrigerante-escuro p-6"
                >
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-papel border border-filete text-refrigerante-escuro">
                    <Icone className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <h2 className="mt-4 font-serif-laudo text-xl font-semibold text-tinta">{p.title}</h2>
                  <p className="mt-2 text-[0.95rem] text-aco-escuro leading-relaxed">{p.desc}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section id="servicos" className="tema-laudo secao-laudo secao-laudo--branca" aria-labelledby="servicos-titulo">
        <div className="miolo">
          <p className="eyebrow-laudo">Catálogo técnico</p>
          <h2 id="servicos-titulo" className="mt-3 text-3xl sm:text-4xl text-tinta max-w-[40rem]">
            Os seis serviços
          </h2>
          <p className="texto-corrido mt-3 text-base sm:text-lg text-aco-escuro">
            Cada frente de trabalho segue protocolo documentado, medições em campo e garantia técnica clara.
          </p>

          {/* Índice rápido dos 6 serviços em grade simétrica (sem pílula órfã) */}
          <ul className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2" aria-label="Atalhos para os seis serviços">
            {SERVICOS.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="flex flex-col justify-between h-full rounded-md border border-filete bg-papel hover:border-refrigerante-escuro hover:bg-laudo px-3 py-2 text-xs font-semibold text-tinta transition-colors"
                >
                  <span className="valor-medido text-refrigerante-escuro">{s.codigo}</span>
                  <span className="mt-1 leading-snug">{s.title}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-10 space-y-10">
            {SERVICOS.map((s) => (
              <ServicoDetalhe key={s.id} servico={s} />
            ))}
          </div>
        </div>
      </section>

      <section
        id="especialista"
        className="tema-laudo secao-laudo secao-laudo--papel"
        aria-labelledby="especialista-titulo"
      >
        <div className="miolo">
          <p className="eyebrow-laudo">Responsável técnico</p>
          <h2 id="especialista-titulo" className="mt-3 text-3xl sm:text-4xl text-tinta max-w-[40rem]">
            Quem responde pelo trabalho
          </h2>
          <div className="mt-8">
            <EspecialistaPerfil />
          </div>
        </div>
      </section>

      <section id="provas" className="tema-laudo secao-laudo secao-laudo--branca" aria-labelledby="provas-titulo">
        <div className="miolo">
          <p className="eyebrow-laudo">Evidência documental</p>
          <h2 id="provas-titulo" className="mt-3 text-3xl sm:text-4xl text-tinta max-w-[40rem]">
            Provas de campo
          </h2>
          <p className="texto-corrido mt-4 text-lg text-aco-escuro">
            Fotos e vídeos de serviços reais, com as leituras dos instrumentos, publicados no perfil @simonclimatiza.
          </p>
          <div className="mt-8">
            <ProvasGaleria />
          </div>
        </div>
      </section>

      <section
        id="diagnostico"
        className="tema-laudo secao-laudo secao-laudo--escura fundo-grade-escura"
        aria-labelledby="diagnostico-titulo"
      >
        <div className="miolo grid gap-8 lg:grid-cols-[1.15fr_0.85fr] items-center">
          <div>
            <p className="eyebrow-laudo eyebrow-laudo--claro">Avaliação técnica presencial</p>
            <h2 id="diagnostico-titulo" className="mt-3 text-3xl sm:text-4xl text-white max-w-[38rem]">
              Peça um diagnóstico técnico
            </h2>
            <p className="texto-corrido mt-4 text-lg text-slate-200">
              Um engenheiro faz a visita, mapeia os equipamentos e confere a situação do PMOC.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
            <a
              href={linkWhatsApp('Olá! Gostaria de agendar um diagnóstico técnico.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-laudo-claro w-full"
            >
              <MessageCircle className="w-4 h-4 text-refrigerante-escuro shrink-0" aria-hidden="true" />
              <span>Agendar pelo WhatsApp</span>
              <ArrowRight className="w-4 h-4 text-refrigerante-escuro shrink-0" aria-hidden="true" />
            </a>
            <Link
              to="/contato"
              className="inline-flex min-h-[3rem] w-full items-center justify-center rounded-md border border-white/30 hover:bg-white/10 text-white font-semibold px-6 py-3 text-sm transition-colors"
            >
              Enviar pelo formulário
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
