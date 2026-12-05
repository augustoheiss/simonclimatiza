// src/data/desafiosModulo/manutencao-hvac.js
// "Desafios da Rodada" (Boss Quizzes integradores — Padrão C.A.F.É. v2) para o curso manutencao-hvac.

export const DESAFIOS_MODULO = [
  // ── MÓDULO 01 ─────────────────────────────────────────────────────────────
  {
    cursoId: 'manutencao-hvac',
    moduloId: 'mod-01',
    titulo: 'Desafio da Rodada · Módulo 01: Fundamentos, Normas e Segurança na Manutenção',
    aulasCobertas: ['apresentacao', 'm01-01', 'm01-02', 'm01-03'],
    contextoInicial:
      'Primeiro café da trilha de Manutenção! Cinco casos reais sobre Lei do PMOC (60.000 BTU/h = 5 TR), QAI (RE 09 / NBR 17037), sequência LOTO, segurança química A2L/HF e risco de Legionella.',
    falaSucesso:
      'Selo de Conformidade garantido! Você domina PMOC, limites reais de QAI, LOTO sem atalhos, primeiros socorros para HF e controle biológico contra Legionella.',
    falaReforco:
      'Revise os guardanapos do Módulo 01: teto legal de 60.000 BTU/h (5 TR), limites de fungos/CO₂, 6 passos do LOTO, gluconato de cálcio 2,5% para HF e faixa crítica da Legionella (25°C–45°C).',
    questoes: [
      {
        id: 'q1',
        enunciado:
          'Um prédio comercial possui 6 splits de 12.000 BTU/h cada (totalizando 72.000 BTU/h = 6 TR) em salas diferentes. O administrador alega dispensa de PMOC porque nenhum aparelho individual atinge 5 TR. Qual a orientação correta pela Lei nº 13.589/2018?',
        opcoes: [
          {
            id: 'a',
            texto:
              'O administrador tem razão, pois a Lei 13.589/2018 aplica-se apenas a equipamentos unitários ≥ 5 TR ou centrais de água gelada (Chillers).',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'Interpretação clássica errada! A lei e a Portaria 3.523/GM consideram a **soma total das capacidades térmicas** instaladas no edifício, não máquinas isoladas.',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'A soma instalada chega a 72.000 BTU/h (6 TR), superando o limite legal de 60.000 BTU/h (5 TR); o PMOC com responsável técnico habilitado (ART/TRT) é obrigatório.',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Lei na ponta da língua! Atingiu ou passou de **60.000 BTU/h (5 TR)** na soma do edifício de uso coletivo, o **PMOC** com responsável técnico é obrigatório!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'O PMOC só passa a ser obrigatório acima de 60 TR (720.000 BTU/h) ou em estabelecimentos assistenciais de saúde regidos pela NBR 7256.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'ironico',
                texto:
                  'Cuidado com a confusão de zero que derruba muita gente: o limite é **60.000 BTU/h (= 5 TR)**, e NÃO 60 TR!',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'Em expansão direta basta arquivar as notas fiscais das lavagens semestrais de filtros, sem plano assinado nem análise laboratorial de ar.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'serio',
                texto:
                  'Nota fiscal de limpeza não substitui PMOC! Acima de **5 TR** exigem-se plano formal, ART/TRT, registros periódicos e laudos semestrais de QAI.',
              },
            ],
          },
        ],
      },
      {
        id: 'q2',
        enunciado:
          'Numa auditoria de Qualidade do Ar Interior (RE nº 09/2003 da ANVISA e ABNT NBR 17037), qual conjunto de medições comprova conformidade em um escritório comercial?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Fungos viáveis ≤ 1.500 UFC/m³ com razão I/E ≤ 2,5; CO₂ ≤ 1.500 ppm; aerodispersoides ≤ 150 µg/m³.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  'Limites frouxos demais! Pela **RE 09/2003**, fungos ficam em **≤ 750 UFC/m³** (`I/E ≤ 1,5`), CO₂ em **≤ 1.000 ppm** e aerodispersoides em **≤ 80 µg/m³**.',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Temperatura entre 23°C e 26°C e umidade entre 40% e 65%, dispensando a contagem de fungos e CO₂ se os filtros MERV 8 estiverem novos.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'serio',
                texto:
                  'Conforto térmico não garante qualidade microbiológica nem renovação de ar! Análises semestrais de fungos, CO₂ e particulados continuam obrigatórias.',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Fungos viáveis ≤ 750 UFC/m³ com razão I/E ≤ 1,5; CO₂ ≤ 1.000 ppm (RE 09) ou ΔCO₂ ≤ 700 ppm acima do ar externo (NBR 17037); aerodispersoides ≤ 80 µg/m³.',
            correta: true,
            feedback: [
              {
                quem: 'bia',
                emocao: 'animado',
                texto:
                  'Laudo de QAI gabaritado! **≤ 750 UFC/m³**, **I/E ≤ 1,5**, **CO₂ ≤ 1.000 ppm** (ou **ΔCO₂ ≤ 700 ppm**) e **≤ 80 µg/m³** de particulados.',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'Fungos viáveis ≤ 750 UFC/m³ independentemente da razão I/E e presença tolerada de fungos patogênicos desde que a umidade relativa fique abaixo de 60%.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  'A razão **I/E ≤ 1,5** é obrigatória (prova que não há fonte amplificadora interna) e fungos patogênicos/toxigênicos são inaceitáveis!',
              },
            ],
          },
        ],
      },
      {
        id: 'q3',
        enunciado:
          'Antes de abrir o painel elétrico e mecânico de um Rooftop trifásico no telhado, qual sequência executa corretamente o procedimento LOTO (NR-10 / NR-12)?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Desligar a botoeira de comando na evaporadora, colocar aviso impresso na porta da casa de máquinas e iniciar a troca do contator com luva isolante.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  'Botoeira de comando não secciona força trifásica e papel na porta não impede religamento! Exige seccionadora física + cadeado individual + teste de tensão.',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Preparação, Desligamento, Isolamento na seccionadora, Cadeado individual e etiqueta, Alívio de energias residuais (capacitores/pressões) e Verificação de Ausência de Tensão ("Teste antes de tocar").',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Os 6 passos sagrados do **LOTO**! Só depois do cadeado pessoal, alívio de capacitores/pressões e teste real de tensão (T-T-T) é que a mão entra!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Abrir o disjuntor geral, aplicar o cadeado compartilhado da equipe, iniciar o serviço e verificar ausência de tensão apenas se houver cabo solto.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'Cadeado nunca é compartilhado (cada técnico põe o SEU!), e o teste de ausência de tensão + alívio de capacitores vêm SEMPRE antes do primeiro toque!',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'Isolar a chave seccionadora, descarregar os capacitores fechando curto direto nos bornes P-N com chave isolada e aplicar a etiqueta de bloqueio.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'ironico',
                texto:
                  'Chave de fenda nos capacitores gera arco voltaico e explode a placa! Descarregue aguardando o tempo de descarga (ou resistor adequado) e confirme no multímetro.',
              },
            ],
          },
        ],
      },
      {
        id: 'q4',
        enunciado:
          'Sobre trabalho com fluidos A2L (R-32, R-454B) e risco de decomposição térmica de fluidos fluorados sob chama aberta, qual conduta de segurança e emergência está correta?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Como os gases A2L e HFC são mais leves que o ar, basta manter exaustão no ponto mais alto do teto e usar recolhedora padrão com motor de escovas.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'A2L e HFC são **mais pesados que o ar** (acumulam no piso/poços!) e exigem recolhedora e bomba certificadas A2L (antifaísca/brushless).',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'A decomposição térmica libera apenas vapor de CO₂ inofensivo; em caso de queimadura por jato líquido (frostbite), deve-se aquecer o local imediatamente com água bem quente.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  'Chama em fluido fluorado gera **ácido fluorídrico (HF)** e fosgênio letais! E frostbite nunca leva água quente nem fricção — só água morna suave e atendimento médico.',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Usar ventilação junto ao piso apenas para R-290 (A3), sendo dispensável em R-32 por ter velocidade de chama muito baixa.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'serio',
                texto:
                  'R-32 continua sendo inflamável (A2L) e mais denso que o ar! Exige ventilação ativa, detecção de vazamento e ausência de fontes de ignição.',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'A2L exige ferramentas antifaísca (brushless) e ventilação ativa; e contra ácido fluorídrico (HF) da queima de fluorados, o kit de emergência deve conter gel de gluconato de cálcio a 2,5%.',
            correta: true,
            feedback: [
              {
                quem: 'bia',
                emocao: 'animado',
                texto:
                  'Preparação de elite! Ferramental **A2L**, ventilação ativa e **gluconato de cálcio a 2,5%** no kit contra queimadura química por **HF**!',
              },
            ],
          },
        ],
      },
      {
        id: 'q5',
        enunciado:
          'Qual a faixa crítica de temperatura da água que acelera a proliferação da bactéria *Legionella pneumophila* em torres de resfriamento e qual proteção respiratória é obrigatória na higienização?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Entre 25°C e 45°C; exige respirador purificador com filtro mecânico classe PFF2/N95 ou PFF3 contra inalação de aerossóis contaminados.',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Cravou a biologia e o EPI! Entre **25°C e 45°C** a *Legionella* multiplica rápido, e só **PFF2/N95** ou **PFF3** protege os pulmões contra névoa contaminada!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Entre 5°C e 15°C (água gelada de fan-coils); exige apenas máscara cirúrgica descartável de três camadas.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'Abaixo de 20°C a *Legionella* fica dormente; o perigo explode entre **25°C e 45°C** (torres/bandejas mornas), e máscara cirúrgica não veda aerossol!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Entre 55°C e 70°C; exige apenas óculos de proteção porque a bactéria se transmite só por ingestão acidental de água.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'serio',
                texto:
                  'Acima de 60°C a bactéria começa a morrer (desinfecção térmica)! A contaminação grave ocorre por **inalação de gotículas/aerossóis** — por isso PFF2/PFF3 é vital.',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'Entre 25°C e 45°C; dispensando respirador se a torre for higienizada apenas com hidrojato de água limpa sem biocida químico.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'Hidrojato em torre suja cria justamente a nuvem de aerossóis com *Legionella*! Sem **PFF2/PFF3** e protocolo de biocida, o técnico inala a bactéria direto.',
              },
            ],
          },
        ],
      },
    ],
  },

  // ── MÓDULO 02 ─────────────────────────────────────────────────────────────
  {
    cursoId: 'manutencao-hvac',
    moduloId: 'mod-02',
    titulo: 'Desafio da Rodada · Módulo 02: Metodologia de Diagnóstico — Lendo o Sistema',
    aulasCobertas: ['m02-01', 'm02-02', 'm02-03'],
    contextoInicial:
      'Regra "O Ar Antes do Gás" na veia! Cinco casos reais integrando vazão de ar e ΔT, Bubble/Dew Point em zeotrópicos, Matriz dos 8 Cenários, Barramento CC e teste de IPM + DR Tipo B.',
    falaSucesso:
      'Olho clínico de diagnosticador! Você lê ΔT, separa Bubble de Dew Point, mata restrição vs subcarga na Matriz dos 8 Cenários e testa IPM sem adivinhação.',
    falaReforco:
      'Revise o Módulo 02: 400 CFM/TR e ΔT 8–13°C, Dew Point (SH) vs Bubble Point (SC), assinatura de restrição (SH alto + SC alto), 310 VDC no 220V e DR Tipo B.',
    questoes: [
      {
        id: 'q1',
        enunciado:
          'Aplicando a regra "O Ar Antes do Gás" num Splitão de conforto operando em regime estável, qual vazão de ar nominal e qual faixa de ΔT de bulbo seco (T_retorno − T_insuflamento) confirmam troca térmica saudável?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Cerca de 250 CFM por TR e ΔT entre 16°C e 20°C para garantir que o ar saia bem gelado nas grelhas.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  '250 CFM/TR com ΔT > 16°C é sintoma clássico de **fluxo de ar baixo** (filtro entupido, correia patinando ou serpentina suja) — a próxima parada é congelamento!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Cerca de 600 CFM por TR e ΔT entre 4°C e 6°C para manter o evaporador sempre livre de condensação.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'didatico',
                texto:
                  '600 CFM/TR passa rápido demais pela serpentina, derruba o ΔT pra 4–6°C e impede a desumidificação do ambiente!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Cerca de 400 CFM por TR (680 m³/h por TR) e ΔT de bulbo seco entre 8°C e 13°C (15°F a 22°F) em umidade normal.',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Bússola de campo cravada! **400 CFM/TR** e **ΔT de 8°C a 13°C** confirmam ar sadio antes mesmo de rosquear o manifold!',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'Qualquer vazão acima de 150 CFM/TR atende, pois o ΔT ideal depende apenas da carga de gás no condensador.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'serio',
                texto:
                  'Vazão de ar define diretamente a pressão de sucção, o SH e o ΔT! Por isso sempre validamos o ar antes de mexer no gás.',
              },
            ],
          },
        ],
      },
      {
        id: 'q2',
        enunciado:
          'Num sistema operando com fluido zeotrópico de alto glide térmico (como R-407C), quais colunas da tabela P×T devem ser lidas para calcular Superaquecimento (SH) e Sub-resfriamento (SC)?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Ponto de Bolha (Bubble Point) para o Superaquecimento e Ponto de Orvalho (Dew Point) para o Sub-resfriamento.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'bem-humorado',
                texto:
                  'Inverteu o macete! Na sucção você quer saber se tudo já virou vapor (**Dew / Orvalho**); na linha de líquido quer saber se tudo já condensou em líquido (**Bubble / Bolha**).',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Ponto de Orvalho (Dew Point / Vapor) para o Superaquecimento na sucção, e Ponto de Bolha (Bubble Point / Líquido) para o Sub-resfriamento na linha de líquido.',
            correta: true,
            feedback: [
              {
                quem: 'bia',
                emocao: 'animado',
                texto:
                  'Termodinâmica fina! **Dew Point → SH** (última gota vira vapor) e **Bubble Point → SC** (última bolha vira líquido) — zero erro de 5°C–7°C no glide!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Ponto de Bolha para ambos os cálculos, compensando o glide adicionando um valor fixo de +3°C ao resultado final.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'Usar Bolha na sucção superestima o SH real e pode mascarar retorno de líquido ao compressor!',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'A média aritmética entre Ponto de Bolha e Ponto de Orvalho, já que ambos variam igualmente ao longo da serpentina.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'didatico',
                texto:
                  'A temperatura média serve para estimar o meio da serpentina, mas para **SH** real na saída usa-se **Dew** e para **SC** real na saída usa-se **Bubble**.',
              },
            ],
          },
        ],
      },
      {
        id: 'q3',
        enunciado:
          'Com serpentinas limpas e fluxo de ar perfeito, um sistema com válvula de expansão apresenta: Sucção Baixa, Descarga Baixa, Superaquecimento (SH) Alto, Sub-resfriamento (SC) Alto e queda de temperatura perceptível após o filtro secador. Qual o diagnóstico?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Subcarga severa de refrigerante por vazamento, que reduz a pressão de sucção e faz o SH disparar.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'Olha o **SC Alto**! Se faltasse gás (subcarga), o condensador estaria vazio e o SC seria BAIXO ou zero. SC Alto + SH Alto = fluido represado!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Sobrecarga de refrigerante inundando o condensador e elevando o SC acima da faixa nominal.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'didatico',
                texto:
                  'Na sobrecarga a pressão de descarga estaria ALTA (não baixa) e o evaporador não ficaria faminto com sucção baixa e SH alto!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Compressor ineficiente com bypass interno entre descarga e sucção, reduzindo a taxa de compressão.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'serio',
                texto:
                  'Compressor com bypass deixa a sucção ALTA e a descarga BAIXA (as pressões tendem a equalizar) — aqui ambas estão baixas com SC alto.',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'Restrição na linha de líquido (filtro secador saturado ou válvula obstruída), represando líquido no condensador (SC alto) e deixando o evaporador faminto (SH alto).',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Assinatura inconfundível da Matriz dos 8 Cenários! **SH Alto + SC Alto + ΔT no filtro secador** = restrição na linha de líquido — não adicione gás!',
              },
            ],
          },
        ],
      },
      {
        id: 'q4',
        enunciado:
          'Numa condensadora Inverter alimentada em 220 V CA monofásico, qual é a tensão esperada no Barramento CC (DC Link) nos capacitores eletrolíticos, e qual o critério seguro antes de tocar na placa?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Cerca de 310 V CC (220 × √2 ≈ 311 V CC); aguardar 5 a 10 minutos após desligar e confirmar no multímetro tensão inferior a 30 V CC.',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Eletrônica de bancada segura! `220 × √2 ≈ 311 V CC` — espera 5–10 min e confirma **< 30 V CC** nos capacitores antes de encostar!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Exatamente 220 V CC (igual à tensão RMS da rede); pode-se tocar após 30 segundos porque o circuito PFC drena a carga instantaneamente.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'Após retificação em onda completa + capacitores, a tensão sobe ao pico (`220 × √2 ≈ 311 V CC`, ou até ~380 V CC com PFC ativo) e leva minutos para descarregar!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Cerca de 540 V CC (mesmo em 220 V monofásico); deve-se descarregar fechando curto rápido entre P e N com alicate isolado.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  '~540 V CC é de rede 380V trifásica (`380 × √2`)! E nunca dê curto direto em capacitores — use o tempo de descarga e resistor adequado se necessário.',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'Cerca de 24 V CC na placa de potência, ficando a alta tensão restrita exclusivamente aos bornes de entrada L e N.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'serio',
                texto:
                  'Perigo letal pensar assim! Toda a etapa de potência (ponte, capacitores, IPM e saída U/V/W) opera acima de **310 V CC**!',
              },
            ],
          },
        ],
      },
      {
        id: 'q5',
        enunciado:
          'Para testar um módulo IPM na escala de Teste de Diodo (cabos U/V/W soltos do compressor) e escolher o DR correto para o quadro de máquinas Inverter, qual padrão está certo?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Medir resistência em Ohms (~100 Ω nos dois sentidos entre P e U/V/W) e instalar DR Tipo AC de 30 mA igual aos circuitos de iluminação.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'Semicondutor se testa em **Modo Diodo** (não Ohms!), e **DR Tipo AC** sofre cegamento ou disparos espúrios com correntes CC de inversores!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Os 6 diodos de roda-livre (P↔U/V/W e N↔U/V/W) medem ~0,4 V a 0,6 V num sentido e OL no inverso; o quadro exige DR Tipo B (sensível a fuga CC alisada e alta frequência).',
            correta: true,
            feedback: [
              {
                quem: 'bia',
                emocao: 'animado',
                texto:
                  'Laudo de laboratório! **~0,4–0,6 V / OL** simétricos nos 6 diodos do **IPM** e **DR Tipo B** no quadro pra proteger sem desarme fantasma!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Os 6 diodos devem marcar 0,0 V (continuidade) entre P e N para confirmar a ponte fechada, e deve-se remover o DR do quadro para evitar desarmes.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  '0,0 V entre P e N é curto-circuito total no IPM! E retirar o DR desrespeita a NBR 5410 — a solução técnica é usar o **DR Tipo B** adequado.',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'Testar o IPM com Megômetro de 500 V CC entre U/V/W e P/N, e aterrar a malha do cabo RS-485 nas duas pontas para estabilizar o DR.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'ironico',
                texto:
                  'Megômetro no IPM queima o módulo na hora, e aterrar shield nas duas pontas cria ground loop! Use modo diodo e aterramento single-ended.',
              },
            ],
          },
        ],
      },
    ],
  },

  // ── MÓDULO 03 ─────────────────────────────────────────────────────────────
  {
    cursoId: 'manutencao-hvac',
    moduloId: 'mod-03',
    titulo: 'Desafio da Rodada · Módulo 03: Manutenção do Fluxo de Ar, Serpentinas e Drenagem',
    aulasCobertas: ['m03-01', 'm03-02', 'm03-03', 'm03-04'],
    contextoInicial:
      'Quase toda quebra de eficiência começa na poeira, no químico errado ou no dreno entupido! Cinco casos de lavagem de evaporadora/MCHE, filtragem MPPS, chave boia e dreno de câmara fria.',
    falaSucesso:
      'Mestre em Troca Térmica e Higiene! Você preserva EEVs e microcanais de alumínio, elimina bypass de filtros e projeta drenagem até para -20°C.',
    falaReforco:
      'Revise o Módulo 03: proteção da bobina EEV (< 200 PSI), pH neutro em Microcanais (6,5–7,5 / de dentro para fora), MPPS 0,3 µm + bypass de 1–2 mm, declividade 1% e Heat Tracing.',
    questoes: [
      {
        id: 'q1',
        enunciado:
          'Durante a lavagem da serpentina evaporadora de um equipamento Inverter equipado com Válvula de Expansão Eletrônica (EEV), qual procedimento evita danos elétricos e amassamento de aletas?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Manter a bobina da EEV encaixada (pois é resinada à prova d’água) e lavar em ângulo inclinado de 45° a 500 PSI para arrancar melhor o biofilme.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'Jato a 500 PSI em 45° deita todas as aletas de alumínio, e água entrando pelo conector da bobina EEV oxida e trava o motor de passo!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Remover a bobina da EEV vedando o conector com plástico estanque e aplicar jato perpendicular às aletas com pressão controlada abaixo de 200 PSI (ideal 100–130 PSI).',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Limpeza de quem cuida do patrimônio do cliente! Bobina da **EEV** protegida e jato perpendicular em **100–130 PSI** (< 200 PSI) deixam as aletas impecáveis.',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Desligar apenas o termostato, remover eventual gelo com espátula metálica fina e aplicar desengraxante fortemente alcalino sem enxágue posterior.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  'Espátula fura tubo de cobre na primeira escorregada e químico sem enxágue corrói o alumínio! Deixe degelar naturalmente, enxágue bem e use pressão controlada.',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'Retirar o sifão P-Trap durante a lavagem em unidades de pressão negativa para a água suja sair mais depressa e não recolocá-lo depois.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'serio',
                texto:
                  'Sem sifão em bandeja de pressão negativa, o ventilador suga ar pelo dreno e faz a bandeja transbordar no forro assim que a máquina volta a operar!',
              },
            ],
          },
        ],
      },
      {
        id: 'q2',
        enunciado:
          'Você chega numa condensadora de Microcanais (MCHE 100% alumínio) encardida de poluição urbana. Qual a diferença crítica de produto químico e sentido do jato comparada a uma serpentina tradicional?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Usar desincrustante ácido espumante (pH < 3) para soltar rápido a graxa e jatear de fora para dentro a 1.200 PSI com bico ponteira fina.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  'Ácido ou soda cáustica perfura o alumínio fino do **MCHE** em minutos, e jato de fora pra dentro soca a sujeira ainda mais fundo nas microaletas!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Usar detergente alcalino forte (pH 12) diluído 1:1 e lavar de fora para dentro a 600 PSI com bico leque de 40°.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'Alumínio é anfótero — tanto ácido quanto alcalino forte (pH 12) corroem o **MCHE**! Só pH neutro e jato no sentido oposto ao fluxo de ar.',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Usar exclusivamente detergente pH neutro (6,5 a 7,5), pressão máxima de 600 PSI com bico leque de 15°–40° e jatear no sentido oposto ao fluxo de ar (de dentro para fora).',
            correta: true,
            feedback: [
              {
                quem: 'bia',
                emocao: 'animado',
                texto:
                  'Manual de MCHE respeitado à risca! **pH neutro (6,5–7,5)**, **≤ 600 PSI** com leque largo e sempre **de dentro para fora** pra expulsar a sujeira!',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'Não aplicar água em microcanais; apenas soprar ar comprimido a 150 PSI em ângulo raso para não molhar o alumínio.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'didatico',
                texto:
                  'Ar sozinho não remove gordura aderida e bico inclinado amassa as microaletas! Água + detergente **pH neutro** de dentro pra fora (≤ 600 PSI) é o padrão seguro.',
              },
            ],
          },
        ],
      },
      {
        id: 'q3',
        enunciado:
          'Sobre física da filtragem (ASHRAE 52.2 / ISO 16890), o que significa MPPS, quanto uma pequena fresta no caixilho derruba um filtro fino e como identificar saturação num filtro de carvão ativado?',
        opcoes: [
          {
            id: 'a',
            texto:
              'MPPS é o tamanho mais difícil de reter (~0,3 µm, referência do HEPA 99,97%); fresta de 1–2 mm pode derrubar um MERV 14 de 95% para ~20%; e o carvão ativado satura quimicamente sem subir o ΔP no manômetro.',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Engenharia de ar limpo! **MPPS ~0,3 µm**, vedação hermética contra **bypass** e troca programada/olfativa do **carvão ativado** (porque o Magnehelic não acusa saturação química)!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'MPPS é a menor partícula existente (0,01 µm); frestas de 2 mm tiram no máximo 5% da eficiência; e o carvão ativado avisa que saturou quando o ΔP triplica no Magnehelic.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'didatico',
                texto:
                  'Partículas < 0,1 µm são capturadas facilmente por difusão browniana — o ponto mais difícil (**MPPS**) é **~0,3 µm**! E o carvão ativado adsorve gases nos microporos sem aumentar o ΔP.',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Filtros MERV 14 e HEPA operam por peneiramento simples e podem ser lavados em água corrente até três vezes antes de perderem a vedação do caixilho.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  'Lavar filtro fino MERV 13–16 ou HEPA destrói a carga eletrostática e abre microfuros no meio filtrante! São elementos estritamente descartáveis.',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'O bypass de 2 mm só preocupa em filtros grossos G4; em filtros MERV 14 a alta perda de carga puxa todo o ar através da manta.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'ironico',
                texto:
                  'É justamente o contrário! Quanto maior a perda de carga do filtro (MERV 14), mais o ar foge pela fresta de menor resistência — derrubando a eficiência de **95% para ~20%**!',
              },
            ],
          },
        ],
      },
      {
        id: 'q4',
        enunciado:
          'Ao projetar e manter uma linha de drenagem comercial com chave boia de segurança (24 VCA) e tratamento preventivo de bandeja, qual trio de boas práticas está correto?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Declividade de 0,2%, chave boia ligada em paralelo entre R e C para abrir o disjuntor rápido, e pastilhas de cloro/hipoclorito na bandeja.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'Ligação entre R e C fecha curto no transformador 24 VCA, e hipoclorito corrói serpentinas de alumínio/cobre e resseca polímeros!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Declividade mínima de 1% (1 cm/m), chave boia em série no borne R ou Y (24 VCA) para cortar o resfriamento, e pastilhas à base de sais de amônio quaternário.',
            correta: true,
            feedback: [
              {
                quem: 'bia',
                emocao: 'animado',
                texto:
                  'Dreno blindado! **≥ 1%** de caimento, boia em **série em R ou Y** cortando o compressor antes do alagamento e **amônio quaternário** preservando metais e plásticos!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Declividade de 1%, retirada da válvula de retenção na saída da bomba de condensado para aumentar vazão, e fita PVC comum exposta à lâmpada UV-C.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  'Sem Check Valve na bomba, a água da tubulação vertical volta toda pro reservatório (ciclagem eterna!), e radiação UV-C (254 nm) esfarela PVC/fitas sem blindagem metálica!',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'Declividade de 1%, chave boia em série apenas no fio do ventilador interno (G) mantendo o compressor ligado para secar a bandeja.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'ironico',
                texto:
                  'Desligar o ventilador com o compressor rodando transforma a serpentina num bloco de gelo que depois alaga o dobro! A boia corta **R** ou **Y**.',
              },
            ],
          },
        ],
      },
      {
        id: 'q5',
        enunciado:
          'Numa câmara de congelados a −20°C, a água do degelo vira gelo dentro do tubo de dreno e bloqueia o escoamento a cada ciclo. Qual solução construtiva resolve definitivamente?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Aumentar o diâmetro do tubo de dreno de 25 mm para 50 mm e manter o sifão P-Trap dentro da câmara para o gelo formar selo térmico.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'bem-humorado',
                texto:
                  'Sifão dentro de câmara a −20°C vira tampão de gelo sólido em duas horas! O sifão fica sempre do lado externo aquecido.',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Instalar tubo de cobre nu com declividade de 5% dentro da câmara para a água escorrer antes de congelar, sem precisar de resistência.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'didatico',
                texto:
                  'A −20°C, o cobre conduz o frio direto pra fina lâmina de água do final do degelo e congela em camadas até fechar o tubo!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Fita de aquecimento elétrica autorregulável (Heat Tracing) no trecho frio, revestida com isolamento elastomérico ≥ 25 mm, com o sifão instalado do lado externo aquecido.',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Padrão frigorífico impecável! **Heat Tracing** + **≥ 25 mm** de isolamento + **sifão externo** mantêm o degelo escoando livre a −20°C!',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'Programar o tempo de degelo elétrico para o dobro da duração para que a água saia fervendo até o ralo externo sem isolamento no cano.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'Dobrar o degelo joga carga térmica enorme na câmara, cria névoa/gelo no teto e não impede o congelamento residual da linha sem Heat Tracing!',
              },
            ],
          },
        ],
      },
    ],
  },

  // ── MÓDULO 04 ─────────────────────────────────────────────────────────────
  {
    cursoId: 'manutencao-hvac',
    moduloId: 'mod-04',
    titulo: 'Desafio da Rodada · Módulo 04: Integridade do Circuito Frigorífico — Vazamentos, Carga e Óleo',
    aulasCobertas: ['m04-01', 'm04-02', 'm04-03'],
    contextoInicial:
      'Circuito frigorífico aberto é cirurgia de precisão! Cinco casos de detecção de vazamentos, carga de zeotrópicos (TXV vs Capilar), DTD de câmaras, Lei de Paschen no vácuo e protocolo pós-Burnout.',
    falaSucesso:
      'Cirurgião frigorífico! Você evita trinca por amônia no latão, sabe quando recolher 100% do zeotrópico, respeita a Lei de Paschen e limpa Burnout sem deixar ácido no sistema.',
    falaReforco:
      'Revise o Módulo 04: detector ≤ 7 cm/s + espuma sem amônia, recolhimento > 20% em zeotrópicos, SC para TXV/EEV vs SH para Capilar, DTD 10°F e protocolo pós-Burnout.',
    questoes: [
      {
        id: 'q1',
        enunciado:
          'Durante a caça a vazamentos e o reparo por brasagem entre tubo de cobre e válvula de serviço em latão, qual conjunto de práticas segue a boa engenharia?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Passar o detector eletrônico rápido por cima do tubo, testar com detergente amoniacal na porca de latão e soldar cobre-latão sem fluxo usando só foscoper comum.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'Três armadilhas juntas! Gás desce (passe **por baixo a ≤ 7 cm/s**), amônia trinca latão (**SCC**) e cobre-latão exige **liga prata 45–56% com fluxo**!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Mover o detector a ≤ 7 cm/s por baixo do tubo, usar espuma sem amônia em latão (evitando SCC), purgar N₂ a 2–3 SCFH na brasagem e unir cobre-latão com prata 45%–56% + fluxo.',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Padrão ouro de oficina! **≤ 7 cm/s por baixo**, zero amônia (sem **SCC**), **N₂ 2–3 SCFH** e **Prata 45–56% + fluxo** em latão/aço!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Aplicar óleo Nylog Blue na rosca e dobrar o torque da tabela SAE para compensar o atrito reduzido e esmagar o cone de cobre.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  'Óleo lubrificante REDUZ o atrito da rosca — dobrar o torque com Nylog esmaga e racha o flange na hora! Respeite rigorosamente a tabela de torque.',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'Pressurizar a linha a 300 PSI com nitrogênio durante a brasagem para a pressão interna soprar qualquer sujeira para fora da junta.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'Jamais brase linha pressurizada! A purga durante a solda é fluxo aberto suave de **2–3 SCFH** (~1–3 psig).',
              },
            ],
          },
        ],
      },
      {
        id: 'q2',
        enunciado:
          'Um sistema com zeotrópico série 400 (como R-407C) perdeu cerca de 30% da carga por vazamento em fase vapor. Após consertar e evacuar < 500 mícrons, como recarregar e qual método usar no ajuste fino?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Completar os 30% faltantes em fase vapor com cilindro em pé, ajustando sistemas com TXV pelo Superaquecimento e sistemas com Capilar pelo Sub-resfriamento.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  'Inverteu tudo! Perda > 20% em vapor fraciona o blend (recolha 100% e carregue líquido por peso), e o ajuste fino é **SC para TXV/EEV** e **SH Alvo para Capilar/Orifício Fixo**!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Completar os 30% em fase líquida pela balança sem recolher o resto, pois o R-407C não fraciona quando o vazamento ocorre em fase vapor.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'didatico',
                texto:
                  'Justamente no vazamento em **fase vapor** é que os componentes mais voláteis escapam primeiro, alterando a composição! Acima de **20%** de perda, recolha 100% e recarregue virgem.',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Recolher 100% do remanescente (perda > 20% fraciona o blend) e carregar por peso na fase líquida; no ajuste fino, TXV/EEV é ajustada pelo Sub-resfriamento (4,5–7,8°C) e Capilar/Orifício Fixo pelo SH Alvo.',
            correta: true,
            feedback: [
              {
                quem: 'bia',
                emocao: 'animado',
                texto:
                  'Precisão cirúrgica! Perda **> 20%** em zeotrópico = carga nova 100% líquida por peso; **TXV/EEV → SC** e **Orifício Fixo → SH Alvo**!',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'Recolher 100% e carregar em fase vapor até a pressão de sucção atingir 120 PSI independentemente da temperatura ambiente externa.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'ironico',
                texto:
                  'Blends série 400 entram em **fase líquida** (nunca vapor!), e carregar por pressão fixa sem olhar SC/SH e temperatura ambiente é receita garantida de sobrecarga no frio!',
              },
            ],
          },
        ],
      },
      {
        id: 'q3',
        enunciado:
          'Na refrigeração comercial de alimentos frescos (carnes, frutas e hortaliças), por que o DTD (Temperatura da Câmara − Temperatura de Evaporação) é projetado em ~10°F (5,5°C) e não nos ~35°F (19,5°C) do ar-condicionado?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Porque um DTD pequeno (~10°F / 5,5°C) mantém a umidade relativa alta (85%–90%), evitando desidratação, murchamento e perda de peso vendável dos produtos.',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Dinheiro salvo pro dono do açougue! **DTD baixo (~10°F)** segura a umidade em **85%–90%** e evita transformar carne fresca em carne seca no evaporador!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Porque evaporadores de câmara fria têm menor área de troca e não conseguem operar com DTD acima de 10°F sem estourar a pressão de descarga.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'didatico',
                texto:
                  'É exatamente o contrário: pra conseguir DTD pequeno de **10°F**, o evaporador de câmara precisa de MAIOR área de serpentina — tudo pra não ressecar o alimento!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Para derrubar a umidade relativa da câmara abaixo de 40% e impedir o crescimento de fungos nas embalagens de papelão.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'ironico',
                texto:
                  '40% de umidade num açougue resseca toda a mercadoria em horas! Quanto MENOR o DTD, MAIOR a umidade relativa preservada na câmara.',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'Apenas para economizar energia no degelo elétrico, sem relação direta com a umidade relativa do ar interno.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'serio',
                texto:
                  'DTD governa diretamente a temperatura da serpentina frente ao Ponto de Orvalho — quanto maior o DTD, mais água é arrancada do produto!',
              },
            ],
          },
        ],
      },
      {
        id: 'q4',
        enunciado:
          'Sobre análise de óleo POE e testes elétricos de isolamento no compressor, quais limites acusam degradação ácida e por que é proibido aplicar Megômetro ou partir o compressor sob vácuo?',
        opcoes: [
          {
            id: 'a',
            texto:
              'O óleo POE tolera até 1.000 ppm de água antes de acidificar, e o vácuo profundo é o ambiente ideal para passar Megômetro a 1.000 VDC por não haver umidade nos bornes.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'Dois erros graves! Acima de **80 ppm** o POE já degrada, e sob vácuo a rigidez dielétrica despenca (**Lei de Paschen**), gerando arco voltaico interno no motor!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Umidade > 80 ppm e acidez TAN > 0,15 mg KOH/g levam a hidrólise e Copper Plating; e aplicar Megômetro ou tensão sob vácuo causa arco voltaico nos enrolamentos pela queda de rigidez dielétrica (Lei de Paschen).',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Química + Física de alto nível! **POE < 50–80 ppm**, **TAN < 0,15** e jamais energizar ou meggar compressor sob vácuo (**Lei de Paschen**)!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'A diferença entre POE e PVE é que o POE nunca sofre hidrólise com água; já o teste sob vácuo só danifica o compressor se faltar óleo no cárter.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'didatico',
                texto:
                  'Quem resiste à hidrólise é o **PVE** (não o POE)! E o arco sob vácuo (**Lei de Paschen**) ocorre pela baixa pressão do gás isolante, mesmo com cárter cheio.',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'Se um compressor parado no frio marcar 0,4 MΩ no megômetro, está condenado na hora — aquecer o cárter não altera a leitura de isolação.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'confiante',
                texto:
                  'Refrigerante líquido migrado no óleo frio derruba a isolação aparente! Aqueça o cárter (expulse o líquido) e repita o megômetro antes de condenar compressor bom.',
              },
            ],
          },
        ],
      },
      {
        id: 'q5',
        enunciado:
          'Após um Burnout ácido severo (óleo preto e odor pungente de enrolamento queimado), qual protocolo de descontaminação protege o compressor novo de queimar em poucas semanas?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Recolher o fluido contaminado no cilindro de reuso da máquina, trocar só o filtro de líquido padrão e fazer um vácuo único até 500 mícrons.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  'Reaproveitar gás ácido de Burnout é envenenar o compressor novo no primeiro minuto! Fluido de Burnout vai pra cilindro dedicado de descarte.',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Lavar as linhas com álcool isopropílico ou detergente neutro, soprar com ar comprimido da oficina e deixar filtro antiácido na sucção para sempre.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'Água/ar comprimido contaminam ainda mais o sistema! Usa-se solvente frigorífico específico + N₂ (≤ 150 psig), e o filtro de sucção tem ΔP monitorado e retirada pós-limpeza.',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Trocar o compressor, adicionar neutralizador químico direto no óleo sem lavar a linha e monitorar apenas a corrente nominal por 30 minutos.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'serio',
                texto:
                  'Aditivo mágico não remove fuligem, cobre dissolvido nem lama ácida das tubulações! Sem flush com solvente + filtros antiácidos + vácuo triplo, a falha retorna.',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'Descartar o fluido contaminado, lavar linhas com solvente específico (ex.: Rx11) + N₂ (≤ 150 psig), instalar filtro de líquido + filtro de sucção antiácido (70% alumina / 30% peneira), vácuo triplo até 200 µm e retestar acidez em 48h–72h.',
            correta: true,
            feedback: [
              {
                quem: 'bia',
                emocao: 'animado',
                texto:
                  'Protocolo pós-Burnout de hospital! **Descarte**, **flush + N₂ ≤ 150 psig**, **antiácido 70/30**, **vácuo triplo 200 µm** e **reteste TAN em 48–72h**!',
              },
            ],
          },
        ],
      },
    ],
  },

  // ── MÓDULO 05 ─────────────────────────────────────────────────────────────
  {
    cursoId: 'manutencao-hvac',
    moduloId: 'mod-05',
    titulo: 'Desafio da Rodada · Módulo 05: Manutenção Elétrica — Contatores, Capacitores e Motores',
    aulasCobertas: ['m05-01', 'm05-02'],
    contextoInicial:
      'Multímetro, capacímetro e olho vivo! Cinco casos sobre Voltage Drop em contatores, capacímetro sob carga, desbalanceamento NEMA MG-1, PSC vs ECM e rolamentos atacados por EDM em VFDs.',
    falaSucesso:
      'Eletricista HVAC de bancada! Você pega contator carbonizado em 500 mV, calcula capacitor rodando, respeita NEMA MG-1 e protege motores VFD contra EDM.',
    falaReforco:
      'Revise o Módulo 05: limite de 0,5 V CA no polo do contator, fórmula µF = (I × 2.652)/V, limite de 2% da NEMA MG-1, comportamento de ECM sob restrição e anéis AEGIS contra fluting.',
    questoes: [
      {
        id: 'q1',
        enunciado:
          'No teste de queda de tensão (Voltage Drop Test) entre a entrada (L) e a saída (T) do mesmo polo de um contator fechado sob carga nominal do compressor, qual leitura denuncia carbonização (pitting) e exige troca?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Queda superior a 5 V CA; abaixo disso, basta lixar as pastilhas de prata com lixa fina para recuperar o contato.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  '5 V CA num polo já tá derretendo o borne! O limite é **> 0,5 V CA (500 mV)** — e nunca lixe pastilha de prata, pois você arranca o banho nobre e acelera a oxidação!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Queda de tensão superior a 0,5 V CA (500 mV) através do polo fechado sob carga, exigindo substituição do contator.',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Detecção preventiva cirúrgica! Passou de **0,5 V CA (500 mV)** no mesmo polo sob carga? Troca o contator antes que ele solde ou queime o compressor!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'O teste sob carga é desnecessário se o teste de continuidade (bip) com o contator desligado marcar 0,2 Ω.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'didatico',
                texto:
                  'Bip sem carga engana muito! Um único ponto de contato apita no multímetro desligado, mas gera calor destrutivo quando passam 20 A reais sob carga.',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'Qualquer queda abaixo de 10% da tensão de linha (22 V CA em rede 220 V) ainda é considerada aceitável para contatores comerciais.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'ironico',
                texto:
                  '22 V CA × 20 A dá 440 watts de fogueira dentro do quadro elétrico! Passou de **0,5 V CA**, contator condenado!',
              },
            ],
          },
        ],
      },
      {
        id: 'q2',
        enunciado:
          'Um capacitor permanente de 45 µF ± 5% / 440 V precisa ser validado em campo. Qual é sua faixa aceitável e como medi-lo rodando (60 Hz) pela Fatoração de Amperagem?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Faixa de 40,5 µF a 49,5 µF; na falta do 440 V, pode-se usar um 45 µF / 250 V em compressores 220 V sem risco dielétrico.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  '±5% de 45 dá **42,75 a 47,25 µF**! E jamais rebaixe tensão de isolação (440 V → 250 V): a tensão sobre o capacitor no enrolamento auxiliar ultrapassa 300 V!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Faixa de 42,75 µF a 47,25 µF; rodando a 60 Hz calcula-se µF = (V_capacitor × 2.652) / I_auxiliar.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'bem-humorado',
                texto:
                  'Inverteu o numerador com o denominador! A fórmula certa em 60 Hz é `µF = (I_auxiliar × 2.652) / V_capacitor`.',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Faixa de 42,75 µF a 47,25 µF; rodando em 60 Hz calcula-se µF = (I_auxiliar × 2.652) / V_capacitor, trocando preventivamente se cair mais de 5%–10%.',
            correta: true,
            feedback: [
              {
                quem: 'bia',
                emocao: 'animado',
                texto:
                  'Conta de bancada afiada! **42,75–47,25 µF** e `µF = (I × 2.652) / V` em 60 Hz — testa sem nem precisar desligar a máquina do cliente!',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'A inspeção visual da caneca sem estufamento dispensa capacímetro e fatoração de amperagem em capacitores de polipropileno.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'serio',
                texto:
                  'Capacitor cansado pode estar lindinho por fora e já ter perdido 30% da capacitância por dentro, superaquecendo o enrolamento auxiliar do motor!',
              },
            ],
          },
        ],
      },
      {
        id: 'q3',
        enunciado:
          'Pela norma NEMA MG-1, qual o limite máximo de Desbalanceamento de Tensão em motores trifásicos e como ele se multiplica na corrente e na temperatura do enrolamento?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Máximo de 2% na tensão; cada 1% gera 6%–10% de desbalanceamento de corrente (até 12%–20% com 2%) e elevação térmica de ~2 × (% Desbalanceamento)².',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'NEMA MG-1 na ponta dos dedos! **≤ 2%** na tensão, multiplicador **6× a 10×** na corrente e aquecimento quadrático **`2 × %²`**!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Máximo de 5% na tensão; o desbalanceamento de corrente segue na proporção 1:1 (5% de tensão gera 5% de corrente e +5% de temperatura).',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'Não é 1:1! Um pequeno desbalanceamento de tensão multiplica **6× a 10×** na corrente e **2 × %²** na temperatura — 5% já derrete o verniz (+50% de calor)!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Máximo de 10% na tensão; se o relé térmico desarmar por fase desbalanceada, basta subir o ajuste do relé em 20% para compensar.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  'Subir relé térmico pra esconder desbalanceamento de fase é assinar a sentença de queima do motor! O teto de tensão pela NEMA MG-1 é **2%**.',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'O desbalanceamento de tensão só afeta motores de partida direta; compressores com partida estrela-triângulo toleram até 8% sem aquecimento.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'didatico',
                texto:
                  'Depois que entra em regime (triângulo), o motor sofre o mesmíssimo efeito de sequência negativa — o teto segue sendo **2%**!',
              },
            ],
          },
        ],
      },
      {
        id: 'q4',
        enunciado:
          'Os filtros de uma AHU começam a entupir e a pressão estática nos dutos dispara. Como reagem um motor de ventilador PSC (indução CA) versus um motor ECM (vazão constante)?',
        opcoes: [
          {
            id: 'a',
            texto:
              'O motor PSC acelera para manter a vazão e queima por sobrecorrente, enquanto o motor ECM reduz a rotação e economiza energia automaticamente.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'bem-humorado',
                texto:
                  'Trocou os motores! O PSC "entrega os pontos" (cai vazão e cai corrente), enquanto o **ECM de vazão constante** acelera e sobe a corrente pra brigar contra o filtro sujo!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Ambos aumentam a corrente quando o duto fica totalmente aberto (sem filtro), pois não há diferença de curva entre motor de indução e motor brushless.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'didatico',
                texto:
                  'No PSC (ventilador centrífugo curvado pra frente), menos restrição aumenta vazão e corrente — já o ECM controla eletronicamente a rotação pra perseguir o CFM alvo!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'O motor PSC perde vazão e reduz sua corrente sob restrição, enquanto o ECM de vazão constante acelera e eleva drasticamente a potência/corrente tentando manter os CFM até entrar em sobrecarga.',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Sacada fundamental de manutenção moderna! Em **ECM**, filtro sujo ou damper fechado faz o motor acelerar e torrar o módulo eletrônico tentando segurar a vazão!',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'O motor ECM usa um capacitor permanente de alta capacitância que desarma o motor assim que a pressão estática passa de 0,5 in. WC.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'serio',
                texto:
                  'Motor ECM é brushless DC com inversor integrado — não usa capacitor de marcha externo igual ao PSC!',
              },
            ],
          },
        ],
      },
      {
        id: 'q5',
        enunciado:
          'Num grande ventilador de AHU acionado por Inversor de Frequência (VFD), rolamentos novos começam a roncar em menos de um ano e, ao abrir, a pista apresenta estrias regulares tipo "tábua de lavar" (fluting). Qual a causa e a prevenção?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Falta de graxa por intervalo longo; previne-se bombeando graxa nova toda semana até transbordar pelos retentores e misturando bases de lítio com poliureia.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  'Excesso de graxa superaquece o rolamento e invade o estator, e misturar lítio com poliureia faz a graxa escorrer igual óleo ralo! Estrias regulares ("fluting") são dano ELÉTRICO!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Desalinhamento das polias em V; previne-se esticando mais a correia e trocando o rolamento por modelo de esferas simples sem blindagem.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'didatico',
                texto:
                  'Desalinhamento desgasta correias e gera carga axial, mas estrias paralelas simétricas ("tábua de lavar" / **fluting**) são a impressão digital de **descarga elétrica (EDM)**!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Correntes parasitas induzidas no eixo pelo chaveamento PWM do VFD (EDM — Electrical Discharge Machining); previne-se com anéis de aterramento de eixo (microfibra de carbono, ex.: AEGIS) e/ou rolamentos isolados.',
            correta: true,
            feedback: [
              {
                quem: 'bia',
                emocao: 'animado',
                texto:
                  'Diagnóstico de especialista em preditiva! Tensão de modo comum do **VFD** usina a pista por **EDM** — **anel de aterramento de eixo** ou **rolamento cerâmico isolado** matam o problema na raiz!',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'Vibração aerodinâmica das pás; resolve-se reduzindo a frequência portadora do VFD abaixo de 500 Hz sem mexer no aterramento do eixo.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'serio',
                texto:
                  'Para drenar a tensão induzida no rotor com segurança sem cruzar as esferas do rolamento, o remédio definitivo é **anel de aterramento de eixo** + cabo blindado simétrico.',
              },
            ],
          },
        ],
      },
    ],
  },

  // ── MÓDULO 06 ─────────────────────────────────────────────────────────────
  {
    cursoId: 'manutencao-hvac',
    moduloId: 'mod-06',
    titulo: 'Desafio da Rodada · Módulo 06: Ventiladores, Correias, Dutos e Controles',
    aulasCobertas: ['m06-01', 'm06-02', 'm06-03', 'm06-04'],
    contextoInicial:
      'Polias, correias, dutos e automação BMS! Cinco casos reais testando Leis de Afinidade, tensão de correias, limpeza NADCA, NTC 10kΩ vs PT1000 e malhas 4–20 mA / PID.',
    falaSucesso:
      'Mestre da Mecânica e Automação! Você nunca queima motor subindo polia sem conta cúbica, troca jogo casado de correias e diagnostica sensor 4–20 mA e hunting PID com clareza.',
    falaReforco:
      'Revise o Módulo 06: cubo da potência (1,20³ = 1,728), deflexão 1/64" + reajuste em 24–48h, NADCA 0,75 mg/100 cm², NTC vs PT1000 e 4 mA ("zero vivo") vs 0 mA.',
    questoes: [
      {
        id: 'q1',
        enunciado:
          'Pelas Leis de Afinidade dos Ventiladores, você sobe a rotação (RPM) de um ventilador centrífugo em 20% (fator 1,20) para ganhar 20% de vazão. O que ocorre com a Pressão Estática e a Potência exigida no eixo?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Pressão Estática sobe 20% (linear) e Potência sobe 44% (quadrática), cabendo normalmente na margem de serviço do motor existente.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'Faltou um expoente! Vazão é linear (`1,20¹`), **Pressão é quadrática (`1,20² = +44%`)** e **Potência é CÚBICA (`1,20³ = +72,8%`)**!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Pressão Estática sobe 44% (1,20²) e Potência no eixo sobe 72,8% (1,20³), quase certamente levando o motor existente à sobrecarga ou queima.',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'A lei do cubo salva motores! `+20%` no RPM pede **+72,8%** de potência no eixo — e inversamente, baixar 20% no VFD corta quase metade do consumo!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Tanto a Pressão Estática quanto a Potência sobem exatamente 20%, desde que as correias estejam bem tensionadas e alinhadas a laser.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'ironico',
                texto:
                  'Alinhamento a laser não revoga a física dos fluidos! A potência cresce com o **CUBO** da rotação (`1,20³ = 1,728`).',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'Reduzir a rotação em 20% via VFD economiza apenas 20% de potência, pois o rendimento do motor cai na mesma proporção.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'didatico',
                texto:
                  'Pelo cubo (`0,80³ = 0,512`), reduzir 20% da rotação num ventilador economiza quase **49%** de potência no eixo — esse é o ouro do VFD!',
              },
            ],
          },
        ],
      },
      {
        id: 'q2',
        enunciado:
          'Numa transmissão por 3 correias em V paralelas de uma AHU, uma das correias arrebentou. Qual o padrão correto de substituição, deflexão de tensão e retensionamento?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Trocar apenas a correia rompida para economizar, aplicar spray "belt dressing" nas polias espelhadas e esticar sem folga alguma.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  'Uma correia nova puxa toda a carga sozinha e arrebenta logo, "belt dressing" acumula sujeira e correia tipo corda de violão destrói os rolamentos do eixo!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Trocar as 3 correias por marcas equivalentes, ajustar deflexão de 10 mm a cada 100 mm de vão e revisar tensão apenas na preventiva anual.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'didatico',
                texto:
                  '10 mm a cada 100 mm deixa a correia frouxa patinando! A deflexão certa é **1/64" por polegada (~1,6 mm/100 mm)**, jogo casado (**Matched Set**) e reajuste após **24–48h**!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Substituir o jogo completo por correias casadas do mesmo lote (Matched Set), tensionar com deflexão de 1/64" por polegada (~1,6 mm/100 mm de vão) e reajustar após 24–48h de assentamento.',
            correta: true,
            feedback: [
              {
                quem: 'bia',
                emocao: 'animado',
                texto:
                  'Mecânica de primeira! **Matched Set**, **1,6 mm a cada 100 mm** de vão e retorno em **24–48h** após o run-in inicial!',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'Trocar o jogo completo usando alavanca metálica para forçar a correia sobre o canal da polia sem afrouxar a base deslizante do motor.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  'Forçar correia com chave de fenda rompe os cordonéis internos de tração antes mesmo de ligar! Sempre recue a base do motor, encaixe com a mão e tensiona depois.',
              },
            ],
          },
        ],
      },
      {
        id: 'q3',
        enunciado:
          'Sobre vazamentos e limpeza técnica de redes de dutos segundo a NADCA ACR e ABNT NBR 16401, qual afirmação reúne corretamente a perda típica, o método de coleta e o critério de aprovação?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Vazamentos desperdiçam 20%–30% da energia; a limpeza opera sob pressão negativa ≥ 0,01 in. WC (2,5 Pa) com coletor HEPA; e o NADCA Vacuum Test aprova ≤ 0,75 mg/100 cm².',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Padrão **NADCA ACR** cravado! **20%–30%** salvos na vedação (mástique/fita alumínio UL 181), **pressão negativa + HEPA** na limpeza e **≤ 0,75 mg/100 cm²** no teste gravimétrico!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Vazamentos em dutos desperdiçam menos de 3%; a vedação definitiva é feita com fita Silver Tape comum de tecido e dutos de lã de vidro mofados são lavados com hidrojato.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'Silver Tape comum resseca e solta rápido (use mástique ou fita alumínio **UL 181**), e lã de vidro interna encharcada/mofada deve ser **substituída**, nunca lavada!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'A limpeza NADCA é feita sob pressão positiva soprando a poeira para fora pelas grelhas das salas, sendo aprovada quando não há sujeira visível à lanterna.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'ironico',
                texto:
                  'Pressão positiva espalha poeira e esporos de mofo pelo prédio inteiro! A norma exige **pressão negativa ≥ 2,5 Pa** com extrator **HEPA** e critério gravimétrico **≤ 0,75 mg/100 cm²**.',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'Dampers corta-fogo com elo fusível rompido devem ser travados abertos com parafuso para evitar perda de carga durante o NADCA Vacuum Test.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'Crime contra a segurança contra incêndio! Damper corta-fogo com elo rompido exige reposição do elo fusível certificado, jamais travamento mecânico!',
              },
            ],
          },
        ],
      },
      {
        id: 'q4',
        enunciado:
          'Você precisa testar na bancada um Termistor NTC 10kΩ comparado a uma termorresistência RTD PT1000. Como cada um varia com o aumento da temperatura e quais seus valores exatos de referência?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Ambos reduzem a resistência quando aquecem: o NTC 10kΩ mede 10.000 Ω a 0°C e o PT1000 mede 1.000 Ω a 25°C.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'didatico',
                texto:
                  'Trocou as temperaturas e a inclinação do PT1000! O **NTC** cai com calor (**10 kΩ a 25°C**); o **PT1000** SOBE com calor (**1.000 Ω a 0°C**)!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'O NTC 10kΩ diminui resistência ao aquecer e lê 10.000 Ω a 25°C; o PT1000 (PTC linear) aumenta resistência (~3,85 Ω/°C) e lê 1.000 Ω a 0°C (~1.097 Ω a 25°C).',
            correta: true,
            feedback: [
              {
                quem: 'bia',
                emocao: 'animado',
                texto:
                  'Instrumentação de precisão! **NTC 10kΩ** desce com calor (`10 kΩ @ 25°C`) e **PT1000** sobe linear (`1.000 Ω @ 0°C`) — sempre desconectado da placa!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'O NTC 10kΩ aumenta resistência ao aquecer e pode ser substituído livremente por um NTC 5kΩ ou 20kΩ se calibrado no banho de gelo.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  'NTC significa **Negative Temperature Coefficient** (cai ao aquecer) — e trocar 10kΩ por 5kΩ ou 20kΩ faz a placa errar a leitura em dezenas de graus!',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'Para conferir a calibração em banho de gelo (0°C), a medição em Ohms deve ser feita com o sensor conectado à placa energizada.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'serio',
                texto:
                  'Nunca meça resistência (Ohms) em circuito energizado — além de dar leitura falsa pelo paralelo da placa, você pode danificar o multímetro ou a entrada da controladora!',
              },
            ],
          },
        ],
      },
      {
        id: 'q5',
        enunciado:
          'Na automação predial (BMS/DDC), um transdutor 4–20 mA marca 0 mA no supervisório, uma válvula de água gelada oscila sem parar ("hunting") e um damper economizador travou aberto no verão úmido. Qual o diagnóstico integrado?',
        opcoes: [
          {
            id: 'a',
            texto:
              '0 mA significa 0% da pressão medida; o hunting corrige-se dobrando o ganho proporcional; e o economizador aberto no verão reduz a carga do chiller por renovar mais ar.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  'Três armadilhas de automação! `4 mA` é 0% (`0 mA` = cabo partido!), aumentar ganho PIORA o hunting e abrir economizador no verão úmido joga uma tonelada de calor latente no prédio!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              '0 mA indica calibração deslocada; o hunting ocorre por banda proporcional larga demais; e o economizador aberto só aumenta consumo se o ar externo passar de 45°C.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'didatico',
                texto:
                  'Banda proporcional **estreita demais** (ganho alto demais) é que causa hunting! E mesmo a 30°C com 80% UR, a entalpia externa é enorme e explode a conta do chiller.',
              },
            ],
          },
          {
            id: 'c',
            texto:
              '0 mA só ocorre quando a pressão excede 100% da escala; o hunting indica válvula subdimensionada; e o economizador não altera o consumo em dias úmidos.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'serio',
                texto:
                  'Em malha **4–20 mA**, `4 mA` é o zero vivo e `20 mA` é o fundo de escala — **`0 mA`** denuncia cabo partido ou transdutor sem alimentação!',
              },
            ],
          },
          {
            id: 'd',
            texto:
              '0 mA indica fio partido/falta de alimentação (4 mA é o "zero vivo"); hunting vem de ganho proporcional excessivo ou integral muito curto; e economizador travado aberto no verão úmido injeta enorme carga sensível/latente.',
            correta: true,
            feedback: [
              {
                quem: 'bia',
                emocao: 'animado',
                texto:
                  'Diagnóstico BMS faixa-preta! **0 mA = fio rompido**, **PID suave** acaba com o hunting e **controle entálpico** no economizador blinda a conta de energia!',
              },
            ],
          },
        ],
      },
    ],
  },

  // ── MÓDULO 07 ─────────────────────────────────────────────────────────────
  {
    cursoId: 'manutencao-hvac',
    moduloId: 'mod-07',
    titulo: 'Desafio da Rodada · Módulo 07: Procedimentos Sazonais e Equipamentos Específicos',
    aulasCobertas: ['m07-01', 'm07-02', 'm07-03'],
    contextoInicial:
      'Hora dos pesos-pesados sazonais e centrais! Cinco casos reais sobre resistência de cárter, segurança de aquecedores a gás/CO, teste da válvula de 4 vias, Approach de Chiller e Blowdown de Torres.',
    falaSucesso:
      'Especialista em Centrais e Sazonalidade! Você protege partidas após longa parada, audita combustão/CO com rigor, lê válvula de 4 vias no termômetro e domina Chiller + Torre.',
    falaReforco:
      'Revise o Módulo 07: 12–24h de aquecimento de cárter, limites de CO (≤ 9 ppm ambiente) e chama 2–8 µA CC, ΔT de bypass na válvula de 4 vias, Approach (1–3°F) e Blowdown/Drift Eliminators.',
    questoes: [
      {
        id: 'q1',
        enunciado:
          'No Start-up de Primavera (ou após longa parada de um VRF/Chiller), por que é obrigatório energizar a resistência de cárter com 12 a 24 horas de antecedência antes de partir o compressor?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Para aquecer o óleo acima de 90°C e reduzir sua viscosidade a ponto de dispensar o retorno de óleo nas primeiras 24 horas.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'didatico',
                texto:
                  'Não é pra ferver o óleo a 90°C! Basta manter o cárter **10°C a 15°C acima da saturação ambiente** para expulsar o fluido refrigerante líquido migrado!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Para manter o óleo 10°C–15°C acima da temperatura ambiente, evaporando o refrigerante líquido migrado para o cárter e evitando partida inundada com espumamento e lavagem dos mancais.',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Partida que preserva o compressor! Sem essas **12–24h** de cárter, o líquido ferve de repente no arranque, espumando o óleo e deixando os mancais a seco!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Apenas em climas abaixo de 0°C; em cidades quentes acima de 20°C não existe migração de refrigerante para o óleo do cárter.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  'O refrigerante migra por afinidade química e diferença de temperatura (noite fria/dia quente) mesmo acima de 20°C! As **12–24h** valem sempre após parada prolongada.',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'Para secar eventuais vestígios de umidade externa sobre a placa eletrônica antes do fechamento do contator principal.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'bem-humorado',
                texto:
                  'A resistência fica abraçada na base do **cárter do compressor**, não na placa! A missão dela é manter o óleo livre de refrigerante líquido.',
              },
            ],
          },
        ],
      },
      {
        id: 'q2',
        enunciado:
          'Na revisão de aquecimento em sistemas a gás (Gas Furnaces / Rooftops a gás), qual o risco letal de uma trinca no trocador primário, qual o teto de CO no ar ambiente e como o sensor Flame Rod confirma chama?',
        opcoes: [
          {
            id: 'a',
            texto:
              'A trinca só reduz a eficiência energética em ~10% (pode ser selada com silicone de alta temperatura), e o Flame Rod mede a temperatura do queimador em milivolts CA.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  'Trocador trincado condena o trocador imediatamente — JAMAIS vede com silicone! Ele vaza **Monóxido de Carbono (CO)** letal para dentro da sala ocupada!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Contaminação do ar insuflado com Monóxido de Carbono (CO — limite ≤ 9 ppm ambiente / < 100 ppm air-free na combustão); o Flame Rod detecta chama por retificação de microcorrente CC (2 a 8 µA CC) através dos íons da chama.',
            correta: true,
            feedback: [
              {
                quem: 'bia',
                emocao: 'animado',
                texto:
                  'Segurança de combustão irretocável! Trocador trincado = bloqueio imediato contra **CO (≤ 9 ppm ambiente)**, e **Flame Rod** validado em **2 a 8 µA CC**!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Risco de CO apenas acima de 200 ppm no ambiente; o Flame Rod funciona como fotocélula óptica lendo a cor azul da chama em 24 VCA.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  '200 ppm de CO já causa intoxicação severa — o limite ASHRAE no ar ambiente é **≤ 9 ppm**! E o Flame Rod opera por **retificação iônica em µA CC**, não por câmera/fotocélula.',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'O único risco é o desarme do termostato limite (High-Limit Switch), que pode ser temporariamente jampeado durante o teste de combustão.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  'Nunca jampeie o **High-Limit Switch** (proteção contra incêndio!) e nunca opere aquecedor com trocador trincado vazando CO!',
              },
            ],
          },
        ],
      },
      {
        id: 'q3',
        enunciado:
          'Numa Bomba de Calor ou VRF reversível, você suspeita de vazamento interno (bypass) na Válvula Reversora de 4 Vias. Como confirmar o defeito medindo a temperatura dos 4 tubos?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Em uma válvula sadia os 4 tubos devem apresentar diferença menor que 5°C entre descarga e sucção; se a diferença passar de 30°C há bloqueio na bobina.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'ironico',
                texto:
                  'Se descarga e sucção tiverem menos de 5°C de diferença, a máquina nem tá comprimindo! O segredo está em comparar os DOIS tubos de sucção (entrada vs saída da válvula).',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Basta testar a bobina com 220V e dar pancadas secas no corpo cilíndrico de latão; se o som mudar, o êmbolo interno estava vedando normalmente.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  'Bater no corpo de latão amassa o cilindro e trava o pistão interno para sempre! O diagnóstico limpo é no termômetro comparando entrada e saída da sucção.',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Comparando o tubo de sucção que entra do evaporador com o tubo de sucção que sai para o acumulador/compressor: se houver bypass de gás quente, a saída aquece > 2°C a 3,5°C (3°F–6°F) acima do retorno.',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Termômetro de sniper! Se a sucção esquenta **> 2°C a 3,5°C** só de atravessar a válvula de 4 vias, há gás quente vazando por dentro do pistão!',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'Durante o degelo reverso o ventilador externo deve acelerar ao máximo; se o tubo de descarga esfriar abaixo de 50°C, a válvula está em bypass.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'didatico',
                texto:
                  'No degelo reverso o ventilador externo PARA para concentrar o calor no derretimento do gelo! O diagnóstico de bypass da 4 vias é no ΔT dos dois tubos de sucção.',
              },
            ],
          },
        ],
      },
      {
        id: 'q4',
        enunciado:
          'Na preditiva de um Chiller condensado a água, o que define o Approach Temperature do condensador, qual sua faixa em tubos limpos e o que denuncia quando sobe acima de 4°F–5°F (> 2,5°C)?',
        opcoes: [
          {
            id: 'a',
            texto:
              'É a diferença entre entrada e saída da água de condensação (normal 5°C); subir acima de 7°C indica excesso de vazão na bomba.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'didatico',
                texto:
                  'Entrada menos saída da água é o **ΔT (Range)** da água! O **Approach** compara a saturação do refrigerante com a **saída** da água de condensação.',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'É a diferença entre a Temperatura de Saturação de Condensação do refrigerante e a Saída da Água de Condensação (LCWT); em tubos limpos vale 1°F–3°F (0,5°C–1,7°C) e > 4°F–5°F acusa incrustação (fouling) ou não-condensáveis.',
            correta: true,
            feedback: [
              {
                quem: 'bia',
                emocao: 'animado',
                texto:
                  'Indicador nº 1 de Chiller na veia! **Approach 0,5°C–1,7°C** = tubos limpos; subiu acima de **2,5°C** = hora de escovar (nylon/adequada para tubo ranhurado) ou purgar não-condensáveis!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'É a diferença entre a água gelada de saída e a temperatura de bulbo úmido externo; subir acima de 2,5°C exige varetamento com escova de aço carbono duro nos tubos ranhurados.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'Escova de aço carbono arranca as micro-ranhuras internas do cobre e detona o condensador! E o Approach do condensador compara saturação do gás vs saída de água de condensação.',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'É a diferença entre temperatura de descarga e sucção do compressor; leve camada de 0,8 mm de calcário ajuda a estabilizar a pressão de alta.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'ironico',
                texto:
                  '0,8 mm de calcário atua como manta térmica isolante dentro do condensador, disparando o Approach e o consumo elétrico do Chiller!',
              },
            ],
          },
        ],
      },
      {
        id: 'q5',
        enunciado:
          'Em Torres de Resfriamento abertas, por que o sistema precisa de purga automática (Blowdown) por condutivímetro e de eliminadores de gotas (Drift Eliminators) íntegros?',
        opcoes: [
          {
            id: 'a',
            texto:
              'O Blowdown só serve para esvaziar a bacia quando chove demais, e os eliminadores de gotas podem ser retirados no verão para reduzir a perda de carga do ventilador.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  'Retirar eliminadores de gotas espalha água tratada e névoa com *Legionella* na vizinhança! E sem Blowdown os sais concentram até petrificar o condensador do Chiller.',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Como os sais evaporam junto com a água, o Blowdown repõe minerais para evitar corrosão, enquanto os eliminadores atuam como enchimento de contato (Fill).',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'didatico',
                texto:
                  'Sais NÃO evaporam — só água pura vira vapor, concentrando cada vez mais sais na bacia! E o Fill troca calor, enquanto os Drift Eliminators seguram gotículas arrastadas.',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Basta fechar a purga para economizar água e dobrar a dosagem de cloro na bacia para impedir incrustação calcária no Chiller.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'serio',
                texto:
                  'Cloro mata biologia, mas NÃO remove dureza/cálcio dissolvido! Fechar a purga (Blowdown zero) multiplica os ciclos de concentração até incrustar tudo.',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'Como só água pura evapora e os sais se concentram na bacia, o Blowdown controla os Ciclos de Concentração/condutividade contra incrustação; os eliminadores barram o arraste de gotas (drift) e aerossóis com Legionella.',
            correta: true,
            feedback: [
              {
                quem: 'bia',
                emocao: 'animado',
                texto:
                  'Tratamento de água dominado! **Blowdown** doma os ciclos de concentração contra calcário, e **Drift Eliminators** protegem o bolso e a saúde pública!',
              },
            ],
          },
        ],
      },
    ],
  },

  // ── MÓDULO 08 ─────────────────────────────────────────────────────────────
  {
    cursoId: 'manutencao-hvac',
    moduloId: 'mod-08',
    titulo: 'Desafio da Rodada · Módulo 08: Gestão de Operações, Documentação e Carreira',
    aulasCobertas: ['m08-01', 'm08-02', 'm08-03'],
    contextoInicial:
      'O último degrau transforma bom mecânico em líder de operações! Cinco casos de RCM/preditiva, cálculo de MTBF/MTTR/Disponibilidade, OS rastreável, Regra dos 50% (TCO) e ética consultiva.',
    falaSucesso:
      'Formatura Completa em Manutenção HVAC! Você une precisão de campo, indicadores de confiabilidade, engenharia econômica (TCO) e integridade consultiva.',
    falaReforco:
      'Revise o Módulo 08: custo 3–5× da reativa vs preditiva/RCM, contas de MTBF/MTTR/Disponibilidade, tríade da OS, Regra dos 50% no TCO e venda baseada em evidências.',
    questoes: [
      {
        id: 'q1',
        enunciado:
          'Ao apresentar um contrato de manutenção para um hospital, como diferenciar corretamente as 4 estratégias — Reativa, Preventiva, Preditiva e RCM — quanto a custo e aplicação?',
        opcoes: [
          {
            id: 'a',
            texto:
              'A Reativa é a mais econômica porque só gera gasto após a quebra, enquanto a Preditiva exige desmontar periodicamente compressores e mancais para inspeção visual.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'ironico',
                texto:
                  'Reativa custa **3 a 5 vezes mais** (emergência + parada + energia), e desmontar máquina boa no calendário é preventiva invasiva — preditiva mede condição SEM desmontar!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Reativa ("rodar até quebrar") custa 3–5× mais; Preventiva segue calendário/horas fixos; Preditiva monitora condição real (vibração, termografia, Approach, óleo); e RCM combina estratégias priorizando criticidade (UTI vs apoio).',
            correta: true,
            feedback: [
              {
                quem: 'bia',
                emocao: 'animado',
                texto:
                  'Visão de gerente de engenharia! **Preditiva** ouve o ativo sem abrir, e **RCM** aloca dinheiro onde a falha dói mais (UTI/Data Center vs sala de apoio).',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'A RCM obriga aplicar monitoramento contínuo de vibração e análise de óleo em 100% dos ativos do prédio, incluindo splits pequenos de recepção e copa.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'didatico',
                texto:
                  'RCM é justamente priorização inteligente por risco/criticidade — gastar sensor caro em split de copa desperdiça orçamento que devia proteger o Chiller da UTI!',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'Preventiva e Preditiva são sinônimos comerciais, variando apenas se o contrato usa planilha impressa ou software CMMS.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'serio',
                texto:
                  'Preventiva age por tempo fixo; **Preditiva** acompanha tendências físicas reais (Approach, corrente, vibração, óleo) para intervir no ponto ótimo antes da quebra!',
              },
            ],
          },
        ],
      },
      {
        id: 'q2',
        enunciado:
          'Um Chiller operou 4.000 horas úteis no semestre e sofreu 3 paradas corretivas somando 20 horas de reparo (total do período = 4.020 h). Quais são o MTBF, o MTTR e a Disponibilidade Inerente?',
        opcoes: [
          {
            id: 'a',
            texto:
              'MTBF = 6,67 horas; MTTR = 1.333,3 horas; Disponibilidade = 95,0%.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'bem-humorado',
                texto:
                  'Inverteu o MTBF (tempo entre falhas) com o MTTR (tempo de reparo)! E `1.333,3 / (1.333,3 + 6,67)` dá **~99,5%**!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'MTBF = 1.340 horas; MTTR = 20 horas; Disponibilidade = 98,5%.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'didatico',
                texto:
                  'Divide o tempo bom (`4.000 h`) e o downtime (`20 h`) pelas **3 falhas**: `MTBF = 4.000 / 3 = 1.333,3 h` e `MTTR = 20 / 3 = 6,67 h`!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'MTBF = 1.333,3 horas (4.000/3); MTTR = 6,67 horas (20/3); e Disponibilidade = MTBF / (MTBF + MTTR) ≈ 99,5%.',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'KPI de diretoria na ponta do lápis! **MTBF = 1.333,3 h**, **MTTR = 6,67 h** e **Disponibilidade ≈ 99,5%** — quanto maior o MTBF e menor o MTTR, melhor!',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'Para elevar a Disponibilidade acima de 99,8%, a equipe deve reduzir o MTBF e aumentar o MTTR durante as paradas.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'ironico',
                texto:
                  'Diminuir MTBF significa quebrar mais vezes e subir MTTR significa demorar mais pra consertar! Disponibilidade sobe com **MTBF alto** e **MTTR baixo**.',
              },
            ],
          },
        ],
      },
      {
        id: 'q3',
        enunciado:
          'Ao fechar uma Ordem de Serviço (OS) no CMMS depois de sanar uma pane elétrica numa condensadora, qual estrutura gera valor percebido real e blindagem jurídica?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Registrar "Manutenção executada, equipamento operando normal" anexando foto geral do quadro fechado para agilizar o fechamento de mais chamados no dia.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'serio',
                texto:
                  'OS genérica sem medições não prova causa-raiz, não justifica o valor do contrato e te deixa sem defesa se a máquina parar na semana seguinte!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Tríade Sintoma/Queixa → Causa-Raiz com grandezas medidas antes (V, A, Ω, µF, PSI, SH/SC) → Ação Executada e Validação Final estabilizada + fotos Antes/Depois com TAG e close-up dos instrumentos.',
            correta: true,
            feedback: [
              {
                quem: 'bia',
                emocao: 'animado',
                texto:
                  'Relatório que transforma técnico em consultor! **Antes medido → Causa-Raiz → Depois validado + foto do TAG e do instrumento** blinda o cliente e a sua empresa.',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Copiar os valores nominais de catálogo do mês anterior na planilha de PMOC quando o equipamento não apresentar ruído anormal.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'Preencher planilha com dados copiados/inventados configura fraude documental, elimina a preditiva e responsabiliza o técnico em auditorias!',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'Listar apenas as peças trocadas sem registrar grandezas elétricas ou termodinâmicas, para evitar confundir o gestor predial com dados técnicos.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'didatico',
                texto:
                  'As grandezas registradas no CMMS criam o histórico preditivo da máquina e traduzem para o gestor exatamente POR QUE a intervenção evitou uma quebra maior!',
              },
            ],
          },
        ],
      },
      {
        id: 'q4',
        enunciado:
          'Um Splitão de 10 TR com 11 anos de uso (vida útil ASHRAE ~15 anos) e gás R-22 sofreu queima de compressor. O reparo custa R$ 11.500,00 frente a R$ 20.000,00 de um Inverter novo instalado. Pela Regra dos 50% e pelo TCO, qual a recomendação?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Recomendar o reparo de R$ 11.500,00, pois ainda restam 4 anos de vida útil estimada e o preço de compra representa 85% do Custo Total de Propriedade (TCO).',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'No TCO de HVAC, o preço de compra é só a ponta do iceberg — a maior fatia (~70%–80%) é **energia elétrica** ao longo da vida útil! E R$ 11.500 já passa de 50%!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Trocar apenas o compressor mantendo o R-22 velho e, caso falte gás, completar com R-410A para reduzir o orçamento abaixo de 50%.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'alerta',
                texto:
                  'Misturar R-410A em máquina R-22 é tecnicamente impossível e perigoso (pressão ~60% maior e óleo incompatível)!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Aguardar o cliente decidir apenas pelo menor desembolso imediato, sem apresentar comparação de consumo elétrico nem risco do phase-out do R-22.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'didatico',
                texto:
                  'Engenharia consultiva mostra o **TCO** na mesa! Sem mostrar o payback da economia de 30%–40% de energia, o cliente olha só o boleto de hoje e perde dinheiro nos próximos anos.',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'Recomendar Retrofit para Inverter: o reparo atinge 57,5% do novo (> 50%), o equipamento cumpriu 73% da vida útil em R-22 (phase-out), e a economia de 30%–40% de energia gera payback rápido no TCO.',
            correta: true,
            feedback: [
              {
                quem: 'simon',
                emocao: 'animado',
                texto:
                  'Consultoria de alto nível! **57,5% > 50%**, **R-22 em phase-out** e **30%–40%** de economia mensal pagando a diferença — decisão transparente que fideliza o cliente!',
              },
            ],
          },
        ],
      },
      {
        id: 'q5',
        enunciado:
          'Numa preventiva rotineira, a máquina ainda está gelando, mas você mede queda de 0,9 V CA num terminal levemente carbonizado e um capacitor com 9% de perda (tolerância ±5%). Qual a postura ética e profissional?',
        opcoes: [
          {
            id: 'a',
            texto:
              'Substituir as peças imediatamente sem avisar e incluir na fatura mensal, já que o valor é baixo e evita incomodar o gestor.',
            correta: false,
            feedback: [
              {
                quem: 'bia',
                emocao: 'alerta',
                texto:
                  'Trocar peças sem aprovação prévia nem apresentação das medições destrói a confiança contratual, mesmo com boa intenção!',
              },
            ],
          },
          {
            id: 'b',
            texto:
              'Não comentar nada enquanto a máquina continua gelando, aguardando o terminal queimar para então apresentar um orçamento corretivo maior.',
            correta: false,
            feedback: [
              {
                quem: 'simon',
                emocao: 'serio',
                texto:
                  'Omitir falha iminente já medida quebra a ética da preventiva e transforma um reparo simples em parada crítica do cliente no pico do calor!',
              },
            ],
          },
          {
            id: 'c',
            texto:
              'Mostrar ao cliente a foto do terminal + leitura de 0,9 V CA (> 0,5 V) e a leitura do capacímetro (-9% fora dos ±5%), explicando de forma clara como a troca preventiva agora evita queima no pico de calor.',
            correta: true,
            feedback: [
              {
                quem: 'marta',
                emocao: 'animado',
                texto:
                  'É assim que se constrói carreira de 30 anos sem nunca precisar inventar "gás vencido"! Prova na mão, conversa sincera e confiança que ninguém compra com desconto!',
              },
            ],
          },
          {
            id: 'd',
            texto:
              'Dizer ao cliente que o gás refrigerante está perdendo validade e embutir o valor do terminal e do capacitor dentro de uma "recarga preventiva".',
            correta: false,
            feedback: [
              {
                quem: 'marta',
                emocao: 'ironico',
                texto:
                  'Gás não tem data de validade na geladeira! Quem inventa defeito pra vender serviço acaba perdendo o cliente e o nome no mercado.',
              },
            ],
          },
        ],
      },
    ],
  },
];

export default DESAFIOS_MODULO;
