// src/data/apostilas/enriquecimentoManutencao_p2.js
// Enriquecimento integral no Padrão Simon (humorado, sincero, prático, didático e filosófico)
// para as 13 aulas finais de Manutenção HVAC (m04-03 a m08-03).

export const ENRIQUECIMENTO_MANUTENCAO_P2 = {
  'm04-03': {
    abertura: `
<h2>Guia de Bancada do Simon — O Óleo é o Exame de Sangue do Compressor (E Nunca Megue em Vácuo!)</h2>
<p>Aqui vai uma lei da física elétrica que salva compressores caríssimos todo ano: <strong>JAMAIS aperte o botão do megômetro (500V ou 1.000V DC) em um compressor que está sob vácuo profundo!</strong> Pela <strong>Lei de Paschen</strong>, a rigidez dielétrica dentro de uma carcaça sob vácuo parcial cai drasticamente — aplicar alta tensão do megômetro ali dentro pode provocar arco elétrico interno, carbonizar os terminais herméticos e <em>você mesmo queimar o compressor bom que estava tentando testar!</em></p>
<p>Nesta aula você domina a medicina preventiva do coração da máquina: análise de acidez do óleo (<strong>TAN — Total Acid Number</strong>), detecção de umidade e metais de desgaste, diagnóstico de enrolamentos e o protocolo cirúrgico pós-queima (<em>burnout</em>) para jamais instalar um compressor zero-quilômetro num circuito cheio de ácido!</p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — O Frasco de Vidro Que Vale R$ 20 Mil</h4>
  <p>Um teste de acidez de óleo custa trocados e leva 2 minutos. Um compressor novo instalado sem neutralizar a acidez de um burnout anterior morre em poucos meses e perde a garantia de fábrica no ato! Olhe a cor, sinta o cheiro (com segurança) e faça o teste de acidez em 100% das trocas de compressor!</p>
</div>`,
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<ol>
  <li><strong>Nunca aplique megômetro sob vácuo (Lei de Paschen!)</strong> — meça isolação somente com o compressor pressurizado (refrigerante ou nitrogênio seco) ou aberto à atmosfera!</li>
  <li>Controle <strong>TAN (acidez)</strong> e umidade do óleo em grandes máquinas e trate todo burnout como <strong>contaminação sistêmica do circuito inteiro</strong>.</li>
  <li>Instale filtros secadores anti-ácido dimensionados na linha de líquido e sucção pós-queima e monitore queda de pressão até a química zerar!</li>
</ol>
<blockquote>“Friedrich Paschen no cárter: jamais megue em vácuo, controle TAN e umidade e trate todo burnout como contaminação sistêmica.”</blockquote>`,
  },

  'm05-01': {
    abertura: `
<h2>Guia de Bancada do Simon — O Ponto Quente Que a Sua Câmera Enxerga Semanas Antes do Incêndio</h2>
<p>Um borne elétrico frouxo num painel trifásico não avisa com sirene — ele esquenta em silêncio dia após dia até derreter o isolante, abrir arco elétrico ou parar a fábrica inteira na hora do pico! E aqui tem um detalhe técnico que separa quem só "tira foto colorida de termovisor" de quem faz <strong>inspeção termográfica de engenharia</strong>:</p>
<p>Cobre brilhante, alumínio polido e parafusos zincados têm <strong>emissividade baixíssima</strong> — eles funcionam como espelhos para o termovisor e mostram temperatura completamente falsa! Além disso, um borne rodando com 30% da corrente nominal pode parecer quase frio agora e pegar fogo quando a carga subir para 100% (lembre-se: <code>P = I² × R</code> cresce ao <strong>quadrado da corrente</strong>!). Colar <strong>fita isolante preta fosca (emissividade ~0,95)</strong>, compensar a carga e reapertar com <strong>torquímetro isolado e retenção de 5 segundos</strong> é o padrão ouro desta aula!</p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — Por Que Segurar 5 Segundos no Reaperto?</h4>
  <p>O cobre flexível sob pressão se acomoda plasticamente nos primeiros instantes do torque! Dar o clique no torquímetro, segurar ou revalidar após breve acomodação e fazer marcação visual com caneta de lacre de torque (<em>torque seal</em>) permite ver num relance, na visita seguinte, se algum parafuso se moveu por vibração térmica!</p>
</div>`,
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<ol>
  <li>Meça pontos metálicos brilhantes com compensação real de emissividade (ou fita preta fosca) e anote sempre a <strong>corrente de carga no instante da foto</strong> (<code>I²</code>)!</li>
  <li>Aplique <strong>torque calibrado</strong> conforme especificação do fabricante do disjuntor/borne — excesso de torque quebra o terminal tanto quanto folga derrete o fio!</li>
  <li>Registre sempre o par fotográfico <strong>Antes e Depois</strong> no relatório do cliente.</li>
</ol>
<blockquote>“William Herschel no painel: cole fita preta fosca, compense a carga ao quadrado e aplique torque calibrado com retenção de 5 segundos.”</blockquote>`,
  },

  'm05-02': {
    abertura: `
<h2>Guia de Bancada do Simon — Controle e Automação: Quando o Sensor Mente, o Prédio Inteiro Sofre!</h2>
<p>Sabe aqueles chamados enlouquecedores em que a mecânica está perfeita, a carga de gás está no peso, os filtros estão limpinhos — mas a máquina liga e desliga fora de hora, trava o termostato inteligente ou derruba a rede BMS (BACnet / Modbus)? Quase sempre o vilão mora no <strong>Sistema de Controle</strong>: um termistor NTC desviado 4 °C, um termostato smart roubando energia sem <strong>Fio C (Comum 24V) dedicado</strong>, ou um <strong>loop de terra</strong> injetando ruído no barramento de automação!</p>
<p>Aqui você aprende os testes de bancada que desmontam qualquer mistério de automação em minutos: <strong>teste do copo com água e gelo (0 °C exatos!)</strong> para provar se o sensor está calibrado, alimentação 24 VAC limpa com Fio C dedicado e proteção do canal de dados contra interferência!</p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — O Copo de Água Com Gelo Que Vale Mais Que Um Laboratório</h4>
  <p>Quer saber com precisão de 0,1 °C se um sensor de temperatura está mentindo? Mergulhe o bulbo protegido num copo bem cheio de gelo picado com um pouco de água (mistura agitada = <strong>0,0 °C físicos exatos!</strong>) e compare a leitura em Ohms ou no controlador! É física pura de graça na ponta dos dedos!</p>
</div>`,
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<ol>
  <li>Valide sensores suspeitos com referência física real (banho de gelo a 0 °C + tabela NTC/PT1000) antes de condenar controladoras ou CLPs.</li>
  <li>Exija <strong>Fio C (24V Comum) dedicado</strong> em termostatos eletrônicos/smart — chega de "roubo de energia" fazendo contatoras trepidarem!</li>
  <li>Proteja barramentos de automação (RS-485 / BACnet / Modbus) com par trançado blindado, terminação correta e drenagem em ponto único (sem loop de terra).</li>
</ol>
<blockquote>“Claude Shannon na automação: valide o sensor no gelo, dê fio C dedicado, isole loops de terra e proteja o canal de dados.”</blockquote>`,
  },

  'm06-01': {
    abertura: `
<h2>Guia de Bancada do Simon — Split Inverter: O Silêncio de 311 Vcc Que Não Perdoa Pressa!</h2>
<p>O Split Inverter dominou 95% das residências e escritórios — e trouxe junto dois perigos silenciosos que pegam de surpresa quem ainda tem mania de máquina antiga liga-desliga! Primeiro: mesmo num equipamento monofásico 220V AC, após a ponte retificadora os capacitores do barramento carregam até <strong>~311 Vcc</strong> (<code>220 × √2</code>) e seguram carga mortal depois que você desliga o disjuntor! Segundo: os motores modernos de ventilador BLDC (ímã permanente) e compressores Inverter são governados por eletrônica de alta precisão onde <strong>girar a hélice rápido na mão com a placa conectada gera tensão reversa</strong> e queima o driver!</p>
<p>Nesta aula você domina a manutenção segura, limpa e lucrativa dos sistemas Split Inverter — do descarregamento medido do barramento DC até a higienização segura, leitura de códigos de piscada/display, teste de sensores, reatores, EEV e módulo IPM!</p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — A Proteção da Placa Na Lavagem de Split Inverter</h4>
  <p>Uma gotinha de água batendo no conector do motor BLDC ou na fonte chaveada de uma evaporadora Inverter energizada é sentença de morte imediata! Desligue o disjuntor, aguarde descarga medida abaixo de 36 Vcc, trave a turbina mecanicamente para não girar feito gerador sob o jato d'água e proteja 100% da caixa elétrica com lona impermeável antes de começar!</p>
</div>`,
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<ol>
  <li>Desenergize, aguarde e <strong>confirme barramento DC descarregado no multímetro</strong> (lembrando os ~311 Vcc em 220V AC!) antes de encostar na placa Inverter.</li>
  <li>Trave mecanicamente a turbina/hélice de motores BLDC durante lavagem e nunca gire rápido na mão com o motor conectado à placa.</li>
  <li>Teste alimentação, sensores, ponte retificadora, IPM e bobinas do compressor antes de orçar troca de placa principal!</li>
</ol>
<blockquote>“Na eletrônica de potência, o risco real não mora no que faz barulho — mora no silêncio de 311 Vcc parados no capacitor e num ímã que nunca dorme.”</blockquote>`,
  },

  'm06-02': {
    abertura: `
<h2>Guia de Bancada do Simon — Manutenção de VRF/VRV: Orquestra de Precisão Exige Maestro Com Método!</h2>
<p>Manter um sistema <strong>VRF/VRV</strong> de dezenas de evaporadoras operando em silêncio e economia ano após ano é um dos contratos mais rentáveis do mercado HVAC — desde que você respeite os quatro pilares que nunca podem falhar nessa arquitetura: <strong>circuito limpo e estanque sob N₂, comunicação RS-485 blindada em Daisy-Chain, carga pesada estritamente na linha de líquido e aquecimento de cárter com diferencial térmico seguro (&gt; 10 °C acima da temperatura ambiente antes de partir!)</strong>.</p>
<p>Aqui você integra manutenção preventiva de dezenas de IDUs (filtros, bombas de condensado, EEVs e sensores) com a supervisão inteligente das condensadoras modulares, logs de software OEM e controle rigoroso de óleo e pressão!</p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — O Segredo do Cárter Aquecido em Manutenção</h4>
  <p>Muita equipe faz manutenção preventiva desligando o disjuntor geral do VRF de manhã cedo e, quando termina a limpeza às 16h, religa e já sai botando todas as salas em 18 °C! Se a máquina ficou horas fria (especialmente em dias frios), confirme sempre a temperatura do cárter (<strong>&gt; 10 °C acima da ambiente</strong> / tempo de pré-aquecimento OEM) para não dar partida com refrigerante condensado dentro do óleo!</p>
</div>`,
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<ol>
  <li>Audite periodicamente os logs do software/display OEM, histórico de alarmes, steps das EEVs e balanço de horas de operação entre módulos.</li>
  <li>Mantenha rigor total nas preventivas de todas as IDUs (filtros, turbinas, bandejas, bombas de condensado e sensores) — 1 IDU travada compromete o equilíbrio do ramal!</li>
  <li>Respeite aquecimento de cárter, limpeza química segura e carga pesada na balança em fase líquida em qualquer intervenção frigorífica.</li>
</ol>
<blockquote>“Norbert Wiener no VRF: rede limpa com N₂, barramento em Daisy-Chain, carga pesada só na linha de líquido e cárter &gt; 10°C.”</blockquote>`,
  },

  'm06-03': {
    abertura: `
<h2>Guia de Bancada do Simon — Central de Água Gelada (Chillers): Onde Um Milímetro de Incrustação Custa Uma Fortuna!</h2>
<p>Bem-vindo à liga pesada da engenharia térmica! Em <strong>Chillers (condensação a água ou a ar — parafuso, centrífugo ou scroll)</strong>, o jogo envolve centenas de toneladas de refrigeração e contas de energia de dezenas ou centenas de milhares de reais por mês! Aqui um erro aparentemente "pequeno" — como ignorar o tratamento químico da água de condensação deixando formar 1 mm de calcário dentro dos tubos do condensador — faz o <strong>Approach</strong> disparar e queima fortunas em energia elétrica todo santo mês!</p>
<p>Nesta aula você aprende a tratar o chiller com respeito industrial: <strong>escovação mecânica usando a escova compatível com o metal do tubo</strong> (nunca arranhe tubo de cobre ranhurado internamente com escova de aço agressiva!), monitoramento cirúrgico de <strong>Approach de evaporador e condensador</strong>, análise de óleo e vibração, e <strong>protocolo de hibernação/conservação</strong> — porque um chiller parado e abandonado sem circulação/proteção apodrece por dentro mais rápido do que um chiller trabalhando!</p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — O Approach Conta Tudo Antes de Abrir o Cabeçote!</h4>
  <p>Acompanhar a diferença entre a temperatura de saída da água e a temperatura de saturação do refrigerante (<strong>Approach</strong>) é o raio-X não invasivo perfeito do chiller: se o Approach do condensador subiu gradualmente de 1,5 °C para 4,5 °C ao longo dos meses, você já sabe com certeza matemática que os tubos estão incrustados (<em>fouling</em>) precisando de varetamento e revisão do tratamento de água — antes mesmo de disparar alta pressão!</p>
</div>`,
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<ol>
  <li>Acompanhe religiosamente a tendência de <strong>Approach</strong> (evaporador e condensador), ΔT da água, vazão, correntes e análise periódica de óleo/vibração.</li>
  <li>Audite o <strong>tratamento químico de água</strong> (pH, condutividade, dureza, biocidas) junto à equipe de utilidades — sem água tratada, nenhuma escovação dura 90 dias!</li>
  <li>Ao executar varetamento mecânico, use a escova exata para o material/ranhura dos tubos e jamais abandone um chiller desligado sem plano de conservação (<em>lay-up</em>)!</li>
</ol>
<blockquote>“Osborne Reynolds na Central de Água Gelada: trate água, escove no metal certo, monitore Approach, óleo e vibração — e nunca abandone um chiller parado.”</blockquote>`,
  },

  'm06-04': {
    abertura: `
<h2>Guia de Bancada do Simon — Câmaras Frias: Quando a Manutenção Protege Toneladas de Carga Perecível!</h2>
<p>Num escritório comercial, se o ar-condicionado para por 4 horas, o pessoal fica irritado e tira o paletó. Numa <strong>Câmara Fria</strong> de supermercado, frigorífico, laticínio ou farmácia hospitalar (vacinas e insumos biológicos!), 4 horas fora de faixa significam <strong>quebra da cadeia do frio e centenas de milhares de reais de mercadoria indo direto pro lixo!</strong></p>
<p>Por isso a manutenção de câmaras frias exige disciplina militar: <strong>nunca dê choque térmico</strong> lavando serpentina congelada com água fervendo, teste resistências de degelo e de marco de porta em <strong>Ohms e isolação (megômetro)</strong>, audite borrachas de vedação, cortinas de ar, drenagem aquecida, proteção do subpiso contra congelamento e acompanhe os <strong>registradores de temperatura (dataloggers) em janelas contínuas de 7 dias</strong> para pegar desvios nos ciclos de degelo antes da carga estragar!</p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — O Degelo Que Só Falha às 3h da Manhã</h4>
  <p>Você faz a visita às 10h da manhã e a câmara está lindinha a -18 °C — mas o cliente jura que o produto anda amolecendo! Sem baixar o histórico de <strong>7 dias do datalogger</strong>, você nunca vê que às 3h da madrugada o degelo elétrico está travando por 70 minutos (ou uma resistência queimada não derrete o bloco de gelo no fundo da serpentina!). Dados contínuos vencem qualquer visita pontual!</p>
</div>`,
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<ol>
  <li>Meça resistência ôhmica e isolação à terra de todas as <strong>resistências de degelo, bandeja, dreno e marco de porta</strong> em toda preventiva.</li>
  <li>Inspecione vedações de porta, portas de alívio (PRVs), bloqueio de gelo na serpentina, superaquecimento da TXV e integridade do subpiso.</li>
  <li>Audite o gráfico contínuo de temperatura de <strong>7 dias</strong> para ajustar duração, frequência e temperatura de término de degelo sem quebrar a cadeia do frio!</li>
</ol>
<blockquote>“Clarence Birdseye na câmara fria: nunca quebre a cadeia do frio nem dê choque térmico — meça em ohms, proteja o solo e audite por 7 dias.”</blockquote>`,
  },

  'm07-01': {
    abertura: `
<h2>Guia de Bancada do Simon — Ouvindo o Sussurro do Rolamento Semanas Antes Dele Gritar!</h2>
<p>Na manutenção reativa, o técnico descobre que um rolamento de fancoil, bomba de água gelada ou torre de resfriamento acabou no dia em que o eixo trava fazendo barulho de britadeira e derrete o motor inteiro. Na <strong>Análise de Vibração Preditiva (FFT)</strong>, você coloca um acelerômetro no mancal, olha o espectro de frequências (1X, 2X, frequências de passagem de esferas BPFO/BPFI, 2× frequência da rede elétrica!) e sabe com semanas de antecedência <strong>exatamente qual peça está desgastando — antes mesmo de abrir um parafuso!</strong></p>
<p>E cuidado com os dois erros clássicos de quem compra analisador de vibração e cai em armadilha: (1) fixar o sensor de qualquer jeito na chapa solta ou na tinta grossa (destruindo a leitura de alta frequência!); e (2) confundir pico elétrico de <strong>2× frequência de linha (120 Hz no Brasil!)</strong> com folga mecânica ou rolamento ruim sem dar zoom no espectro FFT!</p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — Baseline Sob Carga Real é Tudo!</h4>
  <p>Medir vibração hoje com o VFD rodando a 35 Hz e comparar mês que vem com o VFD rodando a 60 Hz é comparar maçã com melancia! Marque fisicamente os pontos de coleta nos mancais (sempre no mesmo ponto e eixo H/V/A!), registre a rotação/carga real na hora da leitura e compare a <strong>tendência ao longo do tempo contra a linha de base (baseline)</strong> da máquina saudável!</p>
</div>`,
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<ol>
  <li>Garanta <strong>acoplamento rígido e repetível do acelerômetro</strong> (base magnética plana sobre metal limpo/ponto marcado, nunca sobre tampa vibrando ou tinta grossa!).</li>
  <li>Estabeleça a <strong>baseline sob carga conhecida</strong> e acompanhe a curva de tendência conforme severidade ISO — alarme de tendência vale mais que foto isolada.</li>
  <li>Use o <strong>zoom de espectro FFT</strong> para separar com certeza cirúrgica desbalanceamento (1X), desalinhamento (2X), problemas elétricos (2FL) e falhas de rolamento!</li>
</ol>
<blockquote>“Joseph Fourier na casa de máquinas: fixe o sensor direito, respeite a baseline sob carga e deixe o espectro revelar a causa raiz antes de abrir a máquina.”</blockquote>`,
  },

  'm07-02': {
    abertura: `
<h2>Guia de Bancada do Simon — Câmera Térmica na Mão Sem Física na Cabeça Faz Só "Foto Bonita Errada"!</h2>
<p>A <strong>Termografia Infravermelha</strong> é uma das ferramentas mais impressionantes — tanto tecnicamente quanto comercialmente — da manutenção preditiva HVAC: num único clique ela revela conexões elétricas superaquecidas, motores com fase desbalanceada, falta de isolamento em dutos/câmaras frias, tubos entupidos em serpentinas e até falhas de fluxo em válvulas de 4 vias!</p>
<p>Mas atenção à sinceridade brutal de bancada: <strong>a câmera térmica não lê temperatura diretamente — ela lê radiação infravermelha emitida e refletida!</strong> Se você apontar para um tubo de cobre brilhante ou barramento metálico com emissividade errada, com vento forte resfriando a superfície, sob sol direto refletindo no painel ou com a máquina em carga baixíssima, a foto vai te enganar redondamente! Dominar <strong>emissividade (fita preta fosca!), compensação de vento/sol/carga e documentação Antes × Depois no CMMS</strong> transforma a câmera em superpoder real!</p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — O Poder Visual do "Antes e Depois" no Relatório</h4>
  <p>Nenhum diretor financeiro entende uma tabela cheia de mili-ohms — mas quando você coloca lado a lado a foto térmica vermelha-branca marcando <strong>89 °C</strong> no borne do disjuntor <em>Antes</em> e a foto fria azul-verde marcando <strong>34 °C</strong> <em>Depois</em> do seu reaperto calibrado e troca do terminal, ele enxerga instantaneamente o incêndio que você evitou na empresa dele!</p>
</div>`,
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<ol>
  <li>Corrija sempre a <strong>emissividade</strong> (use fita isolante preta fosca ou tinta de referência em superfícies metálicas polidas) e controle a temperatura refletida aparente!</li>
  <li>Registre <strong>carga elétrica real (A), velocidade do vento e incidência solar</strong> em toda inspeção termográfica — não compare fotos feitas em condições opostas.</li>
  <li>Archive sempre o par <strong>Termograma + Foto Visual Normal (Antes e Depois)</strong> vinculado ao ativo no CMMS!</li>
</ol>
<blockquote>“Stefan-Boltzmann em campo: corrija a emissividade com fita preta fosca, controle o vento/sol/carga e documente Antes e Depois no CMMS.”</blockquote>`,
  },

  'm07-03': {
    abertura: `
<h2>Guia de Bancada do Simon — Software Caro Com Cadastro Podre Só Automatiza a Bagunça!</h2>
<p>Muita empresa de manutenção compra um sistema <strong>CMMS (Computerized Maintenance Management System)</strong> cheio de gráficos lindos achando que o software vai "organizar a oficina por mágica". Três meses depois, os técnicos odeiam o aplicativo (porque trava no subsolo sem internet e pede 40 cliques pra fechar uma OS!) e o banco de dados está cheio de ativos cadastrados como <em>"Ar do 2º andar"</em> sem modelo, sem série e sem histórico! Resultado: dinheiro jogado fora!</p>
<p>Nesta aula você aprende a implantar gestão digital que <strong>realmente funciona no canteiro</strong>: saneamento prévio da árvore de ativos com taxonomia limpa (<strong>ASHRAE 180</strong> + QR Code físico nas máquinas!), aplicativo com modo <strong>offline real</strong> respeitando quem trabalha no subsolo, e <strong>KPIs que guiam decisões de orçamento</strong> (MTBF, MTTR, cumprimento de preventiva, backlog e razão preventiva × corretiva)!</p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — Regra dos 3 Cliques Para o Técnico no Subsolo</h4>
  <p>Se o formulário no celular foi desenhado por alguém que nunca subiu numa escada com a mão suja de graxa e sem sinal 4G, o técnico vai preencher tudo "de qualquer jeito" no final do dia no escritório — destruindo a confiabilidade dos dados! Escolha e configure o CMMS pensando na vida real do campo: <strong>escaneou QR Code → preencheu leituras reais offline → tirou foto → sincronizou automático!</strong></p>
</div>`,
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<ol>
  <li>Saneie o inventário de ativos (TAG único, QR Code, placa de dados, baseline e planos ASHRAE 180) antes de subir qualquer software!</li>
  <li>Exija funcionamento <strong>offline real</strong> e formulários enxutos focados em medições verdadeiras, nunca em burocracia inútil.</li>
  <li>Transforme os KPIs do CMMS (<strong>MTBF, MTTR, taxa de preventiva, custo por ativo</strong>) na base objetiva para decidir reparo vs. substituição (CapEx)!</li>
</ol>
<blockquote>“W. Edwards Deming na oficina: saneie o cadastro ASHRAE 180, respeite quem usa o app no subsolo e deixe os KPIs guiarem o orçamento.”</blockquote>`,
  },

  'm08-01': {
    abertura: `
<h2>Guia de Bancada do Simon — Um Serviço Nota 10 Com Relatório Nota 2 Parece Um Serviço Nota 2!</h2>
<p>Aqui vai uma verdade dura de engolir no mercado corporativo: <strong>o cliente quase nunca sobe na cobertura pra ver o seu trabalho impecável!</strong> A única coisa que chega na mesa do síndico, do gerente de facilities ou do diretor financeiro é o <strong>seu relatório técnico</strong>! Se você entrega um papel rabiscado dizendo <em>"limpei filtro e conferi gás — tudo ok"</em>, você mesmo está diminuindo o valor da sua engenharia!</p>
<p>Nesta aula você aprende a construir relatórios que vendem renovação de contrato e blindam sua empresa juridicamente: <strong>tradução da física em impacto financeiro real</strong>, <strong>fotos provadas com metadados EXIF</strong> (data/hora/local), <strong>matriz de priorização de riscos em 4 níveis</strong> (do crítico imediato ao monitoramento) e a regra de ouro de proteção legal — <strong>termo de ciência assinado sempre que o cliente recusar um reparo de risco crítico!</strong></p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — A Assinatura Que Salva Sua Empresa de Um Processo Injusto</h4>
  <p>Você diagnosticou um disjuntor superaquecendo a 95 °C ou um compressor com acidez crítica no óleo, apresentou o orçamento e o cliente respondeu: <em>"Deixa rodar mais uns meses, agora não dá!"</em>. Perfeito — o equipamento é dele! Mas registre o risco claramente no relatório e <strong>colha a ciência formal (assinatura ou aceite por e-mail)</strong>! Se a máquina quebrar ou incendiar mês que vem, o seu laudo prova que você cumpriu 100% do seu dever técnico.</p>
</div>`,
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<ol>
  <li>Abra todo relatório executivo com um <strong>Resumo Gerencial de 1 página</strong> (saúde geral, economia gerada, riscos críticos e plano de ação) antes dos anexos técnicos.</li>
  <li>Inclua fotos nítidas <strong>Antes × Depois com evidência EXIF</strong> e gráficos comparativos contra a baseline da máquina.</li>
  <li>Classifique pendências em <strong>4 níveis claros de prioridade</strong> e formalize sempre o registro de ciência quando o cliente optar por adiar correção crítica.</li>
</ol>
<blockquote>“Florence Nightingale no relatório: traduza física em impacto financeiro, prove com EXIF, priorize em 4 níveis e colha assinatura quando houver recusa de risco.”</blockquote>`,
  },

  'm08-02': {
    abertura: `
<h2>Guia de Bancada do Simon — Auditoria Energética: Onde o Cliente Paga Seu Honorário Com o Dinheiro Que Ia Pro Ralo!</h2>
<p>Em edifícios comerciais, hospitais e shoppings, o sistema HVAC responde facilmente por <strong>40% a 60% de toda a fatura de energia elétrica</strong>! Isso significa que dominar <strong>Auditoria Energética em HVAC</strong> é literalmente ter uma máquina de imprimir retorno financeiro real para o seu cliente — e prestígio imbatível para você!</p>
<p>Mas auditoria séria não é prometer "50% de economia" num PowerPoint mágico: é medir potência real em <strong>True RMS (kW, kVA, Fator de Potência, harmônicas)</strong>, atacar primeiro os <strong>desperdícios de custo quase zero</strong> (horários de programação errados, setpoints congelantes sem ocupação, dampers travados abertos, serpentinas sujas, simultaneidade de aquecimento e resfriamento brigando entre si!), respeitar o <strong>piso mínimo de rotação em VFDs</strong> (para não matar o resfriamento do motor nem derrubar o fluxo mínimo de água/óleo!) e provar a economia real com rigor metodológico (<strong>protocolo IPMVP proporcional</strong>)!</p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — A Mina de Ouro das Medidas de Baixo Custo</h4>
  <p>Antes de sugerir trocar um chiller de R$ 800 mil, olhe o que está rodando às 2h da manhã num prédio vazio! Já encontramos edifícios inteiros com bombas, fancoils e condensadoras ligados o fim de semana inteiro por um programador horário desconfigurado! Corrigir operação, setpoints, limpeza e balanceamento entrega Payback em semanas e cria confiança imediata para aprovar projetos maiores de retrofit!</p>
</div>`,
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<ol>
  <li>Meça sempre potência elétrica real com analisador/alicate <strong>True RMS</strong> cruzada com vazão térmica — nunca calcule kW só multiplicando Volts × Ampères sem Fator de Potência!</li>
  <li>Priorize em escada: <strong>(1) Custo zero / operacional</strong> → <strong>(2) Baixo custo / manutenção e ajustes</strong> → <strong>(3) Investimento de capital / retrofit VFD e equipamentos</strong>.</li>
  <li>Respeite limites físicos mínimos ao aplicar VFDs e valide o ganho financeiro real usando <strong>IPMVP</strong> proporcional ao tamanho do projeto!</li>
</ol>
<blockquote>“James Watt na auditoria: meça em True RMS, ataque desperdícios de baixo custo primeiro, respeite o piso de rotação do VFD e prove o ganho com IPMVP proporcional.”</blockquote>`,
  },

  'm08-03': {
    abertura: `
<h2>Guia de Bancada do Simon — O Grande Final: Transformando Suor Técnico em Empresa Previsível, Lucrativa e Saudável!</h2>
<p>Chegamos à última aula da Apostila 02 — e ela ataca a maior ferida escondida de 9 em cada 10 empresários excelentes de climatização: <strong>saber consertar qualquer máquina do mundo, trabalhar 12 horas por dia e no fim do mês não entender pra onde foi o dinheiro!</strong></p>
<p>Por que isso acontece? Porque muita gente confunde <strong>Markup com Margem Real</strong> (calculando errado e trabalhando quase no empate!), assina contratos genéricos sem <strong>escopo blindado</strong> (onde qualquer quebra antiga vira "tá no contrato, né?"), gasta antecipadamente o dinheiro recebido por contratos anuais sem respeitar a <strong>Receita Diferida</strong> e some do radar do cliente até o dia do reajuste! Aqui você fecha sua formação com chave de ouro: precificação cirúrgica pela <strong>Margem Bruta real</strong>, proteção de escopo, <strong>QBR (Revisão Trimestral de Negócios)</strong> para encantar a diretoria e governança financeira que faz sua empresa crescer sem sufoco!</p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — Markup de 50% NÃO é Margem de 50%!</h4>
  <p>Se um serviço custa R$ 500 e você soma 50% por cima (vende por R$ 750), o seu lucro de R$ 250 dividido pela venda de R$ 750 é apenas <strong>33,3% de margem</strong> — não 50%! Para ter <strong>50% de margem real</strong> sobre um custo de R$ 500, o preço de venda é <code>500 ÷ (1 - 0,50) = R$ 1.000</code>! Essa única fórmula no simulador desta aula já salvou dezenas de empresas de climatização da falência silenciosa!</p>
</div>`,
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<ol>
  <li>Precifique todo contrato PMOC pela <strong>Margem Real (<code>PV = Custo ÷ (1 - Margem)</code>)</strong> considerando horas técnicas, deslocamento, encargos, insumos e fator de complexidade real do parque!</li>
  <li>Deixe <strong>escopo, exclusões e SLA cristalinos</strong> em contrato (preventiva ≠ reforma de passivo herdado de instalação ruim!) e realize um levantamento de entrada (<em>onboarding</em>) antes de assumir ativos velhos.</li>
  <li>Apresente <strong>QBRs trimestrais</strong> mostrando economia de energia, disponibilidade e riscos prevenidos, e gerencie contratos anuais respeitando a contabilidade de <strong>Receita Diferida</strong>!</li>
</ol>
<blockquote>“Luca Pacioli na gestão de AVAC: precifique pela margem real, proteja o escopo, entregue acima do esperado com QBR e respeite a Receita Diferida.”</blockquote>`,
  },
};
