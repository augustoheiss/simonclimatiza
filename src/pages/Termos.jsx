import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, FileText, Mail, Phone, ShieldCheck } from 'lucide-react';
import { CONTATO } from '../data/contato';

// ─── Constants (data fixa conforme diretriz LGPD — nunca usar new Date()) ──────
const NOME_PROFISSIONAL = 'Simon Climatização';
const EMAIL = CONTATO.email;
const WHATSAPP_DISPLAY = CONTATO.whatsappExibicao;
const WHATSAPP_NUMBER = CONTATO.whatsappNumero;
const DESCRICAO_SERVICO =
  'engenharia térmica, climatização corporativa e industrial, manutenção preditiva (PMOC) e compliance sanitário';
const DATA_ATUALIZACAO = '20 de outubro de 2026';

// ─── Section Component (h3 sob cada h2 de Parte 1 / Parte 2 para hierarquia semântica correta) ──
function LegalSection({ number, title, children }) {
  return (
    <section aria-labelledby={`termo-${number}`} className="border-t border-filete pt-6">
      <div className="flex items-baseline gap-3">
        <span className="valor-medido text-sm font-semibold text-refrigerante-escuro shrink-0" aria-hidden="true">
          {number}
        </span>
        <h3 id={`termo-${number}`} className="font-serif-laudo text-xl md:text-2xl font-semibold text-tinta">
          {title}
        </h3>
      </div>
      <div className="mt-4 text-tinta text-base leading-relaxed space-y-4 texto-corrido [&_strong]:text-tinta">
        {children}
      </div>
    </section>
  );
}

