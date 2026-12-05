// src/data/apostilas/enriquecerHtml.js
// Utilitário determinístico para enriquecer apostilas HTML preservando 100% do conteúdo
// técnico original e todas as âncoras literais validadas por `validar-conversas.mjs`.

/**
 * Injeta blocos editoriais (abertura, complementos por <h2>/<h3> e fechamento filosófico)
 * sem alterar ou remover nenhum caractere do texto técnico original.
 */
export function aplicarEnriquecimentoHtml(htmlOriginal, enriquecimento) {
  if (!htmlOriginal || !enriquecimento) return htmlOriginal || '';

  let resultado = htmlOriginal;
  const h2Count = (htmlOriginal.match(/<h2\b/gi) || []).length;
  const h3Count = (htmlOriginal.match(/<h3\b/gi) || []).length;
  const usaH3ComoBloco = h2Count === 0 || (h2Count === 1 && h3Count >= 2);

  // 1. Expansões pontuais logo após o corpo de sub-seções <h3> específicas
  if (enriquecimento.expansoesSubsecao && typeof enriquecimento.expansoesSubsecao === 'object') {
    for (const [chaveSub, htmlExtra] of Object.entries(enriquecimento.expansoesSubsecao)) {
      if (!chaveSub || !htmlExtra) continue;
      const idxHeading = resultado.indexOf(chaveSub);
      if (idxHeading < 0) continue;
      const aposHeading = resultado.indexOf('</h3>', idxHeading);
      if (aposHeading < 0) continue;
      const inicioCorpo = aposHeading + 5;
      const resto = resultado.slice(inicioCorpo);
      const proxCorteMatch = resto.match(/<(?:h2|h3|hr)\b/i);
      const posInsercao = proxCorteMatch ? inicioCorpo + proxCorteMatch.index : resultado.length;
      resultado = `${resultado.slice(0, posInsercao)}\n${htmlExtra.trim()}\n${resultado.slice(posInsercao)}`;
    }
  }

  // 2. Complementos inseridos no fechamento de seções de bloco (<h2> ou <h3> quando a aula usa <h3>)
  if (enriquecimento.notasPorBloco && typeof enriquecimento.notasPorBloco === 'object') {
    const tagFechamento = usaH3ComoBloco ? '</h3>' : '</h2>';
    const regexProxCorte = usaH3ComoBloco ? /<(?:h2|h3|hr)\b/i : /<(?:h2|hr)\b/i;
    for (const [chaveBloco, htmlExtra] of Object.entries(enriquecimento.notasPorBloco)) {
      if (!chaveBloco || !htmlExtra) continue;
      const idxHeading = resultado.indexOf(chaveBloco);
      if (idxHeading < 0) continue;
      const aposHeading = resultado.indexOf(tagFechamento, idxHeading);
      if (aposHeading < 0) continue;
      const inicioCorpo = aposHeading + tagFechamento.length;
      const resto = resultado.slice(inicioCorpo);
      const proxCorteMatch = resto.match(regexProxCorte);
      const posInsercao = proxCorteMatch ? inicioCorpo + proxCorteMatch.index : resultado.length;
      resultado = `${resultado.slice(0, posInsercao)}\n${htmlExtra.trim()}\n${resultado.slice(posInsercao)}`;
    }
  }

  // 3. Abertura editorial e fechamento filosófico (respeitando hierarquia <h2> vs. <h3> da aula)
  const ajustarNivel = (blocoHtml) => {
    if (!blocoHtml) return '';
    const limpo = blocoHtml.trim();
    if (!usaH3ComoBloco) return limpo;
    return limpo.replace(/<h2(\b[^>]*)>/gi, '<h3$1>').replace(/<\/h2>/gi, '</h3>');
  };

  const partes = [];
  if (enriquecimento.abertura) partes.push(ajustarNivel(enriquecimento.abertura));
  partes.push(resultado.trim());
  if (enriquecimento.fechamento) partes.push(ajustarNivel(enriquecimento.fechamento));

  return partes.join('\n\n<hr/>\n\n');
}
