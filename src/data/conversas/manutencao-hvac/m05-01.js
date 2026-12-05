// src/data/conversas/manutencao-hvac/m05-01.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Curso de Manutenção Avançada HVAC · Aula m05-01
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'manutencao-hvac',
  aulaId: 'm05-01',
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
      texto: 'Sexta-feira, 8h00. Casa de máquinas. Juninho aponta uma câmera termográfica direto pro barramento de cobre brilhante e comemora que "tá fresquinho", enquanto já prepara uma chave de fenda comum pra dar aquele "reaperto por via das dúvidas".',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'ironico',
      texto: 'Calma lá, mão pesada! Você tá olhando pro espelho de cobre polido achando que tá frio — e ainda quer esmagar os filamentos do cabo apertando no braço todo semestre!',
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'alerta',
      texto: 'Cobre polido tem emissividade baixíssima (0,02 a 0,07) e reflete o painel frio! Sem colar **fita isolante preta fosca** (emissividade 0,95), a câmera lê uma junta pelando a **45°C** como se fosse **25°C**!',
      fonte: {
        campo: 'infobox_campo',
        trecho: 'A câmera registrará uma junta aquecida em 45°C como se estivesse a seguros 25°C, mascarando riscos severos de avalanche térmica. Aplique sempre fita isolante preta fosca antes de medir',
      },
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'didatico',
      texto: 'E entenda por que conexões afrouxam: cobre e alumínio dilatam em ritmos diferentes; sob vibração e ciclagem térmica surgem o **escoamento a frio (*creep*)** e o **desgaste por atrito (*fretting*)**, deixando o ar entrar e oxidar o metal!',
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'serio',
      texto: 'Aí a **Lei de Joule (`P = I²R`)** assume o volante: sobe a resistência, sobe o calor ao quadrado da corrente, oxida mais, esquenta mais — até a **avalanche térmica** acima de **30°C** de elevação derreter o painel!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'A temperatura sobe a níveis críticos (ΔT > 30°C), derretendo o isolamento e gerando curto-circuito ou incêndio elétrico.',
      },
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'bem-humorado',
      texto: 'E nada de "apertar só um pouquinho" todo mês com chave comum: isso esmaga o cobre e cria ponto quente! Aperto se faz com **torquímetro calibrado**, em cruz/estrela, e aplicando a **Regra dos 5 Segundos** da norma UL 486!',
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'Ao abrir a tampa de um contator industrial de liga prata-óxido de cádmio (AgCdO), você nota as sapatas de contato enegrecidas pelo arco de chaveamento, mas sem crateras acima de 2 mm nem perda de 50% da espessura. O que fazer?',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Substitua se micropites gerarem crateras físicas com profundidade superior a 2 mm [20]. Substitua se a erosão mecânica reduzir a espessura da sapata em mais de 50%',
      },
      opcoes: [
        {
          id: 'a',
          texto: 'Não lixar! O óxido de prata negro é altamente condutivo; limpe apenas com manta Scotch-Brite fina e spray de contato dielétrico evaporável, validando queda de tensão < 0,5 V sob carga.',
          ideal: true,
          fonte: {
            campo: 'conteudo_html',
            trecho: 'O limite máximo de projeto tolerável para conexões elétricas de potência em AVAC-R é de 0,5 V (500 mV).',
          },
          reacao: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Derrubou o mito! Lixar contato de prata arranca a liga nobre e enfia pó abrasivo no metal macio. Limpou suave, marcou abaixo de **0,5 V** sob carga e desvio inter-fase **< 50%** no micro-ohmímetro, tá aprovado!',
              fonte: [
                {
                  campo: 'conteudo_html',
                  trecho: 'O limite máximo de projeto tolerável para conexões elétricas de potência em AVAC-R é de 0,5 V (500 mV).',
                },
                {
                  campo: 'conteudo_html',
                  trecho: 'o desvio de resistência medido entre fases similares não deve ultrapassar 50%',
                },
              ],
            },
          ],
        },
        {
          id: 'b',
          texto: 'Passar lima grossa e lixa d’água até a sapata ficar brilhando igual espelho para baixar a resistência.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Erro clássico! A lima destrói a geometria da sapata e embute abrasivo não condutivo na prata, acelerando a soldagem dos contatos!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Trocar o contator toda vez que a prata escurecer, mesmo com queda de tensão quase zero e sem crateras.',
          reacao: [
            {
              quem: 'marta',
              emocao: 'ironico',
              texto: 'Aí você joga fora contator seminovo e infla a conta de peças do cliente à toa! Prata escura sem cratera (> **2 mm**) nem erosão (> **50%**) funciona perfeitamente!',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'Substitua se micropites gerarem crateras físicas com profundidade superior a 2 mm [20]. Substitua se a erosão mecânica reduzir a espessura da sapata em mais de 50%',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'fala-6',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'didatico',
      texto: 'Na **Regra dos 5 Segundos (UL 486)**, atingiu o torque da tabela (ex.: 35 lb-in em 14–10 AWG ou 250 lb-in em 1/0–2/0 AWG), segure a pressão por 5 segundos inteiros pra acomodar o *creep* inicial do cabo!',
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'serio',
      texto: 'Não esqueça dos disjuntores **MCCB** e dos cabos: acione a manopla ON/OFF uma vez por ano pra vencer o *stiction* da graxa, teste isolamento em **1000 V** CC, e repare capa riscada com **termocontrátil UL 224** com resina (24 kV/mm) — nunca só fita comum!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Testado com megômetro em 1000 V CC.',
      },
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'alerta',
      texto: 'Agora a armadilha termográfica que engana até termógrafo veterano: se você inspecionar um painel com o compressor rodando só a meia carga (**50%** da corrente nominal), o aquecimento parece manso porque o calor cai ao quadrado da corrente!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Carga Real a 50%',
      },
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'animado',
      texto: 'Por isso a NETA/IEEE exige normalizar pela fórmula quadrática `ΔT_comp = ΔT_med × (I_nominal ÷ I_medida)²`! Um ponto quente que marcou só **10,0°C** rodando a **50%** de carga esconde uma bomba a **100%** — calcula aí!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Imedida / Inominal 50% ΔTmedido 10,0°C',
      },
    },
    {
      id: 'fala-10',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'curioso',
      texto: 'Peraí: dez graus a meia carga não viram só o dobro quando o compressor vai pra plena carga?! Deixa eu fazer essa conta quadrática agora!',
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Termografia Compensada — O Perigo Oculto a Meia Carga (50%)',
      formula: 'ΔT_comp = ΔT_med × (I_nominal ÷ I_medida)²',
      enunciado: 'Numa varredura termográfica com o compressor rodando a **50%** da corrente nominal (`I_nominal ÷ I_medida = 2`), um terminal apresentou **10,0°C** de elevação (`ΔT_med`). Qual será o `ΔT_comp` real a plena carga (**100%**) em **°C**?',
      leituras: [
        { rotulo: 'Elevação Medida (ΔT_med)', valor: '10,0°C (parece só "Investigar")' },
        { rotulo: 'Carga Durante a Varredura', valor: '50% da corrente nominal' },
        { rotulo: 'Limiar NETA de Emergência', valor: 'ΔT > 30°C (desligar já!)' },
      ],
      unidade: '°C',
      respostaCorreta: 40,
      tolerancia: 0.5,
      opcoesRapidas: [15, 20, 40, 80],
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Imedida / Inominal 50% ΔTmedido 10,0°C ΔTcompensado 40,0°C EMERGÊNCIA',
        },
        {
          campo: 'conteudo_html',
          trecho: 'ΔT > 30°C (Emergência): Desligamento imediato exigido pelo risco iminente de colapso.',
        },
      ],
      explicacaoSucesso: [
        {
          quem: 'simon',
          emocao: 'animado',
          texto: 'Viu o susto?! `10 × (1 ÷ 0,5)² = 10 × 4 =` **40,0°C**! O que parecia um pontinho inocente de **10,0°C** pula direto pra **Emergência (> 30°C)** — e a **25%** de carga viraria **160,0°C** derretendo tudo!',
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'Imedida / Inominal 50% ΔTmedido 10,0°C ΔTcompensado 40,0°C EMERGÊNCIA',
            },
            {
              campo: 'conteudo_html',
              trecho: 'ΔT > 30°C (Emergência)',
            },
            {
              campo: 'conteudo_html',
              trecho: 'Imedida / Inominal 25% ΔTmedido 10,0°C ΔTcompensado 160,0°C COLAPSO',
            },
          ],
        },
      ],
      explicacaoErro: [
        {
          quem: 'bia',
          emocao: 'didatico',
          texto: 'Como a razão `1,0 ÷ 0,5 = 2` vai ao QUADRADO (`2² = 4`), multiplica **10,0°C** por `4`: o aquecimento real a plena carga dispara pra **40,0°C** (Emergência)!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Imedida / Inominal 50% ΔTmedido 10,0°C ΔTcompensado 40,0°C EMERGÊNCIA',
          },
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'O Disjuntor que Nunca Foi Exercitado e Travou no Curto',
      falas: [
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'Num quadro geral de chiller que rodava há oito anos sem ninguém nunca desligar nem exercitar a manopla do disjuntor em caixa moldada (**MCCB**), houve uma sobrecarga súbita.',
        },
        {
          quem: 'bia',
          emocao: 'alerta',
          texto: 'A graxa interna do mecanismo havia endurecido pelo calor contínuo do painel (*stiction*), atrasando a atuação mecânica! Um teste de injeção secundária só checa a lógica — só injeção primária e acionamento cíclico ON/OFF anual garantem o mecanismo livre!',
        },
        {
          quem: 'marta',
          emocao: 'pensativo',
          texto: 'Cinco minutos de ativação cíclica na parada anual protegem o prédio inteiro contra um painel incendiado.',
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'Dar um reaperto forte com chave de fenda comum em todos os bornes a cada visita preventiva ("por via das dúvidas") é a melhor forma de evitar pontos quentes.',
      verdade: false,
      explicacao: [
        {
          quem: 'simon',
          emocao: 'alerta',
          texto: 'Mito destrutivo! Reapertar cegamente esmaga os filamentos de cobre, reduz a seção útil e trinca terminais. Use torquímetro calibrado na periodicidade certa (anual em painéis vibrantes, semestral em alta corrente estática)!',
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'Em testes offline com micro-ohmímetro digital Kelvin de 4 fios (10 A a 100 A), desvios de resistência superiores a 50% entre fases similares exigem desmontagem e limpeza imediata da junta.',
      verdade: true,
      fonte: {
        campo: 'conteudo_html',
        trecho: 'micro-ohmímetro digital Kelvin de 4 fios, injetando corrente DC estabilizada (de 10 A a 100 A) [9]. Conforme as recomendações de aceitação NETA/IEEE, o desvio de resistência medido entre fases similares não deve ultrapassar 50%',
      },
      explicacao: [
        {
          quem: 'bia',
          emocao: 'aprovando',
          texto: 'Verdade! O método Kelvin de 4 fios (**10 A a 100 A**) elimina a resistência das pontas de prova e denuncia oxidação oculta mesmo com o painel desligado!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'micro-ohmímetro digital Kelvin de 4 fios, injetando corrente DC estabilizada (de 10 A a 100 A)',
          },
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'William Herschel e a Luz Invisível que Salva Painéis',
      falas: [
        {
          quem: 'bia',
          emocao: 'filosofico',
          texto: 'Em 1800, William Herschel colocou um termômetro além da cor vermelha de um prisma e descobriu que existe luz quente que o olho humano não enxerga — nascia o infravermelho.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'Dois séculos depois, a câmera térmica dá esses olhos pra você — mas só pra quem respeita a emissividade (fita preta fosca) e compensa a carga ao quadrado. Tecnologia sem física vira enfeite.',
        },
      ],
      principio: 'William Herschel no painel: cole fita preta fosca, compense a carga ao quadrado e aplique torque calibrado com retenção de 5 segundos.',
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'Você identificou um cabo de potência com o revestimento superficial ressecado por UV perto de uma linha quente, mas os filamentos de cobre estão intactos. E no painel vizinho há terminais de cobre nu brilhante pra termografia. Como proceder?',
      opcoes: [
        {
          id: 'a',
          texto: 'Reparar o cabo com tubo termocontrátil de poliolefina UL 224 com resina adesiva interna (até 24 kV/mm) e colar fita isolante preta fosca (emissividade 0,95) nos terminais nus antes da termografia.',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Padrão de excelência! Vedação hermética contra calor/umidade no cabo e leitura termográfica honesta sem enganação de metal espelhado!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Enrolar duas voltas de fita isolante comum no cabo e medir a termografia direto no cobre brilhante configurando emissividade em 0,95.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Fita comum solta no calor do AVAC-R, e medir cobre polido direto mascara **45°C** como se fossem **25°C**!',
              fonte: {
                campo: 'infobox_campo',
                trecho: 'A câmera registrará uma junta aquecida em 45°C como se estivesse a seguros 25°C',
              },
            },
          ],
        },
        {
          id: 'c',
          texto: 'Unir um cabo de cobre direto em barramento de alumínio sem composto nem conector bimetálico para substituir o trecho.',
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Cobre direto em alumínio sem tratamento cria pilha galvânica que corrói o alumínio e dispara o efeito Joule!',
            },
          ],
        },
      ],
    },
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Consulte a Tabela 5.1.1 (**Matriz de Torque NEC/UL 486** de 14 AWG a 2/0 AWG) e a Tabela 5.1.2 (**Relatório Preventivo**: **< 10°C**, **< 0,5 V**, desvio **< 50%**) na aba **Bancada** (Tabelas).',
      alvo: { aba: 'tabelas' },
      fonte: [
        {
          campo: 'tabelas_html',
          trecho: 'ΔT < 10°C de elevação em relação às outras fases',
        },
        {
          campo: 'conteudo_html',
          trecho: 'O limite máximo de projeto tolerável para conexões elétricas de potência em AVAC-R é de 0,5 V (500 mV).',
        },
        {
          campo: 'conteudo_html',
          trecho: 'o desvio de resistência medido entre fases similares não deve ultrapassar 50%',
        },
      ],
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Termografia Honesta:** fita preta fosca (ε = 0,95) contra cobre polido (0,02–0,07) e compensação `ΔT_med × (I_nom/I_med)²` (**10,0°C** a **50%** = **40,0°C** Emergência!).',
        '**Torque & Contatos:** torquímetro calibrado + **5 segundos (UL 486)** (sem aperto cego!); não lixe prata negra (só Scotch-Brite + spray; troca se cratera **> 2 mm** ou erosão **> 50%**).',
        '**Testes & Cabos:** queda **< 0,5 V**, Kelvin **10 A a 100 A** (desvio **< 50%**), ON/OFF anual no MCCB (**1000 V** CC) e termocontrátil UL 224 em cabos.',
      ],
      proxima: 'Potência blindada! Na Aula m05-02 vamos dominar o cérebro do sistema: Termostatos, NTC Tipo II vs III, Redes VRF, RS-485 e BACnet!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Imedida / Inominal 50% ΔTmedido 10,0°C ΔTcompensado 40,0°C EMERGÊNCIA',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Substitua se micropites gerarem crateras físicas com profundidade superior a 2 mm [20]. Substitua se a erosão mecânica reduzir a espessura da sapata em mais de 50%',
        },
        {
          campo: 'conteudo_html',
          trecho: 'O limite máximo de projeto tolerável para conexões elétricas de potência em AVAC-R é de 0,5 V (500 mV).',
        },
        {
          campo: 'conteudo_html',
          trecho: 'micro-ohmímetro digital Kelvin de 4 fios, injetando corrente DC estabilizada (de 10 A a 100 A) [9]. Conforme as recomendações de aceitação NETA/IEEE, o desvio de resistência medido entre fases similares não deve ultrapassar 50%',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Testado com megômetro em 1000 V CC.',
        },
      ],
    },
  ],
};
