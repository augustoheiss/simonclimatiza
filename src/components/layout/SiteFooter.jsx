import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Mail, MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
import { CONTATO, linkWhatsApp } from '../../data/contato';

const INSTAGRAM_URL = 'https://www.instagram.com/simonclimatiza/';

export default function SiteFooter() {
  return (
    <footer className="tema-laudo bg-tinta-profunda text-white border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 lg:py-14 grid gap-10 md:grid-cols-[1.45fr_0.9fr_1.15fr] text-sm">
        <div>
          <Link to="/" className="inline-flex items-center gap-3 group">
            <span className="inline-flex items-center justify-center rounded-md bg-white p-1.5 shadow-sm">
              <img
                src="/images/logo-simon.jpg"
                alt="Simon Climatização"
                width="36"
                height="36"
                loading="lazy"
                className="h-9 w-9 object-contain"
              />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-serif-laudo text-lg font-semibold text-white group-hover:text-ciano-instrumento transition-colors">
                {CONTATO.nome}
              </span>
              <span className="text-xs text-slate-300">Engenharia Térmica B2B &amp; PMOC</span>
            </span>
          </Link>

          <p className="mt-4 text-slate-300 max-w-sm leading-relaxed">
            Manutenção, PMOC com ART e instalação de sistemas VRF, chillers e câmaras frias para edifícios corporativos
            e indústrias.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/5 hover:bg-white/10 px-3 py-2 text-xs font-semibold text-white transition-colors"
            >
              <Instagram className="w-4 h-4 text-ciano-instrumento" aria-hidden="true" />
              <span>@simonclimatiza</span>
            </a>
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-300">
              <ShieldCheck className="w-4 h-4 text-ciano-instrumento shrink-0" aria-hidden="true" />
              <span>Lei 13.589/2018 · PMOC + ART</span>
            </span>
          </div>
        </div>

        <nav aria-label="Rodapé">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-ciano-instrumento mb-3">Navegação</p>
          <ul className="space-y-2.5 text-slate-200">
            <li>
              <Link className="hover:text-white underline-offset-4 hover:underline" to="/">
                Início
              </Link>
            </li>
            <li>
              <Link className="hover:text-white underline-offset-4 hover:underline" to="/servicos">
                Serviços de engenharia
              </Link>
            </li>
            <li>
              <Link className="hover:text-white underline-offset-4 hover:underline" to="/academia">
                Academia Simon
              </Link>
            </li>
            <li>
              <Link className="hover:text-white underline-offset-4 hover:underline" to="/validar">
                Validar certificado
              </Link>
            </li>
            <li>
              <Link className="hover:text-white underline-offset-4 hover:underline" to="/contato">
                Contato e diagnóstico
              </Link>
            </li>
            <li>
              <Link className="hover:text-white underline-offset-4 hover:underline" to="/termos">
                Termos de uso e LGPD
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-ciano-instrumento mb-3">
            Atendimento técnico
          </p>
          <ul className="space-y-3 text-slate-200">
            <li>
              <a
                href={linkWhatsApp('Olá! Gostaria de falar com a equipe de engenharia da Simon Climatização.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-ciano-instrumento shrink-0" aria-hidden="true" />
                <span className="valor-medido font-semibold">{CONTATO.whatsappExibicao}</span>
              </a>
            </li>
            <li>
              <a
                href={`mailto:${CONTATO.email}`}
                className="inline-flex items-center gap-2.5 hover:text-white transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-ciano-instrumento shrink-0" aria-hidden="true" />
                <span>{CONTATO.email}</span>
              </a>
            </li>
            <li className="flex items-start gap-2.5 text-slate-300">
              <MapPin className="w-4 h-4 text-ciano-instrumento shrink-0 mt-0.5" aria-hidden="true" />
              <span>{CONTATO.areaAtuacao}</span>
            </li>
          </ul>

          <div className="mt-4 pt-4 border-t border-white/10 text-xs text-slate-300 space-y-1">
            <p>Corporativo: segunda a sexta, das 8h às 18h</p>
            <p>Emergência 24h: contratos ativos, fins de semana e feriados</p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-slate-300">
          <p>
            © {new Date().getFullYear()} {CONTATO.nome}. Todos os direitos reservados.
          </p>
          <p>Arquitetura sem rastreadores publicitários · Uso exclusivo para contato técnico.</p>
        </div>
      </div>
    </footer>
  );
}
