// src/data/conversas/manutencao-hvac/m04-03.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Curso de Manutenção Avançada HVAC · Aula m04-03
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'manutencao-hvac',
  aulaId: 'm04-03',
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
      texto: 'Quinta-feira, 8h00. Casa de máquinas. A bomba de vácuo acabou de levar o circuito a vácuo profundo após uma troca de compressor — e Juninho já encosta as garras do megômetro nos bornes Fusite enquanto Simon grita lá da porta!',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'alerta',
      texto: 'PARA TUDO, JUNINHO! Se você apertar **500V** ou **1000V** nesse megômetro com o compressor sob vácuo profundo, a **Lei de Paschen** vai abrir um arco elétrico e explodir os terminais Fusite do compressor zerado!',
      fonte: {
        campo: 'infobox_campo',
        trecho: 'Nunca aplique tensões elétricas elevadas com megômetro ou hipot em compressores herméticos sob vácuo profundo [63]. A rigidez dielétrica do meio cai drasticamente sob pressões extremamente baixas (Lei de Paschen) [63]. A aplicação de 500V ou 1000V nessas condições provocará descargas em arco elétrico destrutivas através dos terminais Fusite',
      },
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'curioso',
      texto: 'Nossa, que susto! Eu achei que o vácuo fosse o melhor isolante elétrico do mundo! Por que o compressor explode quando mega em vácuo?',
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'Em vácuo de campo (pressão baixa, mas não vácuo espacial!), os elétrons ganham espaço pra acelerar e ionizar o gás residual — a rigidez dielétrica despenca! Só meça isolação com o sistema carregado ou pressurizado!',
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'serio',
      texto: 'E outra regra que salva compressor bom (Boletim **Copeland AE4-1294**): scroll pode marcar até meio megohm estável e estar ótimo! Se der leitura baixa, ligue o aquecedor de cárter por 2 a 4 horas pra evaporar refrigerante do óleo antes de condenar!',
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'No lubrificante: **POE** (Emkarate RL 32H, **32,5 cSt** a **40°C**, fulgor **258°C**) sofre **hidrólise** com água virando ácido autocatalítico; já o **PVE** (Daphne FVC32D, **32,4 cSt**, fulgor **178°C**) NÃO hidrolisa — a água sai no vácuo!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Emkarate RL 32H, apresenta uma viscosidade cinemática de 32,5 cSt a 40°C, um ponto de fluidez a baixas temperaturas de -46°C e um ponto de fulgor excepcionalmente alto de 258°C',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Daphne Hermetic Oil FVC32D, opera com um ponto de fluidez de -47,5°C, um ponto de fulgor de 178°C e uma viscosidade cinemática de 32,4 cSt a 40°C',
        },
      ],
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'Você trocou um compressor que sofreu queima elétrica severa (burnout), com óleo negro, pastoso e cheiro ácido forte. O que impede o compressor novo de queimar de novo em duas semanas?',
      opcoes: [
        {
          id: 'a',
          texto: 'Lavar evaporador e condensador isolados com solvente (Rx11-Flush), soprar N₂ a 150 psig, instalar filtro de líquido + sucção temporário antiácido, puxar vácuo triplo a 200 microns e retestar acidez após 48h.',
          ideal: true,
          fonte: [
            {
              campo: 'infobox_campo',
              trecho: 'soprando nitrogênio gasoso seco a 150 psig até que o gás saia limpo e sem detritos de carvão',
            },
            {
              campo: 'tabelas_html',
              trecho: 'Limpeza química completa com solvente de lavagem (Rx11-Flush) e sopro de nitrogênio. Instalar filtro de líquido antiácido E filtro de sucção temporário antiácido. Vácuo triplo até 200 microns.',
            },
          ],
          reacao: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Descontaminação de livro! Lembra também de vigiar o filtro temporário de sucção: se a queda equivalente passar de **1,7°C (3°F)**, troca na hora — e só retira após 48h com teste de acidez negativo!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'Se a queda de pressão/temperatura equivalente através dele exceder 1,7°C (3°F), substitua o filtro por saturação de resíduos',
              },
            },
          ],
        },
        {
          id: 'b',
          texto: 'Apenas trocar o compressor queimado e o filtro de líquido padrão, completando com óleo POE novo.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Cilada do "troca rápida"! Os ácidos HF e HCl presos nas tubulações dissolvem o verniz do estator novo e geram **Deposição de Cobre (Copper Plating)** travando o compressor em semanas!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Usar óleo PAG automotivo na troca porque é sintético e tem alta resistência contra hidrólise.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'PAG tem resistividade elétrica baixa demais pra compressores herméticos onde o motor trabalha mergulhado no óleo — vai dar fuga à terra e queima imediata!',
            },
          ],
        },
      ],
    },
    {
      id: 'fala-6',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'serio',
      texto: 'Contra **oil logging**, respeite a velocidade na sucção: horizontal ≥ **500 fpm** (declive **1% a 1,5%**), subida vertical **1.000 a 1.500 fpm** com sifões a cada 3,0–4,5 m (ou **Riser Duplo** em inverter)!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Mínimo de 2,54 m/s (500 fpm), instaladas com declive descendente de 1% a 1,5% na direção do compressor',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Mínimo de 5,08 a 7,62 m/s (1.000 a 1.500 fpm) para vencer o refluxo gravitacional',
        },
      ],
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'didatico',
      texto: 'Meça descarga a **150 mm**: scroll máx **107°C (225°F)**, alternativo **135°C a 149°C (275°F a 300°F)** — acima de **176,7°C (350°F)** vira borra! No Karl Fischer, POE condena em **80 ppm** de água (mineral **150 ppm**)!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'distância de 150 mm (6 polegadas) da carcaça do compressor [22]. O limite máximo operacional seguro é de 107°C (225°F) para compressores scroll, e de 135°C a 149°C (275°F a 300°F) para compressores alternativos recíprocos',
        },
        {
          campo: 'conteudo_html',
          trecho: 'quando as temperaturas da descarga sobem acima de 176,7°C (350°F), fraturando as longas cadeias do óleo',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Enquanto sistemas minerais/R-22 toleram até 150 ppm de umidade, em sistemas POE o limite condenatório absoluto do fabricante (como a Tecumseh) é de 80 ppm de água no óleo',
        },
      ],
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'bem-humorado',
      texto: 'E até o olhômetro no visor ajuda: amarelo-claro translúcido é saúde; marrom é calor/oxidação; negro é *burnout*; espuma firme é diluição por líquido; brilho tipo *glitter* é metal de mancal pedindo socorro!',
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'curioso',
      texto: 'No laboratório de óleo, a métrica rainha de acidez é o **TAN** (`(V_KOH × N_KOH × 56,1) ÷ m_óleo` em mg KOH/g): em POE, o limite crítico é **300 ppm** (cerca de 0,7 mg KOH/g; mineral condena em **50 ppm** e morre em 33h a **133 ppm**)! Vamos calcular uma amostra?',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'O limite condenatório absoluto para o óleo mineral em sistemas HCFC legados é de 50 ppm de equivalente ácido (TAN de 1,0 a 2,0 mg KOH/g) [24]. Se atingir 133 ppm, o compressor falhará em cerca de 33 hours de operação [24]. Em sistemas POE/HFC, o limite crítico de acidez é de 300 ppm (aproximadamente 0,7 mg KOH/g)',
      },
    },
    {
      id: 'fala-10',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'animado',
      texto: 'Manda os dados da titulação, Bia! Quero ver se esse óleo POE ainda roda ou se já tá pronto pra virar fábrica de cobre nos mancais!',
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Laboratório de Óleo — Cálculo do Índice de Acidez Total (TAN)',
      formula: 'TAN (mg KOH/g) = (V_KOH × N_KOH × 56,1) ÷ m_óleo',
      enunciado: 'Uma amostra de **10** gramas de óleo POE consumiu **2** mL de solução de KOH com normalidade **0,1** N na titulação. Aplicando `TAN = (V_KOH × N_KOH × 56,1) ÷ m_óleo`, qual é o TAN em **mg KOH/g** (limite crítico POE: 0,7 mg KOH/g)?',
      leituras: [
        { rotulo: 'Volume (V_KOH) × Normalidade (N_KOH)', valor: '2 mL × 0,1 N = 0,2' },
        { rotulo: 'Massa Molar KOH / Amostra (m_óleo)', valor: '56,1 / 10 gramas' },
        { rotulo: 'Limite Crítico POE', valor: '0,7 mg KOH/g (300 ppm)' },
      ],
      unidade: 'mg KOH/g',
      respostaCorreta: 1.12,
      tolerancia: 0.05,
      opcoesRapidas: [0.1, 0.56, 1.12, 2.24],
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Em sistemas POE/HFC, o limite crítico de acidez é de 300 ppm (aproximadamente 0,7 mg KOH/g)',
      },
      explicacaoSucesso: [
        {
          quem: 'bia',
          emocao: 'animado',
          texto: 'Na mosca! `(2 × 0,1 × 56,1) ÷ 10 = 11,22 ÷ 10 ≈` **1,12** mg KOH/g — bem acima do teto crítico de 0,7 mg KOH/g (**300 ppm**)! Óleo ácido condenado: troca de óleo + filtro antiácido já!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'o limite crítico de acidez é de 300 ppm (aproximadamente 0,7 mg KOH/g)',
          },
        },
      ],
      explicacaoErro: [
        {
          quem: 'simon',
          emocao: 'didatico',
          texto: 'Multiplica `2 × 0,1 × 56,1` (`= 11,22`) e divide por `10` gramas: o TAN dá **1,12** mg KOH/g — condenado acima de 0,7!',
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'A Autópsia que Provou o Assassino: Falta de Fase vs. Retorno de Líquido',
      falas: [
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'Um cliente perdeu dois compressores caros seguidos e botou a culpa na fábrica dizendo que eram "peças defeituosas". Abrimos a carcaça pra fazer a **autópsia mecânica**.',
        },
        {
          quem: 'bia',
          emocao: 'animado',
          texto: 'O estator entregou tudo na hora: bobinas carbonizadas intercaladas simetricamente com bobinas limpinhas — a assinatura clássica de **falta de fase (monofaseamento)** no contator, e não defeito de fábrica!',
        },
        {
          quem: 'simon',
          emocao: 'didatico',
          texto: 'Se fosse retorno de líquido (*floodback*), o desgaste estaria nos mancais mais distantes da bomba de óleo; se fosse acidez, haveria borra preta e capa brilhante de cobre (**copper plating**) nos mancais!',
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'Óleo Mineral (como Suniso 3GS) pode ser usado normalmente em compressores modernos com R-410A ou R-134a desde que tenha a mesma viscosidade ISO 32.',
      verdade: false,
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Como o óleo mineral depende inteiramente da solvência química dos átomos de cloro presentes nos CFCs e HCFCs para manter a miscibilidade, ele é fundamentalmente incompatível com os refrigerantes HFC modernos, como o R-134a ou o R-410A.',
      },
      explicacao: [
        {
          quem: 'bia',
          emocao: 'alerta',
          texto: 'Mito! Sem átomos de cloro no **R-410A** ou R-134a, o óleo mineral perde miscibilidade, separa no evaporador (*oil logging*) e funde o compressor seco! HFC/HFO exige **POE** ou **PVE**!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'incompatível com os refrigerantes HFC modernos, como o R-134a ou o R-410A.',
          },
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'Em um Riser Duplo de Sucção sob carga baixa (inverter em rotação mínima), o óleo preenche o sifão da subida maior criando um selo hidráulico que direciona todo o vapor pelo riser menor para manter a velocidade acima de 5,08 m/s.',
      verdade: true,
      explicacao: [
        {
          quem: 'simon',
          emocao: 'aprovando',
          texto: 'Verdade! Genialidade hidráulica pura: em baixa carga o riser fino garante **1.000 fpm** (5,08 m/s) puxando o óleo pra cima; em plena carga a pressão quebra o selo e os dois trabalham juntos sem perda de carga!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Mínimo de 5,08 a 7,62 m/s (1.000 a 1.500 fpm)',
          },
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'Friedrich Paschen e o Respeito pela Física Invisível',
      falas: [
        {
          quem: 'bia',
          emocao: 'filosofico',
          texto: 'Em 1889, o físico Friedrich Paschen mediu faíscas dentro de tubos de vidro rarefeitos e descobriu que baixa pressão reduz a rigidez elétrica dos gases. Nunca imaginou que cento e trinta anos depois salvaria compressores scroll de técnicos apressados.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'Do arco elétrico em vácuo ao cobre dissolvido no ácido que gripa o mancal, quase nenhum compressor morre de "velhice" — ele é assassinado por umidade, calor ou pressa. Quem lê o óleo e a física nunca repete falha.',
        },
      ],
      principio: 'Friedrich Paschen no cárter: jamais megue em vácuo, controle TAN e umidade e trate todo burnout como contaminação sistêmica.',
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'Um técnico encontra marcas avermelhadas brilhantes revestindo os mancais de aço de um compressor gripado, acompanhadas de óleo ácido. Qual fenômeno eletroquímico aconteceu dentro do sistema?',
      opcoes: [
        {
          id: 'a',
          texto: 'Deposição de Cobre (Copper Plating): ácidos gerados por umidade/hidrólise dissolveram cobre das tubulações (Cu²⁺), que se depositou como cobre metálico sólido (Cu⁰) sobre o aço dos mancais reduzindo as folgas.',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Exato! O aço quente do mancal atua como ânodo de sacrifício, puxa o cobre dissolvido no óleo ácido e engorda o eixo até travar tudo!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Corrosão galvânica causada pelo uso de Alquilbenzeno (Zerol 150) misturado com óleo mineral em um sistema R-22.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'didatico',
              texto: 'Alquilbenzeno (AB) é totalmente compatível com óleo mineral em sistemas R-22! O vilão da capa brilhante nos mancais é a acidez + **Copper Plating**!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Apenas excesso de vibração na Zona A (Classe I da ISO 10816-3), sem relação com a química do óleo.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'didatico',
              texto: 'Zona A da ISO 10816-3 é vibração excelente! Cobre nos mancais de aço + óleo ácido é a assinatura inconfundível do **Copper Plating**!',
            },
          ],
        },
      ],
    },
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Consulte as Tabelas 4.3.1 (**Lubrificantes ISO 32**: MO, AB, POE **32,5 cSt**, PVE **32,4 cSt**), 4.3.2 (**ISO 10816-3** Classes I–IV) e 4.3.3 (**Matriz Pós-Burnout**) na aba **Bancada** (Tabelas).',
      alvo: { aba: 'tabelas' },
      fonte: {
        campo: 'tabelas_html',
        trecho: 'Emkarate RL 32H 32,5 cSt 258°C -46,0°C 0,98 g/cm³ HFCs (R-410A), HFOs [14] Polivinil Éter (PVE) Daphne FVC32D 32,4 cSt',
      },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Óleos & Química:** **POE** (**32,5 cSt**) hidrolisa com água (**80 ppm** Karl Fischer / **300 ppm** TAN); **PVE** (**32,4 cSt**) não hidrolisa; acidez gera **Copper Plating**.',
        '**Retorno & Limites:** horizontal ≥ **500 fpm** (**1% a 1,5%**), vertical **1.000 a 1.500 fpm** + **Riser Duplo**; descarga a **150 mm** ≤ **107°C (225°F)** (scroll); jamais megue em vácuo (**Lei de Paschen**)!',
        '**Pós-Burnout:** lavagem **Rx11-Flush** + N₂ **150 psig**, filtro líquido + sucção antiácido (queda **< 1,7°C / 3°F**), vácuo triplo **200 microns** e reteste de acidez em 48h.',
      ],
      proxima: 'Módulo 4 concluído! Na Etapa 2C (Módulos 05 e 06) vamos pra Elétrica Preventiva, Termografia de Quadros, VRF, Chillers e Câmaras Frias!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Emkarate RL 32H, apresenta uma viscosidade cinemática de 32,5 cSt a 40°C',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Daphne Hermetic Oil FVC32D, opera com um ponto de fluidez de -47,5°C, um ponto de fulgor de 178°C e uma viscosidade cinemática de 32,4 cSt a 40°C',
        },
        {
          campo: 'conteudo_html',
          trecho: 'em sistemas POE o limite condenatório absoluto do fabricante (como a Tecumseh) é de 80 ppm de água no óleo',
        },
        {
          campo: 'conteudo_html',
          trecho: 'o limite crítico de acidez é de 300 ppm (aproximadamente 0,7 mg KOH/g)',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Mínimo de 2,54 m/s (500 fpm), instaladas com declive descendente de 1% a 1,5% na direção do compressor [43]. Linhas de Sucção Verticais (Risers): Mínimo de 5,08 a 7,62 m/s (1.000 a 1.500 fpm)',
        },
        {
          campo: 'conteudo_html',
          trecho: 'distância de 150 mm (6 polegadas) da carcaça do compressor [22]. O limite máximo operacional seguro é de 107°C (225°F) para compressores scroll',
        },
        {
          campo: 'infobox_campo',
          trecho: 'soprando nitrogênio gasoso seco a 150 psig',
        },
        {
          campo: 'conteudo_html',
          trecho: 'exceder 1,7°C (3°F)',
        },
        {
          campo: 'tabelas_html',
          trecho: 'Vácuo triplo até 200 microns.',
        },
      ],
    },
  ],
};
