import React, { Suspense, lazy, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileText, MessageCircle, ShieldAlert } from 'lucide-react';
import LeituraCampo from './LeituraCampo';
import { linkWhatsApp } from '../../data/contato';

// O laudo carrega sob demanda: quem não abre não baixa. `precarregarLaudo` é chamado ao passar o mouse ou
// focar no botão, para o clique não esperar o pacote chegar.
let moduloLaudoPromise = null;
let moduloLaudoPronto = false;

const precarregarLaudo = () => {
  if (!moduloLaudoPromise) {
    moduloLaudoPromise = import('./LaudoExemplo')
      .then((mod) => {
        moduloLaudoPronto = true;
        return mod;
      })
      .catch((erro) => {
        moduloLaudoPromise = null;
        moduloLaudoPronto = false;
        throw erro;
      });
  }
  return moduloLaudoPromise;
};

const iniciarPrecarregamento = () => {
  precarregarLaudo().catch(() => {});
};

const LaudoExemplo = lazy(precarregarLaudo);

// Credenciais verificáveis no acervo técnico da Simon (zero métricas inventadas).
const CREDENCIAIS_CAMPO = [
  {
    valor: '21 anos',
    rotulo: 'Engenharia em campo e docência técnica no SENAI',
    cor: 'text-ciano-instrumento',
  },
  {
    valor: '< 500 µm',
    rotulo: 'Vácuo profundo aferido em Testo 552i com teste de retenção',
    cor: 'text-alerta-claro',
  },
  {
    valor: 'Lei 13.589',
    rotulo: 'PMOC digital auditável e ART de engenheiro mecânico',
    cor: 'text-emerald-300',
  },
  {
    valor: 'VRF · Chillers',
    rotulo: 'Câmaras frias, Split Inverter e diagnóstico por telemetria',
    cor: 'text-white',
  },
];

// Hero da Home. `onScrollToPain` é mantido porque Home.jsx passa essa propriedade.
export default function HeroSection({ onScrollToPain }) {
  const [laudoAberto, setLaudoAberto] = useState(false);
  const [laudoPedido, setLaudoPedido] = useState(false);
  const [carregandoLaudo, setCarregandoLaudo] = useState(false);
  const botaoLaudoRef = useRef(null);

  const abrirLaudo = () => {
    setLaudoPedido(true);
    setLaudoAberto(true);
    if (!moduloLaudoPronto) {
      setCarregandoLaudo(true);
      precarregarLaudo()
        .catch(() => {})
        .finally(() => {
          setCarregandoLaudo(false);
        });
    }
  };

  return (
    <section className="tema-laudo bg-papel fundo-grade-tecnica" aria-labelledby="hero-titulo">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-10 lg:pt-10 lg:pb-10 grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12 items-start">
        <div>
          <p className="eyebrow-laudo">Engenharia Térmica Corporativa &amp; Industrial · São Paulo</p>

          <h1
            id="hero-titulo"
            className="mt-4 text-4xl sm:text-5xl lg:text-[3.35rem] leading-[1.08] tracking-[-0.02em] text-tinta"
          >
            Manutenção e PMOC que você consegue auditar.
          </h1>

          <p className="mt-5 text-lg text-aco-escuro max-w-[34rem] leading-relaxed">
            Cuidamos de sistemas VRF, chillers e câmaras frias de edifícios corporativos e indústrias em São Paulo.
            Cada serviço termina com laudo, medições registradas e ART do engenheiro responsável.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <a
              href={linkWhatsApp('Olá! Gostaria de pedir um diagnóstico técnico.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-laudo-primario"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Pedir diagnóstico pelo WhatsApp</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
            <Link to="/contato" className="btn-laudo-secundario">
              Enviar pelo formulário
            </Link>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              ref={botaoLaudoRef}
              type="button"
              onClick={abrirLaudo}
              onPointerEnter={iniciarPrecarregamento}
              onFocus={iniciarPrecarregamento}
              aria-haspopup="dialog"
              aria-busy={carregandoLaudo || undefined}
              className="inline-flex min-h-[2.75rem] items-center gap-2 rounded-md border border-refrigerante-escuro/30 bg-laudo hover:border-refrigerante-escuro hover:bg-papel px-3.5 py-2 text-sm text-refrigerante-escuro hover:text-tinta font-semibold transition-colors cursor-pointer"
            >
              <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{carregandoLaudo ? 'Abrindo…' : 'Ver exemplo de laudo'}</span>
            </button>
            {onScrollToPain && (
              <button
                type="button"
                onClick={onScrollToPain}
                className="inline-flex min-h-[2.75rem] items-center px-1 text-sm text-refrigerante-escuro hover:text-tinta underline underline-offset-4 font-semibold cursor-pointer"
              >
                Ver o risco de multa sem PMOC
              </button>
            )}
          </div>

          <div className="mt-6 max-w-[34rem] rounded-lg border border-filete border-l-4 border-l-alerta bg-laudo/90 px-4 py-3 flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-alerta-escuro shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-sm text-aco-escuro leading-relaxed">
              O PMOC é exigido pela <strong className="text-tinta font-semibold">Lei 13.589/2018</strong> em edifícios
              climatizados de uso coletivo. A multa por descumprimento pode chegar a{' '}
              <strong className="valor-medido text-alerta-escuro font-semibold">R$ 1.500.000,00</strong>.
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <LeituraCampo />
          <figure className="cartao-laudo p-2.5">
            <img
              src="/images/prova-vacuo-balanca.webp"
              alt="Cilindro de R410A sobre a balança digital marcando 10,820 kg, ao lado do manifold com os manômetros"
              width="900"
              height="340"
              loading="eager"
              fetchPriority="high"
              className="w-full h-auto rounded-md border border-filete"
            />
            <figcaption className="mt-2 px-1 text-xs sm:text-sm text-aco-escuro leading-snug">
              Foto do mesmo serviço: carga de <span className="valor-medido font-semibold text-tinta">10,820 kg</span>{' '}
              de R410A medida na balança, com o manifold conectado.
            </figcaption>
          </figure>
        </div>
      </div>

      {/* Faixa escura de ancoragem institucional e credenciais verificáveis */}
      <div className="bg-tinta-painel text-white border-y border-white/10 fundo-grade-escura">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 lg:py-6">
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-6">
            {CREDENCIAIS_CAMPO.map((item) => (
              <div key={item.valor} className="border-l-2 border-white/15 pl-4">
                <dt className={`valor-medido text-2xl sm:text-[1.75rem] font-semibold leading-tight ${item.cor}`}>
                  {item.valor}
                </dt>
                <dd className="mt-1.5 text-xs sm:text-sm text-slate-200 leading-snug">{item.rotulo}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Só monta depois do primeiro pedido; depois disso fica montado e o <dialog> abre e fecha por `aberto`. */}
      {laudoPedido && (
        <Suspense fallback={null}>
          <LaudoExemplo
            aberto={laudoAberto}
            aoFechar={() => setLaudoAberto(false)}
            retornoFocoRef={botaoLaudoRef}
          />
        </Suspense>
      )}
    </section>
  );
}
