import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ler = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');

describe('Redesign Público — contratos visuais, performance, acessibilidade e honestidade', () => {
  it('remove framer-motion de FloatingWhatsApp e Termos (reduz bundle inicial e usa CSS puro)', () => {
    for (const arq of ['src/components/FloatingWhatsApp.jsx', 'src/pages/Termos.jsx']) {
      assert.doesNotMatch(
        ler(arq),
        /from\s+['"]framer-motion['"]/,
        `${arq} não deve importar framer-motion`,
      );
    }
  });

  it('alterna rigorosamente os fundos das 10 seções da Home sem duas seções iguais coladas', () => {
    const mapaEsperado = [
      ['src/components/home/HeroSection.jsx', /bg-papel/],
      ['src/components/home/PainSection.jsx', /secao-laudo--branca/],
      ['src/components/home/OutcomeSection.jsx', /secao-laudo--papel/],
      ['src/components/home/BridgeProcessSection.jsx', /secao-laudo--branca/],
      ['src/components/home/RoiCalculatorSection.jsx', /secao-laudo--papel/],
      ['src/components/home/ChecklistPmoc.jsx', /secao-laudo--branca/],
      ['src/components/home/ComparisonTableSection.jsx', /secao-laudo--papel/],
      ['src/components/home/AcademiaAuthoritySection.jsx', /secao-laudo--branca/],
      ['src/components/home/FaqSection.jsx', /secao-laudo--papel/],
      ['src/components/home/ScarcityCtaSection.jsx', /secao-laudo--escura/],
    ];
    for (const [arq, regex] of mapaEsperado) {
      assert.match(ler(arq), regex, `${arq} deveria seguir a alternância de fundo ${regex}`);
    }
  });

  it('otimiza LCP da imagem principal do Hero (loading="eager" e fetchPriority="high")', () => {
    const hero = ler('src/components/home/HeroSection.jsx');
    assert.match(hero, /src="\/images\/prova-vacuo-balanca\.webp"[\s\S]*?loading="eager"/);
    assert.match(hero, /fetchPriority="high"/);
  });

  it('entrega cards responsivos mobile em ComparisonTableSection (sem tabela cortada em 390px)', () => {
    const comp = ler('src/components/home/ComparisonTableSection.jsx');
    assert.match(comp, /md:hidden/);
    assert.match(comp, /hidden md:block/);
    assert.equal(comp.includes('min-w-[40rem]'), false, 'ComparisonTableSection não deve forçar min-w-[40rem] no mobile');
  });

  it('corrige concordância verbal em ScarcityCtaSection e usa fechamento escuro', () => {
    const cta = ler('src/components/home/ScarcityCtaSection.jsx');
    assert.equal(cta.includes('render mais e durar mais'), false);
    assert.match(cta, /renderem mais e durarem mais/);
    assert.match(cta, /secao-laudo--escura/);
  });

  it('usa o retrato editorial solo otimizado de Simon Souza e não expõe extra-01 no Hero da Academia', () => {
    const retrato = path.join(ROOT, 'public/images/simon-especialista.webp');
    assert.ok(fs.existsSync(retrato), 'public/images/simon-especialista.webp deve existir');
    assert.ok(fs.statSync(retrato).size < 120 * 1024, 'simon-especialista.webp deve pesar menos de 120 KB');

    assert.match(ler('src/components/home/AcademiaAuthoritySection.jsx'), /\/images\/simon-especialista\.webp/);
    assert.match(ler('src/components/servicos/EspecialistaPerfil.jsx'), /\/images\/simon-especialista\.webp/);
    assert.match(ler('src/pages/AcademiaCatalogo.jsx'), /\/images\/simon-especialista\.webp/);
    assert.equal(ler('src/pages/AcademiaCatalogo.jsx').includes('extra-01-DaF5qtFxPZB.jpg'), false);
  });

  it('traz o formulário de /contato acima da dobra removendo fotos sintéticas do topo', () => {
    const contato = ler('src/pages/Contato.jsx');
    assert.equal(contato.includes('camerafria-contatos.webp'), false);
    assert.equal(contato.includes('industria-contatos-02.webp'), false);
    assert.match(contato, /<form onSubmit=\{handleWhatsAppSubmit\}/);
  });

  it('mantém data fixa LGPD e corrige hierarquia semântica h2/h3 em Termos.jsx', () => {
    const termos = ler('src/pages/Termos.jsx');
    const semComentarios = termos.replace(/\/\/[^\n]*/g, '').replace(/\/\*[\s\S]*?\*\//g, '');
    assert.match(termos, /DATA_ATUALIZACAO = '20 de outubro de 2026'/);
    assert.equal(semComentarios.includes('new Date('), false, 'Termos.jsx nunca pode usar new Date()');
    assert.match(termos, /<h3 id=\{`termo-\$\{number\}`\}/);
  });

  it('usa URLs absolutas em og:image e twitter:image e declara link canonical em index.html', () => {
    const html = ler('index.html');
    assert.match(html, /property="og:image" content="https:\/\/simonclimatiza\.com\.br\/images\/home-servicos\.jpg"/);
    assert.match(html, /property="twitter:image" content="https:\/\/simonclimatiza\.com\.br\/images\/home-servicos\.jpg"/);
    assert.match(html, /<link rel="canonical" href="https:\/\/simonclimatiza\.com\.br\/" \/>/);
  });

  it('autoriza as 3 fotos de campo do método na Home sem rostos nem cliente (D1)', async () => {
    const { IDS_AUTORIZADOS_HOME } = await import('../src/data/fotosAutorizadas.js');
    assert.deepEqual(IDS_AUTORIZADOS_HOME, ['post-09', 'post-01', 'post-08']);
  });

  it('declara .tema-laudo dentro de @layer components para utilitários Tailwind v4 (SiteFooter/SiteHeader) vencerem na cascata', () => {
    const css = ler('src/index.css');
    assert.match(css, /@layer components\s*\{\s*\.tema-laudo\s*\{/);
  });
});
