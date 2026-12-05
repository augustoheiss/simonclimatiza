import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ELENCO, CENARIOS, EMOCOES_LABEL, obterCoresPersonagem } from '../src/components/conversa/elenco.js';
import { CATALOGO_CURSOS_META, DEGUSTACAO_GRATIS } from '../src/data/catalogoCursosMeta.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

function ler(relPath) {
  return fs.readFileSync(path.join(ROOT, relPath), 'utf8');
}

describe('Fase 5 — Correções P0 de bugs, LGPD e higiene da Academia', () => {
  it('usa campos corretos de useProgress (count, percentual, completo) na Ribbon e no Workbench', () => {
    const ribbon = ler('src/components/workbench/CadTopRibbon.jsx');
    const wb = ler('src/components/workbench/SimonCadWorkbench.jsx');

    assert.equal(ribbon.includes('progresso.porcentagem'), false, 'CadTopRibbon não pode ler progresso.porcentagem (undefined)');
    assert.equal(ribbon.includes('progresso.concluido'), false, 'CadTopRibbon não pode ler progresso.concluido (undefined)');
    assert.match(ribbon, /progresso\?\.count/);
    assert.match(ribbon, /progresso\?\.percentual/);
    assert.match(ribbon, /progresso\?\.completo/);

    assert.equal(wb.includes('progresso.porcentagem'), false, 'SimonCadWorkbench não pode ler progresso.porcentagem (undefined)');
    assert.match(wb, /progresso\.percentual/);
  });

  it('corrige assinatura de onResponder(beatId, val) nos desafios do CadBenchView', () => {
    const bench = ler('src/components/workbench/CadBenchView.jsx');
    assert.equal(
      /onResponder=\{\(val\)\s*=>/.test(bench),
      false,
      'CadBenchView não pode descartar o 2º argumento valor de onResponder(beatId, val)'
    );
    assert.match(bench, /onResponder=\{\(beatId,\s*val\)\s*=>\s*registrarRespostaLocal\(beatId,\s*val\)\}/);
  });

  it('não entrega o gabarito da calculadora no placeholder de BeatCalculadoraCampo', () => {
    const calc = ler('src/components/conversa/beats/BeatCalculadoraCampo.jsx');
    assert.equal(
      calc.includes('Ex.: ${beat.respostaCorreta}'),
      false,
      'BeatCalculadoraCampo não pode exibir respostaCorreta no placeholder'
    );
  });

  it('cumpre diretriz LGPD no CertificateTemplate (fonte caligráfica, sem PNGs de assinatura) e remove pasta de conhecimento de public/', () => {
    const cert = ler('src/components/CertificateTemplate.jsx');
    assert.equal(cert.includes('assinatura-simon.png'), false);
    assert.equal(cert.includes('assinatura-marcia.png'), false);
    assert.match(cert, /Great Vibes/);
    assert.equal(fs.existsSync(path.join(ROOT, 'src/assets/assinatura-simon.png')), false);
    assert.equal(fs.existsSync(path.join(ROOT, 'src/assets/assinatura-marcia.png')), false);
    assert.equal(
      fs.existsSync(path.join(ROOT, 'public/base_conhecimento_treinamento')),
      false,
      'base_conhecimento_treinamento não deve ficar em public/ (exposta no deploy)'
    );
  });

  it('mantém avatar marta.webp, cenário obra-forro, 20 emoções mapeadas e paleta clara em elenco.js', () => {
    assert.ok(fs.existsSync(path.join(ROOT, 'public/images/academia/elenco/marta.webp')));
    assert.ok(CENARIOS['obra-forro']);
    assert.ok(EMOCOES_LABEL.aprovando && EMOCOES_LABEL.didatico && EMOCOES_LABEL.duvida);
    const coresMartaClaro = obterCoresPersonagem('marta', true);
    assert.ok(coresMartaClaro.balaoBg && coresMartaClaro.destaque);
  });
});

describe('Fase 5 — Vitrine de Marketing, Lazy Loading e Player em 3 Modos', () => {
  it('mantém catálogo leve em catalogoCursosMeta.js sem importar os payloads pesados dos cursos', () => {
    const catalogo = ler('src/pages/AcademiaCatalogo.jsx');
    const adapter = ler('src/utils/courseAdapter.js');

    assert.equal(CATALOGO_CURSOS_META.length, 5);
    assert.equal(DEGUSTACAO_GRATIS.aulaId, '01-01');
    assert.equal(catalogo.includes('courseAdapter'), false, 'AcademiaCatalogo deve usar catalogoCursosMeta leve');
    assert.equal(
      /^import\s+.*cursoManutencaoHVAC/m.test(adapter),
      false,
      'courseAdapter não deve fazer import estático de cursoManutencaoHVAC (1,91 MB)'
    );
    assert.match(adapter, /import\('\.\.\/data\/cursoManutencaoHVAC\.js'\)/);
  });

  it('libera vitrine pública e Aula 01-01 grátis sem cadeado prévio em App e ProtecaoAcademia', () => {
    const app = ler('src/App.jsx');
    const prot = ler('src/components/ProtecaoAcademia.jsx');
    assert.match(app, /path="\/academia"\s+element=\{<AcademiaCatalogo\s*\/>\}/);
    assert.match(app, /permitirDegustacao/);
    assert.match(prot, /emDegustacaoGratis/);
  });

  it('consolida o player em 3 modos claros + Modo TV e propaga isLightMode ao ConversaView', () => {
    const wb = ler('src/components/workbench/SimonCadWorkbench.jsx');
    const ribbon = ler('src/components/workbench/CadTopRibbon.jsx');
    assert.match(ribbon, /Aula Viva/);
    assert.match(ribbon, /Bancada de Campo/);
    assert.match(ribbon, /Mídia & Apostila/);
    assert.match(ribbon, /Modo TV/);
    assert.match(wb, /<ConversaView[\s\S]*?isLightMode=\{isLightMode\}[\s\S]*?modoApresentacao=\{modoApresentacao\}/);
  });

  it('garante contraste de negrito no modo claro em TextoConversa e stepper linear em ConversaView', () => {
    const textoConversa = ler('src/components/conversa/TextoConversa.jsx');
    const conversaView = ler('src/components/conversa/ConversaView.jsx');

    assert.equal(
      textoConversa.includes('text-white'),
      false,
      'TextoConversa não pode forçar text-white no <strong> (fica invisível no modo claro)'
    );
    assert.equal(
      /b\.tipo === 'calculadora'[\s\S]{0,60}return 4/.test(conversaView),
      false,
      'detectarCapituloAtivo não deve pular calculadora no bloco de Física para o capítulo 5 (Desafio)'
    );
  });
});
