// src/components/conversa/DesafioModuloModal.jsx
import React, { useState, useRef } from 'react';
import { Trophy, CheckCircle2, XCircle, ArrowRight, RotateCcw, X, Award } from 'lucide-react';
import Balao from './Balao';
import TextoConversa from './TextoConversa';
import { useModalFocusTrap } from '../../hooks/useModalFocusTrap';
import { salvarStatusDesafioModulo } from '../../utils/desafioModuloStorage';

export default function DesafioModuloModal({
  desafio,
  aberto,
  onFechar,
  onConcluir,
  isLightMode = true,
}) {
  const [indiceAtual, setIndiceAtual] = useState(0);
  const [respostas, setRespostas] = useState({});
  const [finalizado, setFinalizado] = useState(false);
  const modalRef = useRef(null);
  const fecharBtnRef = useRef(null);

  useModalFocusTrap(Boolean(aberto && desafio), modalRef, onFechar, fecharBtnRef);

  const [prevModalKey, setPrevModalKey] = useState(null);
  const modalKey = aberto && desafio ? `${desafio.moduloId || 'mod'}` : null;
  if (modalKey !== prevModalKey) {
    setPrevModalKey(modalKey);
    if (modalKey) {
      setIndiceAtual(0);
      setRespostas({});
      setFinalizado(false);
    }
  }

  if (!aberto || !desafio) return null;

  const questoes = Array.isArray(desafio.questoes) ? desafio.questoes : [];
  const totalQuestoes = questoes.length;
  const questaoAtual = questoes[indiceAtual];
  const respostaAtual = questaoAtual ? respostas[questaoAtual.id] : null;
  const opcoesAtuais = questaoAtual?.opcoes || [];
  const opcaoEscolhida = opcoesAtuais.find((o) => o.id === respostaAtual);

  const acertosTotais = questoes.reduce((acc, q) => {
    const idResp = respostas[q.id];
    const op = (q.opcoes || []).find((o) => o.id === idResp);
    return acc + (op?.correta ? 1 : 0);
  }, 0);

  const handleSelecionar = (opcao) => {
    if (!questaoAtual || respostaAtual) return;
    setRespostas((prev) => ({
      ...prev,
      [questaoAtual.id]: opcao.id,
    }));
  };

  const handleAvancar = () => {
    if (indiceAtual + 1 < totalQuestoes) {
      setIndiceAtual((i) => i + 1);
    } else {
      setFinalizado(true);
      try {
        const payload = {
          concluido: true,
          acertos: acertosTotais,
          total: totalQuestoes,
          aprovado: acertosTotais >= Math.ceil(totalQuestoes * 0.6),
          data: new Date().toISOString(),
        };
        salvarStatusDesafioModulo(desafio.cursoId, desafio.moduloId, payload);
        onConcluir?.(payload);
      } catch {
        // Ignora erro de quota
      }
    }
  };

  const handleReiniciar = () => {
    setIndiceAtual(0);
    setRespostas({});
    setFinalizado(false);
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-xs overflow-y-auto ${
        isLightMode ? 'bg-[#12303f]/65' : 'bg-slate-950/85'
      }`}
      role="dialog"
      aria-modal="true"
      aria-label={`Desafio da Rodada: ${desafio.titulo}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onFechar?.();
      }}
    >
      <div
        ref={modalRef}
        tabIndex={-1}
        className={`relative w-full max-w-2xl rounded-2xl border-2 shadow-2xl overflow-hidden my-8 focus:outline-none ${
          isLightMode
            ? 'border-amber-400 bg-white text-[#12303f]'
            : 'border-amber-500/50 bg-slate-900 text-slate-100'
        }`}
      >
        {/* Cabeçalho */}
        <header
          className={`px-5 py-4 border-b flex items-center justify-between gap-3 ${
            isLightMode
              ? 'border-[#d3dde3] bg-amber-50/70'
              : 'border-slate-800 bg-gradient-to-r from-slate-900 via-amber-950/30 to-slate-900'
          }`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <div
              className={`w-10 h-10 rounded-xl border flex items-center justify-center flex-shrink-0 ${
                isLightMode
                  ? 'bg-amber-100 border-amber-300'
                  : 'bg-amber-500/20 border-amber-400/40'
              }`}
            >
              <Trophy
                className={`w-5 h-5 ${isLightMode ? 'text-[#b8430a]' : 'text-amber-400'}`}
                aria-hidden="true"
              />
            </div>
            <div className="min-w-0">
              <span
                className={`block text-xs font-bold ${
                  isLightMode ? 'text-[#b8430a]' : 'text-amber-300'
                }`}
              >
                Desafio da rodada · Certificação do módulo
              </span>
              <h3
                className={`font-serif-laudo text-sm sm:text-base font-bold break-words ${
                  isLightMode ? 'text-[#12303f]' : 'text-white'
                }`}
              >
                {desafio.titulo}
              </h3>
            </div>
          </div>

          <button
            ref={fecharBtnRef}
            type="button"
            onClick={onFechar}
            className={`w-9 h-9 rounded-lg transition-colors cursor-pointer flex items-center justify-center flex-shrink-0 ${
              isLightMode
                ? 'text-[#556873] hover:text-[#12303f] hover:bg-white'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
            aria-label="Fechar Desafio da Rodada"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </header>

        {/* Corpo */}
        <div className="p-5 sm:p-6 max-h-[75vh] overflow-y-auto">
          {!finalizado && questaoAtual ? (
            <div>
              {desafio.contextoInicial && indiceAtual === 0 && (
                <div
                  className={`mb-4 px-4 py-3 rounded-xl border text-[13px] sm:text-sm leading-relaxed ${
                    isLightMode
                      ? 'bg-[#f2f6f8] border-[#d3dde3] text-[#12303f]'
                      : 'bg-slate-950/80 border-slate-800 text-slate-200'
                  }`}
                >
                  <TextoConversa texto={desafio.contextoInicial} />
                </div>
              )}

              <div
                className={`flex items-center justify-between text-[13px] font-bold mb-3 ${
                  isLightMode ? 'text-[#556873]' : 'text-slate-300'
                }`}
              >
                <span>
                  Questão {indiceAtual + 1} de {totalQuestoes}
                </span>
                <span className={isLightMode ? 'text-[#b8430a]' : 'text-amber-300'}>
                  Acertos parciais: {acertosTotais}
                </span>
              </div>

              <div
                className={`mb-4 text-sm sm:text-base font-bold leading-relaxed ${
                  isLightMode ? 'text-[#12303f]' : 'text-white'
                }`}
              >
                <TextoConversa texto={questaoAtual.enunciado} />
              </div>

              <div className="space-y-2.5">
                {opcoesAtuais.map((op, idx) => {
                  const selecionada = respostaAtual === op.id;
                  let estilo = isLightMode
                    ? 'bg-[#f2f6f8]/70 hover:bg-white border-[#d3dde3] hover:border-[#176788] text-[#12303f]'
                    : 'bg-slate-800/90 hover:bg-slate-800 border-slate-700 text-slate-100';

                  if (respostaAtual) {
                    if (op.correta) {
                      estilo = isLightMode
                        ? 'bg-emerald-50 border-emerald-600 text-emerald-950'
                        : 'bg-emerald-950/80 border-emerald-500/70 text-emerald-100';
                    } else if (selecionada && !op.correta) {
                      estilo = isLightMode
                        ? 'bg-rose-50 border-rose-500 text-rose-950'
                        : 'bg-rose-950/80 border-rose-500/70 text-rose-100';
                    } else {
                      estilo = isLightMode
                        ? 'bg-[#f2f6f8]/50 border-[#d3dde3] text-[#556873] opacity-75'
                        : 'bg-slate-900/50 border-slate-800 text-slate-400 opacity-70';
                    }
                  }

                  return (
                    <button
                      key={op.id}
                      type="button"
                      disabled={Boolean(respostaAtual)}
                      onClick={() => handleSelecionar(op)}
                      className={`w-full text-left px-4 py-3 rounded-xl border text-[13px] sm:text-sm transition-all flex items-start justify-between gap-3 ${
                        respostaAtual ? 'cursor-default' : 'cursor-pointer'
                      } ${estilo}`}
                    >
                      <div className="flex items-start gap-2.5 min-w-0">
                        <span
                          className={`inline-flex items-center justify-center w-6 h-6 rounded-md border text-xs font-bold flex-shrink-0 mt-0.5 ${
                            isLightMode
                              ? 'bg-white border-[#d3dde3] text-[#b8430a]'
                              : 'bg-slate-950 border-slate-700 text-amber-300'
                          }`}
                        >
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span className="leading-relaxed min-w-0 break-words">
                          <TextoConversa texto={op.texto} />
                        </span>
                      </div>
                      {respostaAtual && op.correta && (
                        <CheckCircle2
                          className={`w-4 h-4 flex-shrink-0 mt-0.5 ${
                            isLightMode ? 'text-emerald-700' : 'text-emerald-400'
                          }`}
                        />
                      )}
                      {respostaAtual && selecionada && !op.correta && (
                        <XCircle
                          className={`w-4 h-4 flex-shrink-0 mt-0.5 ${
                            isLightMode ? 'text-rose-700' : 'text-rose-400'
                          }`}
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {respostaAtual && opcaoEscolhida && (
                <div
                  className={`mt-4 pt-3 border-t ${
                    isLightMode ? 'border-[#d3dde3]' : 'border-slate-800'
                  }`}
                >
                  {Array.isArray(opcaoEscolhida.feedback) ? (
                    opcaoEscolhida.feedback.map((f, i) => (
                      <Balao
                        key={i}
                        quem={f.quem || 'simon'}
                        emocao={f.emocao}
                        texto={f.texto}
                        compacto
                        isLightMode={isLightMode}
                      />
                    ))
                  ) : opcaoEscolhida.explicacao ? (
                    <Balao
                      quem={opcaoEscolhida.quem || (opcaoEscolhida.correta ? 'simon' : 'bia')}
                      emocao={opcaoEscolhida.correta ? 'animado' : 'alerta'}
                      texto={opcaoEscolhida.explicacao}
                      compacto
                      isLightMode={isLightMode}
                    />
                  ) : null}

                  <div className="mt-4 flex justify-end">
                    <button
                      type="button"
                      onClick={handleAvancar}
                      className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-colors cursor-pointer ${
                        isLightMode
                          ? 'bg-[#176788] hover:bg-[#12303f] text-white'
                          : 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                      }`}
                    >
                      <span>
                        {indiceAtual + 1 < totalQuestoes
                          ? 'Próxima Questão'
                          : 'Ver Resultado da Rodada'}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-4">
              <div
                className={`w-16 h-16 rounded-2xl border-2 flex items-center justify-center mx-auto mb-4 ${
                  isLightMode
                    ? 'bg-amber-100 border-amber-300'
                    : 'bg-amber-500/20 border-amber-400/50'
                }`}
              >
                <Award
                  className={`w-8 h-8 ${isLightMode ? 'text-[#b8430a]' : 'text-amber-400'}`}
                />
              </div>
              <h4
                className={`font-serif-laudo text-lg sm:text-xl font-bold mb-1 ${
                  isLightMode ? 'text-[#12303f]' : 'text-white'
                }`}
              >
                {acertosTotais >= Math.ceil(totalQuestoes * 0.6)
                  ? 'Rodada Paga! Módulo Dominado no Balcão!'
                  : 'Quase lá! Vale passar mais um café nesse módulo'}
              </h4>
              <p
                className={`text-xs sm:text-sm mb-5 ${
                  isLightMode ? 'text-[#556873]' : 'text-slate-300'
                }`}
              >
                Você acertou{' '}
                <strong className={isLightMode ? 'text-[#b8430a]' : 'text-amber-300'}>
                  {acertosTotais}
                </strong>{' '}
                de{' '}
                <strong className={isLightMode ? 'text-[#12303f]' : 'text-white'}>
                  {totalQuestoes}
                </strong>{' '}
                desafios integradores de campo.
              </p>

              <div className="max-w-lg mx-auto text-left mb-6">
                <Balao
                  quem={acertosTotais >= Math.ceil(totalQuestoes * 0.6) ? 'simon' : 'bia'}
                  emocao={acertosTotais >= Math.ceil(totalQuestoes * 0.6) ? 'animado' : 'serio'}
                  texto={
                    acertosTotais >= Math.ceil(totalQuestoes * 0.6)
                      ? desafio.falaSucesso ||
                        'Assino embaixo! Com essa leitura de física e norma, você não cai em conversa fiada nem troca peça no chute.'
                      : desafio.falaReforco ||
                        'Revise os números-chave nos guardanapos das aulas deste módulo e tente de novo para cravar 100%!'
                  }
                  compacto
                  isLightMode={isLightMode}
                />
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleReiniciar}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-[13px] font-bold border transition-colors cursor-pointer ${
                    isLightMode
                      ? 'border-[#d3dde3] bg-[#f2f6f8] hover:bg-white text-[#12303f]'
                      : 'border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-100'
                  }`}
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  Refazer desafio
                </button>
                <button
                  type="button"
                  onClick={onFechar}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-[13px] font-extrabold transition-colors cursor-pointer ${
                    isLightMode
                      ? 'bg-[#176788] hover:bg-[#12303f] text-white'
                      : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  Concluir e voltar à aula
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
