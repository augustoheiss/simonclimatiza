import React from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { ArrowRight, QrCode, ShieldCheck } from 'lucide-react';

/**
 * Validar: página de conferência de certificado.
 *
 * ATENÇÃO: esta página NÃO consulta nenhum registro. Ela só mostra os dados que vieram no link
 * (cert, nome, curso, data). Quem monta o link na mão vê o mesmo resultado. Por isso o texto abaixo
 * não afirma "autêntico" nem "válido": diz que são os dados do link e orienta a confirmar com a Simon.
 * Para uma validação de verdade é preciso um registro dos certificados emitidos (decisão do dono).
 */
export default function Validar() {
  const [searchParams] = useSearchParams();

  const cert = searchParams.get('cert');
  const nome = searchParams.get('nome');
  const curso = searchParams.get('curso');
  const data = searchParams.get('data');

  const temDados = cert && nome && curso;

  return (
    <div
      className="tema-laudo secao-laudo secao-laudo--papel fundo-grade-tecnica"
      style={{ borderTop: 0, minHeight: '64vh' }}
    >
      <div className="miolo max-w-2xl">
        {temDados ? (
          <section
            aria-labelledby="validar-titulo"
            className="cartao-laudo border-t-[3px] border-t-refrigerante-escuro p-6 sm:p-8"
          >
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-tinta-painel text-ciano-instrumento shrink-0">
                <ShieldCheck className="w-5 h-5" aria-hidden="true" />
              </span>
              <p className="eyebrow-laudo">Conferência de documento</p>
            </div>

            <h1 id="validar-titulo" className="mt-4 text-3xl sm:text-4xl text-tinta">
              Dados do certificado
            </h1>
            <p className="mt-3 text-aco-escuro leading-relaxed">
              Estes são os dados que constam no link do certificado. Para confirmar que ele foi emitido pela Simon
              Climatização, fale com a equipe pelo contato abaixo.
            </p>

            <dl className="mt-7 divide-y divide-filete rounded-lg border border-filete bg-papel/60 px-5">
              <div className="py-4">
                <dt className="text-xs font-semibold uppercase tracking-wider text-aco-escuro">Emitido para</dt>
                <dd className="mt-1 text-lg font-semibold text-tinta">{nome}</dd>
              </div>
              <div className="py-4">
                <dt className="text-xs font-semibold uppercase tracking-wider text-aco-escuro">Treinamento</dt>
                <dd className="mt-1 text-lg font-semibold text-tinta">{curso}</dd>
              </div>
              {data && (
                <div className="py-4">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-aco-escuro">Data de conclusão</dt>
                  <dd className="mt-1 text-lg font-semibold text-tinta">{data}</dd>
                </div>
              )}
              <div className="py-4">
                <dt className="text-xs font-semibold uppercase tracking-wider text-aco-escuro">
                  Número do certificado
                </dt>
                <dd className="valor-medido mt-1 text-lg font-semibold text-refrigerante-escuro">{cert}</dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contato" className="btn-laudo-primario">
                <span>Confirmar com a Simon</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>
              <Link to="/" className="btn-laudo-secundario">
                Ir para o site
              </Link>
            </div>
          </section>
        ) : (
          <section
            aria-labelledby="validar-titulo"
            className="cartao-laudo border-t-[3px] border-t-refrigerante-escuro p-6 sm:p-8"
          >
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-tinta-painel text-ciano-instrumento shrink-0">
                <QrCode className="w-5 h-5" aria-hidden="true" />
              </span>
              <p className="eyebrow-laudo">Academia Simon · Certificação</p>
            </div>

            <h1 id="validar-titulo" className="mt-4 text-3xl sm:text-4xl text-tinta">
              Conferir um certificado
            </h1>
            <p className="mt-3 text-aco-escuro leading-relaxed" role="status">
              Para conferir um certificado, escaneie o QR Code impresso no próprio documento ou abra o link completo que
              veio com ele. Esta página mostra os dados que constam nesse link.
            </p>
            <p className="mt-3 text-aco-escuro leading-relaxed">
              Se o link não abre os dados do certificado, ou se você precisa confirmar um certificado emitido pela Simon
              Climatização, fale com a equipe.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contato" className="btn-laudo-primario">
                <span>Falar com a Simon</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>
              <Link to="/" className="btn-laudo-secundario">
                Ir para o site
              </Link>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
