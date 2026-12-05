// src/components/conversa/beats/BeatCauso.jsx
import React from 'react';
import Balao from '../Balao';
import { AlertOctagon } from 'lucide-react';

/**
 * BeatCauso — Momento "Causo de Obra" (o preço real do erro / Zé Gambiarra).
 * Suporta tema claro ("Laudo de Campo") e escuro ("Oficina Noturna").
 */
export default function BeatCauso({ beat, isLightMode = true, modoApresentacao = false }) {
  return (
    <section
      aria-label={`Causo de Obra: ${beat.titulo}`}
      className={`my-5 rounded-2xl border p-5 shadow-sm ${
        isLightMode
          ? 'border-amber-300 bg-gradient-to-br from-amber-50/70 via-white to-orange-50/40'
          : 'border-amber-500/35 bg-gradient-to-br from-slate-900 via-slate-900 to-amber-950/25 shadow-md'
      }`}
    >
      <div
        className={`flex items-center gap-2.5 mb-3 pb-2.5 border-b ${
          isLightMode ? 'border-amber-200' : 'border-amber-500/20'
        }`}
      >
        <div
          className={`w-8 h-8 rounded-lg border flex items-center justify-center flex-shrink-0 ${
            isLightMode
              ? 'bg-amber-100 border-amber-300'
              : 'bg-amber-500/15 border-amber-400/40'
          }`}
        >
          <AlertOctagon
            className={`w-4 h-4 ${isLightMode ? 'text-[#b8430a]' : 'text-amber-400'}`}
            aria-hidden="true"
          />
        </div>
        <div className="min-w-0">
          <span
            className={`block text-xs font-extrabold ${
              isLightMode ? 'text-[#b8430a]' : 'text-amber-300'
            }`}
          >
            Causo de obra &bull; O preço do atalho
          </span>
          <h4
            className={`font-serif-laudo font-bold ${
              modoApresentacao ? 'text-lg sm:text-xl' : 'text-sm sm:text-base'
            } ${isLightMode ? 'text-[#12303f]' : 'text-white'}`}
          >
            {beat.titulo}
          </h4>
        </div>
      </div>

      <div>
        {(beat.falas || []).map((fala, i) => (
          <Balao
            key={`${beat.id}-fala-${i}`}
            quem={fala.quem}
            emocao={fala.emocao}
            texto={fala.texto}
            fonte={fala.fonte || beat.fonte}
            compacto
            isLightMode={isLightMode}
            modoApresentacao={modoApresentacao}
          />
        ))}
      </div>
    </section>
  );
}
