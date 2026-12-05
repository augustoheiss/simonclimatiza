import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Play } from 'lucide-react';
import { FIELD_CATEGORIES, SIMON_FIELD_POSTS, getFieldProofsByServiceId } from '../../data/instagramSimonArchive';

const POR_PAGINA = 6;

// Itens que ficam fora da galeria pública até o Simon autorizar. Para liberar um, tire o id desta lista.
//  post-13  : a tela do controlador mostra o nome de um cliente (shopping).
//  extra-01 : dois homens com o rosto visível (palestra no SENAI).
//  extra-03 : grupo de alunos com o rosto visível (capacitação no SENAI).
const IDS_SEM_AUTORIZACAO = ['post-13', 'extra-01', 'extra-03'];
const POSTS = SIMON_FIELD_POSTS.filter((p) => !IDS_SEM_AUTORIZACAO.includes(p.id));

// Rótulos enxutos para caber em uma única faixa limpa no desktop (sem pílula órfã).
const ROTULOS_FILTRO = {
  chillers: 'Chillers (Trane & York)',
  'vrf-vrv': 'VRF / VRV',
  instrumentacao: 'Vácuo & Testo',
  'pmoc-higienizacao': 'PMOC & Higienização',
  'docencia-senai': 'Docência SENAI',
};

// Cliente nomeado na legenda original só aparece com autorização do Simon.
const ocultaCliente = (texto = '') =>
  texto.replace(/\s*[—-]\s*Shopping Diadema/gi, '').replace(/Shopping Diadema/gi, 'shopping');

const miniatura = (item) => item.slideImage || item.imageUrl || item.coverImage;

