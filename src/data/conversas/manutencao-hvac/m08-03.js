// src/data/conversas/manutencao-hvac/m08-03.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Curso de Manutenção Avançada HVAC · Aula m08-03
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'manutencao-hvac',
  aulaId: 'm08-03',
  status: 'publicado',
  revisao: {
    tecnica: 'Simon Souza — Revisão Técnica Integral',
    data: '2026-12-05',
  },
  cenario: 'resenha-pos-obra',
  duracaoMin: 12,
  beats: [
    {
      id: 'cena-1',
      tipo: 'cena',
      texto: 'Sexta-feira, 17h00. Escritório da Simon Climatização. Juninho chega espantado contando que um concorrente vendeu um contrato anual por metade do preço "só pra entrar no prédio" e ainda sugere comemorar gastando logo o contrato anual pago à vista que caiu na conta em janeiro.',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'risada',
      texto: 'Para o caminhão da pizza, Ju! Dois jeitos certos de quebrar uma empresa de AVAC que parece "cheia de serviço": vender contrato abaixo da margem mínima e achar que dinheiro adiantado em janeiro já é lucro livre pra gastar!',
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'didatico',
      texto: 'Contratos recorrentes tiram a empresa do "apaga-incêndio" — pro cliente dão **70%** menos quebras, **20% a 40%** mais vida útil e **50%** menos custo! Mas exigem **3 níveis**: *Economy*, *Standard* (SLA 4h) e *Premium* (SLA 2h)!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'gera 70% menos falhas catastróficas, estende a vida útil operacional dos equipamentos mecânicos em 20% a 40% e reduz os custos totais de manutenção predial em uma média de 50%.',
      },
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'serio',
      texto: 'E atenção à **falácia da margem mista**: empresa que exibe **52%** consolidado pode ter reparos em **62%** subsidiando instalações em **38%**! Pra entregar lucro líquido de **10% a 20%**, contrato PMOC exige margem bruta mínima de **55% a 60%**!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'margem de lucro líquido consolidada de 10% a 20%',
        },
        {
          campo: 'conteudo_html',
          trecho: 'margem bruta consolidada aparentemente saudável de 52% para toda a empresa. No entanto, este número consolidado frequentemente mascara realidades perigosas: a divisão de serviços e reparos residenciais pode estar gerando uma margem bruta de 62%, enquanto a divisão comercial de novas instalações opera com apenas 38% de margem.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'superar o limite mínimo de 55% de margem bruta, com uma faixa meta recomendada de 55% a 60%.',
        },
      ],
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'animado',
      texto: 'O melhor momento pra fechar recorrência é no *handover* com a **"Certidão de Nascimento"** (sensores + score **95%+**) — ajustando o discurso: **NOI/CapEx** pro proprietário, **PMOC/SLA** pro gestor e **ROI** pro CFO!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'comprovando a eficiência ideal verificada em campo (ex: 95%+).',
      },
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'alerta',
      texto: 'E pra não sangrar margem em campo: contrato tem inventário serializado, exclusões explícitas, reajuste anual (IPCA), renovação automática (aviso 60 dias), checklist móvel contra *pencil whipping* e **callbacks < 2%** do faturamento!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Se os custos de callback ultrapassarem 2% do faturamento semanal da empresa',
      },
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'Um cliente comercial paga 1.200 à vista em janeiro por um contrato anual de quatro visitas trimestrais iguais. Pela contabilidade de regime de competência (IFRS 15 / GAAP), como registrar esse recebimento e a conclusão da 1ª visita?',
      opcoes: [
        {
          id: 'a',
          texto: 'Em janeiro entra no Caixa (+1.200) e vai para o Passivo de Receita Diferida (+1.200), nunca como receita realizada na DRE; só ao concluir cada visita trimestral debita 300 do passivo e reconhece 300 como receita ganha.',
          ideal: true,
          reacao: [
            {
              quem: 'marta',
              emocao: 'animado',
              texto: 'Contabilidade de gente grande! Dinheiro adiantado por visita ainda não entregue é **obrigação** no balanço — respeitar a **Receita Diferida** impede gastar o caixa antes de pagar técnicos e filtros no resto do ano!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Lançar os 1.200 inteiros como lucro líquido já em janeiro e distribuir o caixa, deixando o custo das outras três visitas pro faturamento futuro.',
          reacao: [
            {
              quem: 'marta',
              emocao: 'alerta',
              texto: 'É exatamente assim que empresa "cheia de contratos" quebra no meio do ano por insolvência quando as visitas pré-pagas começam a vencer em massa!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Recusar pagamento anual antecipado mesmo com desconto de 5% e não controlar obrigações no balanço.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'como 5% de desconto caso o cliente pague o valor total do contrato anual à vista',
          },
          reacao: [
            {
              quem: 'bia',
              emocao: 'didatico',
              texto: 'Antecipação com **5%** de desconto é ótimo capital de giro sem juros — desde que fique provisionada na **Receita Diferida** até cada visita ser entregue!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'como 5% de desconto',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'fala-6',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'didatico',
      texto: 'Na operação em escala, gestão manual de 20 contratos queima mais de 10 horas administrativas/mês! Com **FSM/CMMS** automatizando rotas por CEP, estoque móvel nas vans e faturamento, o benchmark cai pra **1 administrativo pra cada 10 técnicos**!',
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'animado',
      texto: 'E pra segurar renovação **> 90%**, faça **Revisão de Negócios Trimestral (QBR)** com o cliente provando **> 98%** de *uptime* (vs. **85%–90%** sem plano), subida do MTBF, queda do MTTR e economia de **15%** na energia — isso mata guerra de preço!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'taxas de renovação anuais superiores a 90%.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'operando com mais de 98% de uptime, reduzindo drasticamente as falhas catastróficas comparadas a sistemas sem manutenção (que apresentam médias de 85% a 90%).',
        },
        {
          campo: 'conteudo_html',
          trecho: 'economias anuais de energia de 15%',
        },
      ],
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'serio',
      texto: 'Na hora de precificar, some tudo de baixo pra cima (*bottom-up*), adicione **15% a 20%** de contingência de risco e **20% a 35%** de adicional de severidade climática (litoral/calor extremo) — e NUNCA deixe uma única conta passar de **30%** do seu MRR!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'taxa de contingência de risco de 15% a 20%',
        },
        {
          campo: 'conteudo_html',
          trecho: 'adicional de severidade ambiental de 20% a 35%',
        },
        {
          campo: 'conteudo_html',
          trecho: 'responder por mais de 30% da receita recorrente mensal (MRR)',
        },
      ],
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'curioso',
      texto: 'Fecha o Curso 2 com a conta que separa quem lucra de quem quebra (Tabela 8.3.2): um contrato de Rooftop **10 TR** tem custo direto anual de 500 USD (400 mão de obra + 60 materiais + 40 logística). Pra atingir **55%** de margem bruta real, qual o preço base?',
      fonte: [
        {
          campo: 'tabelas_html',
          trecho: 'Exemplo Prático (Rooftop Comercial de 10 TR)',
        },
        {
          campo: 'tabelas_html',
          trecho: 'Divisão do Custo pelo fator de margem meta de 55% (0.45).',
        },
      ],
    },
    {
      id: 'fala-10',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'bem-humorado',
      texto: 'Nessa eu não caio mais! Multiplicar por um vírgula cinquenta e cinco é markup enganoso — margem bruta real se calcula dividindo o custo por um menos a margem!',
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Precificação de Contrato PMOC — Margem Bruta Real de 55% (Rooftop 10 TR)',
      formula: 'Preço de Venda = Custo Direto ÷ (1 − Margem Bruta)',
      enunciado: 'Um contrato anual para um Rooftop comercial de **10 TR** soma **500** USD de custo direto (mão de obra + materiais + van). Usando a fórmula de margem bruta real (divisor `1 − 0,55 = 0,45`), qual deve ser o preço base em **USD** antes da contingência?',
      leituras: [
        { rotulo: 'Custo Direto (400 MO + 60 Mat + 40 Van)', valor: '500 USD / ano' },
        { rotulo: 'Margem Bruta Alvo PMOC', valor: '55% (divisor 0,45)' },
        { rotulo: 'Armadilha Clássica', valor: 'Markup × 1,55 dá só 35,5% de margem!' },
      ],
      unidade: 'USD',
      respostaCorreta: 1111,
      tolerancia: 2,
      opcoesRapidas: [775, 909, 1000, 1111],
      fonte: [
        {
          campo: 'tabelas_html',
          trecho: 'Exemplo Prático (Rooftop Comercial de 10 TR)',
        },
        {
          campo: 'tabelas_html',
          trecho: 'Subtotal do Custo de Entrega Soma direta de Mão de Obra + Materiais + Logística. 400 + 60 + 40 = 500 USD 5. Margem de Venda Aplicada Divisão do Custo pelo fator de margem meta de 55% (0.45). 500 div (1 - 0,55) = 1.111 USD',
        },
      ],
      explicacaoSucesso: [
        {
          quem: 'marta',
          emocao: 'animado',
          texto: 'Perfeito! `500 ÷ 0,45 = 1.111 USD` (e somando **15%** de contingência pra máquina antiga fecha em 1.277 USD/ano)! Quem faz `500 × 1,55 = 775` perde mais de 330 dólares em cada contrato!',
          fonte: {
            campo: 'tabelas_html',
            trecho: 'Aplicação de 15% de margem de risco para equipamentos antigos. 1.111 imes 1,15 = 1.277 USD',
          },
        },
      ],
      explicacaoErro: [
        {
          quem: 'bia',
          emocao: 'didatico',
          texto: 'Nunca multiplique por `1,55`! Divida `500` por `(1 − 0,55) = 0,45`: `500 ÷ 0,45 = 1.111 USD` — só assim sobram exatamente **55%** de margem bruta!',
          fonte: {
            campo: 'tabelas_html',
            trecho: '500 div (1 - 0,55) = 1.111 USD',
          },
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'A Empresa que Tinha Metade da Receita num Único Cliente e Quebrou no Verão',
      falas: [
        {
          quem: 'marta',
          emocao: 'serio',
          texto: 'Conhecemos uma mantenedora que dependia em **45%** do seu MRR de uma única administradora predial, tolerava *scope creep* sem cobrar peças extras da van e nunca media *callbacks*!',
          fonte: {
            campo: 'infobox_campo',
            trecho: 'depende em 45% de uma única construtora ou administradora predial.',
          },
        },
        {
          quem: 'simon',
          emocao: 'alerta',
          texto: 'Quando a administradora trocou por um lance mais barato em guerra de preço, o capital de giro evaporou em trinta dias! Sem QBR pra provar valor e sem diversificação, não sobrou fôlego!',
        },
        {
          quem: 'bia',
          emocao: 'aprovando',
          texto: 'A lição ficou cravada na parede: teto máximo de **30%** por conta no MRR, margem bruta **≥ 55%**, estoque móvel rastreado, **callbacks < 2%** e QBR trimestral mostrando economia real!',
          fonte: [
            {
              campo: 'infobox_campo',
              trecho: 'nenhuma conta comercial individual deve representar mais do que 30% da receita recorrente mensal (MRR).',
            },
            {
              campo: 'conteudo_html',
              trecho: 'superar o limite mínimo de 55% de margem bruta',
            },
            {
              campo: 'infobox_campo',
              trecho: 'ultrapassar 2% do total de chamados',
            },
          ],
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'Vender contratos de manutenção preventiva abaixo de 50% de margem bruta como "isca" (loss leader) é seguro porque o volume compensa o suporte administrativo.',
      verdade: false,
      fonte: {
        campo: 'conteudo_html',
        trecho: 'margens brutas de 30% a 50% seriam aceitáveis para contratos sob o pretexto de servirem como isca (loss leader)',
      },
      explicacao: [
        {
          quem: 'marta',
          emocao: 'alerta',
          texto: 'Mito perigoso! Abaixo de **55%** de margem bruta, o contrato não cobre o *overhead* de agendamento, despacho, CMMS e faturamento, gerando rentabilidade líquida negativa em escala!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Uma margem bruta inferior a 55% em um contrato de manutenção é insuficiente para cobrir o suporte administrativo',
          },
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'Na digitalização da equipe de campo, começar equipando primeiro os técnicos mais dispostos/juniores e demonstrando menos retrabalho gera adoção orgânica dos veteranos melhor do que impor mudança abrupta de um dia para o outro.',
      verdade: true,
      explicacao: [
        {
          quem: 'simon',
          emocao: 'aprovando',
          texto: 'Verdade! Gestão de cultura vence na prática: quando o técnico veterano vê o júnior fechando OS sem papelada e sem retorno, ele adota o app por convicção, não por obrigação!',
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'Luca Pacioli e o Fechamento da Jornada de Engenharia e Gestão',
      falas: [
        {
          quem: 'marta',
          emocao: 'filosofico',
          texto: 'Em 1494, o frade matemático Luca Pacioli formalizou as partidas dobradas e ensinou uma verdade que ainda hoje salva empresas: cada recurso que entra traz consigo uma obrigação até ser entregue.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'Você cruzou os oito módulos deste curso: da física de fluidos, elétrica, química da água, VRF, chillers e câmaras frias até FFT, termografia, CMMS e finanças. Técnica impecável + negócio sustentável é o que transforma um técnico em referência nacional.',
        },
      ],
      principio: 'Luca Pacioli na gestão de AVAC: precifique pela margem real, proteja o escopo, entregue acima do esperado com QBR e respeite a Receita Diferida.',
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'Você vai propor um contrato comercial plurianual (3 a 5 anos) para equipamentos envelhecidos em região litorânea (névoa salina) falando com o CFO. Qual estratégia protege sua margem e fecha o negócio?',
      opcoes: [
        {
          id: 'a',
          texto: 'Fazer vistoria inicial de baseline ("Certidão de Nascimento"), apresentar 3 níveis (Economy/Standard/Premium) focados em ROI e previsibilidade OpEx, aplicar margem bruta ≥ 55% + contingência (15–20%) + severidade climática (20–35%), exclusões claras e cláusula de reajuste anual.',
          correta: true,
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'superar o limite mínimo de 55% de margem bruta',
            },
            {
              campo: 'conteudo_html',
              trecho: 'taxa de contingência de risco de 15% a 20%',
            },
            {
              campo: 'conteudo_html',
              trecho: 'adicional de severidade ambiental de 20% a 35%',
            },
          ],
          feedback: [
            {
              quem: 'marta',
              emocao: 'animado',
              texto: 'Masterclass completa! Sem inspeção inicial e exclusões claras, um contrato *All-Inclusive* em máquina velha no litoral quebraria o prestador no primeiro semestre!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Assinar um contrato tudo incluso (Premium) sem vistoria prévia nem cláusula de reajuste inflacionário, cobrando margem de 40% para ganhar do concorrente.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Para margem de 40%: Divida o custo base por 0.60',
          },
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Você assumiu todo o passivo de máquinas velhas no balanço da sua empresa, sem margem (**< 55%**) e sem proteção contra inflação por anos!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'superar o limite mínimo de 55% de margem bruta',
              },
            },
          ],
        },
        {
          id: 'c',
          texto: 'Falar só de termos técnicos de rolamentos pro CFO sem estimativa de economia energética e concentrar 50% do MRR da empresa nesse cliente.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'CFO compra ROI, *payback* e previsibilidade de caixa — e nenhuma conta deve ultrapassar **30%** do seu MRR!',
              fonte: {
                campo: 'infobox_campo',
                trecho: 'mais do que 30% da receita recorrente mensal (MRR).',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Consulte as Tabelas 8.3.1 a 8.3.3 (**Estrutura Jurídica em 8 Seções, Precificação de Rooftop 10 TR e Framework de Venda B2B em 5 Etapas**) na aba **Bancada** (Tabelas).',
      alvo: { aba: 'tabelas' },
      fonte: {
        campo: 'tabelas_html',
        trecho: 'Exemplo Prático (Rooftop Comercial de 10 TR)',
      },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Contrato & Margem:** 3 níveis (*Economy/Standard/Premium*), inventário serializado, exclusões, reajuste IPCA, margem bruta **55%–60%** (`Custo ÷ (1 − Margem)`), contingência **15%–20%** e severidade **20%–35%**.',
        '**Venda & Retenção:** *handover* com **Certidão de Nascimento (95%+)**, discurso por persona (Proprietário / Gestor / CFO) e **QBR** trimestral (**> 98%** *uptime*, **> 90%** renovação).',
        '**Operação & Finanças:** FSM/CMMS (1 admin : 10 técnicos), checklists com GPS contra *pencil whipping*, **callbacks < 2%**, **Receita Diferida** (IFRS/GAAP) e concentração **≤ 30%** do MRR!',
      ],
      proxima: 'Parabéns! Você concluiu todos os 8 Módulos do Curso Completo de Manutenção Avançada de HVAC no Padrão C.A.F.É. v2 — agora é hora de provar domínio nos Desafios Finais de Módulo e aplicar em campo!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'faixa meta recomendada de 55% a 60%.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'taxa de contingência de risco de 15% a 20%',
        },
        {
          campo: 'conteudo_html',
          trecho: 'adicional de severidade ambiental de 20% a 35%',
        },
        {
          campo: 'conteudo_html',
          trecho: 'comprovando a eficiência ideal verificada em campo (ex: 95%+).',
        },
        {
          campo: 'conteudo_html',
          trecho: 'operando com mais de 98% de uptime',
        },
        {
          campo: 'conteudo_html',
          trecho: 'taxas de renovação anuais superiores a 90%.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'ultrapassarem 2% do faturamento semanal',
        },
        {
          campo: 'infobox_campo',
          trecho: 'mais do que 30% da receita recorrente mensal (MRR).',
        },
      ],
    },
  ],
};
