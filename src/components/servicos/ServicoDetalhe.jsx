import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Cpu, Settings, Snowflake, Thermometer, Wind, Zap } from 'lucide-react';
import ProvasGaleria from './ProvasGaleria';

const ICONES_SERVICO = {
  Cpu,
  Snowflake,
  Thermometer,
  Wind,
  Settings,
  Zap,
};

// Um serviço completo: o que é, como é feito, o que se espera e o que a Simon garante.
// `servico` vem de src/data/servicos.js.
export default function ServicoDetalhe({ servico }) {
  const Icone = ICONES_SERVICO[servico.icone] || Settings;

  return (
    <article
      id={servico.id}
      className="cartao-laudo border-t-[3px] border-t-tinta p-6 sm:p-8"
      aria-labelledby={`${servico.id}-titulo`}
    >
      <div className="grid gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:gap-12">
        <header>
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-tinta-painel text-ciano-instrumento shrink-0">
              <Icone className="w-4 h-4" aria-hidden="true" />
            </span>
            <span className="valor-medido text-xs font-semibold px-2.5 py-1 rounded bg-papel border border-filete text-tinta">
              {servico.codigo}
            </span>
            <span className="text-xs font-semibold text-refrigerante-escuro">{servico.tag}</span>
          </div>

          <h3 id={`${servico.id}-titulo`} className="mt-4 text-2xl sm:text-3xl text-tinta">
            {servico.title}
          </h3>
          <p className="texto-corrido mt-3 text-[0.95rem] text-aco-escuro leading-relaxed">{servico.description}</p>

          <Link
            to="/contato"
            state={{ servicoSelecionado: servico.rotuloContato }}
            className="mt-6 btn-laudo-primario"
          >
            <span>Pedir diagnóstico deste serviço</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </Link>
        </header>

        <div className="space-y-6">
          <section aria-label={`Como é feito: ${servico.title}`}>
            <p className="text-xs font-semibold uppercase tracking-wider text-refrigerante-escuro">
              Protocolo técnico de execução
            </p>
            <ol className="mt-3 space-y-2.5">
              {servico.protocolo.map((passo, idx) => (
                <li
                  key={passo}
                  className="flex items-start gap-3 rounded-lg bg-papel/75 border border-filete/80 px-3.5 py-2.5 text-[0.95rem] text-tinta leading-relaxed"
                >
                  <span className="valor-medido text-xs font-semibold text-refrigerante-escuro bg-laudo border border-filete rounded px-1.5 py-0.5 shrink-0 mt-0.5">
                    0{idx + 1}
                  </span>
                  <span>{passo}</span>
                </li>
              ))}
            </ol>
          </section>

          <dl className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg bg-papel border border-filete p-4">
              <dt className="text-xs font-semibold uppercase tracking-wider text-aco-escuro">O que se espera</dt>
              <dd className="mt-1.5 text-sm text-tinta leading-relaxed">{servico.resultado}</dd>
            </div>
            <div className="rounded-lg bg-papel border border-filete p-4">
              <dt className="text-xs font-semibold uppercase tracking-wider text-aco-escuro">Garantia</dt>
              <dd className="mt-1.5 text-sm text-tinta leading-relaxed">{servico.garantia}</dd>
            </div>
          </dl>

          <ProvasGaleria servicoRef={servico.id} />
        </div>
      </div>
    </article>
  );
}
