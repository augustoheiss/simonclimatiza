import React from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

// A coluna da direita descreve práticas, não concorrentes: nenhuma empresa é citada ou acusada.
const LINHAS = [
  {
    criterio: 'Vácuo',
    simon: 'Vácuo profundo (abaixo de 500 mícrons) com vacuômetro digital e teste de retenção.',
    pratica: 'Vácuo pelo tempo, sem medidor, ou purga com o próprio gás refrigerante, o que deixa umidade no circuito.',
  },
  {
    criterio: 'Estanqueidade',
    simon: 'Pressurização com nitrogênio e acompanhamento da perda de pressão.',
    pratica: 'Teste com espuma e sabão, que não detecta microvazamentos.',
  },
  {
    criterio: 'Responsabilidade legal do PMOC',
    simon: 'Engenheiro mecânico habilitado, com Anotação de Responsabilidade Técnica (ART).',
    pratica: 'Documento sem responsável técnico habilitado, sem validade perante a fiscalização sanitária.',
  },
  {
    criterio: 'Higienização',
    simon: 'Produtos regulamentados pela Anvisa e análises microbiológicas periódicas.',
    pratica: 'Limpeza superficial, que mantém fungos e bactérias nos dutos.',
  },
  {
    criterio: 'Diagnóstico',
    simon: 'Medição de superaquecimento e sub-resfriamento com manifold digital e termografia.',
    pratica: 'Completar gás sem medir, o que sobrecarrega o compressor.',
  },
];

export default function ComparisonTableSection() {
  return (
    <section
      id="comparativo"
      className="tema-laudo secao-laudo secao-laudo--papel"
      aria-labelledby="comparativo-titulo"
    >
      <div className="miolo">
        <p className="eyebrow-laudo">Critério técnico</p>
        <h2 id="comparativo-titulo" className="mt-3 text-3xl sm:text-4xl text-tinta max-w-[40rem]">
          O padrão Simon e a prática comum sem padrão
        </h2>
        <p className="texto-corrido mt-4 text-lg text-aco-escuro">
          A diferença está no que é medido e registrado em cada etapa do serviço.
        </p>

        {/* Mobile (< 768px): cards comparativos empilhados sem corte de palavras nem rolagem oculta */}
        <ul className="mt-8 space-y-4 md:hidden">
          {LINHAS.map((l) => (
            <li key={l.criterio} className="cartao-laudo overflow-hidden">
              <div className="px-4 py-3 bg-tinta-painel text-white">
                <h3 className="font-serif-laudo text-lg font-semibold text-white">{l.criterio}</h3>
              </div>
              <div className="p-4 space-y-3.5">
                <div className="rounded-lg bg-papel border border-refrigerante-escuro/30 border-l-4 border-l-refrigerante-escuro p-3.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-refrigerante-escuro flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Padrão Simon</span>
                  </p>
                  <p className="mt-1.5 text-sm text-tinta leading-relaxed">{l.simon}</p>
                </div>

                <div className="rounded-lg bg-laudo border border-filete p-3.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-aco-escuro flex items-center gap-1.5">
                    <AlertCircle className="w-4 h-4 shrink-0 text-alerta-escuro" aria-hidden="true" />
                    <span>Prática comum sem padrão</span>
                  </p>
                  <p className="mt-1.5 text-sm text-aco-escuro leading-relaxed">{l.pratica}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>

        {/* Desktop (>= 768px): tabela editorial com coluna Padrão Simon destacada */}
        <div className="hidden md:block mt-10 cartao-laudo overflow-hidden">
          <table className="w-full text-left border-collapse">
            <caption className="sr-only">
              Comparação entre o padrão de serviço da Simon e práticas comuns sem padrão
            </caption>
            <thead>
              <tr className="border-b border-filete">
                <th scope="col" className="py-4 px-6 text-xs font-semibold uppercase tracking-wider text-aco-escuro w-[22%] bg-papel/60">
                  Critério
                </th>
                <th
                  scope="col"
                  className="py-4 px-6 text-xs font-semibold uppercase tracking-wider text-white w-[41%] bg-tinta-painel"
                >
                  Padrão Simon
                </th>
                <th scope="col" className="py-4 px-6 text-xs font-semibold uppercase tracking-wider text-aco-escuro w-[37%] bg-papel/60">
                  Prática comum sem padrão
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-filete">
              {LINHAS.map((l) => (
                <tr key={l.criterio} className="align-top">
                  <th scope="row" className="py-5 px-6 font-serif-laudo text-lg font-semibold text-tinta bg-laudo">
                    {l.criterio}
                  </th>
                  <td className="py-5 px-6 text-tinta bg-[#f4f9fb] border-x border-filete">
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-refrigerante-escuro shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="leading-relaxed font-medium">{l.simon}</span>
                    </div>
                  </td>
                  <td className="py-5 px-6 text-aco-escuro bg-laudo leading-relaxed">{l.pratica}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
