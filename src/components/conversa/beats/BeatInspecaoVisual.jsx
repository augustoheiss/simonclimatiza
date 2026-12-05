// src/components/conversa/beats/BeatInspecaoVisual.jsx
import React, { useState } from 'react';
import { Eye, CheckCircle2, AlertTriangle, ZoomIn } from 'lucide-react';
import Balao from '../Balao';
import TextoConversa from '../TextoConversa';

/**
 * BeatInspecaoVisual — Beat onde o técnico inspeciona um esquema/slide ou foto real de obra.
 * Suporta tema claro ("Laudo de Campo") e escuro ("Oficina Noturna").
 */
export default function BeatInspecaoVisual({
  beat,
  respostaSalva,
  onResponder,
  modoTranscricao = false,
  isLightMode = true,
  modoApresentacao = false,
}) {
  const [erroImagem, setErroImagem] = useState(false);
  const [ampliado, setAmpliado] = useState(false);

  const opcoes = beat.pontos || beat.opcoes || [];
  const opcaoCorreta = opcoes.find((o) => o.correta);
  const idEscolhido = modoTranscricao ? opcaoCorreta?.id : respostaSalva;
  const respondido = Boolean(idEscolhido);
  const opcaoSelecionada = opcoes.find((o) => o.id === idEscolhido) || opcaoCorreta;

  const handleEscolher = (opcao) => {
    if (respondido) return;
    onResponder?.(beat.id, opcao.id, Boolean(opcao.correta));
  };

  return (
    <div
      className={`my-5 rounded-2xl border p-4 sm:p-6 shadow-sm ${
        isLightMode
          ? 'bg-white border-emerald-300'
          : 'bg-slate-900/95 border-emerald-500/35 shadow-lg'
      }`}
      role="region"
      aria-label={beat.titulo || 'Inspeção Visual de Campo'}
    >
      {/* Cabeçalho */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <span
          className={`inline-flex items-center gap-2 text-xs font-extrabold px-2.5 py-1 rounded-md border ${
            isLightMode
              ? 'bg-emerald-50 text-emerald-900 border-emerald-300'
              : 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30'
          }`}
        >
          <Eye className="w-3.5 h-3.5" aria-hidden="true" />
          {beat.titulo || 'Inspeção visual de obra'}
        </span>
      </div>

      {/* Enunciado */}
      <div
        className={`leading-relaxed mb-4 ${
          modoApresentacao ? 'text-base sm:text-lg' : 'text-sm sm:text-[15px]'
        } ${isLightMode ? 'text-[#12303f]' : 'text-slate-100'}`}
      >
        <TextoConversa texto={beat.enunciado} />
      </div>

      {/* Imagem / Slide técnico opcional com zoom acessível */}
      {beat.imagem && !erroImagem && (
        <div
          className={`mb-4 rounded-xl overflow-hidden border ${
            isLightMode
              ? 'border-[#d3dde3] bg-[#f2f6f8]'
              : 'border-slate-700/80 bg-slate-950'
          }`}
        >
          <div className="relative">
            <img
              src={beat.imagem}
              alt={beat.legendaImagem || beat.titulo || 'Esquema técnico para inspeção'}
              onError={() => setErroImagem(true)}
              loading="lazy"
              className={`w-full object-contain transition-all duration-200 ${
                ampliado ? 'max-h-[560px]' : 'max-h-[280px]'
              }`}
            />
            <button
              type="button"
              onClick={() => setAmpliado((v) => !v)}
              className="absolute bottom-2 right-2 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-[#12303f]/90 hover:bg-[#12303f] text-white border border-white/25 cursor-pointer"
            >
              <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
              {ampliado ? 'Reduzir' : 'Ampliar imagem'}
            </button>
          </div>
          {beat.legendaImagem && (
            <div
              className={`px-3 py-2 text-xs border-t ${
                isLightMode
                  ? 'text-[#556873] border-[#d3dde3] bg-white'
                  : 'text-slate-300 border-slate-800 bg-slate-900/70'
              }`}
            >
              {beat.legendaImagem}
            </div>
          )}
        </div>
      )}

      {/* Lista de pontos de inspeção */}
      <div className="space-y-2.5" role="group" aria-label="Pontos de inspeção">
        {opcoes.map((ponto, idx) => {
          const selecionado = idEscolhido === ponto.id;
          let classes = isLightMode
            ? 'bg-[#f2f6f8]/70 hover:bg-white border-[#d3dde3] hover:border-emerald-600 text-[#12303f]'
            : 'bg-slate-800/85 hover:bg-slate-800 border-slate-700 text-slate-100';

          if (respondido) {
            if (ponto.correta) {
              classes = isLightMode
                ? 'bg-emerald-50 border-emerald-600 text-emerald-950'
                : 'bg-emerald-950/75 border-emerald-500/70 text-emerald-100';
            } else if (selecionado && !ponto.correta) {
              classes = isLightMode
                ? 'bg-rose-50 border-rose-500 text-rose-950'
                : 'bg-rose-950/75 border-rose-500/70 text-rose-100';
            } else {
              classes = isLightMode
                ? 'bg-[#f2f6f8]/50 border-[#d3dde3] text-[#556873] opacity-75'
                : 'bg-slate-900/50 border-slate-800 text-slate-300 opacity-70';
            }
          }

          return (
            <button
              key={ponto.id}
              type="button"
              disabled={respondido}
              onClick={() => handleEscolher(ponto)}
              className={`w-full text-left px-4 py-3 rounded-xl border transition-all flex items-start justify-between gap-3 ${
                modoApresentacao ? 'text-sm sm:text-base' : 'text-xs sm:text-sm'
              } ${respondido ? 'cursor-default' : 'cursor-pointer'} ${classes}`}
            >
              <div className="flex items-start gap-2.5 min-w-0 flex-1">
                <span
                  className={`inline-flex items-center justify-center w-6 h-6 rounded-md border text-xs font-bold flex-shrink-0 mt-0.5 ${
                    isLightMode
                      ? 'bg-white border-[#d3dde3] text-emerald-800'
                      : 'bg-slate-900/90 border-slate-700 text-emerald-300'
                  }`}
                >
                  {idx + 1}
                </span>
                <span className="leading-relaxed min-w-0 flex-1 break-words">
                  <TextoConversa texto={ponto.rotulo || ponto.texto} />
                </span>
              </div>
              {respondido && ponto.correta && (
                <CheckCircle2
                  className={`w-4 h-4 flex-shrink-0 mt-0.5 ${
                    isLightMode ? 'text-emerald-700' : 'text-emerald-400'
                  }`}
                  aria-label="Ponto correto"
                />
              )}
              {respondido && selecionado && !ponto.correta && (
                <AlertTriangle
                  className={`w-4 h-4 flex-shrink-0 mt-0.5 ${
                    isLightMode ? 'text-rose-700' : 'text-rose-400'
                  }`}
                  aria-label="Ponto incorreto"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Feedback dos personagens */}
      {respondido && Array.isArray(opcaoSelecionada?.feedback) && (
        <div
          className={`mt-4 pt-3 border-t ${
            isLightMode ? 'border-[#d3dde3]' : 'border-slate-800/80'
          }`}
          aria-live="polite"
        >
          {opcaoSelecionada.feedback.map((f, i) => (
            <Balao
              key={`${beat.id}-insp-fb-${i}`}
              quem={f.quem || 'simon'}
              emocao={f.emocao}
              texto={f.texto}
              fonte={f.fonte || beat.fonte}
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
