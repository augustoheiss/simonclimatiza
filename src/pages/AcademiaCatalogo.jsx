// src/pages/AcademiaCatalogo.jsx
// Vitrine Editorial de Marketing + Central do Aluno da Academia Simon.
// Tema unificado: "Laudo de Campo" (mesma linguagem visual da Home, rolagem natural, foco em conversão e clareza).
// Zero importação estática dos ~2,5 MB de cursos: usa metadados leves de `catalogoCursosMeta.js`.

import React, { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Play,
  Coffee,
  Award,
  ArrowRight,
  Lock,
  Unlock,
  CheckCircle2,
  Sparkles,
  KeyRound,
  AlertCircle,
  X,
  LogOut,
  Flame,
  Wrench,
  BookOpen,
} from 'lucide-react';
import {
  CATALOGO_CURSOS_META,
  DEGUSTACAO_GRATIS,
} from '../data/catalogoCursosMeta';
import { ELENCO } from '../components/conversa/elenco';
import useProgress from '../hooks/useProgress';
import { useModalFocusTrap } from '../hooks/useModalFocusTrap';
import {
  isAcademiaAutenticada,
  autenticarAcademia,
  desautenticarAcademia,
} from '../utils/academiaAuth';

const CENAS_ANTES_DEPOIS = [
  {
    antesTitulo: 'Adivinhar no olhômetro',
    antesTexto:
      'Pressão de sucção baixa? O amador corre pra botija completar gás, zera o superaquecimento e devolve líquido direto no compressor.',
    depoisTitulo: 'Ler sinais vitais com física',
    depoisTexto:
      'Você cruza pressão, saturação, superaquecimento e sub-resfriamento no guardanapo — e separa falta de gás de entupimento em 2 minutos.',
  },
  {
    antesTitulo: 'Brigar por preço lavando filtro',
    antesTexto:
      'Tenta vender "limpeza preventiva" pro síndico e perde orçamento pra quem cobra metade fazendo serviço meia-boca.',
    depoisTitulo: 'Vender retorno financeiro (TCO)',
    depoisTexto:
      'Mostra que 88% do custo está na operação e 1,07 mm de sujeira derruba 21% da eficiência. Você deixa de ser despesa e vira consultor.',
  },
  {
    antesTitulo: 'Travar diante de alarme 380V',
    antesTexto:
      'VRF piscando E2, xH0 ou P4 no telhado e o trocador de peças sai condenando placa cara sem testar barramento nem termistor.',
    depoisTitulo: 'Diagnosticar causa raiz com método',
    depoisTexto:
      'Mede 120 Ω na malha P-Q-E, testa diodos do IPM a frio, confirma menos de 10 Vcc nos capacitores e resolve na primeira visita.',
  },
];

const TURMA_BALCAO = [
  {
    id: 'simon',
    frase:
      '“Frio não existe e mágica não emite ART. O que você esconde atrás do forro hoje é o código de erro que te acorda no domingo.”',
  },
  {
    id: 'bia',
    frase:
      '“A Segunda Lei da Termodinâmica não aceita parcelamento no Pix. Eu trago a norma, a unidade e a conta que convence o diretor financeiro.”',
  },
  {
    id: 'juninho',
    frase:
      '“Eu faço a pergunta que todo mundo tem vergonha de fazer na frente do cliente — e erro no balcão pra você não errar na escada.”',
  },
  {
    id: 'marta',
    frase:
      '“Forno sem vedação queima pão e queima lucro. Aqui no balcão eu ajudo vocês a transformar capricho técnico em negócio saudável.”',
  },
];

