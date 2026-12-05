// src/components/workbench/CadModuleTree.jsx
// Índice lateral de módulos e aulas (Tema unificado "Laudo de Campo" + "Oficina Noturna").
// Suporta indicação limpa de Aula Grátis vs. Aulas VIP quando o usuário está no test-drive.

import React, { useState, useMemo } from 'react';
import {
  Flame,
  ListOrdered,
  Search,
  CheckCircle2,
  Circle,
  Coffee,
  Wrench,
  BookOpen,
  ChevronDown,
  ChevronRight,
  Lock,
  Sparkles,
  X,
} from 'lucide-react';
import { DEGUSTACAO_GRATIS } from '../../data/catalogoCursosMeta';

export default function CadModuleTree({
  curso,
  aulaAtiva,
  onSelectAula,
  isAulaConcluida,
  conversasCurso = {},
  isLightMode = true,
  isVip = true,
  onCloseMobileDrawer,
}) {
  const [modoTrilha, setModoTrilha] = useState('pratica'); // 'pratica' | 'original'
  const [busca, setBusca] = useState('');
  const [camadasAbertas, setCamadasAbertas] = useState(() => {
    const iniciais = {};
    (curso?.trilhasPraticas || []).forEach((t, i) => {
      iniciais[t.id] = i < 2;
    });
    (curso?.modulosOriginais || []).forEach((m, i) => {
      iniciais[m.id] = i < 2;
    });
    return iniciais;
  });

  const gruposAtivos = useMemo(() => {
    const base =
      modoTrilha === 'pratica' && curso?.trilhasPraticas?.length > 0
        ? curso.trilhasPraticas
        : curso?.modulosOriginais || [];

    if (!busca.trim()) return base;

    const termo = busca.toLowerCase().trim();
    return base
      .map((grupo) => ({
        ...grupo,
        aulas: (grupo.aulas || []).filter(
          (a) =>
            String(a.id).toLowerCase().includes(termo) ||
            a.titulo.toLowerCase().includes(termo) ||
            (a.moduloTitulo && a.moduloTitulo.toLowerCase().includes(termo))
        ),
      }))
      .filter((g) => g.aulas.length > 0);
  }, [curso, modoTrilha, busca]);

  const toggleCamada = (id) => {
    setCamadasAbertas((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <aside
      className={`h-full flex flex-col overflow-hidden w-full md:w-[300px] lg:w-[320px] flex-shrink-0 select-none ${
        isLightMode
          ? 'bg-[#f2f6f8] border-r border-[#d3dde3] text-[#12303f]'
          : 'bg-slate-950 border-r border-slate-800 text-slate-100'
      }`}
      aria-label="Índice de módulos e aulas do curso"
    >
      {/* ── Cabeçalho + Seletor de Ordem + Busca ── */}
      <div
        className={`p-3 border-b space-y-2.5 flex-shrink-0 ${
          isLightMode
            ? 'bg-white border-[#d3dde3]'
            : 'bg-slate-900/90 border-slate-800'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <span
            className={`text-xs font-bold ${
              isLightMode ? 'text-[#176788]' : 'text-sky-300'
            }`}
          >
            Trilha do curso ({curso?.todasAulas?.length || 0} aulas)
          </span>
          {onCloseMobileDrawer && (
            <button
              type="button"
              onClick={onCloseMobileDrawer}
              aria-label="Fechar lista de módulos"
              className={`md:hidden p-1.5 rounded-lg cursor-pointer ${
                isLightMode
                  ? 'hover:bg-[#f2f6f8] text-[#556873] hover:text-[#12303f]'
                  : 'hover:bg-slate-800 text-slate-300 hover:text-white'
              }`}
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div
          className={`grid grid-cols-2 gap-1 p-1 rounded-xl border ${
            isLightMode
              ? 'bg-[#f2f6f8] border-[#d3dde3]'
              : 'bg-slate-950/80 border-slate-800'
          }`}
        >
          <button
            type="button"
            onClick={() => setModoTrilha('pratica')}
            className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              modoTrilha === 'pratica'
                ? isLightMode
                  ? 'bg-[#176788] text-white'
                  : 'bg-emerald-500 text-slate-950'
                : isLightMode
                ? 'text-[#556873] hover:text-[#12303f]'
                : 'text-slate-300 hover:text-white'
            }`}
            title="Ordem recomendada pelo Professor Simon: Física na veia para Prática de obra"
          >
            <Flame className="w-3.5 h-3.5 flex-shrink-0" />
            <span>Rota prática</span>
          </button>

          <button
            type="button"
            onClick={() => setModoTrilha('original')}
            className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              modoTrilha === 'original'
                ? isLightMode
                  ? 'bg-[#176788] text-white'
                  : 'bg-sky-500 text-slate-950'
                : isLightMode
                ? 'text-[#556873] hover:text-[#12303f]'
                : 'text-slate-300 hover:text-white'
            }`}
            title="Ordem sequencial numérica da apostila"
          >
            <ListOrdered className="w-3.5 h-3.5 flex-shrink-0" />
            <span>Por módulo</span>
          </button>
        </div>

        <div className="relative">
          <Search
            className={`w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none ${
              isLightMode ? 'text-[#556873]' : 'text-slate-400'
            }`}
          />
          <input
            id="cad-busca-aulas"
            name="buscaAulas"
            type="text"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            aria-label="Filtrar aulas por título ou código"
            placeholder="Buscar aula, código ou tema…"
            className={`w-full pl-8 pr-8 py-1.5 rounded-lg text-xs border focus:outline-none focus:ring-2 focus:ring-[#176788] ${
              isLightMode
                ? 'bg-white border-[#d3dde3] text-[#12303f] placeholder:text-[#6b7c86]'
                : 'bg-slate-950 border-slate-800 text-slate-100 placeholder:text-slate-400'
            }`}
          />
          {busca && (
            <button
              type="button"
              onClick={() => setBusca('')}
              aria-label="Limpar busca"
              className={`absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer ${
                isLightMode ? 'text-[#556873] hover:text-[#12303f]' : 'text-slate-300 hover:text-white'
              }`}
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* ── Lista de Módulos e Aulas ── */}
      <div className="flex-1 min-h-0 overflow-y-auto p-2.5 space-y-2">
        {gruposAtivos.map((grupo) => {
          const contemAulaAtiva = (grupo.aulas || []).some((a) => a.idStr === aulaAtiva?.idStr);
          const aberto = busca.trim().length > 0 || camadasAbertas[grupo.id] || contemAulaAtiva;

          return (
            <div
              key={grupo.id}
              className={`rounded-xl border overflow-hidden transition-all ${
                isLightMode
                  ? contemAulaAtiva
                    ? 'bg-white border-[#176788] shadow-2xs'
                    : 'bg-white border-[#d3dde3]'
                  : contemAulaAtiva
                  ? 'bg-slate-900/90 border-sky-500/40'
                  : 'bg-slate-900/50 border-slate-800/80'
              }`}
            >
              <button
                type="button"
                onClick={() => toggleCamada(grupo.id)}
                className={`w-full p-2.5 text-left flex items-start gap-2 transition-colors cursor-pointer ${
                  isLightMode ? 'hover:bg-[#f2f6f8]/80' : 'hover:bg-white/5'
                }`}
              >
                <div className="mt-0.5 flex-shrink-0">
                  {aberto ? (
                    <ChevronDown
                      className={`w-4 h-4 ${isLightMode ? 'text-[#176788]' : 'text-sky-400'}`}
                    />
                  ) : (
                    <ChevronRight
                      className={`w-4 h-4 ${isLightMode ? 'text-[#556873]' : 'text-slate-400'}`}
                    />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1">
                    <span
                      className={`text-xs font-bold ${
                        isLightMode ? 'text-[#176788]' : 'text-sky-300'
                      }`}
                    >
                      {grupo.codigo}
                    </span>
                    <span
                      className={`text-xs font-semibold ${
                        isLightMode ? 'text-[#556873]' : 'text-slate-300'
                      }`}
                    >
                      {grupo.aulas?.length || 0} aulas
                    </span>
                  </div>
                  <h3
                    className={`text-[13px] font-bold mt-0.5 leading-snug ${
                      isLightMode ? 'text-[#12303f]' : 'text-slate-100'
                    }`}
                  >
                    {grupo.titulo}
                  </h3>
                </div>
              </button>

              {aberto && (
                <div
                  className={`px-2 pb-2 pt-1.5 space-y-1.5 border-t ${
                    isLightMode ? 'border-[#d3dde3]/70' : 'border-slate-800/50'
                  }`}
                >
                  {(grupo.aulas || []).map((aula) => {
                    const ativa = aula.idStr === aulaAtiva?.idStr;
                    const concluida = isAulaConcluida?.(curso.id, aula.id);
                    const papoFeito = Boolean(conversasCurso?.[aula.id]?.concluida);
                    const ehAulaGratis =
                      curso.id === DEGUSTACAO_GRATIS.cursoId &&
                      String(aula.id) === String(DEGUSTACAO_GRATIS.aulaId);
                    const bloqueadaVip = !isVip && !ehAulaGratis;

                    return (
                      <div
                        key={aula.idStr}
                        className={`rounded-xl border transition-all ${
                          ativa
                            ? isLightMode
                              ? 'bg-[#e0f2fe]/45 border-[#176788]'
                              : 'bg-sky-500/15 border-sky-400/70'
                            : isLightMode
                            ? 'bg-white hover:bg-[#f2f6f8] border-[#d3dde3]/80'
                            : 'bg-slate-950/70 hover:bg-slate-900 border-slate-800/80'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            onSelectAula?.(aula);
                            onCloseMobileDrawer?.();
                          }}
                          className="w-full p-2 text-left flex items-start gap-2 cursor-pointer"
                        >
                          {bloqueadaVip ? (
                            <Lock
                              aria-label="Aula VIP"
                              className={`w-4 h-4 flex-shrink-0 mt-0.5 ${
                                isLightMode ? 'text-[#6b7c86]' : 'text-slate-500'
                              }`}
                            />
                          ) : concluida ? (
                            <CheckCircle2
                              aria-label="Aula concluída"
                              className={`w-4 h-4 flex-shrink-0 mt-0.5 ${
                                isLightMode ? 'text-emerald-700' : 'text-emerald-400'
                              }`}
                            />
                          ) : (
                            <Circle
                              aria-hidden="true"
                              className={`w-4 h-4 flex-shrink-0 mt-0.5 ${
                                ativa
                                  ? isLightMode
                                    ? 'text-[#176788]'
                                    : 'text-sky-400'
                                  : isLightMode
                                  ? 'text-[#6b7c86]'
                                  : 'text-slate-400'
                              }`}
                            />
                          )}

                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span
                                className={`valor-medido text-xs font-bold ${
                                  ativa
                                    ? isLightMode
                                      ? 'text-[#176788]'
                                      : 'text-sky-300'
                                    : isLightMode
                                    ? 'text-[#556873]'
                                    : 'text-slate-300'
                                }`}
                              >
                                {String(aula.id).toUpperCase()}
                              </span>

                              {ehAulaGratis && !isVip && (
                                <span className="inline-flex items-center gap-0.5 text-xs font-bold px-1.5 py-0.2 rounded bg-emerald-50 text-emerald-800 border border-emerald-200">
                                  <Sparkles className="w-3 h-3" aria-hidden="true" />
                                  Grátis
                                </span>
                              )}

                              {aula.possuiConversa && !bloqueadaVip && (
                                <span
                                  className={`text-xs font-semibold px-1.5 py-0.2 rounded border ${
                                    papoFeito
                                      ? isLightMode
                                        ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                                        : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                                      : isLightMode
                                      ? 'bg-amber-50 text-amber-900 border-amber-200'
                                      : 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                                  }`}
                                >
                                  Balcão
                                </span>
                              )}
                            </div>

                            <p
                              className={`text-[13px] leading-snug mt-0.5 line-clamp-2 ${
                                ativa
                                  ? isLightMode
                                    ? 'font-bold text-[#12303f]'
                                    : 'font-bold text-white'
                                  : isLightMode
                                  ? 'font-medium text-[#12303f]/85'
                                  : 'font-medium text-slate-200'
                              }`}
                            >
                              {aula.titulo.replace(/^Aula \d+[\s\-:]+/i, '')}
                            </p>
                          </div>
                        </button>

                        {/* Atalhos diretos para os 3 modos na aula ativa */}
                        {ativa && (
                          <div
                            className={`px-2 pb-2 pt-1.5 flex items-center gap-1 border-t ${
                              isLightMode ? 'border-[#d3dde3]' : 'border-sky-500/20'
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() => {
                                onSelectAula?.(aula, 'aula');
                                onCloseMobileDrawer?.();
                              }}
                              className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1 cursor-pointer ${
                                isLightMode
                                  ? 'bg-[#176788] hover:bg-[#12303f] text-white'
                                  : 'bg-sky-500/20 hover:bg-sky-500/30 text-sky-300'
                              }`}
                            >
                              <Coffee className="w-3 h-3" aria-hidden="true" />
                              <span>Aula</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                onSelectAula?.(aula, 'bancada');
                                onCloseMobileDrawer?.();
                              }}
                              className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1 cursor-pointer border ${
                                isLightMode
                                  ? 'bg-white hover:bg-[#f2f6f8] text-[#12303f] border-[#d3dde3]'
                                  : 'bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border-emerald-500/30'
                              }`}
                            >
                              <Wrench className="w-3 h-3" aria-hidden="true" />
                              <span>Bancada</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                onSelectAula?.(aula, 'midia');
                                onCloseMobileDrawer?.();
                              }}
                              className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1 cursor-pointer border ${
                                isLightMode
                                  ? 'bg-white hover:bg-[#f2f6f8] text-[#12303f] border-[#d3dde3]'
                                  : 'bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border-amber-500/30'
                              }`}
                            >
                              <BookOpen className="w-3 h-3" aria-hidden="true" />
                              <span>Mídia</span>
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </aside>
  );
}
