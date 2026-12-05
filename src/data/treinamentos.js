// src/data/treinamentos.js
import { APOSTILAS_SISTEMA_VRF } from './apostilas/apostilasSistemaVRF.js';
import { APOSTILAS_TVR_PRO } from './apostilas/apostilasTVRPro.js';

function formatarResumoVideoaulaHtml(descricao) {
  if (!descricao || typeof descricao !== 'string') return '';
  const paragrafos = descricao
    .split(/\r?\n/)
    .map((linha) => linha.trim())
    .filter(Boolean)
    .map((linha) => {
      const segura = linha
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
      return `<p>${segura}</p>`;
    })
    .join('\n');
  return `\n<h2>Resumo Oficial da Videoaula &amp; Escopo</h2>\n${paragrafos}\n`;
}

function anexarApostilas(aulas, mapaApostilas) {
  return aulas.map((aula) => {
    const extra = mapaApostilas[aula.id];
    if (!extra) return aula;
    return {
      ...aula,
      ...extra,
      conteudo_html: `${extra.conteudo_html.trim()}\n${formatarResumoVideoaulaHtml(aula.descricao)}`,
    };
  });
}

export const cursoVRF = {
  id: "sistemavrf",
  titulo: "Dominando o Sistema VRF (TVR Ultra)",
  descricao: "Treinamento técnico operacional avançado. Aprenda desde o reconhecimento em campo até a matemática da modularidade de sistemas complexos de climatização.",
  imagemDestaque: "/images/home-servicos-03.webp",
  aulas: anexarApostilas([
    {
      id: 1,
      titulo: "Aula 01 - Dominando o Trane TVR Ultra: Guia Visual de Identificação e Capacidades",
      descricao: `Inicie sua jornada para dominar o robusto sistema Trane TVR Ultra com este guia prático e visual. Ideal para profissionais de climatização, este vídeo descomplica os fundamentos do sistema diretamente do manual técnico.

Decodificando as Unidades Internas: Aprenda a bater o olho na planta e identificar equipamentos através dos códigos: W (Hi-Wall), C/B (Cassete), D/A (Duto), entre outros.

Capacidade em Foco: Entenda a força do sistema medido em Horse Power (HP), variando de unidades compactas de 0.6 HP até montagens gigantescas de 96 HP.

Unidades Externas: Uma dica de ouro para identificar a capacidade máxima das condensadoras apenas olhando para a quantidade de ventiladores.
O vídeo inclui ainda uma verificação rápida de conhecimento para fixar o aprendizado!`,
      slides: [
        "/images/academia/vrf/aula01/slide01.jpg",
        "/images/academia/vrf/aula01/slide02.jpg",
        "/images/academia/vrf/aula01/slide03.jpg",
        "/images/academia/vrf/aula01/slide04.jpg",
        "/images/academia/vrf/aula01/slide05.jpg",
        "/images/academia/vrf/aula01/slide06.jpg",
        "/images/academia/vrf/aula01/slide07.jpg",
        "/images/academia/vrf/aula01/slide08.jpg",
        "/images/academia/vrf/aula01/slide09.jpg",
        "/images/academia/vrf/aula01/slide10.jpg",
        "/images/academia/vrf/aula01/slide11.jpg",
        "/images/academia/vrf/aula01/slide12.jpg",
        "/images/academia/vrf/aula01/slide13.jpg"
      ],
      infografico: "/images/academia/vrf/aula01/infografico.jpg",
      linkVideo: "https://youtu.be/mYTZ-PXjzzs",
      linkPodcast: "https://youtu.be/vGMrd_0Emwo"
    },
    {
      id: 2,
      titulo: "Aula 02: Engenharia do TVR Ultra: Abrindo o Capô do Sistema VRF",
      descricao: `Vamos abrir o capô do sistema TVR Ultra e entender o porquê de cada decisão de projeto dessa máquina colossal. Neste vídeo, detalhamos os pilares fundamentais dessa tecnologia de refrigeração comercial:

O Dilema do Dimensionamento: Entenda como projetar para 100% do espaço quando nem tudo é usado ao mesmo tempo, otimizando custos e energia com o conceito de simultaneidade.

Escalando o Sistema: Veja como a modularidade permite agrupar gabinetes para atingir capacidades incríveis de até 96 HP, utilizando juntas em "Y" (Branch Joints) para uma distribuição aerodinâmica perfeita.

Anatomia da Unidade: Um raio-X dos componentes internos, destacando o coração do sistema: o compressor Inverter.

Guardiões do Compressor: Descubra como o Acumulador e o Separador de Óleo funcionam como verdadeiros coletes à prova de balas, evitando a destruição interna por entrada de líquidos e garantindo que o óleo não se perca pela tubulação.

Como a mecânica dos fluidos e a eletrônica trabalham juntas para criar essa maravilha da engenharia térmica.`,
      slides: [
        "/images/academia/vrf/aula02/slide01.jpg",
        "/images/academia/vrf/aula02/slide02.jpg",
        "/images/academia/vrf/aula02/slide03.jpg",
        "/images/academia/vrf/aula02/slide04.jpg",
        "/images/academia/vrf/aula02/slide05.jpg",
        "/images/academia/vrf/aula02/slide06.jpg",
        "/images/academia/vrf/aula02/slide07.jpg",
        "/images/academia/vrf/aula02/slide08.jpg",
        "/images/academia/vrf/aula02/slide09.jpg",
        "/images/academia/vrf/aula02/slide10.jpg",
        "/images/academia/vrf/aula02/slide11.jpg",
        "/images/academia/vrf/aula02/slide12.jpg",
        "/images/academia/vrf/aula02/slide13.jpg",
        "/images/academia/vrf/aula02/slide14.jpg",
        "/images/academia/vrf/aula02/slide15.jpg"
      ],
      infografico: "/images/academia/vrf/aula02/infografico.jpg",
      linkVideo: "https://youtu.be/7iglFH9SV5k",
      linkPodcast: "https://youtu.be/zhm54sYLRX0"
    },
    {
      id: 3,
      titulo: "Aula 03: Visão de Raio-X: Como Funciona o Coração Termodinâmico do TVR Ultra",
      descricao: `Hoje nós não vamos apenas olhar para a máquina... nós vamos ENTRAR nela! Embarque em uma jornada visual e imersiva pelas artérias de cobre do sistema TVR Ultra.

Vamos desvendar os segredos de operação dessa máquina:

Os Agentes de Trânsito: O funcionamento visual do separador de óleo, da válvula de 4 vias e das válvulas de expansão.

Jornadas Climáticas: O fluxo exato do modo de resfriamento e como o sistema inverte sua lógica no modo de aquecimento.

O Tsunami de Refrigerante: Como o sistema lava a tubulação para resgatar o óleo perdido e salvar o compressor.

O Preço da Falha: Imagens reais do que acontece quando o sistema sofre com a falta de lubrificação (virabrequins desgastados, mancais destruídos e filtros entupidos).

Entenda a física e a engenharia de proteção trabalhando juntas.`,
      slides: [
        "/images/academia/vrf/aula03/slide01.jpg",
        "/images/academia/vrf/aula03/slide02.jpg",
        "/images/academia/vrf/aula03/slide03.jpg",
        "/images/academia/vrf/aula03/slide04.jpg",
        "/images/academia/vrf/aula03/slide05.jpg",
        "/images/academia/vrf/aula03/slide06.jpg",
        "/images/academia/vrf/aula03/slide07.jpg",
        "/images/academia/vrf/aula03/slide08.jpg",
        "/images/academia/vrf/aula03/slide09.jpg",
        "/images/academia/vrf/aula03/slide10.jpg",
        "/images/academia/vrf/aula03/slide11.jpg",
        "/images/academia/vrf/aula03/slide12.jpg",
        "/images/academia/vrf/aula03/slide13.jpg"
      ],
      infografico: "/images/academia/vrf/aula03/infografico.jpg",
      linkVideo: "https://youtu.be/ekzLtgGkKI0",
      linkPodcast: "https://youtu.be/bYEonPOH0i8"
    },
    {
      id: 4,
      titulo: "Aula 04: A Mente do TVR Ultra: Decodificando a Inteligência do Sistema",
      descricao: `O que transforma uma pesada caixa de metal em um organismo inteligente e autossuficiente? Neste videocast, dissecamos a placa principal do TVR Ultra, que atua como o verdadeiro sistema nervoso central do equipamento. Você vai aprender sobre:

Rotinas de Saúde: Como a máquina realiza check-ups proativos para garantir o máximo de eficiência e longevidade.

Manutenção Autônoma: O ciclo de revezamento de trabalho entre os compressores e o descongelamento automático no inverno.

Escudos de Proteção: O que significam os gatilhos de segurança vitais, como os alertas de alta pressão (P1), febre na descarga do compressor (P4) e superaquecimento no trocador externo (P5).
Mais do que consertar falhas, entender esses alertas é aprender a dialogar com a lógica da máquina. Dê o play e eleve o seu nível de diagnóstico!`,
      slides: [
        "/images/academia/vrf/aula04/slide01.jpg",
        "/images/academia/vrf/aula04/slide02.jpg",
        "/images/academia/vrf/aula04/slide03.jpg",
        "/images/academia/vrf/aula04/slide04.jpg",
        "/images/academia/vrf/aula04/slide05.jpg",
        "/images/academia/vrf/aula04/slide06.jpg",
        "/images/academia/vrf/aula04/slide07.jpg",
        "/images/academia/vrf/aula04/slide08.jpg",
        "/images/academia/vrf/aula04/slide09.jpg",
        "/images/academia/vrf/aula04/slide10.jpg",
        "/images/academia/vrf/aula04/slide11.jpg",
        "/images/academia/vrf/aula04/slide12.jpg"
      ],
      infografico: "/images/academia/vrf/aula04/infografico.jpg",
      linkVideo: "https://youtu.be/CAzI0Egk-Fo",
      linkPodcast: "https://youtu.be/Fnrv2SVKcXk"
    },
    {
      id: 5,
      titulo: "Aula 05: Automação Predial na Prática: Configurando o Cérebro do TVR Ultra",
      descricao: `Dando continuidade à nossa jornada técnica, este episódio em formato visual revela o passo a passo de como "domar" o gigante. Exploramos a placa de circuito impresso (PCB) principal, mostrando como a navegação pelos botões físicos e chaves seletoras permite configurar a inteligência do sistema. Aprenda como o sistema resolve os famosos "conflitos de modo" (Erro E0) através de prioridades inteligentes, descubra o poder do "Modo VIP" e veja como os modos silenciosos automáticos garantem o conforto acústico durante a noite. Uma verdadeira aula magna sobre controle e automação!`,
      slides: [
        "/images/academia/vrf/aula05/slide01.jpg",
        "/images/academia/vrf/aula05/slide02.jpg",
        "/images/academia/vrf/aula05/slide03.jpg",
        "/images/academia/vrf/aula05/slide04.jpg",
        "/images/academia/vrf/aula05/slide05.jpg",
        "/images/academia/vrf/aula05/slide06.jpg",
        "/images/academia/vrf/aula05/slide07.jpg",
        "/images/academia/vrf/aula05/slide08.jpg",
        "/images/academia/vrf/aula05/slide09.jpg",
        "/images/academia/vrf/aula05/slide10.jpg",
        "/images/academia/vrf/aula05/slide11.jpg",
        "/images/academia/vrf/aula05/slide12.jpg"
      ],
      infografico: "/images/academia/vrf/aula05/infografico.jpg",
      linkVideo: "https://youtu.be/QIODKFPf9HE",
      linkPodcast: "https://youtu.be/ewe992w9kls"
    },
    {
      id: 6,
      titulo: "Aula 06: O Cérebro do TVR Ultra: Desvendando a Inteligência do Sistema VRF",
      descricao: `Exploramos a inteligência por trás do sistema de climatização VRF TVR Ultra. Vamos além da mecânica e termodinâmica para mergulhar no cérebro eletrônico que comanda toda a operação. Você aprenderá a visualizar o sistema como um corpo completo, com seu próprio sistema nervoso, e entenderá como a Placa de Circuito Impresso Principal (PCB) toma decisões cruciais. Descubra como a comunicação entre a PCB e os componentes como compressores e válvulas garante o funcionamento eficiente e seguro do equipamento.`,
      slides: [
        "/images/academia/vrf/aula06/slide01.jpg",
        "/images/academia/vrf/aula06/slide02.jpg",
        "/images/academia/vrf/aula06/slide03.jpg",
        "/images/academia/vrf/aula06/slide04.jpg",
        "/images/academia/vrf/aula06/slide05.jpg",
        "/images/academia/vrf/aula06/slide06.jpg",
        "/images/academia/vrf/aula06/slide07.jpg",
        "/images/academia/vrf/aula06/slide08.jpg",
        "/images/academia/vrf/aula06/slide09.jpg",
        "/images/academia/vrf/aula06/slide10.jpg",
        "/images/academia/vrf/aula06/slide11.jpg",
        "/images/academia/vrf/aula06/slide12.jpg",
        "/images/academia/vrf/aula06/slide13.jpg",
        "/images/academia/vrf/aula06/slide14.jpg"
      ],
      infografico: "/images/academia/vrf/aula06/infografico.jpg",
      linkVideo: "https://youtu.be/ii0Q3WzKqfA",
      linkPodcast: "https://youtu.be/0g3u9OY70qs"
    },
    {
      id: 7,
      titulo: "Aula 07: Guia do Detetive TVR Ultra: Como Ler Mapas Elétricos e Decifrar Códigos de Erro",
      descricao: `Você já se sentiu perdido olhando para um emaranhado de fios e códigos de erro piscando? Assumimos o papel de detetives para desvendar os mistérios do diagnóstico do TVR Ultra. Ensinamos um método à prova de falhas para ler diagramas elétricos sem pânico, agrupando os componentes em "famílias" lógicas: a Família da Visão (sensores), dos Músculos (válvulas atuadoras), do Sopro (ventiladores) e da Fala (portas de comunicação). Acompanhe um estudo de caso real focado na resolução do Erro E2, rastreando o problema pelos cabos de comunicação P, Q e E. Pare de apenas "trocar peças" no escuro e aprenda a entender o fluxo de informação da máquina como um verdadeiro Mestre do Diagnóstico!`,
      slides: [
        "/images/academia/vrf/aula07/slide01.jpg",
        "/images/academia/vrf/aula07/slide02.jpg",
        "/images/academia/vrf/aula07/slide03.jpg",
        "/images/academia/vrf/aula07/slide04.jpg",
        "/images/academia/vrf/aula07/slide05.jpg",
        "/images/academia/vrf/aula07/slide06.jpg",
        "/images/academia/vrf/aula07/slide07.jpg",
        "/images/academia/vrf/aula07/slide08.jpg",
        "/images/academia/vrf/aula07/slide09.jpg",
        "/images/academia/vrf/aula07/slide10.jpg",
        "/images/academia/vrf/aula07/slide11.jpg",
        "/images/academia/vrf/aula07/slide12.jpg",
        "/images/academia/vrf/aula07/slide13.jpg",
        "/images/academia/vrf/aula07/slide14.jpg"
      ],
      infografico: "/images/academia/vrf/aula07/infografico.jpg",
      linkVideo: "https://youtu.be/ag_hXzqs8P8",
      linkPodcast: "https://youtu.be/oigTpdCyoOY"
    },
    {
      id: 8,
      titulo: "Aula 08: Resolvendo Mistérios do VRF: A Arma Secreta do Diagnóstico de Elite",
      descricao: `Bem-vindos à Aula 08, o grande encerramento da nossa série! Quando o display do sistema VRF começa a piscar códigos vermelhos como P1 ou PL, o que você faz?
Vamos ilustrar passo a passo o processo de "troubleshooting" avançado.

Nesta aula, você vai ver: O caminho exato para identificar superaquecimento, problemas de pressão e falhas eletrônicas.

Na prática: Como usar a tabela do manual do fabricante e o multímetro para testar sensores termistores isoladamente.
Aprenda a economizar tempo e dinheiro com diagnósticos exatos!`,
      slides: [
        "/images/academia/vrf/aula08/slide01.jpg",
        "/images/academia/vrf/aula08/slide02.jpg",
        "/images/academia/vrf/aula08/slide03.jpg",
        "/images/academia/vrf/aula08/slide04.jpg",
        "/images/academia/vrf/aula08/slide05.jpg",
        "/images/academia/vrf/aula08/slide06.jpg",
        "/images/academia/vrf/aula08/slide07.jpg",
        "/images/academia/vrf/aula08/slide08.jpg",
        "/images/academia/vrf/aula08/slide09.jpg",
        "/images/academia/vrf/aula08/slide10.jpg",
        "/images/academia/vrf/aula08/slide11.jpg",
        "/images/academia/vrf/aula08/slide12.jpg",
        "/images/academia/vrf/aula08/slide13.jpg",
        "/images/academia/vrf/aula08/slide14.jpg",
        "/images/academia/vrf/aula08/slide15.jpg",
        "/images/academia/vrf/aula08/slide16.jpg"
      ],
      infografico: "/images/academia/vrf/aula08/infografico.jpg",
      linkVideo: "https://youtu.be/hwwU6cTYPAA",
      linkPodcast: "https://youtu.be/hVZ8-8vJIZs"
    }
  ], APOSTILAS_SISTEMA_VRF)
};

