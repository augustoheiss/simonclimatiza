// src/data/conversas/manutencao-hvac/m08-01.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Curso de Manutenção Avançada HVAC · Aula m08-01
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'manutencao-hvac',
  aulaId: 'm08-01',
  status: 'publicado',
  revisao: {
    tecnica: 'Simon Souza — Revisão Técnica Integral',
    data: '2026-12-05',
  },
  cenario: 'casa-de-maquinas',
  duracaoMin: 12,
  beats: [
    {
      id: 'cena-1',
      tipo: 'cena',
      texto: 'Terça-feira, 10h00. Escritório técnico. Juninho entrega um relatório de uma única linha dizendo "troquei filtro e limpei dreno", sem foto, sem medições e sem termo assinado pro contator carbonizado que o cliente pediu pra deixar pro mês seguinte.',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'ironico',
      texto: 'Se eu mandar esse bilhete pro diretor financeiro, ele acha que pagou caro pra alguém passar um pano! Relatório profissional traduz engenharia em dinheiro, prova trabalho feito e blinda a empresa na Justiça!',
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'didatico',
      texto: 'Começa pelo **Resumo Executivo**: nunca escreva só "troquei filtro". Escreva: "Fluxo restaurado, corrente do ventilador reduzida em **12%** baixando o consumo elétrico e risco biológico eliminado no dreno!" — aí o gestor vê valor na primeira linha!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'reduzindo a corrente do motor do ventilador em 12% para diminuir o consumo de energia',
      },
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'animado',
      texto: 'Na técnica, prove Antes e Depois com medições: **ΔT** (meta **16°F a 20°F** / **9°C a 11°C** a **400 CFM**/TR), superaquecimento, subresfriamento e amperagem RLA — usando **QR Code** (**-80%** busca e zero dos **23%** de erro de lançamento)!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'metas de ΔT projetadas pelos fabricantes varia entre 16°F e 20°F (9°C a 11°C) com base em configurações de fluxo de ar de 400 CFM por tonelada de refrigeração (TR).',
        },
        {
          campo: 'conteudo_html',
          trecho: 'taxa de erro de 23% de ordens de serviço registradas na unidade incorreta',
        },
        {
          campo: 'conteudo_html',
          trecho: 'reduzindo o tempo de busca em 80%',
        },
      ],
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'serio',
      texto: 'Toda visita exige a **Auditoria Fotográfica de 6 Pontos**: plaqueta, serpentinas (Antes/Depois com *ghost overlay*!), elétrica, filtros, dreno e danos estruturais — sempre com foto macro + contexto, luz auxiliar e metadados **EXIF (GPS + Timestamp + Hash)**!',
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'didatico',
      texto: 'Pro público não técnico, use o **Semáforo (Verde/Amarelo/Vermelho)**, a expectativa de vida **ASHRAE** (ex.: Rooftop 15 anos, Chiller Centrífugo 23 anos) e **Orçamentos Vivos** (*Bom/Muito Bom/Excelente*), que sobem o tíquete médio em até **28%**!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'eleva os tíquetes médios de instalação em até 28%',
      },
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'Durante uma preventiva, você encontra um contator severamente carbonizado com risco iminente de incêndio (ou trocador de calor trincado com risco de CO — Nível 1 Segurança). O gestor predial recusa o reparo imediato por falta de verba. O que fazer?',
      opcoes: [
        {
          id: 'a',
          texto: 'Desligar/sinalizar em LOTO conforme segurança, registrar foto com EXIF GPS/timestamp e coletar assinatura eletrônica do gestor na cláusula de Isenção de Responsabilidade (Hold Harmless) no app antes de encerrar a OS.',
          ideal: true,
          reacao: [
            {
              quem: 'marta',
              emocao: 'aprovando',
              texto: 'Blindagem jurídica absoluta! "Aviso verbal" evapora na primeira audiência — só o termo **Hold Harmless** assinado no app transfere formalmente o risco de volta ao proprietário do edifício!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Avisar o zelador verbalmente no corredor, manter o equipamento ligado e escrever apenas "cliente ciente" sem assinatura.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Suicídio jurídico! Se ocorrer incêndio ou intoxicação semanas depois, sem assinatura expressa de assunção de risco a empresa e o técnico respondem civil e criminalmente!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Classificar o defeito como Nível 4 (Conforto) para não assustar o cliente e agendar o reparo para o ano seguinte.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Jamais suavize risco à vida ou incêndio! A Matriz de 4 Níveis coloca **Segurança** sempre em Nível 1 com ação imediata!',
            },
          ],
        },
      ],
    },
    {
      id: 'fala-6',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'serio',
      texto: 'E no Brasil o relatório tem peso de lei: acima de **60.000 BTU/h** (**5 TR**), o **PMOC** (Lei 13.589/2018) exige **ART/TRT** (CREA/CFT) e análise semestral **RE-09/2003** da ANVISA — multas vão de **R$ 2.000,00** a **R$ 1.500.000,00** e há risco penal (Art. 132)!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'capacidade instalada total superior a 60.000 BTU/h (aproximadamente 5 TR).',
        },
        {
          campo: 'conteudo_html',
          trecho: 'as penalidades financeiras variam de R$ 2.000,00 a R$ 1.500.000,00',
        },
      ],
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'didatico',
      texto: 'Nunca misture todas as recomendações num textão! Separe na **Matriz de 4 Níveis**: 1. **Segurança** (imediato/LOTO), 2. **Confiabilidade** (7–14 dias), 3. **Eficiência** (próximos 30 dias) e 4. **Conforto** (eletivo)!',
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'animado',
      texto: 'E o ouro pro relatório vender sozinho é o **ROI da Manutenção**: somamos economia de energia (**5% a 20%** — negligência desperdiça até **30%**!), reparos emergenciais evitados (3× a 5× mais caros!) e paradas evitadas!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'redução de 5% a 20% no consumo anual de eletricidade.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'desperdícios de energia não detectados de até 30% em sistemas sem manutenção.',
        },
      ],
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'curioso',
      texto: 'Vamos fechar a conta de **ROI** pro relatório de um **Supermercado Médio (50 HP)**! Contrato anual de **R$ 15.000,00** gerou **R$ 24.000,00** em energia, **R$ 12.000,00** em reparos evitados e **R$ 9.000,00** em paradas evitadas. Qual o ROI líquido em %?',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Supermercado Médio (50 HP)',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Custo Contrato Anual (Investimento):R$ 15.000,00 Economia em Faturas Elétricas:+ R$ 24.000,00 Economia com Reparos Emergenciais:+ R$ 12.000,00 Redução de Custos de Inatividade:+ R$ 9.000,00',
        },
      ],
    },
    {
      id: 'fala-10',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'animado',
      texto: 'Opa! Primeiro somo os três ganhos pra achar a economia total, subtraio o investimento do contrato e divido pelo investimento — nada de esquecer de abater o custo!',
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Relatório Executivo — Cálculo de ROI da Manutenção Preventiva',
      formula: 'ROI (%) = [(Economia Total − Investimento) ÷ Investimento] × 100',
      enunciado: 'Num supermercado (**50 HP**), o contrato anual custou **R$ 15.000,00** e gerou **R$ 24.000,00** em energia + **R$ 12.000,00** em reparos evitados + **R$ 9.000,00** em paradas evitadas. Qual é o **ROI** em **%** para exibir no relatório?',
      leituras: [
        { rotulo: 'Investimento Anual do Contrato', valor: 'R$ 15.000,00' },
        { rotulo: 'Economia Total (24k + 12k + 9k)', valor: 'R$ 45.000,00' },
        { rotulo: 'Payback Simples Resultante', valor: '4,0 meses' },
      ],
      unidade: '%',
      respostaCorreta: 200,
      tolerancia: 1,
      opcoesRapidas: [66.7, 150, 200, 300],
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Supermercado Médio (50 HP)',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Custo Contrato Anual (Investimento):R$ 15.000,00 Economia em Faturas Elétricas:+ R$ 24.000,00 Economia com Reparos Emergenciais:+ R$ 12.000,00 Redução de Custos de Inatividade:+ R$ 9.000,00 Economia Total Gerada:R$ 45.000,00 Economia Líquida Anual:R$ 30.000,00',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Retorno Sobre Investimento (ROI)200.0% Payback Simples 4.0 Meses',
        },
      ],
      explicacaoSucesso: [
        {
          quem: 'marta',
          emocao: 'animado',
          texto: 'Lindo de apresentar na diretoria! `[(45.000 − 15.000) ÷ 15.000] × 100 =` **200.0%** de ROI (economia líquida de **R$ 30.000,00**/ano e payback em 4 meses)! E num Data Center de **200 TR** chega a **308.3%**!',
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'Economia Líquida Anual:R$ 30.000,00',
            },
            {
              campo: 'conteudo_html',
              trecho: 'Retorno Sobre Investimento (ROI)200.0%',
            },
            {
              campo: 'conteudo_html',
              trecho: 'Data Center Grande (200 TR)',
            },
            {
              campo: 'conteudo_html',
              trecho: 'Retorno Sobre Investimento (ROI)308.3%',
            },
          ],
        },
      ],
      explicacaoErro: [
        {
          quem: 'bia',
          emocao: 'didatico',
          texto: 'Não esqueça de subtrair o investimento! Economia líquida = `45.000 − 15.000 =` **R$ 30.000,00**. Dividindo por **R$ 15.000,00** e multiplicando por 100, o ROI exato é **200.0%**!',
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'Custo Contrato Anual (Investimento):R$ 15.000,00',
            },
            {
              campo: 'conteudo_html',
              trecho: 'Economia Líquida Anual:R$ 30.000,00',
            },
            {
              campo: 'conteudo_html',
              trecho: 'Retorno Sobre Investimento (ROI)200.0%',
            },
          ],
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'A Garantia de Compressor que o Metadado EXIF Salvou no Último Minuto',
      falas: [
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'Um compressor comercial queimou dentro do prazo de garantia e o fabricante bateu o pé recusando a troca, alegando "falta de manutenção preventiva comprovada". O cliente olhou torto pra nós na hora!',
        },
        {
          quem: 'bia',
          emocao: 'animado',
          texto: 'Abrimos o portal em nuvem e exportamos todas as visitas com os **6 pontos fotográficos**, coordenadas **GPS**, carimbo de servidor e hash **SHA-256** provando cada limpeza e medição naquela máquina exata!',
        },
        {
          quem: 'marta',
          emocao: 'aprovando',
          texto: 'O fabricante aprovou a garantia sem rebater uma vírgula — esse padrão desarmou **100%** das recusas de garantia no nosso portfólio!',
          fonte: {
            campo: 'infobox_campo',
            trecho: 'Isso desarmou 100% das tentativas de recusa de garantia por parte dos fabricantes em nosso portfólio no último ano.',
          },
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'Um ΔT de 25°F a 30°F no evaporador significa que o equipamento está com desempenho superior e capacidade sobrando.',
      verdade: false,
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Resultado: ΔT = 25°F (13.9°C) Diferencial muito elevado. Indica fluxo de ar insuficiente através do evaporador.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Resultado: ΔT = 30°F',
        },
      ],
      explicacao: [
        {
          quem: 'simon',
          emocao: 'alerta',
          texto: 'Mito clássico! A meta normal é **16°F a 20°F**; bater **25°F** ou **30°F** acusa fluxo de ar estrangulado (filtro saturado, correia frouxa ou soprador fraco) com risco severo de congelamento da serpentina e golpe de líquido!',
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'entre 16°F e 20°F',
            },
            {
              campo: 'conteudo_html',
              trecho: 'Resultado: ΔT = 25°F',
            },
            {
              campo: 'conteudo_html',
              trecho: 'Resultado: ΔT = 30°F',
            },
          ],
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'Documentar condições pré-existentes com fotos, data/hora e GPS ao assumir uma planta nova protege o novo prestador contra responsabilização por negligências de empresas anteriores.',
      verdade: true,
      explicacao: [
        {
          quem: 'marta',
          emocao: 'aprovando',
          texto: 'Verdade! O relatório de *baseline* inicial com evidência fotográfica separa claramente o passivo herdado do seu trabalho técnico dali em diante!',
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'Florence Nightingale e os Dados Que Convencem Quem Assina o Cheque',
      falas: [
        {
          quem: 'marta',
          emocao: 'filosofico',
          texto: 'Em 1858, Florence Nightingale não mudou a saúde pública só escrevendo relatórios longos — ela criou gráficos visuais tão claros que o Parlamento aprovou verbas que antes recusava.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'Um serviço brilhante com relatório medíocre vira custo invisível. Um relatório executivo com fotos Antes/Depois, semáforo de saúde, ROI provado e rigor legal transforma o técnico em parceiro estratégico.',
        },
      ],
      principio: 'Florence Nightingale no relatório: traduza física em impacto financeiro, prove com EXIF, priorize em 4 níveis e colha assinatura quando houver recusa de risco.',
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'Ao finalizar uma preventiva comercial, você precisa apresentar um relatório que convença a diretoria a agir sem paralisá-la com excesso de jargão e elevar a aprovação de melhorias. Qual estrutura entrega o melhor resultado?',
      opcoes: [
        {
          id: 'a',
          texto: 'Resumo executivo traduzindo ganhos em economia/risco, fotos de 6 pontos com EXIF/Antes-Depois, scorecard semáforo, recomendações na Matriz de 4 Níveis (Segurança → Confiabilidade → Eficiência → Conforto) e Orçamento Vivo em 3 opções.',
          correta: true,
          feedback: [
            {
              quem: 'marta',
              emocao: 'animado',
              texto: 'Perfeito! Fala com o engenheiro nos dados termodinâmicos e com o diretor no ROI e semáforo — venda consultiva limpa, transparente e juridicamente blindada!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Lista única sem prioridade com 30 termos técnicos em papel carbono, sem fotos, enviada semanas depois por e-mail.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Lista desorganizada sobrecarrega o gestor e costuma terminar em recusa total de todas as recomendações — além de deixar zero prova documental!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Guardar as fotos apenas na galeria pessoal do celular do técnico e cobrar o cliente sem mostrar o ΔT ou o estado dos filtros.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Foto solta no celular se perde e não gera rastreabilidade na nuvem nem credibilidade pro cliente aprovar trocas e contratos!',
            },
          ],
        },
      ],
    },
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Consulte as Tabelas 8.1.1 a 8.1.4 (**Inventário/Baseline, Matriz de 4 Níveis, KPIs Classe Mundial e Vida Útil Mediana ASHRAE**) na aba **Bancada** (Tabelas).',
      alvo: { aba: 'tabelas' },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Engenharia → Economia:** Resumo Executivo traduzindo ganhos, medições Antes/Depois (**ΔT 16°F–20°F**), **QR Code** (**-80%** busca) e **ROI** provado no relatório.',
        '**Prova Visual & Jurídica:** 6 pontos fotográficos com **EXIF (GPS/Timestamp)** e *ghost overlay*, **Matriz de 4 Níveis**, **Hold Harmless** assinado em recusa Nível 1 e **PMOC** (**ART/TRT** + **RE-09/2003**).',
        '**Expansão Consultiva:** Semáforo Verde/Amarelo/Vermelho, vida útil **ASHRAE** (regra dos **50%** pra CapEx) e **Orçamentos Vivos** em 3 opções (**+28%** no tíquete médio)!',
      ],
      proxima: 'Relatório executivo dominado! Na Aula m08-02 vamos caçar desperdícios invisíveis na conta de luz: Auditoria Energética, Leis de Afinidade em VFDs, PEE/ANEEL e Protocolo IPMVP!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'varia entre 16°F e 20°F',
        },
        {
          campo: 'conteudo_html',
          trecho: 'reduzindo o tempo de busca em 80%',
        },
        {
          campo: 'conteudo_html',
          trecho: 'excedem 50% do valor de depreciação do ativo',
        },
        {
          campo: 'conteudo_html',
          trecho: 'eleva os tíquetes médios de instalação em até 28%',
        },
      ],
    },
  ],
};