function Detalhe({ item, aoFechar }) {
  const fechar = useRef(null);

  useEffect(() => {
    const anterior = document.activeElement;
    fechar.current?.focus();
    const aoTeclar = (e) => e.key === 'Escape' && aoFechar();
    window.addEventListener('keydown', aoTeclar);
    return () => {
      window.removeEventListener('keydown', aoTeclar);
      anterior?.focus?.();
    };
  }, [aoFechar]);

  const video = item.videoUrl;
  const legenda = ocultaCliente(item.caption || item.technicalSummary);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={ocultaCliente(item.title)}
      className="tema-laudo fixed inset-0 z-[110] flex items-center justify-center bg-tinta/70 backdrop-blur-xs p-4"
      onClick={aoFechar}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-xl border border-filete bg-laudo shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={fechar}
          type="button"
          onClick={aoFechar}
          className="absolute right-3 top-3 z-10 min-h-[2.5rem] rounded-md bg-laudo/95 border border-filete px-3.5 py-1.5 text-sm font-semibold text-tinta hover:bg-papel cursor-pointer"
        >
          Fechar
        </button>

        <div className="bg-tinta-profunda">
          {video ? (
            <video
              src={video}
              poster={miniatura(item)}
              controls
              autoPlay
              playsInline
              className="mx-auto max-h-[60vh] w-full bg-black"
            />
          ) : (
            <img
              src={miniatura(item)}
              alt={ocultaCliente(item.title)}
              className="mx-auto max-h-[60vh] w-full object-contain"
            />
          )}
        </div>

        <div className="p-5 sm:p-6">
          <h3 className="font-serif-laudo text-xl font-semibold text-tinta">{ocultaCliente(item.title)}</h3>
          <p className="mt-1 valor-medido text-xs text-refrigerante-escuro">
            {item.instrumentBadge}
            {item.date ? ` · ${item.date}` : ''}
          </p>
          {legenda && <p className="mt-3 text-tinta leading-relaxed texto-corrido">{legenda}</p>}
          {item.permalink && (
            <a
              href={item.permalink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block font-semibold text-refrigerante-escuro hover:text-tinta underline underline-offset-4"
            >
              Ver a publicação original no Instagram
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

// Fotos e vídeos de serviços reais. Vídeo só é carregado quando a pessoa abre o item.
export default function ProvasGaleria({ servicoRef = null }) {
  // Dentro de um serviço, mostra só as provas daquele serviço, sem filtros.
  if (servicoRef) {
    return <ProvasDoServico servicoRef={servicoRef} />;
  }
  return <GaleriaCompleta />;
}

function GaleriaCompleta() {
  const [categoria, setCategoria] = useState('todos');
  const [paginas, setPaginas] = useState(1);
  const [aberto, setAberto] = useState(null);

  const categorias = FIELD_CATEGORIES.filter(
    (c) => c.id === 'todos' || POSTS.some((p) => p.category === c.id)
  );
  const filtrados = useMemo(
    () => (categoria === 'todos' ? POSTS : POSTS.filter((p) => p.category === categoria)),
    [categoria]
  );
  const visiveis = filtrados.slice(0, paginas * POR_PAGINA);
  const nomeCategoria = (c) =>
    c.id === 'todos' ? `Todos (${POSTS.length})` : ROTULOS_FILTRO[c.id] || c.label;

  return (
    <div>
      <div role="group" aria-label="Filtrar por tipo de serviço" className="flex flex-wrap gap-2">
        {categorias.map((c) => (
          <button
            key={c.id}
            type="button"
            aria-pressed={categoria === c.id}
            onClick={() => {
              setCategoria(c.id);
              setPaginas(1);
            }}
            className={`min-h-[2.5rem] rounded-md border px-3.5 py-1.5 text-sm font-medium transition-colors cursor-pointer ${
              categoria === c.id
                ? 'bg-tinta text-white border-tinta shadow-xs'
                : 'bg-laudo text-tinta border-filete hover:border-aco hover:bg-papel'
            }`}
          >
            {nomeCategoria(c)}
          </button>
        ))}
      </div>

      <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visiveis.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              onClick={() => setAberto(item)}
              className="group cartao-laudo cartao-laudo-interativo block w-full overflow-hidden text-left cursor-pointer"
            >
              {/* Palco técnico escuro + h-full w-full object-contain garante dimensões explícitas sem decepar a arte */}
              <span className="relative flex items-center justify-center overflow-hidden bg-tinta-painel aspect-[4/3] p-2">
                <img
                  src={miniatura(item)}
                  alt=""
                  loading="lazy"
                  width="400"
                  height="300"
                  className="h-full w-full object-contain rounded-xs transition-transform duration-300 group-hover:scale-[1.03]"
                />
                {item.videoUrl && (
                  <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded bg-tinta-profunda/90 border border-white/20 px-2 py-0.5 text-xs font-semibold text-white">
                    <Play className="w-3 h-3 fill-current" aria-hidden="true" />
                    <span>Vídeo</span>
                  </span>
                )}
              </span>
              <span className="block p-4">
                <span className="block font-semibold text-tinta group-hover:text-refrigerante-escuro leading-snug">
                  {ocultaCliente(item.title)}
                </span>
                <span className="mt-1 block text-xs text-aco-escuro leading-snug">{item.instrumentBadge}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        {visiveis.length < filtrados.length && (
          <button type="button" onClick={() => setPaginas((p) => p + 1)} className="btn-laudo-secundario cursor-pointer">
            Ver mais registros
          </button>
        )}
        <p className="text-sm text-aco-escuro" aria-live="polite">
          Mostrando {visiveis.length} de {filtrados.length}
        </p>
      </div>

      {aberto && <Detalhe item={aberto} aoFechar={() => setAberto(null)} />}
    </div>
  );
}

function ProvasDoServico({ servicoRef }) {
  const [aberto, setAberto] = useState(null);
  const provas = useMemo(() => {
    const { highlights, posts } = getFieldProofsByServiceId(servicoRef);
    return [...highlights, ...posts].filter((x) => !IDS_SEM_AUTORIZACAO.includes(x.id)).slice(0, 6);
  }, [servicoRef]);

  if (!provas.length) return null;

  return (
    <section aria-label="Provas de campo deste serviço" className="pt-2">
      <p className="text-xs font-semibold uppercase tracking-wider text-aco-escuro">Provas de campo deste serviço</p>
      <ul className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-3">
        {provas.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              onClick={() => setAberto(item)}
              className="group block w-full text-left cursor-pointer"
            >
              <span className="relative flex items-center justify-center overflow-hidden rounded-lg border border-filete bg-tinta-painel aspect-[4/3] p-1.5">
                <img
                  src={miniatura(item)}
                  alt=""
                  loading="lazy"
                  width="300"
                  height="225"
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                />
                {item.videoUrl && (
                  <span className="absolute left-1.5 top-1.5 inline-flex items-center gap-1 rounded bg-tinta-profunda/90 border border-white/20 px-1.5 py-0.5 text-xs font-semibold text-white">
                    <Play className="w-2.5 h-2.5 fill-current" aria-hidden="true" />
                    <span>Vídeo</span>
                  </span>
                )}
              </span>
              <span className="mt-1.5 block text-xs font-medium text-tinta group-hover:text-refrigerante-escuro leading-snug">
                {ocultaCliente(item.title)}
              </span>
            </button>
          </li>
        ))}
      </ul>
      {aberto && <Detalhe item={aberto} aoFechar={() => setAberto(null)} />}
    </section>
  );
}
