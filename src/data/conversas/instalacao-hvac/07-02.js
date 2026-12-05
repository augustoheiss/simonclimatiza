// src/data/conversas/instalacao-hvac/07-02.js
// Roteiro "Papo de Balcão" (Padrão C.A.F.É. v2) — Curso de Instalação HVAC · Aula 07-02
// Todos os dados numéricos possuem âncora literal verificada por `npm run validar:conversas`.

export default {
  schema: 1,
  cursoId: 'instalacao-hvac',
  aulaId: '07-02',
  status: 'publicado',
  revisao: {
    tecnica: 'Simon Souza — Revisão Técnica Integral',
    data: '2026-12-05',
  },
  cenario: 'casa-de-maquinas',
  duracaoMin: 10,
  beats: [
    {
      id: 'cena-1',
      tipo: 'cena',
      texto: 'Sexta-feira, 16h00. Sala de controle da cobertura. Última aula do curso! Simon conecta o notebook ao barramento da central VRF para exportar o Birth Certificate, enquanto Dona Marta liga por vídeo pronta pra comemorar a entrega.',
    },
    {
      id: 'fala-1',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'curioso',
      texto: 'Simon, já que estamos fechando o curso, me responde uma coisa que eu vejo todo mundo fazer na rua: por que você proíbe espetar manifold de latão no VRF pra fazer revisão de rotina?',
    },
    {
      id: 'fala-2',
      tipo: 'fala',
      quem: 'simon',
      emocao: 'serio',
      texto: 'Porque cada engate de mangueira rouba onças de refrigerante da linha e bagunça a calibração fina das EEVs! Central VRF é computador industrial — você audita pelo barramento, sem abrir o circuito hermético!',
    },
    {
      id: 'fala-3',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'animado',
      texto: 'Com **Daikin D-Checker** você lê cada válvula ao vivo: no *Oil Return* do VRV-III, **EVH** abre em **600 pulses**, **EVL** em **760 pulses**, **EVHS/EVLS** em **480 pulses** e **EVSC** fecha em **0 pulses**!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Durante o ciclo automático de retorno de óleo (Oil Return Operation) em uma unidade VRV-III, por exemplo, a EEV principal (EVH) deve abrir-se exatamente em 600 pulses, a EEV de desvio líquido (EVL) a 760 pulses, as linhas de controle de subresfriamento (EVHS/EVLS) a 480 pulses, e a válvula de desvio de gás quente (EVSC) deve ser vedada a 0 pulses.',
      },
    },
    {
      id: 'fala-4',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'didatico',
      texto: 'E no **Mitsubishi Maintenance Tool 2**, o *Pre-error Data Monitoring* vira uma caixa-preta de avião gravando de **1 em 1 minuto** antes do **Código de Erro 1500** — entregando na bandeja se foi sensor ou EEV!',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'O destaque é a função Pre-error Data Monitoring, que funciona como uma caixa-preta de aviação gravando os dados operacionais em intervalos de 1 minuto. Em falhas intermitentes como o Código de Erro 1500',
      },
    },
    {
      id: 'aposta-1',
      tipo: 'escolha',
      pergunta: 'Chegou a hora de emitir a Certidão de Nascimento Digital (*Birth Certificate*) e ativar a garantia oficial dos compressores VRF junto ao fabricante. O que precisa ir nesse dossiê?',
      opcoes: [
        {
          id: 'a',
          texto: 'Nota fiscal dos equipamentos, foto da placa de identificação e termo de recebimento assinado pelo síndico.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'alerta',
              texto: 'Isso só prova que você descarregou o caminhão! Sem gráficos digitais de pressão, vácuo e baseline OEM, nenhum fabricante homologa garantia estendida de compressor VRF.',
            },
          ],
        },
        {
          id: 'b',
          texto: 'Logs de 600 PSIG por 24 horas, vácuo < 500 mícrons com timestamp, memória de carga, 12 horas de pré-aquecimento de cárter e 2 horas de telemetria OEM enviados em 21 a 90 dias.',
          ideal: true,
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'Registros de Ensaio com Nitrogênio Seco: Gráficos obtidos via manômetros digitais registrando a pressurização contínua a 600 PSIG (41,3 bar) durante 24 horas',
            },
            {
              campo: 'conteudo_html',
              trecho: 'Screenshots Qualificados do Teste de Vácuo (Decay Test): Capturas de tela dos aplicativos de medição contendo o timestamp (data/hora), comprovando vácuo final abaixo de 500 mícrons',
            },
            {
              campo: 'conteudo_html',
              trecho: 'Gravação da Baseline de Operação OEM: Gravação contínua de no mínimo 2 horas extraída do software do fabricante (D-Checker, Maintenance Tool ou Tracer), exibindo a assinatura operacional inicial das evaporadoras e condensadoras trabalhando sob carga total nominal (EEVs, Hz de compressores, correntes elétricas e pressões de trabalho estáveis). Os fabricantes de VRF exigem o envio desses dados de comissionamento em janelas de 21 a 90 dias para homologação e ativação dos contratos de garantia de compressores. Também deve constar a verificação de pré-aquecimento do cárter por 12 horas antes da partida.',
            },
          ],
          reacao: [
            {
              quem: 'bia',
              emocao: 'animado',
              texto: 'Padrão ouro! **600 PSIG por 24 horas**, **< 500 mícrons**, **12 horas** de cárter aquecido e **2 horas** de baseline enviados em **21 a 90 dias** blindam a obra inteira!',
              fonte: [
                {
                  campo: 'conteudo_html',
                  trecho: 'Registros de Ensaio com Nitrogênio Seco: Gráficos obtidos via manômetros digitais registrando a pressurização contínua a 600 PSIG (41,3 bar) durante 24 horas',
                },
                {
                  campo: 'conteudo_html',
                  trecho: 'Screenshots Qualificados do Teste de Vácuo (Decay Test): Capturas de tela dos aplicativos de medição contendo o timestamp (data/hora), comprovando vácuo final abaixo de 500 mícrons',
                },
                {
                  campo: 'conteudo_html',
                  trecho: 'Gravação da Baseline de Operação OEM: Gravação contínua de no mínimo 2 horas extraída do software do fabricante (D-Checker, Maintenance Tool ou Tracer), exibindo a assinatura operacional inicial das evaporadoras e condensadoras trabalhando sob carga total nominal (EEVs, Hz de compressores, correntes elétricas e pressões de trabalho estáveis). Os fabricantes de VRF exigem o envio desses dados de comissionamento em janelas de 21 a 90 dias para homologação e ativação dos contratos de garantia de compressores. Também deve constar a verificação de pré-aquecimento do cárter por 12 horas antes da partida.',
                },
              ],
            },
          ],
        },
        {
          id: 'c',
          texto: 'Apenas gravar a telemetria OEM se a central der algum alarme nos primeiros três meses de uso.',
          reacao: [
            {
              quem: 'simon',
              emocao: 'serio',
              texto: 'Se esperar quebrar pra coletar dado, você perdeu a foto do dia em que o sistema nasceu saudável — e perdeu a janela de homologação da fábrica!',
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
      texto: 'Na auditoria de entrega, o inspetor também confere a rede de dados: cabo blindado par trançado **16 AWG** com a malha (*shield*) aterrada em **um único ponto**, sem *ground loop*!',
      fonte: {
        campo: 'infobox_campo',
        trecho: 'Utilize estritamente cabo blindado de par trançado classe 16 AWG e certifique-se de que a blindagem (shield) do cabo seja aterrada em um único ponto, conforme especificado nos manuais de comissionamento.',
      },
    },
    {
      id: 'fala-5b',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'bem-humorado',
      texto: 'Essa do aterramento em ponto único eu nunca mais esqueço do Módulo 4! Aterrar a malha nas duas pontas transforma o cabo de rede em antena de ruído!',
    },
    {
      id: 'fala-6',
      tipo: 'fala',
      quem: 'marta',
      emocao: 'animado',
      texto: 'E agora vem a parte que faz o empresário sorrir de orelha a orelha: transformar essa entrega técnica impecável em contrato mensal recorrente de **PMOC**!',
    },
    {
      id: 'fala-7',
      tipo: 'fala',
      quem: 'bia',
      emocao: 'serio',
      texto: 'Exato, Dona Marta! Pela **Lei Federal nº 13.589/2018** e **Portaria nº 3.523/GM**, todo prédio público ou coletivo cuja soma instalada atingir **60.000 BTU/h** precisa de PMOC — mais análise semestral de ar independente pela **ANVISA RE 09/2003**.',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Lei Federal nº 13.589/2018 e Portaria nº 3.523/GM do Ministério da Saúde: Obrigatório para edifícios públicos ou coletivos cuja soma das capacidades de refrigeração instaladas atinja ou ultrapasse o limite de 60.000 BTU/h (5 TR).',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Qualidade do Ar ANVISA RE 09/2003: Exige vistorias técnicas periódicas semestrais que incluem a amostragem física de fungos, bactérias, partículas de poeira e taxas de CO₂ em circulação.',
        },
      ],
    },
    {
      id: 'fala-8',
      tipo: 'fala',
      quem: 'juninho',
      emocao: 'bem-humorado',
      texto: 'Espera aí! Cada tonelada de refrigeração vale doze mil unidades térmicas por hora. Então quantas TR somadas no prédio já ligam o alerta vermelho da Lei do PMOC? Deixa eu fechar essa conta!',
    },
    {
      id: 'calc-1',
      tipo: 'calculadora',
      titulo: 'Conta Legal — O Gatilho do PMOC em Toneladas de Refrigeração (TR)',
      formula: 'Capacidade (TR) = Capacidade (BTU/h) ÷ 12.000',
      enunciado: 'Pela **Lei Federal nº 13.589/2018**, prédios públicos ou coletivos cuja soma das máquinas chegue a **60.000 BTU/h** precisam de PMOC. Sabendo que cada tonelada equivale a doze mil unidades por hora, a quantas **TR** somadas corresponde esse gatilho legal?',
      leituras: [
        { rotulo: 'Gatilho Somado (Lei 13.589/2018)', valor: '60.000 BTU/h' },
        { rotulo: 'Fator de Conversão', valor: '12.000 por tonelada' },
        { rotulo: 'Baseline OEM no Handover', valor: '2 horas gravadas' },
      ],
      unidade: 'TR',
      respostaCorreta: 5,
      tolerancia: 0,
      opcoesRapidas: [2, 5, 10, 12],
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'Lei Federal nº 13.589/2018 e Portaria nº 3.523/GM do Ministério da Saúde: Obrigatório para edifícios públicos ou coletivos cuja soma das capacidades de refrigeração instaladas atinja ou ultrapasse o limite de 60.000 BTU/h (5 TR).',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Gravação da Baseline de Operação OEM: Gravação contínua de no mínimo 2 horas extraída do software do fabricante',
        },
      ],
      explicacaoSucesso: [
        {
          quem: 'marta',
          emocao: 'animado',
          texto: 'Cravado! `60.000 ÷ 12.000 =` **5 TR** — cinco splits de 12.000 somados já entram na **Lei 13.589/2018**! Até a minha padaria com a cozinha e o salão já entra fácil nessa conta!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Lei Federal nº 13.589/2018 e Portaria nº 3.523/GM do Ministério da Saúde: Obrigatório para edifícios públicos ou coletivos cuja soma das capacidades de refrigeração instaladas atinja ou ultrapasse o limite de 60.000 BTU/h (5 TR).',
          },
        },
      ],
      explicacaoErro: [
        {
          quem: 'simon',
          emocao: 'didatico',
          texto: 'Divide **60.000 BTU/h** por 12.000: chegamos exatamente a **5 TR**, o gatilho da **Lei 13.589/2018**!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Lei Federal nº 13.589/2018 e Portaria nº 3.523/GM do Ministério da Saúde: Obrigatório para edifícios públicos ou coletivos cuja soma das capacidades de refrigeração instaladas atinja ou ultrapasse o limite de 60.000 BTU/h (5 TR).',
          },
        },
      ],
    },
    {
      id: 'causo-1',
      tipo: 'causo',
      titulo: 'A Caixa-Preta do Erro 1500 que Salvou a Carga Inteira do VRF',
      falas: [
        {
          quem: 'simon',
          emocao: 'serio',
          texto: 'Num prédio comercial, um VRF disparou o **Código de Erro 1500**. Olhando uma tabelinha resumida de bolso, o técnico de plantão cravou "excesso de gás" e já estava puxando a recolhedora!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'O destaque é a função Pre-error Data Monitoring, que funciona como uma caixa-preta de aviação gravando os dados operacionais em intervalos de 1 minuto. Em falhas intermitentes como o Código de Erro 1500',
          },
        },
        {
          quem: 'bia',
          emocao: 'animado',
          texto: 'Conectamos o **Maintenance Tool 2** e abrimos o *Pre-error Data* gravado de **1 em 1 minuto**: a carga estava perfeita! O vilão era só um termistor maluco fingindo superaquecimento baixo.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'O destaque é a função Pre-error Data Monitoring, que funciona como uma caixa-preta de aviação gravando os dados operacionais em intervalos de 1 minuto. Em falhas intermitentes como o Código de Erro 1500',
          },
        },
        {
          quem: 'simon',
          emocao: 'risada',
          texto: 'Trocamos um sensor barato em vinte minutos sem desperdiçar uma grama de refrigerante! Telemetria separa cirurgião de adivinho.',
        },
      ],
    },
    {
      id: 'mito-1',
      tipo: 'mitoVerdade',
      afirmacao: 'Pela Lei Federal nº 13.589/2018, o PMOC só se aplica quando um único equipamento isolado tem capacidade acima de 60.000 BTU/h (5 TR).',
      verdade: false,
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Lei Federal nº 13.589/2018 e Portaria nº 3.523/GM do Ministério da Saúde: Obrigatório para edifícios públicos ou coletivos cuja soma das capacidades de refrigeração instaladas atinja ou ultrapasse o limite de 60.000 BTU/h (5 TR).',
      },
      explicacao: [
        {
          quem: 'bia',
          emocao: 'didatico',
          texto: 'Mito! A lei soma TODAS as máquinas do imóvel: bateu ou passou de **60.000 BTU/h (5 TR)** somados, o PMOC com responsabilidade técnica é obrigatório!',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Lei Federal nº 13.589/2018 e Portaria nº 3.523/GM do Ministério da Saúde: Obrigatório para edifícios públicos ou coletivos cuja soma das capacidades de refrigeração instaladas atinja ou ultrapasse o limite de 60.000 BTU/h (5 TR).',
          },
        },
      ],
    },
    {
      id: 'mito-2',
      tipo: 'mitoVerdade',
      afirmacao: 'Durante o retorno de óleo (Oil Return) de um Daikin VRV-III, a válvula principal EVH abre em 600 pulsos enquanto a EVSC permanece fechada em 0 pulsos.',
      verdade: true,
      fonte: [
        {
          campo: 'tabelas_html',
          trecho: 'EVH 600 Pulsos Linha de expansão principal externa',
        },
        {
          campo: 'tabelas_html',
          trecho: 'EVSC 0 Pulsos (Fechada) Desvio de gás quente bypass',
        },
      ],
      explicacao: [
        {
          quem: 'simon',
          emocao: 'aprovando',
          texto: 'Verdade! No *Oil Return* do VRV-III, **EVH = 600 Pulsos**, **EVL = 760 Pulsos**, **EVHS/EVLS = 480 Pulsos** e **EVSC = 0 Pulsos**.',
          fonte: [
            {
              campo: 'tabelas_html',
              trecho: 'EVH 600 Pulsos Linha de expansão principal externa',
            },
            {
              campo: 'tabelas_html',
              trecho: 'EVL 760 Pulsos Linha de desvio de líquido de retorno',
            },
            {
              campo: 'tabelas_html',
              trecho: 'EVHS / EVLS 480 Pulsos Subresfriador do permutador térmico',
            },
            {
              campo: 'tabelas_html',
              trecho: 'EVSC 0 Pulsos (Fechada) Desvio de gás quente bypass',
            },
          ],
        },
      ],
    },
    {
      id: 'filosofia-1',
      tipo: 'filosofia',
      titulo: 'Marco Aurélio e o Diário Digital da Obra Bem-Feita',
      falas: [
        {
          quem: 'simon',
          emocao: 'filosofico',
          texto: 'O imperador filósofo Marco Aurélio escrevia toda noite um diário sincero auditando as próprias ações. O *Birth Certificate* é o nosso diário técnico: se não está registrado em dados digitais (**600 PSIG**, **< 500 mícrons**, **2 horas** de baseline), não aconteceu.',
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'Registros de Ensaio com Nitrogênio Seco: Gráficos obtidos via manômetros digitais registrando a pressurização contínua a 600 PSIG (41,3 bar) durante 24 horas',
            },
            {
              campo: 'conteudo_html',
              trecho: 'Screenshots Qualificados do Teste de Vácuo (Decay Test): Capturas de tela dos aplicativos de medição contendo o timestamp (data/hora), comprovando vácuo final abaixo de 500 mícrons',
            },
            {
              campo: 'conteudo_html',
              trecho: 'Gravação da Baseline de Operação OEM: Gravação contínua de no mínimo 2 horas extraída do software do fabricante',
            },
          ],
        },
        {
          quem: 'bia',
          emocao: 'filosofico',
          texto: 'Sete módulos depois, você não instala mais "aparelho de ar": você entrega engenharia documentada, garantia homologada e contratos **PMOC** (**60.000 BTU/h / 5 TR**) que constroem respeito e recorrência.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Lei Federal nº 13.589/2018 e Portaria nº 3.523/GM do Ministério da Saúde: Obrigatório para edifícios públicos ou coletivos cuja soma das capacidades de refrigeração instaladas atinja ou ultrapasse o limite de 60.000 BTU/h (5 TR).',
          },
        },
        {
          quem: 'juninho',
          emocao: 'animado',
          texto: 'Da roldana do tubo de cobre até a caixa-preta do VRF! Valeu cada café no balcão, turma — agora bora assinar esse certificado com orgulho!',
        },
      ],
      principio: 'Marco Aurélio na entrega: o que não está provado em dados digitais não aconteceu — assine com baseline e lidere com PMOC.',
    },
    {
      id: 'desafio-1',
      tipo: 'quiz',
      enunciado: 'Ao entregar uma instalação comercial somando mais de 60.000 BTU/h (5 TR), qual é a jogada mais inteligente para transformar o encerramento da obra em relacionamento recorrente de alto valor?',
      fonte: {
        campo: 'conteudo_html',
        trecho: 'Lei Federal nº 13.589/2018 e Portaria nº 3.523/GM do Ministério da Saúde: Obrigatório para edifícios públicos ou coletivos cuja soma das capacidades de refrigeração instaladas atinja ou ultrapasse o limite de 60.000 BTU/h (5 TR).',
      },
      opcoes: [
        {
          id: 'a',
          texto: 'Entregar o Birth Certificate Digital e propor um Contrato PMOC Habilitado por Telemetria, comparando periodicamente a operação atual contra a baseline do primeiro dia.',
          correta: true,
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Jogada de mestre! Você protege o cliente perante a **Lei 13.589/2018** (**60.000 BTU/h / 5 TR**) e transforma uma instalação pontual em receita mensal previsível.',
              fonte: {
                campo: 'conteudo_html',
                trecho: 'Lei Federal nº 13.589/2018 e Portaria nº 3.523/GM do Ministério da Saúde: Obrigatório para edifícios públicos ou coletivos cuja soma das capacidades de refrigeração instaladas atinja ou ultrapasse o limite de 60.000 BTU/h (5 TR).',
              },
            },
          ],
        },
        {
          id: 'b',
          texto: 'Incluir a análise microbiológica do ar da ANVISA RE 09/2003 no seu próprio CNPJ de manutenção mecânica para baratear o pacote.',
          fonte: {
            campo: 'conteudo_html',
            trecho: 'Qualidade do Ar ANVISA RE 09/2003: Exige vistorias técnicas periódicas semestrais',
          },
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Proibido! A análise laboratorial semestral de qualidade do ar exige laboratório independente, sem vínculo societário com a empresa que executa a manutenção mecânica!',
            },
          ],
        },
        {
          id: 'c',
          texto: 'Deixar um cartão de visita colado na evaporadora e aguardar o cliente chamar quando algum aparelho parar.',
          feedback: [
            {
              quem: 'marta',
              emocao: 'ironico',
              texto: 'Aí você deixa o cliente exposto à Vigilância Sanitária e ainda entrega a manutenção mensal de bandeja pro concorrente!',
            },
          ],
        },
      ],
    },
    {
      id: 'inspecao-1',
      tipo: 'inspecao',
      titulo: 'Inspeção de Handover Digital — Telemetria OEM e PMOC',
      enunciado: 'Observe o slide de Entrega Técnica Digital da Aula 07-02 e selecione o fechamento completo de obra de elite:',
      imagem: '/images/academia/hvac-instalacao/modulo07/modulo07-02/Modulo-07-02-Elite HVAC Digital Handover Masterclass-01.jpg',
      legendaImagem: 'Módulo 07-02 — Telemetria D-Checker / Maintenance Tool, Birth Certificate e PMOC',
      pontos: [
        {
          id: 'p1',
          rotulo: 'Birth Certificate com logs de 600 PSIG (24 horas), < 500 mícrons, 2 horas de telemetria OEM, cabo 16 AWG aterrado em ponto único e PMOC (5 TR).',
          correta: true,
          fonte: [
            {
              campo: 'conteudo_html',
              trecho: 'Registros de Ensaio com Nitrogênio Seco: Gráficos obtidos via manômetros digitais registrando a pressurização contínua a 600 PSIG (41,3 bar) durante 24 horas',
            },
            {
              campo: 'conteudo_html',
              trecho: 'Screenshots Qualificados do Teste de Vácuo (Decay Test): Capturas de tela dos aplicativos de medição contendo o timestamp (data/hora), comprovando vácuo final abaixo de 500 mícrons',
            },
            {
              campo: 'conteudo_html',
              trecho: 'Gravação da Baseline de Operação OEM: Gravação contínua de no mínimo 2 horas extraída do software do fabricante',
            },
            {
              campo: 'conteudo_html',
              trecho: 'Lei Federal nº 13.589/2018 e Portaria nº 3.523/GM do Ministério da Saúde: Obrigatório para edifícios públicos ou coletivos cuja soma das capacidades de refrigeração instaladas atinja ou ultrapasse o limite de 60.000 BTU/h (5 TR).',
            },
            {
              campo: 'infobox_campo',
              trecho: 'Utilize estritamente cabo blindado de par trançado classe 16 AWG e certifique-se de que a blindagem (shield) do cabo seja aterrada em um único ponto',
            },
          ],
          feedback: [
            {
              quem: 'simon',
              emocao: 'animado',
              texto: 'Entrega 100% Digital! Garantia homologada, blindagem jurídica impecável e contrato PMOC fechado!',
            },
          ],
        },
        {
          id: 'p2',
          rotulo: 'Diagnóstico invasivo no manifold de latão, shield aterrado nas duas pontas e entrega verbal sem baseline gravado.',
          correta: false,
          feedback: [
            {
              quem: 'bia',
              emocao: 'alerta',
              texto: 'Desperdiça fluido, cria *ground loop* no barramento e deixa a instaladora sem nenhuma prova técnica perante a fábrica!',
            },
          ],
        },
      ],
    },
    {
      id: 'ref-1',
      tipo: 'referencia',
      texto: 'Consulte a tabela de **Protocolos OEM** (**D-Checker** / **Maintenance Tool 2**) e pulsos de **Oil Return** (**EVH = 600 Pulsos**) na aba **Bancada** (Tabelas).',
      alvo: { aba: 'tabelas' },
      fonte: {
        campo: 'tabelas_html',
        trecho: 'EVH 600 Pulsos Linha de expansão principal externa',
      },
    },
    {
      id: 'saideira',
      tipo: 'saideira',
      pontos: [
        '**Telemetria Não-Invasiva:** **D-Checker** (**EVH = 600 Pulsos** no *Oil Return*) e **Maintenance Tool 2** (*Pre-error Data* de **1 minuto**) sem sangrar o circuito.',
        '**Birth Certificate Digital:** **600 PSIG (24 horas)**, **< 500 mícrons**, **12 horas** de cárter e **2 horas** de baseline OEM enviados em **21 a 90 dias**.',
        '**PMOC & Qualidade do Ar:** obrigatório a partir de **60.000 BTU/h (5 TR)** somados (**Lei 13.589/2018**), análise isenta (**ANVISA RE 09/2003**) e cabo **16 AWG** em ponto único.',
      ],
      proxima: 'Parabéns, você fechou todas as 20 aulas técnicas de Instalação HVAC! Garanta seu Certificado e nos vemos no curso de Manutenção Preventiva e Preditiva!',
      fonte: [
        {
          campo: 'conteudo_html',
          trecho: 'O destaque é a função Pre-error Data Monitoring, que funciona como uma caixa-preta de aviação gravando os dados operacionais em intervalos de 1 minuto.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Registros de Ensaio com Nitrogênio Seco: Gráficos obtidos via manômetros digitais registrando a pressurização contínua a 600 PSIG (41,3 bar) durante 24 horas',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Screenshots Qualificados do Teste de Vácuo (Decay Test): Capturas de tela dos aplicativos de medição contendo o timestamp (data/hora), comprovando vácuo final abaixo de 500 mícrons',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Gravação da Baseline de Operação OEM: Gravação contínua de no mínimo 2 horas extraída do software do fabricante (D-Checker, Maintenance Tool ou Tracer), exibindo a assinatura operacional inicial das evaporadoras e condensadoras trabalhando sob carga total nominal (EEVs, Hz de compressores, correntes elétricas e pressões de trabalho estáveis). Os fabricantes de VRF exigem o envio desses dados de comissionamento em janelas de 21 a 90 dias para homologação e ativação dos contratos de garantia de compressores. Também deve constar a verificação de pré-aquecimento do cárter por 12 horas antes da partida.',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Lei Federal nº 13.589/2018 e Portaria nº 3.523/GM do Ministério da Saúde: Obrigatório para edifícios públicos ou coletivos cuja soma das capacidades de refrigeração instaladas atinja ou ultrapasse o limite de 60.000 BTU/h (5 TR).',
        },
        {
          campo: 'conteudo_html',
          trecho: 'Qualidade do Ar ANVISA RE 09/2003: Exige vistorias técnicas periódicas semestrais',
        },
        {
          campo: 'tabelas_html',
          trecho: 'EVH 600 Pulsos Linha de expansão principal externa',
        },
        {
          campo: 'infobox_campo',
          trecho: 'Utilize estritamente cabo blindado de par trançado classe 16 AWG e certifique-se de que a blindagem (shield) do cabo seja aterrada em um único ponto',
        },
      ],
    },
  ],
};
