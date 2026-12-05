// src/components/conversa/beats/BeatCalculadoraCampo.jsx
import React, { useState } from 'react';
import { Calculator, CheckCircle2, XCircle, Gauge } from 'lucide-react';
import Balao from '../Balao';
import TextoConversa from '../TextoConversa';

/**
 * BeatCalculadoraCampo — Simulador interativo de cálculo de campo no balcão.
 * Suporta tema claro ("Laudo de Campo") e escuro ("Oficina Noturna").
 * Sem spoiler da resposta no placeholder do input.
 */
export default function BeatCalculadoraCampo({
  beat,
  respostaSalva,
  onResponder,
  modoTranscricao = false,
  isLightMode = true,
  modoApresentacao = false,
}) {
  const [valorInput, setValorInput] = useState('');

  const tolerancia = typeof beat.tolerancia === 'number' ? beat.tolerancia : 0.15;
  const alvoNumerico = Number(beat.respostaCorreta);

  const verificarAcerto = (val) => {
    const num = Number(String(val).replace(',', '.'));
    if (Number.isNaN(num)) return false;
    return Math.abs(num - alvoNumerico) <= tolerancia;
  };

  const respondido =
    modoTranscricao ||
    (respostaSalva !== undefined && respostaSalva !== null && respostaSalva !== '');

  const valorEfetivo = modoTranscricao ? beat.respostaCorreta : respostaSalva;
  const acertou = respondido ? verificarAcerto(valorEfetivo) : false;

  const submeterValor = (val) => {
    if (respondido) return;
    const textoVal = String(val).trim();
    if (!textoVal) return;
    const ok = verificarAcerto(textoVal);
    onResponder?.(beat.id, textoVal, ok);
  };

  const handleSubmitForm = (e) => {
    e.preventDefault();
    submeterValor(valorInput);
  };

  const falasFeedback = acertou
    ? beat.explicacaoSucesso || []
    : beat.explicacaoErro || beat.explicacaoSucesso || [];

  return (
    <div
      className={`my-5 rounded-2xl border p-4 sm:p-6 shadow-sm ${
        isLightMode
          ? 'bg-white border-[#bfd7e4]'
          : 'bg-slate-900/95 border-sky-400/35 shadow-lg'
      }`}
      role="region"
      aria-label={beat.titulo || 'Simulador de Cálculo de Campo'}
    >
      {/* Cabeçalho do Simulador */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span
          className={`inline-flex items-center gap-2 text-xs font-extrabold px-2.5 py-1 rounded-md border ${
            isLightMode
              ? 'bg-[#e0f2fe] text-[#12303f] border-[#7dd3fc]'
              : 'bg-sky-500/15 text-sky-300 border-sky-400/30'
          }`}
        >
          <Calculator className="w-3.5 h-3.5" aria-hidden="true" />
          {beat.titulo || 'Cálculo no guardanapo'}
        </span>
        {beat.formula && (
          <span
            className={`text-xs cad-valor-medido px-2.5 py-1 rounded border ${
              isLightMode
                ? 'bg-[#f2f6f8] text-[#b8430a] border-[#d3dde3]'
                : 'bg-slate-950 text-amber-300 border-slate-700'
            }`}
          >
            {beat.formula}
          </span>
        )}
      </div>

      {/* Enunciado */}
      <div
        className={`leading-relaxed mb-4 ${
          modoApresentacao ? 'text-base sm:text-lg' : 'text-sm sm:text-[15px]'
        } ${isLightMode ? 'text-[#12303f]' : 'text-slate-100'}`}
      >
        <TextoConversa texto={beat.enunciado} />
      </div>

      {/* Visor de Leituras do Manifold / Termômetro */}
      {Array.isArray(beat.leituras) && beat.leituras.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-4">
          {beat.leituras.map((leitura, idx) => (
            <div
              key={idx}
              className={`rounded-xl px-3.5 py-2.5 border flex flex-col justify-between ${
                isLightMode
                  ? 'bg-[#f2f6f8] border-[#d3dde3]'
                  : 'bg-slate-950/90 border-slate-700/80'
              }`}
            >
              <span
                className={`text-xs font-semibold flex items-center gap-1.5 ${
                  isLightMode ? 'text-[#556873]' : 'text-slate-300'
                }`}
              >
                <Gauge
                  className={`w-3 h-3 flex-shrink-0 ${
                    isLightMode ? 'text-[#176788]' : 'text-sky-400'
                  }`}
                  aria-hidden="true"
                />
                {leitura.rotulo}
              </span>
              <span
                className={`text-base sm:text-lg cad-valor-medido font-extrabold mt-0.5 ${
                  isLightMode ? 'text-[#12303f]' : 'text-sky-300'
                }`}
              >
                {leitura.valor}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Botões de Resposta Rápida */}
      {Array.isArray(beat.opcoesRapidas) && beat.opcoesRapidas.length > 0 && (
        <div className="mb-3">
          <span
            className={`block text-xs mb-2 font-medium ${
              isLightMode ? 'text-[#556873]' : 'text-slate-300'
            }`}
          >
            Toque no resultado calculado ou digite abaixo:
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {beat.opcoesRapidas.map((op, idx) => {
              const opStr = String(op);
              const selecionado = respondido && String(valorEfetivo) === opStr;
              const ehCorreta = verificarAcerto(op);

              let estiloBtn = isLightMode
                ? 'bg-[#f2f6f8] hover:bg-white text-[#12303f] border-[#d3dde3] hover:border-[#176788]'
                : 'bg-slate-800/90 hover:bg-slate-700/90 text-slate-100 border-slate-600/80';

              if (respondido) {
                if (ehCorreta) {
                  estiloBtn = isLightMode
                    ? 'bg-emerald-50 text-emerald-950 border-emerald-600 font-bold'
                    : 'bg-emerald-950/80 text-emerald-200 border-emerald-500/70 font-bold';
                } else if (selecionado && !ehCorreta) {
                  estiloBtn = isLightMode
                    ? 'bg-rose-50 text-rose-950 border-rose-500'
                    : 'bg-rose-950/80 text-rose-200 border-rose-500/70';
                } else {
                  estiloBtn = isLightMode
                    ? 'bg-[#f2f6f8]/60 text-[#556873] border-[#d3dde3] opacity-70'
                    : 'bg-slate-900/50 text-slate-400 border-slate-800 opacity-70';
                }
              }

              return (
                <button
                  key={opStr}
                  type="button"
                  disabled={respondido}
                  onClick={() => submeterValor(opStr)}
                  className={`px-3 py-2.5 rounded-xl border text-sm cad-valor-medido font-semibold transition-all flex items-center justify-center gap-1.5 ${
                    respondido ? 'cursor-default' : 'cursor-pointer'
                  } ${estiloBtn}`}
                >
                  <span
                    className={`text-xs mr-0.5 ${
                      isLightMode ? 'text-[#556873]' : 'text-slate-300'
                    }`}
                  >
                    {idx + 1}.
                  </span>
                  <span>
                    {opStr} {beat.unidade || ''}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Campo numérico direto — sem spoiler do gabarito no placeholder */}
      {!respondido && (
        <form onSubmit={handleSubmitForm} className="flex flex-wrap items-center gap-2 mt-2">
          <label htmlFor={`calc-input-${beat.id}`} className="sr-only">
            Digite o valor calculado em {beat.unidade || 'unidades'}
          </label>
          <div className="relative flex items-center">
            <input
              id={`calc-input-${beat.id}`}
              type="text"
              inputMode="decimal"
              value={valorInput}
              onChange={(e) => setValorInput(e.target.value)}
              placeholder="Digite o valor…"
              className={`w-40 px-3.5 py-2 rounded-xl border cad-valor-medido text-sm focus:outline-none focus:ring-2 focus:ring-[#176788] ${
                isLightMode
                  ? 'bg-white border-[#d3dde3] text-[#12303f] placeholder:text-[#6b7c86]'
                  : 'bg-slate-950 border-slate-600 text-slate-100 placeholder:text-slate-400'
              }`}
            />
            {beat.unidade && (
              <span
                className={`ml-2 text-xs cad-valor-medido font-bold ${
                  isLightMode ? 'text-[#12303f]' : 'text-slate-300'
                }`}
              >
                {beat.unidade}
              </span>
            )}
          </div>
          <button
            type="submit"
            disabled={!valorInput.trim()}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold disabled:opacity-40 transition-all cursor-pointer ${
              isLightMode
                ? 'bg-[#176788] hover:bg-[#12303f] text-white'
                : 'bg-sky-500 hover:bg-sky-400 text-slate-950'
            }`}
          >
            Conferir cálculo
          </button>
        </form>
      )}

      {/* Feedback pós-resposta */}
      {respondido && (
        <div
          className={`mt-4 pt-3 border-t ${
            isLightMode ? 'border-[#d3dde3]' : 'border-slate-800/90'
          }`}
          aria-live="polite"
        >
          <div className="flex items-center gap-2 mb-2">
            {acertou ? (
              <span
                className={`inline-flex items-center gap-1.5 text-xs font-extrabold ${
                  isLightMode ? 'text-emerald-800' : 'text-emerald-400'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                Cálculo exato: {beat.respostaCorreta} {beat.unidade || ''}
              </span>
            ) : (
              <span
                className={`inline-flex items-center gap-1.5 text-xs font-extrabold ${
                  isLightMode ? 'text-[#b8430a]' : 'text-amber-400'
                }`}
              >
                <XCircle className="w-4 h-4" aria-hidden="true" />
                Você anotou {valorEfetivo} {beat.unidade || ''} — o valor correto é{' '}
                {beat.respostaCorreta} {beat.unidade || ''}
              </span>
            )}
          </div>

          {falasFeedback.map((f, i) => (
            <Balao
              key={`${beat.id}-fb-${i}`}
              quem={f.quem || 'bia'}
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
