// src/data/conversas/manutencao-hvac/m02-02.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Curso de Manutenção Avançada HVAC · Aula m02-02
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'manutencao-hvac',
  aulaId: 'm02-02',
  status: 'publicado',
  revisao: {
    tecnica: 'Simon Souza — Revisão Técnica Integral',
    data: '2026-12-05',
  },
  cenario: 'bancada-oficina',
  duracaoMin: 12,
  beats: [
    {
      id: 'cena-1',
      tipo: 'cena',
      texto: 'Segunda-feira, 8h00. Bancada da oficina. Simon desenha um "domo de vapor" gigante na lousa branca enquanto Juninho compara uma régua P-T de plástico antiga com um manifold digital Bluetooth.',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'curioso',
      texto: 'Simon, quando peguei um split novo com **R-454B** ontem, o manifold digital mostrou DUAS temperaturas de saturação pra mesma pressão — "Bolha" e "Orvalho"! O aparelho deu defeito?',
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'risada',
      texto: 'Defeito não, evolução! O **R-454B** (**GWP 466**, **68,9%** R-32 + **31,1%** R-1234yf) é uma **mistura zeotrópica**: cada gás ferve num ponto diferente, criando um deslizamento (*glide*) de cerca de **1,5°F (0,8°C)**!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'apresentando um GWP reduzido de 466 [7]. O R-454B é uma mistura zeotrópica composta por 68,9% de R-32 e 31,1% de R-1234yf',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Embora o R-454B exiba um deslizamento de temperatura relativamente pequeno de aproximadamente 1,5°F (0,8°C)',
        },
      ],
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'animado',
      texto: 'Regra de ouro pra nunca errar em mistura zeotrópica: **Subresfriamento (SC)** é líquido → usa **Ponto de Bolha** (*"bubcool"*); **Superaquecimento (SH)** é vapor → usa **Ponto de Orvalho** (*"dewperheat"*)!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'A subtração da temperatura medida na linha de líquido da temperatura do ponto de bolha correspondente à pressão de descarga produz o subresfriamento correto ("bubcool") [18]. O superaquecimento (SH) é uma medida do estado de vapor saindo do evaporador. Portanto, ele deve ser calculado usando o valor do Ponto de Orvalho [21]. A subtração da temperatura do ponto de orvalho correspondente à pressão de sucção da temperatura medida na linha de sucção fornece o superaquecimento correto ("dewperheat")',
      },
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'didatico',
      texto: 'E pra enxergar o sistema inteiro de uma vez, o engenheiro olha o **Diagrama P-H (Mollier)**: eixo vertical é pressão absoluta (soma **14,7 psi** no manômetro!) e eixo horizontal é entalpia — onde o calor latente faz o trabalho pesado!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'a pressão manométrica (psig) requer a adição da pressão atmosférica (14,7 psi ao nível do mar) para se alinhar com os valores absolutos do gráfico',
      },
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'bem-humorado',
      texto: 'Olha o tamanho do poder da mudança de fase: aquecer uma libra de água até **212°F (100°C)** leva só **142** unidades de calor sensível — mas ferver essa mesma água em vapor a **212°F** absorve **970** unidades de calor latente!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'são necessárias apenas 142 Unidades Térmicas Britânicas (BTUs) para aquecer uma libra de água da temperatura ambiente padrão até seu ponto de ebulição de 212°F (100°C), o que representa calor sensível [3]. No entanto, para converter essa mesma libra de água a 212°F em vapor a 212°F são necessários adicionais 970 BTUs de calor latente',
      },
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'Você está avaliando um Split Inverter com compressor de velocidade variável e EEV. Ao conectar o manifold em carga parcial normal, o superaquecimento marca perfeitos 10°F. Posso cravar que a carga de refrigerante está 100% correta?',
      fonte: {
        campo: 'infobox_campo',
        trecho: 'forçar o superaquecimento a se manter na meta estipulada pela fábrica (ex. 10°F), mesmo se houver uma perda de 10% a 25% de fluido.',
      },
      opcoes: [
        {
          id: 'a',
          texto: 'Não! A EEV e o inversor modulam e mascaram até 10% a 25% de subcarga; é obrigatório ativar o Modo de Carga/Teste (100%) e estabilizar 10 a 15 minutos.',
          ideal: true,
          fonte: [
            {
              campo: 'infobox_campo',
              trecho: 'mesmo se houver uma perda de 10% a 25% de fluido. Isso mascara a subcarga leve, causando desperdício de energia e falta de refrigeração no compressor.',
            },
            {
              campo: 'infobox_campo',
              trecho: "ative obrigatoriamente o 'Modo de Carga' (Charge Mode) ou 'Modo de Teste' do equipamento. Isso trava a EEV em abertura fixa e o compressor a 100% de rotação. Aguarde o período de estabilização de 10-15 minutos antes de coletar as leituras.",
            },
          ],
          reacao: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Acertou na mosca! Em carga parcial o Inverter "esconde" **10% a 25%** de fuga abrindo a EEV! Só vale diagnóstico no **Modo de Teste a 100%** após 10 a 15 minutos estáveis!',
              fonte: {
                campo: 'infobox_campo',
                trecho: 'mesmo se houver uma perda de 10% a 25% de fluido.',
              },
            },
          ],
        },
        {
          id: 'b',
          texto: 'Sim! Se o superaquecimento cravou 10°F no manifold digital, a carga está matematicamente comprovada em qualquer rotação.',
          fonte: {
            campo: 'infobox_campo',
            trecho: 'forçar o superaquecimento a se manter na meta estipulada pela fábrica (ex. 10°F), mesmo se houver uma perda de 10% a 25% de fluido.',
          },
          reacao: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Ilusão eletrônica! A EEV se abre toda pra segurar **10°F** mesmo faltando até **25%** de fluido — aí o motor do compressor superaquece no pico do verão!',
              fonte: {
                campo: 'infobox_campo',
                trecho: 'forçar o superaquecimento a se manter na meta estipulada pela fábrica (ex. 10°F), mesmo se houver uma perda de 10% a 25% de fluido.',
              },
            },
          ],
        },
        {
          id: 'c',
          texto: 'Só precisa esperar dois minutos com as pinças sem isolamento para o sistema estabilizar.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'serio',
              texto: 'Pinça sem isolamento desvia **2°F a 3°F**, cortando até **15%** da eficiência no ajuste! Isole bem as pinças e aguarde 10 a 15 minutos!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'um desvio de apenas 2°F a 3°F (1,1°C a 1,7°C) nas leituras de temperatura pode distorcer drasticamente os cálculos de superaquecimento e subresfriamento. Esse pequeno erro de medição pode resultar em uma redução de até 15% na eficiência energética geral',
              },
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
      texto: 'Agora olha a **Matriz dos 4 Quadrantes (SH × SC)**: Q1 (**SH alto + SC baixo**) = Subcarga; Q2 (**SH baixo + SC alto**) = Sobrecarga; Q3 (**SH alto + SC alto**) = Restrição; Q4 (**SH baixo + SC baixo**) = Bypass ou falha de compressor!',
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'alerta',
      texto: 'E se a alta pressão disparar com ponteiro tremendo sem parar? Pense na **Lei de Dalton** (`P_total = P_ref + P_gnc`): **gases não condensáveis** (ar/nitrogênio de vácuo malfeito) empurram a linha superior do P-H pra cima!',
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'serio',
      texto: 'Já em bomba de calor, desconfiou de vazamento interno na válvula reversora? Se o diferencial térmico na sucção antes e depois dela passar de **3°F (1,7°C)**, tem gás quente vazando pro lado frio!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Uma medição de diferencial de temperatura física superior a 3°F (1,7°C) nas tubulações de sucção antes e depois da válvula reversora confirma o vazamento interno',
      },
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'bem-humorado',
      texto: 'Bora testar o Juninho no **Caso 1 do Split R-454B** da apostila! A pressão de sucção está em **95 psig** (Ponto de Orvalho = **33°F**) e a pinça isolada na sucção marcou **65°F**. Quanto deu o Superaquecimento?',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Pressão de Sucção: 95 psig Pressão de Descarga: 430 psig Temperatura da Linha de Sucção: 65°F (18,3°C)',
        },
        {
          campo: 'conteudo_html',
          trecho: 'A pressão de sucção de 95 psig corresponde a um ponto de orvalho de saturação de vapor de aproximadamente 33°F (-0,6°C)',
        },
      ],
    },
    {
      id: 'fala-10',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'animado',
      texto: 'Usando o Ponto de Orvalho (*dewperheat*) sem confundir com Bolha! Deixa comigo que eu já descubro em qual quadrante essa máquina caiu!',
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Caso 1 (R-454B) — Calculando o Superaquecimento pelo Ponto de Orvalho',
      formula: 'SH = T_linha_sucção − T_ponto_de_orvalho',
      enunciado: 'No Split **R-454B** do Caso 1, a pressão de sucção de **95 psig** dá um **Ponto de Orvalho** de **33°F**, e a temperatura medida na linha de sucção é **65°F** (meta normal: **10°F a 15°F**). Qual é o Superaquecimento (**SH**) real em **°F**?',
      leituras: [
        { rotulo: 'Pressão de Sucção (R-454B)', valor: '95 psig' },
        { rotulo: 'Ponto de Orvalho (Dew Point)', valor: '33°F (-0,6°C)' },
        { rotulo: 'Temperatura Linha de Sucção', valor: '65°F (18,3°C)' },
      ],
      unidade: '°F',
      respostaCorreta: 32,
      tolerancia: 0,
      opcoesRapidas: [12, 22, 32, 42],
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Pressão de Sucção: 95 psig Pressão de Descarga: 430 psig Temperatura da Linha de Sucção: 65°F (18,3°C)',
        },
        {
          campo: 'conteudo_html',
          trecho: 'A pressão de sucção de 95 psig corresponde a um ponto de orvalho de saturação de vapor de aproximadamente 33°F (-0,6°C)',
        },
        {
          campo: 'conteudo_html',
          trecho: 'SH = 65°F - 33°F = 32°F (Aproximadamente 17,8°C de Diferencial) Este valor de SH está excessivamente elevado (meta normal: 10°F a 15°F)',
        },
      ],
      explicacaoSucesso: [
        {
          quem: 'simon',
          emocao: 'animado',
          texto: 'Perfeito! `65°F − 33°F =` **32°F** de SH (altíssimo!)! E no condensador a **430 psig**, o Ponto de Bolha (**126°F**) menos a linha de líquido (**90°F**) dá **36°F** de SC → **Quadrante 3: Restrição na Linha de Líquido**!',
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'SH = 65°F - 33°F = 32°F',
            },
            {
              campo: 'conteudo_html',
              trecho: 'Pressão de Descarga: 430 psig',
            },
            {
              campo: 'conteudo_html',
              trecho: 'SC = 126°F - 90°F = 36°F',
            },
          ],
        },
      ],
      explicacaoErro: [
        {
          quem: 'bia',
          emocao: 'didatico',
          texto: 'Subtrai o Ponto de Orvalho (**33°F**) da temperatura da linha de sucção (**65°F**): `65 − 33 =` **32°F**!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'SH = 65°F - 33°F = 32°F',
          },
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'O Rooftop Comercial que Girava Liso Sem Comprimir Nada',
      falas: [
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'No Caso 2 da apostila, um Rooftop de **5 TR** com **R-410A** soprava ar morno com o compressor ligado sem desarmar. O cliente achava que faltava gás.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'uma unidade de climatização do tipo rooftop de 5 TR operando com R-410A e compressor scroll de velocidade fixa.',
          },
        },
        {
          quem: 'bia',
          emocao: 'animado',
          texto: 'Quando medimos: sucção alta em **173 psig** (**60°F** de saturação!), descarga baixa em **238 psig** (**80°F** — abaixo do ar externo de **85°F**!), taxa de compressão ridícula de `1,35` e corrente **40%** abaixo da RLA!',
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'Pressão de Sucção: 173 psig Pressão de Descarga: 238 psig',
            },
            {
              campo: 'conteudo_html',
              trecho: 'A pressão de sucção de 173 psig equivale a uma temperatura de saturação de aproximadamente 60°F (15,6°C)',
            },
            {
              campo: 'conteudo_html',
              trecho: 'A pressão de descarga de 238 psig equivale a uma temperatura de saturação de condensação de apenas 80°F (26,7°C) [11]. Esta temperatura de condensação é impossivelmente baixa se o ar externo estiver acima de 85°F',
            },
            {
              campo: 'conteudo_html',
              trecho: 'Corrente Elétrica do Compressor: 40% abaixo da Corrente de Carga Nominal (RLA)',
            },
          ],
        },
        {
          quem: 'simon',
          emocao: 'didatico',
          texto: 'Motor girando leve sem bombeamento + pressões quase empatadas = **falha mecânica interna do compressor** (válvulas ou scroll rompidos)! Quem só jogasse gás ia jogar dinheiro fora.',
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'A expansão através da válvula de expansão (ponto 3 para ponto 4 no diagrama P-H) é um processo isentálpico, desenhado como uma linha vertical porque a entalpia de entrada é igual à de saída.',
      verdade: true,
      explicacao: [
        {
          quem: 'bia',
          emocao: 'aprovando',
          texto: 'Verdade! A válvula só derruba a pressão sem realizar trabalho útil nem trocar calor com fora — por isso a linha desce verticalmente mantendo a entalpia constante!',
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'Sem subresfriamento adequado na linha de líquido (meta de 8°F a 12°F), o refrigerante pode ferver cedo demais (flash gas), derrubando a capacidade da válvula de expansão.',
      verdade: true,
      fonte: {
        campo: 'infobox_campo',
        trecho: 'Sem um subresfriamento adequado (meta de projeto: 8°F a 12°F ou 4,4°C a 6,7°C), a queda de pressão sofrida pela tubulação na linha de líquido causará a ebulição precoce do refrigerante antes de atingir a válvula de expansão (geração de flash gas).',
      },
      explicacao: [
        {
          quem: 'simon',
          emocao: 'didatico',
          texto: 'Verdade! A TXV/EEV foi feita pra dosar coluna sólida de líquido. Se entrar bolha de *flash gas*, o fluxo de massa desaba e a evaporadora perde capacidade!',
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'Richard Mollier e o Raio-X Dentro do Tubo de Cobre',
      falas: [
        {
          quem: 'bia',
          emocao: 'filosofico',
          texto: 'Em 1904, o físico austríaco Richard Mollier desenhou o primeiro diagrama de entalpia. Pela primeira vez, ninguém mais precisava adivinhar o estado do fluido dentro de um tubo fechado de cobre.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'Manômetro analógico isolado só mostra um número solto. Quando você cruza **SH** (Ponto de Orvalho), **SC** (Ponto de Bolha), **Lei de Dalton** e **Modo de Teste a 100%**, o diagrama P-H vira visão de raio-X na sua mão.',
          fonte: {
            campo: 'infobox_campo',
            trecho: 'Isso trava a EEV em abertura fixa e o compressor a 100% de rotação.',
          },
        },
      ],
      principio: 'Richard Mollier na bancada: nunca julgue pressão sozinha — cruze SH, SC e Modo de Teste pra enxergar dentro do circuito.',
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'Numa câmara fria de R-404A (Caso 3), a descarga bate 450 psig (saturação 130°F), a linha de líquido está em 95°F (SC = 35°F) e os ponteiros do manômetro estão completamente estáveis. Como diferenciar Sobrecarga de Gases Não Condensáveis (GNCs)?',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Pressão de Descarga: 450 psig Temperatura da Linha de Líquido: 95°F (35°C)',
        },
        {
          campo: 'conteudo_html',
          trecho: 'o R-404A possui uma temperatura de saturação de condensação de aproximadamente 130°F (54,4°C)',
        },
        {
          campo: 'conteudo_html',
          trecho: 'SC = 130°F - 95°F = 35°F',
        },
      ],
      opcoes: [
        {
          id: 'a',
          texto: 'Ponteiro estável com SC real excessivo (35°F) e condenser split de 50°F confirma Sobrecarga Grave (recolher excesso); GNCs fariam o ponteiro de alta oscilar erraticamente pela passagem de bolhas de ar.',
          correta: true,
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'SC = 130°F - 95°F = 35°F',
            },
            {
              campo: 'conteudo_html',
              trecho: 'condenser split) é de 50°F (130°F - 80°F)',
            },
          ],
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Mestria pura! Ponteiro firme + **35°F** de subresfriamento real prova condensador inundado por sobrecarga — recolhedora e balança na hora!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'SC = 130°F - 95°F = 35°F',
              },
            },
          ],
        },
        {
          id: 'b',
          texto: 'Adicionar mais R-404A para ver se o subresfriamento cai para a faixa de 8°F a 12°F.',
          fonte: [
            {
              campo: 'infobox_campo',
              trecho: 'meta de projeto: 8°F a 12°F ou 4,4°C a 6,7°C',
            },
            {
              campo: 'conteudo_html',
              trecho: 'o R-404A possui uma temperatura de saturação de condensação de aproximadamente 130°F (54,4°C)',
            },
          ],
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Adicionar mais gás sobre **450 psig** vai explodir a pressão de alta e travar o pressostato imediatamente!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'Pressão de Descarga: 450 psig',
              },
            },
          ],
        },
        {
          id: 'c',
          texto: 'Trocar o filtro secador direto porque qualquer subresfriamento de 35°F só acontece em restrição.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'SC = 130°F - 95°F = 35°F',
          },
          feedback: [
            {
              quem: 'simon',
              emocao: 'didatico',
              texto: 'Subresfriamento alto sozinho ocorre tanto em sobrecarga quanto em restrição — você precisa cruzar com o SH (e queda térmica no filtro) pra decidir!',
            },
          ],
        },
      ],
    },
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Consulte a Tabela 2.2.1 (**Pressões a 40°F e 100°F** de R-134a, R-404A, R-410A, R-32 e **R-454B** Bolha/Orvalho) e a Tabela 2.2.2 (**Analógico vs. Digital**) na aba **Bancada** (Tabelas).',
      alvo: { aba: 'tabelas' },
      fonte: [
        {
          campo: 'tabelas_html',
          trecho: 'Pressões operacionais típicas a 40°F (temperatura de evaporação de ar condicionado) e 100°F (temperatura de condensação típica).',
        },
        {
          campo: 'tabelas_html',
          trecho: 'R-404A Mistura Quase-Azeotrópica A1 (Não inflamável) 85,4 234,6 R-410A Mistura Quase-Azeotrópica A1 (Não inflamável) 118,0 317,0 (Aproximada)',
        },
      ],
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Glide no R-454B (1,5°F / 0,8°C):** **SC** usa **Ponto de Bolha** (*bubcool*) e **SH** usa **Ponto de Orvalho** (*dewperheat*) — nunca inverta as colunas!',
        '**4 Quadrantes & P-H:** Q1 (SH↑ SC↓ = Subcarga), Q2 (SH↓ SC↑ = Sobrecarga), Q3 (SH↑ SC↑ = Restrição) e Q4 (SH↓ SC↓ = Bypass/Compressor).',
        '**Inverter & Precisão:** ative **Modo de Teste (100%)**, aguarde 10 a 15 min e isole as pinças pra evitar desvios de **2°F a 3°F** (**15%** de perda)!',
      ],
      proxima: 'Termodinâmica dominada! Na Aula m02-03 vamos fechar o Módulo 2 com Diagnóstico Elétrico Avançado: IEEE 43, IPM de 12 Passos e DR Tipo B!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'deslizamento de temperatura relativamente pequeno de aproximadamente 1,5°F (0,8°C)',
        },
        {
          campo: 'infobox_campo',
          trecho: 'Isso trava a EEV em abertura fixa e o compressor a 100% de rotação.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'um desvio de apenas 2°F a 3°F (1,1°C a 1,7°C) nas leituras de temperatura pode distorcer drasticamente os cálculos de superaquecimento e subresfriamento. Esse pequeno erro de medição pode resultar em uma redução de até 15% na eficiência energética geral',
        },
      ],
    },
  ],
};
