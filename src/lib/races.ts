/**
 * Raças do mundo: texto público, sem segredo de mestre.
 * `places` usa o nome exato do diário; a página só cria o link se o visitante puder abrir aquele diário.
 */
export type Tier = 'principal' | 'secundaria' | 'terciaria';
export interface Race {
  slug: string;
  /** Nome em português e, quando muda, o nome usado nas fichas. */
  name: string;
  en: string;
  tier: Tier;
  /** Pode ser escolhida como raça principal no D&D Beyond. */
  main: boolean;
  short: string;
  about: string[];
  places: [place: string, note: string][];
  life: string[];
  traits: [name: string, text: string][];
  variants?: { title: string; head: string[]; rows: string[][] };
  mix?: string;
}

const DV: [string, string] = ['Darkvision', 'Enxerga no escuro até 60 pés. Não soma com a da raça principal: vale a maior.'];

export const RACES: Race[] = [
  // ---------------------------------------------------------------- principais
  {
    slug: 'humano', name: 'Humano', en: 'Human', tier: 'principal', main: true,
    short: 'maioria em quase toda a Hélade, e gente de todo ofício',
    about: [
      'São o povo mais numeroso da Hélade e o único presente em quase todas as cidades. Vivem pouco perto dos elfos e dos anões, e talvez por isso tenham pressa de deixar o nome em alguma coisa: uma vitória, uma casa, uma canção.',
      'Não existe um jeito humano de ser. Um lavrador de Tegea, um caçador de Mytilene e um monge do Santuário têm em comum pouco mais do que a idade em que ficam grisalhos.',
    ],
    places: [
      ['Tegea', 'agricultores e comerciantes de grãos'],
      ['Mytilene', 'a maioria dos caçadores e guias'],
      ['Thebes', 'atores, vinicultores, gladiadores e juízes'],
      ['Pythagoreion', 'grandes famílias de nomes antigos'],
      ['Kythera', 'artistas e anfitriões'],
      ['Epidauros', 'aprendizes e trabalhadores das oficinas'],
    ],
    life: [
      'Costumam tomar o jeito do lugar onde nascem e do deus que o protege. Em Sparta, onde são poucos, precisam provar o valor antes de serem levados a sério.',
      'As famílias se apresentam pelo ofício e pela cidade. Perguntar "de onde você é?" vem antes de perguntar o nome.',
    ],
    traits: [
      ['Resourceful', 'Ganha Inspiração Heroica ao terminar um descanso longo.'],
      ['Skillful', 'Proficiência em uma perícia à escolha.'],
      ['Versatile', 'Um talento de origem à escolha.'],
    ],
  },
  {
    slug: 'elfo', name: 'Elfo', en: 'Elf', tier: 'principal', main: true,
    short: 'vida longa, memória longa e sentidos afiados',
    about: [
      'Os elfos vivem séculos, e muitos guardam lembranças que os outros povos já transformaram em lenda. O tempo quase não aparece no rosto deles: um elfo de aparência velha é coisa raríssima, e a Hélade inteira conhece um só, o Ancião do Santuário.',
      'As linhagens dos livros existem aqui normalmente. Elfos da floresta caçam no norte, e nos portos do Egeu encontram-se os elfos do mar.',
    ],
    places: [
      ['Athenas', 'guardiões de conhecimentos esquecidos'],
      ['Mytilene', 'elfos da floresta, arqueiros e rastreadores'],
      ['Tegea', 'herbalistas dos pomares mais antigos'],
      ['Santuario de Apolo', 'músicos e curandeiros'],
      ['Thasos', 'elfos da floresta, no extremo norte'],
      ['Chios', 'elfos do mar'],
    ],
    life: [
      'Preferem ofícios em que a paciência conta: um pomar que leva cem anos para ficar pronto, uma biblioteca, uma melodia que passa de mestre a aluno sem nunca ser escrita.',
      'Em Mytilene, são eles que mantêm as tradições mais antigas do Código de Ártemis, e ao lado dos firbolgs vigiam as matas em volta da cidade.',
    ],
    traits: [
      ['Darkvision', 'Enxerga no escuro até 60 pés (drow, 120 pés).'],
      ['Elven Lineage', 'Escolhe a linhagem: Drow, High Elf ou Wood Elf. Cada uma dá um truque ou traço e magias nos níveis 3 e 5.'],
      ['Fey Ancestry', 'Vantagem para evitar ou encerrar a condição enfeitiçado.'],
      ['Keen Senses', 'Proficiência em Intuição, Percepção ou Sobrevivência.'],
      ['Trance', 'Não dorme, e termina um descanso longo em 4 horas de meditação.'],
    ],
    mix: 'Elfo não pode ser também Meio-elfo.',
  },
  {
    slug: 'anao', name: 'Anão', en: 'Dwarf', tier: 'principal', main: true,
    short: 'mestre de ofício que cumpre a palavra a qualquer custo',
    about: [
      'Baixos, largos e teimosos, os anões medem alguém por duas coisas: o que faz com as mãos e se cumpre o que promete. A segunda pesa mais.',
      'Organizam-se em clãs. O nome do clã vem antes do nome próprio, e uma dívida ou um juramento passa dos pais para os filhos.',
    ],
    places: [
      ['Epidauros', 'donos de muitas das oficinas mais respeitadas'],
      ['Pythagoreion', 'testemunhas e guardiões de juramentos'],
      ['Astypalia', 'diante deles se firmam os acordos com o sul'],
      ['Chora', 'mineiros do ferro que alimenta a Forja'],
      ['Daktyls', 'ferreiros das cavernas, rivais da Forja'],
    ],
    life: [
      'Há dois caminhos comuns para um anão na Hélade: a forja e o juramento. Quem segue o primeiro vai para Epidauros ou para as minas. Quem segue o segundo vai para Samos, onde um contrato testemunhado por anões vale mais do que um selo real.',
      'Os de Daktyls têm orgulho de trabalhar sem ajuda de nenhum deus, e não perdem a chance de lembrar isso aos primos de Epidauros.',
    ],
    traits: [
      ['Darkvision', 'Enxerga no escuro até 120 pés.'],
      ['Dwarven Resilience', 'Resistência a dano de veneno e vantagem contra ficar envenenado.'],
      ['Dwarven Toughness', '+1 ponto de vida máximo por nível.'],
      ['Stonecunning', 'Com uma ação bônus, sente vibrações na pedra a até 60 pés por 10 minutos. Usos iguais ao bônus de proficiência por descanso longo.'],
    ],
  },
  {
    slug: 'gnomo', name: 'Gnomo', en: 'Gnome', tier: 'principal', main: true,
    short: 'inventor de mecanismos, encantos e truques de palco',
    about: [
      'Pequenos, curiosos e incapazes de deixar uma coisa quieta depois que ela funciona. Se um item mágico da Hélade tem uma peça que gira sem necessidade aparente, provavelmente foi um gnomo que fez.',
    ],
    places: [
      ['Athenas', 'fazem boa parte dos itens mágicos da região'],
      ['Epidauros', 'mecanismos e encantamentos'],
      ['Thebes', 'ilusionistas e mecânicos do Grande Coliseu'],
      ['Daktyls', 'ferreiros e mineiros nas cavernas'],
    ],
    life: [
      'Vivem em oficinas apertadas com a família inteira, onde o almoço divide a mesa com parafusos. Trocam ideias com facilidade e guardam segredo só do que ainda não deu certo.',
      'Em Thebes, são eles que fazem o chão da arena se abrir, a fumaça subir e o leão aparecer do nada. A plateia aplaude os gladiadores; os gladiadores agradecem aos gnomos.',
    ],
    traits: [
      ['Darkvision', 'Enxerga no escuro até 60 pés.'],
      ['Gnomish Cunning', 'Vantagem em testes de resistência de Inteligência, Sabedoria e Carisma.'],
      ['Gnomish Lineage', 'Forest Gnome: ilusão menor e conversa com animais. Rock Gnome: consertos, pequenos truques e engenhocas de corda.'],
    ],
  },
  {
    slug: 'halfling', name: 'Halfling', en: 'Halfling', tier: 'principal', main: true,
    short: 'pequeno, sortudo e dono das melhores mesas do país',
    about: [
      'Um halfling raramente está sozinho. As famílias são enormes, barulhentas e unidas, e quem se senta à mesa delas uma vez passa a ser tratado como parente distante.',
      'Parecem frágeis, mas têm uma coragem calma e uma sorte de que os outros povos desconfiam.',
    ],
    places: [
      ['Tegea', 'donos de estalagens e cozinhas'],
      ['Pythagoreion', 'festas de casamento que duram dias'],
      ['Kazania', 'pastores, carvoeiros e produtores de mel'],
    ],
    life: [
      'Em Tegea, são o coração da hospitalidade da região: ninguém passa fome numa estalagem halfling, mas também ninguém come carne, porque lá a caça é malvista.',
      'Em Samos, casamentos, nascimentos e juramentos reúnem três ou quatro gerações. Na vila de Kazania, as famílias juraram defender umas às outras, e levam isso a sério.',
    ],
    traits: [
      ['Brave', 'Vantagem para evitar ou encerrar a condição amedrontado.'],
      ['Halfling Nimbleness', 'Atravessa o espaço de criaturas maiores.'],
      ['Luck', 'Ao tirar 1 no d20 de um teste, rola de novo e usa o novo resultado.'],
      ['Naturally Stealthy', 'Pode se esconder atrás de uma criatura maior que ele.'],
    ],
  },
  {
    slug: 'orc', name: 'Orc', en: 'Orc', tier: 'principal', main: true,
    short: 'fôlego de sobra e força para ficar de pé',
    about: [
      'Grandes, resistentes e diretos. Na Hélade ninguém trata um orc como monstro: em Sparta, ele é o vizinho, o ferreiro e o companheiro de linha.',
    ],
    places: [
      ['Sparta', 'numerosos no exército, entre mercenários e corsários'],
      ['Limnai', 'maioria nas oficinas mais pesadas'],
    ],
    life: [
      'A vida orc em Lakonia começa cedo e com trabalho pesado, no curtume ou na forja. Muitos jovens sonham com a prova do Altar do Junco, em Limnai, que dá o direito de carregar escudo.',
      'Quem não fica no exército segue como mercenário, guarda-costas ou corsário. Os que gostam de plateia acabam nas arenas.',
    ],
    traits: [
      ['Adrenaline Rush', 'Corre com uma ação bônus e ganha PV temporários iguais ao bônus de proficiência. Usos iguais ao bônus por descanso curto ou longo.'],
      ['Darkvision', 'Enxerga no escuro até 120 pés.'],
      ['Relentless Endurance', 'Ao cair a 0 PV sem morrer na hora, fica com 1 PV. 1 uso por descanso longo.'],
    ],
    mix: 'Orc não pode ser também Meio-orc.',
  },
  {
    slug: 'warforged', name: 'Warforged', en: 'Warforged', tier: 'principal', main: true,
    short: 'construto vivo, respeitado na cidade de Pandora',
    about: [
      'Corpos de metal, madeira e pedra que pensam, sentem e escolhem. Não nasceram: foram feitos. O que cada um faz com isso é decisão dele.',
    ],
    places: [['Epidauros', 'vistos com grande respeito']],
    life: [
      'Epidauros é governada por Pandora, ela mesma criada por um deus. Numa cidade assim, ninguém acha estranho dividir a bancada com alguém que foi montado em uma.',
      'Fora dali a recepção varia. Crianças costumam adorar, sacerdotes costumam fazer perguntas, e quase todo mundo oferece comida antes de lembrar.',
    ],
    traits: [
      ['Constructed Resilience', 'Resistência a dano de veneno e vantagem contra ficar envenenado. Não precisa comer, beber nem respirar.'],
      ["Sentry's Rest", 'Descansa parado e consciente, sem dormir.'],
      ['Integrated Protection', '+1 na CA.'],
      ['Specialized Design', 'Proficiência em uma perícia e em uma ferramenta.'],
    ],
  },

  // ---------------------------------------------------------------- secundárias
  {
    slug: 'golias', name: 'Golias', en: 'Goliath', tier: 'secundaria', main: true,
    short: 'reduz dano com uma reação, resiste a frio',
    about: ['Gente das montanhas, alta como um portal, que mede a vida pelas vitórias. Um golias se lembra do placar de tudo, inclusive do que os outros já esqueceram que era competição.'],
    places: [['Sparta', 'o espírito competitivo encontrou ali um lar'], ['Argos', 'viajantes e guardas de caravana']],
    life: [
      'Em Sparta, disputam corridas, lutas e levantamento de pedra antes mesmo do treino oficial. Perder não é vergonha; desistir é.',
      'Vencer trapaceando não conta. Um golias que ganha por sorte costuma pedir outra rodada.',
    ],
    traits: [
      ["Stone's Endurance", 'Como reação ao sofrer dano, rola 1d12 + Constituição e reduz o dano nesse valor. Usos iguais ao bônus de proficiência por descanso longo.'],
      ['Powerful Build', 'Conta como um tamanho maior para carregar, empurrar e erguer.'],
      ['Mountain Born', 'Resistência a dano de frio, e altitude não incomoda.'],
    ],
  },
  {
    slug: 'leonino', name: 'Leonino', en: 'Leonin', tier: 'secundaria', main: true,
    short: 'garras e um rugido que amedronta',
    about: ['Leões que andam de pé, de juba farta e orgulho maior ainda. São territoriais e formam algumas das famílias mais antigas de Sparta.'],
    places: [['Sparta', 'famílias antigas e influentes'], ['Argos', 'de passagem, com as caravanas']],
    life: [
      'Cada família tem sua casa, suas terras e sua história de batalha, contada em voz alta nas refeições. Quem entra numa casa leonina sem ser anunciado ouve o rugido antes da pergunta.',
      'A honra é da família, não da pessoa. Um feito engrandece todos, e uma covardia também mancha todos.',
    ],
    traits: [
      ['Claws', 'Ataque desarmado de 1d4 + Força, cortante.'],
      ["Hunter's Instincts", 'Proficiência em Atletismo, Intimidação, Percepção ou Sobrevivência.'],
      ['Daunting Roar', 'Com uma ação bônus, criaturas à escolha a até 10 pés fazem teste de Sabedoria ou ficam amedrontadas até o fim do seu próximo turno. 1 uso por descanso curto ou longo.'],
    ],
  },
  {
    slug: 'bugbear', name: 'Bugbear', en: 'Bugbear', tier: 'secundaria', main: true,
    short: 'braços longos, Furtividade e dano extra em quem ainda não agiu',
    about: ['Enormes, peludos e assustadoramente silenciosos. Quem só conhece bugbears de história espera brutamontes; quem já viu um trabalhar sabe que o perigo é não ver.'],
    places: [['Sparta', 'batedores e mestres de emboscada'], ['Limnai', 'couro e forja pesada']],
    life: [
      'O exército os quer nas patrulhas de reconhecimento. Fora dele, trabalham nos curtumes e nas oficinas de Limnai, onde os braços compridos valem por dois ajudantes.',
      'Falam baixo por costume. Entre bugbears, gritar é sinal de que algo deu muito errado.',
    ],
    traits: [
      ['Long-Limbed', 'No seu turno, ataques corpo a corpo alcançam 5 pés a mais.'],
      ['Surprise Attack', 'Uma vez por turno, 2d6 de dano extra em quem ainda não agiu no combate.'],
      ['Sneaky', 'Proficiência em Furtividade.'],
    ],
  },
  {
    slug: 'centauro', name: 'Centauro', en: 'Centaur', tier: 'secundaria', main: true,
    short: 'cascos e investida',
    about: ['Metade gente, metade cavalo, e inteiros quando correm. Nenhuma mensagem viaja mais depressa por terra do que a levada por um centauro.'],
    places: [
      ['Sparta', 'mensageiros, patrulheiros e cavalaria'],
      ['Geronthai', 'fazem a ronda das trilhas da montanha'],
      ['Athenas', 'astrônomos e mensageiros'],
      ['Lamia', 'centauros das planícies do norte'],
    ],
    life: [
      'Os de Sparta vivem em patrulha, e os de Athenas passam as noites olhando o céu e os dias levando cartas. Os das planícies do norte seguem o gado e o tempo, e entram na cidade só para negociar.',
      'Oferecer montaria a um centauro, ou pedir para montar nele, é uma ofensa em qualquer região.',
    ],
    traits: [
      ['Hooves', 'Ataque desarmado de 1d6 + Força, contundente.'],
      ['Charge', 'Depois de andar 30 pés em linha reta e acertar o alvo corpo a corpo, ataca com os cascos como ação bônus.'],
      ['Natural Affinity', 'Proficiência em Adestrar Animais, Medicina, Natureza ou Sobrevivência.'],
    ],
  },
  {
    slug: 'firbolg', name: 'Firbolg', en: 'Firbolg', tier: 'secundaria', main: true,
    short: 'fica invisível por um instante e conjura duas magias',
    about: ['Gigantes gentis, de fala mansa, que preferem não ser notados. Costumam saber que você está na floresta muito antes de você saber que ela tem dono.'],
    places: [
      ['Mytilene', 'guardiões das florestas ao redor da cidade'],
      ['Eresos', 'vigiam a floresta de pedra'],
      ['Athenas', 'herbalistas, alquimistas e bibliotecários'],
    ],
    life: [
      'Em Lesbos, zelam pelo Código de Ártemis e cuidam para que nenhuma espécie desapareça. Um caçador que mata além da conta recebe a visita de um firbolg, educada na primeira vez.',
      'Os de Athenas trocaram a mata pelos livros, mas tratam as estantes do mesmo jeito: com silêncio, paciência e desconfiança de quem chega correndo.',
    ],
    traits: [
      ['Hidden Step', 'Com uma ação bônus, fica invisível até o começo do próximo turno ou até atacar. Usos iguais ao bônus de proficiência por descanso longo.'],
      ['Firbolg Magic', 'Conjura Detect Magic e Disguise Self, cada uma 1 vez por descanso longo.'],
      ['Speech of Beast and Leaf', 'Animais e plantas entendem o que você diz, e você tem vantagem para influenciá-los.'],
    ],
  },
  {
    slug: 'loxodonte', name: 'Loxodonte', en: 'Loxodon', tier: 'secundaria', main: true,
    short: 'pele grossa, tromba e calma contra medo e encanto',
    about: ['Povo-elefante de memória prodigiosa. Um loxodonte pode levar um dia para responder, mas a resposta costuma encerrar o assunto.'],
    places: [['Athenas', 'mediadores e professores']],
    life: [
      'São chamados para resolver disputas porque lembram exatamente o que cada lado disse, inclusive há vinte anos. Muitos ensinam, e poucos alunos esquecem a aula.',
      'Vivem em grupos de famílias próximas e guardam luto por muito tempo. O nome de um morto continua sendo dito à mesa.',
    ],
    traits: [
      ['Natural Armor', 'Sem armadura, a CA pode ser 12 + Constituição.'],
      ['Trunk', 'A tromba segura objetos, agarra e dá ataques desarmados, mas não usa armas nem escudo.'],
      ['Loxodon Serenity', 'Vantagem contra ficar enfeitiçado ou amedrontado.'],
    ],
  },
  {
    slug: 'satiro', name: 'Sátiro', en: 'Satyr', tier: 'secundaria', main: true,
    short: 'cabeçada, saltos maiores, Atuação e Persuasão',
    about: ['Chifres, cascos de bode e uma flauta sempre à mão. Onde há festa há um sátiro, e às vezes a festa só começou por causa dele.'],
    places: [
      ['Kythera', 'músicos e donos de vinhedos'],
      ['Skandeia', 'recebem os navios com música no cais'],
      ['Thebes', 'presentes em toda festa, vinhedo e taverna'],
    ],
    life: [
      'Os vinhedos dos sátiros de Kythera produzem alguns dos melhores vinhos que existem, e o segredo de cada um é assunto sério, talvez o único.',
      'Muitos largam tudo por semanas para seguir Iakchos, o avatar errante de Dionísio, e voltam com histórias que ninguém consegue confirmar.',
    ],
    traits: [
      ['Ram', 'Cabeçada de 1d6 + Força, contundente.'],
      ['Mirthful Leaps', 'Ao saltar, rola 1d8 e soma o resultado, em pés, à distância.'],
      ['Reveler', 'Proficiência em Atuação e Persuasão.'],
    ],
  },
  {
    slug: 'tabaxi', name: 'Tabaxi', en: 'Tabaxi', tier: 'secundaria', main: true,
    short: 'garras, escalada e arrancada',
    about: ['Felinos ágeis, movidos por curiosidade. Um tabaxi pode atravessar o Egeu por causa de uma pergunta e perder o interesse no dia em que descobre a resposta.'],
    places: [['Mytilene', 'procurados para as caçadas difíceis'], ['Amphipolis', 'rastreadores das florestas do norte']],
    life: [
      'Caçam por gosto e por ofício. Nas expedições do norte vão na frente, no alto das árvores, e voltam contando o que viram com detalhes demais.',
      'Guardam poucas coisas e muitas histórias. Um troféu bonito é trocado sem dor; uma boa história, nunca de graça.',
    ],
    traits: [
      ['Claws', 'Ataque desarmado de 1d6 + Força, cortante.'],
      ['Climber', 'Escala com o mesmo deslocamento com que anda.'],
      ['Feline Agility', 'Dobra o deslocamento por um turno. Recupera ao passar um turno parado.'],
    ],
  },
  {
    slug: 'locathah', name: 'Locathah', en: 'Locathah', tier: 'secundaria', main: true,
    short: 'nada, respira na água e tem escamas duras',
    about: ['Povo-peixe de escamas duras e poucas palavras. Entre os povos do mar, são os que mais aparecem na superfície, porque é preciso alguém para fazer o trabalho.'],
    places: [['Skyros', 'pescadores e mergulhadores, lado a lado com os humanos']],
    life: [
      'Vivem da pesca, do mergulho e da troca: pérola e coral por madeira, metal e vinho. Em Skyros, as crianças humanas e locathah aprendem a nadar juntas, e não é difícil adivinhar quem ganha.',
      'Não ficam longe da água. Uma viagem por terra precisa de rio, poço ou tina no caminho.',
    ],
    traits: [
      ['Swimmer', 'Nada 30 pés.'],
      ['Limited Amphibiousness', 'Respira ar e água, mas precisa ficar submerso ao menos uma vez a cada 4 horas.'],
      ['Natural Armor', 'Sem armadura, a CA pode ser 12 + Destreza.'],
    ],
  },
  {
    slug: 'minotauro', name: 'Minotauro', en: 'Minotaur', tier: 'secundaria', main: true,
    short: 'chifres que ferem e empurram',
    about: ['Força, chifres e uma teimosia que virou elogio. Um minotauro que decide segurar uma posição só sai dela carregado.'],
    places: [['Sparta', 'presença comum nas linhas de frente']],
    life: [
      'Servem onde o choque é pior e são respeitados por isso. Entre soldados, dizer que alguém "é meio minotauro" significa que não adianta discutir.',
      'Têm um senso de direção que não falha. Muitos se divertem com as histórias de labirinto, porque nunca entenderam como alguém se perde em um.',
    ],
    traits: [
      ['Horns', 'Chifrada de 1d6 + Força, perfurante.'],
      ['Goring Rush', 'Depois de acertar com a ação Atacar, empurra o alvo até 10 pés com uma ação bônus, se ele falhar num teste de Força.'],
      ['Labyrinthine Recall', 'Sempre sabe onde fica o norte e tem vantagem para se orientar ou rastrear.'],
    ],
  },
  {
    slug: 'lupino', name: 'Lupino', en: 'Lupino (Wolfolk)', tier: 'secundaria', main: true,
    short: 'o povo-lobo: mordida e faro apurado',
    about: ['O povo-lobo, também chamado de wolfolk. Não são gente que vira lobo: nascem assim, de focinho, pelo e faro, e ficam ofendidos com a confusão.'],
    places: [['Amphipolis', 'rastreadores nas florestas da fronteira'], ['Lamia', 'mercenários e guias das planícies']],
    life: [
      'Vivem em alcateias pequenas, na faixa de mata e planície do norte, e se mudam com a caça e com o frio. A alcateia não é só de sangue: quem divide o inverno com ela faz parte.',
      'Conhecem as pessoas pelo cheiro antes do rosto. Mentir para um lupino é possível, mas dá trabalho.',
    ],
    traits: [DV, ['Bite', 'Mordida de 1d6 + Força, perfurante.'], ['Keen Senses', 'Especialização em Percepção.']],
  },
  {
    slug: 'shifter', name: 'Shifter', en: 'Shifter', tier: 'secundaria', main: true,
    short: 'assume traços de fera por 1 minuto',
    about: ['Parecem humanos de olhar inquieto, até a fera subir à superfície: pelo, presas, garras, e por um minuto quem manda é o instinto.'],
    places: [['Sparta', 'a fera é vista como bênção de Ares']],
    life: [
      'Em Sparta, ninguém pede a um shifter que se controle. A transformação é celebrada como toque de Ares, e muitos soldados querem lutar ao lado de um.',
      'Em outras regiões, eles aprendem cedo a avisar antes. A lua não os obriga a nada, mas a raiva às vezes sim.',
    ],
    traits: [
      DV,
      ['Bestial Instincts', 'Proficiência em Acrobacia, Atletismo, Intimidação ou Sobrevivência.'],
      ['Shifting', 'Com uma ação bônus, transforma-se por 1 minuto e ganha PV temporários iguais a duas vezes o bônus de proficiência. Usos iguais ao bônus por descanso longo. O aspecto é escolhido na criação.'],
    ],
    variants: {
      title: 'Aspectos', head: ['Aspecto', 'Durante a transformação'],
      rows: [
        ['Beasthide', 'mais 1d6 PV temporários e +1 na CA'],
        ['Longtooth', 'presas de 1d6 + Força, que atacam também com ação bônus'],
        ['Swiftstride', '+10 pés de deslocamento e uma reação para se afastar sem provocar ataque'],
        ['Wildhunt', 'vantagem em testes de Sabedoria, e ninguém por perto tem vantagem contra você'],
      ],
    },
  },
  {
    slug: 'tritao', name: 'Tritão', en: 'Triton', tier: 'secundaria', main: true,
    short: 'nada, respira na água e controla ar e mar',
    about: ['Povo do mar fundo, de pele azulada e postura de quem está sempre representando alguém importante. Vêm de Atlantis e servem a Poseidon.'],
    places: [['Skyros', 'aparecem no porto quase todos os dias'], ['Chios', 'o maior porto ligado a Atlantis']],
    life: [
      'Sobem para negociar pérolas, coral e tesouros naufragados, e voltam antes de criar raízes. Sobre a vida lá embaixo, respondem com educação e não contam nada.',
      'Levam a sério as oferendas a Poseidon. Um capitão que zarpa sem fazer a sua não deve esperar ajuda de um tritão.',
    ],
    traits: [
      ['Amphibious', 'Respira ar e água, e nada 30 pés.'],
      ['Guardian of the Depths', 'Resistência a dano de frio.'],
      ['Control Air and Water', 'Conjura Fog Cloud; no nível 3, Gust of Wind; no nível 5, Water Walk. Cada uma 1 vez por descanso longo.'],
    ],
  },
  {
    slug: 'genasi-agua', name: 'Genasi da Água', en: 'Genasi (Water)', tier: 'secundaria', main: true,
    short: 'nada, respira na água e usa magia de água',
    about: ['Gente com o mar no sangue: cabelo que ondula sem vento, pele sempre fresca, voz que lembra maré. Muitos acreditam que nasceram tocados pelo próprio Poseidon.'],
    places: [['Chios', 'muitas famílias têm parentes em Atlantis'], ['Skyros', 'mergulhadores e gente de barco']],
    life: [
      'Nascem em famílias de qualquer povo que viva do mar, e uma criança assim é recebida como bom sinal para os barcos da casa.',
      'Em terra, andam com um cantil cheio mesmo sem sede. Para um genasi, um litro de água já é uma arma.',
    ],
    traits: [
      ['Amphibious', 'Respira ar e água, e nada 30 pés.'],
      ['Acid Resistance', 'Resistência a dano ácido.'],
      ['Call to the Wave', 'Conhece o truque Water Whip, um chicote feito da água mais próxima. No nível 3, conjura Create or Destroy Water; no nível 5, Riptide, que arrasta quem está na água. Cada uma 1 vez por descanso longo.'],
    ],
  },
  {
    slug: 'meio-elfo', name: 'Meio-elfo', en: 'Half-Elf', tier: 'secundaria', main: false,
    short: 'duas perícias e proteção contra encanto',
    about: ['Têm um pé em cada povo e jeito para conversar com os dois. Vivem mais que os humanos e bem menos que os elfos, e costumam brincar que escolheram a melhor parte.'],
    places: [['Kythera', 'muito numerosos, frutos de gerações de amores'], ['Athenas', 'presentes em todas as camadas da cidade']],
    life: [
      'Em Kythera, são bardos, atores e anfitriões, e ninguém pergunta de que lado veio a orelha pontuda. Em Athenas, fazem a ponte entre povos que não se entenderiam sozinhos.',
      'Costumam ter família em mais de uma cidade, e festas em todas elas.',
    ],
    traits: [DV, ['Fey Ancestry', 'Vantagem contra ficar enfeitiçado, e magia não faz você dormir.'], ['Skill Versatility', 'Proficiência em duas perícias à escolha.']],
    mix: 'Não combina com Elfo.',
  },
  {
    slug: 'meio-orc', name: 'Meio-orc', en: 'Half-Orc', tier: 'secundaria', main: false,
    short: 'aguenta de pé com 1 PV e crítico mais forte',
    about: ['Herdaram o fôlego orc e um talento para levantar quando todo mundo já deu a luta por encerrada.'],
    places: [['Thebes', 'numerosos entre os gladiadores']],
    life: [
      'Nas arenas de Thebes, muitos viraram ídolos, com nome gritado pela plateia e rosto pintado em taça de vinho.',
      'A fama ajuda e atrapalha. Um meio-orc que só quer ser padeiro ainda ouve, toda semana, a pergunta sobre quando vai estrear.',
    ],
    traits: [DV, ['Relentless Endurance', 'Ao cair a 0 PV sem morrer na hora, fica com 1 PV. 1 uso por descanso longo.'], ['Savage Attacks', 'Num crítico corpo a corpo, rola um dado de dano da arma a mais.']],
    mix: 'Não combina com Orc.',
  },

  // ---------------------------------------------------------------- terciárias
  {
    slug: 'aasimar', name: 'Aasimar', en: 'Aasimar', tier: 'terciaria', main: false,
    short: 'toque divino, com asas e dano extra',
    about: [
      'Pessoas tocadas por algo divino. Às vezes há um deus na árvore da família; às vezes ninguém sabe explicar. O sinal aparece no corpo: um brilho, uma marca, um calor que não passa.',
      'O aspecto varia com a origem do toque. A luz é o mais conhecido, por causa do Santuário, mas existem aasimar de tempestade, de veneno e até de sombra.',
    ],
    places: [['Santuario de Apolo', 'mais comuns ali do que em qualquer outro lugar'], ['Mykonos', 'famílias vêm para o parto perto da ilha sagrada']],
    life: [
      'Nas Cíclades, uma criança aasimar é motivo de festa, e muitas crescem entre os monges do sol. Longe dali, a atenção pesa: todo mundo quer uma bênção, um conselho ou um milagre.',
      'Muitos saem de casa cedo, uns para descobrir que deus os tocou, outros para não ouvir mais essa pergunta.',
    ],
    traits: [
      DV,
      ['Celestial Resistance', 'Resistência ao tipo de dano do seu aspecto.'],
      ['Celestial Legacy', 'Uma vez por turno, ao acertar um ataque, causa 1d6 de dano a mais, e o alvo pode sofrer a condição do aspecto por 2 turnos (teste de Constituição). Usos iguais ao bônus de proficiência por descanso curto ou longo.'],
      ['Celestial Fervor', 'Uma vez por descanso longo, transforma-se por 1 minuto: ganha asas, brilha, causa dano extra e fere quem está a até 10 pés.'],
    ],
    variants: {
      title: 'Aspectos', head: ['Aspecto', 'O que acontece com o alvo'],
      rows: [
        ['Radiant', 'brilha: não fica invisível e sofre −1d4 nos ataques'],
        ['Lightning', 'não pode usar reações'],
        ['Fire', 'pega fogo: 1d4 por turno, até apagar com uma ação'],
        ['Cold', 'perde 10 pés de deslocamento'],
        ['Thunder', 'fica surdo'],
        ['Poison', 'fica envenenado'],
        ['Acid', 'sofre −2 na CA'],
        ['Psychic', 'sofre −1d4 nos testes de resistência'],
        ['Necrotic', 'não recupera pontos de vida'],
      ],
    },
    mix: 'Só um aspecto por personagem.',
  },
  {
    slug: 'tiefling', name: 'Tiefling', en: 'Tiefling', tier: 'terciaria', main: false,
    short: 'marca de um deus, com magias e resistência',
    about: [
      'Chifres, cauda, olhos de cor impossível: um tiefling traz no corpo a marca de um deus. Ela pode passar de pais para filhos ou, mais raramente, surgir na Forja de Hephaestus.',
      'A aparência varia com a origem. Os de Elis são magros a ponto de parecer esqueletos, com um ar de quem já morreu, e é por causa deles que muita gente desconfia de todos.',
    ],
    places: [
      ['Elis', 'ninguém os olha com estranhamento'],
      ['Kyllene', 'habitantes do porto, acostumados com gente de fora'],
      ['Athenas', 'ali o que se sabe vale mais do que a aparência'],
      ['Forja de Hephaestus', 'casos raros, vistos como especialmente favorecidos'],
    ],
    life: [
      'Em Elis, um tiefling é só mais um vizinho. Em Athenas, é julgado pelo que sabe. No resto do país, depende da estalagem.',
      'Por isso os que viajam costumam ter um bom chapéu, uma boa história ou os dois.',
    ],
    traits: [
      DV,
      ['Fiendish Resistance', 'Resistência ao tipo de dano da sua linhagem.'],
      ['Otherworldly Presence', 'Conhece o truque Thaumaturgy.'],
      ['Fiendish Legacy', 'Um truque e duas magias da linhagem, cada magia 1 vez por descanso longo. A habilidade é Carisma.'],
    ],
    variants: {
      title: 'Linhagens', head: ['Linhagem', 'Truque', 'Nível 3', 'Nível 5'],
      rows: [
        ['Fire, infernal', 'Fire Bolt', 'Hellish Rebuke', 'Darkness'],
        ['Necrotic, ctônica', 'Chill Touch', 'False Life', 'Ray of Enfeeblement'],
        ['Poison, abissal', 'Poison Spray', 'Ray of Sickness', 'Hold Person'],
        ['Cold, gélida', 'Ray of Frost', 'Ice Knife', 'Crystal Hail'],
        ['Lightning, da tempestade', 'Lightning Bow', 'Chromatic Orb', 'Lightning Spear'],
        ['Thunder, do trovão', 'Message', 'Thunderwave', 'Shatter'],
        ['Psychic, dos sussurros', 'Vicious Mockery', 'Dissonant Whispers', 'Suggestion'],
        ['Acid, corrosiva', 'Acid Splash', 'Grease', 'Acid Arrow'],
      ],
    },
    mix: 'Só uma linhagem por personagem.',
  },
  {
    slug: 'ressurgido', name: 'Ressurgido', en: 'Reborn', tier: 'terciaria', main: false,
    short: 'morreu e voltou',
    about: ['Morreram e voltaram. Alguns lembram de tudo, outros só de uma voz ou de um cheiro, e quase todos trazem uma cicatriz que não fecha direito.'],
    places: [
      ['Elis', 'apenas vizinhos que já conhecem o outro lado'],
      ['Kyllene', 'vivem e trabalham no porto'],
      ['Linou', 'cuidam dos campos à noite, sem cansaço'],
    ],
    life: [
      'Em Elis, a morte é parte do caminho, e quem fez a volta não assusta ninguém. Em outras regiões causam medo, e muitos escondem a condição.',
      'Não precisam dormir nem comer, mas vários mantêm o costume. Dizem que é por educação.',
    ],
    traits: [
      ['Deathless Nature', 'Resistência a veneno, vantagem contra veneno, doença e nos testes contra a morte. Não precisa comer, beber, respirar nem dormir, e termina o descanso longo em 4 horas.'],
      ['Knowledge from a Past Life', 'Soma 1d6 a um teste de perícia depois de ver o d20. Usos iguais ao bônus de proficiência por descanso longo.'],
    ],
    mix: 'Soma-se a qualquer raça: conta o que aconteceu com você, não de quem você nasceu.',
  },
  {
    slug: 'dhampir', name: 'Dhampir', en: 'Dhampir', tier: 'terciaria', main: false,
    short: 'mordida de vampiro e anda pelas paredes',
    about: ['Meio vivos, meio algo mais. Têm sangue quente, presas discretas e uma fome que cada um aprende a administrar do seu jeito.'],
    places: [['Elis', 'confortáveis entre os vivos e os mortos'], ['Kyllene', 'negociam em silêncio, por escrito']],
    life: [
      'São reservados até para os padrões de Elis. Preferem trabalhar à noite, falar pouco e combinar tudo antes, principalmente a refeição.',
      'Fora da região, raramente dizem o que são. Quem viaja com um costuma descobrir quando ele já está no teto.',
    ],
    traits: [
      DV,
      ['Deathless Nature', 'Não precisa respirar.'],
      ['Spider Climb', 'Escala com o mesmo deslocamento com que anda. No nível 3, anda por paredes e tetos com as mãos livres.'],
      ['Vampiric Bite', 'Mordida de 1d4 + Constituição. Ao acertar, pode se fortalecer: recupera PV iguais ao dano ou soma esse valor ao próximo teste ou ataque. Usos iguais ao bônus de proficiência por descanso longo.'],
    ],
    mix: 'Soma-se a qualquer raça.',
  },
  {
    slug: 'draconato', name: 'Draconato', en: 'Dragonborn', tier: 'terciaria', main: false,
    short: 'sopro de dragão e, no nível 5, asas',
    about: [
      'Os dragões verdadeiros sumiram há séculos, mas a forma deles aparece em gente. Quem vive muito tempo no calor da Forja de Hephaestus, perto da fera acorrentada, às vezes muda: surgem escamas, focinho, um fogo no peito.',
      'O povo chama isso de bênção do dragão. Quem tem porte médio vira draconato.',
    ],
    places: [
      ['Forja de Hephaestus', 'onde a transformação acontece'],
      ['Epidauros', 'ferreiros e trabalhadores da forja'],
      ['Chora', 'mineiros que sonham em servir na Forja'],
    ],
    life: [
      'Em Epidauros, são vistos como escolhidos. A maioria trabalha perto do fogo, que já não os incomoda, e trata o ofício como agradecimento.',
      'Todo draconato foi outra coisa antes, ou é filho de quem foi. É por isso que a raça se mistura com qualquer outra.',
    ],
    traits: [
      DV,
      ['Draconic Ancestry', 'Escolhe ácido, frio, fogo, elétrico ou veneno: tem resistência a esse dano, e o sopro usa o mesmo tipo.'],
      ['Breath Weapon', 'Troca um dos ataques por um sopro em cone de 15 pés ou linha de 30. Causa 1d10, metade se o alvo passar em Destreza, e sobe para 2d10, 3d10 e 4d10 nos níveis 5, 11 e 17. Usos iguais ao bônus de proficiência por descanso longo.'],
      ['Draconic Flight', 'No nível 5, cria asas por 10 minutos, 1 vez por descanso longo.'],
    ],
    mix: 'Não combina com Kobold.',
  },
  {
    slug: 'kobold', name: 'Kobold', en: 'Kobold', tier: 'terciaria', main: false,
    short: 'um draconato menor e mais ágil',
    about: ['A mesma bênção do dragão, em corpos pequenos. Um kobold é um draconato em escala menor, com metade do sopro e o dobro da pressa.'],
    places: [
      ['Hydrea', 'estivadores e construtores do Estaleiro dos Kobolds'],
      ['Forja de Hephaestus', 'onde a transformação acontece'],
      ['Epidauros', 'nas oficinas, onde ninguém mais alcança'],
    ],
    life: [
      'Trabalham em bando e dividem tudo, do lanche à culpa. O estaleiro deles em Hydrea faz barcos rápidos e resistentes, e ninguém entende direito como cabem tantos lá dentro.',
      'Têm orgulho da forma que receberam e pouca paciência com quem os confunde com monstro de caverna.',
    ],
    traits: [
      DV,
      ['Draconic Ancestry', 'Escolhe ácido, frio, fogo, elétrico ou veneno: tem resistência a esse dano, e o sopro usa o mesmo tipo.'],
      ['Lesser Breath', 'Sopro em cone de 15 pés: 1d6, metade se o alvo passar em Destreza, e sobe para 2d6, 3d6 e 4d6 nos níveis 5, 11 e 17. Usos iguais ao bônus de proficiência por descanso longo.'],
      ['Kobold Agility', '+5 pés de deslocamento. Desengaja ou se esconde com uma ação bônus e atravessa o espaço de criaturas maiores.'],
    ],
    mix: 'Não combina com Draconato.',
  },
];

export const TIERS: { tier: Tier; title: string; note: string }[] = [
  { tier: 'principal', title: 'Principais', note: 'Vêm dos livros e são a base do personagem.' },
  { tier: 'secundaria', title: 'Secundárias', note: 'Somam-se à principal. Quase todas também podem ser a principal.' },
  { tier: 'terciaria', title: 'Terciárias', note: 'Marcas que mudam alguém: um toque divino, a marca de um deus, uma volta da morte. Só entram como mistura.' },
];

export const raceBySlug = (slug: string) => RACES.find((r) => r.slug === slug);
export const raceHref = (r: Race) => `/racas/${r.slug}`;
export const TIER_LABEL: Record<Tier, string> = { principal: 'Principal', secundaria: 'Secundária', terciaria: 'Terciária' };
