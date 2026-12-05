// src/components/conversa/beats/BeatFilosofia.jsx
import React from 'react';
import Balao from '../Balao';
import TextoConversa from '../TextoConversa';
import { Compass, Sparkles } from 'lucide-react';

/**
 * BeatFilosofia — "Filosofia de Balcão · Sabedoria de Ofício".
 * Conecta a física, a termodinâmica e as normas técnicas à ética do invisível e ao ofício.
 * Suporta tema claro ("Laudo de Campo") e escuro ("Oficina Noturna").
 */
export default function BeatFilosofia({ beat, isLightMode = true, modoApresentacao = false }) {
  const falas =
    Array.isArray(beat.falas) && beat.falas.length > 0
      ? beat.falas
      : beat.texto
      ? [
          {
            quem: beat.quem || 'simon',
            emocao: beat.emocao || 'filosofico',
            texto: beat.texto,
            fonte: beat.fonte,
          },
        ]
      : [];

  return (
    <section
      aria-label={`Filosofia de Balcão: ${beat.titulo || 'Sabedoria de Ofício'}`}
      className={`my-5 rounded-2xl border p-5 shadow-sm ${
        isLightMode
          ? 'border-violet-200 bg-gradient-to-br from-violet-50/60 via-white to-amber-50/40'
          : 'border-violet-500/40 bg-gradient-to-br from-slate-900 via-indigo-950/35 to-amber-950/25 shadow-lg'
      }`}
    >
      <div
        className={`flex items-center gap-2.5 mb-3 pb-2.5 border-b ${
          isLightMode ? 'border-violet-200/80' : 'border-violet-500/25'
        }`}
      >
        <div
          className={`w-8 h-8 rounded-lg border flex items-center justify-center flex-shrink-0 ${
            isLightMode
              ? 'bg-violet-100 border-violet-300'
              : 'bg-violet-500/15 border-violet-400/40'
          }`}
        >
          <Compass
            className={`w-4 h-4 ${isLightMode ? 'text-violet-800' : 'text-violet-300'}`}
            aria-hidden="true"
          />
        </div>
        <div className="min-w-0">
          <span
            className={`block text-xs font-extrabold ${
              isLightMode ? 'text-violet-800' : 'text-violet-300'
            }`}
          >
            Filosofia de balcão &bull; Sabedoria de ofício
          </span>
          <h4
            className={`font-serif-laudo font-bold ${
              modoApresentacao ? 'text-lg sm:text-xl' : 'text-sm sm:text-base'
            } ${isLightMode ? 'text-[#12303f]' : 'text-white'}`}
          >
            {beat.titulo || 'A ética do que ninguém vê no forro'}
          </h4>
        </div>
      </div>

      <div>
        {falas.map((fala, i) => (
          <Balao
            key={`${beat.id}-filo-${i}`}
            quem={fala.quem || 'simon'}
            emocao={fala.emocao || 'filosofico'}
            texto={fala.texto}
            fonte={fala.fonte || beat.fonte}
            compacto
            isLightMode={isLightMode}
            modoApresentacao={modoApresentacao}
          />
        ))}
      </div>

      {beat.principio && (
        <div
          className={`mt-3 px-4 py-3 rounded-xl border flex items-start gap-2.5 italic font-serif-laudo ${
            modoApresentacao ? 'text-base sm:text-lg' : 'text-sm sm:text-[15px]'
          } ${
            isLightMode
              ? 'bg-amber-50/70 border-amber-300 text-[#12303f]'
              : 'bg-slate-950/70 border-amber-400/30 text-amber-200'
          }`}
        >
          <Sparkles
            className={`w-4 h-4 flex-shrink-0 mt-1 ${
              isLightMode ? 'text-[#b8430a]' : 'text-amber-400'
            }`}
            aria-hidden="true"
          />
          <span>
            <TextoConversa texto={beat.principio} />
          </span>
        </div>
      )}
    </section>
  );
}