// ─── Main Component ─────────────────────────────────────────────────────────────
export default function Termos() {
  return (
    <div className="tema-laudo w-full bg-papel">
      <section className="pt-12 pb-10 px-4 sm:px-6 fundo-grade-tecnica border-b border-filete">
        <div className="max-w-4xl mx-auto">
          <Link
            to="/"
            id="termos-back-btn"
            className="inline-flex items-center gap-2 text-aco-escuro hover:text-tinta font-medium text-sm transition-colors duration-200 mb-6 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-200" aria-hidden="true" />
            Voltar para o Início
          </Link>

          <div className="text-left">
            <p className="eyebrow-laudo">Transparência &amp; Conformidade LGPD</p>
            <h1 className="mt-3 text-3xl md:text-5xl text-tinta mb-4">
              Termos de Uso e Política de Privacidade
            </h1>

            <p className="text-aco-escuro text-base max-w-2xl mb-4">
              Transparência e respeito à sua privacidade são pilares fundamentais da{' '}
              <strong className="text-tinta">{NOME_PROFISSIONAL}</strong>.
            </p>

            {/* Last updated badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-laudo border border-filete text-aco-escuro text-xs font-medium">
              <FileText className="w-3.5 h-3.5 text-refrigerante-escuro" aria-hidden="true" />
              Última atualização: {DATA_ATUALIZACAO}
            </div>
          </div>
        </div>
      </section>

      {/* INTRO — Welcome paragraph */}
      <section className="px-4 sm:px-6 pt-10 pb-8">
        <div className="max-w-4xl mx-auto">
          <div className="cartao-laudo p-6 md:p-8 flex items-start gap-4">
            <div className="w-11 h-11 bg-papel border border-filete rounded-lg flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-refrigerante-escuro" aria-hidden="true" />
            </div>
            <p className="text-tinta text-base leading-relaxed">
              Bem-vindo(a) ao site de <strong className="text-tinta">{NOME_PROFISSIONAL}</strong>.
              Ao acessar e utilizar esta página, você concorda com os Termos de Uso e a Política de
              Privacidade descritos abaixo. Caso não concorde com algum dos termos, pedimos que não
              utilize os serviços aqui oferecidos.
            </p>
          </div>
        </div>
      </section>

      {/* LEGAL CONTENT — Terms of Use + Privacy Policy */}
      <section className="px-4 sm:px-6 pb-20">
        <div className="max-w-4xl mx-auto cartao-laudo p-6 sm:p-10 space-y-8">
          {/* ── PART 1: TERMOS DE USO ── */}
          <div className="space-y-6">
            <h2 className="font-serif-laudo text-2xl md:text-3xl font-semibold text-tinta">
              Parte 1 — Termos de Uso
            </h2>

            <LegalSection number="1.1" title="Descrição dos Serviços">
              <p>
                Este site tem como objetivo apresentar e facilitar o contato para os serviços de{' '}
                <strong>{DESCRICAO_SERVICO}</strong>, oferecidos por{' '}
                <strong>{NOME_PROFISSIONAL}</strong>.
              </p>
            </LegalSection>

            <LegalSection number="1.2" title="Contato e Agendamentos">
              <p>
                Os contatos, orçamentos e agendamentos realizados através dos botões de redirecionamento
                deste site (como WhatsApp e E-mail) são de inteira responsabilidade do usuário e do
                profissional prestador do serviço. O site funciona apenas como um canal de vitrine e
                facilitação de comunicação.
              </p>
            </LegalSection>

            <LegalSection number="1.3" title="Isenção de Responsabilidade Técnica e Repositório Público">
              <p>
                A infraestrutura web, design e código-fonte front-end deste site foram desenvolvidos de forma
                terceirizada sob o padrão <strong>&ldquo;no estado em que se encontra&rdquo; (AS-IS)</strong>.
                O desenvolvedor responsável pela criação tecnológica não possui vínculos societários, não atua no
                atendimento aos clientes e não responde, solidária ou subsidiariamente (LGPD, Art. 42), pela prestação
                física dos serviços de engenharia térmica, emissão de laudos/ART, promessas comerciais ou pela gestão
                dos dados trocados diretamente com o profissional após o redirecionamento.
              </p>
              <p>
                Para fins de transparência arquitetural, auditoria e entrega contínua (CI/CD), o código-fonte estático
                da camada de apresentação pode estar hospedado em repositório público (GitHub), não existindo qualquer
                banco de dados oculto de clientes sob posse ou custódia do desenvolvedor. O Usuário e o Controlador
                concordam em manter o desenvolvedor de software indene (<strong>Hold Harmless</strong>)
                contra quaisquer demandas comerciais, trabalhistas, fiscais ou operacionais decorrentes das atividades
                da <strong>{NOME_PROFISSIONAL}</strong>.
              </p>
            </LegalSection>

            <LegalSection number="1.4" title="Academia HVAC & Treinamentos Técnicos Online">
              <p>
                Os cursos, vídeo-aulas, manuais e materiais didáticos disponibilizados na seção{' '}
                <strong>Academia Simon Climatiza</strong> possuem caráter{' '}
                <strong>estritamente educacional, pedagógico e informativo</strong>:
              </p>
              <ul className="space-y-2 mt-3 list-disc list-inside">
                <li>
                  <strong>Evolução Tecnológica e Desatualização de Manuais:</strong> A engenharia de climatização
                  (sistemas VRF/TVR, compressores inverter, gases refrigerantes e normas ABNT/ASHRAE) evolui
                  constantemente. Os materiais didáticos refletem o estado da técnica na data de sua produção. O
                  técnico ou aluno tem o dever indelegável de sempre consultar o manual técnico oficial atualizado do
                  fabricante do equipamento antes de qualquer diagnóstico ou intervenção física.
                </li>
                <li>
                  <strong>Isenção Total por Acidentes e Danos em Campo:</strong> A Simon Climatiza, seus instrutores e
                  o desenvolvedor da plataforma web ficam expressamente isentos de qualquer responsabilidade civil,
                  criminal ou indenizatória por acidentes de trabalho, choques elétricos, queimaduras químicas,
                  vazamento de fluidos refrigerantes, queima de placas eletrônicas ou danos patrimoniais decorrentes da
                  execução prática das técnicas demonstradas nos vídeos.
                </li>
                <li>
                  <strong>Segurança do Trabalho &amp; Normas Regulamentadoras (NRs):</strong> O aluno é o único
                  responsável pelo cumprimento das normas de segurança obrigatórias (como NR-10 para eletricidade e
                  NR-35 para trabalho em altura), pelo uso correto de Equipamentos de Proteção Individual (EPIs) e por
                  possuir habilitação técnica legal (CFT/CREA).
                </li>
                <li>
                  <strong>Natureza dos Certificados e Veracidade Cadastral:</strong> Os certificados emitidos pela
                  Academia (gerados localmente no navegador do aluno) atestam a participação e aproveitamento do curso
                  online livre, não equivalendo a registro de engenharia ou Anotação de Responsabilidade Técnica (ART).
                  O aluno é o único responsável pela veracidade do nome inserido na emissão e pelo compartilhamento
                  voluntário do QR Code/link de validação.
                </li>
              </ul>
            </LegalSection>

            <LegalSection number="1.5" title="Propriedade Intelectual e Reserva de Marca em Repositório Público">
              <p>
                Embora a estrutura técnica do código-fonte possa estar visível em plataforma pública de versionamento
                (GitHub),{' '}
                <strong>não é concedida qualquer licença de código aberto (open-source) ou autorização de uso</strong>{' '}
                sobre a marca <strong>{NOME_PROFISSIONAL}</strong>, logotipos, apostilas técnicas,
                roteiros da Academia HVAC, assinaturas institucionais, fotografias ou identidade visual. A clonagem,
                rateio pirata de aulas ou reprodução comercial não autorizada constitui violação de direitos autorais
                (Lei nº 9.610/1998) e concorrência desleal (Lei nº 9.279/1996).
              </p>
            </LegalSection>
          </div>

          <hr className="border-filete" />

          {/* ── PART 2: POLÍTICA DE PRIVACIDADE ── */}
          <div className="space-y-6">
            <div>
              <h2 className="font-serif-laudo text-2xl md:text-3xl font-semibold text-tinta">
                Parte 2 — Política de Privacidade (LGPD)
              </h2>
              <p className="mt-3 text-aco-escuro text-sm leading-relaxed">
                Em conformidade com a <strong className="text-tinta">Lei Geral de Proteção de Dados (Lei nº 13.709/2018)</strong>{' '}
                e o <strong className="text-tinta">Marco Civil da Internet (Lei nº 12.965/2014)</strong>, detalhamos
                como tratamos as suas informações:
              </p>
            </div>

            <LegalSection number="2.1" title="Coleta Mínima e Processamento Local (Client-Side)">
              <p>
                Adotamos o princípio da minimização de dados (LGPD, Art. 6º, III). As calculadoras de engenharia,
                o progresso de aulas da Academia e a geração de certificados em PDF funcionam{' '}
                <strong>exclusivamente na memória local do seu próprio navegador (Client-Side)</strong>.
                Quando você clica em nossos botões de contato (WhatsApp ou E-mail), os dados fornecidos voluntariamente
                por você (como seu nome, número de telefone e conteúdo da mensagem) são recebidos diretamente por{' '}
                <strong>{NOME_PROFISSIONAL}</strong>.
              </p>
              <p>
                Este site não possui bancos de dados ocultos em nuvem que capturam suas informações pessoais sem o seu
                consentimento.
              </p>
            </LegalSection>

            <LegalSection number="2.2" title="Finalidades e Bases Legais do Tratamento (LGPD, Art. 7º)">
              <p>
                O tratamento dos dados fornecidos voluntariamente fundamenta-se na execução de procedimentos
                preliminares e contrato (Art. 7º, V), cumprimento de obrigação legal/regulatória (Art. 7º, II) e
                legítimo interesse (Art. 7º, IX), sendo utilizados única e exclusivamente para:
              </p>
              <ul className="space-y-2 mt-3">
                {[
                  'Retornar o seu contato técnico e responder a dúvidas de engenharia;',
                  'Enviar orçamentos, propostas de PMOC e agendar vistorias técnicas;',
                  'Prestar o serviço de climatização ou treinamento contratado;',
                  'Enviar atualizações estritamente relacionadas ao serviço solicitado.',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-refrigerante-escuro shrink-0 mt-2.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </LegalSection>

            <LegalSection number="2.3" title="Compartilhamento de Informações">
              <p>
                Nós não vendemos, alugamos ou compartilhamos seus dados pessoais com corretores de dados (
                <em>data brokers</em>) ou terceiros para fins de marketing ou qualquer outra finalidade que não seja o
                cumprimento do serviço solicitado, exceto se exigido por lei ou determinação judicial.
              </p>
            </LegalSection>

            <LegalSection number="2.4" title="Armazenamento Técnico Local (LocalStorage) e Cookies">
              <p>
                Este site opera sob arquitetura limpa (<em>Zero-Tracking Publicitário</em>) e utiliza apenas recursos de
                armazenamento local do próprio navegador (
                <code className="valor-medido text-xs bg-papel border border-filete px-1.5 py-0.5 rounded">
                  localStorage
                </code>
                ) estritamente necessários para salvar o seu progresso nas aulas, notas de bancada e autenticação da
                estação de estudos da Academia HVAC. Nenhuma informação pessoal identificável é vendida ou extraída por
                rastreadores publicitários invasivos.
              </p>
            </LegalSection>

            <LegalSection number="2.5" title="Direitos do Titular dos Dados (LGPD, Arts. 18 e 19)">
              <p>
                Você tem o direito de solicitar gratuitamente, a qualquer momento (com prazo legal de resposta de até 15
                dias conforme Art. 19, II da LGPD):
              </p>
              <ul className="space-y-2 mt-3">
                {[
                  'A confirmação da existência de tratamento e acesso aos seus dados;',
                  'A correção de dados incompletos, inexatos ou desatualizados;',
                  'A anonimização, bloqueio ou exclusão dos seus dados dos nossos contatos comerciais;',
                  'A limpeza imediata do progresso local limpando os dados do navegador no seu dispositivo.',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-refrigerante-escuro shrink-0 mt-2.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </LegalSection>

            <LegalSection
              number="2.6"
              title="Proteção dos Dados Públicos do Controlador e Vedação a Scraping/Spam (Art. 7º, §§ 3º e 4º)"
            >
              <p>
                Os dados empresariais, técnicos e de identificação da <strong>{NOME_PROFISSIONAL}</strong> exibidos
                publicamente neste website e em seu repositório de código-fonte (incluindo nome comercial,
                telefones/WhatsApp, endereço de e-mail, imagens e materiais técnicos) foram tornados públicos{' '}
                <strong>
                  única e exclusivamente para a finalidade de permitir o contato comercial de clientes e alunos
                  interessados nos serviços descritos nesta página
                </strong>
                , nos termos do Art. 7º, §§ 3º e 4º da LGPD.
              </p>
              <p>
                Fica <strong>terminantemente proibida</strong> a coleta automatizada (<em>web scraping</em>,{' '}
                <em>crawling</em> ou mineração de repositório), inclusão não solicitada em listas de disparo em massa
                (spam, telemarketing robótico ou prospecção fria B2B), comercialização por <em>data brokers</em>,
                treinamento não autorizado de modelos de IA ou clonagem de identidade, sob pena de responsabilização
                civil, administrativa perante a ANPD e penal.
              </p>
              <p>
                <strong>Alerta Antifraude de Canal Oficial:</strong> Para sua segurança, a {NOME_PROFISSIONAL} atende
                exclusivamente pelos canais listados na seção 2.7 abaixo e nunca solicita senhas, códigos de verificação
                SMS/WhatsApp ou pagamentos para contas de terceiros desconhecidos.
              </p>
            </LegalSection>

            <LegalSection number="2.7" title="Contato do Controlador de Dados (DPO) e Foro">
              <p>
                Para exercer seus direitos ou tirar dúvidas sobre esta política, entre em contato diretamente com o
                responsável pelo tratamento dos dados:
              </p>

              <div className="mt-5 bg-papel border border-filete rounded-xl p-5 space-y-3.5">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-laudo border border-filete flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-4 h-4 text-refrigerante-escuro" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="block text-xs font-semibold text-aco-escuro">Responsável</span>
                    <span className="text-sm font-semibold text-tinta">{NOME_PROFISSIONAL}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-laudo border border-filete flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-refrigerante-escuro" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="block text-xs font-semibold text-aco-escuro">E-mail</span>
                    <a
                      href={`mailto:${EMAIL}`}
                      className="text-sm font-semibold text-refrigerante-escuro hover:text-tinta transition-colors"
                    >
                      {EMAIL}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-laudo border border-filete flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 text-refrigerante-escuro" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="block text-xs font-semibold text-aco-escuro">WhatsApp</span>
                    <a
                      href={`https://wa.me/${WHATSAPP_NUMBER}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="valor-medido text-sm font-semibold text-refrigerante-escuro hover:text-tinta transition-colors"
                    >
                      {WHATSAPP_DISPLAY}
                    </a>
                  </div>
                </div>
              </div>
            </LegalSection>
          </div>
        </div>

        {/* Bottom CTA — Voltar para o Início */}
        <div className="max-w-4xl mx-auto text-center mt-10">
          <Link to="/" id="termos-bottom-back-btn" className="btn-laudo-secundario">
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Voltar para o Início
          </Link>
        </div>
      </section>
    </div>
  );
}
