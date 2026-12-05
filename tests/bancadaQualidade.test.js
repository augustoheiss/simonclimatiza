import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  parseAulaParaBancadaCad,
  extrairGrandezasFisicas,
  extrairGrandezasDetalhadas,
  extrairTextoPlano,
} from '../src/utils/cadContentParser.js';
import { gerarNotaBancadaParaNo } from '../src/data/bancada/notasDeBancada.js';
import { carregarCursoNormalizado } from '../src/utils/courseAdapter.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

function ler(relPath) {
  return fs.readFileSync(path.join(ROOT, relPath), 'utf8');
}

describe('Etapa 1 — Qualidade da Bancada, Parser e Leitura do Texto Integral', () => {
  it('elimina falsos positivos de sh/sc em notasDeBancada (PVE, higroscópico, ASHRAE, descarga, escarear)', () => {
    const notaPve = gerarNotaBancadaParaNo(
      'Parte II: Química de Lubrificação — Óleos Sintéticos',
      'PVE (Polyvinyl Ether) absorve até 6.500 ppm, mas evita hidrólise diferente do óleo POE higroscópico.',
      2,
      'Fluidos Refrigerantes Ecológicos Modernos'
    );
    assert.equal(notaPve.perfilId, 'refrigerantes_oleos');
    assert.equal(notaPve.acaoPratica.includes('termopar'), false);

    const notaCobre = gerarNotaBancadaParaNo(
      'Escarear tubo de cobre e rosca do flange',
      'Escareie a borda do cobre e inspecione a rosca antes do torque com torquímetro.',
      1
    );
    assert.equal(notaCobre.perfilId, 'cobre_flange_tubulacao');

    const notaSH = gerarNotaBancadaParaNo(
      'Sobreaquecimento (SH) e Sub-resfriamento (SC)',
      'Meça SH na linha de sucção e SC na linha de líquido.',
      0
    );
    assert.equal(notaSH.perfilId, 'sobreaquecimento_subresfriamento');
  });

  it('não extrai falsos Ampères ("3 a", "1.1 A", "410A", "0 A") em extrairGrandezasFisicas', () => {
    const texto =
      '1.1 A gestão de ativos dura de 3 a 5 anos e usa R-410A em 380V com 60.000 BTU/h (5 TR) e 18 a 24°C. Código: 4 T V E 0 0 0 A A.';
    const grandezas = extrairGrandezasFisicas(texto, 12);
    assert.equal(grandezas.includes('3 a'), false);
    assert.equal(grandezas.includes('1.1 A'), false);
    assert.equal(grandezas.includes('410A'), false);
    assert.equal(grandezas.includes('0 A'), false);
    assert.ok(grandezas.includes('380V'));
    assert.ok(grandezas.includes('60.000 BTU/h'));
    assert.ok(grandezas.includes('5 TR'));

    const detalhadas = extrairGrandezasDetalhadas(texto, 6);
    assert.ok(detalhadas.length >= 3);
    assert.ok(detalhadas[0].contexto.length > detalhadas[0].valor.length);
  });

  it('não colapsa aulas sem <h2> (manutencao-hvac m03–m07) nem com 1 <h2> (instalacao 02-02/02-03/03-01) em Bloco 1/1', async () => {
    const instalacao = await carregarCursoNormalizado('instalacao-hvac');
    for (const id of ['02-02', '02-03', '03-01']) {
      const cad = parseAulaParaBancadaCad(instalacao.todasAulasMap.get(id));
      assert.ok(cad.nos.length >= 4, `instalacao-hvac/${id} deve ter >= 4 blocos, teve ${cad.nos.length}`);
    }

    const manut = await carregarCursoNormalizado('manutencao-hvac');
    for (const id of ['m03-01', 'm04-01', 'm05-02', 'm06-03', 'm07-01']) {
      const cad = parseAulaParaBancadaCad(manut.todasAulasMap.get(id));
      assert.ok(cad.nos.length >= 5, `manutencao-hvac/${id} deve ter >= 5 blocos, teve ${cad.nos.length}`);
    }
  });

  it('elimina sub-seções fantasma (< 80 chars) em instalacao-hvac e manutencao-hvac', async () => {
    for (const cid of ['instalacao-hvac', 'manutencao-hvac']) {
      const curso = await carregarCursoNormalizado(cid);
      for (const aula of curso.todasAulas) {
        const cad = parseAulaParaBancadaCad(aula);
        for (const no of cad.nos) {
          for (const sub of no.subNos) {
            const len = extrairTextoPlano(sub.html).length;
            assert.ok(
              len >= 80,
              `${cid}/${aula.id} bloco "${no.titulo}" tem sub-seção fantasma "${sub.titulo}" (${len}c)`
            );
          }
        }
      }
    }
  });

  it('abre Texto integral em Bloco completo (-1) com tipografia editorial e estiliza .infobox-dor e .formula', () => {
    const bench = ler('src/components/workbench/CadBenchView.jsx');
    const css = ler('src/styles/academia-prose.css');

    assert.match(bench, /useState\(-1\)/, 'CadBenchView deve inicializar subNoIdx em -1 (Bloco completo)');
    assert.match(bench, /Aula inteira/, 'CadBenchView deve oferecer leitura da Aula inteira');
    assert.match(bench, /cad-apostila-prose/, 'SafeCadHTML deve aplicar tipografia editorial cad-apostila-prose');
    assert.equal(
      bench.includes('prose-custom max-w-none text-sm'),
      false,
      'SafeCadHTML não deve usar text-sm (14px) para Texto integral'
    );

    assert.match(css, /\.prose-custom\s+\.infobox-dor/);
    assert.match(css, /\.prose-custom\s+\.formula/);
    assert.match(css, /\.cad-dark-prose\s+\.infobox-dor/);
    assert.match(css, /\.cad-apostila-prose/);
  });

  it('garante apostila integral completa (conteudo_html, tabelas_html e infobox_campo) em todas as 16 aulas de sistemavrf e tvrpro', async () => {
    for (const cid of ['sistemavrf', 'tvrpro']) {
      const curso = await carregarCursoNormalizado(cid);
      assert.equal(curso.todasAulas.length, 8);
      for (const aula of curso.todasAulas) {
        assert.ok(aula.conteudo_html && aula.conteudo_html.length >= 4000, `${cid}/${aula.id} precisa de conteudo_html detalhado`);
        assert.ok(aula.tabelas_html && aula.tabelas_html.includes('<table'), `${cid}/${aula.id} precisa de tabelas_html`);
        assert.ok(aula.infobox_campo && aula.infobox_campo.includes('infobox-warning'), `${cid}/${aula.id} precisa de infobox_campo`);
        const cad = parseAulaParaBancadaCad(aula);
        assert.ok(cad.nos.length >= 4, `${cid}/${aula.id} deve ter >= 4 blocos, teve ${cad.nos.length}`);
        assert.ok(cad.tabelas.length >= 1, `${cid}/${aula.id} deve ter >= 1 tabela`);
        assert.ok(cad.infoboxes.length >= 2, `${cid}/${aula.id} deve ter >= 2 alertas/dicas`);
      }
    }
  });

  it('garante enriquecimento integral e zero sub-seções fantasma (< 80c) nas 16 aulas do tvr-pro-co-380v', async () => {
    const curso = await carregarCursoNormalizado('tvr-pro-co-380v');
    assert.equal(curso.todasAulas.length, 16);
    for (const aula of curso.todasAulas) {
      assert.ok(
        aula.conteudo_html && aula.conteudo_html.length >= 7500,
        `tvr-pro-co-380v/${aula.id} deve ter apostila integral >= 7500 chars (teve ${aula.conteudo_html?.length || 0})`
      );
      assert.ok(
        aula.conteudo_html.includes('infobox-cafe') && aula.conteudo_html.includes('<blockquote'),
        `tvr-pro-co-380v/${aula.id} deve conter voz de bancada (.infobox-cafe) e síntese filosófica (<blockquote>)`
      );
      const cad = parseAulaParaBancadaCad(aula);
      for (const no of cad.nos) {
        for (const sub of no.subNos) {
          const len = extrairTextoPlano(sub.html).length;
          assert.ok(len >= 80, `tvr-pro-co-380v/${aula.id} tem sub-seção curta "${sub.titulo}" (${len}c)`);
        }
      }
    }
  });

  it('garante enriquecimento integral no padrão Simon em todas as 21 aulas de instalacao-hvac', async () => {
    const curso = await carregarCursoNormalizado('instalacao-hvac');
    assert.equal(curso.todasAulas.length, 21);
    for (const aula of curso.todasAulas) {
      assert.ok(
        aula.conteudo_html && aula.conteudo_html.length >= 6500,
        `instalacao-hvac/${aula.id} deve ter apostila integral >= 6500 chars (teve ${aula.conteudo_html?.length || 0})`
      );
      assert.ok(
        aula.conteudo_html.includes('infobox-cafe') && aula.conteudo_html.includes('<blockquote'),
        `instalacao-hvac/${aula.id} deve conter voz de bancada (.infobox-cafe) e síntese filosófica (<blockquote>)`
      );
    }
  });

  it('garante voz de bancada, filosofia e decomposição multi-bloco nas 26 aulas de manutencao-hvac', async () => {
    const curso = await carregarCursoNormalizado('manutencao-hvac');
    assert.equal(curso.todasAulas.length, 26);
    for (const aula of curso.todasAulas) {
      assert.ok(
        aula.conteudo_html.includes('infobox-cafe') && aula.conteudo_html.includes('<blockquote'),
        `manutencao-hvac/${aula.id} deve conter voz de bancada (.infobox-cafe) e síntese filosófica (<blockquote>)`
      );
      const cad = parseAulaParaBancadaCad(aula);
      assert.ok(
        cad.nos.length >= 6,
        `manutencao-hvac/${aula.id} deve ter >= 6 blocos após enriquecimento (teve ${cad.nos.length})`
      );
    }
  });

  it('garante checklist prático acionável (sem fragmentos de 1–2 palavras) e parâmetros detalhados nos blocos', async () => {
    const curso = await carregarCursoNormalizado('instalacao-hvac');
    const cad0103 = parseAulaParaBancadaCad(curso.todasAulasMap.get('01-03'));
    for (const no of cad0103.nos) {
      for (const item of no.destaquesPraticos) {
        assert.ok(
          item.length >= 24,
          `01-03 bloco "${no.titulo}" não deve ter item de checklist fragmentado: "${item}"`
        );
      }
    }
    const blk08 = cad0103.nos.find((n) => n.titulo.includes('Conformidade'));
    assert.equal(blk08?.notaSimon?.perfilId, 'conformidade_regulatoria');
  });

  it('corrige caixas vazias residuais em Alertas (decomporInfoboxCampo), sinal negativo em grandezas e sub-pílulas de callouts', async () => {
    const vrf = await carregarCursoNormalizado('sistemavrf');
    const cadVrf1 = parseAulaParaBancadaCad(vrf.todasAulasMap.get('1'));
    assert.equal(cadVrf1.infoboxes.length, 2);
    for (const inf of cadVrf1.infoboxes) {
      // Cada alerta deve conter exatamente 1 caixa infobox fechada (sem <div> vazio residual no rodapé)
      const aberturas = (inf.html.match(/<div\b[^>]*infobox/gi) || []).length;
      const fechamentos = (inf.html.match(/<\/div>/gi) || []).length;
      assert.equal(aberturas, 1, `VRF/1 ${inf.codigo} deve ter 1 infobox balanceado`);
      assert.equal(fechamentos, 1, `VRF/1 ${inf.codigo} deve fechar o infobox corretamente`);
    }
    // Bloco 1 não deve criar sub-pílula separada arrancando o <h4> de dentro de .infobox-cafe
    assert.equal(
      cadVrf1.nos[0].subNos.some((s) => s.titulo.includes('Papo de Bancada')),
      false
    );

    // Preserva sinal negativo e deduplica 0,6 HP vs 0.6 HP
    const g = extrairGrandezasFisicas('Evapora a (-6,7°C) ou -0,1 MPa com 0,6 HP e 0.6 HP.', 8);
    assert.ok(g.includes('-6,7°C'), `Deve preservar sinal negativo (-6,7°C), obteve ${JSON.stringify(g)}`);
    assert.ok(g.includes('-0,1 MPa'));
    assert.equal(g.filter((x) => /0[.,]6 HP/i.test(x)).length, 1);
  });
});