export const cursoTVRPro = {
  id: "tvrpro",
  titulo: "Instalação e Comissionamento TVR Pro DC Inverter",
  descricao: "Treinamento técnico detalhado sobre recebimento, instalação mecânica, tubulação, elétrica e comissionamento do sistema Trane TVR Pro DC Inverter.",
  imagemDestaque: "/images/home-servicos.webp", // Adicione uma imagem bonita para a capa desse curso depois
  aulas: anexarApostilas([
    {
      id: 1,
      titulo: "Aula 01: Segurança, Recebimento e Manuseio do TVR Pro",
      descricao: `Sejam muito bem-vindos à Aula 01 do nosso Treinamento Técnico Avançado de Instalação. O objetivo desta aula é garantir que nossa equipe realize uma instalação "Zero-Defeitos". Vamos focar em dominar o içamento e a preparação inicial do equipamento, garantindo não só a integridade física de todos, mas também a validade da garantia da máquina.

Para que nosso trabalho seja impecável, nossa aula está estruturada em três pilares fundamentais de uma chegada perfeita:

• Pilar 1: Segurança Crítica (Riscos Fatais e Elétricos)
  ◦ Vazamento de R410A: Este gás não é tóxico, mas é asfixiante. Por ser mais pesado que o ar, ele se acumula no nível do solo, expulsando o oxigênio respirável e podendo causar anoxia silenciosa em espaços confinados.
  ◦ Ação Preventiva: É crucial promover a ventilação imediata em áreas fechadas.
  ◦ Choque Elétrico: É obrigatório aguardar exatos 5 minutos após o desligamento da energia principal antes de abrir o quadro elétrico e tocar nas placas. O contato físico só é liberado quando o multímetro registrar uma tensão inferior a 36V DC.

• Pilar 2: Içamento e Movimentação (Física e Posicionamento)
  ◦ A unidade deve permanecer em posição vertical e com a frente voltada para cima durante 100% do transporte.
  ◦ A máquina possui o centro de gravidade (CG) assimétrico, e ignorar isso pode causar tombamento durante a elevação.
  ◦ É obrigatório o uso de correias que não ultrapassem 20 mm de largura e o uso de calços protetores para não amassar a carenagem.

• Pilar 3: Desembalagem e Proteções (Garantia de Fluxo)
  ◦ É necessário retirar as 4 porcas do suporte traseiro de madeira que prendem o chassi ao palete.
  ◦ É absolutamente obrigatório remover a placa de proteção do condensador antes do posicionamento final. Caso não seja removida, o fluxo de ar ficará bloqueado, paralisando a troca térmica, o que causará o superaquecimento e a quebra do compressor, anulando imediatamente a garantia.`,
      slides: [
        "/images/academia/tvrpro/aula01/slide01.jpg",
        "/images/academia/tvrpro/aula01/slide02.jpg",
        "/images/academia/tvrpro/aula01/slide03.jpg",
        "/images/academia/tvrpro/aula01/slide04.jpg",
        "/images/academia/tvrpro/aula01/slide05.jpg",
        "/images/academia/tvrpro/aula01/slide06.jpg",
        "/images/academia/tvrpro/aula01/slide07.jpg",
        "/images/academia/tvrpro/aula01/slide08.jpg",
        "/images/academia/tvrpro/aula01/slide09.jpg",
        "/images/academia/tvrpro/aula01/slide10.jpg",
        "/images/academia/tvrpro/aula01/slide11.jpg",
        "/images/academia/tvrpro/aula01/slide12.jpg",
        "/images/academia/tvrpro/aula01/slide13.jpg",
        "/images/academia/tvrpro/aula01/slide14.jpg",
        "/images/academia/tvrpro/aula01/slide15.jpg"

      ],
      infografico: "/images/academia/tvrpro/aula01/infografico.jpg",
      linkVideo: "https://youtu.be/2JrfFuBg9G4",
      linkPodcast: "https://youtu.be/1krklwEJ1rI"
    },
    {
      id: 2,
      titulo: "Aula 02: A Arquitetura da Escala",
      descricao: `Sejam muito bem-vindos à Aula 02 da nossa Masterclass para Engenheiros e Projetistas HVAC: Modularidade, Dimensionamento Térmico e Fundação Física do TVR Pro. O objetivo desta aula é entender a "Força da Escala" e como dominar a instalação física desse sistema gigantesco, garantindo eficiência máxima e protegendo o investimento do cliente.

Para dominar a instalação do TVR Pro, precisamos estruturar nosso conhecimento em três bases cruciais:

• Modularidade e Construção de Capacidades (A Lógica):
  ◦ A arquitetura do TVR Pro permite a combinação de módulos de unidade externa em um único sistema de refrigeração unificado.
  ◦ Com essa modularidade inteligente, o sistema alcança uma capacidade monstruosa de até 90HP.
  ◦ A grande regra de ouro é que um único sistema modular TVR Pro suporta o gerenciamento simultâneo de até 64 unidades internas conectadas.
  ◦ Essa vantagem permite reduzir drasticamente o espaço de instalação e consolidar o gerenciamento térmico central, alimentando complexos de escritórios ou andares de hospitais com um único "coração mecânico".

• O Gerenciamento Térmico (A Matemática da Simultaneidade):
  ◦ Para maximizar o investimento, utilizamos o conceito do limite inteligente de 130%. Em edifícios corporativos ou residenciais com zonas diversas, a carga varia, o que significa que a capacidade total das unidades internas pode atingir até 130% da capacidade combinada da unidade externa.
  ◦ Alerta Crítico: Em ambientes de alta carga térmica constante, clima extremo, ou onde todas as unidades operam na potência máxima juntas (como em data centers), a capacidade total das internas deve ser obrigatoriamente ≤100% da externa.

• A Fundação Física e Proteção (O Padrão de Ouro TVR Pro):
  ◦ O local de instalação deve garantir espaço livre para dissipação de ar (frente livre > 1m) e evitar áreas com emissão de ondas eletromagnéticas ou gases sulfurosos corrosivos. A entrada de ar nunca deve estar direcionada para o vento principal.
  ◦ A base de concreto é absolutamente crítica: deve ter uma altura obrigatória de no mínimo 200mm.
  ◦ A base precisa ter uma superfície 100% plana para distribuir o peso, com isolamento de borracha espessa para anular vibrações e fixação usando parafusos de ancoragem M12. Uma vala perimetral de drenagem também deve ser construída.
  ◦ O Escudo Contra os Elementos: Protetores de neve e defletores de vento não são opcionais; são armaduras de sobrevivência. Eles impedem falhas por sufocamento ou congelamento do condensador, mas é vital garantir que o fluxo de ar nominal não seja estrangulado.`,
      slides: [
        "/images/academia/tvrpro/aula02/slide01.jpg",
        "/images/academia/tvrpro/aula02/slide02.jpg",
        "/images/academia/tvrpro/aula02/slide03.jpg",
        "/images/academia/tvrpro/aula02/slide04.jpg",
        "/images/academia/tvrpro/aula02/slide05.jpg",
        "/images/academia/tvrpro/aula02/slide06.jpg",
        "/images/academia/tvrpro/aula02/slide07.jpg",
        "/images/academia/tvrpro/aula02/slide08.jpg",
        "/images/academia/tvrpro/aula02/slide09.jpg",
        "/images/academia/tvrpro/aula02/slide10.jpg",
        "/images/academia/tvrpro/aula02/slide11.jpg",
        "/images/academia/tvrpro/aula02/slide12.jpg"

      ],
      infografico: "/images/academia/tvrpro/aula02/infografico.jpg",
      linkVideo: "https://youtu.be/csSvRKS_vSk",
      linkPodcast: "https://youtu.be/3tQmOaZ3R10"
    },
    {
      id: 3,
      titulo: "Aula 03: Regras Críticas de Engenharia e Tubulação",
      descricao: `Sejam bem-vindos à Aula 03 do nosso treinamento técnico. Hoje, vamos detalhar as regras que garantem que o fluido refrigerante e o óleo lubrificante percorram o edifício com eficiência máxima. O sistema TVR Pro é uma obra-prima da engenharia, mas sua performance depende diretamente da precisão geométrica e química da instalação.

Nesta aula, abordaremos os três eixos fundamentais da rede de tubulação:

• Eixo 1: Limites de Extensão e o Alcance do Sistema
  ◦ O sistema suporta um ecossistema massivo de até 1.000m de tubulação total.
  ◦ A distância real entre a unidade externa (ODU) e a interna (IDU) mais distante é de 175m, com um comprimento equivalente de 200m.
  ◦ Aprenderemos a regra dos "três cadeados" para estender a distância do primeiro refnet até a unidade mais distante de 40m para 90m, incluindo a obrigatoriedade do aumento de diâmetro (size-up).

• Eixo 2: A Batalha contra a Gravidade e a Gestão de Óleo
  ◦ O desnível máximo permitido depende da posição da ODU: 90m se estiver no telhado e 110m se estiver no térreo.
  ◦ Regra Vital: Quando a ODU está acima das internas e o desnível vertical supera 20m, é obrigatória a instalação de sifões de óleo a cada 10m no tubo de gás principal. Esses sifões atuam como degraus para garantir o retorno do óleo e a lubrificação contínua do compressor.

• Eixo 3: A Física das Refnets e a Divisão Bifásica
  ◦ A precisão no posicionamento das juntas de derivação (refnets) é inegociável. Elas devem ser instaladas rigorosamente na horizontal, com um erro angular máximo de apenas 10º.
  ◦ Qualquer inclinação excessiva força a separação por gravidade: o ramal inferior inunda com líquido, enquanto o superior sofre deficiência térmica, causando falhas catastróficas nas unidades internas.`,
      slides: [
        "/images/academia/tvrpro/aula03/slide01.jpg",
        "/images/academia/tvrpro/aula03/slide02.jpg",
        "/images/academia/tvrpro/aula03/slide03.jpg",
        "/images/academia/tvrpro/aula03/slide04.jpg",
        "/images/academia/tvrpro/aula03/slide05.jpg",
        "/images/academia/tvrpro/aula03/slide06.jpg",
        "/images/academia/tvrpro/aula03/slide07.jpg",
        "/images/academia/tvrpro/aula03/slide08.jpg",
        "/images/academia/tvrpro/aula03/slide09.jpg",
        "/images/academia/tvrpro/aula03/slide10.jpg"
      ],
      infografico: "/images/academia/tvrpro/aula03/infografico.jpg",
      linkVideo: "https://youtu.be/NmqlUTvi5WI",
      linkPodcast: "https://youtu.be/jRyT_VDP1tc"
    },
    {
      id: 4,
      titulo: "Aula 04: A Anatomia da Precisão: Instalação Mecânica e Brasagem do TVR Pro",
      descricao: `Sejam muito bem-vindos à Aula 04 do nosso treinamento avançado. Hoje, nossa pauta é a tolerância zero. Abordaremos a fronteira crítica onde o sucesso e a perda da garantia são definidos: a instalação mecânica e a brasagem do sistema TVR Pro.

O projeto de um sistema VRF é robusto, mas a sua expectativa de vida máxima é selada no canteiro de obras por meio de detalhes mecânicos precisos. Um erro milimétrico aqui não resulta em falha de software, mas em destruição física do equipamento.

Os pontos focais desta aula incluem:

• O Alicerce e a Ancoragem:
  ◦ A base da unidade externa (ODU) precisa de uma fundação de concreto sólido com no mínimo 200mm de altura e nivelamento perfeito.
  ◦ A ancoragem dinâmica exige o uso de 4 parafusos de expansão M12, apertados de forma que exatamente 3 roscas fiquem visíveis. Sem essa precisão, a vibração do equipamento afrouxará a fixação.

• O Controle da Brasagem e o Inimigo Invisível:
  ◦ Quando o cobre é aquecido sem proteção, ele oxida. Essa "neve negra" de óxido viaja pelo sistema e destrói os componentes internos do compressor.
  ◦ O escudo obrigatório é o fluxo contínuo de nitrogênio a uma pressão minuciosa de 0.02 a 0.03 MPa. Pressões fora dessa faixa causam porosidade ou permitem a oxidação.

• A Matriz Química e a Exigência de Torque:
  ◦ Faremos um alerta crítico fatal: fluxos à base de cloro e flúor destroem instantaneamente o óleo POE do compressor. Na solda de cobre com cobre usando liga BCUP, o uso de fluxo é proibido.
  ◦ Finalizaremos detalhando a válvula de serviço, a forma correta de abertura (até o fim do curso, sem forçar) e a matriz de torque, pois válvulas mal apertadas geram vazamentos crônicos e silenciosos.`,
      slides: [
        "/images/academia/tvrpro/aula04/slide01.jpg",
        "/images/academia/tvrpro/aula04/slide02.jpg",
        "/images/academia/tvrpro/aula04/slide03.jpg",
        "/images/academia/tvrpro/aula04/slide04.jpg",
        "/images/academia/tvrpro/aula04/slide05.jpg",
        "/images/academia/tvrpro/aula04/slide06.jpg",
        "/images/academia/tvrpro/aula04/slide07.jpg",
        "/images/academia/tvrpro/aula04/slide08.jpg",
        "/images/academia/tvrpro/aula04/slide09.jpg",
        "/images/academia/tvrpro/aula04/slide10.jpg",
        "/images/academia/tvrpro/aula04/slide11.jpg",
        "/images/academia/tvrpro/aula04/slide12.jpg"
      ],
      infografico: "/images/academia/tvrpro/aula04/infografico.jpg",
      linkVideo: "https://youtu.be/lrk8WQAfCdE",
      linkPodcast: "https://youtu.be/G5f3l9-adc4"
    },
    {
      id: 5,
      titulo: "Aula 05: Comissionamento Físico Nível Master",
      descricao: `Sejam muito bem-vindos à Aula 05 do nosso treinamento avançado. Hoje, chegamos ao momento mais importante de toda a obra: o Comissionamento Físico Nível Master do sistema TVR Pro.

Até aqui, trabalhamos na infraestrutura e na montagem. Agora, vamos transformar essa rede de tubos em um ecossistema termodinâmico seguro e operante. O protocolo definitivo para garantir a eficiência máxima, a vida útil do compressor e a proteção da garantia de fábrica exige a execução inflexível de quatro etapas:

• Etapa 1: A Regra de Ouro da Limpeza: Antes de conectar as unidades internas, é obrigatório expulsar pó, escórias e umidade da tubulação. Deve-se utilizar estritamente Nitrogênio Seco, aplicando o procedimento de "Golpe de Aríete" a 0.5 MPa. Nunca utilize oxigênio ou ar comprimido, pois geram risco iminente de explosão e oxidação severa.

• Etapa 2: A Escada Termodinâmica de Pressão (Estanqueidade): Para localizar desde macro até micro-vazamentos, o sistema deve ser pressurizado em fases, culminando em 4.2 MPa durante 24 horas. É fundamental realizar a compensação térmica da leitura: para cada 1°C de diferença entre a pressurização e a observação, a pressão varia 0.01 MPa.

• Etapa 3: Desidratação Extrema (O Paradoxo do Vácuo): O vácuo não serve apenas para retirar o ar, mas sim para baixar a pressão interna até que a água ferva a frio (0°C). O alvo é atingir -0.1 MPa (-756 mmHg) e manter a bomba ligada por mais 2 horas. Alerta vital: É obrigatório o uso de uma bomba de vácuo com válvula de retenção para evitar que, em caso de falta de energia, o óleo sujo da bomba seja sugado para a rede frigorífica.

• Etapa 4: A Matemática Inflexível da Carga Adicional: O gás R410A é uma mistura zeotrópica e, por isso, sua carga deve ser feita rigorosamente no estado líquido, com o cilindro de ponta-cabeça. A quantidade não é feita por "pressão", mas calculada pela volumetria da linha de líquido e inserida utilizando uma balança digital de precisão. Exceder esse peso causa golpe de líquido e destrói o compressor.`,
      slides: [
        "/images/academia/tvrpro/aula05/slide01.jpg",
        "/images/academia/tvrpro/aula05/slide02.jpg",
        "/images/academia/tvrpro/aula05/slide03.jpg",
        "/images/academia/tvrpro/aula05/slide04.jpg",
        "/images/academia/tvrpro/aula05/slide05.jpg",
        "/images/academia/tvrpro/aula05/slide06.jpg",
        "/images/academia/tvrpro/aula05/slide07.jpg",
        "/images/academia/tvrpro/aula05/slide08.jpg",
        "/images/academia/tvrpro/aula05/slide09.jpg",
        "/images/academia/tvrpro/aula05/slide10.jpg",
        "/images/academia/tvrpro/aula05/slide11.jpg"
      ],
      infografico: "/images/academia/tvrpro/aula05/infografico.jpg",
      linkVideo: "https://youtu.be/d8xwcLWNDSU",
      linkPodcast: "https://youtu.be/hKyCUwWvy_U"
    },
    {
      id: 6,
      titulo: "Aula 06: O Sistema Nervoso do TVR Pro: Anatomia, Isolamento e Cabeamento",
      descricao: `Sejam muito bem-vindos à Aula 06 do nosso Treinamento Sênior de Engenharia HVAC. Hoje, vamos explorar o "cérebro" e a "medula espinhal" do sistema: a infraestrutura elétrica e de comunicação.

Um sistema massivo como o TVR Pro abriga duas redes distintas que habitam a mesma máquina, mas que são "inimigas mortais" e nunca devem compartilhar o mesmo conduíte:
  1. A Potência (O Músculo): Uma rede de força bruta (380-415V) que alimenta compressores e ventiladores, sendo agressiva e ruidosa.
  2. A Comunicação (Os Nervos): Formada pelas linhas P, Q, E e H1, H2, E, que transmitem sinais de dados. É uma rede precisa, rápida e extremamente sensível.

Para que o sistema opere sem colapsos, esta aula estabelecerá os seguintes pilares obrigatórios de instalação:

• Zonas de Segurança e Isolamento: Para correntes de potência entre >10A e <50A, é obrigatório manter uma distância física maior que 500mm dos cabos de comunicação. A sobreposição ou proximidade gera ruído eletromagnético (EMI), causando erros fantasmas e falhas sistêmicas.

• Topologia da Rede: O único método aprovado para as conexões é o Daisy Chain (Em Cadeia), onde o sinal flui de unidade para unidade linearmente. Instalações em "Estrela" (Star) ou "Loop Fechado" são totalmente proibidas, pois destroem a integridade dos pacotes de dados.

• Medula e Periféricos: A ligação possui vias exclusivas. Os bornes H1, H2, E são exclusivos para a comunicação entre Unidades Externas (ODU - ODU). Para conectar a Unidade Mestre às Unidades Internas (ODU - IDU), utiliza-se os bornes periféricos P, Q, E.

• Proteção e Finalização do Sinal: É estritamente obrigatório o uso de cabo blindado de 3 vias com bitola mínima de 0,75 mm² e aterramento correto, não podendo ultrapassar a extensão máxima de 1200 metros. Além disso, a última unidade interna da rede deve receber um Resistor de 120 Ohms para evitar o "eco" ou reflexão de sinal, que paralisaria o sistema.

Alerta de Erro Fatal: Jamais conecte os cabos de potência de 380V nos bornes de comunicação. Essa ação resultará na queima imediata de todas as placas conectadas em cadeia, gerando um prejuízo irreversível.`,
      slides: [
        "/images/academia/tvrpro/aula06/slide01.jpg",
        "/images/academia/tvrpro/aula06/slide02.jpg",
        "/images/academia/tvrpro/aula06/slide03.jpg",
        "/images/academia/tvrpro/aula06/slide04.jpg",
        "/images/academia/tvrpro/aula06/slide05.jpg",
        "/images/academia/tvrpro/aula06/slide06.jpg",
        "/images/academia/tvrpro/aula06/slide07.jpg",
        "/images/academia/tvrpro/aula06/slide08.jpg",
        "/images/academia/tvrpro/aula06/slide09.jpg",
        "/images/academia/tvrpro/aula06/slide10.jpg",
        "/images/academia/tvrpro/aula06/slide11.jpg",
        "/images/academia/tvrpro/aula06/slide12.jpg"
      ],
      infografico: "/images/academia/tvrpro/aula06/infografico.jpg",
      linkVideo: "https://youtu.be/7BIS6T6YmQE",
      linkPodcast: "https://youtu.be/tn8RirYT66A"
    },
    {
      id: 7,
      titulo: "Aula 07: O Centro de Controle: Dando Vida ao Trane TVR Pro",
      descricao: `Sejam muito bem-vindos à Aula 07 do nosso treinamento, o estágio final e definitivo da nossa jornada. Hoje, vamos abordar o Centro de Controle: Dando Vida ao Trane TVR Pro, focando na parametrização da placa principal, interface de diagnóstico e nos protocolos rigorosos de comissionamento.

A infraestrutura mecânica e elétrica já está montada, mas a máquina ainda é apenas um aglomerado de peças. É agora que damos a ela uma identidade, ensinamos como se comunicar e preparamos seu "coração" para a partida.

Para um comissionamento perfeito, dividiremos nosso procedimento nos seguintes pilares fundamentais:

• Mapeando a Placa Principal (Main Board):
  ◦ A interface é dividida em três setores: Identidade de Hardware (as chaves rotativas e DIP), a Interface de Diagnóstico (os monitores digitais DSP1 e DSP2), e a Navegação de Software (os botões SW3 a SW6).
  ◦ Atenção: Apenas pessoal autorizado deve acessar o quadro, utilizando chaves de fenda com isolamento elétrico.

• Identidade e Frota (Endereçamento):
  ◦ O seletor ENC1 define a hierarquia da unidade externa: Mestre (0) ou Escravas (1 e 2).
  ◦ Para o sistema funcionar, o "cérebro" precisa saber o tamanho exato da sua frota. Utilizamos a combinação da chave S12 e do seletor ENC3 para informar ao sistema a quantidade exata de unidades internas conectadas, suportando o máximo de 64 unidades. Uma contagem incorreta impedirá a decolagem.

• Telemetria em Solo e em Voo:
  ◦ Em estado de standby, os displays DSP1 e DSP2 mostram o endereço da unidade externa e o número de evaporadoras ativas na rede.
  ◦ Durante a operação normal, esses mesmos displays se tornam tacômetros, exibindo a rotação dos compressores (em Hz) em tempo real.

• Checklist Pré-Voo e a Regra das 12 Horas:
  ◦ Antes da partida, o teste de isolamento do circuito com megômetro (500V DC) deve atestar resistência superior a 2 MΩ.
  ◦ As válvulas de gás e líquido devem estar 100% abertas.
  ◦ A Regra de Ouro: A fonte de alimentação geral deve obrigatoriamente ser ligada 12 horas antes da partida. Isso permite o aquecimento do cárter, vaporizando o refrigerante misturado ao óleo e prevenindo um golpe de líquido letal para o compressor.

• Decolagem e Estabilização (Voo de Cruzeiro):
  ◦ Ruídos repentinos e cliques de válvulas solenoides na rampa de aceleração inicial são perfeitamente normais.
  ◦ A máquina requer um período de 50 horas de amaciamento mecânico contínuo para atingir a estabilidade termodinâmica total, sendo normal um consumo de energia maior nessa primeira etapa.
  ◦ O sucesso absoluto é alcançado quando a telemetria não apresentar nenhum código de erro.`,
      slides: [
        "/images/academia/tvrpro/aula07/slide01.jpg",
        "/images/academia/tvrpro/aula07/slide02.jpg",
        "/images/academia/tvrpro/aula07/slide03.jpg",
        "/images/academia/tvrpro/aula07/slide04.jpg",
        "/images/academia/tvrpro/aula07/slide05.jpg",
        "/images/academia/tvrpro/aula07/slide06.jpg",
        "/images/academia/tvrpro/aula07/slide07.jpg",
        "/images/academia/tvrpro/aula07/slide08.jpg",
        "/images/academia/tvrpro/aula07/slide09.jpg",
        "/images/academia/tvrpro/aula07/slide10.jpg",
        "/images/academia/tvrpro/aula07/slide11.jpg",
        "/images/academia/tvrpro/aula07/slide12.jpg",
        "/images/academia/tvrpro/aula07/slide13.jpg",
        "/images/academia/tvrpro/aula07/slide14.jpg"
      ],
      infografico: "/images/academia/tvrpro/aula07/infografico.jpg",
      linkVideo: "https://youtu.be/9qQ1i2NlrC0",
      linkPodcast: "https://youtu.be/Qd0b2iQdigM"
    },
    {
      id: 8,
      titulo: "Aula 08: As 5 Leis da Instalação Impecável (Revisão Geral e Checklist Final)",
      descricao: `Sejam muito bem-vindos à nossa Aula 08, a grande revisão do nosso Treinamento Técnico Avançado de Instalação. Até aqui, desmontamos a engenharia do Trane TVR Pro peça por peça. Hoje, vamos unificar todo esse conhecimento no Checklist de Sucesso, revisando as 5 leis fundamentais que garantem uma instalação verdadeiramente profissional e uma operação a longo prazo sem falhas.

O legado do seu trabalho no campo depende da sua disciplina nestas 5 fases cruciais:

Fase 1: O Primeiro Contato (Recebimento e Içamento):
A segurança é inegociável. Inspecione visualmente o equipamento e exija o uso de cintas ≤20mm e calços protetores durante o içamento para garantir a integridade do condensador e o equilíbrio gravitacional da máquina.

Fase 2: A Fundação do Sistema (Tubulação e Brasagem):
Aqui, a precisão é a palavra-chave. Lembre-se da obrigatoriedade do nivelamento das conexões (Y) para o correto balanceamento da linha de líquido e do limite angular máximo de 10°. A brasagem DEVE ocorrer sempre sob fluxo contínuo de nitrogênio a baixa pressão (0.02 - 0.03 MPa) para evitar a formação de fuligem que destrói compressores.

Fase 3: Garantindo a Vedação (Testes de Integridade e Vácuo):
Nenhuma unidade entra em operação sem os rigorosos testes em degraus (0.3, 1.5 e 4.2 MPa com nitrogênio). Após isso, a desidratação por vácuo deve atingir a pressão absoluta de -0.1 MPa (-756 mmHg) e manter esse nível para garantir que o sistema não possui vazamentos ou umidade oculta.

Fase 4: O Sistema Nervoso (Elétrica e Comunicação):
Lembre-se da importância de usar cabos com blindagem adequada e manter o afastamento de pelo menos 500mm entre cabos de alta potência e dados. A topologia correta Daisy Chain é mandatória para as conexões P, Q, E, e a resistência de 120Ω no último ponto é o que vai garantir a comunicação da rede.

Fase 5: O Comissionamento e a Configuração Final:
A hora de dar vida ao sistema. O correto fracionamento e carga de fluido R410A em formato LÍQUIDO, a parametrização das chaves DIP switches, e o checklist final garantem que o "cérebro" do sistema funcione em perfeita harmonia com o equipamento.

Seu trabalho é o que conecta o projeto ao funcionamento do sistema. Uma instalação de sucesso não é um milagre, é o resultado de uma execução meticulosa e do rigor técnico. Obrigado por acompanharem este treinamento e continuem focados na excelência!`,
      slides: [
        "/images/academia/tvrpro/aula08/slide01.jpg",
        "/images/academia/tvrpro/aula08/slide02.jpg",
        "/images/academia/tvrpro/aula08/slide03.jpg",
        "/images/academia/tvrpro/aula08/slide04.jpg",
        "/images/academia/tvrpro/aula08/slide05.jpg",
        "/images/academia/tvrpro/aula08/slide06.jpg",
        "/images/academia/tvrpro/aula08/slide07.jpg",
        "/images/academia/tvrpro/aula08/slide08.jpg",
        "/images/academia/tvrpro/aula08/slide09.jpg",
        "/images/academia/tvrpro/aula08/slide10.jpg",
        "/images/academia/tvrpro/aula08/slide11.jpg",
        "/images/academia/tvrpro/aula08/slide12.jpg"
      ],
      infografico: "/images/academia/tvrpro/aula08/infografico.jpg",
      linkVideo: "https://youtu.be/jQtaP_sjBNo",
      linkPodcast: "https://youtu.be/gas5XzO4fHI"
    }
  ], APOSTILAS_TVR_PRO)
};

