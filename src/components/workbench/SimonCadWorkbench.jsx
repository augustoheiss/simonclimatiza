// src/components/workbench/SimonCadWorkbench.jsx
// Player Unificado da Academia Simon — 3 Modos Claros (Aula Viva · Bancada de Campo · Mídia & Apostila)
// + Modo Apresentação/TV (Tecla P) + Tema Unificado "Laudo de Campo" & "Oficina Noturna".
// Code-splitting dinâmico por curso via `carregarCursoNormalizado`.

import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import {
  Play,
  Headphones,
  Layers,
  FileText,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Flame,
  Award,
  X,
  Table2,
  Wrench,
  Columns,
  Sparkles,
  KeyRound,
} from 'lucide-react';
import { carregarCursoNormalizado, resolverCursoId } from '../../utils/courseAdapter';
import { CATALOGO_CURSOS_META, DEGUSTACAO_GRATIS } from '../../data/catalogoCursosMeta';
import { parseAulaParaBancadaCad } from '../../utils/cadContentParser';
import { carregarConversa } from '../../data/conversas';
import useProgress from '../../hooks/useProgress';
import { useConversasCurso } from '../../hooks/useConversaProgress';
import { useModalFocusTrap } from '../../hooks/useModalFocusTrap';
import { isAcademiaAutenticada } from '../../utils/academiaAuth';
import ConversaView from '../conversa/ConversaView';
import ConversaErrorBoundary from '../conversa/ConversaErrorBoundary';
import CadTopRibbon from './CadTopRibbon';
import CadModuleTree from './CadModuleTree';
import CadBenchView from './CadBenchView';
import CadInspectorDock from './CadInspectorDock';
import '../../styles/academia-prose.css';

function normalizarViewportInicial(view) {
  if (!view) return 'aula';
  if (view === 'conversa' || view === 'aula') return 'aula';
  if (view === 'bancada' || view === 'tabelas' || view === 'infobox') return 'bancada';
  if (view === 'midia' || view === 'raiox') return 'midia';
  if (view === 'briefing' || view === 'mapa') return 'mapa';
  return 'aula';
}

