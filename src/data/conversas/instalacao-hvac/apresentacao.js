// src/data/conversas/instalacao-hvac/apresentacao.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Curso de Instalação HVAC · Apresentação
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'instalacao-hvac',
  aulaId: 'apresentacao',
  status: 'publicado',
  revisao: {
    tecnica: 'Simon Souza — Revisão Técnica Integral',
    data: '2026-12-05',
  },
  cenario: 'resenha-pos-obra',
  duracaoMin: 10,
  beats: [
    {
      id: 'cena-1',
      tipo: 'cena',
      texto: 'Sexta-feira, 18h30. Balcão da Padaria da Dona Marta. O furgão já está lavado, o café acabou de passar e a Apostila 01 repousa ao lado de um maço de notas fiscais de uma obra recém-salva.',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'bem-humorado',
      texto: 'Simon, vou fazer uma confissão sem advogado na sala: antes de trabalhar com vocês, pra mim instalar ar era furar parede, pendurar plástico, soltar gás e rezar pro dreno não pingar antes do PIX cair.',
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'ironico',
      texto: 'E depois some do WhatsApp quando o cliente manda foto da parede chorando, né, Juninho? O último "instalador rápido" que veio aqui nivelou a evaporadora pelo risco do azulejo do pedreiro.',
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'risada',
      texto: 'O clássico "nível de azulejo"! Só que o pedreiro deu caimento pro ralo do banheiro e o dreno virou cachoeira em cima do balcão de pão doce, Dona Marta.',
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'serio',
      texto: 'Essa é a virada de chave deste treinamento inteiro: **amadores fazem coisas ficarem geladas; técnicos de elite removem calor usando a física de precisão**.',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Amadores fazem coisas ficarem geladas; técnicos de elite removem calor usando a física de precisão.',
      },
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'Um cliente comprou o Inverter ou VRF mais caro do catálogo, mas o aparelho travou o compressor em oito meses. Sem abrir a máquina ainda, qual é a aposta mais provável de quem vive em campo?',
      opcoes: [
        {
          id: 'a',
          texto: 'Lote premiado de fábrica: compressor moderno vem frágil demais e não aguenta o calor do Brasil.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'ironico',
              texto: 'Culpar a fábrica é o esporte olímpico de quem não usa nitrogênio nem vacuômetro! O equipamento raramente morre de morte natural; quase sempre é assassinato de instalação.',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Acúmulo de crimes invisíveis na instalação: brasagem sem nitrogênio, umidade reagindo no óleo POE e desequilíbrio elétrico.',
          ideal: true,
          reacao: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto: 'Cravou! Aquecer o cobre acima de **600°C** sem nitrogênio solta óxido cúprico por dentro, e a umidade no óleo POE vira ácido que rói o compressor em câmera lenta.',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'Aquecer o cobre acima de 600°C sem nitrogênio gera óxido cúprico interno (fuligem preta).',
              },
            },
          ],
        },
        {
          id: 'c',
          texto: 'Falta de recarga preventiva de gás no sexto mês, já que refrigerante evapora naturalmente com o uso.',
          reacao: [
            {
              quem: 'marta',
              emocao: 'ironico',
              texto: 'Até eu que faço pão sei essa: gás em circuito fechado não "gasta" feito gasolina, Juninho! Se sumiu, vazou por flange mal feito ou solda porosa.',
            },
          ],
        },
      ],
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'didatico',
      texto: 'Olha o roteiro dos sete módulos que vamos atravessar juntos: começa na física do calor e carga térmica, passa por infraestrutura, cobre, elétrica e termina em vácuo e comissionamento digital.',
    },
    {
      id: 'fala-6',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'animado',
      texto: 'Na prática, cada detalhe tem conta e motivo: coxins de borracha acima de **1000 RPM**, molas de aço em máquinas pesadas de baixa rotação, e boia da bomba de condensado cortando o comando de **24V** antes de alagar o forro.',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'O isolamento acústico exige coxins de borracha para rotações acima de 1000 RPM, e isoladores de mola helicoidal de aço para baixas rotações (compressores pesados de Chillers/VRF).',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Em bombas de condensado, o intertravamento passa o circuito de 24V pela boia de segurança para desligar a evaporadora em caso de transbordamento.',
        },
      ],
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'alerta',
      texto: 'No cobre é cirurgia: brasagem sob sussurro contínuo de nitrogênio seco a **2-5 SCFH** até esfriar ao toque, e isolamento sem estrangular a sucção pra descarga não passar de **107°C**.',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'O protocolo de brasagem exige expurgo inicial com nitrogênio seco e fluxo contínuo a 2-5 SCFH (sussurro de proteção) até o resfriamento completo ao toque.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'O roubo térmico nas linhas de sucção eleva a temperatura de descarga acima de 107°C, carbonizando o óleo.',
        },
      ],
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'serio',
      texto: 'Na elétrica, desequilíbrio trifásico não passa de **1%** pela NEMA MG-1; e em VRF mantemos **50 cm** de trecho reto antes e depois de cada Refnet com tolerância máxima de **±15°**.',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'O desequilíbrio de tensão trifásico não deve exceder 1% (NEMA MG-1); o aquecimento do enrolamento cresce de forma quadrática com o desequilíbrio: 2 × desequilíbrio².',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Mantenha trechos retos de 50 cm antes e depois de Refnets.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Os Refnets de ramificação de óleo/líquido devem ser instalados perfeitamente planos na horizontal ou vertical (tolerância máxima de ±15°).',
        },
      ],
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'curioso',
      texto: 'E aquele susto clássico da manhã seguinte no teste de nitrogênio? Você deixa a linha em **600.0 PSI** no sol das duas da tarde, volta às oito da manhã no friozinho e o manômetro caiu. É vazamento ou é a física pregando peça?',
      fonte: {
        campo: 'tabelas_html',
        trecho: '32 °C (Início às 14h) 600.0 PSI 0.0 PSI (Baseline)',
      },
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Conta de Guardanapo — Compensação Térmica (Lei de Gay-Lussac)',
      formula: 'P_manhã = P_início − (ΔT × 1.4 PSI/°C)',
      enunciado: 'Rede pressurizada às 14h a **32 °C** com **600.0 PSI**. Às 8h do dia seguinte esfriou para **20 °C** (12 graus a menos). Pela regra de **1.4 PSI** por **1°C**, qual pressão teórica em **PSI** comprova estanqueidade?',
      leituras: [
        { rotulo: 'Pressão Inicial (14h · 32 °C)', valor: '600.0 PSI' },
        { rotulo: 'Temperatura às 8h', valor: '20 °C' },
        { rotulo: 'Regra de Campo (Gay-Lussac)', valor: '1.4 PSI / 1°C' },
      ],
      unidade: 'PSI',
      respostaCorreta: 583.2,
      tolerancia: 0.2,
      opcoesRapidas: [550.0, 583.2, 591.6, 598.6],
      fonte: [
        {
          campo: 'tabelas_html',
          trecho: '32 °C (Início às 14h) 600.0 PSI 0.0 PSI (Baseline) Pressurização inicial estabelecida 26 °C (Noite) 591.6 PSI -8.4 PSI Queda puramente térmica (Gay-Lussac) 20 °C (Manhã às 8h) 583.2 PSI -16.8 PSI ✅ Estanque (Sem vazamento físico)',
        },
        {
          campo: 'tabelas_html',
          trecho: 'Regra de Campo: Variação aproximada de 1.4 PSI para cada 1°C (ou 0.8 PSI por 1°F).',
        },
      ],
      explicacaoSucesso: [
        {
          quem: 'bia',
          emocao: 'animado',
          texto: 'Na mosca! Doze graus a menos vezes **1.4 PSI** dão **-16.8 PSI** de contração térmica: `600.0 − 16.8 =` **583.2 PSI**. Zero vazamento — e você salvou um dia inteiro de procura por furo fantasma!',
          fonte: [
            {
              campo: 'tabelas_html',
              trecho: '20 °C (Manhã às 8h) 583.2 PSI -16.8 PSI ✅ Estanque (Sem vazamento físico)',
            },
            {
              campo: 'tabelas_html',
              trecho: 'Regra de Campo: Variação aproximada de 1.4 PSI para cada 1°C (ou 0.8 PSI por 1°F).',
            },
          ],
        },
      ],
      explicacaoErro: [
        {
          quem: 'simon',
          emocao: 'alerta',
          texto: 'Faz em dois passos no guardanapo: primeiro a queda térmica (`32 − 20 = 12` graus), depois multiplica por **1.4 PSI** (`12 × 1.4 = 16.8`) e subtrai de **600.0 PSI**, chegando a **583.2 PSI**!',
          fonte: [
            {
              campo: 'tabelas_html',
              trecho: '32 °C (Início às 14h) 600.0 PSI 0.0 PSI (Baseline) Pressurização inicial estabelecida 26 °C (Noite) 591.6 PSI -8.4 PSI Queda puramente térmica (Gay-Lussac) 20 °C (Manhã às 8h) 583.2 PSI -16.8 PSI',
            },
            {
              campo: 'tabelas_html',
              trecho: 'Regra de Campo: Variação aproximada de 1.4 PSI para cada 1°C (ou 0.8 PSI por 1°F).',
            },
          ],
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'O Atalho Caro de Caçar Vazamento com a Bomba de Vácuo',
      falas: [
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'Certa vez um instalador experiente de praça suspeitou que uma linha VRF tinha microfuro. Como estava sem cilindro de nitrogênio no carro, ligou a bomba de vácuo pra "ver se segurava negativo".',
        },
        {
          quem: 'juninho',
          emocao: 'surpreso',
          texto: 'Peraí: não é tudo pressão de qualquer jeito? Se tiver furo, o vácuo não sobe e dedura o vazamento?',
        },
        {
          quem: 'bia',
          emocao: 'alerta',
          texto: 'Dedura sim — depois de arruinar o óleo! Com pressão negativa interna, o furo vira um canudinho que suga ar úmido do forro para dentro da linha, saturando o óleo POE de água!',
          fonte: {
            campo: 'infobox_campo',
            trecho: 'Ao criar pressão negativa interna, você suga ativamente o ar e a umidade do ambiente externo para dentro do circuito frigorífico, saturando o óleo POE de água e inviabilizando a desidratação.',
          },
        },
        {
          quem: 'simon',
          emocao: 'didatico',
          texto: 'Vazamento se caça com pressão positiva de Nitrogênio Seco de **550 a 600 PSI**. O vácuo profundo a **500 microns** só entra depois que a rede já provou ser estanque!',
          fonte: [
            {
              campo: 'infobox_campo',
              trecho: 'O único método válido para teste de vazamentos é a pressurização positiva com Nitrogênio Seco (OFN) de 550 a 600 PSI.',
            },
            {
              campo: 'conteudo_html',
              trecho: 'Alcance 500 microns estável (teste de decaimento por 15 minutos).',
            },
          ],
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'Se o aparelho gelou bonito nos primeiros vinte minutos na frente do cliente, qualquer umidade que tenha sobrado no tubo vai secar sozinha com o calor do compressor.',
      verdade: false,
      explicacao: [
        {
          quem: 'simon',
          emocao: 'alerta',
          texto: 'Mito cruel! Sob o calor do compressor, água no óleo POE não seca: ela reage por hidrólise virando Ácido Carboxílico e Álcool, que corroem o verniz dielétrico e travam o rotor meses depois por *copper plating*.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'A presença de umidade causa hidrólise: Éster + Água ⇌ Ácido Carboxílico + Álcool. O ácido resultante corrói o verniz dielétrico e o cobre interno, causando travamento mecânico por copper plating.',
          },
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'No ensaio de estanqueidade com nitrogênio seco, uma queda de 1°C na temperatura ambiente faz a pressão baixar cerca de 1.4 PSI mesmo sem nenhum vazamento.',
      verdade: true,
      fonte: {
        campo: 'conteudo_html',
        trecho: 'A pressão varia termodinamicamente em 1.4 PSI por 1°C de queda térmica (0.8 PSI por 1°F); use Gay-Lussac para deduzir variações.',
      },
      explicacao: [
        {
          quem: 'bia',
          emocao: 'aprovando',
          texto: 'Verdade! Pela Lei de Gay-Lussac, **1.4 PSI** por **1°C** (**0.8 PSI** por **1°F**) é variação puramente térmica — por isso sempre anotamos a temperatura junto da pressão.',
          fonte: {
            campo: 'tabelas_html',
            trecho: 'Regra de Campo: Variação aproximada de 1.4 PSI para cada 1°C (ou 0.8 PSI por 1°F).',
          },
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'Aristóteles Acima do Forro de Gesso',
      falas: [
        {
          quem: 'marta',
          emocao: 'filosofico',
          texto: 'Aristóteles dizia que a excelência não é um ato isolado, é um hábito. Eu vejo isso no meu forno todo dia: pão bom não nasce de sorte, nasce do que você faz quando ninguém está olhando pra cozinha.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'E na climatização é igualzinho, Dona Marta. Depois que o gesseiro fecha o forro, ninguém mais vê sua solda, seu vácuo nem o nível do seu dreno — exceto a física, que vai auditar o seu hábito pelos próximos dez anos.',
        },
        {
          quem: 'juninho',
          emocao: 'bem-humorado',
          texto: 'Pesado… nunca achei que ia tomar bronca de Aristóteles numa sexta-feira comendo pão de queijo. Mas faz sentido demais: capricho escondido é o que paga a fama em público.',
        },
      ],
      principio: 'Aristóteles na obra: excelência é o hábito que sobrevive trancado acima do forro depois que a escada vai embora.',
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'No Padrão Simon Climatização, qual entregável final transforma os logs de nitrogênio, o vácuo abaixo de 500 mícrons e o baseline térmico em prova técnica contra disputas de garantia e porta de entrada para contrato PMOC?',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'vácuo final abaixo de 500 mícrons',
        aulaRef: '07-02',
      },
      opcoes: [
        {
          id: 'a',
          texto: 'O Birth Certificate (Certidão de Nascimento Digital) com logs de estanqueidade, decaimento de vácuo, peso da carga e baseline.',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Na mosca! O **Birth Certificate** substitui o "eu juro que fiz vácuo" por evidência rastreável — blinda sua reputação perante o fabricante e justifica o valor do PMOC.',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'O comissionamento digital gera o Birth Certificate (Certidão de Nascimento Digital) com logs de nitrogênio, decaimento de vácuo, peso da carga, fotos dielétricas e baseline térmica.',
              },
            },
          ],
        },
        {
          id: 'b',
          texto: 'O termo de garantia padrão preenchido à caneta com a data da compra e a assinatura do cliente.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'serio',
              texto: 'O termo da caixa só comprova a compra. Sem registro de vácuo, estanqueidade e peso da carga, qualquer fábrica recusa garantia alegando erro de instalação.',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Uma foto da evaporadora ligada mostrando temperatura mínima no display do controle remoto.',
          feedback: [
            {
              quem: 'marta',
              emocao: 'ironico',
              texto: 'Display bonito até máquina com umidade no óleo mostra no primeiro dia! O que prova saúde é dado medido, não foto de propaganda.',
            },
          ],
        },
      ],
    },
    {
      id: 'inspecao-1',
      tipo: 'inspecao',
      titulo: 'Inspeção de Campo — A Linha Vermelha na Preparação do Cobre',
      enunciado: 'Observe a abertura da Apostila 01 e aponte qual prática de corte de tubulação é **terminantemente proibida** pelo Padrão Simon:',
      imagem: '/images/academia/hvac-instalacao/aula01-apresentacao/Apostila-Instalacao-01.jpg',
      legendaImagem: 'Apostila 01 — O Padrão Simon Climatização de Engenharia de Campo',
      pontos: [
        {
          id: 'p1',
          rotulo: 'Cortar tubos de cobre com serras-sabre ou arcos de serra comuns, gerando limalhas abrasivas no circuito.',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Exato! Serra comum solta milhares de cavacos metálicos que viram lixa líquida nas válvulas e no estator do compressor. Só entra cortador de roldana!',
              fonte: {
                campo: 'infobox_campo',
                trecho: 'É terminantemente proibida a utilização de serras-sabre ou arcos de serra comuns para o corte de tubos de cobre.',
              },
            },
          ],
        },
        {
          id: 'p2',
          rotulo: 'Escarear o tubo voltado para o solo e polir o flange com flangeador excêntrico de embreagem.',
          correta: false,
          feedback: [
            {
              quem: 'bia',
              emocao: 'serio',
              texto: 'Essa é justamente a prática certa! Escarear apontado para baixo deixa a gravidade trabalhar a seu favor.',
            },
          ],
        },
      ],
    },
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Consulte os 5 quadros operacionais de referência na aba **Bancada** (Tabelas) antes de abrir o Módulo 1.',
      alvo: { aba: 'tabelas' },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Engenharia acima do chute:** removemos calor com método, não "deixando geladinho" no olhômetro.',
        '**Pureza interna inegociável:** corte com roldana, brasagem com nitrogênio a **2-5 SCFH**, estanqueidade a **550-600 PSI** (com Gay-Lussac: **1.4 PSI** por **1°C**) e vácuo estável a **500 microns**.',
        '**Entrega que vende recorrência:** toda obra de elite termina no **Birth Certificate** digital e abre caminho para o **PMOC**.',
      ],
      proxima: 'Na Aula 01-01 vamos abrir o Módulo 1 desmontando o mito do "frio" e dominando os 4 órgãos do ciclo frigorífico.',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'O protocolo de brasagem exige expurgo inicial com nitrogênio seco e fluxo contínuo a 2-5 SCFH (sussurro de proteção) até o resfriamento completo ao toque.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Ensaio de estanqueidade de 24h a 550-600 PSI usando nitrogênio seco (OFN).',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Alcance 500 microns estável (teste de decaimento por 15 minutos).',
        },
        {
          campo: 'tabelas_html',
          trecho: 'Regra de Campo: Variação aproximada de 1.4 PSI para cada 1°C (ou 0.8 PSI por 1°F).',
        },
      ],
    },
  ],
};
