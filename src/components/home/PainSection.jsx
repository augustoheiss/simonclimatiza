import React from 'react';
import { Flame, ShieldAlert, Zap } from 'lucide-react';

const RISCOS = [
  {
    numero: '01',
    icone: Zap,
    titulo: 'Conta de energia mais alta',
    corpo:
      'Máquinas subdimensionadas ou com trocadores obstruídos trabalham em esforço contínuo. O consumo de energia sobe todos os meses.',
    destaque: 'Esforço contínuo no compressor',
  },
  {
    numero: '02',
    icone: ShieldAlert,
    titulo: 'Multa por falta de PMOC',
    corpo:
      'O Plano de Manutenção, Operação e Controle assinado por engenheiro mecânico é exigido pela Lei 13.589/2018. A vistoria sanitária pode aplicar multas de até R$ 1.500.000,00 e abrir processos por insalubridade.',
    destaque: 'Até R$ 1.500.000,00 (Lei 13.589)',
  },
  {
    numero: '03',
    icone: Flame,
    titulo: 'Quebra no pior momento',
    corpo:
      'Vácuo mal feito e falta de teste de estanqueidade com nitrogênio deixam umidade no circuito. Ela danifica compressores caros, em geral nos dias mais quentes do ano.',
    destaque: 'Parada crítica no pico de verão',
  },
];

export default function PainSection({ sectionRef }) {
  return (
    <section
      ref={sectionRef}
      id="risco"
      className="tema-laudo secao-laudo secao-laudo--branca"
      aria-labelledby="risco-titulo"
      style={{ borderTop: 0 }}
    >
      <div className="miolo">
        <p className="eyebrow-laudo eyebrow-laudo--alerta">Diagnóstico de risco operacional</p>
        <h2 id="risco-titulo" className="mt-3 text-3xl sm:text-4xl text-tinta max-w-[40rem]">
          O que a manutenção feita sem padrão custa
        </h2>
        <p className="texto-corrido mt-4 text-lg text-aco-escuro">
          Máquinas fora de ajuste gastam mais energia e deixam a empresa exposta a risco jurídico. Três pontos aparecem
          com mais frequência.
        </p>

        <dl className="mt-10 grid gap-6 md:grid-cols-3">
          {RISCOS.map((r) => {
            const Icone = r.icone;
            return (
              <div
                key={r.titulo}
                className="cartao-laudo cartao-laudo-interativo border-t-[3px] border-t-alerta p-6 flex flex-col justify-between gap-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="valor-medido text-xs font-semibold tracking-wider text-alerta-escuro">
                      RISCO {r.numero}
                    </span>
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-papel border border-filete text-alerta-escuro">
                      <Icone className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                  <dt className="mt-4 font-serif-laudo text-xl font-semibold text-tinta">{r.titulo}</dt>
                  <dd className="mt-2.5 text-[0.95rem] text-aco-escuro leading-relaxed">{r.corpo}</dd>
                </div>
                <p className="pt-3.5 border-t border-filete valor-medido text-xs font-semibold text-tinta">
                  {r.destaque}
                </p>
              </div>
            );
          })}
        </dl>

        <div className="mt-10 rounded-xl border border-filete border-l-4 border-l-tinta bg-papel px-6 py-5 max-w-4xl">
          <p className="text-base sm:text-lg text-tinta leading-relaxed">
            Muita gente acredita que manutenção é lavar filtros e completar gás. Intervenção sem medição tira o sistema
            do ponto de projeto. Um compressor queimado ou uma máquina parada no verão custa muito mais que a manutenção
            preventiva.
          </p>
        </div>
      </div>
    </section>
  );
}
