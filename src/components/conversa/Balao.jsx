// src/components/conversa/Balao.jsx
import React, { useState } from 'react';
import { ELENCO, EMOCOES_LABEL, obterCoresPersonagem } from './elenco';
import TextoConversa from './TextoConversa';
import { BookCheck } from 'lucide-react';

/**
 * Balao — Renderiza uma fala de personagem ou rubrica de cena com acessibilidade AA.
 * Suporta tema claro ("Laudo de Campo") e tema escuro ("Oficina Noturna").
 */
export default function Balao({
  quem = 'simon',
  emocao,
  texto,
  fonte,
  compacto = false,
  isLightMode = true,
  modoApresentacao = false,
}) {
  const [erroAvatar, setErroAvatar] = useState(false);
  const personagem = ELENCO[quem] || ELENCO.simon;
  const cores = obterCoresPersonagem(quem, isLightMode);
  const isDireita = personagem.alinhamento === 'direita';
  const isCentro = personagem.alinhamento === 'centro';
  const labelEmocao = emocao ? EMOCOES_LABEL[emocao] || emocao : null;

  if (isCentro) {
    return (
      <div
        role="note"
        aria-label={`Ambientação: ${texto}`}
        className={`my-3 mx-auto max-w-2xl px-4 py-3 rounded-xl border text-center italic ${
          modoApresentacao ? 'text-sm sm:text-base' : 'text-xs sm:text-sm'
        }`}
        style={{
          backgroundColor: cores.balaoBg,
          borderColor: cores.balaoBorder,
          color: cores.balaoTexto,
        }}
      >
        <span className="mr-1.5 not-italic" aria-hidden="true">
          {personagem.iniciais}
        </span>
        <TextoConversa texto={texto} />
      </div>
    );
  }

  return (
    <div
      className={`flex items-start gap-3 ${compacto ? 'my-2' : 'my-3.5'} ${
        isDireita ? 'flex-row-reverse' : 'flex-row'
      }`}
    >
      {/* Avatar com fallback automático para iniciais */}
      <div
        className={`rounded-full flex items-center justify-center flex-shrink-0 font-extrabold text-xs border-2 overflow-hidden select-none shadow-sm ${
          modoApresentacao ? 'w-12 h-12' : 'w-10 h-10'
        }`}
        style={{
          backgroundColor: cores.avatarBg,
          borderColor: cores.badgeBorder,
          color: cores.avatarTexto,
        }}
        aria-hidden="true"
      >
        {!erroAvatar && personagem.avatar ? (
          <img
            src={personagem.avatar}
            alt=""
            className="w-full h-full object-cover"
            onError={() => setErroAvatar(true)}
            loading="lazy"
          />
        ) : (
          <span>{personagem.iniciais}</span>
        )}
      </div>

      {/* Corpo do balão */}
      <div
        className={`flex flex-col flex-1 min-w-0 max-w-[86%] sm:max-w-[78%] ${
          isDireita ? 'items-end' : 'items-start'
        }`}
      >
        {/* Cabeçalho do personagem */}
        <div
          className={`flex flex-wrap items-center gap-2 mb-1 ${
            isDireita ? 'flex-row-reverse' : 'flex-row'
          }`}
        >
          <span
            className="text-xs font-extrabold px-2 py-0.5 rounded-md border"
            style={{
              backgroundColor: cores.badgeBg,
              color: cores.badgeText,
              borderColor: cores.badgeBorder,
            }}
          >
            {personagem.nome}
            <span className="sr-only"> diz:</span>
          </span>
          <span
            className={`text-xs font-medium ${
              isLightMode ? 'text-[#556873]' : 'text-slate-300'
            }`}
          >
            {personagem.papel}
          </span>
          {labelEmocao && (
            <span
              className={`text-xs font-medium px-2 py-0.5 rounded border ${
                isLightMode
                  ? 'bg-[#f2f6f8] text-[#12303f] border-[#d3dde3]'
                  : 'bg-slate-800 text-slate-200 border-slate-700'
              }`}
            >
              {labelEmocao}
            </span>
          )}
        </div>

        {/* Balão de mensagem */}
        <div
          className={`px-4 py-3 rounded-2xl border shadow-2xs leading-relaxed break-words max-w-full ${
            modoApresentacao ? 'text-base sm:text-lg' : 'text-sm sm:text-[15px]'
          } ${isDireita ? 'rounded-tr-sm' : 'rounded-tl-sm'}`}
          style={{
            backgroundColor: cores.balaoBg,
            borderColor: cores.balaoBorder,
            color: cores.balaoTexto,
          }}
        >
          <TextoConversa texto={texto} />

          {(() => {
            const fontePrincipal = Array.isArray(fonte) ? fonte[0] : fonte;
            if (!fontePrincipal?.trecho) return null;
            return (
              <div
                className={`mt-2 pt-2 border-t flex items-center gap-1.5 text-xs ${
                  isLightMode
                    ? 'text-[#556873] border-[#d3dde3]'
                    : 'text-slate-300 border-slate-700/60'
                }`}
                title={`Dado ancorado na apostila (${fontePrincipal.campo}): "${fontePrincipal.trecho}"`}
              >
                <BookCheck
                  className="w-3.5 h-3.5 flex-shrink-0"
                  style={{ color: cores.destaque }}
                  aria-hidden="true"
                />
                <span>
                  Dado oficial da apostila (
                  {fontePrincipal.campo === 'tabelas_html'
                    ? 'Tabelas'
                    : fontePrincipal.campo === 'infobox_campo'
                    ? 'Info de Campo'
                    : 'Conteúdo Técnico'}
                  )
                </span>
              </div>
            );
          })()}
        </div>
      </div>
    </div>
  );
}
