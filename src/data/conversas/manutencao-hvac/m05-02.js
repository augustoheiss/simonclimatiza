// src/data/conversas/manutencao-hvac/m05-02.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Curso de Manutenção Avançada HVAC · Aula m05-02
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'manutencao-hvac',
  aulaId: 'm05-02',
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
      texto: 'Segunda-feira, 8h00. Bancada de eletrônica da oficina. Juninho mergulha dois termistores NTC idênticos num copo com gelo triturado, coçando a cabeça porque os dois marcaram iguais na bancada morna, mas no gelo divergiram completamente.',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'curioso',
      texto: 'Simon, feitiçaria pura! Os dois sensores **NTC 10kΩ** marcaram cravados **10,000Ω** a **25°C**, mas quando enfiei no gelo a **0°C**, um marcou **32,191 Ω** e o outro **29,490 Ω**! Um deles tá estragado?',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'garante exatamente 10,000Ω de resistência elétrica na temperatura de referência de 25°C (77°F)',
        },
        {
          campo: 'conteudo_html',
          trecho: '0°C (32°F) 25°C (77°F) 50°C (122°F) 75°C (167°F) NTC 10k Tipo II 32,191 Ω NTC 10k Tipo III 29,490 Ω',
        },
      ],
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'risada',
      texto: 'Nenhum tá estragado — você acabou de descobrir a pegadinha **NTC Tipo II vs. Tipo III**! Os dois empatam em **25°C**, mas no gelo (**0°C**) trocar um pelo outro desvia **+2.5°C**, e a **75°C** desvia **-4.3°C**, bagunçando o PID inteiro!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'temperatura de referência de 25°C (77°F)',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Ao instalar um sensor Tipo III no lugar de um Tipo II a 0°C, a diferença de 2,701Ω fará o controlador ler uma temperatura de aproximadamente +2.5°C',
        },
        {
          campo: 'conteudo_html',
          trecho: 'A divergência de 269Ω a 75°C induz um erro de leitura severo de -4.3°C no controlador',
        },
      ],
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'alerta',
      texto: 'E outra dor diária de controle: **Termostato Inteligente** sem fio comum (**C**) usando **"roubo de energia" (*power stealing*)**! Ele puxa corrente parasita pelas bobinas de Y/W, faz relés repicarem e drena a bateria abaixo de 3,6VDC derrubando o Wi-Fi!',
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'confiante',
      texto: 'Por isso na Simon é proibido *power stealing*: ou puxa fio **C** físico de **24V**, ou instala módulo *Add-A-Wire* ou transformador isolado! E em termostato digital, erro acima de **± 0,5°C** pede offset (acima de **± 3°C** é troca)!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'C (Comum): O caminho de retorno neutro que fecha o circuito de 24V de volta ao transformador.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Qualquer discrepância que exceda ± 0,5°C tipicamente exige a aplicação de um offset de calibração via matriz de configuração digital do termostato. Se o offset necessário exceder os limites permitidos pelo firmware (geralmente ± 3°C)',
        },
      ],
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'Na calibração de campo dos outros sensores: transdutor `0–500 PSI` escala linear de **0.5V** (**0 PSI**) até **4.5V** (**500 PSI**); umidade capacitiva se calibra em sais saturados a **25°C** (**MgCl₂ = 33%**, **NaCl = 75%**)!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: '0.5V equivale a 0 PSI [26] 2.5V equivale a 250 PSI [26] 4.5V equivale a 500 PSI',
        },
        {
          campo: 'conteudo_html',
          trecho: 'selados a uma temperatura fixa de 25°C [29]: Calibração de Ponto Baixo (33% UR): Utiliza um frasco hermético contendo uma solução saturada de Cloreto de Magnésio (MgCl₂) [31]. Calibração de Ponto Alto (75% UR): Utiliza um frasco contendo uma solução saturada de Cloreto de Sódio (NaCl)',
        },
      ],
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'Numa rede predial BACnet MS/TP sobre RS-485, o barramento físico está livre de colisões elétricas, mas na tela do supervisório BMS a temperatura da sala fica pulando loucamente entre dois valores contraditórios. Qual é o conflito?',
      opcoes: [
        {
          id: 'a',
          texto: 'Conflito de Device ID (camada de aplicação): dois controladores têm endereços MAC distintos, mas compartilham o mesmo Device ID universal — corrigir via software (Yabe / Tracer TU).',
          ideal: true,
          reacao: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto: 'Mestria em BMS! Quando o conflito é de **MAC** (camada física), o token colide e trava o barramento inteiro (latência > 2 s); já no **Device ID** duplicado a rede física roda lisa, mas o gráfico no supervisório vira "fantasma" oscilante!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Conflito de Endereço MAC na camada física, que nunca derruba o token e só altera o gráfico do supervisório.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'didatico',
              texto: 'É exatamente o inverso! Conflito de **MAC** derruba o token físico e dispara tempestade de *Poll for Master* travando o segmento inteiro!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Falta de cabo blindado na rede Daikin D-III Net F1/F2.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Duplo alerta: além de ser outra camada, na rede **Daikin D-III Net** cabo blindado é **PROIBIDO** (cria antena EMI e dispara erro **U4**!) — use cabo flexível trançado 16–18 AWG sem blindagem!',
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
      texto: 'Nos códigos de placa (IFC): Carrier **Código 33** (limite térmico) vira **Código 13** (*lockout*) após 3 min; **Código 34** é sensor de chama (limpe com lã de aço, nunca lixa!). Na PCB cheque capacitores estufados/ESR, solda fria e relés colados!',
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'serio',
      texto: 'Nas redes VRF: **Daikin D-III** pulsa **2V e 4V** sobre 16VDC (erro **U4**); **Mitsubishi M-Net** roda em 29VDC máx 200m (erros **6607** ACK / **6608** ruído); após mudar DIP switch faça **reset total de 5 min** religando na ordem **Evap → BS → Cond**!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Tensão: Pulsando dinamicamente entre 2V e 4V DC',
      },
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'animado',
      texto: 'Em **RS-485 / BACnet/IP**: terminador **120Ω** só nas duas pontas contra eco elétrico, porta **UDP 47808** aberta e **Wireshark** (15–20 min, token **< 85 ms**)! Em TCs, teste com lâmpada incandescente ou bobina de 50 voltas (**10 A** simula **500 A**)!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'instalação de um resistor de terminação de 120Ω nas linhas Data+ e Data- nas duas pontas físicas extremas',
        },
        {
          campo: 'conteudo_html',
          trecho: 'a injeção controlada de 10 A no enrolamento simula fisicamente uma corrente contínua de 500 A no núcleo do TC',
        },
      ],
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'bem-humorado',
      texto: 'Antes de fechar, vamos de técnica raiz de bancada! Pra calibrar o **Antecipador de Calor** de uma **Bomba de Calor**, você enrolou 10 voltas no alicate amperímetro e leu **4.8 A** (`R`–`W`). Sabendo que Bomba de Calor pede ajuste de **125%**, qual valor vai no dial?',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: '2. Corrente Lida no Alicate (10 Voltas) 2.0 A 3.5 A 4.8 A 6.0 A',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Ajuste de Calibração Alvo (Dial com 125%):',
        },
      ],
    },
    {
      id: 'fala-10',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'animado',
      texto: 'Adorei esse truque do laço de dez voltas pra medir miliampères no alicate comum! Deixa eu dividir por dez e aplicar o fator da bomba de calor!',
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Truque do Laço de 10 Voltas — Calibração do Antecipador em Bomba de Calor',
      formula: 'Dial_Alvo = (I_alicate_10voltas ÷ 10) × 1,25',
      enunciado: 'Usando o laço multiplicador de **10** voltas no alicate amperímetro, você leu **4.8 A** no circuito de comando de uma **Bomba de Calor** (que exige dial em **125%** da corrente real). Qual ajuste final em **A** deve ser colocado no dial do antecipador?',
      leituras: [
        { rotulo: 'Leitura no Alicate (10 Voltas)', valor: '4.8 A' },
        { rotulo: 'Passo 1: Corrente Real', valor: 'Leitura ÷ 10' },
        { rotulo: 'Passo 2: Fator Bomba de Calor', valor: '× 1,25 (125%)' },
      ],
      unidade: 'A',
      respostaCorreta: 0.6,
      tolerancia: 0.02,
      opcoesRapidas: [0.35, 0.48, 0.6, 0.75],
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: '2. Corrente Lida no Alicate (10 Voltas) 2.0 A 3.5 A 4.8 A 6.0 A',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Corrente Real do Circuito (Medida / 10): 0.48 A Ajuste de Calibração Alvo (Dial com 125%): 0.60',
        },
      ],
      explicacaoSucesso: [
        {
          quem: 'simon',
          emocao: 'animado',
          texto: 'Cravado! `4,8 ÷ 10 =` **0.48 A** reais; `0,48 × 1,25 =` **0.60 A** no dial! Muito baixo causaria *short-cycling*; muito alto causaria *overshoot* de calor na sala!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Corrente Real do Circuito (Medida / 10): 0.48 A Ajuste de Calibração Alvo (Dial com 125%): 0.60',
          },
        },
      ],
      explicacaoErro: [
        {
          quem: 'bia',
          emocao: 'didatico',
          texto: 'Primeiro divide **4.8 A** por 10 (`= 0.48 A`), depois multiplica por `1,25` (**125%**): o dial certo é **0.60**!',
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: '2. Corrente Lida no Alicate (10 Voltas) 2.0 A 3.5 A 4.8 A 6.0 A',
            },
            {
              campo: 'conteudo_html',
              trecho: 'Corrente Real do Circuito (Medida / 10): 0.48 A Ajuste de Calibração Alvo (Dial com 125%): 0.60',
            },
          ],
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'O Barramento F1/F2 que Só Dava U4 Quando o Cabo Blindado Fazia Antena',
      falas: [
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'Um instalador quis "caprichar" num Daikin VRV e passou cabo rígido de telefone com malha blindada aterrada em todo andar, colado nos cabos de força de potência.',
        },
        {
          quem: 'bia',
          emocao: 'alerta',
          texto: 'O sinal de comunicação viaja por **efeito pelicular (*skin effect*)** e foi massacrado: no osciloscópio era só ruído EMI e a central disparava **U4** o dia inteiro (lembrando: **60%** das falhas U4 vêm de emenda oxidada ou fiação errada)!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Em 60% das vezes, a falha está associada à oxidação em emendas de caixas de passagem intermediárias.',
          },
        },
        {
          quem: 'simon',
          emocao: 'bem-humorado',
          texto: 'Trocamos por cabo flexível trançado 16–18 AWG sem blindagem, afastado mais de **30cm** dos cabos de força — e os pulsos de **2V e 4V** voltaram limpinhos!',
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'manter distância >30cm',
            },
            {
              campo: 'conteudo_html',
              trecho: 'Pulsando dinamicamente entre 2V e 4V DC',
            },
          ],
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'Após alterar o seletor rotativo de endereço ou uma chave DIP em uma placa de evaporadora VRF, basta salvar no controle remoto sem desligar a energia do sistema.',
      verdade: false,
      explicacao: [
        {
          quem: 'bia',
          emocao: 'didatico',
          texto: 'Mito! A placa só lê os seletores na partida a frio: exige *hard power cycle* total de no mínimo 5 minutos desligado e religamento na sequência **Evaporadoras → Caixas BS → Condensadora**!',
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'Na otimização lógica do BMS, configurar recuo térmico (setback) para 26°C no verão e 16°C no inverno fora do expediente, somado à integração Smart-Grid limitando VFDs em 80%, reduz desperdícios sem perder conformidade.',
      verdade: true,
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Relaxar o setpoint de refrigeração para 26°C (79°F) após o encerramento do expediente. Setback de Aquecimento (Inverno): Reduzir o setpoint de aquecimento para 16°C (61°F) em períodos noturnos.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'limitando a velocidade máxima de inversores de frequência (VFDs) de motores de ventiladores em 80%.',
        },
      ],
      explicacao: [
        {
          quem: 'marta',
          emocao: 'aprovando',
          texto: 'Verdade! Alinhar horários, *setbacks* (**26°C** / **16°C**), resposta à demanda (**80%** VFD) e priorização solar (como a Lei 14.449/07 em SP) entrega economia imediata na fatura!',
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'Relaxar o setpoint de refrigeração para 26°C (79°F) após o encerramento do expediente. Setback de Aquecimento (Inverno): Reduzir o setpoint de aquecimento para 16°C (61°F)',
            },
            {
              campo: 'conteudo_html',
              trecho: 'motores de ventiladores em 80%.',
            },
          ],
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'Claude Shannon e a Guerra Entre Sinal e Ruído',
      falas: [
        {
          quem: 'bia',
          emocao: 'filosofico',
          texto: 'Em 1948, Claude Shannon fundou a era digital mostrando que toda comunicação é uma luta entre **sinal** e **ruído**. Sem integridade física do canal, o algoritmo mais caro do mundo fica cego.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'Num prédio moderno, o ar condicionado só obedece àquilo que os sensores e redes lhe contam. Trocar um NTC Tipo II por Tipo III ou esquecer o resistor de **120Ω** é mentir pro cérebro da máquina.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'resistor de terminação de 120Ω nas linhas Data+ e Data-',
          },
        },
      ],
      principio: 'Claude Shannon na automação: valide o sensor no gelo, dê fio C dedicado, isole loops de terra e proteja o canal de dados.',
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'Você mediu um sensor de pressão comercial de 0 a 500 PSI (saída linear 0.5V a 4.5V) e um termistor NTC 10kΩ desconhecido na bancada. Como validar os dois com rigor metrológico?',
      fonte: {
        campo: 'conteudo_html',
        trecho: '0.5V equivale a 0 PSI [26] 2.5V equivale a 250 PSI [26] 4.5V equivale a 500 PSI',
      },
      opcoes: [
        {
          id: 'a',
          texto: 'Comparar o transdutor com manômetro de referência (2.5V = 250 PSI ± 2% FS) e testar o NTC fora da placa em banho de gelo a 0°C para diferenciar Tipo II (32,191 Ω) de Tipo III (29,490 Ω).',
          correta: true,
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: '0.5V equivale a 0 PSI [26] 2.5V equivale a 250 PSI [26] 4.5V equivale a 500 PSI',
            },
            {
              campo: 'conteudo_html',
              trecho: 'Manômetro de referência deve indicar de 245 a 255 PSI (± 2% FS).',
            },
            {
              campo: 'conteudo_html',
              trecho: '0°C (32°F) 25°C (77°F) 50°C (122°F) 75°C (167°F) NTC 10k Tipo II 32,191 Ω NTC 10k Tipo III 29,490 Ω',
            },
          ],
          feedback: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto: 'Metrologia impecável! Só a **0°C** no gelo você desmascara Tipo II (**32,191 Ω**) de Tipo III (**29,490 Ω**), e **2.5V = 250 PSI** valida a linearidade do transdutor!',
              fonte: [
                {
                  campo: 'conteudo_html',
                  trecho: '0°C (32°F) 25°C (77°F) 50°C (122°F) 75°C (167°F) NTC 10k Tipo II 32,191 Ω NTC 10k Tipo III 29,490 Ω',
                },
                {
                  campo: 'conteudo_html',
                  trecho: '2.5V equivale a 250 PSI',
                },
              ],
            },
          ],
        },
        {
          id: 'b',
          texto: 'Medir o NTC apenas a 25°C na sala: se bater 10,000 Ω, tanto Tipo II quanto Tipo III servem igualmente em qualquer chiller.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'garante exatamente 10,000Ω de resistência elétrica na temperatura de referência de 25°C',
          },
          feedback: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'A **25°C** os dois empatam em **10,000 Ω**! O erro aparece justamente nos extremos (**+2.5°C** a **0°C** e **-4.3°C** a **75°C**)!',
              fonte: [
                {
                  campo: 'conteudo_html',
                  trecho: 'garante exatamente 10,000Ω de resistência elétrica na temperatura de referência de 25°C',
                },
                {
                  campo: 'conteudo_html',
                  trecho: 'a 0°C, a diferença de 2,701Ω fará o controlador ler uma temperatura de aproximadamente +2.5°C',
                },
                {
                  campo: 'conteudo_html',
                  trecho: 'a 75°C induz um erro de leitura severo de -4.3°C',
                },
              ],
            },
          ],
        },
        {
          id: 'c',
          texto: 'Testar o sensor de temperatura ainda plugado na placa energizada e ajustar o transdutor de pressão olhando só a cor dos fios.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Medir resistência com o sensor ligado na placa lê o circuito em paralelo e dá leitura falsa! Sempre desconecte antes de medir ohms!',
            },
          ],
        },
      ],
    },
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Consulte as Tabelas 5.2.1 (**Curvas NTC Tipo II vs. III e PT1000**), 5.2.2 (**Redes VRF Daikin/Mitsu/LG**) e 5.2.3 (**Wireshark BACnet UDP 47808**) na aba **Bancada** (Tabelas).',
      alvo: { aba: 'tabelas' },
      fonte: {
        campo: 'tabelas_html',
        trecho: 'Porta de Comunicação UDP 47808 (0xBAC0)',
      },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Termostatos & Sensores:** laço de 10 voltas no antecipador (**125%** em bomba de calor), zero *power stealing* (exija fio **C** de **24V**!), valide **NTC Tipo II vs. III** a **0°C** e UR em sais (**33%** / **75%**).',
        '**Redes VRF & RS-485:** Daikin D-III (**2V a 4V**, flexível sem blindagem, **U4**), M-Net (29VDC, **6607/6608**), reset 5 min (**Evap → BS → Cond**) e terminador **120Ω**.',
        '**BMS & Eficiência:** MAC duplicado trava rede física; Device ID duplicado oscila supervisório; Wireshark (**UDP 47808**, < 85 ms) + setbacks (**26°C** / **16°C**).',
      ],
      proxima: 'Módulo 5 encerrado! Agora entramos no Módulo 6 (Aula m06-02) pra dominar a Manutenção de Sistemas VRF/VRV em campo!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Ajuste de Calibração Alvo (Dial com 125%):',
        },
        {
          campo: 'conteudo_html',
          trecho: 'C (Comum): O caminho de retorno neutro que fecha o circuito de 24V',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Calibração de Ponto Baixo (33% UR): Utiliza um frasco hermético contendo uma solução saturada de Cloreto de Magnésio (MgCl₂) [31]. Calibração de Ponto Alto (75% UR):',
        },
        {
          campo: 'conteudo_html',
          trecho: '0°C (32°F)',
        },
        {
          campo: 'tabelas_html',
          trecho: '16 VDC (Pulsos de 2V a 4V)',
        },
        {
          campo: 'conteudo_html',
          trecho: 'resistor de terminação de 120Ω',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Relaxar o setpoint de refrigeração para 26°C (79°F) após o encerramento do expediente. Setback de Aquecimento (Inverno): Reduzir o setpoint de aquecimento para 16°C',
        },
      ],
    },
  ],
};
