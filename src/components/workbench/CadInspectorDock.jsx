// src/components/workbench/CadInspectorDock.jsx
// Painel de Tabelas, Alertas de Campo e Grandezas Físicas da Aula.
// Tema unificado: "Laudo de Campo" (claro) e "Oficina Noturna" (escuro).
// Corrige o botão expandir/reduzir que antes travava sem modal no useSimonActionGate.

import React, { useState } from 'react';
import DOMPurify from 'dompurify';
import {
  Table2,
  Info,
  Gauge,
  X,
  Maximize2,
  Minimize2,
  ChevronRight,
  ChevronLeft,
  Flame,
  Wrench,
} from 'lucide-react';

function SafeTableHTML({ html, isLightMode, cursoId }) {
  if (!html) return null;
  const htmlLimpo = String(html).replace(/\*\*([^*\n<]{2,120})\*\*/g, '<strong>$1</strong>');
  const clean = DOMPurify.sanitize(htmlLimpo, {
    FORCE_BODY: true,
    ADD_TAGS: ['style', 'input', 'label'],
    ADD_ATTR: ['checked', 'name', 'id', 'for', 'class', 'style', 'type', 'disabled', 'value'],
  });
  const classeCurso = cursoId === 'manutencao-hvac' ? 'prose-manut' : 'prose-custom';
  return (
    <div
      className={`${classeCurso} max-w-none text-[13.5px] md:text-[15px] leading-relaxed overflow-x-auto ${
        isLightMode ? 'text-[#12303f]' : 'cad-dark-prose text-slate-200'
      }`}
      dangerouslySetInnerHTML={{ __html: clean }}
    />
  );
}

