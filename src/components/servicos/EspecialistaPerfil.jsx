import React from 'react';
import { Instagram, Wrench } from 'lucide-react';
import { SIMON_PROFILE } from '../../data/instagramSimonArchive';

// Perfil do responsável técnico. Só usa fatos do acervo (bio, anos de campo, instrumentos)
// e o retrato editorial solo autorizado de Simon Souza.
export default function EspecialistaPerfil() {
  return (
    <div className="cartao-laudo p-6 sm:p-8 grid gap-8 lg:grid-cols-[320px_1fr] lg:gap-12 items-start">
      <figure>
        <img
          src="/images/simon-especialista.webp"
          alt="Retrato profissional de Simon Souza, especialista em engenharia térmica e instrutor de climatização"
          width="960"
          height="720"
          loading="lazy"
          className="w-full aspect-[4/3] rounded-lg object-cover object-top border border-filete"
        />
        <figcaption className="mt-3 flex items-center justify-between gap-2 text-xs text-aco-escuro">
          <span className="font-semibold text-tinta">Simon Souza · Engenharia &amp; SENAI</span>
          <span className="valor-medido font-semibold text-refrigerante-escuro">
            {SIMON_PROFILE.yearsExperience} anos
          </span>
        </figcaption>
      </figure>

      <div>
        <p className="font-serif-laudo text-2xl font-semibold text-tinta">{SIMON_PROFILE.summaryHeadline}</p>
        <p className="texto-corrido mt-3 text-aco-escuro leading-relaxed">{SIMON_PROFILE.summaryText}</p>

        <dl className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {SIMON_PROFILE.authorityPillars.map((pilar) => (
            <div key={pilar.stat} className="rounded-lg bg-papel border border-filete p-3.5">
              <dt className="valor-medido text-lg font-semibold text-refrigerante-escuro">{pilar.stat}</dt>
              <dd className="mt-1 text-xs text-aco-escuro leading-snug">{pilar.label}</dd>
            </div>
          ))}
        </dl>

        {SIMON_PROFILE.instrumentsUsed?.length > 0 && (
          <div className="mt-6 pt-6 border-t border-filete">
            <p className="text-xs font-semibold uppercase tracking-wider text-aco-escuro flex items-center gap-1.5">
              <Wrench className="w-3.5 h-3.5 text-refrigerante-escuro" aria-hidden="true" />
              <span>Instrumentos e softwares usados no campo</span>
            </p>
            <ul className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2 text-sm text-tinta">
              {SIMON_PROFILE.instrumentsUsed.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-refrigerante-escuro"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <a
          href={SIMON_PROFILE.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 font-semibold text-refrigerante-escuro hover:text-tinta underline underline-offset-4"
        >
          <Instagram className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Ver o perfil {SIMON_PROFILE.handle} no Instagram</span>
        </a>
      </div>
    </div>
  );
}
