import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, X, ArrowRight } from 'lucide-react';
import { DEGUSTACAO_GRATIS } from '../../data/catalogoCursosMeta';

// Só entram aqui fatos que o acervo do projeto comprova (src/data/instagramSimonArchive.js
// e src/data/treinamentos.js). Nota de avaliação, selo "bestseller" e contagem de alunos foram
// removidos porque não há nenhuma fonte para eles.
const TEMAS = [
  'Mecânica dos fluidos e termodinâmica aplicadas à climatização',
  'Diagnóstico de códigos de erro e reparo de placas Inverter',
  'Comissionamento e carga térmica de sistemas VRF e VRV',
  'Gestão preventiva e emissão de PMOC conforme a Lei 13.589',
];

export default function AcademiaAuthoritySection() {
  const [respostaDesafio, setRespostaDesafio] = useState(null); // null | 'mito' | 'verdade'

  return (
    <section
      id="especialista"
      className="tema-laudo secao-laudo secao-laudo--papel"
      aria-labelledby="especialista-titulo"
    >
      <div className="miolo grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 items-start">
        <div>
          <h2 id="especialista-titulo" className="text-3xl sm:text-4xl text-tinta">
            Quem responde pelo serviço também ensina o ofício
          </h2>
          <p className="texto-corrido mt-4 text-lg text-aco-escuro">
            O responsável técnico da Simon tem 21 anos de campo e é instrutor de manutenção e instalação na formação de técnicos, incluindo atuação em laboratório didático do SENAI.
          </p>
          <p className="texto-corrido mt-4 text-aco-escuro">
            A mesma experiência vira cursos na Academia Simon, para quem quer aprender a fazer o serviço do jeito certo — com física prática, humor de bancada e laudo na mão.
          </p>

          <ul className="mt-6 space-y-2 text-tinta">
            {TEMAS.map((t) => (
              <li key={t} className="flex gap-3">
                <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-refrigerante-escuro" />
                <span>{t}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/academia"
              className="inline-flex items-center gap-2 rounded-md bg-refrigerante-escuro hover:bg-tinta text-white font-semibold px-6 py-3 transition-colors"
            >
              <span>Ver os cursos da Academia</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to={DEGUSTACAO_GRATIS.rotaUrl}
              className="inline-flex items-center rounded-md border border-aco-escuro/50 text-tinta hover:bg-laudo font-semibold px-5 py-3 transition-colors"
            >
              Testar Aula 01-01 grátis
            </Link>
          </div>
        </div>

        <div className="space-y-4">
          <aside className="bg-laudo border border-filete rounded-xl p-6">
            <p className="font-serif-laudo text-lg font-semibold text-tinta">Academia Simon</p>
            <dl className="mt-4 divide-y divide-filete">
              <div className="flex items-baseline justify-between py-3">
                <dt className="text-aco-escuro">Cursos</dt>
                <dd className="valor-medido text-2xl font-semibold text-tinta">5</dd>
              </div>
              <div className="flex items-baseline justify-between py-3">
                <dt className="text-aco-escuro">Roteiros interativos “Papo de Balcão”</dt>
                <dd className="valor-medido text-2xl font-semibold text-tinta">79</dd>
              </div>
              <div className="flex items-baseline justify-between py-3">
                <dt className="text-aco-escuro">Anos de experiência em campo</dt>
                <dd className="valor-medido text-2xl font-semibold text-tinta">21</dd>
              </div>
            </dl>
            <p className="mt-3 text-sm text-aco-escuro">
              Cursos de instalação, manutenção, VRF e TVR Pro, com certificado e validação pública.
            </p>
          </aside>

          {/* Mini-desafio interativo (amostra da didática da Academia na Home) */}
          <div className="bg-laudo border border-filete rounded-xl p-5">
            <span className="text-xs font-bold text-alerta-escuro block mb-1">
              Teste de balcão · 15 segundos
            </span>
            <p className="text-sm font-semibold text-tinta leading-snug">
              “Quanto mais potente for o ar-condicionado para a sala, melhor — ele gela rápido e descansa.”
            </p>

            <div className="mt-3 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setRespostaDesafio('mito')}
                aria-pressed={respostaDesafio === 'mito'}
                className={`py-2 px-3 rounded-lg border text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                  respostaDesafio === 'mito'
                    ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
                    : 'bg-papel hover:bg-white border-filete text-tinta'
                }`}
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
                <span>É mito</span>
              </button>
              <button
                type="button"
                onClick={() => setRespostaDesafio('verdade')}
                aria-pressed={respostaDesafio === 'verdade'}
                className={`py-2 px-3 rounded-lg border text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                  respostaDesafio === 'verdade'
                    ? 'bg-amber-50 border-amber-500 text-amber-950'
                    : 'bg-papel hover:bg-white border-filete text-tinta'
                }`}
              >
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>É verdade</span>
              </button>
            </div>

            {respostaDesafio && (
              <div
                aria-live="polite"
                className="mt-3 pt-3 border-t border-filete text-xs text-aco-escuro leading-relaxed space-y-2"
              >
                <p>
                  <strong className="text-tinta">
                    {respostaDesafio === 'mito'
                      ? 'Olho clínico! É mito.'
                      : 'Cuidado na escada! Na real, é mito.'}
                  </strong>{' '}
                  Máquina sobredimensionada derruba a temperatura rápido demais e desliga antes de tirar a umidade — resultado: sala úmida, mofo e <em>short-cycling</em> matando o compressor.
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
