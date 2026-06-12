export type Station = {
  id: string
  index: number
  kanji: string
  romaji: string
  name: string
  role: string
  element: string
  theme: {
    /* primary accent color used across the section */
    accent: string
    /* deep background color for the section */
    bg: string
    /* readable text color */
    text: string
  }
  image?: string
  folclore: string
  emAssai: string
  design: string
  /* short label for the HUD tooltip */
  hud: string
}

/* The journey: 10 immersive stations (portal + 8 yokai + casa/kura finale) */
export const STATIONS: Station[] = [
  {
    id: 'kabukimon',
    index: 0,
    kanji: '冠木門',
    romaji: 'Kabukimon',
    name: 'Floresta dos Yokai',
    role: 'A Fronteira do Domínio',
    element: 'O Portal',
    theme: { accent: '#c8a96e', bg: '#0d1b0f', text: '#e8d5b0' },
    hud: 'Portal',
    folclore:
      'O Kabukimon é uma estrutura de portão civil — a entrada de uma vila protegida, de um território sob cuidado humano. Diferente do Torii sagrado, ele honra a história de Assaí: uma colônia administrativa e produtiva.',
    emAssai:
      'Ao cruzar a viga superior — a kabuki — você recebe uma comunicação não verbal precisa: está entrando em um território com suas próprias regras. As regras da natureza e do folclore.',
    design:
      'Madeira de reflorestamento carbonizada pela técnica Shou Sugi Ban: uma barreira natural contra fungos, cupins e umidade, sem vernizes químicos.',
  },
  {
    id: 'kodama',
    index: 1,
    kanji: '木霊',
    romaji: 'Kodama',
    name: 'Kodama',
    role: 'O Espírito das Árvores',
    element: 'Árvores Centenárias',
    theme: { accent: '#4a9b6f', bg: '#0a1f12', text: '#dff3e4' },
    image: '/yokai/kodama.png',
    hud: 'Kodama',
    folclore:
      'O Kodama é a consciência que habita árvores de grande porte e longevidade. Uma árvore que abriga um Kodama é reconhecida pelo eco peculiar que o vento produz em seus galhos.',
    emAssai:
      'Representa a aliança ancestral entre os imigrantes japoneses e as árvores que encontraram ao chegar. Os pioneiros preservaram determinadas árvores por respeito intuitivo — as guardiãs vivas do início de tudo.',
    design:
      'Esculturas em ferrocimento abrigam um sensor de umidade do solo. Quando a árvore entra em estresse hídrico, o eco emitido pela estação diminui gradualmente — a crise ecológica torna-se perceptível aos sentidos.',
  },
  {
    id: 'kappa',
    index: 2,
    kanji: '河童',
    romaji: 'Kappa',
    name: 'Kappa',
    role: 'O Guardião das Águas',
    element: 'Nascentes e Córregos',
    theme: { accent: '#4aa3b8', bg: '#08171f', text: '#d6eef5' },
    image: '/yokai/kappa.png',
    hud: 'Kappa',
    folclore:
      'Ser anfíbio com bico de tartaruga e uma depressão em forma de prato no topo da cabeça, sempre preenchida com água. Sua força depende diretamente do nível de água nesse prato — se secar, o Kappa fica indefeso.',
    emAssai:
      'Foco na preservação das nascentes e córregos do entorno urbano — recursos hídricos que sustentaram as primeiras lavouras dos imigrantes e que hoje sofrem pressão de impermeabilização.',
    design:
      'O prato na cabeça funciona como pluviômetro artístico. A água do telhado da Casa de Chá é canalizada para o Jardim de Chuva do Kappa. Quando o prato esvazia, a floresta pede água.',
  },
  {
    id: 'tanuki',
    index: 3,
    kanji: '狸',
    romaji: 'Tanuki',
    name: 'Tanuki',
    role: 'O Mestre da Prosperidade',
    element: 'Solo Fértil e Colheita',
    theme: { accent: '#d99a4e', bg: '#1f1408', text: '#f5e3cb' },
    image: '/yokai/tanuki.png',
    hud: 'Tanuki',
    folclore:
      'Metamorfo por excelência, usa folhas como ferramentas mágicas. Suas oito virtudes incluem chapéu largo (proteção), olhos grandes (prudência), barriga protuberante (decisão corajosa) e saco de dinheiro (confiança na prosperidade).',
    emAssai:
      'Homenageia a metamorfose radical que os pioneiros operaram na paisagem: de floresta densa a campos férteis, de terra estranha a lar. Uma transformação que exigiu exatamente as oito virtudes do Tanuki.',
    design:
      'Área de convivência e piquenique ao ar livre, com mesas em madeira plástica reciclada e entalhes de folhas da Mata Atlântica. O espaço mais festivo do parque — desenhado para o encontro e a refeição compartilhada.',
  },
  {
    id: 'kitsune',
    index: 4,
    kanji: '狐',
    romaji: 'Kitsune',
    name: 'Kitsune',
    role: 'A Mensageira da Sabedoria',
    element: 'Memória e Tempo',
    theme: { accent: '#c8a96e', bg: '#160f06', text: '#f0e2c6' },
    image: '/yokai/kitsune.png',
    hud: 'Kitsune',
    folclore:
      'Mensageira do deus Inari. Sua distinção está no número de caudas: quanto mais caudas, mais anos vividos, mais segredos guardados. A Kitsune de nove caudas tem memória eterna e vê o passado e o futuro.',
    emAssai:
      'Guardiã da memória da colonização. As nove caudas correspondem simbolicamente às nove décadas de história de Assaí — cada uma com suas lutas, conquistas e silêncios.',
    design:
      'Dois containers marítimos reciclados, tratados com Shou Sugi Ban, são a caixa de segredos da Kitsune. Projetores exibem documentários do acervo da colonização. O visitante entra em uma caixa de memória e sai com nove décadas no olhar.',
  },
  {
    id: 'tengu',
    index: 5,
    kanji: '天狗',
    romaji: 'Tengu',
    name: 'Tengu',
    role: 'O Vigilante Marcial',
    element: 'Picos e Horizontes',
    theme: { accent: '#5b7a99', bg: '#0a1018', text: '#d8e3ef' },
    image: '/yokai/tengu.png',
    hud: 'Tengu',
    folclore:
      'Mestre das artes marciais e da estratégia, habita os picos inacessíveis das montanhas e vigia os limites entre o mundo humano e o selvagem. Não tolera arrogância, mas guia os que chegam com respeito.',
    emAssai:
      'Símbolo de vigilância ambiental e visão estratégica de longo prazo. O Tengu é quem enxerga o território de cima — quem vê as conexões entre fragmentos florestais e cursos d\u2019água.',
    design:
      'No ponto de maior cota do parque, o mirante oferece vista panorâmica. Um painel interativo exibe em tempo real os dados dos sensores de todo o parque — o Tengu vê tudo. Adjacente está a Kura do Tengu.',
  },
  {
    id: 'amabie',
    index: 6,
    kanji: '海妖比売',
    romaji: 'Amabie',
    name: 'Amabie',
    role: 'A Profetiza da Saúde',
    element: 'Plantas Medicinais',
    theme: { accent: '#e8a0bf', bg: '#1d0d16', text: '#f7dfe9' },
    image: '/yokai/amabie.png',
    hud: 'Amabie',
    folclore:
      'Metade sereia, metade ave. Segundo o único registro histórico (Kyoto, 1846), emergiu das águas e disse: "Se houver boa colheita por seis anos e depois uma epidemia, mostre minha imagem às pessoas."',
    emAssai:
      'Guardiã da Horta Medicinal e da Casa de Chá. Representa a saúde pública como ato comunitário — o alimento cultivado com cuidado e o conhecimento botânico como formas concretas de proteção coletiva.',
    design:
      'A Horta cultiva espécies japonesas (shiso, gengibre, cúrcuma, yomogi) ao lado de PANCs brasileiras (ora-pro-nóbis, taioba, beldroega). A Casa de Chá serve chás das ervas e café filtrado de grãos locais.',
  },
  {
    id: 'tsukumogami',
    index: 7,
    kanji: '付喪神',
    romaji: 'Tsukumogami',
    name: 'Tsukumogami',
    role: 'O Espírito das Ferramentas',
    element: 'Ferramentas e Artefatos',
    theme: { accent: '#8aa1b0', bg: '#10141a', text: '#dde6ec' },
    image: '/yokai/tsukumogami.png',
    hud: 'Tsukumogami',
    folclore:
      'Qualquer objeto que complete 100 anos de existência, usado com cuidado, desenvolve consciência e ganha um espírito. Uma filosofia de design: nada é descartável, tudo tem potencial de alma.',
    emAssai:
      'Foco nas ferramentas agrícolas dos pioneiros da BRATAC — enxadas, foices, arados — e no paradoxo do lixo tecnológico: equipamentos descartados após poucos anos, muito antes de completar qualquer centena.',
    design:
      'Esculturas híbridas com ferramentas antigas doadas pelas famílias fundadoras e peças eletrônicas de logística reversa. A enxada que durou cem anos ao lado do laptop descartado em três. Nada se descarta — tudo se transforma.',
  },
  {
    id: 'yurei',
    index: 8,
    kanji: '幽霊',
    romaji: 'Yūrei',
    name: 'Yūrei',
    role: 'O Eco dos Ancestrais',
    element: 'Ancestralidade e Silêncio',
    theme: { accent: '#cfd6da', bg: '#1a1c1e', text: '#eef1f3' },
    image: '/yokai/yurei.png',
    hud: 'Yūrei',
    folclore:
      'Diferente do fantasma ocidental: não é horror, mas amor não concluído ou dever não cumprido. No festival de Obon, acende-se lanternas para guiar essas almas de volta para que dancem uma última vez com seus descendentes.',
    emAssai:
      'Homenagem silenciosa aos homens e mulheres que vieram de um país distante, construíram uma cidade em terra estranha, enfrentaram guerra, discriminação e luto — e deixaram como herança a cidade em que vivemos.',
    design:
      'O único espaço silencioso por projeto. Um jardim de pedras Karesansui, rastrilado em ondas concêntricas, com lanternas Kasuga-toro que se acendem ao entardecer. Depois de sete estações de movimento, a floresta pede silêncio.',
  },
  {
    id: 'casa-kura',
    index: 9,
    kanji: '一期一会',
    romaji: 'Ichi-go Ichi-e',
    name: 'Casa de Chá & Kura',
    role: 'Um encontro, uma oportunidade',
    element: 'Amabie & Tengu',
    theme: { accent: '#c8a96e', bg: '#0d1b0f', text: '#e8d5b0' },
    hud: 'Casa & Kura',
    folclore:
      'No Japão, o chá é ritual. No Paraná, o café foi sobrevivência. A Casa Amabie celebra os dois com igual reverência, sob o princípio Ichi-go Ichi-e: cada xícara servida é irrepetível.',
    emAssai:
      'A Kura do Tengu é o armazém dos tesouros culturais de Assaí: café de produtores locais, chás da Horta Amabie, souvenirs dos Yokai e publicações do acervo histórico da colonização.',
    design:
      'Exterior em Shou Sugi Ban, interior em madeira clara e luminosa. O Satori no Mado — uma janela circular que emoldura a Mata Atlântica como uma pintura viva, diferente a cada estação do ano.',
  },
]
