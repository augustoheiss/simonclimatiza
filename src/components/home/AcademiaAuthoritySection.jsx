import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, CheckCircle2, Wrench, X } from 'lucide-react';
import { DEGUSTACAO_GRATIS } from '../../data/catalogoCursosMeta';

// Só entram aqui fatos que o acervo do projeto comprova (src/data/instagramSimonArchive.js
// e src/data/treinamentos.js). Nota de avaliação, selo "bestseller" e contagem de alunos
// ficam de fora porque não há nenhuma fonte para eles.
const TEMAS = [
  'Mecânica dos fluidos e termodinâmica aplicadas à climatização',
  'Diagnóstico de códigos de erro e reparo de placas Inverter',
  'Comissionamento e carga térmica de sistemas VRF e VRV',
  'Gestão preventiva e emissão de PMOC conforme a Lei 13.589',
];

const INSTRUMENTOS_CAMPO = [
  'Testo 552i (mícrons)',
  'Testo 557s (SH/SC)',
  'Testo 440 (QAI / CO₂)',
  'Daikin AC Monitoring',
  'LG LGMV (VRF)',
  'Supervisórios Trane & York',
];

export default function AcademiaAuthoritySection() {
  const [respostaDesafio, setRespostaDesafio] = useState(null); // null | 'mito' | 'verdade'

  return (
    <section
      id="especialista"
      className="tema-laudo secao-laudo secao-laudo--branca"
      aria-labelledby="especialista-titulo"
    >
      <div className="miolo grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14 items-start">
        <div>
          <p className="eyebrow-laudo">Autoridade técnica &amp; docência</p>
          <h2 id="especialista-titulo" className="mt-3 text-3xl sm:text-4xl text-tinta">
            Quem responde pelo serviço também ensina o ofício
          </h2>
          <p className="texto-corrido mt-4 text-lg text-aco-escuro">
            O responsável técnico da Simon tem <strong className="text-tinta font-semibold">21 anos de campo</strong> e
            é instrutor de manutenção e instalação na formação de técnicos, incluindo atuação em laboratório didático do
            SENAI.
          </p>
          <p className="texto-corrido mt-4 text-aco-escuro">
            A mesma experiência vira cursos na Academia Simon, para quem quer aprender a fazer o serviço do jeito certo —
            com física prática, humor de bancada e laudo na mão.
          </p>

          <ul className="mt-6 space-y-2.5 text-tinta">
            {TEMAS.map((t) => (
              <li key={t} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-refrigerante-escuro shrink-0 mt-0.5" aria-hidden="true" />
                <span>{t}</span>
              </li>
            ))}
          </ul>

          {/* Instrumentação real utilizada em campo (sem importar arquivo pesado do acervo) */}
          <div className="mt-7 pt-6 border-t border-filete">
            <p className="text-xs font-semibold uppercase tracking-wider text-aco-escuro flex items-center gap-1.5">
              <Wrench className="w-3.5 h-3.5 text-refrigerante-escuro" aria-hidden="true" />
              <span>Instrumentação e telemetria utilizadas em campo</span>
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {INSTRUMENTOS_CAMPO.map((inst) => (
                <li
                  key={inst}
                  className="valor-medido text-xs font-medium px-2.5 py-1.5 rounded-md bg-papel border border-filete text-tinta"
                >
                  {inst}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/academia" className="btn-laudo-primario">
              <span>Ver os cursos da Academia</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>
            <Link to={DEGUSTACAO_GRATIS.rotaUrl} className="btn-laudo-secundario">
              Testar Aula 01-01 grátis
            </Link>
          </div>
        </div>

        <div className="space-y-5">
          {/* Retrato editorial profissional de Simon Souza */}
          <figure className="cartao-laudo overflow-hidden">
            <img
              src="/images/simon-especialista.webp"
              alt="Simon Souza, especialista em engenharia térmica e instrutor de climatização, em casa de máquinas corporativa"
              width="960"
              height="720"
              loading="lazy"
              className="w-full h-72 sm:h-80 object-cover object-top"
            />
            <figcaption className="p-4 sm:p-5 bg-laudo border-t border-filete">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-serif-laudo text-lg font-semibold text-tinta leading-tight">Simon Souza</p>
                  <p className="text-xs text-aco-escuro mt-0.5">
                    Especialista em VRF, Chillers &amp; PMOC · Instrutor SENAI
                  </p>
                </div>
                <span className="valor-medido text-xs font-semibold px-2.5 py-1 rounded-md bg-papel border border-filete text-refrigerante-escuro">
                  21 anos em campo
                </span>
              </div>

              <dl className="mt-4 pt-4 border-t border-filete grid grid-cols-3 gap-3 text-center">
                <div className="rounded-lg bg-papel px-2 py-2.5">
                  <dd className="valor-medido text-xl font-semibold text-tinta">5</dd>
                  <dt className="text-xs text-aco-escuro mt-0.5">Cursos</dt>
                </div>
                <div className="rounded-lg bg-papel px-2 py-2.5">
                  <dd className="valor-medido text-xl font-semibold text-tinta">79</dd>
                  <dt className="text-xs text-aco-escuro mt-0.5">Roteiros</dt>
                </div>
                <div className="rounded-lg bg-papel px-2 py-2.5">
                  <dd className="valor-medido text-xl font-semibold text-tinta">21</dd>
                  <dt className="text-xs text-aco-escuro mt-0.5">Anos de obra</dt>
                </div>
              </dl>
            </figcaption>
          </figure>

          {/* Mini-desafio interativo (amostra da didática da Academia na Home) */}
          <div className="cartao-laudo p-5 bg-papel/60">
            <span className="valor-medido text-xs font-semibold text-alerta-escuro block mb-1.5">
              Teste de balcão · 15 segundos
            </span>
            <p className="text-sm font-semibold text-tinta leading-snug">
              “Quanto mais potente for o ar-condicionado para a sala, melhor — ele gela rápido e descansa.”
            </p>

            <div className="mt-3.5 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setRespostaDesafio('mito')}
                aria-pressed={respostaDesafio === 'mito'}
                className={`min-h-[2.75rem] py-2 px-3 rounded-lg border text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                  respostaDesafio === 'mito'
                    ? 'bg-emerald-50 border-emerald-600 text-emerald-950'
                    : 'bg-laudo hover:bg-papel border-filete text-tinta'
                }`}
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
                <span>É mito</span>
              </button>
              <button
                type="button"
                onClick={() => setRespostaDesafio('verdade')}
                aria-pressed={respostaDesafio === 'verdade'}
                className={`min-h-[2.75rem] py-2 px-3 rounded-lg border text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                  respostaDesafio === 'verdade'
                    ? 'bg-amber-50 border-amber-600 text-amber-950'
                    : 'bg-laudo hover:bg-papel border-filete text-tinta'
                }`}
              >
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>É verdade</span>
              </button>
            </div>

            {respostaDesafio && (
              <div
                aria-live="polite"
                className="mt-3.5 pt-3.5 border-t border-filete text-xs text-aco-escuro leading-relaxed space-y-2"
              >
                <p>
                  <strong className="text-tinta">
                    {respostaDesafio === 'mito'
                      ? 'Olho clínico! É mito.'
                      : 'Cuidado na escada! Na real, é mito.'}
                  </strong>{' '}
                  Máquina sobredimensionada derruba a temperatura rápido demais e desliga antes de tirar a umidade —
                  resultado: sala úmida, mofo e <em>short-cycling</em> matando o compressor.
                </p>
                <Link
                  to={DEGUSTACAO_GRATIS.rotaUrl}
                  className="inline-flex items-center gap-1 font-bold text-refrigerante-escuro hover:text-tinta"
                >
                  <span>Ver o resto dessa conversa na Aula 01-01 grátis</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
