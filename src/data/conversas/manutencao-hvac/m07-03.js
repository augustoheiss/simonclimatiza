// src/data/conversas/manutencao-hvac/m07-03.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Curso de Manutenção Avançada HVAC · Aula m07-03
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'manutencao-hvac',
  aulaId: 'm07-03',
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
      texto: 'Segunda-feira, 9h00. Escritório técnico. Uma pilha de ordens de serviço em papel manchadas de óleo disputa espaço com três planilhas batizadas de "PMOC_FINAL_v7.xlsx", enquanto Dona Marta atende um cliente hospitalar cobrando o histórico de um chiller pra auditoria sanitária.',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'alerta',
      texto: 'Tá vendo o perigo da manutenção em papel? HVAC consome cerca de **40%** da energia do prédio, e descumprir o **PMOC** (acima de **60.000 BTU/h** / **5 TR**) rende multas de **R$ 2.000** a **R$ 1.500.000** — fora interdição da Vigilância!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'os sistemas HVAC representam de forma consistente cerca de 40% do consumo total de energia de um edifício',
        },
        {
          campo: 'infobox_campo',
          trecho: 'capacidade acumulada acima de 60.000 BTU/h (5 TR), expõe as empresas a multas administrativas pesadas que variam de R$ 2.000 a R$ 1.500.000',
        },
      ],
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'animado',
      texto: 'E olha a conta que convence qualquer diretor: sair do "apaga-incêndio" pra um **CMMS** estruturado entrega ROI de **545%**, **70%** menos quebras e corte de **50%** nos custos totais de manutenção — além de estender o ativo de 10–12 pra 15–20 anos!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'retorno sobre o investimento (ROI) documentado de 545%. Além disso, instalações que implementam um Sistema Computadorizado de Gerenciamento de Manutenção (CMMS - Computerized Maintenance Management System) estruturado experimentam 70% menos quebras de equipamentos e obtêm uma redução de 50% nos custos totais de manutenção',
      },
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'Mas CMMS começa no **Cadastro de Ativos** limpo seguindo a **ASHRAE 180**: `Local → Edifício → Andar/Zona → Sistema → Componente`, com plaqueta (*nameplate*), carga de refrigerante e **QR Code industrial** na carcaça garantindo comprovação física de presença!',
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'serio',
      texto: 'E aplicativo móvel SEM **modo offline** não serve pra HVAC! Em subsolo blindado de hospital ou casa de máquinas sem sinal, o técnico precisa rodar checklists sazonais obrigatórios (com foto e medições) offline e sincronizar quando subir!',
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'bem-humorado',
      texto: 'E pra matar as "viagens perdidas", usamos **kitting preventivo** de peças e estoque inteligente: falta de consumível básico gera até **35%** do aumento do MTTR, enquanto a logística digital eleva precisão de inventário de **78%** pra **99%**!',
      fonte: [
        {
          campo: 'infobox_campo',
          trecho: 'Até 35% do aumento do MTTR em reparos de chillers centrais é causado por faltas de consumíveis básicos',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Elevada de 78% para **99%**',
        },
      ],
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'Um chiller hospitalar do Centro Cirúrgico para (Emergência, SLA < 2h). Perto dali só há um auxiliar sem certificação vigente; o técnico certificado (PMOC / credencial R-410A) está a 25 minutos. Como o motor de Skill Matching do CMMS deve agir?',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Técnico Certificado (Registro PMOC / Credencial R-410A)',
      },
      opcoes: [
        {
          id: 'a',
          texto: 'Bloquear o despacho do auxiliar para o chiller crítico (risco legal e de segurança) e despachar o técnico certificado priorizado no GPS, destinando o auxiliar a rotinas compatíveis como troca de filtros MERV-13 com foto geolocalizada.',
          ideal: true,
          reacao: [
            {
              quem: 'marta',
              emocao: 'aprovando',
              texto: 'Governança nota dez! Despacho não é rodízio cego: **Skill Matching** protege vidas, evita multas regulatórias e ainda otimiza custo — sem queimar hora de técnico sênior trocando filtro plissado!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Mandar o auxiliar abrir o circuito de refrigerante do chiller logo para ganhar 25 minutos no relógio do SLA.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Operação ilegal e perigosa! Técnico sem credencial em central hospitalar crítica viola a Lei do PMOC e pode transformar uma falha simples em acidente grave!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Colocar o chamado hospitalar na fila "Diferido" até a próxima preventiva mensal programada.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Centro Cirúrgico parado é **Emergência Máxima** (contorna toda a fila padrão)! "Diferido" só existe para detalhes cosméticos aguardando a próxima visita!',
            },
          ],
        },
      ],
    },
    {
      id: 'fala-6',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'Olha os 5 **KPIs** que provam valor no painel (Tabela 7.3.2): **MTBF** subindo, **MTTR** `< 2,5 h`, **PMC > 90%**, **FTFR > 82%** e manutenção reativa **< 20%** (80% preventiva)! Abaixo de **90%** no PMC, os incêndios voltam rapidinho!',
      fonte: [
        {
          campo: 'tabelas_html',
          trecho: '> 90% de Conformidade',
        },
        {
          campo: 'tabelas_html',
          trecho: '> 82% de Taxa de Sucesso',
        },
        {
          campo: 'tabelas_html',
          trecho: '< 20% Reativa (80% Preventiva)',
        },
      ],
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'serio',
      texto: 'Nos disparos de preventiva, saia do calendário puro: horímetro via BMS acompanha horas reais e sensores IIoT cortam até **43%** do *downtime* — além de vigiar vazamentos de refrigerante (≥ 6,8 kg: **10%** conforto / **20%** comercial)!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'redução de até 43% no tempo de inatividade não planejado',
        },
        {
          campo: 'conteudo_html',
          trecho: '(por exemplo, 20% para refrigeração comercial ou 10% para climatização de conforto)',
        },
      ],
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'didatico',
      texto: 'E escolha o software pelo perfil certo (Tabela 7.3.4): **ServiceTitan** (> 10 técnicos terceirizados), **FieldEdge** (2–10 técnicos + *flat-rate*), **Fiix/UpKeep** (equipes internas prediais), **Maintenance Connection** (campi/hospitais) e **Tractian** (IIoT + PMOC Brasil)!',
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'curioso',
      texto: 'Pra convencer o financeiro de um retrofit sem achismo, o CMMS monitora a eficiência energética **EER = BTU/h ÷ Watts**! Se um medidor registrou **25.500 BTU** removidos em 3 horas consumindo 1.850 Wh, qual é o **EER** real dessa máquina?',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'um sistema removendo 25.500 BTUs em um período de 3 horas enquanto consome 1.850 Watts-hora de eletricidade',
      },
    },
    {
      id: 'fala-10',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'animado',
      texto: 'Boa! Primeiro acho a taxa horária de calor removido e a potência média em watts nas três horas, depois divido uma pela outra — manda pra calculadora!',
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Inteligência Energética no CMMS — Cálculo Real de EER',
      formula: 'EER = (BTU ÷ horas) ÷ (Wh ÷ horas) = BTU/h ÷ W',
      enunciado: 'Um submedidor integrado ao CMMS registrou um sistema removendo **25.500 BTU** ao longo de **3** horas, consumindo **1.850** Wh no mesmo período. Qual é a Taxa de Eficiência Energética (**EER**) calculada pelo sistema?',
      leituras: [
        { rotulo: 'Calor Removido em 3 h', valor: '25.500 BTU (÷ 3 h = 8.500 BTU/h)' },
        { rotulo: 'Energia Consumida em 3 h', valor: '1.850 Wh (÷ 3 h = 616,67 W)' },
        { rotulo: 'Referência de 1 TR', valor: '12.000 BTU/h' },
      ],
      unidade: 'EER',
      respostaCorreta: 13.8,
      tolerancia: 0.2,
      opcoesRapidas: [4.6, 8.5, 13.8, 15],
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'um sistema removendo 25.500 BTUs em um período de 3 horas enquanto consome 1.850 Watts-hora de eletricidade:',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Calor removido por hora: 25.500 / 3 = 8.500 BTU/h.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'EER = 8.500 / 616,67 ≈ 13,8.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'equivale a remover 12.000 BTUs de energia térmica por hora',
        },
      ],
      explicacaoSucesso: [
        {
          quem: 'bia',
          emocao: 'animado',
          texto: 'Cravado! `8.500 ÷ 616,67 ≈ 13,8` de **EER**! Se essa curva cair ao longo dos meses por condensador sujo ou vazamento, o CMMS dispara uma OS investigativa antes de a conta de luz explodir!',
        },
      ],
      explicacaoErro: [
        {
          quem: 'simon',
          emocao: 'didatico',
          texto: 'Divide os dois lados por 3 horas: **8.500 BTU/h** ÷ `616,67 W` = `13,8`! (Cuidado pra não dividir por 3 só o numerador!)',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Calor removido por hora: 25.500 / 3 = 8.500 BTU/h.',
          },
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'O CMMS Caro que Virou Elefante Branco em Sessenta Dias',
      falas: [
        {
          quem: 'marta',
          emocao: 'serio',
          texto: 'Uma rede comercial comprou o CMMS mais caro do mercado e despejou planilhas velhas sem limpeza ("lixo entra, lixo sai"), sem piloto em campo e com etiquetas de papel no telhado!',
        },
        {
          quem: 'simon',
          emocao: 'ironico',
          texto: 'Em um mês as etiquetas descolaram no sol, o sistema gerava preventiva pra chiller já sucateado e os técnicos boicotaram o app travado no subsolo!',
        },
        {
          quem: 'bia',
          emocao: 'aprovando',
          texto: 'Na virada séria, seguimos o **Roadmap de 4 Fases**: saneamento ASHRAE 180, QR Code industrial + teste offline, piloto com **Técnicos Campeões** e auditoria de 90 dias pra calibrar o estoque — sucesso absoluto!',
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'Disparos de manutenção preventiva baseados exclusivamente em calendário fixo são sempre mais eficientes do que disparos por horímetro do BMS ou sensores IIoT baseados na condição.',
      verdade: false,
      explicacao: [
        {
          quem: 'bia',
          emocao: 'didatico',
          texto: 'Mito! Calendário fixo gera manutenção desnecessária em máquinas reserva paradas; horímetro acompanha o uso real e sensores IIoT baseados na condição reduzem até **43%** do *downtime* não planejado!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'redução de até 43% no tempo de inatividade não planejado',
          },
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'Quando os custos acumulados de manutenção corretiva e peças de um equipamento antigo se aproximam ou superam 50% do seu valor de substituição total, o relatório de Custo por Ativo do CMMS embasa a troca por CapEx.',
      verdade: true,
      fonte: {
        campo: 'conteudo_html',
        trecho: 'começam a se aproximar ou exceder 50% do seu valor de substituição total, o CMMS sinaliza automaticamente o ativo.',
      },
      explicacao: [
        {
          quem: 'marta',
          emocao: 'aprovando',
          texto: 'Verdade! Junto com a queda de COP/EER e um *payback* simples abaixo de 18 meses, esse dado transforma uma conversa de "gasto" em investimento aprovado pela diretoria!',
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'W. Edwards Deming e a Diferença Entre Medir e Adivinhar',
      falas: [
        {
          quem: 'marta',
          emocao: 'filosofico',
          texto: 'W. Edwards Deming revolucionou a indústria moderna ensinando que sem dados confiáveis você é apenas mais uma pessoa com uma opinião — mas dados sujos num sistema bonito continuam produzindo decisões erradas.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'Um CMMS bem alimentado tira a manutenção das sombras: o técnico chega com a peça certa no carro, o cliente acompanha tudo no portal, a Lei do PMOC fica blindada e o financeiro enxerga o ROI real.',
        },
      ],
      principio: 'W. Edwards Deming na oficina: saneie o cadastro ASHRAE 180, respeite quem usa o app no subsolo e deixe os KPIs guiarem o orçamento.',
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'Uma operação comercial (> 60.000 BTU/h) sofre com trabalho reativo em 55%, viagens de retorno por falta de filtros/correias e risco de multa PMOC. Qual combinação de ações no CMMS resolve a causa raiz?',
      fonte: {
        campo: 'infobox_campo',
        trecho: 'acima de 60.000 BTU/h (5 TR)',
      },
      opcoes: [
        {
          id: 'a',
          texto: 'Saneamento ASHRAE 180 com QR Codes nas máquinas, kitting preventivo de consumíveis (meta FTFR > 82%, MTTR < 2,5 h), checklists PMOC digitais obrigatórios no app offline e rotina para levar PMC > 90% e reativo < 20%.',
          correta: true,
          fonte: [
            {
              campo: 'tabelas_html',
              trecho: '> 82% de Taxa de Sucesso',
            },
            {
              campo: 'tabelas_html',
              trecho: '> 90% de Conformidade',
            },
            {
              campo: 'tabelas_html',
              trecho: '< 20% Reativa (80% Preventiva)',
            },
          ],
          feedback: [
            {
              quem: 'marta',
              emocao: 'animado',
              texto: 'Plano completo de virada! Corta o prêmio de compras emergenciais (de **18%** pra **5%**), elimina retornos, protege contra multas e profissionaliza a operação inteira!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'Reduzido de 18% para apenas **5%**',
              },
            },
          ],
        },
        {
          id: 'b',
          texto: 'Importar todas as planilhas Excel antigas sem revisar, proibir o uso de aplicativo móvel e comprar peças somente quando o chiller parar.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Receita pronta de fracasso: "lixo entra, lixo sai", estoque zerado explode o MTTR com fretes de urgência (+**18%**) e mantém o time apagando incêndio!',
              fonte: {
                campo: 'conteudo_html',
                trecho: '+18% de custo de aquisição adicional',
              },
            },
          ],
        },
        {
          id: 'c',
          texto: 'Aumentar o estoque de peças obsoletas para 30% do almoxarifado e desligar os alertas de conformidade de refrigerantes.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'média da indústria de 30%',
          },
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'O alvo do CMMS é derrubar peças obsoletas de **30%** pra **10%** e automatizar os alertas de vazamento de refrigerantes pra blindar a empresa!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'média da indústria de 30% para apenas **10%**',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Consulte as Tabelas 7.3.1 a 7.3.5 (**ASHRAE 180, KPIs MTBF/MTTR/PMC/FTFR, Inventário MRO, Comparativo de CMMS e Roadmap de 4 Fases**) na aba **Bancada** (Tabelas).',
      alvo: { aba: 'tabelas' },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Base & Campo:** hierarquia **ASHRAE 180**, *nameplate* + perfil de refrigerante, **QR Code** industrial, app **offline**, *Skill Matching* e **kitting** (precisão **99%**, `FTFR > 82%`).',
        '**KPIs & Energia:** **PMC > 90%**, reativo **< 20%**, `MTTR < 2,5 h`, monitoramento de **EER/COP** e regra dos **50%** no Custo por Ativo pra justificar *retrofit*.',
        '**Virada Sem Trauma:** ROI de **545%** (**-70%** quebras, **-50%** custo), **PMOC** blindado (**R$ 2.000** a **R$ 1.500.000**) e **Roadmap de 4 Fases** com Técnicos Campeões + auditoria de 90 dias!',
      ],
      proxima: 'Módulo 7 fechado! Agora entramos no Módulo 8 — a reta final do Curso 2: Gestão de Relacionamento com Clientes, Relatórios Executivos, Contratos PMOC e Ética Profissional!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Elevada de 78% para **99%**',
        },
        {
          campo: 'tabelas_html',
          trecho: '> 82% de Taxa de Sucesso',
        },
        {
          campo: 'tabelas_html',
          trecho: '> 90% de Conformidade',
        },
        {
          campo: 'tabelas_html',
          trecho: '< 20% Reativa (80% Preventiva)',
        },
        {
          campo: 'conteudo_html',
          trecho: 'exceder 50% do seu valor de substituição total',
        },
        {
          campo: 'conteudo_html',
          trecho: '(ROI) documentado de 545%. Além disso, instalações que implementam um Sistema Computadorizado de Gerenciamento de Manutenção (CMMS - Computerized Maintenance Management System) estruturado experimentam 70% menos quebras de equipamentos e obtêm uma redução de 50% nos custos totais de manutenção',
        },
        {
          campo: 'infobox_campo',
          trecho: 'R$ 2.000 a R$ 1.500.000',
        },
      ],
    },
  ],
};
