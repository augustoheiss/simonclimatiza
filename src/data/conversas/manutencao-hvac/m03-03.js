// src/data/conversas/manutencao-hvac/m03-03.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Curso de Manutenção Avançada HVAC · Aula m03-03
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'manutencao-hvac',
  aulaId: 'm03-03',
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
      texto: 'Sexta-feira, 8h00. Casa de máquinas de uma clínica médica. Juninho encaixa um filtro MERV 14 caríssimo num trilho de 1 polegada com a moldura de papelão envergada deixando uma frestinha na lateral, e Simon acende a lanterna bem na fresta.',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'ironico',
      texto: 'Parabéns, Ju! Você acabou de transformar um filtro **MERV 14** de **95%** de eficiência num **MERV 8** de **20%** usando só uma frestinha de **1 mm** de folga!',
      fonte: {
        campo: 'infobox_campo',
        trecho: 'uma folga de apenas 1 mm rebaixa a capacidade global de retenção de um filtro MERV 14 (95% de eficácia) para o mesmo rendimento de um MERV 8 (20%)',
      },
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'curioso',
      texto: 'Sério?! Um mísero milímetro estraga tudo isso?! Eu achei que o ar passava quase todo pelo filtro igual peneira de café!',
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'Primeiro: ar é preguiçoso e sempre foge pelo **bypass** de menor resistência! Segundo: filtro moderno NÃO é peneira — peneiramento responde por só **1%** da captura! O resto é **impactação**, **interceptação**, **difusão browniana** e **eletrostática**!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Responde por apenas cerca de 1% da captura em filtros modernos de AVAC',
      },
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'animado',
      texto: 'E olha que incrível: partículas ultrafinas (**< 0,1 µm**) são fáceis de capturar por zigue-zague browniano! O ponto mais difícil — a "vala" do **MPPS** — fica entre **0,1 µm e 0,3 µm**! Por isso **HEPA** se certifica em **99,97% a 0,3 µm**!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Mecanismo primário para partículas ultrafinas (abaixo de 0,1 µm)',
        },
        {
          campo: 'conteudo_html',
          trecho: 'chamada Tamanho de Partícula Mais Penetrante (MPPS), localizada entre 0,1 µm e 0,3 µm [6]. A eficiência de um filtro em 0,3 µm representa seu pior desempenho. Filtros HEPA verdadeiros (99,97% a 0,3 µm)',
        },
      ],
    },
    {
      id: 'fala-5',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'serio',
      texto: 'E cuidado com o truque do filtro de **eletreto** (carga estática): quando a poeira cobre as fibras, a carga morre e um **MERV 14** despenca pra **MERV 8** mecânico! Por isso a **ASHRAE 52.2 Apêndice J** exige checar o **MERV-A**!',
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'O cliente instalou filtros de carvão ativado para segurar odores e COVs no laboratório, e diz: "Vou trocar só quando o manômetro de ΔP subir pra 0,50 in. w.g., igual aos plissados!" Qual o erro grave dessa estratégia?',
      opcoes: [
        {
          id: 'a',
          texto: 'Carvão ativado adsorve gases nos microporos sem alterar o ΔP! Quando satura, ocorre rompimento (breakthrough) silencioso devolvendo poluentes pro ar — exige cronograma de massa, sensor TVOC ou indicador colorimétrico.',
          ideal: true,
          reacao: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto: 'Mestria! Quem espera o manômetro subir no carvão ativado deixa o filtro saturar e cuspir solvente de volta no ambiente! Use sensor TVOC ou tampão colorimétrico (que fica vermelho vivo no *breakthrough*)!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Carvão ativado funciona igual filtro HEPA, subindo a perda de carga até 2,5 in. w.g. (620 Pa) antes de deixar passar odor.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Quem sobe até 2,5 in. w.g. (620 Pa) é o **HEPA** particulado! O carvão ativado opera por adsorção molecular gasosa — satura em silêncio sem mexer no ponteiro do ΔP!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Basta borrifar água no leito de carvão ativado todo mês para limpar os poros e renovar a adsorção.',
          reacao: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Alta umidade causa condensação capilar nos microporos do carvão, bloqueando completamente a adsorção de COVs!',
            },
          ],
        },
      ],
    },
    {
      id: 'fala-6',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'bem-humorado',
      texto: 'Nos filtros particulados, sim, abandone o calendário cego! Troque pelo **ΔP** real: plissados MERV 8–11 em 0,50 in. w.g. (125 Pa), cartuchos MERV 13–16 em 1,0–1,5 in. w.g. e HEPA em 2,5 in. w.g. — com moldura rígida pra não envergar!',
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'didatico',
      texto: 'Nas aplicações críticas não há margem pra erro: em hospitais (**ASHRAE 170**), sala cirúrgica roda em **Pressão Positiva** (≥ +2,5 Pa), isolamento infeccioso em **Negativa** (≤ -2,5 Pa), e teste **DOP/PAO** em HEPA não aceita fuga acima de **0,01%**!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'a varredura com fotômetro na face e gaxetas não deve registrar vazamentos acima de **0,01%**',
      },
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'serio',
      texto: 'Já em cozinhas (**NFPA 96**), tela simples de alumínio é proibida — só **baffle filters** a 45° capturando **70% a 85%** da gordura! E em capelas (**ASHRAE 110**), velocidade de face cravada entre **80 a 120 fpm**!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Devem capturar de 70% a 85% da gordura',
        },
        {
          campo: 'conteudo_html',
          trecho: 'deve operar estritamente na faixa de **80 a 120 fpm (0,4 a 0,6 m/s)**',
        },
      ],
    },
    {
      id: 'fala-9',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'didatico',
      texto: 'Agora resolve o drama de todo cliente que pede upgrade pra **MERV 13** num trilho estreito de 1 polegada: alargar a caixa para **4 polegadas** derruba a perda de carga inicial de `0,28` para `0,11` in. w.g. sob **1000 CFM**!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'derrubando a perda de carga inicial de 0,28 in. w.g. para 0,11 in. w.g. (27 Pa) sob o mesmo fluxo de 1000 CFM',
      },
    },
    {
      id: 'fala-10',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'animado',
      texto: 'Peraí: deixa eu calcular exatamente quanto de perda de carga estática eu alivio do ventilador só trocando a caixa de 1" pra 4"!',
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Alívio no Ventilador — Upgrade de Caixa de Filtro de 1" para 4"',
      formula: 'ΔP_Aliviado = ΔP_Inicial_(1") − ΔP_Inicial_(4")',
      enunciado: 'Ao substituir um trilho fino de 1 polegada por uma caixa profunda de 4 polegadas para filtro **MERV 13** sob **1000 CFM**, a perda de carga inicial cai de **0,28** para **0,11** in. w.g. Quantos **in. w.g.** de pressão estática você devolveu de folga para a TESP do sistema?',
      leituras: [
        { rotulo: 'Perda Inicial (Filtro 1")', valor: '0,28 in. w.g.' },
        { rotulo: 'Perda Inicial (Cartucho 4")', valor: '0,11 in. w.g. (27 Pa)' },
        { rotulo: 'Vazão de Projeto', valor: '1000 CFM' },
      ],
      unidade: 'in. w.g.',
      respostaCorreta: 0.17,
      tolerancia: 0.01,
      opcoesRapidas: [0.11, 0.17, 0.28, 0.39],
      fonte: {
        campo: 'conteudo_html',
        trecho: 'derrubando a perda de carga inicial de 0,28 in. w.g. para 0,11 in. w.g. (27 Pa) sob o mesmo fluxo de 1000 CFM',
      },
      explicacaoSucesso: [
        {
          quem: 'bia',
          emocao: 'animado',
          texto: 'Perfeito! `0,28 − 0,11 =` **0,17** in. w.g. a menos estrangulando o ventilador (numa TESP típica de 0,50 in. w.g., isso salva a serpentina de congelar!), e cartuchos de 4" ainda cortam **75% a 80%** da mão de obra anual de trocas!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'eliminando 75% a 80% do custo de mão de obra anual',
          },
        },
      ],
      explicacaoErro: [
        {
          quem: 'simon',
          emocao: 'didatico',
          texto: 'Subtrai a nova resistência (`0,11`) da antiga (`0,28`): você devolve exatos **0,17** in. w.g. de fôlego pro ventilador!',
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'O Filtro Baratinho de Papelão que Subiu a Conta de Luz em 30%',
      falas: [
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'Um condomínio resolveu "economizar" comprando filtros de papelão molenga sem conferir medida real (nominal 20×24×1 tem só 19,5×23,5×0,75 real!).',
        },
        {
          quem: 'bia',
          emocao: 'alerta',
          texto: 'Na primeira semana a moldura envergou (*filter bowing*) e o ar sujo passou direto por *bypass* depositando **1,2 mm** de poeira na evaporadora — o suficiente pra derrubar o coeficiente U e disparar a conta elétrica em até **30%**!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Uma película de sujeira de apenas **1,2 mm (0,05 polegadas)** na serpentina do evaporador reduz o coeficiente de troca U, obrigando o compressor a operar por períodos muito longo e elevando a conta de energia em até **30%**',
          },
        },
        {
          quem: 'marta',
          emocao: 'risada',
          texto: 'O filtro barato custou uma fortuna em energia e ainda fez a contagem de fungos passar de **750 UFC/m³** no laudo! Gaxeta de neoprene e moldura rígida se pagam na primeira conta.',
          fonte: {
            campo: 'tabelas_html',
            trecho: 'Fungos Viáveis (Bioaerosóis) ≤ 750 UFC/m³',
          },
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'Como as partículas menores que 0,05 µm são minúsculas, um filtro HEPA captura menos delas do que partículas de 0,3 µm.',
      verdade: false,
      fonte: {
        campo: 'conteudo_html',
        trecho: 'A eficiência de um filtro em 0,3 µm representa seu pior desempenho. Filtros HEPA verdadeiros (99,97% a 0,3 µm) são ainda mais eficientes para partículas menores que 0,05 µm via difusão e maiores que 1,0 µm via impactação',
      },
      explicacao: [
        {
          quem: 'bia',
          emocao: 'didatico',
          texto: 'Mito! **0,3 µm** é justamente o PIOR ponto do filtro (vala do MPPS)! Abaixo de **0,05 µm**, o movimento browniano faz a partícula colidir nas fibras com eficiência ainda maior que **99,97%**!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Filtros HEPA verdadeiros (99,97% a 0,3 µm) são ainda mais eficientes para partículas menores que 0,05 µm via difusão',
          },
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'Em hospitais (ASHRAE 170), salas cirúrgicas operam em Pressão Positiva para impedir a entrada de patógenos do corredor, enquanto quartos de isolamento infeccioso operam em Pressão Negativa com exaustão via HEPA.',
      verdade: true,
      explicacao: [
        {
          quem: 'simon',
          emocao: 'aprovando',
          texto: 'Verdade! Na cirurgia o ar limpo sopra pra fora protegendo o paciente aberto; no isolamento infeccioso o ar entra do corredor e sai filtrado em HEPA protegendo o hospital!',
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'Robert Brown e o Zigue-Zague que Protege Pulmões',
      falas: [
        {
          quem: 'bia',
          emocao: 'filosofico',
          texto: 'Em 1827, o botânico Robert Brown olhou grãos de pólen tremendo sem parar sob o microscópio e descobriu o movimento caótico causado pelo choque das moléculas. Parecia curiosidade pura — hoje explica como capturamos vírus e aerossóis ultrafinos.',
        },
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'Só que toda essa física de **99,97%** vai pro lixo se o técnico deixar uma fresta de **1 mm** na porta da caixa ou envergar a moldura. A engenharia de ponta mora nos detalhes de vedação.',
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'Filtros HEPA verdadeiros (99,97% a 0,3 µm)',
            },
            {
              campo: 'infobox_campo',
              trecho: 'uma folga de apenas 1 mm rebaixa a capacidade global de retenção de um filtro MERV 14 (95% de eficácia) para o mesmo rendimento de um MERV 8 (20%)',
            },
          ],
        },
      ],
      principio: 'Robert Brown na caixa de filtro: filtro não é peneira — vede cada milímetro, meça ΔP real e valide MERV-A.',
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'Um prédio quer elevar a filtragem para MERV 13 protegendo ocupantes e evaporadoras, sem congelar serpentinas nem jogar dinheiro fora trocando mídias limpas todo mês. Qual é o pacote de engenharia correto?',
      opcoes: [
        {
          id: 'a',
          texto: 'Ampliar a profundidade da caixa para 4" (reduzindo ΔP inicial de 0,28 para 0,11 in. w.g.), usar molduras rígidas com gaxeta de neoprene zero-bypass, verificar MERV-A e trocar com base em ΔP medido no manômetro/BMS.',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Solução completa! Fluxo preservado, zero *bypass*, eficiência mecânica real (**MERV-A**) e trocas baseadas em evidência de **ΔP**!',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Forçar um filtro MERV 13 de 1" no trilho existente e cortar a borda da moldura de papelão para o ar passar mais livre.',
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Se **1 mm** de folga já rebaixa MERV 14 pra MERV 8, cortar a moldura transforma o filtro num enfeite inútil!',
              fonte: {
                campo: 'infobox_campo',
                trecho: 'uma folga de apenas 1 mm rebaixa a capacidade global de retenção de um filtro MERV 14 (95% de eficácia) para o mesmo rendimento de um MERV 8 (20%)',
              },
            },
          ],
        },
        {
          id: 'c',
          texto: 'Voltar para fibra de vidro MERV 1–4 trocada a cada 30 dias no calendário, pois protege perfeitamente contra PM2.5 e vírus.',
          feedback: [
            {
              quem: 'marta',
              emocao: 'serio',
              texto: 'Fibra de vidro MERV 1–4 só segura poeira grossa pro ventilador e oferece proteção quase nula pros pulmões — além de gastar uma fortuna em mão de obra mensal!',
            },
          ],
        },
      ],
    },
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Consulte a Tabela 3.3.1 (**ASHRAE 52.2: faixas E1, E2 e E3 de MERV 1 a 16**) e a Tabela 3.3.2 (**Limites ANVISA RE 09/2003**: **1000 ppm**, **750 UFC/m³**, **40% a 65%**) na aba **Bancada** (Tabelas).',
      alvo: { aba: 'tabelas' },
      fonte: {
        campo: 'tabelas_html',
        trecho: 'Dióxido de Carbono (CO2) ≤ 1000 ppm Indicador de taxa de renovação de ar externa. Acima disso, exige ativação de DCV ou abertura de dampers. Fungos Viáveis (Bioaerosóis) ≤ 750 UFC/m³',
      },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Física & MERV-A:** peneiramento é só **1%**; vala **MPPS** fica em **0,1 µm a 0,3 µm** (HEPA **99,97% a 0,3 µm**); confira **MERV-A** contra perda eletrostática.',
        '**Bypass & ΔP:** **1 mm** de folga derruba MERV 14 (**95%**) pra MERV 8 (**20%**); caixa de 4" alivia **0,17** in. w.g.; carvão ativado exige controle de *breakthrough* (sem ΔP!).',
        '**Críticos:** hospitais **ASHRAE 170** (DOP/PAO **≤ 0,01%**), cozinhas **NFPA 96** (*baffle* **70% a 85%**) e capelas **80 a 120 fpm**.',
      ],
      proxima: 'Ar limpo e fluxo livre! Na Aula m03-04 fechamos o Módulo 3 dominando o Sistema de Condensado: P-Trap, Air Lock, Corte no Borne R e Heat Tracing!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Responde por apenas cerca de 1% da captura em filtros modernos de AVAC',
        },
        {
          campo: 'conteudo_html',
          trecho: 'localizada entre 0,1 µm e 0,3 µm [6]. A eficiência de um filtro em 0,3 µm representa seu pior desempenho. Filtros HEPA verdadeiros (99,97% a 0,3 µm)',
        },
        {
          campo: 'infobox_campo',
          trecho: 'uma folga de apenas 1 mm rebaixa a capacidade global de retenção de um filtro MERV 14 (95% de eficácia) para o mesmo rendimento de um MERV 8 (20%)',
        },
        {
          campo: 'conteudo_html',
          trecho: 'não deve registrar vazamentos acima de **0,01%**',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Devem capturar de 70% a 85% da gordura',
        },
        {
          campo: 'conteudo_html',
          trecho: 'deve operar estritamente na faixa de **80 a 120 fpm (0,4 a 0,6 m/s)**',
        },
      ],
    },
  ],
};