export const cursoInstalacaoCompleto = {
  id: "instalacao-hvac-completo",
  titulo: "Treinamento Completo de Instalação HVAC",
  descricao: "Metodologia de elite Simon Climatização. Aprenda ciclo de refrigeração profissional, vácuo profundo, brasagem com N2 e comissionamento sem achismos.",
  imagemDestaque: "/images/industria-contatos-02.webp",
  isNovo: false,
  rotaCustomizada: "/academia/treinamento-hvac",
  totalAulas: 20,
  cargaHorariaPadrao: "40h",
  aulas: []
};

export const cursoTVRProCO380VCatalogo = {
  id: "tvr-pro-co-380v",
  titulo: "TVR Pro CO 380V — Diagnóstico e Service Manual Avançado",
  descricao: "Treinamento técnico avançado TRANE TVR Pro CO 380V. Domine diagnóstico de 75+ códigos de erro, troubleshooting de IPM/retificador, comunicação RS-485, tubulação VRF e contaminação sistêmica. 6 partes, 16 tópicos — do básico ao avançado.",
  imagemDestaque: "/images/home-servicos.webp",
  isNovo: true,
  rotaCustomizada: "/academia/treinamento-tvr-pro-co",
  totalAulas: 16,
  cargaHorariaPadrao: "40h",
  aulas: []
};

export const cursoManutencaoCompleto = {
  id: "manutencao-hvac-completo",
  titulo: "Treinamento Avançado de Manutenção HVAC",
  descricao: "Metodologia de gestão de ativos da Simon Climatização. Domine manutenção preventiva e preditiva, diagnóstico avançado, contratos PMOC e receita recorrente.",
  imagemDestaque: "/images/home-manutencao-01.webp",
  isNovo: true,
  rotaCustomizada: "/academia/treinamento-manutencao-hvac",
  totalAulas: 25,
  cargaHorariaPadrao: "50h",
  aulas: []
};

// EXPORTANDO A LISTA DE CURSOS
export const todosCursos = [cursoInstalacaoCompleto, cursoManutencaoCompleto, cursoTVRProCO380VCatalogo, cursoVRF, cursoTVRPro];