export default function SimonCadWorkbench({
  cursoId,
  initialLessonId = null,
  initialViewport = 'aula',
}) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const paramAula = searchParams.get('aula') || initialLessonId;
  const paramViewRaw = searchParams.get('view') || initialViewport;
  const paramView = normalizarViewportInicial(paramViewRaw);

  const isVip = isAcademiaAutenticada();

  const cursoIdResolvido = resolverCursoId(cursoId);

  // Carregamento assíncrono (code-splitting por curso)
  const [curso, setCurso] = useState(null);
  const [aulaAtiva, setAulaAtiva] = useState(null);
  const carregandoCurso = !curso || curso.id !== cursoIdResolvido;

  // Modos: 'aula' | 'bancada' | 'midia' | 'mapa'
  const [viewportAtivo, setViewportAtivo] = useState(paramView);
  const [leftTreeOpen, setLeftTreeOpen] = useState(true);
  const [modoApresentacao, setModoApresentacao] = useState(false);
  const [abaBancada, setAbaBancada] = useState(
    paramViewRaw === 'infobox' ? 'infobox' : paramViewRaw === 'tabelas' ? 'tabelas' : 'lado-a-lado'
  );
  const [abaInspector, setAbaInspector] = useState(
    paramViewRaw === 'infobox' ? 'infobox' : 'tabelas'
  );
  const [mobileModulesOpen, setMobileModulesOpen] = useState(false);

  const mobileDrawerRef = useRef(null);
  const mobileCloseBtnRef = useRef(null);

  useModalFocusTrap(
    mobileModulesOpen,
    mobileDrawerRef,
    () => setMobileModulesOpen(false),
    mobileCloseBtnRef
  );

  // Tema visual persistido — Padrão: Claro ("Laudo de Campo")
  const [isLightMode, setIsLightMode] = useState(() => {
    try {
      return localStorage.getItem('simon_cad_theme') !== 'dark';
    } catch {
      return true;
    }
  });

  // Sub-abas do Modo 3 (Mídia & Apostila)
  const [subAbaMidia, setSubAbaMidia] = useState(
    paramViewRaw === 'raiox' ? 'apostila' : 'video'
  );
  const [slideIdx, setSlideIdx] = useState(0);
  const [fonteIdx, setFonteIdx] = useState(0);

  // Roteiro do Papo de Balcão carregado sob demanda
  const [roteiroCarregado, setRoteiroCarregado] = useState({ chave: null, dados: null });

  const { toggleAula, isAulaConcluida, getProgressoCurso } = useProgress();
  const conversasCurso = useConversasCurso(curso?.id || cursoId);

  // Carrega o chunk do curso selecionado sob demanda
  useEffect(() => {
    let cancelado = false;

    carregarCursoNormalizado(cursoId)
      .then((dadosCurso) => {
        if (cancelado) return;
        setCurso(dadosCurso);
        const aulaInicial =
          (paramAula && dadosCurso.todasAulasMap.get(String(paramAula))) ||
          dadosCurso.primeiraAulaPratica ||
          dadosCurso.todasAulas[0] ||
          null;
        setAulaAtiva(aulaInicial);
        setViewportAtivo(normalizarViewportInicial(paramViewRaw));
        if (paramViewRaw === 'raiox') setSubAbaMidia('apostila');
        if (paramViewRaw === 'infobox') {
          setAbaInspector('infobox');
          setAbaBancada('tabelas');
        }
      })
      .catch(() => {
        // Falha silenciosa preservando estado anterior
      });

    return () => {
      cancelado = true;
    };
  }, [cursoId, paramAula, paramViewRaw]);

  // Ajusta sub-aba de mídia quando a aula muda
  const [prevAulaMidiaId, setPrevAulaMidiaId] = useState(null);
  if (aulaAtiva?.idStr && aulaAtiva.idStr !== prevAulaMidiaId) {
    setPrevAulaMidiaId(aulaAtiva.idStr);
    setSlideIdx(0);
    setFonteIdx(0);
    if (paramViewRaw !== 'raiox') {
      if (aulaAtiva.videoUrl) setSubAbaMidia('video');
      else if (aulaAtiva.slides?.length > 0) setSubAbaMidia('slides');
      else if (aulaAtiva.podcastUrl) setSubAbaMidia('podcast');
      else if (aulaAtiva.fontes?.length > 0) setSubAbaMidia('fontes');
      else setSubAbaMidia('apostila');
    }
  }

  const chaveRoteiroAtual =
    curso && aulaAtiva && aulaAtiva.possuiConversa ? `${curso.id}:${aulaAtiva.id}` : null;
  const roteiroAulaAtiva =
    chaveRoteiroAtual && roteiroCarregado.chave === chaveRoteiroAtual
      ? roteiroCarregado.dados
      : null;

  useEffect(() => {
    let cancelado = false;
    if (!chaveRoteiroAtual || !curso || !aulaAtiva) return undefined;
    carregarConversa(curso.id, aulaAtiva.id)
      .then((dados) => {
        if (!cancelado) {
          setRoteiroCarregado({ chave: chaveRoteiroAtual, dados: dados || null });
        }
      })
      .catch(() => {
        if (!cancelado) {
          setRoteiroCarregado({ chave: chaveRoteiroAtual, dados: null });
        }
      });
    return () => {
      cancelado = true;
    };
  }, [curso, aulaAtiva, chaveRoteiroAtual]);

  const dadosCad = useMemo(
    () => parseAulaParaBancadaCad(aulaAtiva, roteiroAulaAtiva),
    [aulaAtiva, roteiroAulaAtiva]
  );

  const totalAulasCertificaveis = useMemo(
    () =>
      (curso?.todasAulas || []).filter((a) => String(a.id) !== 'apresentacao').length,
    [curso]
  );
  const progresso = getProgressoCurso(curso?.id || cursoId, totalAulasCertificaveis);
  const aulaConcluida =
    curso && aulaAtiva ? isAulaConcluida(curso.id, aulaAtiva.id) : false;

  const emDegustacao =
    !isVip &&
    curso?.id === DEGUSTACAO_GRATIS.cursoId &&
    String(aulaAtiva?.id) === String(DEGUSTACAO_GRATIS.aulaId);

  const handleToggleTheme = useCallback(() => {
    setIsLightMode((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('simon_cad_theme', next ? 'light' : 'dark');
      } catch {
        // Ignora erro de storage
      }
      return next;
    });
  }, []);

  const handleToggleApresentacao = useCallback(() => {
    setModoApresentacao((prev) => {
      const next = !prev;
      if (next) setLeftTreeOpen(false);
      else setLeftTreeOpen(true);
      return next;
    });
  }, []);

  const handleSelectAula = useCallback(
    (novaAula, modoOpcional) => {
      if (!novaAula || !curso) return;
      const ehAulaGratis =
        curso.id === DEGUSTACAO_GRATIS.cursoId &&
        String(novaAula.id) === String(DEGUSTACAO_GRATIS.aulaId);

      // Se visitante sem VIP clicar em aula bloqueada, navega pela URL para acionar ProtecaoAcademia
      if (!isVip && !ehAulaGratis) {
        const alvoView = modoOpcional || viewportAtivo || 'aula';
        navigate(`${curso.rotaUrl}?aula=${encodeURIComponent(novaAula.id)}&view=${alvoView}`);
        return;
      }

      setAulaAtiva(novaAula);
      if (modoOpcional) {
        setViewportAtivo(normalizarViewportInicial(modoOpcional));
      } else if (viewportAtivo === 'mapa') {
        setViewportAtivo('aula');
      }
    },
    [curso, isVip, navigate, viewportAtivo]
  );

  const handleIrParaAbaFromConversa = useCallback((aba) => {
    if (aba === 'tabelas' || aba === 'infobox') {
      setAbaInspector(aba);
      setAbaBancada('tabelas');
      setViewportAtivo('bancada');
    } else if (
      aba === 'video' ||
      aba === 'slides' ||
      aba === 'podcast' ||
      aba === 'fontes'
    ) {
      setSubAbaMidia(aba);
      setViewportAtivo('midia');
    } else {
      setSubAbaMidia('apostila');
      setViewportAtivo('midia');
    }
  }, []);

  const handleOpenInspectorTab = useCallback((aba = 'tabelas') => {
    setAbaInspector(aba);
    setAbaBancada('tabelas');
  }, []);

  const handleTrocarCursoMobile = useCallback(
    (e) => {
      const novoCursoId = e.target.value;
      const alvo = CATALOGO_CURSOS_META.find((c) => c.id === novoCursoId);
      if (alvo?.rotaUrl) {
        setMobileModulesOpen(false);
        navigate(alvo.rotaUrl);
      }
    },
    [navigate]
  );

  // Atalhos reais de teclado (1/2/3/M, P para Modo TV, setas nos slides — nunca intercepta F5!)
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

      if (e.key === '1') {
        setViewportAtivo('aula');
      } else if (e.key === '2') {
        setViewportAtivo('bancada');
      } else if (e.key === '3') {
        setViewportAtivo('midia');
      } else if (e.key === 'm' || e.key === 'M') {
        setViewportAtivo('mapa');
      } else if (e.key === 'p' || e.key === 'P') {
        handleToggleApresentacao();
      } else if (e.key === 'Escape' && modoApresentacao && !mobileModulesOpen) {
        setModoApresentacao(false);
        setLeftTreeOpen(true);
      } else if (viewportAtivo === 'midia' && subAbaMidia === 'slides' && aulaAtiva?.slides?.length) {
        if (e.key === 'ArrowRight') {
          setSlideIdx((prev) => Math.min(aulaAtiva.slides.length - 1, prev + 1));
        } else if (e.key === 'ArrowLeft') {
          setSlideIdx((prev) => Math.max(0, prev - 1));
        }
      } else if (viewportAtivo === 'midia' && subAbaMidia === 'fontes' && aulaAtiva?.fontes?.length) {
        if (e.key === 'ArrowRight') {
          setFonteIdx((prev) => Math.min(aulaAtiva.fontes.length - 1, prev + 1));
        } else if (e.key === 'ArrowLeft') {
          setFonteIdx((prev) => Math.max(0, prev - 1));
        }
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleToggleApresentacao, modoApresentacao, mobileModulesOpen, viewportAtivo, subAbaMidia, aulaAtiva]);

  const todasAulas = useMemo(() => curso?.todasAulas || [], [curso]);
  const indiceAulaAtual = useMemo(
    () => todasAulas.findIndex((a) => a.idStr === aulaAtiva?.idStr),
    [todasAulas, aulaAtiva]
  );
  const aulaAnterior = indiceAulaAtual > 0 ? todasAulas[indiceAulaAtual - 1] : null;
  const proximaAula =
    indiceAulaAtual >= 0 && indiceAulaAtual < todasAulas.length - 1
      ? todasAulas[indiceAulaAtual + 1]
      : null;

  if (carregandoCurso || !curso) {
    return (
      <div
        role="status"
        aria-live="polite"
        className={`h-dvh w-screen flex flex-col items-center justify-center gap-3 ${
          isLightMode ? 'bg-[#f2f6f8] text-[#12303f]' : 'bg-slate-950 text-slate-200'
        }`}
      >
        <div className="w-8 h-8 rounded-full border-2 border-[#176788] border-t-transparent animate-spin" />
        <p className="text-sm font-semibold">Preparando a bancada e as aulas do curso…</p>
      </div>
    );
  }

  const filosofiaPrincipal = dadosCad.filosofiasAula?.[0]?.principio || null;
  const bigStatsAula = (dadosCad.grandezasGerais || []).slice(0, 3);
  const mostrarSidebar = leftTreeOpen && !modoApresentacao;

  return (
    <div
      className={`h-dvh w-screen overflow-hidden flex flex-col font-sans ${
        isLightMode
          ? 'bg-[#f2f6f8] text-[#12303f]'
          : 'bg-slate-950 text-slate-100'
      }`}
    >
      {/* ── 1. BARRA SUPERIOR ENXUTA (3 MODOS + MODO TV + PROGRESSO REAL) ── */}
      <CadTopRibbon
        curso={curso}
        aulaAtiva={aulaAtiva}
        viewportAtivo={viewportAtivo}
        onSelectViewport={setViewportAtivo}
        leftTreeOpen={mostrarSidebar}
        onToggleLeftTree={() => {
          if (modoApresentacao) {
            setModoApresentacao(false);
            setLeftTreeOpen(true);
          } else {
            setLeftTreeOpen((v) => !v);
          }
        }}
        modoApresentacao={modoApresentacao}
        onToggleApresentacao={handleToggleApresentacao}
        isLightMode={isLightMode}
        onToggleTheme={handleToggleTheme}
        progresso={progresso}
        aulaConcluida={aulaConcluida}
        onToggleConcluirAula={() => aulaAtiva && toggleAula(curso.id, aulaAtiva.id)}
        onOpenMobileModules={() => setMobileModulesOpen(true)}
        mobileDrawerOpen={mobileModulesOpen}
      />

      {/* ── 2. ÁREA PRINCIPAL DE ESTUDO ── */}
      <div className="flex-1 min-h-0 flex overflow-hidden relative">
        {/* Índice Lateral (Desktop) */}
        {mostrarSidebar && (
          <div className="hidden md:flex h-full flex-shrink-0">
            <CadModuleTree
              curso={curso}
              aulaAtiva={aulaAtiva}
              onSelectAula={handleSelectAula}
              isAulaConcluida={isAulaConcluida}
              conversasCurso={conversasCurso}
              isLightMode={isLightMode}
              isVip={isVip}
            />
          </div>
        )}

        {/* Gaveta Mobile de Módulos/Aulas */}
        {mobileModulesOpen && (
          <div
            className="fixed inset-0 z-50 md:hidden flex"
            role="dialog"
            aria-modal="true"
            aria-label="Módulos e aulas do curso"
          >
            <div
              className="fixed inset-0 bg-[#12303f]/60 backdrop-blur-xs"
              onClick={() => setMobileModulesOpen(false)}
            />
            <div
              ref={mobileDrawerRef}
              tabIndex={-1}
              className={`relative z-10 w-[90%] max-w-[350px] h-full flex flex-col overflow-hidden shadow-2xl focus:outline-none ${
                isLightMode ? 'bg-white text-[#12303f]' : 'bg-slate-950 text-slate-100'
              }`}
            >
              <div
                className={`flex-shrink-0 px-3 py-2.5 border-b flex items-center justify-between gap-2 ${
                  isLightMode
                    ? 'bg-[#f2f6f8] border-[#d3dde3]'
                    : 'bg-slate-900 border-slate-800'
                }`}
              >
                <div className="flex-1 min-w-0">
                  <label htmlFor="mobile-drawer-curso" className="sr-only">
                    Trocar treinamento ativo
                  </label>
                  <select
                    id="mobile-drawer-curso"
                    value={curso.id}
                    onChange={handleTrocarCursoMobile}
                    className={`w-full px-2.5 py-1.5 rounded-lg border text-xs font-bold truncate cursor-pointer ${
                      isLightMode
                        ? 'bg-white border-[#d3dde3] text-[#12303f]'
                        : 'bg-slate-950 border-slate-700 text-sky-200'
                    }`}
                  >
                    {CATALOGO_CURSOS_META.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.nomeCurto} ({c.totalAulas} aulas)
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  ref={mobileCloseBtnRef}
                  type="button"
                  onClick={() => setMobileModulesOpen(false)}
                  aria-label="Fechar lista de aulas"
                  className={`w-9 h-9 rounded-lg border flex items-center justify-center flex-shrink-0 cursor-pointer ${
                    isLightMode
                      ? 'bg-white border-[#d3dde3] text-[#12303f]'
                      : 'bg-slate-800 border-slate-700 text-slate-200'
                  }`}
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="flex-1 min-h-0 flex overflow-hidden">
                <CadModuleTree
                  curso={curso}
                  aulaAtiva={aulaAtiva}
                  onSelectAula={handleSelectAula}
                  isAulaConcluida={isAulaConcluida}
                  conversasCurso={conversasCurso}
                  isLightMode={isLightMode}
                  isVip={isVip}
                  onCloseMobileDrawer={() => setMobileModulesOpen(false)}
                />
              </div>
            </div>
          </div>
        )}

        {/* ── PALCO CENTRAL DO MODO ATIVO ── */}
        <div
          className={`flex-1 min-w-0 h-full flex flex-col overflow-hidden ${
            isLightMode ? 'bg-[#f2f6f8]' : 'bg-[#090f1d]'
          }`}
        >
          {/* Faixa discreta de convite VIP quando em modo degustação gratuita */}
          {emDegustacao && !modoApresentacao && (
            <div className="flex-shrink-0 px-4 py-2 bg-emerald-900 text-white text-xs flex flex-wrap items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 font-medium">
                <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" aria-hidden="true" />
                <span>
                  Você está na <strong>Aula 01-01 Grátis</strong>. Experimente o Papo de Balcão, os simuladores e as tabelas sem compromisso.
                </span>
              </span>
              <Link
                to="/academia"
                className="inline-flex items-center gap-1 font-bold text-amber-300 hover:underline"
              >
                <KeyRound className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Desbloquear os 5 cursos completos →</span>
              </Link>
            </div>
          )}

          {/* ════════════════════════════════════════════════════════════════
              MODO 1: AULA VIVA (CAPA KEYNOTE + PAPO DE BALCÃO INTERATIVO)
          ════════════════════════════════════════════════════════════════ */}
          {viewportAtivo === 'aula' && aulaAtiva && (
            <div className="flex-1 min-h-0 overflow-y-auto p-3 sm:p-5 md:p-6">
              <div
                className={`mx-auto space-y-5 ${
                  modoApresentacao ? 'max-w-5xl' : 'max-w-4xl'
                }`}
              >
                {/* Capa-Herói Editorial estilo Apresentação de Marketing */}
                <section
                  aria-label="Abertura da aula"
                  className={`rounded-2xl border p-5 sm:p-6 shadow-2xs ${
                    isLightMode
                      ? 'bg-white border-[#d3dde3]'
                      : 'bg-slate-900/95 border-slate-800'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`valor-medido text-xs font-bold px-2.5 py-0.5 rounded-md border ${
                          isLightMode
                            ? 'bg-[#f2f6f8] text-[#176788] border-[#d3dde3]'
                            : 'bg-sky-500/15 text-sky-300 border-sky-500/35'
                        }`}
                      >
                        {aulaAtiva.moduloCodigo || 'Aula'} &bull;{' '}
                        {String(aulaAtiva.id).toUpperCase()}
                      </span>
                      <span
                        className={`text-xs font-semibold ${
                          isLightMode ? 'text-[#556873]' : 'text-slate-300'
                        }`}
                      >
                        {curso.nomeCurto}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      {dadosCad.tabelas.length > 0 && (
                        <button
                          type="button"
                          onClick={() => setViewportAtivo('bancada')}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-bold cursor-pointer transition-colors ${
                            isLightMode
                              ? 'bg-[#f2f6f8] hover:bg-[#e0f2fe]/60 text-[#12303f] border-[#d3dde3]'
                              : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700'
                          }`}
                        >
                          <Table2 className="w-3.5 h-3.5 text-[#176788]" aria-hidden="true" />
                          <span>{dadosCad.tabelas.length} tabela(s)</span>
                        </button>
                      )}
                      {(aulaAtiva.videoUrl || aulaAtiva.slides?.length > 0) && (
                        <button
                          type="button"
                          onClick={() => setViewportAtivo('midia')}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-bold cursor-pointer transition-colors ${
                            isLightMode
                              ? 'bg-[#f2f6f8] hover:bg-amber-50 text-[#12303f] border-[#d3dde3]'
                              : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700'
                          }`}
                        >
                          <Play className="w-3.5 h-3.5 text-[#b8430a]" aria-hidden="true" />
                          <span>Vídeo e slides</span>
                        </button>
                      )}
                    </div>
                  </div>

                  <h1
                    className={`font-serif-laudo font-semibold leading-tight ${
                      modoApresentacao
                        ? 'text-3xl sm:text-4xl'
                        : 'text-2xl sm:text-3xl'
                    } ${isLightMode ? 'text-[#12303f]' : 'text-white'}`}
                  >
                    {aulaAtiva.titulo}
                  </h1>

                  {filosofiaPrincipal && (
                    <p
                      className={`mt-2.5 text-sm sm:text-base italic leading-relaxed ${
                        isLightMode ? 'text-[#556873]' : 'text-slate-300'
                      }`}
                    >
                      “{filosofiaPrincipal}”
                    </p>
                  )}

                  {bigStatsAula.length > 0 && (
                    <div className="mt-4 pt-3.5 border-t border-[#d3dde3]/70 dark:border-slate-800 flex flex-wrap items-center gap-2">
                      <span
                        className={`text-xs font-semibold mr-1 ${
                          isLightMode ? 'text-[#556873]' : 'text-slate-400'
                        }`}
                      >
                        Números-chave da aula:
                      </span>
                      {bigStatsAula.map((g, i) => (
                        <span
                          key={i}
                          className={`valor-medido text-xs font-bold px-2.5 py-1 rounded-lg border ${
                            isLightMode
                              ? 'bg-[#f2f6f8] border-[#d3dde3] text-[#12303f]'
                              : 'bg-slate-950 border-slate-700 text-emerald-300'
                          }`}
                        >
                          {g}
                        </span>
                      ))}
                    </div>
                  )}
                </section>

                {/* Papo de Balcão Interativo (ou fallback para Bancada se não houver conversa) */}
                {aulaAtiva.possuiConversa ? (
                  <ConversaErrorBoundary
                    cursoId={curso.id}
                    aulaId={aulaAtiva.id}
                    irParaAba={handleIrParaAbaFromConversa}
                  >
                    <ConversaView
                      cursoId={curso.id}
                      aulaId={aulaAtiva.id}
                      irParaAba={handleIrParaAbaFromConversa}
                      isLightMode={isLightMode}
                      modoApresentacao={modoApresentacao}
                    />
                  </ConversaErrorBoundary>
                ) : (
                  <div className="min-h-[520px] rounded-2xl overflow-hidden border border-[#d3dde3] dark:border-slate-800">
                    <CadBenchView
                      cursoId={curso.id}
                      aulaId={aulaAtiva.id}
                      aula={aulaAtiva}
                      dadosCad={dadosCad}
                      isLightMode={isLightMode}
                      onSelectViewport={setViewportAtivo}
                      onOpenInspectorTab={handleOpenInspectorTab}
                      irParaAba={handleIrParaAbaFromConversa}
                      initialLens="pratica"
                    />
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ════════════════════════════════════════════════════════════════
              MODO 2: BANCADA DE CAMPO (TABELAS, ALERTAS, GRANDEZAS & CHECKLIST)
          ════════════════════════════════════════════════════════════════ */}
          {viewportAtivo === 'bancada' && aulaAtiva && (
            <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
              {/* Sub-barra limpa da Bancada */}
              <div
                className={`flex-shrink-0 px-4 py-2 border-b flex flex-wrap items-center justify-between gap-2 ${
                  isLightMode
                    ? 'bg-white border-[#d3dde3]'
                    : 'bg-slate-900 border-slate-800'
                }`}
              >
                <div className="flex items-center gap-1.5 flex-wrap">
                  <button
                    type="button"
                    onClick={() => setAbaBancada('tabelas')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                      abaBancada === 'tabelas'
                        ? isLightMode
                          ? 'bg-[#176788] text-white border-[#12303f]'
                          : 'bg-sky-500 text-slate-950 border-sky-400'
                        : isLightMode
                        ? 'bg-[#f2f6f8] text-[#12303f] border-[#d3dde3]'
                        : 'bg-slate-950 text-slate-200 border-slate-700'
                    }`}
                  >
                    <Table2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Tabelas, Alertas &amp; Medidas</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setAbaBancada('checklist')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                      abaBancada === 'checklist'
                        ? isLightMode
                          ? 'bg-[#176788] text-white border-[#12303f]'
                          : 'bg-emerald-500 text-slate-950 border-emerald-400'
                        : isLightMode
                        ? 'bg-[#f2f6f8] text-[#12303f] border-[#d3dde3]'
                        : 'bg-slate-950 text-slate-200 border-slate-700'
                    }`}
                  >
                    <Wrench className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Blocos, Checklist &amp; Simuladores</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setAbaBancada('lado-a-lado')}
                    className={`hidden xl:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                      abaBancada === 'lado-a-lado'
                        ? isLightMode
                          ? 'bg-[#12303f] text-white border-[#12303f]'
                          : 'bg-amber-400 text-slate-950 border-amber-300'
                        : isLightMode
                        ? 'bg-[#f2f6f8] text-[#12303f] border-[#d3dde3]'
                        : 'bg-slate-950 text-slate-200 border-slate-700'
                    }`}
                  >
                    <Columns className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Dividir tela</span>
                  </button>
                </div>

                <span
                  className={`hidden md:inline text-xs font-semibold truncate max-w-md ${
                    isLightMode ? 'text-[#556873]' : 'text-slate-300'
                  }`}
                >
                  {aulaAtiva.titulo}
                </span>
              </div>

              {/* Corpo da Bancada */}
              <div className="flex-1 min-h-0 flex overflow-hidden">
                {abaBancada === 'tabelas' && (
                  <CadInspectorDock
                    dadosCad={dadosCad}
                    aula={aulaAtiva}
                    abaAtiva={abaInspector}
                    onChangeAba={setAbaInspector}
                    isFullViewport={true}
                    isLightMode={isLightMode}
                  />
                )}

                {abaBancada === 'checklist' && (
                  <div className="flex-1 min-w-0 h-full overflow-hidden">
                    <CadBenchView
                      cursoId={curso.id}
                      aulaId={aulaAtiva.id}
                      aula={aulaAtiva}
                      dadosCad={dadosCad}
                      isLightMode={isLightMode}
                      onSelectViewport={setViewportAtivo}
                      onOpenInspectorTab={handleOpenInspectorTab}
                      irParaAba={handleIrParaAbaFromConversa}
                      initialLens="pratica"
                    />
                  </div>
                )}

                {abaBancada === 'lado-a-lado' && (
                  <>
                    <div className="flex-1 min-w-0 h-full overflow-hidden">
                      <CadBenchView
                        cursoId={curso.id}
                        aulaId={aulaAtiva.id}
                        aula={aulaAtiva}
                        dadosCad={dadosCad}
                        isLightMode={isLightMode}
                        onSelectViewport={setViewportAtivo}
                        onOpenInspectorTab={handleOpenInspectorTab}
                        irParaAba={handleIrParaAbaFromConversa}
                        initialLens="pratica"
                      />
                    </div>
                    <div className="hidden xl:flex w-[44%] h-full flex-shrink-0 overflow-hidden">
                      <CadInspectorDock
                        dadosCad={dadosCad}
                        aula={aulaAtiva}
                        abaAtiva={abaInspector}
                        onChangeAba={setAbaInspector}
                        isFullViewport={true}
                        isLightMode={isLightMode}
                      />
                    </div>
                  </>
                )}
              </div>
            </div>
          )}

          {/* ════════════════════════════════════════════════════════════════
              MODO 3: MÍDIA & APOSTILA (VÍDEO, PODCAST, SLIDES, FONTES & RAIO-X)
          ════════════════════════════════════════════════════════════════ */}
          {viewportAtivo === 'midia' && aulaAtiva && (
            <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
              <div
                className={`flex-shrink-0 px-4 py-2 border-b flex flex-wrap items-center justify-between gap-2 ${
                  isLightMode
                    ? 'bg-white border-[#d3dde3]'
                    : 'bg-slate-900 border-slate-800'
                }`}
              >
                <div className="flex items-center gap-1.5 flex-wrap">
                  {aulaAtiva.videoUrl && (
                    <button
                      type="button"
                      onClick={() => setSubAbaMidia('video')}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer border ${
                        subAbaMidia === 'video'
                          ? 'bg-[#176788] text-white border-[#12303f]'
                          : isLightMode
                          ? 'bg-[#f2f6f8] text-[#12303f] border-[#d3dde3]'
                          : 'bg-slate-800 text-slate-300 border-slate-700'
                      }`}
                    >
                      <Play className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Videoaula</span>
                    </button>
                  )}

                  {aulaAtiva.podcastUrl && (
                    <button
                      type="button"
                      onClick={() => setSubAbaMidia('podcast')}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer border ${
                        subAbaMidia === 'podcast'
                          ? 'bg-[#176788] text-white border-[#12303f]'
                          : isLightMode
                          ? 'bg-[#f2f6f8] text-[#12303f] border-[#d3dde3]'
                          : 'bg-slate-800 text-slate-300 border-slate-700'
                      }`}
                    >
                      <Headphones className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Podcast</span>
                    </button>
                  )}

                  {aulaAtiva.slides?.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setSubAbaMidia('slides')}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer border ${
                        subAbaMidia === 'slides'
                          ? 'bg-[#176788] text-white border-[#12303f]'
                          : isLightMode
                          ? 'bg-[#f2f6f8] text-[#12303f] border-[#d3dde3]'
                          : 'bg-slate-800 text-slate-300 border-slate-700'
                      }`}
                    >
                      <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Slides &amp; Info ({aulaAtiva.slides.length})</span>
                    </button>
                  )}

                  {aulaAtiva.fontes?.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setSubAbaMidia('fontes')}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer border ${
                        subAbaMidia === 'fontes'
                          ? 'bg-[#176788] text-white border-[#12303f]'
                          : isLightMode
                          ? 'bg-[#f2f6f8] text-[#12303f] border-[#d3dde3]'
                          : 'bg-slate-800 text-slate-300 border-slate-700'
                      }`}
                    >
                      <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Pesquisa ({aulaAtiva.fontes.length})</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => setSubAbaMidia('apostila')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer border ${
                      subAbaMidia === 'apostila'
                        ? 'bg-[#b8430a] text-white border-[#9a3412]'
                        : isLightMode
                        ? 'bg-[#f2f6f8] text-[#12303f] border-[#d3dde3]'
                        : 'bg-slate-800 text-slate-300 border-slate-700'
                    }`}
                  >
                    <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Apostila Completa</span>
                  </button>
                </div>

                {subAbaMidia === 'slides' && aulaAtiva.slides?.length > 0 && (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      disabled={slideIdx === 0}
                      onClick={() => setSlideIdx((p) => Math.max(0, p - 1))}
                      aria-label="Slide anterior"
                      className={`p-1.5 rounded-lg border disabled:opacity-30 cursor-pointer ${
                        isLightMode
                          ? 'bg-white border-[#d3dde3] text-[#176788]'
                          : 'bg-slate-800 border-slate-700 text-sky-400'
                      }`}
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="valor-medido text-xs font-bold px-1">
                      {slideIdx + 1} / {aulaAtiva.slides.length}
                    </span>
                    <button
                      type="button"
                      disabled={slideIdx >= aulaAtiva.slides.length - 1}
                      onClick={() =>
                        setSlideIdx((p) => Math.min(aulaAtiva.slides.length - 1, p + 1))
                      }
                      aria-label="Próximo slide"
                      className={`p-1.5 rounded-lg border disabled:opacity-30 cursor-pointer ${
                        isLightMode
                          ? 'bg-white border-[#d3dde3] text-[#176788]'
                          : 'bg-slate-800 border-slate-700 text-sky-400'
                      }`}
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>

              {subAbaMidia === 'apostila' ? (
                <div className="flex-1 min-h-0 overflow-hidden">
                  <CadBenchView
                    cursoId={curso.id}
                    aulaId={aulaAtiva.id}
                    aula={aulaAtiva}
                    dadosCad={dadosCad}
                    isLightMode={isLightMode}
                    onSelectViewport={setViewportAtivo}
                    onOpenInspectorTab={handleOpenInspectorTab}
                    irParaAba={handleIrParaAbaFromConversa}
                    initialLens="detalhado"
                  />
                </div>
              ) : (
                <div className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-6 flex flex-col items-center justify-center">
                  {subAbaMidia === 'video' && aulaAtiva.videoUrl && (
                    <div className="w-full max-w-4xl aspect-video rounded-2xl overflow-hidden border border-[#d3dde3] bg-black shadow-xl">
                      <iframe
                        src={aulaAtiva.videoUrl}
                        title={`Videoaula: ${aulaAtiva.titulo}`}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="w-full h-full"
                      />
                    </div>
                  )}

                  {subAbaMidia === 'podcast' && aulaAtiva.podcastUrl && (
                    <div className="w-full max-w-4xl aspect-video rounded-2xl overflow-hidden border border-[#d3dde3] bg-black shadow-xl">
                      <iframe
                        src={aulaAtiva.podcastUrl}
                        title={`Podcast: ${aulaAtiva.titulo}`}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="w-full h-full"
                      />
                    </div>
                  )}

                  {subAbaMidia === 'slides' && aulaAtiva.slides?.length > 0 && (
                    <div className="w-full max-w-5xl flex flex-col items-center gap-3">
                      <img
                        src={aulaAtiva.slides[slideIdx]}
                        alt={`Slide ${slideIdx + 1} - ${aulaAtiva.titulo}`}
                        className="max-h-[calc(100dvh-230px)] w-auto object-contain rounded-xl border border-[#d3dde3] shadow-lg bg-white"
                      />
                      <p
                        className={`text-xs ${
                          isLightMode ? 'text-[#556873]' : 'text-slate-400'
                        }`}
                      >
                        Dica: use as setas ← e → do teclado para passar os slides.
                      </p>
                      <div className="flex flex-wrap items-center justify-center gap-1">
                        {aulaAtiva.slides.map((_, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => setSlideIdx(i)}
                            className={`px-2.5 py-1 rounded-md text-xs font-bold transition-all cursor-pointer border ${
                              i === slideIdx
                                ? 'bg-[#176788] text-white border-[#12303f]'
                                : isLightMode
                                ? 'bg-white text-[#12303f] border-[#d3dde3] hover:bg-[#f2f6f8]'
                                : 'bg-slate-800 text-slate-300 border-slate-700 hover:text-white'
                            }`}
                          >
                            {i === aulaAtiva.slides.length - 1 &&
                            aulaAtiva.slides[i].includes('infografico')
                              ? 'Info'
                              : i + 1}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {subAbaMidia === 'fontes' && aulaAtiva.fontes?.length > 0 && (
                    <div className="w-full max-w-5xl flex flex-col items-center gap-3">
                      <img
                        src={aulaAtiva.fontes[fonteIdx]}
                        alt={`Fonte ${fonteIdx + 1} - ${aulaAtiva.titulo}`}
                        className="max-h-[calc(100dvh-230px)] w-auto object-contain rounded-xl border border-[#d3dde3] shadow-lg bg-white"
                      />
                      <div className="flex flex-wrap items-center justify-center gap-1">
                        {aulaAtiva.fontes.map((_, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => setFonteIdx(i)}
                            className={`px-2.5 py-1 rounded-md text-xs font-bold transition-all cursor-pointer border ${
                              i === fonteIdx
                                ? 'bg-[#176788] text-white border-[#12303f]'
                                : isLightMode
                                ? 'bg-white text-[#12303f] border-[#d3dde3] hover:bg-[#f2f6f8]'
                                : 'bg-slate-800 text-slate-300 border-slate-700 hover:text-white'
                            }`}
                          >
                            Pág. {i + 1}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* ════════════════════════════════════════════════════════════════
              MODO 4: MAPA DO CURSO & CERTIFICADO (COM PROGRESSO REAL CORRIGIDO)
          ════════════════════════════════════════════════════════════════ */}
          {viewportAtivo === 'mapa' && (
            <div className="flex-1 min-h-0 overflow-y-auto p-4 md:p-6">
              <div className="max-w-5xl mx-auto space-y-5">
                <div
                  className={`rounded-2xl border p-6 ${
                    isLightMode
                      ? 'bg-white border-[#d3dde3] shadow-2xs'
                      : 'bg-slate-900 border-slate-800'
                  }`}
                >
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="space-y-2 max-w-2xl">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`valor-medido px-2.5 py-0.5 rounded-md text-xs font-bold border ${
                            isLightMode
                              ? 'bg-[#f2f6f8] text-[#176788] border-[#d3dde3]'
                              : 'bg-sky-500/20 text-sky-300 border-sky-500/30'
                          }`}
                        >
                          {curso.todasAulas.length} aulas &bull; {curso.cargaHoraria}
                        </span>
                        <span
                          className={`valor-medido text-xs font-bold ${
                            isLightMode ? 'text-emerald-800' : 'text-emerald-300'
                          }`}
                        >
                          Progresso: {progresso.count}/{progresso.total} ({progresso.percentual}%)
                        </span>
                      </div>
                      <h1
                        className={`font-serif-laudo text-2xl sm:text-3xl font-semibold ${
                          isLightMode ? 'text-[#12303f]' : 'text-white'
                        }`}
                      >
                        {curso.titulo}
                      </h1>
                      <p
                        className={`text-sm leading-relaxed ${
                          isLightMode ? 'text-[#556873]' : 'text-slate-300'
                        }`}
                      >
                        “{curso.filosofiaCurso}”
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row lg:flex-col gap-2 flex-shrink-0">
                      <button
                        type="button"
                        onClick={() => handleSelectAula(curso.primeiraAulaPratica, 'aula')}
                        className="px-5 py-3 rounded-xl bg-[#176788] hover:bg-[#12303f] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer transition-colors"
                      >
                        <Flame className="w-4 h-4" aria-hidden="true" />
                        <span>Iniciar pela Física + Prática</span>
                      </button>

                      <Link
                        to={`/academia/certificado/${curso.certificadoId}`}
                        className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm text-center flex items-center justify-center gap-2 border ${
                          isLightMode
                            ? 'bg-amber-50 hover:bg-amber-100 text-amber-950 border-amber-300'
                            : 'bg-amber-400/20 hover:bg-amber-400/30 text-amber-300 border-amber-400/40'
                        }`}
                      >
                        <Award className="w-4 h-4" aria-hidden="true" />
                        <span>Painel de Certificado ({progresso.percentual}%)</span>
                      </Link>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {curso.trilhasPraticas.map((trilha) => (
                    <div
                      key={trilha.id}
                      className={`rounded-2xl border p-5 flex flex-col justify-between gap-3 ${
                        isLightMode
                          ? 'bg-white border-[#d3dde3]'
                          : 'bg-slate-900/80 border-slate-800'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span
                            className={`text-xs font-bold px-2 py-0.5 rounded border ${
                              isLightMode
                                ? 'bg-[#f2f6f8] text-[#176788] border-[#d3dde3]'
                                : 'bg-sky-500/15 text-sky-300 border-sky-500/30'
                            }`}
                          >
                            {trilha.codigo}
                          </span>
                          <span
                            className={`text-xs font-semibold ${
                              isLightMode ? 'text-[#556873]' : 'text-slate-300'
                            }`}
                          >
                            {trilha.aulas.length} aulas
                          </span>
                        </div>
                        <h2
                          className={`font-serif-laudo text-base font-bold mb-1 ${
                            isLightMode ? 'text-[#12303f]' : 'text-white'
                          }`}
                        >
                          {trilha.titulo}
                        </h2>
                        <p
                          className={`text-[13px] leading-relaxed ${
                            isLightMode ? 'text-[#556873]' : 'text-slate-300'
                          }`}
                        >
                          {trilha.descricao}
                        </p>
                      </div>

                      <div
                        className={`flex flex-wrap gap-1.5 pt-3 border-t ${
                          isLightMode ? 'border-[#d3dde3]' : 'border-slate-800'
                        }`}
                      >
                        {trilha.aulas.map((a) => (
                          <button
                            key={a.idStr}
                            type="button"
                            onClick={() => handleSelectAula(a, 'aula')}
                            className={`px-2.5 py-1.5 rounded-lg border text-left text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                              isAulaConcluida(curso.id, a.id)
                                ? isLightMode
                                  ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                                  : 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                                : isLightMode
                                ? 'bg-[#f2f6f8] hover:bg-white border-[#d3dde3] text-[#12303f]'
                                : 'bg-slate-950 hover:bg-sky-950/50 border-slate-800 text-slate-200'
                            }`}
                          >
                            <span
                              className={`valor-medido text-xs font-bold flex-shrink-0 ${
                                isLightMode ? 'text-[#176788]' : 'text-sky-300'
                              }`}
                            >
                              {String(a.id).toUpperCase()}
                            </span>
                            <span className="truncate max-w-[180px]">
                              {a.titulo.replace(/^Aula \d+[\s\-:]+/i, '')}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── 3. BARRA INFERIOR LIMPA DE NAVEGAÇÃO ENTRE AULAS ── */}
      <footer
        className={`flex-shrink-0 px-3.5 py-2 border-t flex items-center justify-between gap-2 text-xs select-none ${
          isLightMode
            ? 'bg-white border-[#d3dde3] text-[#556873]'
            : 'bg-slate-950 border-slate-800 text-slate-300'
        }`}
      >
        <div className="hidden sm:flex items-center gap-2 min-w-0">
          <span
            className={`font-bold truncate ${
              isLightMode ? 'text-[#12303f]' : 'text-slate-100'
            }`}
          >
            {curso.nomeCurto}
          </span>
          <span aria-hidden="true">&bull;</span>
          <span className="truncate">
            Aula {String(aulaAtiva?.id || '').toUpperCase()}
            {modoApresentacao ? ' · Modo Apresentação (Esc para sair)' : ''}
          </span>
        </div>

        <div className="w-full sm:w-auto flex items-center justify-between sm:justify-end gap-2 flex-shrink-0">
          <button
            type="button"
            disabled={!aulaAnterior}
            onClick={() => aulaAnterior && handleSelectAula(aulaAnterior)}
            className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border text-xs font-bold transition-all cursor-pointer disabled:opacity-35 ${
              isLightMode
                ? 'bg-[#f2f6f8] border-[#d3dde3] text-[#12303f] hover:bg-white'
                : 'bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800'
            }`}
          >
            <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Anterior</span>
          </button>

          <span className="valor-medido font-bold text-xs px-1">
            {indiceAulaAtual + 1} / {curso.todasAulas.length}
          </span>

          <button
            type="button"
            disabled={!proximaAula}
            onClick={() => proximaAula && handleSelectAula(proximaAula)}
            className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-[#176788] hover:bg-[#12303f] text-white text-xs font-bold transition-all cursor-pointer disabled:opacity-35"
          >
            <span>Próxima aula</span>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </footer>
    </div>
  );
}
