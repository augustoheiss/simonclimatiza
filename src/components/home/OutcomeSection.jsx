import React from 'react';
import { FileCheck2, Gauge, ShieldCheck } from 'lucide-react';

const ENTREGAS = [
  {
    icone: Gauge,
    titulo: 'Consumo de energia sob controle',
    corpo:
      'A calibração preventiva leva o compressor para a faixa em que ele rende melhor. Menos consumo desnecessário reduz o custo mensal do contrato.',
    medida: 'ΔT · I · Pressão',
    legenda: 'cada ajuste conferido com instrumento e registrado',
  },
  {
    icone: FileCheck2,
    titulo: 'Documentação pronta para a fiscalização',
    corpo:
      'PMOC digital, laudos de qualidade do ar e ART em dia. Em uma vistoria sanitária, a empresa apresenta os documentos exigidos pela Lei 13.589.',
    medida: 'PMOC + ART',
    legenda: 'assinados por engenheiro responsável',
  },
  {
    icone: ShieldCheck,
    titulo: 'Ar limpo e equipamentos que duram mais',
    corpo:
      'Higienização técnica com produtos regulamentados pela Anvisa reduz ácaros e fungos. Manutenção preventiva também aumenta a vida útil dos equipamentos.',
    medida: 'Anvisa + Preventiva',
    legenda: 'protocolo sanitário e preservação de compressores',
  },
];

export default function OutcomeSection() {
  return (
    <section id="entrega" className="tema-laudo secao-laudo secao-laudo--papel" aria-labelledby="entrega-titulo">
      <div className="miolo">
        <p className="eyebrow-laudo">Padrão de entrega</p>
        <h2 id="entrega-titulo" className="mt-3 text-3xl sm:text-4xl text-tinta max-w-[40rem]">
          O que a Simon entrega ao final de cada serviço
        </h2>
        <p className="texto-corrido mt-4 text-lg text-aco-escuro">
          Quando a medição substitui o improviso, cada máquina passa a ser um ativo que dá para acompanhar.
        </p>

        <ul className="mt-10 space-y-4">
          {ENTREGAS.map((e) => {
            const Icone = e.icone;
            return (
              <li
                key={e.titulo}
                className="cartao-laudo cartao-laudo-interativo p-6 sm:p-7 grid gap-5 md:grid-cols-[1.35fr_0.65fr] md:items-center md:gap-10"
              >
                <div className="flex items-start gap-4">
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-papel border border-filete text-refrigerante-escuro shrink-0 mt-0.5">
                    <Icone className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-serif-laudo text-xl font-semibold text-tinta">{e.titulo}</h3>
                    <p className="mt-2 text-aco-escuro leading-relaxed texto-corrido">{e.corpo}</p>
                  </div>
                </div>
                <div className="md:text-right md:border-l md:border-filete md:pl-8 pt-4 md:pt-0 border-t md:border-t-0 border-filete">
                  <span className="valor-medido inline-block text-xl sm:text-2xl font-semibold text-refrigerante-escuro">
                    {e.medida}
                  </span>
                  <span className="mt-1 block text-sm text-aco-escuro">{e.legenda}</span>
                </div>
              </li>
            );
          })}
        </ul>

        <p className="mt-10 texto-corrido text-lg font-medium text-tinta border-l-4 border-refrigerante-escuro pl-5">
          A climatização deixou de ser eletrodoméstico e virou infraestrutura crítica do negócio. Com a engenharia
          certa, a manutenção deixa de ser só gasto e passa a gerar economia.
        </p>
      </div>
    </section>
  );
}
