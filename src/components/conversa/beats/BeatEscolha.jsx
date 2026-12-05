// src/components/conversa/beats/BeatEscolha.jsx
import React, { useEffect, useRef } from 'react';
import Balao from '../Balao';
import TextoConversa from '../TextoConversa';
import { HelpCircle, CheckCircle2, Sparkles } from 'lucide-react';

/**
 * BeatEscolha — Momento "Aposta" (pré-teste / geração).
 * Suporta tema claro ("Laudo de Campo") e escuro ("Oficina Noturna").
 */
export default function BeatEscolha({
  beat,
  respostaSalva,
  onResponder,
  autoFocusOpcoes = false,
  isLightMode = true,
  modoApresentacao = false,
}) {
  const primeiraOpcaoRef = useRef(null);
  const opcaoSelecionada = beat.opcoes?.find((o) => o.id === respostaSalva) || null;

  useEffect(() => {
    if (autoFocusOpcoes && !respostaSalva && primeiraOpcaoRef.current) {
      primeiraOpcaoRef.current.focus();
    }
  }, [autoFocusOpcoes, respostaSalva]);

  return (
    <div
      role="group"
      aria-labelledby={`pergunta-${beat.id}`}
      className={`my-5 rounded-2xl border p-5 shadow-sm ${
        isLightMode
          ? 'border-[#bfd7e4] bg-white'
          : 'border-sky-500/35 bg-slate-900/90 shadow-lg'
      }`}
    >
      <div
        className={`flex items-center gap-2 text-xs font-extrabold mb-2 ${
          isLightMode ? 'text-[#176788]' : 'text-sky-400'
        }`}
      >
        <HelpCircle className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
        <span>Sua aposta no balcão</span>
      </div>

      <p
        id={`pergunta-${beat.id}`}
        className={`font-bold leading-snug mb-4 ${
          modoApresentacao ? 'text-base sm:text-xl' : 'text-sm sm:text-base'
        } ${isLightMode ? 'text-[#12303f]' : 'text-slate-100'}`}
      >
        <TextoConversa texto={beat.pergunta} />
      </p>

      <div className="grid grid-cols-1 gap-2.5">
        {(beat.opcoes || []).map((opcao, idx) => {
          const selecionada = respostaSalva === opcao.id;
          const jaRespondeu = Boolean(respostaSalva);
          const destacarIdeal = jaRespondeu && opcao.ideal;

          let estiloBotao = isLightMode
            ? 'border-[#d3dde3] bg-[#f2f6f8]/70 text-[#12303f] hover:bg-white hover:border-[#176788]'
            : 'border-slate-700 bg-slate-800/80 text-slate-200 hover:bg-slate-800 hover:border-sky-400/50';

          if (selecionada && opcao.ideal) {
            estiloBotao = isLightMode
              ? 'border-emerald-600 bg-emerald-50 text-emerald-950'
              : 'border-emerald-500 bg-emerald-950/50 text-emerald-100';
          } else if (selecionada && !opcao.ideal) {
            estiloBotao = isLightMode
              ? 'border-amber-600 bg-amber-50 text-amber-950'
              : 'border-amber-500 bg-amber-950/40 text-amber-100';
          } else if (destacarIdeal) {
            estiloBotao = isLightMode
              ? 'border-emerald-400 bg-emerald-50/60 text-emerald-900'
              : 'border-emerald-500/50 bg-emerald-950/25 text-emerald-200';
          }

          return (
            <button
              key={opcao.id}
              ref={idx === 0 ? primeiraOpcaoRef : null}
              type="button"
              onClick={() => onResponder(beat.id, opcao.id)}
              aria-pressed={selecionada}
              className={`w-full text-left px-4 py-3 rounded-xl border font-medium transition-all duration-150 cursor-pointer flex items-start gap-3 focus:outline-none focus:ring-2 focus:ring-[#176788] ${
                modoApresentacao ? 'text-sm sm:text-base' : 'text-xs sm:text-sm'
              } ${estiloBotao}`}
            >
              <span
                className={`w-6 h-6 rounded-lg border flex items-center justify-center text-xs font-extrabold flex-shrink-0 mt-0.5 ${
                  isLightMode
                    ? 'bg-white border-[#d3dde3] text-[#176788]'
                    : 'bg-slate-900/80 border-slate-600 text-sky-300'
                }`}
                aria-hidden="true"
              >
                {String(opcao.id).toUpperCase()}
              </span>
              <span className="flex-1 min-w-0 break-words leading-relaxed">
                <TextoConversa texto={opcao.texto} />
              </span>
              {destacarIdeal && (
                <span
                  className={`inline-flex items-center gap-1 text-xs font-bold flex-shrink-0 mt-0.5 ${
                    isLightMode ? 'text-emerald-800' : 'text-emerald-300'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span className="hidden sm:inline">Visão de elite</span>
                </span>
              )}
              {selecionada && !opcao.ideal && (
                <span
                  className={`inline-flex items-center gap-1 text-xs font-bold flex-shrink-0 mt-0.5 ${
                    isLightMode ? 'text-amber-800' : 'text-amber-300'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Sua escolha</span>
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Reação do elenco */}
      {opcaoSelecionada && Array.isArray(opcaoSelecionada.reacao) && (
        <div
          aria-live="polite"
          className={`mt-4 pt-3 border-t ${
            isLightMode ? 'border-[#d3dde3]' : 'border-slate-800'
          }`}
        >
          {opcaoSelecionada.reacao.map((fala, i) => (
            <Balao
              key={`${opcaoSelecionada.id}-reacao-${i}`}
              quem={fala.quem}
              emocao={fala.emocao}
              texto={fala.texto}
              fonte={fala.fonte || beat.fonte}
              compacto
              isLightMode={isLightMode}
              modoApresentacao={modoApresentacao}
            />
          ))}
        </div>
      )}
    </div>
  );
}
