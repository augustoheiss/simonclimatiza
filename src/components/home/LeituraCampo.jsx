import React, { useState } from 'react';
import { Activity, Gauge } from 'lucide-react';
import { LEITURAS_CAMPO } from '../../data/leituraCampo';

const ROTULOS_CURTOS = {
  chiller: 'Chiller',
  vacuo: 'Vácuo & Carga',
};

// Painel do hero: mostra leituras reais de instrumento registradas em campo pela equipe Simon.
// Os valores "assentam" uma única vez (CSS em index.css). Com prefers-reduced-motion a animação não roda.
export default function LeituraCampo() {
  const [indice, setIndice] = useState(0);
  const leitura = LEITURAS_CAMPO[indice];

  return (
    <figure className="cartao-laudo overflow-hidden">
      <div className="bg-tinta-painel text-white px-5 py-3.5 flex items-center justify-between gap-3 border-b border-white/10">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-white/10 text-ciano-instrumento shrink-0">
            {leitura.id === 'chiller' ? (
              <Activity className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Gauge className="w-4 h-4" aria-hidden="true" />
            )}
          </span>
          <div className="min-w-0">
            <figcaption className="font-serif-laudo text-[1.0625rem] font-semibold text-white leading-tight truncate">
              {leitura.titulo}
            </figcaption>
            <p className="text-xs text-slate-300 mt-0.5 truncate">{leitura.instrumento}</p>
          </div>
        </div>
        <span className="shrink-0 text-xs font-semibold text-alerta-claro bg-white/10 border border-alerta-claro/35 rounded px-2.5 py-1">
          Leitura real de campo
        </span>
      </div>

      <dl key={leitura.id} className="divide-y divide-filete bg-laudo">
        {leitura.linhas.map((linha, i) => (
          <div
            key={linha.rotulo}
            className="leitura-linha flex items-baseline justify-between gap-4 px-5 py-2.5"
            style={{ '--atraso': `${i * 110}ms` }}
          >
            <dt className="text-sm text-aco-escuro">{linha.rotulo}</dt>
            <dd className="text-right shrink-0">
              <span className="valor-medido text-[1.45rem] font-semibold text-tinta">{linha.valor}</span>
              <span className="text-xs font-medium text-aco-escuro ml-1.5">{linha.unidade}</span>
              {linha.nota && (
                <span className="block text-xs font-medium text-refrigerante-escuro mt-0.5">{linha.nota}</span>
              )}
            </dd>
          </div>
        ))}
      </dl>

      <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-2.5 bg-papel border-t border-filete">
        <p className="text-xs text-aco-escuro">Registrado em campo pela equipe Simon.</p>
        <div className="inline-flex items-center gap-1.5" role="group" aria-label="Escolher leitura">
          {LEITURAS_CAMPO.map((l, i) => (
            <button
              key={l.id}
              type="button"
              onClick={() => setIndice(i)}
              aria-pressed={i === indice}
              aria-label={l.titulo}
              className={`min-h-[2.75rem] px-3 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                i === indice
                  ? 'bg-tinta text-white shadow-xs'
                  : 'bg-laudo text-aco-escuro border border-filete hover:border-aco hover:text-tinta'
              }`}
            >
              {ROTULOS_CURTOS[l.id] || l.titulo}
            </button>
          ))}
        </div>
      </div>
    </figure>
  );
}
