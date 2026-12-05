// src/data/apostilas/apostilasTVRPro.js
// Apostilas integrais detalhadas, tabelas de referência e alertas de campo
// para as 8 aulas do curso "Instalação e Comissionamento TVR Pro DC Inverter".

export const APOSTILAS_TVR_PRO = {
  1: {
    conteudo_html: `
<h2>1. A Instalação "Zero-Defeitos" Começa Antes de Abrir a Caixa</h2>
<p>Vamos ser brutalmente sinceros: quase todo instalador acha que o jogo sério de um <strong>Trane TVR Pro DC Inverter</strong> só começa na hora da brasagem ou da elétrica. Mentira de canteiro! Um número assustador de equipamentos VRF perde a garantia — ou sofre danos internos que só aparecem seis meses depois — <strong>nos primeiros trinta minutos após o caminhão encostar na obra</strong>.</p>
<p>Içar uma condensadora de centenas de quilos com cinta improvisada, deitar a máquina na carroceria "só pra passar debaixo da viga", abrir a caixa elétrica sem esperar os capacitores descarregarem ou esquecer uma proteção plástica/papelão atrás do condensador são erros silenciosos que custam vidas, equipamentos novos e reputações construídas em anos. Esta aula estabelece os <strong>3 Pilares Inegociáveis da Chegada Perfeita</strong>.</p>

<h2>2. Pilar 1: Segurança Crítica — Riscos Silenciosos (Gás e Eletricidade)</h2>
<h3>2.1. O Perigo Invisível do Vazamento de R410A (Anoxia)</h3>
<p>Existe um mito perigoso repetido em obra: <em>"Ah, o R410A não é tóxico nem pega fogo, então tá tranquilo!"</em>. Cuidado redobrado: o fato de não ser tóxico não significa que ele seja inofensivo! O <strong>R410A é mais pesado que o ar atmosférico</strong>. Em um grande vazamento dentro de um subsolo, shaft fechado, casa de máquinas sem ventilação ou quarto pequeno, o gás se acumula silenciosamente rente ao piso e <strong>expulsa o oxigênio respirável de baixo para cima</strong>.</p>
<p>Como ele é praticamente inodoro, a pessoa pode sofrer <strong>asfixia (anoxia silenciosa)</strong> sem perceber até sentir tontura súbita. A regra de campo é imediata e absoluta: em qualquer suspeita de vazamento em ambiente confinado, <strong>evacue e promova ventilação forçada imediata</strong> antes de entrar para trabalhar — e jamais leve chama aberta (maçarico) para ambiente com concentração de refrigerante, pois a decomposição térmica gera gases altamente irritantes e tóxicos.</p>
<h3>2.2. Choque Elétrico no Barramento DC: A Regra dos 5 Minutos e &lt; 36V DC</h3>
<p>Desligou o disjuntor geral da condensadora? <strong>A placa Inverter continua letal!</strong> O banco de capacitores eletrolíticos do barramento DC armazena carga de altíssima tensão mesmo com a rede externa 100% seccionada. Por isso, o protocolo de sobrevivência tem duas travas obrigatórias que funcionam juntas:</p>
<ol>
  <li><strong>Aguarde exatos 5 minutos</strong> após o desligamento completo da energia principal antes de encostar em qualquer placa ou componente do quadro elétrico.</li>
  <li><strong>Prove com o multímetro:</strong> tempo sozinho não substitui instrumento — se um resistor de descarga da placa estiver aberto, o capacitor continua carregado! O contato físico só está liberado quando o multímetro (escala V DC) registrar <strong>tensão inferior a 36V DC</strong> no barramento.</li>
</ol>

<h2>3. Pilar 2: Içamento e Movimentação — Respeitando a Física da Gravidade</h2>
<p>Uma condensadora TVR Pro não é uma caixa de papelão com peso distribuído igualmente pelos quatro cantos. Dentro dela há compressores pesados de ferro fundido de um lado e serpentinas/chapas mais leves do outro — ou seja, o equipamento tem <strong>Centro de Gravidade (CG) assimétrico</strong>.</p>
<ul>
  <li><strong>100% Vertical e Frente Para Cima:</strong> a unidade deve permanecer em pé, na posição vertical, com a frente voltada corretamente durante <strong>100% do transporte e içamento</strong>. Deitar uma condensadora VRF faz o óleo lubrificante migrar para fora do cárter dos compressores e força os coxins internos de borracha projetados apenas para carga vertical.</li>
  <li><strong>Correias ≤ 20 mm e Calços Protetores Obrigatórios:</strong> use cintas/correias de içamento que respeitem o limite de largura (<strong>≤ 20 mm</strong> nos pontos de passagem especificados) e instale sempre <strong>calços protetores (madeira ou borracha rígida)</strong> nos cantos superiores e laterais da carenagem. Sem calços, o peso da própria máquina esmaga as aletas do condensador e entorta a estrutura no instante em que o guindaste tira o equipamento do chão.</li>
  <li><strong>Teste de Equilíbrio a 10 cm do Solo:</strong> erga primeiro apenas alguns centímetros, verifique se o CG está equilibrado e se não há torção nas cintas antes de subir 10 andares!</li>
</ul>

<h2>4. Pilar 3: Desembalagem e Remoção de Proteções — A Garantia Que Morre no Papelão</h2>
<p>Parece piada de oficina, mas acontece todo ano em obras reais: a equipe iça, posiciona, solda, faz vácuo, energiza... e esquece de tirar uma proteção de transporte escondida na traseira do equipamento!</p>
<ul>
  <li><strong>Remova as 4 porcas do suporte traseiro de madeira</strong> que travam o chassi ao palete de transporte (e qualquer calço interno de transporte especificado no chassi). Deixar travas de transporte no lugar transforma a máquina numa britadeira vibrando contra a laje do prédio.</li>
  <li><strong>Remova obrigatoriamente a placa de proteção do condensador</strong> antes do posicionamento definitivo contra a base! Com essa placa ainda instalada, o fluxo de ar através da serpentina fica bloqueado, a troca térmica entra em colapso imediato, a pressão e a temperatura disparam até destruir o compressor — e a fábrica <strong>anula imediatamente a garantia</strong> por erro básico de instalação.</li>
</ul>

<div class="infobox-dor">
  <h4>🔥 O Condensador Zero-Quilômetro Que Morreu Com a "Armadura" Nas Costas</h4>
  <p>Numa cobertura estreita, a equipe encostou a condensadora nova bem perto da mureta antes de dar a volta completa atrás dela. A placa traseira de proteção do condensador ficou ali, silenciosa e invisível no vão apertado. No dia da partida, o sistema disparou alta pressão repetidamente até o técnico apressado desconfiar de tudo — menos de olhar atrás da máquina com uma lanterna! Cinco segundos de inspeção 360° salvam um equipamento inteiro.</p>
</div>

<blockquote>
  “Isaac Newton no içamento: respeite o centro de gravidade, a descarga elétrica e o fluxo de ar antes mesmo de puxar um único metro de cobre.”
</blockquote>
`,
    tabelas_html: `
<h3>Tabela 1 — Protocolo Obrigatório de Chegada, Segurança e Içamento (TVR Pro)</h3>
<table>
  <thead>
    <tr>
      <th>Pilar</th>
      <th>Parâmetro / Regra Obrigatória</th>
      <th>Consequência de Ignorar</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Gás R410A em área fechada</strong></td>
      <td>Ventilação imediata (gás mais pesado que o ar)</td>
      <td>Acúmulo no piso e risco fatal de asfixia (anoxia)</td>
    </tr>
    <tr>
      <td><strong>Descarga do Quadro Elétrico</strong></td>
      <td>Aguardar <strong>5 minutos</strong> + medir <strong>&lt; 36V DC</strong> no multímetro</td>
      <td>Choque elétrico grave / fatal pelo banco de capacitores</td>
    </tr>
    <tr>
      <td><strong>Posição de Transporte</strong></td>
      <td><strong>Vertical 100% do tempo</strong>, respeitando CG assimétrico</td>
      <td>Tombamento no içamento e migração de óleo dos compressores</td>
    </tr>
    <tr>
      <td><strong>Cintas e Proteção de Quinas</strong></td>
      <td>Correias <strong>≤ 20 mm</strong> + calços protetores obrigatórios</td>
      <td>Aletas amassadas e deformação da carenagem/chassi</td>
    </tr>
    <tr>
      <td><strong>Desembalagem Final</strong></td>
      <td>Retirar <strong>4 porcas</strong> do suporte de madeira + <strong>placa de proteção do condensador</strong></td>
      <td>Vibração severa, sufocamento térmico, quebra do compressor e perda de garantia</td>
    </tr>
  </tbody>
</table>
`,
    infobox_campo: `
<div class="infobox-warning">
  <h3>⚠️ REGRA DE VIDA — 5 MINUTOS NO RELÓGIO + MENOS DE 36V DC NO MULTÍMETRO</h3>
  <p>Nunca confie apenas no disjuntor desligado e nunca confie apenas na contagem mental de tempo. Espere os <strong>5 minutos completos</strong> após desenergizar e confirme com as pontas do multímetro em escala DC que o barramento está <strong>abaixo de 36V DC</strong> antes de tocar em qualquer placa do TVR Pro.</p>
</div>
<div class="infobox-tip">
  <h3>💡 DICA DO SIMON — Foto 360° Antes de Encostar na Base</h3>
  <p>Antes de posicionar definitivamente a ODU sobre a base de concreto, dê uma volta completa ao redor da máquina filmando ou fotografando os 4 lados: confirme que a placa de proteção do condensador saiu, que as 4 porcas do palete foram retiradas e que nenhuma aleta sofreu amassamento no içamento.</p>
</div>
`,
  },

  2: {
    conteudo_html: `
<h2>1. A Força da Escala: Pensando Como Engenheiro de Sistemas Modulares</h2>
<p>Chegamos à arquitetura que transforma o <strong>TVR Pro DC Inverter</strong> no sonho dos projetistas de edifícios corporativos, hospitais, hotéis e centros comerciais. Em vez de pulverizar dezenas de condensadoras espalhadas pelas fachadas — cada uma com seu ponto elétrico, sua drenagem e sua dor de cabeça de manutenção —, o TVR Pro concentra a potência num único coração mecânico modular limpo e centralizado.</p>
<p>Mas escala gigante exige cabeça de engenheiro: você precisa dominar <strong>três bases simultâneas</strong> — a capacidade modular máxima, a matemática honesta da simultaneidade (130% vs. ≤ 100%) e a fundação civil que vai sustentar toneladas de vibração, chuva e vento pelos próximos 15 anos.</p>

<h2>2. Modularidade e Construção de Capacidades: Até 90 HP e 64 Internas</h2>
<p>A arquitetura modular do TVR Pro permite acoplar gabinetes de unidades externas em um único sistema frigorífico unificado, atingindo uma capacidade combinada de <strong>até 90 HP</strong>. E o mais impressionante do ponto de vista operacional: um único sistema modular consegue gerenciar simultaneamente <strong>até 64 unidades internas conectadas</strong>!</p>
<ul>
  <li><strong>Ganho real de área útil:</strong> reduz drasticamente o espaço ocupado em lajes técnicas e fachadas, liberando metros quadrados nobres do empreendimento.</li>
  <li><strong>Centralização da gestão térmica:</strong> andares inteiros de escritórios ou alas hospitalares passam a ser monitorados e comandados de forma unificada, reduzindo custos operacionais e facilitando o plano de manutenção (PMOC).</li>
</ul>

<h2>3. A Matemática da Simultaneidade: O Limite Inteligente de 130% (e Quando Ele é Proibido!)</h2>
<p>Aqui mora uma das perguntas mais lucrativas — e mais perigosas — do mercado VRF. Como um sistema de, digamos, 30 HP de condensadora pode atender 39 HP somados de unidades internas?</p>
<p>Pela <strong>taxa de simultaneidade (fator de diversidade)</strong>: em edifícios com zonas térmicas distintas (salas voltadas para o sol da manhã, outras para o sol da tarde, salas de reunião que alternam ocupação, quartos e salas sociais), raramente 100% das evaporadoras operam em carga máxima no mesmo segundo. Por isso, o TVR Pro permite dimensionar a soma das capacidades das unidades internas em <strong>até 130% da capacidade nominal combinada da unidade externa</strong> — entregando conforto excelente com investimento (CapEx) muito mais inteligente.</p>

<div class="infobox-dor">
  <h4>🔥 ALERTA CRÍTICO — Onde Usar 130% Vira Processo e Dor de Cabeça!</h4>
  <p>O limite de 130% é uma ferramenta de inteligência, <strong>não um truque mágico para baratear qualquer orçamento!</strong> Em ambientes de alta carga térmica constante, regiões de clima extremo ou locais onde todas as evaporadoras trabalham em potência máxima juntas (como <strong>data centers, salas de servidores, auditórios únicos ou linhas de processo</strong>), a regra muda radicalmente: a capacidade total das unidades internas deve ser obrigatoriamente <strong>≤ 100%</strong> da unidade externa. Quem aplica 130% num data center não economiza — assina um cheque de retrabalho no primeiro dia de calor!</p>
</div>

<h2>4. A Fundação Física e Proteção Climática (O Padrão de Ouro TVR Pro)</h2>
<p>De nada serve um projeto térmico brilhante se a condensadora for jogada direto no chão da laje, encurralada contra uma parede ou tremendo sobre piso torto. A fundação física do TVR Pro segue especificações rigorosas porque o equipamento precisa respirar livremente, drenar água de chuva/degelo e isolar vibração estrutural:</p>
<ul>
  <li><strong>Espaço Livre e Qualidade do Ar Local:</strong> garanta <strong>frente livre &gt; 1 m</strong> para acesso e dissipação térmica, mantenha a máquina longe de fontes de <strong>ondas eletromagnéticas intensas</strong> ou <strong>gases sulfurosos/corrosivos</strong> (que devoram serpentinas de cobre e alumínio em meses), e <strong>nunca direcione a entrada de ar frontal contra o vento predominante</strong> (vento batendo contra o ventilador estrangula a vazão ou gira a hélice ao contrário na partida!).</li>
  <li><strong>Base de Concreto ≥ 200 mm e 100% Plana:</strong> a altura mínima obrigatória de <strong>200 mm</strong> protege o chassi contra acúmulo de água de chuva/poças na laje e facilita o escoamento no degelo. A superfície precisa ser rigorosamente nivelada (100% plana) para distribuir o peso sem torcer a carcaça metálica.</li>
  <li><strong>Isolamento Antivibração + Parafusos M12 + Vala de Drenagem:</strong> instale manta/coxins de borracha espessa sob a base de contato para impedir que a vibração do compressor viaje pela laje de concreto até o teto do último andar (o clássico "zumbido fantasma" que tira o sono do morador da cobertura!), fixe com <strong>parafusos de ancoragem M12</strong> e construa uma <strong>vala perimetral de drenagem</strong> para conduzir água de condensação/degelo sem transformar a laje num espelho d'água.</li>
  <li><strong>Escudo Contra Elementos (Neve e Vento):</strong> em regiões sujeitas a ventos fortes ou neve, protetores e defletores são armaduras de sobrevivência — desde que dimensionados sem jamais estrangular o fluxo nominal de ar da condensadora.</li>
</ul>

<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — A Laje é Um Violão Gigante</h4>
  <p>O concreto armado transmite vibração melhor do que você imagina. Já vi condensadora sem borracha antivibração e sem base de 200 mm transformar a suíte de baixo numa caixa acústica de 60 Hz! Gastar meia hora fazendo base plana de 200 mm, borracha espessa, M12 e vala de drenagem te garante 15 anos de silêncio e paz.</p>
</div>

<blockquote>
  “Vitrúvio na cobertura: respeite a física do local (base 200mm, M12, borracha e fluxo de ar) e ajuste a simultaneidade à realidade térmica do prédio.”
</blockquote>
`,
    tabelas_html: `
<h3>Tabela 1 — Limites Arquiteturais e de Simultaneidade do TVR Pro</h3>
<table>
  <thead>
    <tr>
      <th>Parâmetro de Engenharia</th>
      <th>Valor / Limite Oficial</th>
      <th>Observação Crítica de Projeto</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Capacidade Máxima Modular (ODU)</strong></td>
      <td>Até <strong>90 HP</strong></td>
      <td>Combinação de módulos externos num único sistema frigorífico</td>
    </tr>
    <tr>
      <td><strong>Unidades Internas Conectadas (IDUs)</strong></td>
      <td>Até <strong>64 unidades</strong></td>
      <td>Gerenciamento térmico centralizado por sistema modular</td>
    </tr>
    <tr>
      <td><strong>Simultaneidade (Uso Diversificado)</strong></td>
      <td>Até <strong>130%</strong></td>
      <td>Escritórios multi-zona, hotéis, clínicas e residências</td>
    </tr>
    <tr>
      <td><strong>Simultaneidade (Carga Plena / Crítica)</strong></td>
      <td><strong>≤ 100%</strong> (obrigatório)</td>
      <td>Data centers, clima extremo ou uso simultâneo contínuo 100%</td>
    </tr>
  </tbody>
</table>

<h3>Tabela 2 — Especificações Obrigatórias da Fundação Física (ODU)</h3>
<table>
  <thead>
    <tr>
      <th>Elemento Construtivo</th>
      <th>Exigência Mínima</th>
      <th>Função Prática</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Altura da Base de Concreto</strong></td>
      <td><strong>≥ 200 mm</strong> (100% plana)</td>
      <td>Evita alagamento do chassi, facilita drenagem e impede torção estrutural</td>
    </tr>
    <tr>
      <td><strong>Fixação Mecânica</strong></td>
      <td>Parafusos de ancoragem <strong>M12</strong> + borracha espessa</td>
      <td>Estabilidade contra vento e isolamento acústico/vibracional da laje</td>
    </tr>
    <tr>
      <td><strong>Afastamento Frontal</strong></td>
      <td><strong>&gt; 1 m</strong> livre</td>
      <td>Manutenção segura e dissipação térmica sem recirculação</td>
    </tr>
    <tr>
      <td><strong>Drenagem & Ambiente</strong></td>
      <td>Vala perimetral + longe de EMI/gases sulfurosos</td>
      <td>Escoamento de água de degelo/chuva e proteção contra corrosão/interferência</td>
    </tr>
  </tbody>
</table>
`,
    infobox_campo: `
<div class="infobox-warning">
  <h3>⚠️ NUNCA SUPERESTIME A SIMULTANEIDADE EM CARGA CONSTANTE</h3>
  <p>Aplicar 130% em ambientes onde todas as evaporadoras rodam simultaneamente no máximo (data centers, salões únicos, regiões de calor extremo) fará o sistema operar no limite permanente sem atingir o setpoint. Nesses casos, projete obrigatoriamente em <strong>≤ 100%</strong>.</p>
</div>
<div class="infobox-tip">
  <h3>💡 DICA DO SIMON — Confira a Direção do Vento Predominante na Cobertura</h3>
  <p>Na visita pré-obra, pergunte de onde sopra o vento forte na laje. Posicione a entrada de ar da condensadora perpendicular ao vento dominante (ou use defletor aprovado sem restringir vazão) para evitar curto-circuito de ar quente e esforço anormal nos motores dos ventiladores.</p>
</div>
`,
  },

  3: {
    conteudo_html: `
<h2>1. A Rodovia de Cobre do Edifício: Geometria é Destino</h2>
<p>Um sistema <strong>TVR Pro</strong> pode ter o melhor compressor Inverter do mundo e a placa mais inteligente da fábrica — se a rede de tubulação de cobre desrespeitar a física da perda de carga, da gravidade ou da divisão bifásica, o prédio inteiro vira um pesadelo de salas que gelam demais de um lado e suam do outro.</p>
<p>Diferente de um split residencial de 5 metros de tubulação (onde quase qualquer curva "passa"), no VRF o fluido refrigerante e o óleo lubrificante viajam por centenas de metros e dezenas de andares. Dominar os <strong>3 Eixos da Tubulação TVR Pro</strong> é o que garante retorno de óleo perfeito e capacidade uniforme até na última evaporadora do último corredor.</p>

<h2>2. Eixo 1: Limites de Extensão e a Regra dos "Três Cadeados"</h2>
<p>Os números de alcance do TVR Pro impressionam — mas todo limite existe por uma razão física ligada à queda de pressão (perda de carga) e à quantidade total de óleo circulante:</p>
<ul>
  <li><strong>Tubulação Total Acumulada:</strong> até <strong>1.000 m</strong> somando toda a malha de cobre do sistema.</li>
  <li><strong>Distância Máxima da ODU à IDU Mais Distante:</strong> até <strong>175 m reais</strong> ou <strong>200 m equivalentes</strong> (lembre-se: cada curva de 90° e cada Refnet equivale a metros extras de tubo reto em atrito!).</li>
  <li><strong>Do Primeiro Refnet até a IDU Mais Distante (40 m → 90 m):</strong> por padrão de engenharia, o trecho entre a primeira derivação (Refnet) e a unidade interna mais afastada limita-se a <strong>40 m</strong>. Para estender esse alcance até <strong>90 m</strong>, não basta simplesmente "esticar o cano" — você precisa destravar a <strong>Regra dos Três Cadeados</strong> do manual (verificando desníveis permitidos, restrições de configuração e, crucialmente, aplicando o <strong>aumento de bitola — <em>size-up</em></strong> — no trecho especificado para compensar a perda de carga!).</li>
</ul>

<h2>3. Eixo 2: A Batalha Contra a Gravidade — Desníveis e Sifões de Óleo</h2>
<p>Subir líquido ou vapor contra a gravidade por 30 andares não é brincadeira! Repare primeiro em um detalhe que pega muita gente desprevenida nos projetos:</p>
<ul>
  <li><strong>ODU no Telhado (Acima das IDUs):</strong> desnível máximo permitido de <strong>90 m</strong>.</li>
  <li><strong>ODU no Térreo (Abaixo das IDUs):</strong> desnível máximo permitido de <strong>110 m</strong>! <em>(Atenção: sempre valide o manual específico da série, pois no TVR Pro esta diferenciação entre ODU acima = 90 m e ODU abaixo = 110 m é uma regra clássica cobrada em campo e prova!)</em>.</li>
</ul>
<h3>3.1. A Regra Vital dos Sifões de Óleo (A Cada 10 m Quando Desnível &gt; 20 m)</h3>
<p>Imagine a ODU lá no alto do telhado e as evaporadoras 30 metros abaixo. O gás refrigerante precisa subir toda essa coluna vertical carregando o óleo lubrificante nas costas. Quando a máquina entra em carga parcial (velocidade mais baixa), a gravidade puxa o óleo de volta para baixo! Se não houver pontos de apoio nessa subida, o óleo escorre de volta para o pé da prumada e o compressor lá em cima seca.</p>
<p><strong>Regra inegociável:</strong> quando a ODU está <strong>acima das unidades internas</strong> e o desnível vertical <strong>supera 20 m</strong>, é obrigatório instalar <strong>sifões de óleo a cada 10 m no tubo de gás principal</strong>. Cada sifão cria um pequeno estreitamento/bolsão onde o óleo acumula brevemente, reduz a seção de passagem do gás, acelera o fluxo local e "empurra" o óleo degrau por degrau até o topo do prédio — como uma escada hidráulica para a lubrificação!</p>

<h2>4. Eixo 3: A Física das Refnets e o Limite Angular de 10°</h2>
<p>Aqui está o erro nº 1 das equipes que vêm de obra hidráulica ou de instalação residencial sem treino de VRF: instalar a junta de derivação (<strong>Refnet / Y-branch</strong>) inclinada ou virada de lado "só pra caber no shaft".</p>
<p>Dentro da linha de líquido e da linha de gás (especialmente em escoamento bifásico com mistura de líquido e vapor), o líquido é muito mais denso que o vapor — a gravidade puxa o líquido para o fundo do tubo. Por isso, a Refnet deve ser instalada <strong>rigorosamente na horizontal</strong> (ou estritamente vertical quando permitido pelo manual), com um <strong>erro angular máximo de apenas 10°</strong> no plano horizontal!</p>

<div class="infobox-dor">
  <h4>🔥 As Salas do Lado Esquerdo Gelando e as do Direito Suando!</h4>
  <p>Inclinar uma Refnet 25° ou 30° no forro "porque tinha uma calha elétrica atrapalhando" parece inofensivo aos olhos. Na física do fluido, é desastre puro: a gravidade joga quase todo o refrigerante líquido para o ramal mais baixo (inundando aquelas evaporadoras) e manda quase só gás pobre para o ramal mais alto (deixando aquelas salas eternamente quentes e com ruído de borbulhamento na EEV!). Com nível de bolha na mão, manter <strong>≤ 10°</strong> leva 1 minuto e evita quebrar o forro inteiro depois.</p>
</div>

<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — Trecho Reto Antes da Refnet Também Salva!</h4>
  <p>Lembre-se da aerodinâmica do fluido: além de nivelar a Refnet dentro dos <strong>10°</strong>, evite colar uma curva de 90° imediatamente na boca de entrada da derivação. Dê trecho reto de acomodação (conforme o manual, tipicamente ≥ 500 mm) para o fluxo chegar alinhado e se dividir como gêmeos idênticos pelos dois braços do "Y".</p>
</div>

<blockquote>
  “Blaise Pascal no shaft: nivele toda Refnet dentro de 10°, faça o size-up acima de 40m e dê ao óleo seus degraus de retorno a cada 10m.”
</blockquote>
`,
    tabelas_html: `
<h3>Tabela 1 — Limites Geométricos Oficiais de Tubulação (TVR Pro)</h3>
<table>
  <thead>
    <tr>
      <th>Trecho / Parâmetro</th>
      <th>Limite Oficial</th>
      <th>Condição / Regra de Engenharia</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Tubulação Total do Sistema</strong></td>
      <td>Até <strong>1.000 m</strong></td>
      <td>Soma total da malha frigorífica</td>
    </tr>
    <tr>
      <td><strong>ODU até IDU Mais Distante</strong></td>
      <td><strong>175 m</strong> real / <strong>200 m</strong> equivalente</td>
      <td>Considerar perda equivalente de curvas e derivações</td>
    </tr>
    <tr>
      <td><strong>1º Refnet até IDU Mais Distante</strong></td>
      <td><strong>40 m</strong> padrão (até <strong>90 m</strong>)</td>
      <td>Para &gt; 40 m exige Regra dos "Três Cadeados" + aumento de bitola (<em>size-up</em>)</td>
    </tr>
    <tr>
      <td><strong>Desnível Máximo (ODU no Telhado)</strong></td>
      <td>Até <strong>90 m</strong></td>
      <td>ODU posicionada acima das unidades internas</td>
    </tr>
    <tr>
      <td><strong>Desnível Máximo (ODU no Térreo)</strong></td>
      <td>Até <strong>110 m</strong></td>
      <td>ODU posicionada abaixo das unidades internas</td>
    </tr>
    <tr>
      <td><strong>Sifões de Óleo no Tubo de Gás</strong></td>
      <td>A cada <strong>10 m</strong></td>
      <td>Obrigatório quando ODU está acima das IDUs e desnível <strong>&gt; 20 m</strong></td>
    </tr>
    <tr>
      <td><strong>Nivelamento das Refnets (Horizontal)</strong></td>
      <td>Erro angular máximo <strong>≤ 10°</strong></td>
      <td>Impede separação gravitacional de líquido e vapor entre ramais</td>
    </tr>
  </tbody>
</table>
`,
    infobox_campo: `
<div class="infobox-warning">
  <h3>⚠️ NÍVEL DE BOLHA NA REFNET É OBRIGATÓRIO — TOLERÂNCIA MÁXIMA DE 10°</h3>
  <p>Nunca instale uma junta de derivação (Refnet) "no olhômetro". Uma inclinação acima de 10° desequilibra o fluxo bifásico entre os ramais, causando falta de rendimento crônica em parte do prédio e excesso de líquido no outro lado — defeito caríssimo de corrigir depois que o forro de gesso fecha.</p>
</div>
<div class="infobox-tip">
  <h3>💡 DICA DO SIMON — Desenhe o Isométrico Antes de Cortar o Cobre</h3>
  <p>Faça o croqui isométrico com comprimentos reais, curvas, altura de desnível e posição de cada Refnet e sifão antes da montagem. Além de garantir o <em>size-up</em> onde passar de 40 m e os sifões a cada 10 m acima de 20 m de desnível, esse desenho será sua cola exata para calcular a carga adicional de R410A na Aula 05!</p>
</div>
`,
  },

  4: {
    conteudo_html: `
<h2>1. Tolerância Zero: Onde a Garantia é Selada ou Destruída no Canteiro</h2>
<p>Chegamos à fronteira mecânica onde não existe atualização de software que salve serviço mal-feito. Na instalação do <strong>TVR Pro DC Inverter</strong>, um erro de software se corrige em 30 segundos apertando um botão na placa; já uma solda sem nitrogênio, um fluxo químico proibido ou uma válvula de serviço espanada ficam escondidos dentro do cobre destruindo o sistema em câmera lenta até o dia em que a garantia é negada.</p>
<p>Aqui a palavra de ordem é <strong>precisão milimétrica</strong> em três frentes: ancoragem mecânica, brasagem com purga controlada de nitrogênio e respeito absoluto à química do óleo POE e ao torque das válvulas.</p>

<h2>2. O Alicerce e a Ancoragem Dinâmica: Base 200 mm e a Regra das "3 Roscas"</h2>
<p>Relembrando e aprofundando o alicerce da unidade externa (ODU): sobre a fundação sólida de concreto com no mínimo <strong>200 mm de altura</strong> e nivelamento impecável, a ancoragem mecânica precisa resistir tanto às rajadas de vento na cobertura quanto à micro-vibração contínua dos compressores ao longo de décadas.</p>
<ul>
  <li><strong>4 Parafusos de Expansão M12:</strong> o chassi deve ser ancorado com os quatro chumbadores M12 devidamente posicionados nos furos de base com amortecimento antivibração.</li>
  <li><strong>O Detalhe Cirúrgico das "3 Roscas Visíveis":</strong> após o aperto final da porca com arruela sobre o chassi, devem ficar <strong>exatamente 3 fios de rosca visíveis</strong> acima da porca. Por que essa exigência? Menos rosca indica engajamento insuficiente (risco real da porca soltar com a vibração contínua do equipamento); rosca excessiva exposta fora do padrão indica chumbador mal embutido ou altura errada comprometendo o torque de fixação.</li>
</ul>

<h2>3. O Inimigo Invisível no Maçarico: "Neve Negra" e Nitrogênio a 0,02–0,03 MPa</h2>
<p>Quando você aquece cobre acima de ~400 °C em presença de ar atmosférico (que tem ~21% de oxigênio), o oxigênio reage instantaneamente com o cobre aquecido e forma escamas pretas e quebradiças por dentro da parede do tubo: o temido <strong>óxido cúprico (CuO)</strong> — conhecido na bancada como <strong>"neve negra"</strong> ou carepa.</p>
<p>O problema é que o refrigerante R410A junto com o óleo sintético <strong>POE</strong> é um detergente natural poderoso! Nos primeiros dias de operação, ele arranca toda aquela carepa preta de dentro dos tubos e carrega direto para as telas microscópicas das Válvulas de Expansão Eletrônicas (EEVs), para os capilares de retorno de óleo e para os mancais do compressor Inverter!</p>
<h3>3.1. A Pressão Cirúrgica de Purga: 0,02 a 0,03 MPa (Nem Menos, Nem Mais!)</h3>
<p>A blindagem obrigatória é manter um <strong>fluxo contínuo e suave de Nitrogênio Seco</strong> dentro da tubulação durante toda a brasagem — e manter o fluxo até o cobre esfriar abaixo da temperatura de oxidação:</p>
<ul>
  <li><strong>Pressão exata de trabalho: 0,02 a 0,03 MPa</strong> (equivalente a ~0,2 a 0,3 bar / ~3 a 4 psi, um sopro bem suave sentido de leve na ponta dos dedos na extremidade aberta da linha!).</li>
  <li><strong>Se a pressão for baixa demais (&lt; 0,02 MPa):</strong> o ar ambiente entra por convecção e forma oxidação interna ("neve negra").</li>
  <li><strong>Se a pressão for alta demais (&gt; 0,03 MPa):</strong> o nitrogênio empurra a liga fundida para fora da junta, criando <strong>porosidade (furos microscópicos tipo queijo suíço)</strong> que vão vazar gás meses depois!</li>
</ul>

<div class="infobox-dor">
  <h4>🔥 A Válvula de Expansão Travada Pela "Neve Negra" de Uma Única Solda</h4>
  <p>Já pegamos obra onde 95% das soldas tinham sido feitas com nitrogênio — mas no último dia, o cilindro acabou faltando <em>só duas soldas</em> e o ajudante pensou "ah, duas solinhas não dá nada!". Pois deu: a carepa daquelas duas emendas viajou até a tela da EEV da sala de reuniões principal, entupiu o orifício e disparou alarme de descarga alta. Na refrigeração VRF, 98% bem-feito ainda é 100% comprometido!</p>
</div>

<h2>4. A Matriz Química (Proibido Cloro/Flúor!) e o Torque das Válvulas de Serviço</h2>
<h3>4.1. Liga BCUP (Cobre–Cobre): Fluxo é PROIBIDO!</h3>
<p>Atenção máxima a este alerta químico fatal: <strong>fluxos de solda à base de cloro ou flúor destroem quimicamente o óleo sintético POE do compressor</strong>, gerando ácidos corrosivos que atacam o verniz isolante do enrolamento elétrico do motor! Na brasagem de <strong>cobre com cobre utilizando liga fosfórica (BCUP / foscoper)</strong>, o próprio fósforo da vareta já atua como agente desoxidante autolimpante — portanto, <strong>o uso de fluxo é estritamente proibido</strong>! (Fluxo sem cloro/flúor, usado em película mínima na parte externa, reserva-se apenas a uniões cobre-latão ou cobre-aço quando necessário, cuidando rigorosamente para nunca escorrer para o interior do tubo).</p>
<h3>4.2. Válvula de Serviço e Matriz de Torque</h3>
<p>Na abertura das válvulas de serviço de gás e líquido na unidade externa, gire a chave sextavada suavemente <strong>até o fim do curso (batente traseiro) sem forçar excessivamente</strong> — forçar além do batente danifica o anel de retenção/vedação interna. E ao recolocar tampas e conexões flangeadas, aplique sempre o <strong>torquímetro calibrado seguindo a matriz de torque por diâmetro</strong> (e técnica de duas chaves / <em>double wrenching</em>): aperto no "braço forte" esmaga a sede de latão e cria vazamentos crônicos lentíssimos que ninguém acha fácil depois.</p>

<blockquote>
  “Lavoisier no maçarico: expulse o oxigênio com 0.02–0.03 MPa de N₂, proíba cloro/flúor perto do POE e sele cada válvula com torque calibrado.”
</blockquote>
`,
    tabelas_html: `
<h3>Tabela 1 — Padrões Críticos de Montagem Mecânica e Brasagem (TVR Pro)</h3>
<table>
  <thead>
    <tr>
      <th>Operação</th>
      <th>Especificação Obrigatória</th>
      <th>Risco Se Descumprido</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Fundação Civil</strong></td>
      <td>Base de concreto <strong>≥ 200 mm</strong>, 100% nivelada</td>
      <td>Torção do chassi, alagamento e vibração excessiva</td>
    </tr>
    <tr>
      <td><strong>Ancoragem Mecânica</strong></td>
      <td><strong>4 parafusos M12</strong> com exatamente <strong>3 roscas visíveis</strong></td>
      <td>Afrouxamento progressivo por vibração dinâmica</td>
    </tr>
    <tr>
      <td><strong>Purga de Nitrogênio na Brasagem</strong></td>
      <td>Fluxo contínuo entre <strong>0,02 e 0,03 MPa</strong></td>
      <td>&lt; 0,02 MPa = "neve negra" (óxido); &gt; 0,03 MPa = porosidade na solda</td>
    </tr>
    <tr>
      <td><strong>Solda Cobre–Cobre (Liga BCUP)</strong></td>
      <td><strong>PROIBIDO uso de fluxo</strong> (jamais cloro ou flúor)</td>
      <td>Destruição química imediata do óleo POE e acidificação do sistema</td>
    </tr>
    <tr>
      <td><strong>Válvulas de Serviço</strong></td>
      <td>Abrir até o fim do curso sem forçar + <strong>torquímetro</strong> nas conexões</td>
      <td>Vazamento crônico silencioso pela haste ou porca espanada</td>
    </tr>
  </tbody>
</table>
`,
    infobox_campo: `
<div class="infobox-warning">
  <h3>⚠️ VENENO PARA O COMPRESSOR — ZERO FLUXO NA SOLDA COBRE-COBRE COM BCUP!</h3>
  <p>Fluxos contendo compostos de cloro ou flúor reagem com o óleo POE e detonam a química interna do compressor. Na união cobre-cobre com liga BCUP, o fósforo da própria vareta faz o trabalho: <strong>não passe pasta/fluxo!</strong> E jamais faça uma única solda sem purga ativa de nitrogênio a <strong>0,02–0,03 MPa</strong>.</p>
</div>
<div class="infobox-tip">
  <h3>💡 DICA DO SIMON — O Teste do Sopro na Ponta do Cano</h3>
  <p>Regulou o regulador de N₂ para 0,02–0,03 MPa? Antes de acender o maçarico, encoste as costas da mão ou um pedacinho de fita fina na ponta de saída da tubulação para confirmar que há fluxo real atravessando a junta — e nunca vede 100% a saída! Se tampar a saída, a pressão sobe dentro do tubo e estoura a poça de solda derretida.</p>
</div>
`,
  },

  5: {
    conteudo_html: `
<h2>1. A Hora da Verdade: Transformando Cobre Morto em Sistema Termodinâmico</h2>
<p>Até a Aula 04 você construiu o corpo da obra: içou, ancorou, passou cobre, nivelou Refnets e brasou com nitrogênio. Agora chegamos ao <strong>Comissionamento Físico Nível Master</strong> — o momento exato em que você prova, com física e instrumentos, que aquela rede inteira está <strong>100% limpa, 100% estanque, 100% seca e com a massa exata de R410A</strong>.</p>
<p>Aqui não existe "dar uma agilizada na sexta-feira à tarde". Pular ou encurtar qualquer uma das <strong>4 Etapas Inflexíveis</strong> abaixo é plantar uma bomba-relógio silenciosa dentro do equipamento novo do cliente.</p>

<h2>2. Etapa 1: Limpeza da Rede Com Nitrogênio Seco ("Golpe de Aríete" a 0,5 MPa)</h2>
<p>Mesmo numa obra caprichada, pó de obra, gotículas de umidade atmosférica ou micro-partículas podem ter entrado durante o manuseio dos tubos. Antes de conectar definitivamente as unidades internas, é obrigatório executar o sopro de limpeza (<em>flushing</em>) utilizando <strong>estritamente Nitrogênio Seco</strong>:</p>
<ul>
  <li>Aplique o procedimento de <strong>"Golpe de Aríete" a 0,5 MPa</strong> (~5 bar / ~72 psi): tampe firmemente a extremidade aberta do tubo com a mão protegida (ou tampão de borracha adequado) deixando a pressão acumular até 0,5 MPa e solte subitamente para criar um pulso de alta velocidade que expulsa poeira e resíduos de dentro da linha. Repita linha por linha até o pano branco na saída voltar 100% limpo!</li>
  <li><strong>PROIBIÇÃO MORTAL:</strong> <strong>nunca utilize oxigênio nem ar comprimido</strong> para limpeza ou teste de pressão! Ar comprimido injeta água e óleo de compressor de oficina dentro do cobre; <strong>oxigênio em contato com traços de óleo sob pressão provoca explosão violenta e fatal!</strong></li>
</ul>

<h2>3. Etapa 2: A Escada Termodinâmica de Estanqueidade (Até 4,2 MPa por 24h)</h2>
<p>Testar estanqueidade em VRF de R410A jogando 100 psi por 15 minutos é brincadeira de criança — um micro-furo em solda só se revela de verdade sob alta pressão e tempo suficiente. Por isso, o protocolo TVR Pro sobe a pressão em <strong>escada controlada com Nitrogênio Seco</strong> (ex.: degraus progressivos de inspeção até atingir a pressão plena de teste):</p>
<ol>
  <li><strong>Degraus iniciais de segurança (ex.: 0,3 MPa → 1,5 MPa):</strong> permitem localizar grandes vazamentos (porca aberta, solda rasgada) com segurança e espuma detectora antes de colocar alta pressão na rede.</li>
  <li><strong>Patamar final: 4,2 MPa (≈ 609 psi) mantidos por 24 horas completas!</strong></li>
</ol>
<h3>3.1. A Compensação Térmica Obrigatória (Lei de Gay-Lussac na Prática!)</h3>
<p>Aqui está o erro clássico que faz técnico novato perder metade do dia procurando vazamento que não existe — ou aprovar um vazamento real achando que "foi o calor"! A pressão de um gás preso num tubo varia diretamente com a temperatura ambiente. Anote a regra prática oficial do TVR Pro:</p>
<div class="formula"><strong>ΔP ≈ 0,01 MPa para cada 1 °C de variação na temperatura ambiente</strong></div>
<p>Exemplo real de bancada: você pressurizou a rede a <strong>4,20 MPa</strong> às 15h com temperatura ambiente de <strong>30 °C</strong>. No dia seguinte às 7h da manhã, faz <strong>20 °C</strong> (caiu 10 °C!). O manômetro marca <strong>4,10 MPa</strong>. Vazou? <strong>NÃO!</strong> A queda de 10 °C explica exatamente <code>10 × 0,01 = 0,10 MPa</code>! Agora, se o dia seguinte estiver <strong>35 °C</strong> (subiu 5 °C, deveria marcar <strong>4,25 MPa</strong>) e o manômetro continuar cravado em <strong>4,20 MPa</strong>... parabéns, detetive: <strong>existe um micro-vazamento de 0,05 MPa escondido pela subida de temperatura!</strong></p>

<h2>4. Etapa 3: O Paradoxo do Vácuo (-0,1 MPa / -756 mmHg + 2h + Retenção)</h2>
<p>Muita gente acha que bomba de vácuo serve só para "chupar o ar". Isso é apenas metade da história! O objetivo mais nobre do vácuo profundo é <strong>desidratar a tubulação fazendo a água líquida ferver a frio (a 0 °C ou temperatura ambiente!)</strong> e evaporar completamente para fora do circuito. Sem desidratação profunda, a água reage com o óleo POE e o R410A, criando ácido que corrói o enrolamento do compressor!</p>
<ul>
  <li><strong>Alvo do Manual TVR Pro:</strong> atingir a pressão de vácuo de <strong>-0,1 MPa (-756 mmHg)</strong> — e sempre preferencialmente confirmando abaixo de 500 mícrons no vacuômetro digital — e <strong>manter a bomba operando por mais 2 horas</strong> após atingir o alvo para garantir remoção completa de umidade presa nas paredes e cantos da rede.</li>
  <li><strong>Equipamento Obrigatório — Bomba Com Válvula de Retenção (Check Valve):</strong> imagine que você está no meio de um vácuo de 3 horas numa rede de 400 metros e cai a energia da obra! Sem válvula de retenção na bomba, o vácuo da tubulação funciona como um canudinho gigante e <strong>suga todo o óleo mineral sujo da bomba de vácuo direto para dentro da sua rede de cobre nova!</strong> Bomba sem válvula de retenção não entra em obra VRF!</li>
</ul>

<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — A Queda de Energia Que Salvou a Obra</h4>
  <p>Numa sexta chuvosa, o transformador da rua piscou no meio do vácuo de um prédio de 6 andares. O cliente já entrou em pânico achando que ia perder o dia todo. Como estávamos com bomba de duplo estágio equipada com solenoide/válvula de retenção mecânica e registro de bloqueio, a linha fechou no instante zero: zero óleo contaminado, vácuo preservado e obra salva!</p>
</div>

<h2>5. Etapa 4: A Matemática Inflexível da Carga Adicional de R410A</h2>
<p>Terminou o vácuo e validou a estagnação? Chegou a hora da <strong>carga adicional de refrigerante</strong> — e esqueça de uma vez por todas aquela gambiarra antiga de "carregar olhando pressão no manifold"! Em sistemas VRF Inverter com dezenas de metros de tubulação e carga modulada, carregar por pressão é erro grave.</p>
<ul>
  <li><strong>Sempre em Fase Líquida (Cilindro de Ponta-Cabeça):</strong> o <strong>R410A</strong> é uma mistura de dois componentes (R-32 e R-125) com pontos de ebulição ligeiramente distintos. Carregar na fase vapor provoca fracionamento e altera a composição química da mistura! Sempre carregue em <strong>fase líquida</strong> (cilindro invertido ou com tubo pescador).</li>
  <li><strong>Cálculo Pela Volumetria da Linha de Líquido + Balança Digital:</strong> a carga adicional é calculada matematicamente somando o comprimento real de cada bitola da <strong>linha de líquido</strong> multiplicado pelo fator em kg/m da tabela do manual, e injetada com <strong>balança digital de precisão</strong> (com a máquina ainda em vácuo, aproveitando o diferencial de pressão, antes de abrir as válvulas da ODU).</li>
  <li><strong>Perigo do Excesso:</strong> colocar "um chorinho a mais pra garantir" eleva a pressão de descarga, mata a eficiência e pode provocar <strong>golpe de líquido</strong> destruindo o compressor!</li>
</ul>

<blockquote>
  “Boyle & Charles no comissionamento: limpe com N₂, compense a temperatura na estanqueidade, desidrate no vácuo com retenção e pese o R410A líquido.”
</blockquote>
`,
    tabelas_html: `
<h3>Tabela 1 — As 4 Etapas Inflexíveis do Comissionamento Físico (TVR Pro)</h3>
<table>
  <thead>
    <tr>
      <th>Etapa</th>
      <th>Parâmetro Oficial</th>
      <th>Instrumento / Requisito Crítico</th>
      <th>Erro Fatal Proibido</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>1. Limpeza (Flushing)</strong></td>
      <td>Golpe de Aríete a <strong>0,5 MPa</strong> com N₂ seco</td>
      <td>Cilindro de N₂ seco + regulador</td>
      <td>Usar oxigênio (risco de explosão!) ou ar comprimido</td>
    </tr>
    <tr>
      <td><strong>2. Estanqueidade</strong></td>
      <td>Escada até <strong>4,2 MPa por 24 horas</strong></td>
      <td>Compensar <strong>0,01 MPa / 1 °C</strong> + anotar hora e T_amb</td>
      <td>Ignorar variação térmica e aprovar micro-vazamento</td>
    </tr>
    <tr>
      <td><strong>3. Vácuo Profundo</strong></td>
      <td><strong>-0,1 MPa (-756 mmHg)</strong> + <strong>2h adicionais</strong></td>
      <td>Bomba com <strong>válvula de retenção</strong> + vacuômetro</td>
      <td>Bomba sem retenção (suga óleo na queda de energia)</td>
    </tr>
    <tr>
      <td><strong>4. Carga Adicional</strong></td>
      <td>R410A em <strong>fase líquida</strong> pela tabela da linha de líquido</td>
      <td><strong>Balança digital de precisão</strong> + cálculo isométrico</td>
      <td>Carregar "por pressão" ou em fase vapor</td>
    </tr>
  </tbody>
</table>
`,
    infobox_campo: `
<div class="infobox-warning">
  <h3>⚠️ NUNCA USE OXIGÊNIO OU AR COMPRIMIDO EM TUBULAÇÃO FRIGORÍFICA!</h3>
  <p>Oxigênio pressurizado em contato com micro-resíduos de óleo explode instantaneamente com força letal. Ar comprimido injeta água líquida e contaminantes impossíveis de remover sem retrabalho extremo. Na limpeza (0,5 MPa) e na estanqueidade (4,2 MPa), use <strong>100% Nitrogênio Seco</strong>.</p>
</div>
<div class="infobox-tip">
  <h3>💡 DICA DO SIMON — Fotografe o Manômetro Junto Com o Termômetro Ambiente</h3>
  <p>No início das 24 horas a 4,2 MPa e na leitura final do dia seguinte, tire uma foto mostrando o manômetro, o termômetro ambiente e o relógio no mesmo quadro. Se a temperatura caiu 6 °C, você comprova cientificamente ao cliente e à fábrica a compensação de 0,06 MPa — laudo à prova de qualquer contestação!</p>
</div>
`,
  },

  6: {
    conteudo_html: `
<h2>1. Dois Mundos Que Moram na Mesma Máquina — Mas São Inimigos Mortais</h2>
<p>Um sistema <strong>TVR Pro DC Inverter</strong> abriga duas redes elétricas totalmente diferentes dentro do mesmo edifício. O maior erro das obras prediais acontece quando o instalador trata as duas como se fossem "tudo fio elétrico igual" e enfia tudo dentro do mesmo eletroduto ou eletrocalha para economizar suporte!</p>
<ul>
  <li><strong>1. A Rede de Potência (O Músculo — 380–415V):</strong> carrega correntes altas e pulsos ruidosos de chaveamento dos compressores e ventiladores. Ela irradia campos eletromagnéticos intensos ao redor dos cabos.</li>
  <li><strong>2. A Rede de Comunicação (Os Nervos — P, Q, E e H1, H2, E):</strong> transporta pacotes seriais digitais delicadíssimos em baixa tensão. Qualquer ruído eletromagnético induzido corrompe os bits e faz o sistema disparar erros fantasmas intermitentes que deixam qualquer equipe maluca!</li>
</ul>

<h2>2. Zonas de Segurança e Isolamento EMI: A Regra dos &gt; 500 mm</h2>
<p>Lembra das leis do eletromagnetismo de Michael Faraday? Um cabo de potência passando corrente alternada cria um campo magnético ao seu redor; se um cabo de comunicação correr paralelo e colado nele, vira literalmente o secundário de um transformador e recebe tensão parasita (<strong>EMI — Interferência Eletromagnética</strong>)!</p>
<p>Para blindar o sistema nervoso do TVR Pro, o manual estabelece distâncias rígidas de separação física:</p>
<ul>
  <li>Para circuitos de potência com corrente entre <strong>&gt; 10A e &lt; 50A</strong>, é obrigatório manter afastamento mínimo <strong>maior que 500 mm</strong> entre cabos de força e cabos de comunicação (e eletrodutos metálicos dedicados/aterrados quando houver inevitável proximidade).</li>
  <li>Se um cabo de comunicação precisar cruzar um cabo de força na obra, faça o cruzamento sempre em <strong>ângulo reto (90°)</strong> — nunca correndo em paralelo lado a lado pelo corredor inteiro!</li>
</ul>

<h2>3. Topologia Obrigatória: Só Existe Daisy Chain (Em Cadeia)!</h2>
<p>Na elétrica de iluminação predial, você faz derivações em "T", estrela ou anel sem problema. Na rede serial RS-485 do TVR Pro, <strong>a única topologia aprovada é o Daisy Chain (Em Cadeia)</strong>: o cabo sai da condensadora mestre, entra na IDU 1, sai da IDU 1 para a IDU 2, da IDU 2 para a IDU 3, linearmente até a última evaporadora!</p>
<ul>
  <li><strong>Topologia em Estrela (Star) — PROIBIDA:</strong> vários cabos saindo juntos de uma caixa de derivação central para várias salas geram reflexões múltiplas de sinal que colidem entre si e derrubam a comunicação!</li>
  <li><strong>Topologia em Loop Fechado (Anel) — PROIBIDA:</strong> ligar a última evaporadora de volta na condensadora cria eco circular e destrói a integridade dos pacotes de dados!</li>
</ul>

<h2>4. Medula e Periféricos: H1-H2-E vs. P-Q-E (Não Misture os Bornes!)</h2>
<p>A comunicação do TVR Pro possui vias exclusivas e claramente separadas para evitar confusão de sinais:</p>
<ul>
  <li><strong>Bornes H1, H2, E:</strong> são exclusivos para a comunicação <strong>entre Unidades Externas (ODU ↔ ODU)</strong> quando há múltiplos módulos combinados (Mestre conversando com Escrava 1 e Escrava 2).</li>
  <li><strong>Bornes P, Q, E:</strong> são exclusivos para conectar a <strong>Unidade Externa Mestre às Unidades Internas (ODU Mestre ↔ IDUs)</strong> em cadeia Daisy Chain.</li>
</ul>

<h2>5. Proteção do Sinal: Cabo Blindado ≥ 0,75 mm², Limite 1.200 m e Resistor de 120 Ω</h2>
<ul>
  <li><strong>Cabo Obrigatório:</strong> cabo <strong>blindado de 3 vias</strong> com bitola mínima de <strong>0,75 mm²</strong> (com a malha de blindagem corretamente aterrada conforme o projeto, evitando loops de terra!).</li>
  <li><strong>Extensão Máxima da Rede:</strong> não ultrapassar <strong>1.200 metros</strong> totais de comprimento acumulado de cabeamento de comunicação.</li>
  <li><strong>O Resistor de Terminação de 120 Ohms (120 Ω):</strong> na <strong>última unidade interna da cadeia</strong> (entre P e Q), é obrigatória a instalação do resistor de <strong>120 Ω</strong>. Pense nele como uma parede acústica revestida de espuma no fim de um corredor: sem esse resistor, o sinal elétrico bate no final aberto do fio e volta em formato de "eco" (reflexão de onda), atropelando os novos pacotes e paralisando a rede!</li>
</ul>

<div class="infobox-dor">
  <h4>🔥 O ERRO FATAL QUE QUEIMA DEZOITO PLACAS EM UM SEGUNDO: 380V NO P-Q-E!</h4>
  <p>Parece impossível até acontecer na pressa de uma sexta-feira: um ajudante confunde os cabos na caixa de passagem ou erra a borneira e injeta <strong>380V de potência nos bornes de comunicação P-Q-E</strong>. No exato instante em que o disjuntor sobe, um estalo seco percorre toda a cadeia Daisy Chain e <strong>queima simultaneamente as placas eletrônicas de todas as unidades conectadas!</strong> Regra de ouro inegociável: identifique todos os cabos com anilhas nas duas pontas e <strong>confira com multímetro ANTES de energizar qualquer disjuntor!</strong></p>
</div>

<blockquote>
  “Michael Faraday no forro: separe potência e sinal (&gt; 500mm), use cabo blindado em Daisy-Chain, instale 120 Ohms na ponta e confira antes de ligar 380V.”
</blockquote>
`,
    tabelas_html: `
<h3>Tabela 1 — Especificações Obrigatórias do Sistema Nervoso (Elétrica & Comunicação TVR Pro)</h3>
<table>
  <thead>
    <tr>
      <th>Parâmetro</th>
      <th>Especificação Oficial</th>
      <th>Motivo Técnico</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Separação Força × Dados (&gt;10A a &lt;50A)</strong></td>
      <td>Distância física <strong>&gt; 500 mm</strong></td>
      <td>Evita ruído eletromagnético (EMI) e erros fantasmas intermitentes</td>
    </tr>
    <tr>
      <td><strong>Topologia da Rede</strong></td>
      <td>Exclusivamente <strong>Daisy Chain (Em Cadeia)</strong></td>
      <td>Estrela (Star) e Loop Fechado destroem integridade dos dados</td>
    </tr>
    <tr>
      <td><strong>Bornes ODU ↔ ODU</strong></td>
      <td><strong>H1, H2, E</strong></td>
      <td>Comunicação exclusiva entre condensadoras Mestre e Escravas</td>
    </tr>
    <tr>
      <td><strong>Bornes ODU Mestre ↔ IDUs</strong></td>
      <td><strong>P, Q, E</strong></td>
      <td>Barramento serial em cadeia para todas as evaporadoras</td>
    </tr>
    <tr>
      <td><strong>Cabo e Extensão Máxima</strong></td>
      <td>Blindado 3 vias <strong>≥ 0,75 mm²</strong> · Máx. <strong>1.200 m</strong></td>
      <td>Proteção contra interferência e baixa atenuação do sinal</td>
    </tr>
    <tr>
      <td><strong>Finalização de Linha</strong></td>
      <td><strong>Resistor de 120 Ω</strong> na última IDU</td>
      <td>Elimina reflexão ("eco") elétrica no final do barramento</td>
    </tr>
  </tbody>
</table>
`,
    infobox_campo: `
<div class="infobox-warning">
  <h3>⚠️ ERRO IRREVERSÍVEL — JAMAIS CONECTE 380V NOS BORNES P, Q, E OU H1, H2, E!</h3>
  <p>Antes de fechar o disjuntor principal de uma obra nova, faça a dupla conferência física e com multímetro em todas as borneiras de potência (380–415V) e de comunicação (P-Q-E / H1-H2-E). Um único cabo trocado incinera instantaneamente toda a cadeia de placas eletrônicas conectadas.</p>
</div>
<div class="infobox-tip">
  <h3>💡 DICA DO SIMON — Etiquete e Teste o Resistor de 120 Ω Antes de Subir o Disjuntor</h3>
  <p>Com tudo desligado e os cabos P-Q-E conectados (incluindo o resistor de 120 Ω na última unidade interna), meça a resistência entre P e Q na unidade externa mestre: uma rede saudável sem curtos nem fio partido apresenta impedância estável compatível com a terminação (tipicamente na casa de ~60 Ω quando há terminação nas duas pontas ou ~120 Ω conforme a arquitetura da placa), sem curto franco (0 Ω) nem circuito aberto (OL)!</p>
</div>
`,
  },

  7: {
    conteudo_html: `
<h2>1. Dando Vida à Máquina: Do Aglomerado de Peças ao Sistema Inteligente</h2>
<p>A tubulação foi testada a 4,2 MPa, o vácuo desidratou o cobre, a carga de R410A foi pesada na balança e a rede Daisy Chain P-Q-E está impecável. Ainda assim, neste exato momento, o <strong>Trane TVR Pro</strong> é apenas uma escultura cara de metal e fios esperando receber identidade, consciência da sua frota e autorização segura para decolar.</p>
<p>Nesta aula entramos na cabine de comando — a <strong>Placa Principal (Main Board)</strong> — e executamos o ritual pré-voo que impede uma partida apressada de destruir em 10 segundos um trabalho de semanas!</p>

<h2>2. Mapeando a Placa Principal (Main Board): Os 3 Setores de Comando</h2>
<p>Antes de abrir o painel (lembrando: <strong>apenas pessoal autorizado, com ferramentas isoladas e respeito à segurança elétrica!</strong>), organize a placa principal em três setores bem definidos:</p>
<ol>
  <li><strong>Setor de Identidade de Hardware:</strong> as chaves rotativas (encoders como <strong>ENC1</strong> e <strong>ENC3</strong>) e as chaves <strong>DIP switches (como S12)</strong>, que gravam fisicamente na placa quem aquela máquina é e quantas evaporadoras ela comanda.</li>
  <li><strong>Interface de Diagnóstico:</strong> os displays digitais <strong>DSP1 e DSP2</strong> — os olhos do técnico em tempo real.</li>
  <li><strong>Navegação de Software:</strong> os botões táteis <strong>SW3 a SW6</strong>, utilizados para percorrer menus de consulta de telemetria, verificação de sensores e testes operacionais.</li>
</ol>

<h2>3. Identidade e Frota: ENC1, S12 e ENC3</h2>
<p>Sem saber quem manda e quantas evaporadoras existem no prédio, o TVR Pro simplesmente <strong>se recusa a decolar</strong> — e faz muito bem, porque partir com contagem errada deixaria parte do prédio sem controle ou desbalancearia o cálculo de carga!</p>
<ul>
  <li><strong>Seletor ENC1 (Hierarquia das Condensadoras):</strong> define quem é o comandante do sistema modular:
    <ul>
      <li><code>0</code> = <strong>Unidade Mestre (Master)</strong> — a única onde se conecta a rede P-Q-E das internas e onde se configura a frota!</li>
      <li><code>1</code> e <code>2</code> = <strong>Unidades Escravas (Slaves)</strong> — trabalham sob as ordens da Mestre via barramento H1-H2-E.</li>
    </ul>
  </li>
  <li><strong>Chave S12 + Seletor ENC3 (Tamanho da Frota de IDUs):</strong> juntos, informam ao cérebro exatamente quantas unidades internas estão instaladas naquele sistema (suportando até o limite máximo de <strong>64 unidades internas</strong>). Se há 18 evaporadoras instaladas e você deixou configurado para 16, o sistema detecta a divergência e bloqueia a partida até a contagem bater perfeitamente!</li>
</ul>

<h2>4. Telemetria em Solo e em Voo: Lendo DSP1 e DSP2</h2>
<p>Os displays <strong>DSP1 e DSP2</strong> mudam de papel conforme o estado da máquina — saber ler o que eles estão mostrando evita sustos bobos:</p>
<ul>
  <li><strong>Em Standby (Em Solo):</strong> exibem o <strong>endereço da unidade externa</strong> e o <strong>número de evaporadoras ativas</strong> detectadas na rede. É a sua confirmação instantânea de que a contagem de S12 + ENC3 bateu 100% com a comunicação P-Q-E!</li>
  <li><strong>Em Operação Normal (Em Voo):</strong> transformam-se em <strong>tacômetros digitais</strong>, exibindo em tempo real a frequência de rotação dos compressores em <strong>Hz</strong>!</li>
</ul>

<h2>5. Checklist Pré-Voo e a Sagrada Regra das 12 Horas</h2>
<p>Antes de acionar o primeiro comando de resfriamento no controle remoto, três checagens absolutas separam a decolagem triunfal da tragédia mecânica:</p>
<ol>
  <li><strong>Teste de Isolação com Megômetro (500V DC):</strong> meça a resistência de isolação do circuito elétrico de potência em relação à terra (com componentes eletrônicos sensíveis protegidos conforme procedimento). A leitura deve atestar obrigatoriamente <strong>resistência superior a 2 MΩ</strong>!</li>
  <li><strong>Válvulas de Gás e Líquido 100% Abertas:</strong> confira pessoalmente! Partir compressor contra válvula fechada é erro de principiante que sai caríssimo.</li>
  <li><strong>A Regra de Ouro das 12 Horas (Aquecimento de Cárter):</strong> energize a alimentação geral do sistema obrigatoriamente <strong>12 horas antes da primeira partida!</strong> Por quê? Durante o transporte e após a carga de refrigerante, o R410A líquido adora se dissolver no óleo frio dentro do cárter do compressor. A resistência de cárter aquece o óleo durante essas 12 horas, <strong>evapora o refrigerante migrado</strong> e deixa apenas óleo puro pronto para lubrificar. Se você partir o compressor "a frio" sem essas 12 horas, o refrigerante ferve subitamente dentro do óleo, transforma o cárter em espuma (como abrir refrigerante chacoalhado!) e provoca <strong>golpe de líquido e falha grave de lubrificação logo nos primeiros segundos de vida!</strong></li>
</ol>

<div class="infobox-dor">
  <h4>🔥 A Partida Apressada Sem 12h de Cárter Que Espumou o Óleo Novo</h4>
  <p>O cliente pediu "só liga 5 minutinhos pra eu mostrar pro sócio que tá gelando!". O instalador cedeu à pressão sem aguardar o aquecimento de cárter. Na partida, o compressor roncou pesado, arrastou mistura líquido-óleo e perdeu a lubrificação no primeiro minuto. A frase mais sábia da obra é firme e elegante: <em>"A máquina já está energizada aquecendo o óleo; amanhã cedo após completar as 12 horas obrigatórias da fábrica fazemos a partida oficial com garantia 100% preservada!"</em>.</p>
</div>

<h2>6. Decolagem e Voo de Cruzeiro: O Amaciamento de 50 Horas</h2>
<p>Deu as 12 horas, tudo conferido, você ligou as evaporadoras: <strong>não se assuste com a rampa inicial!</strong> Ruídos repentinos de equalização e cliques secos das válvulas solenoides e EEVs na partida inicial são <strong>100% normais</strong>. Além disso, lembre-se de explicar ao cliente que o sistema precisa de um período de cerca de <strong>50 horas de amaciamento mecânico contínuo</strong> para atingir estabilidade termodinâmica máxima — sendo perfeitamente normal observar consumo elétrico um pouco maior durante essa janela inicial. Sucesso absoluto é ver a telemetria rodando lisa, estável e com <strong>zero códigos de erro</strong>!</p>

<blockquote>
  “Irmãos Wright no comissionamento: valide hardware, megômetro, válvulas e 12h de cárter em solo antes de liberar a decolagem do compressor.”
</blockquote>
`,
    tabelas_html: `
<h3>Tabela 1 — Mapa Rápido da Placa Principal (Main Board) do TVR Pro</h3>
<table>
  <thead>
    <tr>
      <th>Elemento na Placa</th>
      <th>Setor</th>
      <th>Função Prática no Comissionamento</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>ENC1</strong></td>
      <td>Hardware</td>
      <td>Define hierarquia da ODU: <strong>0 = Mestre</strong>; <strong>1 e 2 = Escravas</strong></td>
    </tr>
    <tr>
      <td><strong>S12 + ENC3</strong></td>
      <td>Hardware</td>
      <td>Define quantidade exata de IDUs conectadas (até <strong>64 unidades</strong>)</td>
    </tr>
    <tr>
      <td><strong>DSP1 e DSP2</strong></td>
      <td>Diagnóstico</td>
      <td>Standby: endereço ODU + IDUs ativas · Operação: rotação dos compressores (<strong>Hz</strong>)</td>
    </tr>
    <tr>
      <td><strong>SW3 a SW6</strong></td>
      <td>Navegação</td>
      <td>Botões de menu para leitura de parâmetros, sensores e rotinas de teste</td>
    </tr>
  </tbody>
</table>

<h3>Tabela 2 — Checklist Pré-Voo Obrigatório Antes do Start-Up</h3>
<table>
  <thead>
    <tr>
      <th>Verificação</th>
      <th>Critério de Aprovação</th>
      <th>Por Que Não Pode Pular</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Megômetro (500V DC)</strong></td>
      <td>Isolação <strong>&gt; 2 MΩ</strong></td>
      <td>Detecta fuga para terra ou umidade no isolamento antes de energizar potência</td>
    </tr>
    <tr>
      <td><strong>Válvulas de Serviço</strong></td>
      <td>Gás e líquido <strong>100% abertas</strong></td>
      <td>Impede bloqueio mecânico e disparo violento de alta pressão</td>
    </tr>
    <tr>
      <td><strong>Pré-aquecimento de Cárter</strong></td>
      <td>Alimentação geral ligada <strong>12 horas antes</strong></td>
      <td>Vaporiza R410A dissolvido no óleo e evita golpe de líquido/espuma</td>
    </tr>
    <tr>
      <td><strong>Amaciamento Inicial</strong></td>
      <td><strong>50 horas</strong> de estabilização mecânica</td>
      <td>Acomoda componentes móveis até atingir consumo e regime nominais</td>
    </tr>
  </tbody>
</table>
`,
    infobox_campo: `
<div class="infobox-warning">
  <h3>⚠️ REGRA INEGOCIÁVEL — 12 HORAS DE AQUECIMENTO DO CÁRTER ANTES DA PARTIDA!</h3>
  <p>Nunca ceda à pressa do cliente para "ligar só um pouquinho pra testar" sem cumprir as <strong>12 horas de energização prévia</strong> da resistência de cárter. Partir com refrigerante líquido diluído no óleo destrói a lubrificação do compressor novo antes mesmo da obra ser entregue.</p>
</div>
<div class="infobox-tip">
  <h3>💡 DICA DO SIMON — Alinhe Expectativa Sobre as 50 Horas Iniciais</h3>
  <p>Avise o gestor predial já na entrega técnica que estalos suaves de válvulas na rampa inicial são normais e que o medidor de energia só refletirá o consumo nominal definitivo após as <strong>50 horas iniciais de amaciamento</strong>. Transparência antecipada evita telefonema desconfiado no segundo dia!</p>
</div>
`,
  },

  8: {
    conteudo_html: `
<h2>1. Memória Falha; Checklist Blinda Sua Carreira</h2>
<p>Chegamos à grande síntese do treinamento <strong>TVR Pro DC Inverter</strong>. Até aqui você desmontou peça por peça toda a engenharia de campo desse gigante. E agora vem a lição mais madura de todas, aprendida tanto na cirurgia hospitalar quanto na aviação e na engenharia de climatização de elite: <strong>nenhum profissional, por mais experiente que seja, deve confiar apenas na própria memória em uma obra complexa</strong>.</p>
<p>Uma instalação impecável — daquelas que passam três verões seguidos sem um único chamado em garantia — não é sorte nem milagre. É disciplina repetível organizada em <strong>5 Leis Fundamentais</strong> conferidas com checklist na mão, instrumento calibrado e registro fotográfico de cada fase.</p>

<h2>2. Lei nº 1 — O Primeiro Contato (Recebimento, Segurança e Içamento)</h2>
<p>A integridade da máquina nasce na descarga do caminhão e no guindaste:</p>
<ul>
  <li>Inspeção visual completa na chegada e remoção obrigatória das <strong>4 porcas do palete</strong> e da <strong>placa de proteção do condensador</strong> antes do posicionamento final.</li>
  <li>Transporte e içamento <strong>100% na vertical</strong> respeitando o <strong>centro de gravidade (CG) assimétrico</strong>, com <strong>cintas ≤ 20 mm</strong> e <strong>calços protetores</strong> nas quinas.</li>
  <li>Segurança pessoal absoluta: ventilação imediata em caso de R410A em espaço fechado e aguardo obrigatório de <strong>5 minutos + confirmação &lt; 36V DC no multímetro</strong> antes de abrir a eletrônica.</li>
</ul>

<h2>3. Lei nº 2 — A Fundação do Sistema (Base, Tubulação e Brasagem)</h2>
<p>É o esqueleto físico e a rede sanguínea do edifício — uma vez fechado o forro, qualquer erro aqui custa dez vezes mais para consertar:</p>
<ul>
  <li>Base de concreto <strong>≥ 200 mm</strong>, 100% nivelada, com borracha antivibração, drenagem perimetral, espaço livre frontal <strong>&gt; 1 m</strong> e <strong>4 parafusos M12</strong> com <strong>3 roscas visíveis</strong>.</li>
  <li>Respeito aos limites de rede (até <strong>1.000 m</strong> total, <strong>175 m</strong> real / <strong>200 m</strong> equiv., desnível <strong>90 m / 110 m</strong>, <em>size-up</em> acima de 40 m e <strong>sifões de óleo a cada 10 m</strong> quando ODU acima e desnível &gt; 20 m).</li>
  <li><strong>Nivelamento rigoroso das conexões em Y (Refnets)</strong> na horizontal dentro do <strong>limite angular máximo de 10°</strong>.</li>
  <li><strong>Brasagem sempre sob fluxo contínuo de Nitrogênio Seco (0,02 a 0,03 MPa)</strong>, proibindo totalmente fluxo com cloro/flúor (e zero fluxo na solda cobre–cobre com liga BCUP) para evitar "neve negra" e acidificação do POE.</li>
</ul>

<h2>4. Lei nº 3 — Garantindo a Vedação (Limpeza, Estanqueidade e Vácuo)</h2>
<p>Nenhuma condensadora merece receber energia antes da rede provar que está limpa, hermética e seca:</p>
<ul>
  <li>Limpeza prévia com <strong>Nitrogênio Seco a 0,5 MPa</strong> ("Golpe de Aríete") — jamais oxigênio ou ar comprimido!</li>
  <li>Teste de estanqueidade em <strong>degraus rigorosos com N₂: 0,3 MPa → 1,5 MPa → 4,2 MPa (por 24h)</strong>, aplicando obrigatoriamente a <strong>compensação térmica de 0,01 MPa por 1 °C</strong>.</li>
  <li>Desidratação por vácuo atingindo <strong>-0,1 MPa (-756 mmHg)</strong> + <strong>2 horas adicionais de bomba</strong> equipada com <strong>válvula de retenção</strong>, validando estagnação sem subida de pressão.</li>
</ul>

<h2>5. Lei nº 4 — O Sistema Nervoso (Elétrica de Potência e Comunicação)</h2>
<p>Separar músculo de nervo garante rede silenciosa, estável e zero placa queimada:</p>
<ul>
  <li>Afastamento mínimo de <strong>&gt; 500 mm</strong> entre cabos de potência (380–415V, &gt;10A a &lt;50A) e cabos de comunicação.</li>
  <li>Cabo <strong>blindado de 3 vias (≥ 0,75 mm²)</strong> com limite de <strong>1.200 m</strong>, em topologia estritamente <strong>Daisy Chain</strong> (proibido estrela e loop fechado).</li>
  <li>Separação clara entre <strong>H1, H2, E</strong> (ODU–ODU) e <strong>P, Q, E</strong> (ODU Mestre–IDUs), <strong>resistor de 120 Ω</strong> instalado na última unidade interna e conferência dupla para garantir <strong>zero 380V em borne de comunicação</strong>.</li>
</ul>

<h2>6. Lei nº 5 — Comissionamento e Partida (Carga, Placa e Pré-Voo)</h2>
<p>A coroação de toda a obra — transformar projeto em conforto silencioso com garantia blindada:</p>
<ul>
  <li>Carga adicional de <strong>R410A exclusivamente em fase LÍQUIDA</strong> (cilindro de ponta-cabeça), calculada pela volumetria da linha de líquido e pesada na <strong>balança digital</strong>.</li>
  <li>Parametrização correta das chaves na placa principal: <strong>ENC1</strong> (Mestre 0 / Escravas 1 e 2) e <strong>S12 + ENC3</strong> (contagem exata da frota de IDUs até 64), confirmada nos displays <strong>DSP1/DSP2</strong>.</li>
  <li>Teste de isolação com <strong>megômetro 500V DC (&gt; 2 MΩ)</strong>, válvulas de serviço <strong>100% abertas</strong>, <strong>12 horas obrigatórias de aquecimento do cárter</strong> antes da partida e acompanhamento da estabilização inicial (<strong>50 horas</strong> de amaciamento) com laudo técnico assinado e entregue ao cliente.</li>
</ul>

<div class="infobox-cafe">
  <h4>☕ Papo de Bancada do Simon — O Legado de Quem Assina a Obra</h4>
  <p>Quando você cumpre as 5 Leis com checklist, foto e instrumento calibrado, acontece uma mágica silenciosa na sua empresa: o telefone para de tocar para apagar incêndio em garantia e começa a tocar por indicação de quem viu o padrão da sua entrega. Excelência técnica não custa tempo — ela devolve tempo, margem e sono tranquilo!</p>
</div>

<blockquote>
  “Atul Gawande no canteiro: não confie em memória heroica — execute as 5 Leis com checklist, foto e medida real em toda instalação.”
</blockquote>
`,
    tabelas_html: `
<h3>Tabela 1 — Checklist Mestre de Auditoria: As 5 Leis do TVR Pro</h3>
<table>
  <thead>
    <tr>
      <th>Lei / Fase</th>
      <th>Números-Chave de Aprovação</th>
      <th>Evidência Obrigatória Para o Dossiê da Obra</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Lei 1 — Recebimento & Içamento</strong></td>
      <td>Vertical 100% · Cintas ≤ 20 mm · 5 min + &lt; 36V DC</td>
      <td>Foto 360° sem placa do condensador e sem travas do palete</td>
    </tr>
    <tr>
      <td><strong>Lei 2 — Fundação, Rede & Brasagem</strong></td>
      <td>Base ≥ 200 mm · M12 (3 roscas) · Refnet ≤ 10° · N₂ 0,02–0,03 MPa</td>
      <td>Foto do nível de bolha na Refnet e do regulador de N₂ durante solda</td>
    </tr>
    <tr>
      <td><strong>Lei 3 — Limpeza, Estanqueidade & Vácuo</strong></td>
      <td>0,5 MPa N₂ · 0,3 / 1,5 / 4,2 MPa (24h) · -0,1 MPa (-756 mmHg) + 2h</td>
      <td>Foto do manômetro + termômetro (início/fim) e leitura do vácuo estável</td>
    </tr>
    <tr>
      <td><strong>Lei 4 — Elétrica & Comunicação</strong></td>
      <td>Afastamento &gt; 500 mm · Blindado ≥ 0,75 mm² · Daisy Chain · 120 Ω</td>
      <td>Registro fotográfico das borneiras P-Q-E / H1-H2-E e do resistor final</td>
    </tr>
    <tr>
      <td><strong>Lei 5 — Comissionamento & Start-Up</strong></td>
      <td>R410A líquido na balança · &gt; 2 MΩ · ENC1/S12/ENC3 · 12h cárter</td>
      <td>Planilha de carga adicional + fotos de DSP1/DSP2 em standby e operação</td>
    </tr>
  </tbody>
</table>
`,
    infobox_campo: `
<div class="infobox-warning">
  <h3>⚠️ UMA ÚNICA LEI QUEBRADA COMPROMETE AS OUTRAS QUATRO!</h3>
  <p>Um sistema VRF funciona como uma corrente de cinco elos: a resistência total da sua instalação é sempre igual à do elo mais fraco. Não adianta executar 4 fases com nota 10 e pular o vácuo ou as 12 horas de cárter na fase final.</p>
</div>
<div class="infobox-tip">
  <h3>💡 DICA DO SIMON — Transforme o Checklist das 5 Leis em Dossiê Comercial</h3>
  <p>Ao concluir o comissionamento, reúna as fotos das 5 fases (nível nas Refnets, teste 4,2 MPa, vácuo, balança de carga e displays DSP1/DSP2) em um PDF limpo de entrega técnica. Isso protege sua garantia juridicamente e impressiona arquitetos, engenheiros fiscais e clientes exigentes.</p>
</div>
`,
  },
};
