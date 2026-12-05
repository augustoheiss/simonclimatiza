// src/components/workbench/CadTopRibbon.jsx
// Barra Superior Enxuta do Player da Academia (Tema "Laudo de Campo" + Modo Escuro "Oficina Noturna").
// 3 Modos Claros (1 · Aula Viva, 2 · Bancada de Campo, 3 · Mídia & Apostila) + Modo Apresentação/TV (P).
// Corrige exibição de progresso real (`progresso.count`, `progresso.percentual`, `progresso.completo`).

import React, { useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Coffee,
  Wrench,
  BookOpen,
  Compass,
  Sun,
  Moon,
  CheckCircle2,
  PanelLeft,
  Award,
  GraduationCap,
  Monitor,
} from 'lucide-react';
import { CATALOGO_CURSOS_META } from '../../data/catalogoCursosMeta';
import { useHorizontalOverflow } from '../../hooks/useHorizontalOverflow';

export default function CadTopRibbon({
  curso,
  aulaAtiva,
  viewportAtivo, // 'aula' | 'bancada' | 'midia' | 'mapa'
  onSelectViewport,
  leftTreeOpen,
  onToggleLeftTree,
  modoApresentacao = false,
  onToggleApresentacao,
  isLightMode = true,
  onToggleTheme,
  progresso,
  aulaConcluida,
  onToggleConcluirAula,
  onOpenMobileModules,
  mobileDrawerOpen = false,
  mobileDrawerTriggerRef,
}) {
  const navigate = useNavigate();
  const tablistRef = useRef(null);

  const handleTrocarCurso = (e) => {
    const novoCursoId = e.target.value;
    const alvo = CATALOGO_CURSOS_META.find((c) => c.id === novoCursoId);
    if (alvo?.rotaUrl) {
      navigate(alvo.rotaUrl);
    }
  };

  const ferramentas = [
    {
      id: 'aula',
      tecla: '1',
      label: 'Aula Viva',
      labelCompleto: 'Aula Viva: Capa, Papo de Balcão, Simuladores e Filosofia (Tecla 1)',
      icon: Coffee,
      corAtiva: isLightMode
        ? 'bg-[#176788] text-white border-[#12303f]'
        : 'bg-sky-500 text-slate-950 border-sky-400',
    },
    {
      id: 'bancada',
      tecla: '2',
      label: 'Bancada',
      labelCompleto: 'Bancada de Campo: Tabelas P-T, Alertas, Grandezas e Checklist (Tecla 2)',
      icon: Wrench,
      corAtiva: isLightMode
        ? 'bg-[#12303f] text-white border-[#12303f]'
        : 'bg-emerald-500 text-slate-950 border-emerald-400',
    },
    {
      id: 'midia',
      tecla: '3',
      label: 'Mídia & Apostila',
      labelCompleto: 'Mídia & Apostila: Vídeo, Podcast, Slides e Teoria Completa (Tecla 3)',
      icon: BookOpen,
      corAtiva: isLightMode
        ? 'bg-[#b8430a] text-white border-[#9a3412]'
        : 'bg-amber-400 text-slate-950 border-amber-300',
    },
    {
      id: 'mapa',
      tecla: 'M',
      label: 'Mapa',
      labelCompleto: 'Mapa do Curso: Visão geral das trilhas e emissão de Certificado (Tecla M)',
      icon: Compass,
      corAtiva: isLightMode
        ? 'bg-emerald-800 text-white border-emerald-950'
        : 'bg-violet-400 text-slate-950 border-violet-300',
    },
  ];

  const { hasOverflowLeft, hasOverflowRight } = useHorizontalOverflow(
    tablistRef,
    `${curso?.id}-${aulaAtiva?.id}-${ferramentas.length}`
  );

  const podeConcluir = aulaAtiva && String(aulaAtiva.id) !== 'apresentacao';
  const countConcluidas = typeof progresso?.count === 'number' ? progresso.count : 0;
  const totalCertificaveis = typeof progresso?.total === 'number' ? progresso.total : 0;
  const percentualReal = typeof progresso?.percentual === 'number' ? progresso.percentual : 0;
  const cursoCompleto = Boolean(progresso?.completo);

  return (
    <header
      className={`relative flex-shrink-0 border-b select-none z-40 ${
        isLightMode
          ? 'bg-white border-[#d3dde3] text-[#12303f]'
          : 'bg-slate-950 border-slate-800 text-slate-100'
      }`}
    >
      {/* ── MOBILE (< md): Barra única compacta ── */}
      <div
        className={`md:hidden px-2.5 py-2 flex items-center justify-between gap-1.5 ${
          isLightMode ? 'bg-[#f2f6f8]' : 'bg-slate-900'
        }`}
      >
        <div className="flex items-center gap-1.5 flex-shrink-0">
          <Link
            to="/academia"
            aria-label="Voltar à vitrine da Academia"
            title="Vitrine da Academia"
            className={`inline-flex items-center justify-center w-9 h-9 rounded-lg border transition-colors ${
              isLightMode
                ? 'bg-white border-[#d3dde3] text-[#12303f]'
                : 'bg-slate-950 border-slate-700 text-slate-200'
            }`}
          >
            <GraduationCap className="w-4 h-4 text-[#176788]" aria-hidden="true" />
          </Link>

          <button
            ref={mobileDrawerTriggerRef}
            type="button"
            onClick={onOpenMobileModules}
            aria-expanded={mobileDrawerOpen}
            className="inline-flex items-center gap-1 px-2.5 py-2 rounded-lg bg-[#176788] hover:bg-[#12303f] text-white text-xs font-bold cursor-pointer"
          >
            <PanelLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Aulas</span>
          </button>
        </div>

        <div className="flex-1 min-w-0">
          <select
            id="cad-modo-mobile"
            name="modoEstudoMobile"
            value={viewportAtivo}
            onChange={(e) => onSelectViewport(e.target.value)}
            aria-label="Modo de estudo da aula"
            className={`w-full min-w-0 px-2.5 py-2 rounded-lg border text-xs font-bold truncate cursor-pointer focus:outline-none focus:ring-1 focus:ring-[#176788] ${
              isLightMode
                ? 'bg-white border-[#d3dde3] text-[#12303f]'
                : 'bg-slate-950 border-slate-700 text-sky-200'
            }`}
          >
            {ferramentas.map((f) => (
              <option key={f.id} value={f.id}>
                {f.tecla} · {f.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-1.5 flex-shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isLightMode ? 'Ativar modo escuro' : 'Ativar modo claro'}
            className={`inline-flex items-center justify-center w-9 h-9 rounded-lg border transition-colors cursor-pointer ${
              isLightMode
                ? 'bg-white border-[#d3dde3] text-[#12303f]'
                : 'bg-slate-950 border-slate-700 text-slate-200'
            }`}
          >
            {isLightMode ? (
              <Moon className="w-4 h-4 text-[#176788]" aria-hidden="true" />
            ) : (
              <Sun className="w-4 h-4 text-amber-400" aria-hidden="true" />
            )}
          </button>

          {podeConcluir && (
            <button
              type="button"
              onClick={onToggleConcluirAula}
              className={`inline-flex items-center gap-1 px-2.5 py-2 rounded-lg border text-xs font-bold transition-all cursor-pointer flex-shrink-0 ${
                aulaConcluida
                  ? isLightMode
                    ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
                    : 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                  : isLightMode
                  ? 'bg-white border-[#d3dde3] text-[#12303f]'
                  : 'bg-slate-950 border-slate-700 text-slate-100'
              }`}
            >
              <CheckCircle2
                className={`w-3.5 h-3.5 flex-shrink-0 ${
                  aulaConcluida
                    ? isLightMode
                      ? 'text-emerald-700'
                      : 'text-emerald-300'
                    : isLightMode
                    ? 'text-[#176788]'
                    : 'text-slate-300'
                }`}
                aria-hidden="true"
              />
              <span>{aulaConcluida ? 'Feita' : 'Concluir'}</span>
            </button>
          )}
        </div>
      </div>

      {/* ── DESKTOP (md+): Barra enxuta em uma linha de comando clara ── */}
      <div className="hidden md:flex items-center justify-between gap-2 px-3 py-2">
        {/* Esquerda: Voltar + Módulos + Seletor de Curso */}
        <div className="flex items-center gap-1.5 min-w-0 flex-shrink-0">
          <Link
            to="/academia"
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-bold transition-colors flex-shrink-0 ${
              isLightMode
                ? 'bg-[#f2f6f8] border-[#d3dde3] text-[#12303f] hover:bg-white'
                : 'bg-slate-900 border-slate-800 text-slate-200 hover:text-sky-300'
            }`}
            title="Voltar para a vitrine de cursos da Academia"
          >
            <GraduationCap className="w-4 h-4 text-[#176788]" aria-hidden="true" />
            <span className="hidden xl:inline">Academia</span>
          </Link>

          <button
            type="button"
            onClick={onToggleLeftTree}
            aria-pressed={leftTreeOpen}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-bold transition-all cursor-pointer flex-shrink-0 ${
              leftTreeOpen
                ? isLightMode
                  ? 'bg-[#e0f2fe] border-[#7dd3fc] text-[#12303f]'
                  : 'bg-sky-500/20 border-sky-400/60 text-sky-300'
                : isLightMode
                ? 'bg-white border-[#d3dde3] text-[#12303f] hover:bg-[#f2f6f8]'
                : 'bg-slate-900 border-slate-700 text-slate-200 hover:text-white'
            }`}
            title="Mostrar ou ocultar índice de módulos e aulas"
          >
            <PanelLeft className="w-4 h-4" aria-hidden="true" />
            <span className="hidden lg:inline">Aulas</span>
          </button>

          <select
            id="cad-curso-select"
            name="cursoAtivo"
            value={curso?.id || 'instalacao-hvac'}
            onChange={handleTrocarCurso}
            aria-label="Trocar treinamento ativo"
            className={`px-2 py-1.5 rounded-lg border text-xs font-bold cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#176788] max-w-[165px] xl:max-w-[185px] 2xl:max-w-[230px] truncate ${
              isLightMode
                ? 'bg-white border-[#d3dde3] text-[#12303f]'
                : 'bg-slate-900 border-slate-700 text-sky-200'
            }`}
          >
            {CATALOGO_CURSOS_META.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nomeCurto} ({c.totalAulas})
              </option>
            ))}
          </select>
        </div>

        {/* Centro: 3 Modos Claros + Mapa */}
        <div className="relative flex-1 min-w-0 flex justify-center">
          <div
            ref={tablistRef}
            className="cad-scroll-strip flex items-center gap-1 overflow-x-auto py-0.5"
            role="tablist"
            aria-label="Modos de estudo da aula"
          >
            {ferramentas.map((ferr) => {
              const Icon = ferr.icon;
              const ativo = viewportAtivo === ferr.id;
              return (
                <button
                  key={ferr.id}
                  type="button"
                  role="tab"
                  aria-selected={ativo}
                  title={ferr.labelCompleto}
                  onClick={() => onSelectViewport(ferr.id)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-bold transition-all cursor-pointer flex-shrink-0 ${
                    ativo
                      ? `${ferr.corAtiva} shadow-2xs`
                      : isLightMode
                      ? 'bg-[#f2f6f8]/70 hover:bg-white text-[#12303f] border-[#d3dde3]'
                      : 'bg-slate-900/90 hover:bg-slate-800 text-slate-200 border-slate-700'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{ferr.label}</span>
                  <span
                    className={`hidden 2xl:inline text-xs px-1.5 py-0.2 rounded valor-medido ${
                      ativo
                        ? 'bg-white/20 text-current'
                        : isLightMode
                        ? 'bg-white text-[#556873] border border-[#d3dde3]'
                        : 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    {ferr.tecla}
                  </span>
                </button>
              );
            })}
          </div>
          {hasOverflowLeft && (
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-y-0 left-0 w-6 bg-gradient-to-r ${
                isLightMode ? 'from-white to-transparent' : 'from-slate-950 to-transparent'
              }`}
            />
          )}
          {hasOverflowRight && (
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-y-0 right-0 w-6 bg-gradient-to-l ${
                isLightMode ? 'from-white to-transparent' : 'from-slate-950 to-transparent'
              }`}
            />
          )}
        </div>

        {/* Direita: Progresso Real + Modo TV + Tema + Concluir */}
        <div className="flex items-center gap-1.5 flex-shrink-0">
          {progresso && (
            <div
              className={`hidden lg:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs ${
                isLightMode
                  ? 'bg-[#f2f6f8] border-[#d3dde3] text-[#12303f]'
                  : 'bg-slate-900 border-slate-800 text-slate-200'
              }`}
              title={`Progresso em ${curso?.nomeCurto}: ${countConcluidas} de ${totalCertificaveis} aulas concluídas`}
            >
              <span
                className={`valor-medido font-bold ${
                  isLightMode ? 'text-[#176788]' : 'text-emerald-300'
                }`}
              >
                {countConcluidas}/{totalCertificaveis} ({percentualReal}%)
              </span>
            </div>
          )}

          {cursoCompleto && curso?.certificadoId && (
            <Link
              to={`/academia/certificado/${curso.certificadoId}`}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs shadow-2xs"
            >
              <Award className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Certificado</span>
            </Link>
          )}

          {typeof onToggleApresentacao === 'function' && (
            <button
              type="button"
              onClick={onToggleApresentacao}
              aria-pressed={modoApresentacao}
              className={`inline-flex items-center gap-1 px-2 py-1.5 rounded-lg border text-xs font-bold transition-all cursor-pointer ${
                modoApresentacao
                  ? 'bg-[#b8430a] text-white border-[#9a3412]'
                  : isLightMode
                  ? 'bg-white border-[#d3dde3] text-[#12303f] hover:bg-[#f2f6f8]'
                  : 'bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800'
              }`}
              title="Modo Apresentação / TV de Sala de Aula (Tecla P)"
            >
              <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden xl:inline 2xl:hidden">{modoApresentacao ? 'Sair' : 'TV'}</span>
              <span className="hidden 2xl:inline">{modoApresentacao ? 'Sair TV' : 'Modo TV'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onToggleTheme}
            className={`inline-flex items-center justify-center w-8 h-8 rounded-lg border transition-all cursor-pointer ${
              isLightMode
                ? 'bg-white border-[#d3dde3] text-[#12303f] hover:bg-[#f2f6f8]'
                : 'bg-slate-900 border-slate-700 text-slate-200 hover:text-white'
            }`}
            aria-label={isLightMode ? 'Ativar modo escuro' : 'Ativar modo claro'}
            title={isLightMode ? 'Mudar para modo escuro (Oficina Noturna)' : 'Mudar para modo claro (Laudo de Campo)'}
          >
            {isLightMode ? (
              <Moon className="w-4 h-4 text-[#176788]" aria-hidden="true" />
            ) : (
              <Sun className="w-4 h-4 text-amber-400" aria-hidden="true" />
            )}
          </button>

          {podeConcluir && (
            <button
              type="button"
              onClick={onToggleConcluirAula}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-extrabold transition-all cursor-pointer flex-shrink-0 ${
                aulaConcluida
                  ? isLightMode
                    ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
                    : 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                  : isLightMode
                  ? 'bg-white border-[#176788]/50 text-[#12303f] hover:bg-[#f2f6f8]'
                  : 'bg-slate-900 border-slate-700 text-slate-100 hover:border-emerald-400'
              }`}
              title="Marcar ou desmarcar aula como concluída"
            >
              <CheckCircle2
                className={`w-3.5 h-3.5 ${
                  aulaConcluida
                    ? isLightMode
                      ? 'text-emerald-700'
                      : 'text-emerald-300'
                    : isLightMode
                    ? 'text-[#176788]'
                    : 'text-slate-300'
                }`}
                aria-hidden="true"
              />
              <span className="2xl:hidden">{aulaConcluida ? 'Feita' : 'Concluir'}</span>
              <span className="hidden 2xl:inline">{aulaConcluida ? 'Concluída' : 'Concluir aula'}</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