export default function CadInspectorDock({
  dadosCad,
  aula,
  abaAtiva = 'tabelas', // 'tabelas' | 'infobox' | 'telemetria'
  onChangeAba,
  onCloseDock,
  isFullViewport = false,
  isLightMode = true,
}) {
  const {
    tabelas = [],
    infoboxes = [],
    grandezasGerais = [],
    grandezasDetalhadas = [],
    regraBancadaAula = null,
  } = dadosCad || {};
  const [indiceTabela, setIndiceTabela] = useState(0);
  const [indiceInfobox, setIndiceInfobox] = useState(0);
  const [expandido, setExpandido] = useState(false);
  const [prevAulaId, setPrevAulaId] = useState(aula?.id);

  if (aula?.id !== prevAulaId) {
    setPrevAulaId(aula?.id);
    setIndiceTabela(0);
    setIndiceInfobox(0);
  }

  const abaEfetiva =
    abaAtiva === 'tabelas' && tabelas.length === 0
      ? infoboxes.length > 0
        ? 'infobox'
        : 'telemetria'
      : abaAtiva === 'infobox' && infoboxes.length === 0
      ? tabelas.length > 0
        ? 'tabelas'
        : 'telemetria'
      : abaAtiva;

  const tabelaAtual = tabelas[indiceTabela] || tabelas[0] || null;
  const infoboxAtual = infoboxes[indiceInfobox] || infoboxes[0] || null;

  return (
    <div
      className={`h-full flex flex-col overflow-hidden ${
        isFullViewport
          ? 'w-full'
          : expandido
          ? 'w-full md:w-[540px] lg:w-[620px]'
          : 'w-full md:w-[370px] lg:w-[420px]'
      } ${
        isLightMode
          ? 'bg-[#f2f6f8] border-l border-[#d3dde3] text-[#12303f]'
          : 'bg-slate-900/95 border-l border-slate-800 text-slate-100'
      }`}
    >
      {/* ── Cabeçalho do Inspetor ── */}
      <div
        className={`flex-shrink-0 px-3.5 py-2.5 border-b flex items-center justify-between gap-2 ${
          isLightMode ? 'bg-white border-[#d3dde3]' : 'bg-slate-950 border-slate-800'
        }`}
      >
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => onChangeAba?.('tabelas')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              abaEfetiva === 'tabelas'
                ? isLightMode
                  ? 'bg-[#176788] text-white'
                  : 'bg-sky-500 text-slate-950'
                : isLightMode
                ? 'text-[#12303f] hover:bg-[#f2f6f8]'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <Table2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Tabelas ({tabelas.length})</span>
          </button>

          <button
            type="button"
            onClick={() => onChangeAba?.('infobox')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              abaEfetiva === 'infobox'
                ? isLightMode
                  ? 'bg-emerald-800 text-white'
                  : 'bg-emerald-500 text-slate-950'
                : isLightMode
                ? 'text-[#12303f] hover:bg-[#f2f6f8]'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <Info className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Alertas ({infoboxes.length})</span>
          </button>

          <button
            type="button"
            onClick={() => onChangeAba?.('telemetria')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              abaEfetiva === 'telemetria'
                ? isLightMode
                  ? 'bg-[#b8430a] text-white'
                  : 'bg-amber-400 text-slate-950'
                : isLightMode
                ? 'text-[#12303f] hover:bg-[#f2f6f8]'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <Gauge className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Medidas ({grandezasGerais.length})</span>
          </button>
        </div>

        {!isFullViewport && (
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setExpandido((v) => !v)}
              aria-label={expandido ? 'Reduzir largura do painel' : 'Expandir largura do painel'}
              className={`p-1.5 rounded-lg cursor-pointer hidden md:inline-flex ${
                isLightMode
                  ? 'hover:bg-[#f2f6f8] text-[#556873] hover:text-[#12303f]'
                  : 'hover:bg-slate-800 text-slate-300 hover:text-white'
              }`}
              title={expandido ? 'Reduzir largura do painel' : 'Expandir largura do painel'}
            >
              {expandido ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
            {onCloseDock && (
              <button
                type="button"
                onClick={onCloseDock}
                aria-label="Fechar painel de tabelas"
                className={`p-1.5 rounded-lg cursor-pointer ${
                  isLightMode
                    ? 'hover:bg-red-50 text-[#556873] hover:text-red-700'
                    : 'hover:bg-red-500/20 text-slate-300 hover:text-red-300'
                }`}
                title="Fechar painel de tabelas"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        )}
      </div>

      {/* ── Corpo ── */}
      <div className="flex-1 min-h-0 overflow-y-auto p-4 space-y-3">
        {abaEfetiva === 'tabelas' && (
          <>
            {tabelas.length > 0 && tabelaAtual ? (
              <div className="space-y-3">
                {tabelas.length > 1 && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    {tabelas.map((t, idx) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setIndiceTabela(idx)}
                        title={t.titulo}
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                          idx === indiceTabela
                            ? isLightMode
                              ? 'bg-[#176788] text-white border-[#12303f]'
                              : 'bg-sky-500 text-slate-950 border-sky-400'
                            : isLightMode
                            ? 'bg-white text-[#12303f] border-[#d3dde3] hover:bg-[#f2f6f8]'
                            : 'bg-slate-950 text-slate-200 border-slate-800 hover:border-slate-700'
                        }`}
                      >
                        {t.codigo}: {t.titulo.length > 30 ? `${t.titulo.slice(0, 28)}…` : t.titulo}
                      </button>
                    ))}
                  </div>
                )}

                <div
                  className={`rounded-xl border p-4 shadow-2xs ${
                    isLightMode
                      ? 'border-[#d3dde3] bg-white'
                      : 'border-slate-800 bg-slate-950'
                  }`}
                >
                  <div
                    className={`flex items-center justify-between gap-2 mb-3 pb-2 border-b ${
                      isLightMode ? 'border-[#d3dde3]' : 'border-slate-800'
                    }`}
                  >
                    <span
                      className={`text-xs font-bold px-2 py-0.5 rounded border ${
                        isLightMode
                          ? 'text-[#176788] bg-[#f2f6f8] border-[#d3dde3]'
                          : 'text-sky-300 bg-sky-500/15 border-sky-500/30'
                      }`}
                    >
                      {tabelaAtual.codigo} &bull; Tabela técnica de campo
                    </span>
                    {tabelas.length > 1 && (
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          disabled={indiceTabela === 0}
                          onClick={() => setIndiceTabela((i) => Math.max(0, i - 1))}
                          aria-label="Tabela anterior"
                          className={`p-1.5 rounded border disabled:opacity-35 cursor-pointer ${
                            isLightMode
                              ? 'bg-[#f2f6f8] border-[#d3dde3] text-[#12303f]'
                              : 'bg-slate-900 border-slate-700 text-slate-200'
                          }`}
                        >
                          <ChevronLeft className="w-3.5 h-3.5" />
                        </button>
                        <span
                          className={`valor-medido text-xs font-bold px-1 ${
                            isLightMode ? 'text-[#556873]' : 'text-slate-300'
                          }`}
                        >
                          {indiceTabela + 1}/{tabelas.length}
                        </span>
                        <button
                          type="button"
                          disabled={indiceTabela >= tabelas.length - 1}
                          onClick={() => setIndiceTabela((i) => Math.min(tabelas.length - 1, i + 1))}
                          aria-label="Próxima tabela"
                          className={`p-1.5 rounded border disabled:opacity-35 cursor-pointer ${
                            isLightMode
                              ? 'bg-[#f2f6f8] border-[#d3dde3] text-[#12303f]'
                              : 'bg-slate-900 border-slate-700 text-slate-200'
                          }`}
                        >
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                  <SafeTableHTML html={tabelaAtual.html} isLightMode={isLightMode} cursoId={aula?.cursoId} />
                </div>
              </div>
            ) : (
              <div
                className={`rounded-xl border p-6 text-center ${
                  isLightMode
                    ? 'bg-white border-[#d3dde3] text-[#556873]'
                    : 'bg-slate-950/60 border-slate-800 text-slate-300'
                }`}
              >
                <Table2 className="w-8 h-8 mx-auto mb-2 text-[#176788]" />
                <p className="text-[13px] font-semibold">
                  Os parâmetros numéricos desta aula estão disponíveis na aba Medidas e na Apostila Completa.
                </p>
              </div>
            )}
          </>
        )}

        {abaEfetiva === 'infobox' && (
          <>
            {infoboxes.length > 0 && infoboxAtual ? (
              <div className="space-y-3">
                {infoboxes.length > 1 && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    {infoboxes.map((inf, idx) => (
                      <button
                        key={inf.id}
                        type="button"
                        onClick={() => setIndiceInfobox(idx)}
                        title={inf.titulo}
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                          idx === indiceInfobox
                            ? 'bg-emerald-800 text-white border-emerald-950'
                            : isLightMode
                            ? 'bg-white text-[#12303f] border-[#d3dde3] hover:bg-[#f2f6f8]'
                            : 'bg-slate-950 text-slate-200 border-slate-800'
                        }`}
                      >
                        {inf.codigo}: {inf.titulo.length > 26 ? `${inf.titulo.slice(0, 24)}…` : inf.titulo}
                      </button>
                    ))}
                  </div>
                )}

                <div
                  className={`rounded-xl border p-4 shadow-2xs ${
                    isLightMode
                      ? 'border-emerald-300 bg-white'
                      : 'border-emerald-500/30 bg-slate-950'
                  }`}
                >
                  <div
                    className={`flex items-center justify-between gap-2 mb-3 pb-2 border-b ${
                      isLightMode ? 'border-emerald-200' : 'border-slate-800'
                    }`}
                  >
                    <span
                      className={`text-xs font-bold px-2 py-0.5 rounded border ${
                        isLightMode
                          ? 'text-emerald-900 bg-emerald-50 border-emerald-200'
                          : 'text-emerald-300 bg-emerald-500/15 border-emerald-500/30'
                      }`}
                    >
                      {infoboxAtual.codigo} &bull; Alerta e diretriz de campo
                    </span>
                  </div>
                  <SafeTableHTML html={infoboxAtual.html} isLightMode={isLightMode} cursoId={aula?.cursoId} />
                </div>
              </div>
            ) : (
              <div
                className={`rounded-xl border p-6 text-center ${
                  isLightMode
                    ? 'bg-white border-[#d3dde3] text-[#556873]'
                    : 'bg-slate-950/60 border-slate-800 text-slate-300'
                }`}
              >
                <Info className="w-8 h-8 mx-auto mb-2 text-[#176788]" />
                <p className="text-[13px] font-semibold">
                  Todos os alertas de segurança desta aula estão integrados no Papo de Balcão e na Apostila.
                </p>
              </div>
            )}
          </>
        )}

        {abaEfetiva === 'telemetria' && (
          <div className="space-y-3">
            <div
              className={`rounded-xl border p-4 ${
                isLightMode ? 'bg-white border-[#d3dde3]' : 'bg-slate-950 border-slate-800'
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                <Flame className="w-4 h-4 text-[#b8430a]" />
                <span
                  className={`text-xs font-extrabold ${
                    isLightMode ? 'text-[#12303f]' : 'text-amber-300'
                  }`}
                >
                  Grandezas medidas nesta aula
                </span>
              </div>
              <p
                className={`text-[13px] mb-3 ${
                  isLightMode ? 'text-[#556873]' : 'text-slate-300'
                }`}
              >
                Valores nominais, faixas de pressão, temperatura, torque e elétrica extraídos diretamente da apostila:
              </p>
              {grandezasGerais.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {(grandezasDetalhadas.length > 0
                    ? grandezasDetalhadas
                    : grandezasGerais.map((valor) => ({ valor, contexto: '' }))
                  ).map((item, i) => (
                    <div
                      key={i}
                      className={`p-3 rounded-lg border ${
                        isLightMode
                          ? 'bg-[#f2f6f8] border-[#d3dde3]'
                          : 'bg-slate-900 border-slate-800'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span
                          className={`text-xs font-semibold ${
                            isLightMode ? 'text-[#556873]' : 'text-slate-400'
                          }`}
                        >
                          Medida #{String(i + 1).padStart(2, '0')}
                        </span>
                        <span
                          className={`text-sm cad-valor-medido font-bold ${
                            isLightMode ? 'text-[#12303f]' : 'text-emerald-300'
                          }`}
                        >
                          {item.valor}
                        </span>
                      </div>
                      {item.contexto && (
                        <p
                          className={`text-xs leading-snug ${
                            isLightMode ? 'text-[#556873]' : 'text-slate-300'
                          }`}
                        >
                          {item.contexto}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className={`text-[13px] ${isLightMode ? 'text-[#556873]' : 'text-slate-300'}`}>
                  Nenhuma grandeza numérica isolada nesta aula.
                </p>
              )}
            </div>

            <div
              className={`rounded-xl border p-4 ${
                isLightMode
                  ? 'bg-white border-[#bfd7e4]'
                  : 'bg-sky-950/30 border-sky-500/30'
              }`}
            >
              <div className="flex items-center gap-2 mb-1.5">
                <Wrench
                  className={`w-4 h-4 ${isLightMode ? 'text-[#176788]' : 'text-sky-400'}`}
                />
                <span
                  className={`text-xs font-extrabold ${
                    isLightMode ? 'text-[#12303f]' : 'text-sky-300'
                  }`}
                >
                  Regra de bancada do Simon
                </span>
              </div>
              <p
                className={`text-[14px] leading-relaxed ${
                  isLightMode ? 'text-[#12303f]' : 'text-slate-200'
                }`}
              >
                {regraBancadaAula ||
                  'Nunca decore um número solto sem entender qual fenômeno físico o governa. Se a pressão mudou, pergunte primeiro o que aconteceu com a temperatura e com o fluxo de massa!'}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
