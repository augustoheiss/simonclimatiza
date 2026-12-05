// src/components/conversa/beats/BeatSaideira.jsx
import React, { useState } from 'react';
import TextoConversa from '../TextoConversa';
import { obterDesafioPorAula } from '../../../data/desafiosModulo';
import { lerStatusDesafioModulo } from '../../../utils/desafioModuloStorage';
import DesafioModuloModal from '../DesafioModuloModal';
import {
  Coffee,
  CheckCircle2,
  BookOpen,
  Table2,
  Info,
  RotateCcw,
  MessageSquareShare,
  Trophy,
} from 'lucide-react';

/**
 * BeatSaideira — Fechamento da conversa (Resumo de bolso + Desafio da Rodada + Pontes).
 * Suporta tema claro ("Laudo de Campo") e escuro ("Oficina Noturna").
 */
export default function BeatSaideira({
  beat,
  cursoId,
  aulaId,
  irParaAba,
  onReiniciar,
  isLightMode = true,
  modoApresentacao = false,
}) {
  const desafioModulo = obterDesafioPorAula(cursoId, aulaId);
  const [modalDesafioAberto, setModalDesafioAberto] = useState(false);
  const [statusDesafio, setStatusDesafio] = useState(() =>
    desafioModulo ? lerStatusDesafioModulo(cursoId, desafioModulo.moduloId) : null
  );

  const slugRef = [cursoId, aulaId].filter(Boolean).join('/');
  const textoWhatsApp = encodeURIComponent(
    slugRef
      ? `Olá equipe Simon! Acabei de fazer o Papo de Balcão da aula ${slugRef} e queria mandar meu feedback:`
      : 'Olá equipe Simon! Acabei de estudar o Papo de Balcão e queria mandar meu feedback:'
  );

  return (
    <section
      aria-label="Saideira: resumo dos 3 pontos principais da aula"
      className={`my-6 rounded-2xl border-2 p-6 shadow-md ${
        isLightMode
          ? 'border-emerald-300 bg-gradient-to-br from-emerald-50/70 via-white to-[#f2f6f8]'
          : 'border-emerald-500/40 bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/30 shadow-xl'
      }`}
    >
      <div className="flex items-center gap-3 mb-4">
        <div
          className={`w-10 h-10 rounded-xl border flex items-center justify-center flex-shrink-0 ${
            isLightMode
              ? 'bg-emerald-100 border-emerald-300'
              : 'bg-emerald-500/20 border-emerald-400/40'
          }`}
        >
          <Coffee
            className={`w-5 h-5 ${isLightMode ? 'text-emerald-800' : 'text-emerald-400'}`}
            aria-hidden="true"
          />
        </div>
        <div className="min-w-0">
          <span
            className={`text-xs font-extrabold block ${
              isLightMode ? 'text-emerald-800' : 'text-emerald-300'
            }`}
          >
            Saideira do Balcão &bull; Resumo de bolso
          </span>
          <h3
            className={`font-serif-laudo font-bold ${
              modoApresentacao ? 'text-xl sm:text-2xl' : 'text-base sm:text-lg'
            } ${isLightMode ? 'text-[#12303f]' : 'text-white'}`}
          >
            3 regras de ouro para subir na obra hoje
          </h3>
        </div>
      </div>

      <ol className="space-y-2.5 mb-5">
        {(beat.pontos || []).map((ponto, idx) => (
          <li
            key={idx}
            className={`flex items-start gap-3 p-3.5 rounded-xl border leading-relaxed ${
              modoApresentacao ? 'text-sm sm:text-base' : 'text-xs sm:text-sm'
            } ${
              isLightMode
                ? 'bg-white border-[#d3dde3] text-[#12303f]'
                : 'bg-slate-950/60 border-emerald-500/20 text-slate-100'
            }`}
          >
            <span
              className={`w-6 h-6 rounded-full border font-extrabold text-xs flex items-center justify-center flex-shrink-0 mt-0.5 ${
                isLightMode
                  ? 'bg-emerald-100 border-emerald-300 text-emerald-900'
                  : 'bg-emerald-500/20 border-emerald-400/40 text-emerald-300'
              }`}
            >
              {idx + 1}
            </span>
            <span className="flex-1">
              <TextoConversa texto={ponto} />
            </span>
          </li>
        ))}
      </ol>

      {beat.proxima && (
        <div
          className={`mb-5 px-4 py-3 rounded-xl border text-xs sm:text-sm flex items-center gap-2 ${
            isLightMode
              ? 'bg-[#f2f6f8] border-[#d3dde3] text-[#556873]'
              : 'bg-slate-800/70 border-slate-700 text-slate-300'
          }`}
        >
          <CheckCircle2
            className={`w-4 h-4 flex-shrink-0 ${
              isLightMode ? 'text-[#176788]' : 'text-sky-400'
            }`}
            aria-hidden="true"
          />
          <span>
            <strong className={isLightMode ? 'text-[#12303f]' : 'text-white'}>
              Próxima parada:
            </strong>{' '}
            <TextoConversa texto={beat.proxima} />
          </span>
        </div>
      )}

      {/* Card do Desafio da Rodada (Boss Quiz do Módulo) */}
      {desafioModulo && (
        <div
          className={`mb-5 p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
            isLightMode
              ? 'border-amber-300 bg-amber-50/70'
              : 'border-amber-500/40 bg-gradient-to-r from-amber-950/40 via-slate-900 to-amber-950/30'
          }`}
        >
          <div className="flex items-start gap-3">
            <div
              className={`w-9 h-9 rounded-lg border flex items-center justify-center flex-shrink-0 mt-0.5 ${
                isLightMode
                  ? 'bg-amber-100 border-amber-300'
                  : 'bg-amber-500/20 border-amber-400/40'
              }`}
            >
              <Trophy
                className={`w-4 h-4 ${isLightMode ? 'text-[#b8430a]' : 'text-amber-400'}`}
                aria-hidden="true"
              />
            </div>
            <div className="min-w-0">
              <span
                className={`text-xs font-extrabold block ${
                  isLightMode ? 'text-[#b8430a]' : 'text-amber-300'
                }`}
              >
                {statusDesafio?.aprovado
                  ? `Rodada paga (${statusDesafio.acertos}/${statusDesafio.total} acertos)`
                  : 'Desafio da rodada · Certificação do módulo'}
              </span>
              <p
                className={`text-sm font-bold ${
                  isLightMode ? 'text-[#12303f]' : 'text-white'
                }`}
              >
                {desafioModulo.titulo}
              </p>
              <p
                className={`text-xs mt-0.5 ${
                  isLightMode ? 'text-[#556873]' : 'text-slate-200'
                }`}
              >
                Encare {desafioModulo.questoes?.length || 5} situações práticas encadeadas cobrindo este módulo.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setModalDesafioAberto(true)}
            className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-extrabold transition-colors cursor-pointer flex-shrink-0 shadow-xs ${
              isLightMode
                ? 'bg-[#b8430a] hover:bg-[#12303f] text-white'
                : 'bg-amber-500 hover:bg-amber-400 text-slate-950'
            }`}
          >
            <Trophy className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              {statusDesafio?.concluido ? 'Rever Desafio do Módulo' : 'Encarar Desafio do Módulo'}
            </span>
          </button>
        </div>
      )}

      {/* Pontes para a bancada e apostila */}
      <div
        className={`pt-4 border-t ${isLightMode ? 'border-[#d3dde3]' : 'border-slate-800'}`}
      >
        <p
          className={`text-xs font-semibold mb-3 ${
            isLightMode ? 'text-[#556873]' : 'text-slate-300'
          }`}
        >
          Aprofunde na bancada e apostila desta aula:
        </p>
        <div className="flex flex-wrap gap-2.5">
          {typeof irParaAba === 'function' && (
            <>
              <button
                type="button"
                onClick={() => irParaAba('tabelas')}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                  isLightMode
                    ? 'bg-[#176788] hover:bg-[#12303f] text-white'
                    : 'bg-sky-500 hover:bg-sky-400 text-slate-950'
                }`}
              >
                <Table2 className="w-4 h-4" aria-hidden="true" />
                Abrir Bancada & Tabelas
              </button>
              <button
                type="button"
                onClick={() => irParaAba('conteudo')}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                  isLightMode
                    ? 'bg-white hover:bg-[#f2f6f8] text-[#12303f] border-[#d3dde3]'
                    : 'bg-slate-800 hover:bg-slate-700 text-slate-100 border-slate-600'
                }`}
              >
                <BookOpen
                  className={`w-4 h-4 ${isLightMode ? 'text-[#176788]' : 'text-sky-400'}`}
                  aria-hidden="true"
                />
                Apostila Completa
              </button>
              <button
                type="button"
                onClick={() => irParaAba('infobox')}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                  isLightMode
                    ? 'bg-white hover:bg-[#f2f6f8] text-[#12303f] border-[#d3dde3]'
                    : 'bg-slate-800 hover:bg-slate-700 text-slate-100 border-slate-600'
                }`}
              >
                <Info
                  className={`w-4 h-4 ${isLightMode ? 'text-[#b8430a]' : 'text-amber-400'}`}
                  aria-hidden="true"
                />
                Alertas de Campo
              </button>
            </>
          )}

          {typeof onReiniciar === 'function' && (
            <button
              type="button"
              onClick={onReiniciar}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                isLightMode
                  ? 'text-[#556873] hover:text-[#12303f] hover:bg-white border-[#d3dde3]'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800 border-slate-700'
              }`}
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Recomeçar papo
            </button>
          )}

          <a
            href={`https://wa.me/?text=${textoWhatsApp}`}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold border transition-colors ${
              isLightMode
                ? 'text-emerald-800 hover:bg-emerald-50 border-emerald-300'
                : 'text-emerald-300 hover:bg-emerald-950/50 border-emerald-500/30'
            }`}
          >
            <MessageSquareShare className="w-3.5 h-3.5" aria-hidden="true" />
            Avaliar este Papo
          </a>
        </div>
      </div>

      {desafioModulo && (
        <DesafioModuloModal
          desafio={desafioModulo}
          aberto={modalDesafioAberto}
          onFechar={() => setModalDesafioAberto(false)}
          onConcluir={(res) => setStatusDesafio(res)}
          isLightMode={isLightMode}
        />
      )}
    </section>
  );
}
