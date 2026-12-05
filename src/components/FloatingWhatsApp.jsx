import React, { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { CONTATO, linkWhatsApp } from '../data/contato';

// Botão discreto de atendimento no tema "Laudo de campo" (CSS puro, sem framer-motion).
// Só aparece após o visitante rolar além da primeira dobra (scrollY > 420) para não duplicar
// o CTA do cabeçalho/hero nem sobrepor badges no celular.
const LIMIAR_ROLAGEM_PX = 420;

export default function FloatingWhatsApp() {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const atualizar = () => {
      setVisivel(window.scrollY > LIMIAR_ROLAGEM_PX);
    };

    atualizar();
    window.addEventListener('scroll', atualizar, { passive: true });
    return () => window.removeEventListener('scroll', atualizar);
  }, []);

  const href = linkWhatsApp(
    'Olá! Estava navegando no site da Simon Climatização e gostaria de tirar uma dúvida técnica sobre serviços de engenharia e PMOC.'
  );

  return (
    <div
      className={`tema-laudo whatsapp-flutuante ${visivel ? 'whatsapp-flutuante--visivel' : ''}`}
      aria-hidden={!visivel || undefined}
    >
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={visivel ? 0 : -1}
        aria-label={`Conversar com a ${CONTATO.nome} pelo WhatsApp`}
        className="whatsapp-flutuante-link"
      >
        <span className="whatsapp-flutuante-icone" aria-hidden="true">
          <MessageCircle className="w-5 h-5" />
          <span className="whatsapp-flutuante-ponto" />
        </span>
        <span className="hidden sm:inline text-sm font-semibold tracking-[-0.01em] pr-1">
          Falar com engenharia
        </span>
      </a>
    </div>
  );
}
