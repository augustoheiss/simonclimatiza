// src/data/apostilas/enriquecimentoManutencao_p1.js
// Enriquecimento integral no Padrão Simon (humorado, sincero, prático, didático e filosófico)
// para as 13 primeiras aulas de Manutenção HVAC (apresentacao a m04-02).

export const ENRIQUECIMENTO_MANUTENCAO_P1 = {
  apresentacao: {
    abertura: `
<h2>Guia de Bancada do Simon — Do "Apagador de Incêndio" ao Gestor de Ativos Térmicos</h2>
<p>Vamos começar a Apostila 02 com aquela sinceridade que dói um pouquinho no começo mas liberta o bolso depois: <strong>viver correndo de chamado emergencial num sábado de 38 °C não é sucesso — é cativeiro disfarçado de agenda cheia!</strong> Enquanto você vende "visita para lavar filtro e botar gás", o cliente te compara pelo menor preço no grupo do condomínio. Quando você domina <strong>Manutenção Preventiva, Preditiva, TCO, PMOC e Diagnóstico Científico</strong>, o jogo vira de cabeça para baixo: você sai da prateleira da despesa chata e sobe para a mesa da diretoria como o parceiro que protege a conta de luz, a saúde das pessoas e o patrimônio do prédio!</p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — Por Que Esta Apostila é Mais Densa?</h4>
  <p>Aqui você tem literalmente uma enciclopédia de campo em 8 módulos: vai da matemática financeira do TCO e da Lei do PMOC até análise de vibração FFT, termografia infravermelha, chillers, câmaras frias e contratos recorrentes. Leia com calma usando os blocos temáticos e o modo <strong>Aula inteira</strong> — cada módulo aqui paga o valor deste curso dezenas de vezes na sua primeira negociação séria!</p>
</div>`,
    fechamento: `
<h2>Síntese de Campo &amp; Filosofia da Manutenção Avançada</h2>
<div class="infobox-dor">
  <h4>🔥 O Ciclo Vicioso do "Só Chama Quando Quebra"</h4>
  <p>Na manutenção corretiva por susto, todo mundo perde: o cliente paga peças de emergência caríssimas e sofre com loja fechada; o técnico trabalha no desespero, sem peça em estoque e sem margem decente. Prevenção mensurável é o único modelo onde cliente e empresa técnica enriquecem juntos.</p>
</div>
<blockquote>“Benjamin Franklin na oficina: pare de vender ‘apagar incêndio’ — venda prevenção mensurável, economia de energia e paz de espírito.”</blockquote>`,
  },

  'm01-01': {
    abertura: `
<h2>Guia de Bancada do Simon — Por Que o Síndico Acha Sua Proposta "Cara" (E Como Virar o Jogo em 5 Minutos!)</h2>
<p>Você já mandou um orçamento caprichado de manutenção preventiva para um síndico ou gerente comercial e ouviu a frase clássica: <em>"Nossa, tá muito caro! Os aparelhos estão todos gelando direitinho, pra que gastar com isso agora?"</em>. Sabe por que ele falou isso? Porque você falou em <strong>"lavagem de serpentina"</strong> e ele ouviu <strong>"despesa opcional"</strong>!</p>
<p>Quando você traz a <strong>Filosofia do Custo Total de Propriedade (TCO)</strong> para a mesa, o diretor financeiro abre os olhos na hora: o preço de compra da máquina (CapEx) é só a ponta do iceberg — a imensa maioria do dinheiro gasto durante a vida útil do equipamento vai embora na <strong>conta de energia elétrica e nas paradas não planejadas (OpEx)!</strong> Você não vende escada e produto químico: você vende Payback, VPL positivo, menos kW desperdiçados e anos extras de vida útil para o ativo!</p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — Fale a Língua do Bolso Com Base na Física</h4>
  <p>Nunca tente convencer um gestor financeiro usando jargão de entalpia se você não traduzir isso em <strong>R$/mês na conta de luz</strong>! Mostrar no papel que uma serpentina incrustada eleva a pressão de condensação e drena milhares de reais a mais por ano em energia transforma seu contrato de manutenção no investimento mais óbvio da planilha dele.</p>
</div>`,
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<ol>
  <li>Separe sempre <strong>CapEx</strong> (compra inicial) de <strong>OpEx</strong> (energia + corretivas + downtime) ao apresentar propostas comerciais.</li>
  <li>Traduza cada desvio físico medido em campo (corrente alta, ΔT ruim, serpentina suja) em desperdício anual em reais e <strong>Payback</strong> do serviço.</li>
  <li>Documente antes e depois: cliente que vê economia provada renova contrato sem chorar desconto!</li>
</ol>
<blockquote>“Warren Buffett no balcão: não venda limpeza de filtro — apresente Payback, VPL, mitigação de downtime e extensão de CapEx.”</blockquote>`,
  },

  'm01-02': {
    abertura: `
<h2>Guia de Bancada do Simon — PMOC Não é Pasta Bonita na Gaveta; é Engenharia Sanitária e Lei Federal!</h2>
<p>Vamos ser 100% diretos sobre o maior teatro corporativo do Brasil: empresas que vendem "PMOC de papel" por preço de banana — mandam um ajudante passar paninho na grelha, assinam uma folha genérica e deixam a serpentina e a bandeja criando um zoológico de fungos e <em>Legionella</em>! Isso não é PMOC: é irresponsabilidade sanitária e risco jurídico gigante pro contratante e pro responsável técnico.</p>
<p>Nesta aula você domina o arcabouço regulatório completo (<strong>Lei Federal 13.589/2018</strong> obrigatória acima de <strong>60.000 BTU/h = 5 TR</strong> em ambientes de uso público e coletivo, <strong>RE 09/2003 da ANVISA</strong>, <strong>ABNT NBR 16401</strong> e responsabilidades CREA/CFT) para entregar <strong>Qualidade do Ar Interior (QAI)</strong> real, mensurável e juridicamente blindada!</p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — O CPF do Cliente e o Seu Registro no Mesmo Barco</h4>
  <p>Quando o gestor entende que ausência de PMOC real gera multas pesadas da Vigilância Sanitária, interdição de estabelecimento, afastamento de funcionários por Síndrome do Edifício Doente e responsabilidade civil/criminal direta, o valor justo do contrato deixa de ser barreira e vira alívio!</p>
</div>`,
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<ol>
  <li>Confirme sempre a carga térmica somada do edifício: atingiu ou superou <strong>60.000 BTU/h (5 TR)</strong> em ambiente coletivo/público? PMOC + ART/TRT são lei federal!</li>
  <li>Integre limpeza mecânica real de serpentinas, bandejas, drenos, renovação de ar e análise laboratorial de QAI (CO₂, aerodispersoides, fungos conforme RE 09).</li>
  <li>Mantenha registros assinados, rastreáveis e acessíveis no local para qualquer fiscalização sanitária.</li>
</ol>
<blockquote>“John Snow na auditoria: ar limpo documentado salva vidas e blinda o CPF do cliente — PMOC é engenharia sanitária, não papelada.”</blockquote>`,
  },

  'm01-03': {
    abertura: `
<h2>Guia de Bancada do Simon — "Atenção Redobrada" Não Segura Choque de 380V Nem Queda de 6 Metros!</h2>
<p>Todo acidente grave em manutenção HVAC começa com a mesma frase inocente: <em>"Relaxa, eu já faço isso há 15 anos, vou tomar cuidado!"</em>. O modelo do <strong>Queijo Suíço de James Reason</strong> explica por que isso falha: ser humano se distrai, fica cansado, atende ligação, escorrega no óleo ou confia no colega que jurou ter desligado o disjuntor certo!</p>
<p>Protocolo profissional de segurança (<strong>NR-10, NR-12, NR-33, NR-35 e LOTO</strong>) não existe para atrapalhar sua rotina — existe para colocar tantas barreiras físicas independentes (cadeado individual, teste de ausência de tensão, detecção de gás em espaço confinado, cinto paraquedista ancorado e EPIs) que mesmo num dia cansado nenhum acidente consiga atravessar até você!</p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — Um Cadeado, Uma Chave, Uma Vida</h4>
  <p>Na regra de ouro do <strong>LOTO (Lockout/Tagout)</strong>, o seu cadeado pessoal só sai do disjuntor pela <strong>sua própria mão</strong>! Nunca peça pro colega "segurar o quadro lá embaixo" e nunca trabalhe em circuito energizado só porque o cliente não quer desligar a loja por 10 minutos — prazo nenhum vale uma vida.</p>
</div>`,
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<ol>
  <li>Aplique a sequência sagrada antes de toda intervenção elétrica: <strong>Desligar → Bloquear com cadeado + Etiqueta (LOTO) → Testar ausência de tensão com instrumento validado (teste antes-durante-depois)!</strong></li>
  <li>Respeite rigorosamente NR-35 acima de 2 m (ancoragem real, escada isolada) e NR-33 em casas de máquina confinadas / risco de anoxia por refrigerante.</li>
  <li>Documente APR (Análise Preliminar de Risco) — segurança visível também vende contratos corporativos e industriais de alto valor!</li>
</ol>
<blockquote>“James Reason na NR-10/12/33/35: nunca confie só na atenção — empilhe bloqueios físicos, medição e EPI pra nenhum furo se alinhar.”</blockquote>`,
  },

  'm02-01': {
    abertura: `
<h2>Guia de Bancada do Simon — Olhe, Escute, Cheire e Sinta Antes de Plugar Uma Única Mangueira!</h2>
<p>Sabe qual é o reflexo pavloviano do técnico apressado? Ele mal passou pela porta da casa de máquinas e já está rosqueando o manifold na condensadora — muitas vezes contaminando um sistema hermético saudável ou perdendo 100 gramas de carga numa máquina cujo único defeito era uma correia patinando ou um filtro tampado de poeira!</p>
<p>O <strong>Método dos 5 Sentidos + Sequência A-P-T-A (Ar → Pressão → Temperatura → Ampères)</strong> resgata a genialidade clínica de Hipócrates: <strong>60% dos defeitos gritam para os seus olhos, ouvidos e nariz nos primeiros 90 segundos</strong> — mancha de óleo denunciando vazamento, chiado de rolamento seco, cheiro acre de verniz torrado, condensador entupido de folhas. Só depois da triagem sensorial você valida com instrumentos cirúrgicos na ordem certa!</p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — Por Que o "A" de AR Vem SEMPRE Primeiro?</h4>
  <p>Porque <strong>Ar manda na Pressão, na Temperatura e na Corrente</strong>! Se a serpentina está tampada de sujeira ou a turbina travou, todas as leituras do manifold e do amperímetro vão parecer defeito de gás ou compressor. Resolver o ar primeiro limpa a cortina de fumaça e evita metade dos diagnósticos errados da praça!</p>
</div>`,
    notasPorBloco: {
      Conclusão: `
<p><strong>Ritual prático de 3 minutos em toda visita:</strong> chegue calmo, converse com quem opera o ambiente ("quando começou? faz barulho? desarma disjuntor?"), faça o circuito dos 5 sentidos sem pressa e só então execute a ordem <strong>A-P-T-A</strong> anotando cada medida. Esse hábito simples eleva sua taxa de acerto no primeiro atendimento a níveis de especialista sênior.</p>`,
    },
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<blockquote>“Hipócrates na sala de máquinas: observe, escute, cheire e sinta antes de plugar mangueiras — depois valide na ordem A-P-T-A.”</blockquote>`,
  },

  'm02-02': {
    abertura: `
<h2>Guia de Bancada do Simon — O Diagrama P-H é o Eletrocardiograma do Sistema Frigorífico!</h2>
<p>Na escola técnica, o <strong>Diagrama Pressão × Entalpia (Diagrama de Mollier / P-H)</strong> parece um gráfico assustador cheio de linhas tortas feito pra reprovar aluno. Na oficina de elite, ele é a coisa mais prática do universo: é o mapa exato que mostra quanto calor o refrigerante está absorvendo na evaporadora, quanto trabalho elétrico o compressor está gastando e se há sub-resfriamento suficiente antes da expansão!</p>
<p>E aqui vai a advertência mais importante da era moderna: <strong>num sistema Inverter ou VRF, a pressão sozinha mente descaradamente porque o compressor muda de rotação o tempo todo!</strong> Só cruzando <strong>Sobreaquecimento (SH) + Sub-resfriamento (SC) + Modo de Teste / Frequência Fixa</strong> você enxerga a saúde real do ciclo termodinâmico sem cair em pegadinha!</p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — Pressão Baixa NÃO é Sinônimo Automático de Falta de Gás!</h4>
  <p>Baixa pressão de sucção + <strong>SH alto</strong> = falta refrigerante ou restrição na linha de líquido! Baixa pressão de sucção + <strong>SH muito baixo</strong> = falta fluxo de ar (filtro/serpentina suja/ventilador fraco)! Quem só olha o manômetro sem cruzar temperatura do tubo acerta na cara-ou-coroa — e cara-ou-coroa quebra compressor!</p>
</div>`,
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<ol>
  <li>Jamais diagnostique carga em equipamento Inverter sem estabilizá-lo em <strong>Modo de Teste / capacidade nominal fixa</strong> quando exigido pelo manual.</li>
  <li>Calcule sempre o par completo <strong>SH + SC</strong> com termopares isolados no tubo e régua P-T correta para o fluido (lembrando <em>bubble</em> vs. <em>dew</em> em misturas zeotrópicas!).</li>
  <li>Enxergue cada desvio de pressão e temperatura como um deslocamento no Diagrama P-H — você imediatamente vê o impacto real no COP e no consumo de kW!</li>
</ol>
<blockquote>“Richard Mollier na bancada: nunca julgue pressão sozinha — cruze SH, SC e Modo de Teste pra enxergar dentro do circuito.”</blockquote>`,
  },

  'm02-03': {
    abertura: `
<h2>Guia de Bancada do Simon — Multímetro na Mão, Lixa de Contato no Lixo!</h2>
<p>Se existe uma prática antiga que precisa ser aposentada com urgência na manutenção elétrica HVAC é aquela de <em>"lixar o platinado da contatora carbonizada"</em> ou <em>"trocar capacitor / placa no chute pra ver se funciona"</em>! Os contatos de uma contatora industrial têm revestimento fino de liga de prata-cádmio/óxido de prata projetado para suportar arco elétrico: quando você passa lixa grossa, arranca essa camada protetora, deixa o cobre áspero e cria um ponto de soldagem que vai colar a contatora fechada na próxima semana!</p>
<p>Com a <strong>Lei de Ohm, True RMS, teste real de capacitância em microfarads (µF), queda de tensão em contatos sob carga e megômetro</strong>, você não chuta nada: você <em>mede</em> e prova cada falha elétrica em minutos!</p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — Teste de Queda de Tensão: O Segredo dos Eletricistas de Elite</h4>
  <p>Uma contatora fechada parece "bonitinha" por fora, mas se você medir a tensão AC <em>entre a entrada e a saída do mesmo polo com o motor rodando</em> e encontrar mais de ~0,5V–1V de queda através do contato fechado, aquele contato está carbonizado por dentro fritando por Efeito Joule! Substitua a contatora inteira — nunca lixe!</p>
</div>`,
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<ol>
  <li>Meça sempre tensão de linha, corrente em <strong>True RMS</strong>, capacitância real sob carga/desconectado (tolerância típica ±5% a ±6% conforme etiqueta) e isolação de bobinas antes de condenar motor ou placa.</li>
  <li><strong>Jamais lixe contatos de contatoras</strong> — contato carbonizado com queda de tensão elevada substitui-se!</li>
  <li>Verifique desequilíbrio de tensão e aperto de bornes em toda manutenção preventiva elétrica.</li>
</ol>
<blockquote>“Georg Simon Ohm no painel: corrente, tensão e resistência não mentem — nunca lixe contato nem troque placa antes de medir.”</blockquote>`,
  },

  'm03-01': {
    abertura: `
<h2>Guia de Bancada do Simon — Jogar Perfuminho na Grelha Não Limpa Serpentina (Só Perfuma o Mofo!)</h2>
<p>Vamos falar a verdade nua e crua sobre higienização de evaporadoras: existe um exército de "lavadores express" que batem um sprayzinho aromático pela frente da aleta sem desmontar carenagem nem turbina, cobram baratinho e deixam uma gosma gelatinosa de <strong>biofilme (matriz EPS)</strong> escondida atrás da serpentina e na bandeja traseira — exatamente onde a água fria corre!</p>
<p>Nesta aula você aprende a ciência real da higienização técnica de evaporadoras: <strong>aspiração a seco primeiro</strong> (nunca molhe poeira grossa virando lama que entope a bandeja!), <strong>proteção absoluta da eletrônica e da bobina da EEV</strong> contra jato d'água, escolha química correta respeitando o metal da serpentina (pH adequado para não corroer alumínio/cobre nem destruir revestimentos hidrofílicos!) e destruição real da matriz de biofilme para devolver a vazão de ar e a saúde do ambiente!</p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — A Lama Invisível Que Derruba 25% da Capacidade</h4>
  <p>Basta uma película fina de biofilme e poeira entre as aletas da evaporadora para aumentar drasticamente a perda de carga do ar (derrubando o CFM!), isolar termicamente o alumínio e fazer a máquina trabalhar horas extras consumindo muito mais energia enquanto sopra fungos na sala. Limpeza profunda desmontada é medicina preventiva para a máquina e para quem respira ali!</p>
</div>`,
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<ol>
  <li>Execute sempre <strong>aspiração/escovação a seco</strong> antes de aplicar água ou produto químico — evite transformar poeira em cimento dentro do dreno!</li>
  <li>Isole rigorosamente placas eletrônicas, motores e bobinas de <strong>EEV</strong> com bolsas/lonas técnicas dedicadas antes da lavagem.</li>
  <li>Use produtos certificados com pH compatível com alumínio/revestimentos e enxágue abundantemente até pH neutro, confirmando o dreno 100% livre no final.</li>
</ol>
<blockquote>“Louis Pasteur na evaporadora: o que você não desmonta para limpar continua vivo — aspire a seco, proteja a EEV e quebre o biofilme EPS.”</blockquote>`,
  },

  'm03-02': {
    abertura: `
<h2>Guia de Bancada do Simon — Condensador Sujo é Igual Correr Maratona Respirando Por Um Canudinho!</h2>
<p>A condensadora fica lá fora no telhado, tomando poeira da avenida, fuligem de escapamento, gordura de cozinha vizinha, folhas secas e maresia — e como ninguém olha pra ela no dia a dia, vira a grande esquecida do prédio! Só que pela Segunda Lei da Termodinâmica, <strong>cada grau a mais que o condensador precisa subir para conseguir jogar calor fora explode a pressão de descarga, derruba o COP e assa o óleo do compressor!</strong></p>
<p>Aqui você domina o diagnóstico objetivo da saúde do condensador pelo <strong>Approach de Condensação</strong>, aprende a lavar no sentido correto (de dentro para fora quando acessível, sem jamais dobrar aletas com lavadora de alta pressão!) e entende o cuidado cirúrgico exigido pelas <strong>serpentinas Microcanal de alumínio</strong> — onde um produto ácido ou alcalino forte demais corrói e fura o trocador inteiro em minutos!</p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — O "Químico Espumoso Milagroso" Que Fura Microcanal</h4>
  <p>Na pressa, muita gente joga limpador ácido agressivo ("aquele que ferve e deixa o alumínio brilhando!") numa serpentina microcanal moderna. Sabe por que ele ferve tanto? Porque está literalmente <strong>dissolvendo o alumínio da parede finíssima do trocador!</strong> Seis meses depois aparecem 30 micro-furos impossíveis de soldar. Em microcanal, use apenas água limpa com pressão controlada e detergente neutro aprovado pelo fabricante!</p>
</div>`,
    notasPorBloco: {
      '7. Mitigação de Vegetação e Barreiras': `
<p><strong>Atenção simples que salva dezenas de kW por mês:</strong> trepadeiras, grama alta, muros de fechamento estético e caixas empilhadas perto da condensadora estrangulam o ar de admissão e criam recirculação de ar quente sem disparar erro imediato — a máquina só sofre em silêncio consumindo muito mais energia e envelhecendo o dobro mais rápido! Inclua sempre a <strong>inspeção do perímetro aerodinâmico</strong> em todo checklist preventivo e fotografe qualquer obstrução no relatório para o cliente corrigir!</p>`,
    },
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<blockquote>“Sadi Carnot no telhado: rejeitar calor com facilidade é a alma do COP — monitore Approach, descarga segura e respeite o microcanal.”</blockquote>`,
  },

  'm03-03': {
    abertura: `
<h2>Guia de Bancada do Simon — Filtro Não é Peneira de Cozinha (E Uma Fresta de 5 mm Sabota Um MERV 13!)</h2>
<p>Todo mundo acha que sabe trocar filtro de ar — afinal é só puxar o sujo e encaixar o novo, certo? <strong>Errado!</strong> Na engenharia de filtragem (ASHRAE 52.2 / ISO 16890), se você encaixa um filtro caro de alta eficiência (como MERV 13 ou bolsa F7/F8) numa caixa de filtro torta deixando uma fresta lateral de 5 milímetros sem gaxeta de vedação, o ar — que sempre escolhe o caminho de menor resistência — <strong>passa em peso pela fresta sem filtrar nada (bypass)!</strong></p>
<p>Nesta aula você aprende a diferenciar eficiência inicial vs. <strong>MERV-A (eficiência real após perda de carga eletrostática)</strong>, a trocar filtros pela física real do <strong>Diferencial de Pressão (ΔP no manômetro diferencial)</strong> em vez de chute de calendário, e a nunca jogar filtro ultra-restritivo numa máquina cujo ventilador não tem pressão estática para puxar ar através dele!</p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — Trocar Filtro "Por Data" Ou Joga Dinheiro Fora Ou Mata o Ventilador</h4>
  <p>Num escritório em frente a uma obra de demolição, um filtro satura em 15 dias; num andar alto com pouco tráfego, dura 3 meses! Medir o <strong>ΔP (em Pa ou in.WG)</strong> com manômetro diferencial te diz cientificamente o minuto exato em que o filtro atingiu a perda de carga final — protegendo a serpentina, a qualidade do ar e o bolso do cliente!</p>
</div>`,
    notasPorBloco: {
      'Análise Técnica de Sistemas de': `
<p><strong>Conexão direta com campo:</strong> ao auditar qualquer caixa de mistura ou fancoil, verifique três coisas em sequência: (1) seta de sentido do fluxo de ar gravada na moldura do filtro; (2) integridade total das gaxetas de vedação contra bypass; e (3) leitura real de ΔP registrada no histórico para ajustar a periodicidade do PMOC à poeira real daquela edificação!</p>`,
    },
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<blockquote>“Robert Brown na caixa de filtro: filtro não é peneira — vede cada milímetro, meça ΔP real e valide MERV-A.”</blockquote>`,
  },

  'm03-04': {
    abertura: `
<h2>Guia de Bancada do Simon — A Água Sempre Encontra o Caminho Mais Baixo (De Preferência no Notebook do Diretor!)</h2>
<p>Na manutenção preventiva, a bandeja e a linha de condensado são onde o descuido vira escândalo imediato: basta uma geleca biológica (<em>zoogleia / biofilme</em>) crescer silenciosamente dentro do cotovelo do sifão ou um interruptor de boia ser ligado errado na placa para o teto do cliente virar cachoeira numa tarde úmida!</p>
<p>Aqui você domina a manutenção completa do sistema de condensado: <strong>declive mínimo de 2%</strong>, eliminação de <strong>air lock (duplo sifonamento)</strong>, limpeza segura sem estourar conexões coladas, <strong>ligação da chave de segurança (float switch) cortando corretamente o sinal de comando (Borne R / controle)</strong> para parar a máquina antes de transbordar o forro, e controle microbiológico correto com pastilhas/agentes compatíveis (como <strong>amônio quaternário</strong> — jamais jogando água sanitária/cloro puro que corrói a bandeja metálica e o cobre da serpentina!).</p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — Por Que Cloro na Bandeja é Tiro no Próprio Pé?</h4>
  <p>Jogar água sanitária (hipoclorito de sódio) dentro da bandeja de condensado parece uma boa ideia barata... até o vapor de cloro subir pela serpentina de cobre/alumínio e provocar <strong>corrosão severa e vazamentos múltiplos</strong>, além de jogar gás irritante na sala! Use bactericidas/algicidas específicos para HVAC (como compostos de amônio quaternário homologados) e teste sempre o escoamento real com água!</p>
</div>`,
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<ol>
  <li>Higienize bandeja, dreno e sifão em toda preventiva, conferindo caimento de 2% e ausência de barrigas (<em>air lock</em>).</li>
  <li>Teste fisicamente a <strong>boia de segurança / bomba de condensado</strong> levantando a boia com a mão para comprovar o corte imediato do comando (Borne R / alarme)!</li>
  <li>Trate biologicamente a bandeja com produto homologado para HVAC — <strong>zero cloro/ácido corrosivo</strong> perto da serpentina!</li>
</ol>
<blockquote>“Leonardo da Vinci no entreforro: respeite a gravidade — declive de 2%, zero air lock, alarme no Borne R e amônio quaternário.”</blockquote>`,
  },

  'm04-01': {
    abertura: `
<h2>Guia de Bancada do Simon — "Dar Uma Completadinha de Gás" Sem Achar o Furo Não é Serviço: é Golpe na Física!</h2>
<p>Vamos falar a verdade que todo cliente precisa ouvir e todo técnico de honra defende: <strong>refrigerante não "acaba", não "evapora com o uso" e não "vence" dentro de um circuito fechado!</strong> Se faltou gás hoje, existe um vazamento físico real em algum lugar! O cara que chega, joga 500 gramas de gás por cima, cobra a visita e vai embora sem procurar o furo está apenas cobrando caro pra poluir a atmosfera e voltar daqui a três meses!</p>
<p>Nesta aula você aprende a caçar até micro-vazamentos de poucos gramas por ano como um perito forense: detector eletrônico aquecido/infravermelho movido <strong>devagar</strong> (passar a sonda correndo no tubo não detecta nada!), bolhas certificadas, teste com nitrogênio/gás traçador, e identificação das causas reais (vibração sem abraçadeira, corrosão galvânica e a fascinante e destrutiva <strong>corrosão formicária</strong> em ninho de formiga nos tubos de cobre!).</p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — A Velocidade da Sonda Decide Se Você Acha o Vazamento</h4>
  <p>Todo detector eletrônico de vazamento tem um tempo de resposta da bomba interna. Se você sair abanando a ponteira rápido igual varinha mágica ao redor dos tubos, o gás nem entra no sensor! Deslize a ponteira a <strong>~2 a 5 cm por segundo</strong>, <strong>por baixo das conexões</strong> (lembrando que os refrigerantes modernos são mais pesados que o ar!), em ambiente sem vento forte — e você acha até o vazamento que três técnicos desistiram de procurar!</p>
</div>`,
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<ol>
  <li>Jamais faça "recarga sem diagnóstico": localize o vazamento com método (inspeção de manchas de óleo → detector eletrônico lento → pressurização N₂ + espuma certificada / gás traçador).</li>
  <li>Descubra a <strong>causa raiz metalúrgica/mecânica</strong> (tubo roçando, vibração, corrosão formicária ou flange trincado) para o reparo ser definitivo.</li>
  <li>Só reabra para carga após comprovar estanqueidade sob alta pressão de nitrogênio e desidratação profunda (&lt; 500 mícrons)!</li>
</ol>
<blockquote>“Marie Curie na busca de vazamentos: nunca dê ‘só uma completadinha’ — meça devagar, ache a causa metalúrgica e repare pra nunca mais voltar.”</blockquote>`,
  },

  'm04-02': {
    abertura: `
<h2>Guia de Bancada do Simon — Nem Um Grama Faltando, Nem Um Grama Sobrando!</h2>
<p>Existe um pensamento primitivo que já queimou incontáveis compressores: <em>"Vou botar mais 200 graminhas pra garantir que gela bem!"</em>. Na engenharia frigorífica, <strong>excesso de carga é tão destrutivo quanto falta de carga!</strong> Sobrecarga inunda o condensador (disparando pressão de descarga e consumo elétrico!), derruba a troca de calor, eleva a corrente do compressor e abre a porta para retorno de líquido fatal!</p>
<p>Aqui você consolida a disciplina completa do ajuste de carga em manutenção: confirmar reparo de vazamento antes, entender quando recolher e pesar a carga total de fábrica (obrigatório em sistemas críticos, capilares, microcanal, Inverter e misturas zeotrópicas com perda significativa!), respeitar os <strong>15 minutos mínimos de estabilização</strong> entre pequenos ajustes finos e validar com SH, SC e ΔT!</p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — A Paciência dos 15 Minutos Que Evita Sobrecarga</h4>
  <p>Ao ajustar carga em campo, a termodinâmica do prédio não reage em 10 segundos! Quem injeta fluido e já mede 1 minuto depois acha que "ainda não subiu o SC" e injeta mais... e 15 minutos depois, quando o sistema finalmente equilibra, a pressão de alta está nas nuvens! Faça micro-adições controladas na balança e <strong>espere 15 minutos de estabilização real</strong> antes de julgar!</p>
</div>`,
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<ol>
  <li>Em sistemas Inverter, VRF, microcanal e misturas com perda significativa: recolha, corrija o vazamento, faça vácuo &lt; 500 mícrons e <strong>pese a carga exata de placa + adicional na balança digital</strong>!</li>
  <li>Carregue misturas (R-410A, R-454B) exclusivamente em <strong>fase líquida</strong> (com dosador/evaporador na sucção se máquina rodando, ou diretamente na linha de líquido sob vácuo).</li>
  <li>Respeite <strong>15 minutos de estabilização</strong> antes de registrar SH, SC e corrente finais no relatório!</li>
</ol>
<blockquote>“Saint-Exupéry na balança: nem uma grama faltando, nem sobrando — localize o vazamento, pese a carga e respeite os 15 minutos.”</blockquote>`,
  },
};