export default function AcademiaCatalogo() {
  const navigate = useNavigate();
  const { getProgressoCurso } = useProgress();

  const [isVip, setIsVip] = useState(() => isAcademiaAutenticada());
  const [modalVipAberto, setModalVipAberto] = useState(false);
  const [rotaDesejada, setRotaDesejada] = useState(null);
  const [codigo, setCodigo] = useState('');
  const [erroCodigo, setErroCodigo] = useState('');

  const modalRef = useRef(null);
  const inputCodigoRef = useRef(null);

  useModalFocusTrap(
    modalVipAberto,
    modalRef,
    () => {
      setModalVipAberto(false);
      setErroCodigo('');
    },
    inputCodigoRef
  );

  const resumoProgresso = CATALOGO_CURSOS_META.map((curso) => ({
    curso,
    progresso: getProgressoCurso(curso.id, curso.totalAulasCertificaveis),
  }));

  const totalConcluidasGeral = resumoProgresso.reduce((acc, item) => acc + item.progresso.count, 0);
  const totalCertificaveisGeral = resumoProgresso.reduce(
    (acc, item) => acc + item.progresso.total,
    0
  );
  const percentualGeral =
    totalCertificaveisGeral > 0
      ? Math.round((totalConcluidasGeral / totalCertificaveisGeral) * 100)
      : 0;

  // Curso sugerido para "Continuar estudando" (primeiro com progresso em andamento, ou Instalação)
  const cursoEmAndamento =
    resumoProgresso.find((r) => r.progresso.count > 0 && !r.progresso.completo)?.curso ||
    CATALOGO_CURSOS_META[0];

  function abrirModalVip(rotaDestino = null) {
    setRotaDesejada(rotaDestino);
    setErroCodigo('');
    setCodigo('');
    setModalVipAberto(true);
  }

  function handleDesbloquearVip(e) {
    e.preventDefault();
    if (autenticarAcademia(codigo)) {
      setIsVip(true);
      setModalVipAberto(false);
      setErroCodigo('');
      setCodigo('');
      if (rotaDesejada) {
        const destino = rotaDesejada;
        setRotaDesejada(null);
        navigate(destino);
      }
    } else {
      setErroCodigo('Código inválido. Confirme sua credencial VIP com a equipe da Simon.');
      setCodigo('');
    }
  }

  function handleBloquearAcesso() {
    desautenticarAcademia();
    setIsVip(false);
  }

  function handleAbrirCurso(curso, modo = 'aula') {
    const destino = `${curso.rotaUrl}?aula=${encodeURIComponent(curso.primeiraAulaId)}&view=${modo}`;
    if (isVip || curso.possuiDegustacao) {
      navigate(destino);
    } else {
      abrirModalVip(destino);
    }
  }

  return (
    <div className="tema-laudo min-h-dvh w-full bg-papel text-tinta">
      {/* ── 1. HERO DE APRESENTAÇÃO DE MARKETING (ABOVE THE FOLD) ── */}
      <section className="bg-laudo border-b border-filete" aria-labelledby="academia-hero-titulo">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 lg:py-16 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-papel text-refrigerante-escuro border border-filete">
                <Flame className="w-3.5 h-3.5 text-alerta-escuro" aria-hidden="true" />
                Academia Simon · Formação Prática em HVAC-R
              </span>
              {isVip && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
                  <Unlock className="w-3.5 h-3.5" aria-hidden="true" />
                  Acesso VIP liberado
                </span>
              )}
            </div>

            <h1
              id="academia-hero-titulo"
              className="text-4xl sm:text-5xl text-tinta leading-[1.1] tracking-tight"
            >
              Ar-condicionado sem misticismo. Física no manifold, humor no balcão e laudo na mão.
            </h1>

            <p className="mt-5 text-lg text-aco-escuro max-w-xl leading-relaxed">
              Esqueça apostilas sonolentas. Aqui você aprende instalação, manutenção, placas Inverter e sistemas VRF/380V em conversas reais de oficina, simuladores de campo e tabelas prontas para subir na escada.
            </p>

            {/* CTAs principais */}
            <div className="mt-8 flex flex-col sm:flex-row flex-wrap gap-3">
              {isVip ? (
                <>
                  <button
                    type="button"
                    onClick={() => handleAbrirCurso(cursoEmAndamento, 'aula')}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-refrigerante-escuro hover:bg-tinta text-white font-semibold px-6 py-3.5 text-sm transition-colors cursor-pointer"
                  >
                    <Play className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {totalConcluidasGeral > 0
                        ? `Continuar: ${cursoEmAndamento.nomeCurto}`
                        : `Começar por ${cursoEmAndamento.nomeCurto}`}
                    </span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <Link
                    to="/certificados"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-filete bg-papel hover:bg-white text-tinta font-semibold px-5 py-3.5 text-sm transition-colors"
                  >
                    <Award className="w-4 h-4 text-alerta-escuro" aria-hidden="true" />
                    <span>Meus Certificados ({percentualGeral}%)</span>
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    to={DEGUSTACAO_GRATIS.rotaUrl}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-refrigerante-escuro hover:bg-tinta text-white font-semibold px-6 py-3.5 text-sm transition-colors shadow-sm"
                  >
                    <Coffee className="w-4 h-4" aria-hidden="true" />
                    <span>Fazer Aula 01-01 grátis agora</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>

                  <button
                    type="button"
                    onClick={() => abrirModalVip(null)}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-aco-escuro/40 bg-laudo hover:bg-papel text-tinta font-semibold px-6 py-3.5 text-sm transition-colors cursor-pointer"
                  >
                    <KeyRound className="w-4 h-4 text-refrigerante-escuro" aria-hidden="true" />
                    <span>Já tenho código VIP</span>
                  </button>
                </>
              )}
            </div>

            {!isVip && (
              <p className="mt-4 text-xs text-aco-escuro flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-alerta-escuro shrink-0" aria-hidden="true" />
                <span>
                  Test-drive aberto sem senha: experimente a{' '}
                  <strong>{DEGUSTACAO_GRATIS.titulo}</strong> com simulador de manifold, filosofia e bancada completa.
                </span>
              </p>
            )}
          </div>

          {/* Retrato editorial solo autorizado do Prof. Simon Souza */}
          <div className="space-y-4">
            <figure className="rounded-2xl overflow-hidden border border-filete bg-papel shadow-md">
              <img
                src="/images/simon-especialista.webp"
                alt="Professor Simon Souza, especialista em engenharia térmica e instrutor no SENAI, em casa de máquinas corporativa"
                width="960"
                height="720"
                loading="eager"
                fetchPriority="high"
                className="w-full h-72 sm:h-80 object-cover object-top"
              />
              <figcaption className="p-4 bg-laudo border-t border-filete flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-tinta">
                    Prof. Simon Souza · 21 anos de obra e docência SENAI
                  </p>
                  <p className="text-xs text-aco-escuro mt-0.5">
                    O mesmo método usado em Chillers, VRF Daikin/Trane e contratos PMOC em São Paulo.
                  </p>
                </div>
                <span className="valor-medido text-sm font-semibold px-2.5 py-1 rounded-lg bg-papel border border-filete text-refrigerante-escuro shrink-0">
                  436 µm
                </span>
              </figcaption>
            </figure>

            {/* Barra de progresso do aluno VIP (quando autenticado) */}
            {isVip && (
              <div className="rounded-xl border border-filete bg-papel p-4 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-tinta">
                  <span>Progresso certificável na Academia</span>
                  <div className="flex items-center gap-3">
                    <span className="valor-medido text-refrigerante-escuro">
                      {totalConcluidasGeral}/{totalCertificaveisGeral} aulas ({percentualGeral}%)
                    </span>
                    <button
                      type="button"
                      onClick={handleBloquearAcesso}
                      className="inline-flex items-center gap-1 rounded-md border border-filete bg-laudo hover:bg-red-50 hover:border-red-200 px-2 py-1 text-xs font-semibold text-aco-escuro hover:text-red-700 transition-colors cursor-pointer"
                      title="Bloquear acesso VIP neste navegador"
                    >
                      <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Bloquear</span>
                    </button>
                  </div>
                </div>
                <div className="h-2 rounded-full bg-white border border-filete overflow-hidden">
                  <div
                    className="h-full bg-refrigerante-escuro rounded-full transition-all duration-300"
                    style={{ width: `${percentualGeral}%` }}
                  />
                </div>
                <p className="text-xs text-aco-escuro">
                  {totalCertificaveisGeral} aulas certificáveis + 2 aulas de nivelamento = 79 roteiros interativos.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── 2. FAIXA DE NÚMEROS-HERÓI (BIG STATS) ── */}
      <section className="bg-tinta text-white" aria-label="Números da Academia Simon">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="valor-medido text-3xl sm:text-4xl font-semibold text-sky-300">5</p>
            <p className="text-xs sm:text-sm text-slate-200 mt-1">
              Cursos completos de instalação, manutenção e VRF 380V
            </p>
          </div>
          <div>
            <p className="valor-medido text-3xl sm:text-4xl font-semibold text-amber-300">79</p>
            <p className="text-xs sm:text-sm text-slate-200 mt-1">
              Roteiros interativos “Papo de Balcão” com desafios de campo
            </p>
          </div>
          <div>
            <p className="valor-medido text-3xl sm:text-4xl font-semibold text-emerald-300">170h</p>
            <p className="text-xs sm:text-sm text-slate-200 mt-1">
              De carga horária certificável com validação por QR Code
            </p>
          </div>
          <div>
            <p className="valor-medido text-3xl sm:text-4xl font-semibold text-white">3 modos</p>
            <p className="text-xs sm:text-sm text-slate-200 mt-1">
              Aula Viva, Bancada de Campo e Apostila + Modo TV de sala
            </p>
          </div>
        </div>
      </section>

      {/* ── 3. O ANTES E O DEPOIS (FRAMEWORK BAB APLICADO AO TÉCNICO) ── */}
      <section className="py-14 lg:py-16 border-b border-filete bg-papel" aria-labelledby="bab-titulo">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-semibold uppercase tracking-wider text-refrigerante-escuro">
              Por que este curso é diferente
            </span>
            <h2 id="bab-titulo" className="mt-2 text-3xl sm:text-4xl text-tinta">
              Do “trocador de peça no chute” ao especialista que assina o laudo.
            </h2>
            <p className="mt-3 text-base text-aco-escuro">
              Cada aula começa no incêndio real da obra — com humor seco, física no guardanapo e a ferramenta certa na mão.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CENAS_ANTES_DEPOIS.map((cena, idx) => (
              <article
                key={idx}
                className="rounded-2xl border border-filete bg-laudo p-6 flex flex-col justify-between gap-5 shadow-2xs"
              >
                <div>
                  <span className="inline-block text-xs font-semibold px-2.5 py-1 rounded-md bg-amber-50 text-amber-900 border border-amber-200 mb-3">
                    Antes · Na rua
                  </span>
                  <h3 className="text-lg text-tinta mb-2">{cena.antesTitulo}</h3>
                  <p className="text-sm text-aco-escuro leading-relaxed">{cena.antesTexto}</p>
                </div>

                <div className="pt-4 border-t border-filete">
                  <span className="inline-block text-xs font-semibold px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-900 border border-emerald-200 mb-2.5">
                    Depois · Padrão Simon
                  </span>
                  <h4 className="text-base font-bold text-tinta mb-1.5">{cena.depoisTitulo}</h4>
                  <p className="text-sm text-aco-escuro leading-relaxed">{cena.depoisTexto}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. OS 5 CURSOS EM CARDS EDITORIAIS (ESTILO APRESENTAÇÃO DE MARKETING) ── */}
      <section
        id="cursos"
        className="py-14 lg:py-16 border-b border-filete bg-laudo"
        aria-labelledby="catalogo-cursos-titulo"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-wider text-refrigerante-escuro">
                Trilhas da Academia
              </span>
              <h2 id="catalogo-cursos-titulo" className="mt-2 text-3xl sm:text-4xl text-tinta">
                Escolha sua próxima bancada de treinamento
              </h2>
              <p className="mt-2 text-base text-aco-escuro">
                Todos os cursos combinam Aula Viva interativa, tabelas técnicas de campo, videoaulas, slides e certificado com QR Code.
              </p>
            </div>

            {!isVip && (
              <button
                type="button"
                onClick={() => abrirModalVip(null)}
                className="inline-flex items-center gap-2 self-start md:self-auto px-4 py-2.5 rounded-xl border border-filete bg-papel hover:bg-white text-xs font-bold text-refrigerante-escuro cursor-pointer"
              >
                <KeyRound className="w-4 h-4" aria-hidden="true" />
                <span>Desbloquear catálogo completo (VIP)</span>
              </button>
            )}
          </div>

          <div className="space-y-6">
            {resumoProgresso.map(({ curso, progresso }) => {
              const liberado = isVip || curso.possuiDegustacao;
              return (
                <article
                  key={curso.id}
                  className="rounded-2xl border border-filete bg-papel/50 hover:bg-papel/80 transition-colors overflow-hidden shadow-2xs"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] items-stretch">
                    {/* Foto real de obra + Big Stat sobreposto limpo */}
                    <div className="relative bg-tinta min-h-[220px] lg:min-h-full flex flex-col justify-between overflow-hidden">
                      <img
                        src={curso.fotoCapa}
                        alt={curso.fotoAlt}
                        width="640"
                        height="480"
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover opacity-55"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-tinta via-tinta/70 to-tinta/30" />

                      <div className="relative z-10 p-4 flex items-center justify-between gap-2">
                        <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-white/15 backdrop-blur-xs text-white border border-white/25">
                          {curso.badge}
                        </span>
                        <span className="valor-medido text-xs font-semibold text-sky-200">
                          {curso.cargaHoraria} · {curso.totalAulas} aulas
                        </span>
                      </div>

                      <div className="relative z-10 p-5 pt-10">
                        <p className="valor-medido text-3xl sm:text-4xl font-semibold text-white">
                          {curso.bigStat.valor}
                        </p>
                        <p className="text-xs text-slate-200 mt-1 leading-snug">
                          {curso.bigStat.rotulo}
                        </p>
                      </div>
                    </div>

                    {/* Corpo editorial do curso */}
                    <div className="p-6 sm:p-7 flex flex-col justify-between gap-5 bg-laudo">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                          <span className="text-xs font-bold text-refrigerante-escuro">
                            {curso.codigoCad}
                          </span>
                          {isVip ? (
                            <span className="valor-medido text-xs font-semibold px-2.5 py-1 rounded-md bg-papel border border-filete text-tinta">
                              Progresso: {progresso.count}/{progresso.total} ({progresso.percentual}%)
                            </span>
                          ) : curso.possuiDegustacao ? (
                            <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200">
                              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                              Aula 01-01 aberta sem senha
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-md bg-papel text-aco-escuro border border-filete">
                              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                              Acesso VIP
                            </span>
                          )}
                        </div>

                        <h3 className="text-2xl text-tinta leading-snug">{curso.titulo}</h3>
                        <p className="mt-2 text-sm text-aco-escuro leading-relaxed">
                          “{curso.filosofiaCurso}”
                        </p>

                        <ul className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                          {curso.destaques.map((item, i) => (
                            <li
                              key={i}
                              className="rounded-xl bg-papel border border-filete px-3 py-2.5 text-xs text-tinta flex items-start gap-2 leading-relaxed"
                            >
                              <CheckCircle2
                                className="w-4 h-4 text-refrigerante-escuro shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Ações do curso */}
                      <div className="pt-4 border-t border-filete flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <button
                            type="button"
                            onClick={() => handleAbrirCurso(curso, 'aula')}
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-refrigerante-escuro hover:bg-tinta text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                          >
                            {liberado ? (
                              <>
                                <Coffee className="w-4 h-4" aria-hidden="true" />
                                <span>
                                  {!isVip && curso.possuiDegustacao
                                    ? 'Testar Aula 01-01 grátis'
                                    : progresso.count > 0
                                    ? 'Continuar na Aula Viva'
                                    : 'Entrar na Aula Viva'}
                                </span>
                                <ArrowRight className="w-4 h-4" aria-hidden="true" />
                              </>
                            ) : (
                              <>
                                <Lock className="w-4 h-4" aria-hidden="true" />
                                <span>Desbloquear com código VIP</span>
                              </>
                            )}
                          </button>

                          {isVip && (
                            <>
                              <button
                                type="button"
                                onClick={() => handleAbrirCurso(curso, 'bancada')}
                                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-filete bg-papel hover:bg-white text-tinta text-xs font-semibold transition-colors cursor-pointer"
                              >
                                <Wrench className="w-3.5 h-3.5 text-refrigerante-escuro" aria-hidden="true" />
                                <span>Bancada</span>
                              </button>

                              <button
                                type="button"
                                onClick={() => handleAbrirCurso(curso, 'midia')}
                                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-filete bg-papel hover:bg-white text-tinta text-xs font-semibold transition-colors cursor-pointer"
                              >
                                <BookOpen className="w-3.5 h-3.5 text-refrigerante-escuro" aria-hidden="true" />
                                <span>Mídia e Apostila</span>
                              </button>
                            </>
                          )}
                        </div>

                        {isVip && progresso.completo && (
                          <Link
                            to={`/academia/certificado/${curso.certificadoId}`}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 border border-amber-300 text-amber-950 text-xs font-bold transition-colors"
                          >
                            <Award className="w-4 h-4" aria-hidden="true" />
                            <span>Emitir certificado</span>
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 5. CONHEÇA A TURMA DO BALCÃO (FILOSOFIA, HUMOR E DIDÁTICA) ── */}
      <section className="py-14 lg:py-16 bg-papel" aria-labelledby="turma-balcao-titulo">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-semibold uppercase tracking-wider text-refrigerante-escuro">
              Didática que não dá sono
            </span>
            <h2 id="turma-balcao-titulo" className="mt-2 text-3xl sm:text-4xl text-tinta">
              Aprenda no balcão da padaria antes de subir na escada
            </h2>
            <p className="mt-3 text-base text-aco-escuro">
              Inspirada nos diálogos de Galileu, cada aula coloca quatro personalidades reais para debater física, humor de obra e filosofia prática — sem jamais abrir mão da norma e dos números oficiais.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TURMA_BALCAO.map(({ id, frase }) => {
              const p = ELENCO[id];
              return (
                <div
                  key={id}
                  className="rounded-2xl border border-filete bg-laudo p-5 flex flex-col gap-3.5 shadow-2xs"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={p.avatar}
                      alt={p.descricaoAcessivel}
                      width="48"
                      height="48"
                      loading="lazy"
                      className="w-12 h-12 rounded-full border border-filete object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-tinta truncate">{p.nome}</p>
                      <p className="text-xs text-aco-escuro truncate">{p.papel}</p>
                    </div>
                  </div>
                  <p className="text-sm text-aco-escuro leading-relaxed">{frase}</p>
                </div>
              );
            })}
          </div>

          {/* CTA final de fechamento */}
          <div className="mt-10 rounded-2xl bg-tinta text-white p-7 sm:p-9 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-xl">
              <h3 className="text-2xl sm:text-3xl text-white">
                Pronto para testar o método sem compromisso?
              </h3>
              <p className="mt-2 text-sm text-slate-200 leading-relaxed">
                Abra agora a Aula 01-01 em modo interativo, faça o cálculo no manifold e veja como a física da refrigeração fica cristalina quando explicada com humor e rigor.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to={DEGUSTACAO_GRATIS.rotaUrl}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-sky-50 text-tinta font-bold text-sm transition-colors"
              >
                <Play className="w-4 h-4 text-refrigerante-escuro" aria-hidden="true" />
                <span>Abrir Aula 01-01 agora</span>
              </Link>
              {!isVip && (
                <button
                  type="button"
                  onClick={() => abrirModalVip(null)}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-white/30 hover:bg-white/10 text-white font-semibold text-sm transition-colors cursor-pointer"
                >
                  <KeyRound className="w-4 h-4" aria-hidden="true" />
                  <span>Código VIP</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── MODAL DE CREDENCIAL VIP (ACESSÍVEL COM FOCUS TRAP) ── */}
      {modalVipAberto && (
        <div
          className="fixed inset-0 z-50 bg-tinta/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-vip-titulo"
          onClick={() => setModalVipAberto(false)}
        >
          <div
            ref={modalRef}
            tabIndex={-1}
            className="w-full max-w-md rounded-2xl bg-laudo border border-filete shadow-2xl overflow-hidden focus:outline-none"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 bg-papel border-b border-filete flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <KeyRound className="w-4 h-4 text-refrigerante-escuro" aria-hidden="true" />
                <h2 id="modal-vip-titulo" className="text-lg text-tinta">
                  Entrar na Academia VIP
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setModalVipAberto(false)}
                aria-label="Fechar janela de acesso VIP"
                className="w-9 h-9 rounded-lg border border-filete bg-laudo hover:bg-papel text-aco-escuro flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleDesbloquearVip} className="p-6 space-y-4">
              <p className="text-sm text-aco-escuro leading-relaxed">
                Digite sua credencial de aluno para liberar todas as 79 aulas, bancadas técnicas e emissão de certificados.
              </p>

              <div>
                <label htmlFor="modal-codigo-vip" className="block text-xs font-bold text-tinta mb-1.5">
                  Código VIP do aluno
                </label>
                <input
                  ref={inputCodigoRef}
                  id="modal-codigo-vip"
                  type="password"
                  value={codigo}
                  onChange={(e) => {
                    setCodigo(e.target.value);
                    if (erroCodigo) setErroCodigo('');
                  }}
                  placeholder="Digite seu código VIP…"
                  autoComplete="off"
                  className="w-full rounded-xl border border-filete bg-laudo px-4 py-3 text-sm font-semibold text-tinta focus:outline-none focus:ring-2 focus:ring-refrigerante/40 focus:border-refrigerante-escuro"
                />
                {erroCodigo && (
                  <p role="alert" className="mt-2 text-xs text-red-700 font-medium flex items-start gap-1.5">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{erroCodigo}</span>
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={!codigo.trim()}
                className="w-full py-3 rounded-xl bg-refrigerante-escuro hover:bg-tinta text-white font-semibold text-sm transition-colors cursor-pointer disabled:opacity-45"
              >
                Desbloquear todos os cursos
              </button>

              <div className="pt-3 border-t border-filete flex items-center justify-between gap-2 text-xs">
                <span className="text-aco-escuro">Quer testar primeiro?</span>
                <Link
                  to={DEGUSTACAO_GRATIS.rotaUrl}
                  onClick={() => setModalVipAberto(false)}
                  className="font-bold text-refrigerante-escuro hover:text-tinta"
                >
                  Abrir Aula 01-01 grátis →
                </Link>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
