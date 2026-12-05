import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock, Mail, MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
import { CONTATO } from '../data/contato';

// ─── Opções de serviço ─────────────────────────────────────────────────────────
// Os valores precisam coincidir com `rotuloContato` em src/data/servicos.js (pré-seleção vinda de /servicos).
const SERVICOS_OPCOES = [
  { value: '', label: 'Selecione um serviço' },
  { value: 'Sistemas VRF / VRV', label: 'Sistemas VRF / VRV' },
  { value: 'Chillers Industriais', label: 'Chillers Industriais' },
  { value: 'Câmaras Frias & Refrigeração', label: 'Câmaras Frias & Refrigeração' },
  { value: 'Sistemas Split e Inverter', label: 'Sistemas Split e Inverter' },
  { value: 'Manutenção HVAC & PMOC', label: 'Manutenção HVAC & PMOC' },
  { value: 'Reparo de Emergência', label: 'Reparo de Emergência' },
  { value: 'Outros', label: 'Outros' },
];

function servicoInicial(state) {
  const escolhido = state?.servicoSelecionado;
  return escolhido && SERVICOS_OPCOES.some((o) => o.value === escolhido) ? escolhido : '';
}

export default function Contato() {
  const location = useLocation();

  const [form, setForm] = useState({
    nome: '',
    email: '',
    telefone: '',
    mensagem: '',
  });

  const [servico, setServico] = useState(() => servicoInicial(location.state));
  const [estadoAnterior, setEstadoAnterior] = useState(location.state);
  if (location.state !== estadoAnterior) {
    setEstadoAnterior(location.state);
    const proximo = servicoInicial(location.state);
    if (proximo) setServico(proximo);
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleWhatsAppSubmit(e) {
    e.preventDefault();

    const texto = `Olá Simon! Meu nome é ${form.nome || '(não informado)'}.

📧 E-mail: ${form.email || '(não informado)'}
📱 Telefone: ${form.telefone || '(não informado)'}
🔧 Serviço de interesse: ${servico || '(não informado)'}

💬 Mensagem:
${form.mensagem || '(sem mensagem adicional)'}

Aguardo o retorno. Obrigado!`;

    const encoded = encodeURIComponent(texto);
    window.open(`https://wa.me/${CONTATO.whatsappNumero}?text=${encoded}`, '_blank');
  }

  const campo =
    'mt-1.5 w-full rounded-md border border-aco/55 bg-laudo px-3.5 py-2.5 text-tinta placeholder:text-aco-escuro/70 focus:outline-none focus:border-refrigerante-escuro focus:ring-2 focus:ring-refrigerante-escuro/25 transition-colors';

  return (
    <div className="tema-laudo bg-papel fundo-grade-tecnica">
      {/* Formulário e canais diretos já 100% acima da dobra (decisão D2: sem imagens sintéticas empurrando o lead) */}
      <section className="py-10 lg:py-14" aria-labelledby="contato-titulo">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid gap-10 lg:grid-cols-[0.92fr_1.08fr] items-start">
          <div>
            <p className="eyebrow-laudo">Atendimento direto com engenharia</p>
            <h1 id="contato-titulo" className="mt-3 text-4xl sm:text-[2.75rem] text-tinta leading-[1.08]">
              Fale com a equipe de engenharia
            </h1>
            <p className="texto-corrido mt-4 text-base sm:text-lg text-aco-escuro">
              Sistema novo, manutenção preventiva, PMOC ou emergência: informe os detalhes ao lado e a equipe técnica
              responde diretamente pelo WhatsApp.
            </p>

            <ul className="mt-6 space-y-2 text-sm text-tinta">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-refrigerante-escuro shrink-0" aria-hidden="true" />
                <span>Diagnóstico técnico especializado, com laudo e ART.</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-refrigerante-escuro shrink-0" aria-hidden="true" />
                <span>Orçamento detalhado e transparente, sem letras miúdas.</span>
              </li>
            </ul>

            <dl className="mt-7 cartao-laudo divide-y divide-filete overflow-hidden">
              <div className="p-4 sm:px-5 flex items-start gap-3.5">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-tinta-painel text-ciano-instrumento shrink-0 mt-0.5">
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-aco-escuro">
                    WhatsApp e telefone
                  </dt>
                  <dd className="mt-0.5">
                    <a
                      href={`https://wa.me/${CONTATO.whatsappNumero}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="valor-medido text-lg font-semibold text-refrigerante-escuro hover:text-tinta"
                    >
                      {CONTATO.whatsappExibicao}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="p-4 sm:px-5 flex items-start gap-3.5">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-papel border border-filete text-refrigerante-escuro shrink-0 mt-0.5">
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-aco-escuro">E-mail</dt>
                  <dd className="mt-0.5">
                    <a
                      href={`mailto:${CONTATO.email}`}
                      className="text-base font-semibold text-refrigerante-escuro hover:text-tinta break-all"
                    >
                      {CONTATO.email}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="p-4 sm:px-5 flex items-start gap-3.5">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-papel border border-filete text-refrigerante-escuro shrink-0 mt-0.5">
                  <Clock className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-aco-escuro">
                    Horário de atendimento
                  </dt>
                  <dd className="mt-1 text-sm text-tinta space-y-0.5">
                    <p>Corporativo: segunda a sexta, das 8h às 18h</p>
                    <p className="text-aco-escuro">Emergência 24h: sábados, domingos e feriados</p>
                  </dd>
                </div>
              </div>

              <div className="p-4 sm:px-5 flex items-start gap-3.5">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-papel border border-filete text-refrigerante-escuro shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-aco-escuro">Área de atuação</dt>
                  <dd className="mt-0.5 text-sm text-tinta">{CONTATO.areaAtuacao}</dd>
                </div>
              </div>
            </dl>

            <p className="mt-6 rounded-lg border border-filete border-l-4 border-l-refrigerante-escuro bg-laudo p-4 text-sm text-tinta leading-relaxed">
              <strong>Manutenção preventiva reduz o risco de paradas.</strong> Protocolos de redundância e
              acompanhamento periódico ajudam a evitar falhas graves e protegem o estoque e a operação.
            </p>
          </div>

          <div className="cartao-laudo border-t-[3px] border-t-refrigerante-escuro p-6 sm:p-8">
            <h2 className="text-2xl sm:text-3xl text-tinta">Envie sua solicitação</h2>
            <p className="mt-1.5 text-sm text-aco-escuro">
              Quanto mais detalhes você informar, mais precisa será a primeira conversa.
            </p>

            <form onSubmit={handleWhatsAppSubmit} className="mt-6 space-y-5">
              <div>
                <label htmlFor="contato-nome" className="text-sm font-semibold text-tinta">
                  Nome completo
                </label>
                <input
                  id="contato-nome"
                  type="text"
                  name="nome"
                  autoComplete="name"
                  value={form.nome}
                  onChange={handleChange}
                  placeholder="Ex.: João da Silva"
                  className={campo}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contato-email" className="text-sm font-semibold text-tinta">
                    E-mail profissional
                  </label>
                  <input
                    id="contato-email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="voce@empresa.com.br"
                    className={campo}
                  />
                </div>
                <div>
                  <label htmlFor="contato-telefone" className="text-sm font-semibold text-tinta">
                    Telefone ou WhatsApp
                  </label>
                  <input
                    id="contato-telefone"
                    type="tel"
                    name="telefone"
                    autoComplete="tel"
                    value={form.telefone}
                    onChange={handleChange}
                    placeholder="(11) 9 0000-0000"
                    className={campo}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contato-servico" className="text-sm font-semibold text-tinta">
                  Serviço de interesse
                </label>
                <select
                  id="contato-servico"
                  name="servico"
                  value={servico}
                  onChange={(e) => setServico(e.target.value)}
                  className={`${campo} cursor-pointer`}
                >
                  {SERVICOS_OPCOES.map(({ value, label }) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="contato-mensagem" className="text-sm font-semibold text-tinta">
                  Detalhes do projeto
                </label>
                <textarea
                  id="contato-mensagem"
                  name="mensagem"
                  value={form.mensagem}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Descreva o equipamento (VRF, chiller, câmara fria, split), a cidade e o problema ou projeto."
                  className={`${campo} resize-y`}
                />
              </div>

              <button type="submit" className="w-full btn-laudo-primario cursor-pointer">
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Enviar pelo WhatsApp</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>

              <p className="flex items-start gap-2 text-xs text-aco-escuro leading-relaxed">
                <ShieldCheck className="w-4 h-4 text-refrigerante-escuro shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Ao enviar, o WhatsApp abre com os dados que você preencheu. O site não guarda essas informações em
                  nenhum banco de dados.
                </span>
              </p>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
