// src/data/apostilas/enriquecimentoInstalacao_p2.js
// Enriquecimento integral no Padrão Simon (detalhado, bem-humorado, sincero, prático,
// didático e filosófico) para as 10 aulas finais de Instalação HVAC (04-01 a 07-02).

export const ENRIQUECIMENTO_INSTALACAO_P2 = {
  '04-01': {
    abertura: `
<h2>Guia de Bancada do Simon — A Condensadora Não é Mais Um Motor Burro: é Um Computador de Potência!</h2>
<p>Durante trinta anos, ar-condicionado tinha um compressor liga-desliga, um capacitor, uma contatora e olhe lá — se a energia oscilasse um pouquinho ou faltasse aterramento, ele reclamava meio zumbindo e seguia rodando. <strong>Esqueça esse passado!</strong> Um equipamento Inverter ou VRF moderno é uma verdadeira <strong>subestação eletrônica com microprocessadores, retificadores trifásicos, banco de capacitores DC e IGBTs chaveando milhares de vezes por segundo</strong>!</p>
<p>Ligar uma central dessas em disjuntor mal dimensionado (ignorando MCA e MOP!), com desequilíbrio de tensão entre fases ou sem um aterramento decente (tensão Neutro–Terra flutuando alto!) é igual a ligar um servidor de banco num benjamim derretido. Nesta aula você domina a <strong>fundação elétrica limpa</strong> que impede placas caras de queimarem "do nada".</p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — O Teste de 10 Segundos Que Te Blinda Antes de Energizar</h4>
  <p>Antes de subir o disjuntor de qualquer condensadora nova, meça três coisas no quadro de entrada e anote no laudo: <strong>(1) Tensão entre fases (e desequilíbrio ≤ 2%)</strong>; <strong>(2) Tensão Fase–Terra</strong>; e <strong>(3) Tensão Neutro–Terra (N–PE)</strong>! Neutro–Terra alto denuncia aterramento podre ou neutro sobrecarregado — se você ligar a placa sem registrar isso antes, quando a placa queimar amanhã a culpa cai no seu colo!</p>
</div>`,
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<div class="infobox-dor">
  <h4>🔥 O "Defeito de Fábrica" Que Era 3% de Desequilíbrio de Tensão no Quadro do Prédio</h4>
  <p>Uma condensadora trifásica perdia a placa Inverter e disparava sobrecorrente todo verão. Bastou calcular o desequilíbrio entre as fases L1-L2, L2-L3 e L3-L1: apenas 3,2% de desequilíbrio na tensão gera um desequilíbrio brutal de corrente nos diodos da ponte retificadora e superaquece drasticamente o motor e os capacitores! Corrigir o balanceamento no quadro do cliente resolveu o "mistério" definitivamente.</p>
</div>
<ol>
  <li>Dimensione fiação e proteção rigorosamente pela placa de dados: <strong>MCA</strong> (bitola mínima dos cabos) e <strong>MOP / MOCP</strong> (disjuntor máximo permitido — nunca troque disjuntor que desarma por um maior no chute!).</li>
  <li>Valide simetria de tensão entre fases (<strong>desequilíbrio ≤ 2%</strong>) e integridade real do aterramento (<strong>N–PE baixo e contínuo</strong>).</li>
  <li>Instale DPS adequado e garanta caminhos limpos para drenar correntes parasitas de alta frequência geradas pelos inversores.</li>
</ol>
<blockquote>“Nikola Tesla no quadro: eletrônica moderna exige fundação elétrica limpa — meça N-PE e simetria antes de energizar.”</blockquote>`,
  },

  '04-02': {
    abertura: `
<h2>Guia de Bancada do Simon — Os Últimos Cinco Milímetros Que Incendeiam Painéis!</h2>
<p>Pense na ironia trágica de milhares de obras pelo Brasil: o cliente gasta fortunas em cabos antichama de primeira linha, disjuntores importados e máquinas Inverter de última geração — e na hora de conectar os últimos <strong>5 milímetros</strong> do cabo flexível (<em>stranded</em>) no borne, o instalador decapa o fio, enrola no dedo, enfia os fiapinhos soltos debaixo do parafuso da borneira e dá um apertão!</p>
<p>O que acontece ali embaixo do parafuso? O esmagamento espalha e corta os filamentos externos (<em>bird-caging</em>), reduz a área real de contato, aumenta a resistência elétrica, aquece por <strong>Efeito Joule (<code>P = I² × R</code>)</strong>, oxida o cobre, aumenta ainda mais a resistência e vira uma bola de neve térmica que derrete bornes, solta micro-arcos, queima placas e incendeia quadros elétricos! E atenção ao outro mito perigoso: <strong>jamais estanhe (solde com estanho) ponta de fio flexível para prender em borne!</strong> O estanho sofre deformação plástica lenta (<em>cold flow / fluência</em>) sob pressão do parafuso e afrouxa sozinho meses depois!</p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — O Alicate Crimpador e os Terminais Pagam a Si Mesmos na Primeira Obra</h4>
  <p>Um terminal ilhós tubular (<em>ferrule</em>) ou forquilha/olhal crimpado com o alicate correto cria uma conexão hermética a gás (<em>gas-tight</em>) onde cobre se funde mecanicamente sem oxigênio interno e sem fiapo solto. Custa centavos por ponto e entrega um painel com visual de fábrica alemã que impressiona qualquer engenheiro fiscal!</p>
</div>`,
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<div class="infobox-dor">
  <h4>🔥 O Fiapo Solitário de Cobre Que Fechou Curto Entre Fases</h4>
  <p>Basta <strong>um único filamento rebelde</strong> escapando de um cabo flexível desencapado para encostar no borne vizinho e explodir uma placa ou fechar arco elétrico (<em>Arc Flash</em>) no momento em que o disjuntor sobe! Com terminal ilhós pré-isolado crimpado e teste do "puxão firme" (<em>tug test</em>) em cada ponta, esse risco cai literalmente para zero.</p>
</div>
<ol>
  <li><strong>PROIBIDO</strong> colocar cabo flexível desencapado nu direto sob parafuso de borne — e <strong>PROIBIDO</strong> estanhar ponta de cabo para borne!</li>
  <li>Escolha o terminal exato para cada borne: <strong>Ilhós (ferrule)</strong> em bornes tipo gaiola/túnel; <strong>Olhal ou Garfo/Forquilha</strong> em parafusos com placa de pressão.</li>
  <li>Execute sempre o <strong>tug test</strong> (puxão mecânico firme após crimpar) e confira o aperto final com chave calibrada (ou termovisor na inspeção pós-partida!).</li>
</ol>
<blockquote>“James Joule no painel: a segurança de quilômetros de fiação depende do capricho nos últimos cinco milímetros.”</blockquote>`,
  },

  '04-03': {
    abertura: `
<h2>Guia de Bancada do Simon — A Rede de Dados Que Não Aceita "Jeitinho de Elétrica Predial"</h2>
<p>Aqui está uma das verdades mais sinceras do mundo Inverter e VRF: o eletricista predial ótimo em tomadas e iluminação quase sempre erra quando passa cabo de comunicação de dados de ar-condicionado — porque na cabeça dele "é só levar o sinal de qualquer jeito que chega"! Em redes seriais diferenciais <strong>RS-485</strong> conversando entre placa externa, compressores e dezenas de evaporadoras, esse "qualquer jeito" cria o pesadelo número 1 da assistência técnica: <strong>erros de comunicação fantasmas que aparecem e somem sozinhos!</strong></p>
<p>Nesta aula você mergulha fundo na física da camada <strong>RS-485</strong>, entende por que <strong>par trançado blindado (STP)</strong> cancela ruído por indução de Faraday, por que a topologia <strong>Daisy-Chain</strong> é lei física, por que aterrar a malha nos dois lados cria o famoso <strong>Loop de Terra (Efeito Antena)</strong> e como as filosofias das grandes fabricantes (como Daikin e Mitsubishi) diferenciam blindagem e imunidade a ruído.</p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — Por Que o Par Trançado Funciona Como Mágica?</h4>
  <p>Como o RS-485 lê a <em>diferença</em> de tensão entre os dois fios do par (Data+ e Data−), quando os fios são <strong>trançados</strong>, qualquer interferência eletromagnética de um inversor ou cabo de força atinge os dois fios com a mesma intensidade e na mesma hora — e ao subtrair um do outro, o ruído se cancela automaticamente! Cabo paralelo reto (tipo fio paralelo de som ou PP comum) joga essa física inteira no lixo!</p>
</div>`,
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<div class="infobox-dor">
  <h4>🔥 O Cabo de Comunicação "Economizado" Dentro da Eletrocalha de 380V</h4>
  <p>Passaram 60 metros de cabo de comunicação paralelo e colado nos alimentadores de força de três condensadoras dentro da mesma eletrocalha sem divisória metálica aterrada. Toda vez que os compressores passavam de 70 Hz, o ruído de alta frequência derrubava os pacotes seriais e congelava as evaporadoras do andar! Afastar fisicamente os eletrodutos e usar par trançado blindado com drenagem em ponto único acabou com as quedas na hora.</p>
</div>
<ol>
  <li>Use sempre o cabo especificado pelo fabricante (<strong>Par Trançado Blindado — STP</strong> onde exigido) e jamais improvise com cabo paralelo comum ou cabo de alarme sem especificação.</li>
  <li>Respeite topologia <strong>Daisy-Chain linear</strong> (zero derivações em estrela/T) e terminação correta quando requerida pela arquitetura OEM.</li>
  <li>Drene a malha de blindagem em <strong>um único ponto de terra</strong> (conforme manual do fabricante — nunca crie loop de terra aterrando nas duas pontas!) e mantenha afastamento dos cabos de potência.</li>
</ol>
<blockquote>“Michael Faraday na rede VRF: a blindagem só protege quando respeita o Daisy-Chain e drena o ruído por um único ponto de terra.”</blockquote>`,
  },

  '05-01': {
    abertura: `
<h2>Guia de Bancada do Simon — Alto Padrão é Invisível, Silencioso e Cirúrgico no Entreforro</h2>
<p>Qual é o maior elogio que um cliente de alto padrão pode fazer à sua instalação de Cassete 4 vias ou Dutado Embutido? <strong>Esquecer que o ar-condicionado existe!</strong> Sem vento gelado batendo direto na nuca de quem trabalha na mesa, sem zumbido vibrando no gesso acartonado, sem cheiro de mofo vindo do entreforro e sem gota de condensado manchando a pintura nova.</p>
<p>Nesta aula você descobre os segredos de engenharia escondidos acima do forro: o <strong>Efeito Coanda</strong> que faz o ar deslizar colado no teto nos Cassetes de 4 vias, o nivelamento dinâmico da bandeja e da bomba de condensado, a importância vital dos <strong>conectores flexíveis de lona (canvas)</strong> contra ruído estrutural nos dutados e por que <strong>usar o entreforro aberto como plenum de retorno (sem duto de retorno vedado!) é uma bomba sanitária e energética</strong>!</p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — Por Que Nunca Fazer Retorno Pelo Entreforro Aberto?</h4>
  <p>Já subiu no entreforro de um escritório comercial? Lá em cima tem poeira de cimento, lã de vidro solta, laje quente a 40 °C, fiação empoeirada e até cheiro vindo de banheiros vizinhos! Puxar ar de retorno aberto direto desse entreforro joga calor extra na serpentina (matando a capacidade frigorífica!), entope o filtro em semanas e sopra particulado direto no pulmão dos ocupantes. Retorno de alto padrão é <strong>duto fechado, isolado e estanque</strong>!</p>
</div>`,
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<div class="infobox-dor">
  <h4>🔥 O Dutado de Luxo Que Parecia Uma Turbina de Avião no Quarto</h4>
  <p>Na pressa, conectaram o colarinho metálico do duto de chapa diretamente na boca da evaporadora dutada sem o <strong>conector flexível (canvas)</strong> e esqueceram de balancear a velocidade do ar nas grelhas lineares. A vibração do ventilador ecoava pelos dutos rígidos no quarto inteiro! Instalar lona flexível nas entradas/saídas, coxins antivibração nos tirantes e respeitar velocidades acústicas nos dutos transformou a suíte num silêncio de biblioteca.</p>
</div>
<ol>
  <li>Em <strong>Cassetes 4 vias</strong>, posicione longe de obstáculos no teto para preservar o <strong>Efeito Coanda</strong> e nivele com nível a laser/bolha para a bomba de condensado e a boia trabalharem impecavelmente.</li>
  <li>Em <strong>Dutados Embutidos</strong>, exija <strong>conectores flexíveis (canvas)</strong> no insuflamento e retorno, coxins antivibração nos tirantes, alçapão generoso de visita e <strong>duto de retorno fechado</strong> (nunca plenum sujo de entreforro!).</li>
  <li>Valide pressão estática real e vazão de ar nas grelhas no comissionamento — conforto se prova no anemômetro e no decibelímetro!</li>
</ol>
<blockquote>“Henri Coanda no entreforro: a melhor climatização comercial é a que ninguém vê, ninguém ouve e todo mundo sente.”</blockquote>`,
  },

  '05-02': {
    abertura: `
<h2>Guia de Bancada do Simon — VRF Não Perdoa "Olhômetro": Cada Grau e Cada Milímetro Cobram Juros!</h2>
<p>Se um split residencial de 12.000 BTU/h é uma bicicleta (que perdoa quase qualquer ajuste meio torto), um sistema <strong>VRF / VRV</strong> é um jato comercial: voa mais alto, economiza absurdamente mais energia e entrega precisão cirúrgica em dezenas de zonas — <strong>mas exige disciplina absoluta de montagem</strong>.</p>
<p>Aqui nesta aula você consolida as leis físicas que decidem se um VRF vai durar 20 anos ou queimar compressores em sequência: a dinâmica do transporte de óleo em carga parcial, o nivelamento rigoroso das <strong>Refnets</strong> (lembre sempre: algumas famílias toleram até ±15°, outras como Trane TVR Pro exigem ±10° — siga sempre o limite mais rigoroso do manual da máquina em obra!), o efeito dominó <strong>Flooding → Hunting → Queima</strong>, a <strong>Regra 20/40</strong> de trecho reto para fluxo laminar, os <strong>sifões de óleo em risers verticais</strong> e a arquitetura dos <strong>Branch Selector (BS) Boxes</strong> em sistemas de recuperação de calor simultânea!</p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — O Que é "Hunting" e Por Que Ele Destrói Uma Obra Inteira?</h4>
  <p>Quando você cola uma curva de 90° logo antes da Refnet ou inclina a derivação fora do nível, o refrigerante chega aos trancos (hora só líquido, hora só vapor!). A válvula de expansão eletrônica (EEV) enlouquece tentando compensar: abre toda quando vem vapor, fecha toda quando vem uma enxurrada de líquido — fica "caçando" (<em>hunting</em>) sem parar! Resultado: ruído de borbulhamento na sala, temperatura oscilando e risco permanente de retorno líquido ao compressor!</p>
</div>`,
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<div class="infobox-dor">
  <h4>🔥 A "Economia de 50 cm de Cobre" Antes da Refnet</h4>
  <p>Para caber num corredor apertado, o instalador soldou uma curva de 90° a apenas 5 cm da boca da primeira Refnet, violando a distância reta de estabilização do fluxo laminar. Metade do andar nunca atingiu o setpoint em dias quentes — e todas as peças eletrônicas estavam 100% boas! Respeitar trecho reto mínimo antes/entre derivações e conferir nível de bolha em cada Refnet antes de isolar salva a obra inteira.</p>
</div>
<ol>
  <li>Valide todo o projeto de tubulação contra os limites dimensionais do fabricante (comprimento total, distância ODU–IDU, após 1ª Refnet, desníveis).</li>
  <li>Garanta <strong>trecho reto laminar antes das Refnets</strong>, <strong>nivelamento com nível de bolha</strong> (dentro da tolerância exata do OEM) e <strong>sifões de óleo</strong> nos risers conforme especificado.</li>
  <li>Em sistemas de <strong>Recuperação de Calor (3 tubos / BS Boxes)</strong>, preveja sempre espaço de manutenção e acesso fácil para as caixas seletoras no entreforro!</li>
</ol>
<blockquote>“Daniel Bernoulli no VRF: cada grau de nível e cada milímetro reto decidem para onde vão o óleo e o conforto.”</blockquote>`,
  },

  '05-03': {
    abertura: `
<h2>Guia de Bancada do Simon — Abaixo de 0 °C, A Física Vira Outro Planeta!</h2>
<p>Se você acha que montar <strong>Câmara Fria</strong> (resfriados a 0 °C ou congelados a -18 °C / -25 °C) é apenas "montar umas paredes de isopor e pendurar um evaporador mais forte", prepare-se para uma aula que pode salvar seu cliente de perder cargas inteiras de alimentos ou ver o piso de concreto da fábrica <strong>estufar e rachar ao meio como um terremoto em câmera lenta!</strong></p>
<p>Abaixo de zero grau, o ar externo úmido tenta invadir a câmara fria com uma pressão de vapor colossal (por isso a <strong>barreira de vapor</strong> SEMPRE fica no <strong>lado quente</strong>!), a umidade congelando no solo embaixo da câmara cria o fenômeno destrutivo do <strong>Frost Heave</strong> (que literalmente levanta pilares e destrói o piso se não houver ventilação/aquecimento de subpiso!), a contração térmica do ar ao fechar a porta gera vácuo capaz de <strong>implodir os painéis</strong> sem <strong>Portas de Alívio Barométrico (PRVs)</strong>, e o compressor exige ajuste fino de <strong>Superaquecimento e Válvula MOP</strong> para não queimar no puxão inicial de carga quente!</p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — O Segredo do Lado Quente da Barreira de Vapor</h4>
  <p>Nunca erre isso na vida: a umidade sempre viaja do lado <strong>mais quente (maior pressão de vapor)</strong> para o lado <strong>mais frio (menor pressão de vapor)</strong>! Se você colocar a barreira de vapor do lado frio (por dentro da câmara), o vapor atravessa o isolante vindo de fora, bate na barreira gelada, congela lá dentro e destrói o painel isolante por dentro! Barreira de vapor intacta e selada vai sempre no <strong>lado quente (externo)</strong>!</p>
</div>`,
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<div class="infobox-dor">
  <h4>🔥 A Câmara Congelada Que Não Abria Mais a Porta — E Quase Implodiu o Teto!</h4>
  <p>Montaram uma câmara de -20 °C sem válvula/porta de alívio de pressão (PRV) — ou com a resistência da PRV desligada, congelando a portinhola fechada! Após um degelo, quando os evaporadores voltaram a gelar o ar quente dentro da câmara fechada, a pressão interna caiu bruscamente: ninguém conseguia abrir a porta pelo lado de fora e os painéis do teto começaram a envergar para dentro! Uma PRV aquecida bem dimensionada evita esse colapso estrutural.</p>
</div>
<ol>
  <li>Trate a câmara fria como um <strong>cofre térmico estanque</strong>: selagem impecável de painéis, cantos e passagens de tubos, com barreira de vapor contínua no lado quente.</li>
  <li>Em câmaras de congelados (&lt; 0 °C), exija sempre solução de <strong>proteção contra Frost Heave no subpiso</strong> (tubos ventilados, câmara de ar ou resistências de piso) e <strong>PRVs aquecidas</strong>!</li>
  <li>No comissionamento frigorífico, ajuste o superaquecimento real da TXV e utilize <strong>Válvula com MOP</strong> quando aplicável para proteger o motor do compressor durante pull-down e pós-degelo.</li>
</ol>
<blockquote>“Robert Boyle na câmara fria: abaixo de 0°C não existe detalhe pequeno — respeite a pressão, o lado quente e o subpiso.”</blockquote>`,
  },

  '05-04': {
    abertura: `
<h2>Guia de Bancada do Simon — Vácuo Não Acha Vazamento; Nitrogênio a Alta Pressão Sim!</h2>
<p>Aqui vai uma daquelas verdades que todo técnico precisa ouvir com clareza cristalina: <strong>testar vazamento "vendo se o vácuo segura" é uma das falácias mais perigosas da refrigeração!</strong> Por quê? Pense na física elementar: no vácuo perfeito, o diferencial de pressão entre a atmosfera externa (14,7 psia) e o interior do tubo (0 psia) é de no máximo <strong>14,7 psi</strong> — e pior, a pressão externa <em>empurra</em> micro-trincas, gaxetas e anéis O-ring no sentido de <strong>fechá-los momentaneamente</strong>! Quando você solta o R-410A ou R-32 a 400–600 psig trabalhando de dentro pra fora, aquela micro-fissura abre igual um sorriso e despeja toda a carga na atmosfera!</p>
<p>A regra do padrão <strong>"Vazamento Zero"</strong> é inegociável: <strong>Nitrogênio Seco pressurizado em 3 etapas</strong> até a pressão de projeto do fabricante (tipicamente 550–600 psig para R-410A/A2L ou conforme placa OEM) mantido por 24 horas com compensação pela <strong>Lei de Gay-Lussac</strong> prova estanqueidade; <strong>500 mícrons</strong> provam desidratação! Jamais troque um pelo outro!</p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — Por Que Subir a Pressão em 3 Degraus Salva Tempo e Gás</h4>
  <p>Quem joga 550 psi de uma pancada só numa tubulação recém-montada corre o risco de estourar uma porca mal apertada como um tiro — ou desperdiçar meio cilindro de nitrogênio seco se houver um furo bobo numa solda! Subir em 3 etapas (ex.: ~150 psi para achar macro-vazamentos audíveis/visíveis → ~300 psi para conferência com espuma/ultrassom → pressão nominal final de teste por 24h) é seguro, econômico e cirúrgico!</p>
</div>`,
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<div class="infobox-dor">
  <h4>🔥 O "Aprovado no Vácuo" Que Vazou 8 kg de R-410A em Três Semanas</h4>
  <p>A equipe pulou a pressurização com nitrogênio para ganhar tempo na sexta-feira e confiou apenas no "vácuo que não subiu em 15 minutos". Três semanas depois, sob 480 psig de descarga num dia quente de verão, uma micro-porosidade numa curva de difícil acesso abriu e esvaziou o sistema inteiro! Custo do retrabalho: recolhimento, localização, solda, novo vácuo, 8 kg de gás e cliente furioso.</p>
</div>
<ol>
  <li><strong>Pressurize sempre com Nitrogênio Seco</strong> (nunca oxigênio, nunca ar comprimido!) usando regulador de alta pressão calibrado, respeitando o limite máximo de teste indicado na etiqueta OEM.</li>
  <li>Execute a <strong>pressurização em 3 estágios</strong>, inspecione todas as juntas com solução detectora certificada (livre de amônia/cloro!) ou ultrassom e mantenha o patamar final por 24h com registro de temperatura ambiente (compensação térmica!).</li>
  <li>Só avance para o vácuo profundo quando a estanqueidade sob alta pressão estiver 100% comprovada e documentada!</li>
</ol>
<blockquote>“Gay-Lussac na cobertura: 550–600 PSIG por 24 horas provam estanqueidade; 500 mícrons desidratam — nunca confunda os dois.”</blockquote>`,
  },

  '06-01': {
    abertura: `
<h2>Guia de Bancada do Simon — A Física de Fazer a Água Ferver no Frio (Sem Estrangular a Bomba!)</h2>
<p>Quer ver um desperdício cômico de dinheiro em obra? Um técnico compra uma bomba de vácuo caríssima de 10 CFM... e conecta ela na máquina através de um manifold velho de 4 vias cheio de registros apertados, usando duas mangueiras fininhas de 1/4" de 2 metros de comprimento, <strong>sem tirar os núcleos das válvulas Schrader!</strong></p>
<p>Pela <strong>Lei de Hagen-Poiseuille</strong> (que você domina nesta aula!), a condutância de fluxo no vácuo varia com a <strong>quarta potência do diâmetro interno (<code>r⁴</code>)</strong>! Passar através de um núcleo Schrader minúsculo e de mangueiras de 1/4" estrangula aquela bomba milionária de 10 CFM até ela render menos de <strong>0,2 CFM efetivos</strong> — transformando um vácuo de 15 minutos numa agonia de 4 horas! Com <strong>extrator de núcleo sob carga (VCRT) + mangueira curta dedicada de vácuo 3/8" ou 1/2" + vacuômetro digital acoplado no ponto mais distante da bomba</strong>, você puxa vácuo cirúrgico na velocidade da luz!</p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — Onde Colocar o Vacuômetro Digital? NUNCA na Boca da Bomba!</h4>
  <p>Se você encaixa o vacuômetro digital bem na entrada da bomba de vácuo, você está medindo apenas o quão boa é a sua bomba — não o que está acontecendo lá dentro do sistema! A leitura verdadeira só acontece quando o vacuômetro está <strong>isolado da bomba (pelo registro do VCRT)</strong> lendo diretamente a pressão real da tubulação durante o <strong>Teste de Estagnação (Vacuum Decay Test)</strong>!</p>
</div>`,
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<div class="infobox-dor">
  <h4>🔥 O "Vácuo de 180 Mícrons" Que Virou 4.000 Mícrons em Dois Minutos</h4>
  <p>Com a bomba ligada puxando forte, o visor mostrava lindos 180 mícrons — o técnico tirou foto pro Instagram e já ia soltar o gás! Quando fechamos a válvula esfera isolando a bomba para o <em>Vacuum Decay Test</em>, a leitura disparou para 4.000 mícrons porque havia umidade presa num trecho baixo (e quase congelada por <em>flash freezing</em>!). Uma quebra de vácuo com nitrogênio seco (<strong>Triple Evacuation</strong>) resolveu a umidade e na segunda puxada o sistema estabilizou cravado abaixo de 500 mícrons com a bomba isolada!</p>
</div>
<ol>
  <li>Remova os núcleos Schrader com <strong>VCRT certificado para vácuo</strong> e utilize <strong>mangueiras dedicadas de grande diâmetro (3/8" ou 1/2")</strong>, sem passar por manifold restritivo!</li>
  <li>Se o sistema esteve aberto ou úmido, evite <em>flash freezing</em> executando <strong>Triple Evacuation</strong> com quebra controlada usando Nitrogênio Seco.</li>
  <li>Isole a bomba e execute o <strong>Vacuum Decay Test</strong>: só aprove quando a pressão permanecer <strong>estável abaixo de 500 mícrons</strong> (respeitando o critério de subida máxima do manual) — e troque o óleo da bomba regularmente!</li>
</ol>
<blockquote>“Evangelista Torricelli na bancada: relógio mede tempo, não desidratação — exija VCRT, 1/2&quot; e &lt; 500 mícrons isolado.”</blockquote>`,
  },

  '07-01': {
    abertura: `
<h2>Guia de Bancada do Simon — O Fim Oficial do Método "Lata de Cerveja Gelada"</h2>
<p>Quem já tem estrada no HVAC conhece o folclórico método <em>"Beer-Can Cold"</em>: o camarada bota a mão no tubo de sucção e se estiver geladinho igual lata de cerveja saindo do freezer, decreta que a carga de gás está pronta! Vamos falar com humor e total honestidade: <strong>a sua palma da mão não sabe o que é pressão de condensação, não sabe a carga de um sistema Inverter modulando a 45 Hz e não faz ideia se o compressor está a 2 °C de beber líquido!</strong></p>
<p>No <strong>Startup e Comissionamento de Precisão</strong> desta aula, você substitui o folclore por engenharia irrefutável: carga adicional calculada matematicamente pelo comprimento real de linha e <strong>pesada na balança digital</strong>, validação elétrica completa sob <strong>padrões NEMA MG-1</strong> (corrente por fase, desequilíbrio de tensão ≤ 2%, fator de potência) e comprovação real da capacidade frigorífica entregue via <strong>cálculo de Entalpia Split</strong>! Quem faz isso não "torce" pra máquina funcionar — <em>prova</em> que ela está entregando 100% do que o cliente comprou!</p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — Por Que a Baseline do Dia 1 Vale Ouro 3 Anos Depois?</h4>
  <p>Anotar no startup as correntes reais, pressões, SH, SC, ΔT de ar e tensões de fase cria a <strong>certidão de nascimento saudável da máquina</strong>. Três anos depois, numa preventiva, você compara a corrente e o ΔT atuais com os do Dia 1 e pega uma serpentina incrustada ou um desgaste de compressor muito antes do equipamento parar numa sexta-feira de 38 °C!</p>
</div>`,
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<div class="infobox-dor">
  <h4>🔥 O "Faltava Um Golinho de Gás" Num Inverter Que Já Estava Com Excesso!</h4>
  <p>Em compressores Inverter, quando a sala já está fresca, o compressor reduz a rotação — e a pressão de sucção sobe naturalmente! O instalador antigo olha o manômetro, vê a sucção mais alta do que num on/off, se confunde todo e acaba errando a carga completamente. Em Inverter e VRF, <strong>peso exato na balança digital + modo de teste/carga fixa do fabricante</strong> são obrigatórios!</p>
</div>
<ol>
  <li>Calcule a carga adicional pelo comprimento real de linha (tabela OEM em g/m) e injete <strong>100% na balança digital em fase líquida</strong> (nunca "no olho" ou "na mão"!).</li>
  <li>Estabeleça a <strong>Baseline Elétrica (NEMA MG-1)</strong>: tensão L1/L2/L3, desequilíbrio ≤ 2%, corrente em regime pleno e tensão N–PE.</li>
  <li>Comprove a entrega térmica medindo <strong>SH, SC, ΔT e Entalpia Split</strong> com a máquina estabilizada em regime nominal!</li>
</ol>
<blockquote>“Galileu no startup: aposente o chute da mão — pese a carga na balança e registre a baseline elétrica e térmica.”</blockquote>`,
  },

  '07-02': {
    abertura: `
<h2>Guia de Bancada do Simon — O Que Não Está Documentado em Dados Digitais, Nunca Aconteceu!</h2>
<p>Chegamos à grande final do curso de <strong>Instalação HVAC Elite</strong>! Até a Aula 07-01 você aprendeu a construir a melhor instalação técnica da sua cidade. Agora vem a peça que transforma <strong>excelência técnica em autoridade comercial, proteção jurídica e renda recorrente todo santo mês</strong>: a <strong>Rastreabilidade 100% Digital, o Handover Profissional e a Transição Natural para o Contrato PMOC (Lei Federal 13.589/2018)</strong>!</p>
<p>Pense com sinceridade de dono de negócio: por que tanta empresa técnica excelente sofre para cobrar o preço justo enquanto aventureiros ganham no menor preço? Porque no final da obra, tanto o profissional de elite quanto o aventureiro entregam "uma máquina soprando ar frio na parede" — o cliente leigo não enxerga os 320 mícrons do seu vácuo nem a sua purga de nitrogênio dentro do cobre! Quando você entrega um <strong>"Birth Certificate" (Laudo Digital de Entrega)</strong> com gráficos das Smart Probes, capturas do software OEM, fotos do vácuo/estanqueidade/balança e apresenta a obrigatoriedade legal do <strong>PMOC acima de 60.000 BTU/h (5 TR)</strong>, você deixa de ser "instalador de escada" e vira o <strong>engenheiro de confiança daquele empreendimento!</strong></p>
<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — A Melhor Hora de Fechar o Contrato PMOC é No Dia da Entrega!</h4>
  <p>Nunca espere a máquina sujar ou quebrar um ano depois para falar de manutenção preventiva! Na reunião de Handover, com o <em>Birth Certificate</em> digital na mão e o cliente encantado com o capricho da obra, você apresenta o plano PMOC mostrando como vai manter aqueles exatos números do Dia 1 preservados o ano inteiro (garantindo garantia de fábrica, economia na conta de luz e conformidade com a Lei 13.589/2018)!</p>
</div>`,
    fechamento: `
<h2>Síntese de Campo, Armadilhas Reais &amp; Filosofia</h2>
<div class="infobox-dor">
  <h4>🔥 A Disputa de Garantia Que Foi Vencida em 30 Segundos Pelo Dossiê Digital</h4>
  <p>Seis meses após a entrega de uma obra comercial, uma queda de fase severa na concessionária queimou a placa Inverter e o cliente tentou culpar a instalação. A empresa abriu o <strong>Birth Certificate Digital</strong> assinado no Handover: estavam lá o print do vácuo estável a 340 mícrons, a pressurização a 580 psi por 24h, a simetria de fases medida no Dia 1 e o log do software OEM. Em 30 segundos ficou provado que a instalação era impecável — o cliente acionou o ressarcimento da concessionária e renovou o contrato PMOC por mais 3 anos!</p>
</div>
<ol>
  <li>Integre <strong>Smart Probes sem fio + softwares de diagnóstico OEM</strong> para gerar gráficos e medições rastreáveis sem digitação manual sujeita a erro.</li>
  <li>Entregue em toda obra um <strong>Birth Certificate (Dossiê Digital de Handover)</strong> com estanqueidade, vácuo, carga pesada, baseline elétrica e térmica e assinaturas.</li>
  <li>Use o marco legal da <strong>Lei Federal 13.589/2018 (PMOC obrigatório acima de 60.000 BTU/h / 5 TR em ambientes de uso público e coletivo)</strong> para converter cada instalação em contrato recorrente de alto valor!</li>
</ol>
<blockquote>“Marco Aurélio na entrega: o que não está provado em dados digitais não aconteceu — assine com baseline e lidere com PMOC.”</blockquote>`,
  },
};
