import React, { useEffect, useRef, useState } from 'react';
import { Calculator, MessageCircle, ShieldAlert } from 'lucide-react';
import { CONTATO } from '../../data/contato';
import { mediaPorAparelho } from '../../utils/porAparelho';
import SomadorCapacidade from './SomadorCapacidade';

export default function RoiCalculatorSection() {
  const [machines, setMachines] = useState(12);
  const [monthlyBill, setMonthlyBill] = useState(8500);

  // Cálculos de engenharia térmica e ROI
  // Climatização representa em média 45% a 60% da fatura elétrica corporativa
  // Descalibração e falta de manutenção geram entre 20% e 35% de ineficiência nesse montante
  const hvacPortion = monthlyBill * 0.55;
  const estimatedMonthlyWaste = hvacPortion * 0.28;
  const estimatedAnnualWaste = estimatedMonthlyWaste * 12;

  // PMOC: a Lei 13.589/2018 e a Portaria 3.523/GM se aplicam quando a capacidade de refrigeração SOMADA do
  // edifício chega a 60.000 BTU/h (5 TR). O número de aparelhos e o valor da conta não decidem isso, por isso a
  // calculadora pergunta a capacidade. Sem essa informação, ela não afirma que o PMOC é obrigatório.
  const [capacidade, setCapacidade] = useState('desconhecida'); // 'desconhecida' | 'abaixo' | 'acima'
  const isPmocMandatory = capacidade === 'acima';

  // Somador de capacidade (para quem responde "Não sei"). Fica montado mesmo fechado, para não perder o que foi digitado.
  const [somadorAberto, setSomadorAberto] = useState(false);
  const vereditoRef = useRef(null);
  const somadorWrapRef = useRef(null);

  const alternarSomador = () => {
    setSomadorAberto((abertoAtual) => {
      const proximo = !abertoAtual;
      if (proximo) {
        requestAnimationFrame(() => {
          const reduzido =
            typeof window !== 'undefined' &&
            window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
          somadorWrapRef.current?.scrollIntoView({
            behavior: reduzido ? 'auto' : 'smooth',
            block: 'nearest',
          });
        });
      }
      return proximo;
    });
  };

  const aoUsarSoma = (resultado) => {
    setCapacidade(resultado);
    setSomadorAberto(false);
    // O foco vai para o veredito (não pode cair no <body> quando o painel fecha).
    requestAnimationFrame(() => vereditoRef.current?.focus());
  };

  // Resumo falado pelo leitor de tela, só depois de 500 ms sem mexer nos controles.
  const [resumoFalado, setResumoFalado] = useState('');
  const montadoRef = useRef(false);
  useEffect(() => {
    if (!montadoRef.current) {
      montadoRef.current = true;
      return undefined;
    }
    const t = setTimeout(() => {
      const anual = estimatedAnnualWaste.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL',
        maximumFractionDigits: 0,
      });
      const mensal = estimatedMonthlyWaste.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL',
        maximumFractionDigits: 0,
      });
      const media = mediaPorAparelho(estimatedMonthlyWaste, machines).toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL',
        maximumFractionDigits: 0,
      });
      setResumoFalado(`Desperdício estimado de ${anual} por ano, ${mensal} por mês, média de ${media} por aparelho.`);
    }, 500);
    return () => clearTimeout(t);
  }, [estimatedAnnualWaste, estimatedMonthlyWaste, machines]);

  const handleSendToWhatsApp = () => {
    const formattedWaste = estimatedAnnualWaste.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      maximumFractionDigits: 0,
    });
    const formattedBill = monthlyBill.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      maximumFractionDigits: 0,
    });

    const msg = encodeURIComponent(
      `Olá Engenharia Simon! Fiz uma simulação na Calculadora de Eficiência do site:\n` +
        `• Aparelhos instalados: ${machines} unidades\n` +
        `• Conta mensal média: ${formattedBill}\n` +
        `• Desperdício anual calculado: ${formattedWaste}/ano\n` +
        `• Capacidade de refrigeração somada: ${
          capacidade === 'acima'
            ? 'a partir de 60.000 BTU/h (5 TR)'
            : capacidade === 'abaixo'
              ? 'abaixo de 60.000 BTU/h'
              : 'não informada'
        }\n\n` +
        `Gostaria de agendar uma auditoria técnica preliminar para a minha empresa.`
    );

    window.open(`https://wa.me/${CONTATO.whatsappNumero}?text=${msg}`, '_blank');
  };

  const reais = (v) =>
    v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
  const mediaMensalPorAparelho = mediaPorAparelho(estimatedMonthlyWaste, machines);

  return (
    <section
      id="calculadora"
      className="tema-laudo secao-laudo secao-laudo--papel"
      aria-labelledby="calculadora-titulo"
    >
      <div className="miolo">
        <p className="eyebrow-laudo">Simulador de custo operacional</p>
        <h2 id="calculadora-titulo" className="mt-3 text-3xl sm:text-4xl text-tinta max-w-[40rem]">
          Quanto sua empresa pode estar perdendo por mês
        </h2>
        <p className="texto-corrido mt-4 text-lg text-aco-escuro">
          Ajuste os dois valores para ver uma estimativa de desperdício e se o seu edifício precisa de PMOC.
        </p>

        {/* Resumo compacto visível no celular para acompanhar a conta em tempo real enquanto arrasta os controles */}
        <div className="mt-6 lg:hidden rounded-xl bg-tinta-painel text-white px-4 py-3.5 border border-white/10 flex items-center justify-between gap-4 shadow-md">
          <div>
            <p className="text-xs text-slate-300">Desperdício estimado/ano</p>
            <p className="valor-medido text-2xl font-semibold text-ciano-instrumento leading-tight">
              {reais(estimatedAnnualWaste)}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-slate-300">Por mês</p>
            <p className="valor-medido text-base font-semibold text-white">{reais(estimatedMonthlyWaste)}</p>
          </div>
        </div>

        <div className="mt-8 lg:mt-10 grid gap-8 lg:grid-cols-[1.18fr_0.82fr] items-start">
          <div className="cartao-laudo p-6 sm:p-7 space-y-8">
            <div>
              <div className="flex items-baseline justify-between gap-4">
                <label htmlFor="machines-slider" className="font-semibold text-tinta">
                  Quantidade de aparelhos
                </label>
                <output
                  htmlFor="machines-slider"
                  className="valor-medido text-xl font-semibold text-refrigerante-escuro whitespace-nowrap shrink-0"
                >
                  {machines} {machines === 1 ? 'máquina' : 'máquinas'}
                </output>
              </div>
              <input
                id="machines-slider"
                type="range"
                min="2"
                max="80"
                step="1"
                value={machines}
                onChange={(e) => setMachines(Number(e.target.value))}
                className="mt-3 w-full accent-refrigerante-escuro cursor-pointer"
              />
              <div className="mt-1 flex justify-between text-xs sm:text-sm text-aco-escuro">
                <span>2</span>
                <span>40</span>
                <span>80 ou mais</span>
              </div>
            </div>

            <div className="pt-6 border-t border-filete">
              <div className="flex items-baseline justify-between gap-4">
                <label htmlFor="bill-slider" className="font-semibold text-tinta">
                  Conta de energia da empresa, por mês
                </label>
                <output
                  htmlFor="bill-slider"
                  className="valor-medido text-xl font-semibold text-refrigerante-escuro whitespace-nowrap shrink-0"
                >
                  {reais(monthlyBill)}
                </output>
              </div>
              <input
                id="bill-slider"
                type="range"
                min="1500"
                max="80000"
                step="500"
                value={monthlyBill}
                onChange={(e) => setMonthlyBill(Number(e.target.value))}
                className="mt-3 w-full accent-refrigerante-escuro cursor-pointer"
              />
              <div className="mt-1 flex justify-between text-xs sm:text-sm text-aco-escuro">
                <span>R$ 1.500</span>
                <span>R$ 40.000</span>
                <span>R$ 80.000 ou mais</span>
              </div>
            </div>

            <fieldset className="pt-6 border-t border-filete">
              <legend className="font-semibold text-tinta">Capacidade de refrigeração somada do edifício</legend>
              <p className="mt-1 text-sm text-aco-escuro">
                O PMOC é obrigatório a partir de 60.000 BTU/h (5 TR) somados. A capacidade está na placa dos
                equipamentos ou no projeto.
              </p>
              <div className="mt-3.5 flex flex-wrap gap-2">
                {[
                  ['desconhecida', 'Não sei'],
                  ['abaixo', 'Abaixo de 60.000 BTU/h'],
                  ['acima', '60.000 BTU/h ou mais'],
                ].map(([valor, rotulo]) => (
                  <label
                    key={valor}
                    className={`cursor-pointer inline-flex min-h-[2.75rem] items-center rounded-md border px-3.5 py-2 text-sm font-medium transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-refrigerante-escuro ${
                      capacidade === valor
                        ? 'bg-tinta text-white border-tinta shadow-xs'
                        : 'bg-papel text-tinta border-filete hover:border-aco hover:bg-laudo'
                    }`}
                  >
                    <input
                      type="radio"
                      name="capacidade-pmoc"
                      value={valor}
                      checked={capacidade === valor}
                      onChange={() => setCapacidade(valor)}
                      className="sr-only"
                    />
                    {rotulo}
                  </label>
                ))}
              </div>

              <button
                type="button"
                onClick={alternarSomador}
                aria-expanded={somadorAberto}
                aria-controls="somador-capacidade"
                className="mt-3 inline-flex min-h-[2.75rem] items-center gap-2 text-sm text-refrigerante-escuro hover:text-tinta underline underline-offset-4 font-semibold cursor-pointer"
              >
                <Calculator className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{somadorAberto ? 'Fechar a soma dos aparelhos' : 'Não sei: somar os aparelhos do edifício'}</span>
              </button>
            </fieldset>

            <div ref={somadorWrapRef}>
              <SomadorCapacidade
                id="somador-capacidade"
                oculto={!somadorAberto}
                aoUsar={aoUsarSoma}
                aoFechar={() => setSomadorAberto(false)}
              />
            </div>

            <div
              ref={vereditoRef}
              tabIndex={-1}
              role="status"
              className={`rounded-lg border p-4 border-l-4 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-refrigerante-escuro ${
                isPmocMandatory
                  ? 'border-alerta/30 border-l-alerta bg-orange-50/40'
                  : 'border-filete border-l-aco bg-papel/70'
              }`}
            >
              <p
                className={`font-semibold flex items-center gap-2 ${
                  isPmocMandatory ? 'text-alerta-escuro' : 'text-tinta'
                }`}
              >
                {isPmocMandatory && <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />}
                <span>
                  {capacidade === 'acima' && 'PMOC obrigatório pela Lei 13.589/2018'}
                  {capacidade === 'abaixo' && 'Abaixo do limite legal, a manutenção preventiva continua recomendada'}
                  {capacidade === 'desconhecida' && 'Confira se o seu edifício precisa de PMOC'}
                </span>
              </p>
              <p className="mt-1.5 text-sm text-aco-escuro leading-relaxed">
                {capacidade === 'acima' &&
                  'Sem PMOC assinado por engenheiro habilitado, a empresa fica sujeita a multas sanitárias, que podem chegar a R$ 1,5 milhão.'}
                {capacidade === 'abaixo' &&
                  'Em ambientes menores, uma rotina técnica calibrada dá mais vida útil ao equipamento e ajuda a economizar energia.'}
                {capacidade === 'desconhecida' &&
                  'A obrigação depende da capacidade de refrigeração somada, e não do número de aparelhos nem do valor da conta. Informe acima ou peça uma avaliação.'}
              </p>
            </div>
          </div>

          <aside className="bg-tinta-painel text-white rounded-xl p-6 sm:p-7 border border-white/10 shadow-[0_20px_50px_-24px_rgba(10,29,39,0.65)] lg:sticky lg:top-32">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-ciano-instrumento">
              Estimativa preliminar
            </p>
            <p className="mt-2 text-sm text-slate-300">Desperdício estimado, por ano</p>
            <p className="valor-medido mt-1 text-4xl sm:text-[2.75rem] font-semibold text-white leading-none">
              {reais(estimatedAnnualWaste)}
            </p>

            <div className="mt-5 grid grid-cols-2 gap-3 pt-5 border-t border-white/15">
              <div className="rounded-lg bg-white/[0.06] border border-white/10 p-3">
                <span className="block text-xs text-slate-300">Por mês</span>
                <strong className="valor-medido mt-1 block text-lg font-semibold text-ciano-instrumento">
                  {reais(estimatedMonthlyWaste)}
                </strong>
              </div>
              <div className="rounded-lg bg-white/[0.06] border border-white/10 p-3">
                <span className="block text-xs text-slate-300">Por aparelho/mês</span>
                <strong className="valor-medido mt-1 block text-lg font-semibold text-white">
                  {reais(mediaMensalPorAparelho)}
                </strong>
              </div>
            </div>

            <p className="mt-5 text-xs sm:text-sm text-slate-300 leading-relaxed">
              Estimativa por proporção, sem visita técnica. Considera que a climatização responde por cerca de 55% da
              conta e que 28% desse valor se perde por falta de ajuste. O valor real só sai da medição no local.
            </p>

            <p role="status" className="sr-only">
              {resumoFalado}
            </p>

            <button
              onClick={handleSendToWhatsApp}
              type="button"
              className="mt-6 w-full btn-laudo-claro cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 text-refrigerante-escuro shrink-0" aria-hidden="true" />
              <span>Enviar esta simulação pelo WhatsApp</span>
            </button>
          </aside>
        </div>
      </div>
    </section>
  );
}
