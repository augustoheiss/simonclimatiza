import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { linkWhatsApp } from '../../data/contato';

const COMPROMISSOS = [
  'Atendimento direto com a equipe de engenharia.',
  'Visita técnica para mapear os equipamentos e verificar a situação do PMOC.',
  'Seus dados são usados só para este contato.',
];

// Antes esta seção anunciava "vagas limitadas" e "durabilidade vitalícia". Não havia limite de vagas
// confirmado nem como sustentar "vitalícia", então o texto só diz o que a Simon efetivamente entrega.
export default function ScarcityCtaSection() {
  return (
    <section
      id="diagnostico"
      className="tema-laudo secao-laudo secao-laudo--escura fundo-grade-escura"
      aria-labelledby="diagnostico-titulo"
    >
      <div className="miolo grid gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-14 items-center">
        <div>
          <p className="eyebrow-laudo eyebrow-laudo--claro">Diagnóstico técnico em campo</p>
          <h2 id="diagnostico-titulo" className="mt-3 text-3xl sm:text-4xl lg:text-[2.6rem] text-white leading-[1.12]">
            Atendimento por agenda, com engenheiro responsável
          </h2>

          <blockquote className="mt-6 max-w-[38rem] border-l-4 border-ciano-instrumento pl-5 text-base sm:text-lg text-slate-100 leading-relaxed">
            A engenharia de precisão exige tempo em cada instalação. Por isso a Simon atende uma carteira de clientes
            corporativos que consegue acompanhar de perto, para os equipamentos renderem mais e durarem mais.
            <footer className="mt-3 text-sm font-medium text-ciano-instrumento">
              Corpo de engenharia · Simon Climatização
            </footer>
          </blockquote>
        </div>

        <div className="rounded-xl border border-white/15 bg-white/[0.06] p-6 sm:p-7 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.55)]">
          <p className="font-serif-laudo text-xl font-semibold text-white">Solicite uma avaliação do seu parque</p>
          <p className="mt-1.5 text-sm text-slate-300 leading-relaxed">
            São Paulo, Grande São Paulo e interior do estado. Resposta direta com a equipe técnica.
          </p>

          <div className="mt-6 flex flex-col gap-3">
            <a
              href={linkWhatsApp('Olá! Gostaria de agendar um diagnóstico técnico.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-laudo-claro w-full"
            >
              <MessageCircle className="w-4 h-4 text-refrigerante-escuro shrink-0" aria-hidden="true" />
              <span>Agendar diagnóstico pelo WhatsApp</span>
              <ArrowRight className="w-4 h-4 text-refrigerante-escuro shrink-0" aria-hidden="true" />
            </a>
            <Link
              to="/contato"
              className="inline-flex min-h-[3rem] w-full items-center justify-center rounded-md border border-white/30 bg-transparent hover:bg-white/10 text-white font-semibold px-6 py-3 text-sm transition-colors"
            >
              Enviar pelo formulário
            </Link>
          </div>

          <ul className="mt-6 pt-5 border-t border-white/15 space-y-2.5 text-sm text-slate-200">
            {COMPROMISSOS.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-ciano-instrumento shrink-0 mt-0.5" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
