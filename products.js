/* =========================================================
   PRODUTOS DO SITE
   ---------------------------------------------------------
   Para ADICIONAR um produto: copie um bloco { ... }, cole no topo
   da lista e troque os dados. Não esqueça a vírgula entre os blocos.
   Para REMOVER: apague o bloco inteiro.
   Para PAUSAR sem apagar: coloque  active: false

   Campos:
     id          -> identificador único, sem espaços nem acentos (vira o endereço da página)
     name        -> nome do produto
     store       -> amazon | shopee | mercadolivre | aliexpress | magalu | kabum | outros
     category    -> eletronicos | informatica | casa | beleza | moda | cozinha | esportes | infantil | outros
     oldPrice    -> preço original (use ponto nos centavos: 199.90)
     price       -> preço promocional
     image       -> URL da imagem principal
     gallery     -> (opcional) lista com outras fotos, aparece na página do produto
     link        -> SEU LINK DE AFILIADO
     description -> descrição do produto
     coupon      -> (opcional) código ou texto do cupom. Deixe "" se não houver
     couponInfo  -> (opcional) regra do cupom, ex.: "R$ 20 OFF acima de R$ 150"
     priceFrom   -> (opcional) false tira o "a partir de" (use quando o anúncio tem um preço só)
     priceNote   -> (opcional) observação sobre o preço, mostrada na página do produto
     dayDeal     -> true para aparecer em "Ofertas do dia"
     featured    -> true para aparecer no banner de destaque da página inicial
     date        -> data em que a oferta foi adicionada (AAAA-MM-DD), usada em "mais recentes"
     active      -> true (visível) ou false (oculto)

   O percentual de desconto é calculado automaticamente.

   As 20 ofertas abaixo foram escolhidas no portal de afiliados da Shopee
   (conta Compras Inteligentes) em 02/12/2026: desconto de 20% ou mais,
   nota 4,5 ou mais e muitas vendas. Os links foram gerados por essa conta. Preços mudam: confira de tempos em tempos.

   Para pegar novos produtos: affiliate.shopee.com.br > Oferta > Oferta de
   produto > busque o produto > "Obter link" > copie o link s.shopee.com.br/...
   Para a foto: na página do produto na Shopee, clique com o botão direito
   na foto > "Copiar endereço da imagem".
   ========================================================= */
(function () {
  // Monta o endereço da foto da Shopee a partir do código da imagem
  var img = function (code) { return "https://down-br.img.susercontent.com/file/" + code; };

  window.PRODUCTS = [
    /* ---------------- ELETRÔNICOS ---------------- */
    {
      id: "fone-sem-fio-pro5-cancelamento-ruido",
      name: "Fone de Ouvido Sem Fio PRO5 com Cancelamento de Ruído",
      store: "shopee", category: "eletronicos",
      oldPrice: 189.00, price: 42.98,
      image: img("br-11134207-7r98o-m712dqkqe0xc50"),
      gallery: [img("br-11134207-7r98o-lqq5w2bd3rbz07"), img("br-11134207-7r98o-lqq5w2bd9dlr52"), img("br-11134207-7r98o-lqq5w2bcvbxb51")],
      link: "https://s.shopee.com.br/9fMvr4lMC6",
      description: "Fone Bluetooth sem fio com cancelamento de ruído e pareamento pop-up, compatível com iPhone e Android.\nMais de 100 mil vendidos, nota 4,7. Loja HerberT Eletrônico.",
      priceNote: "Entre R$ 42,98 e R$ 48,98, conforme o modelo escolhido.",
      coupon: "", couponInfo: "",
      dayDeal: true, featured: true, date: "2026-12-02", active: true
    },
    {
      id: "fone-sem-fio-cancelamento-ruido-popup",
      name: "Fone Bluetooth Sem Fio com Cancelamento de Ruído",
      store: "shopee", category: "eletronicos",
      oldPrice: 199.00, price: 40.30,
      image: img("sg-11134201-7rffm-m4f5wo6pi7mjaa"),
      gallery: [img("sg-11134201-7rfgq-m4f5wr636fsz75"), img("sg-11134201-7rfgt-m4f5wt9a322p9a"), img("sg-11134201-7rfhm-m4f5wv4pccg4fd")],
      link: "https://s.shopee.com.br/5AuWUoBM6n",
      description: "Fone intra-auricular Bluetooth com cancelamento de ruído e conexão pop-up com o celular.\nMais de 100 mil vendidos, nota 4,8. Loja JX VERDE.",
      priceFrom: false,
      coupon: "", couponInfo: "",
      dayDeal: false, featured: false, date: "2026-12-02", active: true
    },
    {
      id: "smartwatch-t800-ultra-2",
      name: "Smartwatch T800 Ultra 2 Max à Prova d'Água",
      store: "shopee", category: "eletronicos",
      oldPrice: 155.00, price: 43.99,
      image: img("sg-11134201-7rdym-lxrzfhio6fhl9d"),
      gallery: [img("sg-11134201-7rdvf-lxrzfimcn688b1"), img("sg-11134201-7rdwk-lxrzfjgvbp1m29"), img("sg-11134201-7rdyp-lxrzfk1ok1i723")],
      link: "https://s.shopee.com.br/8VAySxT3nG",
      description: "Relógio inteligente esportivo T800 Ultra 2 Max, resistente à água, com modos de exercício e notificações do celular.\nMais de 100 mil vendidos, nota 4,7. Loja -BML-.",
      priceNote: "Entre R$ 43,99 e R$ 65,88. O anúncio também tem outros modelos de relógio (S20), com preços diferentes.",
      coupon: "", couponInfo: "",
      dayDeal: true, featured: false, date: "2026-12-02", active: true
    },
    /* ---------------- INFORMÁTICA ---------------- */
    {
      id: "mouse-sem-fio-bluetooth-rgb-recarregavel",
      name: "Mouse Sem Fio Recarregável RGB (2,4 GHz + Bluetooth)",
      store: "shopee", category: "informatica",
      oldPrice: 38.00, price: 17.98,
      image: img("sg-11134201-8258o-mts6opcfhceia2"),
      gallery: [img("sg-11134201-8258z-mts6op6r3o5ee9"), img("sg-11134201-825at-mts6op1yww0605"), img("sg-11134201-8259s-mts6oowvx24g52")],
      link: "https://s.shopee.com.br/6L6TszEljU",
      description: "Mouse sem fio com duas conexões (receptor nano 2,4 GHz e Bluetooth), luz RGB e bateria recarregável.\nMais de 100 mil vendidos, nota 4,9. Loja ADS-store.",
      priceNote: "Entre R$ 17,98 e R$ 24,99, conforme a cor.",
      coupon: "", couponInfo: "",
      dayDeal: true, featured: false, date: "2026-12-02", active: true
    },
    {
      id: "kit-teclado-e-mouse-sem-fio-recarregavel",
      name: "Kit Teclado e Mouse Sem Fio Recarregável",
      store: "shopee", category: "informatica",
      oldPrice: 98.99, price: 39.69,
      image: img("br-11134207-7r98o-mbofl4hbm2ef45"),
      gallery: [img("br-11134207-7r98o-mbgmk8gttjvm93"), img("br-11134207-7r98o-mbofl4hbngyv0d"), img("br-11134207-7r98o-mbh5w9ltnk3c2d")],
      link: "https://s.shopee.com.br/4VephcqcA8",
      description: "Teclado e mouse sem fio recarregáveis, com até 150 horas de bateria. Funcionam com notebook, tablet e celular.\nMais de 20 mil vendidos, nota 4,9. Loja TechBarato SHOP.",
      priceNote: "Entre R$ 39,69 e R$ 43,69, conforme a cor.",
      coupon: "", couponInfo: "",
      dayDeal: false, featured: false, date: "2026-12-02", active: true
    },
    /* ---------------- CASA E DECORAÇÃO ---------------- */
    {
      id: "abajur-touch-recarregavel-led",
      name: "Abajur Touch Recarregável com LED Ajustável",
      store: "shopee", category: "casa",
      oldPrice: 99.79, price: 32.99,
      image: img("br-11134207-7r98o-mbpku4t6ql3t16"),
      gallery: [img("br-11134207-7r98o-mbperpaq5k61d8"), img("br-11134207-7r98o-mbperpaq6yqhd5"), img("br-11134207-7r98o-mbperpaq9rvd28")],
      link: "https://s.shopee.com.br/8fUOfJ0Knj",
      description: "Luminária de mesa sem fio em aço, com controle por toque, luz LED quente ajustável e recarga por USB.\nMais de 60 mil vendidos, nota 4,8. Loja Nova Link.",
      priceFrom: false,
      coupon: "", couponInfo: "",
      dayDeal: false, featured: true, date: "2026-12-02", active: true
    },
    {
      id: "jogo-de-lencol-400-fios",
      name: "Jogo de Lençol 400 Fios Toque Acetinado",
      store: "shopee", category: "casa",
      oldPrice: 160.00, price: 15.89,
      image: img("br-11134207-7r98o-m82atd2bm5f53a"),
      gallery: [img("br-11134207-7r98o-m9q0s0jz169ube"), img("br-11134207-7r98o-m82atd2ay9e9d5"), img("br-11134207-7r98o-m82atd2b2h3l96")],
      link: "https://s.shopee.com.br/7pvHfmzBUV",
      description: "Jogo de lençol de 400 fios com toque suave e acetinado, em 2 ou 3 peças. Tamanhos de berço, solteiro, casal, queen e king.\nMais de 300 mil vendidos, nota 4,8. Loja Nosso Lar Enxovais.",
      priceNote: "R$ 15,89 é o tamanho berço em uma cor específica. Solteiro sai por cerca de R$ 28, casal e queen por cerca de R$ 38, e king por cerca de R$ 42.",
      coupon: "", couponInfo: "",
      dayDeal: true, featured: false, date: "2026-12-02", active: true
    },
    /* ---------------- BELEZA ---------------- */
    {
      id: "beauty-of-joseon-revive-eye-serum",
      name: "Sérum para Olhos Beauty of Joseon Revive (Ginseng + Retinal)",
      store: "shopee", category: "beleza",
      oldPrice: 111.25, price: 38.98,
      image: img("sg-11134207-8259u-mrqkxrp0z85if5"),
      gallery: [img("sg-11134207-825au-mrqkxrp1kao042"), img("sg-11134207-8259k-mrqkxrp17nk5e4"), img("sg-11134207-821dq-mgm1qc8xnqq7ad")],
      link: "https://s.shopee.com.br/5qADI7X81l",
      description: "Sérum coreano para a área dos olhos com ginseng e retinal. Disponível em 10 ml e 30 ml.\nLoja oficial koksara.kbeauty. Mais de 40 mil vendidos, nota 5,0.",
      priceNote: "R$ 38,98 é o tamanho de 10 ml. O de 30 ml sai por R$ 73,21. Produto importado: pode haver cobrança de impostos.",
      coupon: "", couponInfo: "",
      dayDeal: true, featured: false, date: "2026-12-02", active: true
    },
    {
      id: "perfume-masculino-attracione-men",
      name: "Perfume Masculino Attracione Men",
      store: "shopee", category: "beleza",
      oldPrice: 57.13, price: 57.13,
      image: img("sg-11134201-7repr-m2v3wdwedwcb1f"),
      gallery: [img("br-11134207-7r98o-m2v6qcb36t3p19"), img("br-11134207-7r98o-m2v6qcb3m9cla5"), img("br-11134207-7r98o-m2v6qcb36scz23")],
      link: "https://s.shopee.com.br/5qADI81rCY",
      description: "Perfume masculino Attracione Men, vendido pela loja oficial da marca.\nMais de 70 mil vendidos, nota 4,8.",
      priceFrom: false,
      priceNote: "R$ 55,98 com o cupom da loja.",
      coupon: "", couponInfo: "",
      dayDeal: false, featured: false, date: "2026-12-02", active: true
    },
    /* ---------------- MODA ---------------- */
    {
      id: "camiseta-masculina-insider-light",
      name: "Camiseta Masculina Insider Light T-Shirt",
      store: "shopee", category: "moda",
      oldPrice: 189.00, price: 54.00,
      image: img("sg-11134201-8259i-mslnre341czs50"),
      gallery: [img("sg-11134201-825a8-mslnre0m0su940"), img("sg-11134201-8258l-mslnre0cf955d0"), img("sg-11134201-8259s-mslnre0zirr53e")],
      link: "https://s.shopee.com.br/8AY84RRlhU",
      description: "Camiseta masculina Light T-Shirt da Insider, leve e confortável para o dia a dia.\nLoja oficial INSIDER. Mais de 20 mil vendidos, nota 4,9.",
      priceNote: "R$ 54,00 vale para algumas cores e tamanhos. Outras opções chegam a R$ 189,00.",
      coupon: "", couponInfo: "",
      dayDeal: false, featured: false, date: "2026-12-02", active: true
    },
    {
      id: "mochila-executiva-expansivel-notebook",
      name: "Mochila Executiva Expansível para Notebook",
      store: "shopee", category: "moda",
      oldPrice: 99.98, price: 99.98,
      image: img("br-11134207-820la-mu7g0m7pk9vl21"),
      gallery: [img("br-11134207-7r98o-m20a86un1cys55"), img("br-11134207-7r98o-m20a86un8dt0f9"), img("br-11134207-7r98o-m1w7amozoy4x92")],
      link: "https://s.shopee.com.br/1qe4WoKoY6",
      description: "Mochila grande e reforçada da Romantic Crown, expansível, com espaço para notebook. Serve para trabalho e viagem.\nMais de 100 mil vendidos, nota 5,0. Loja Romantic Crown.",
      priceFrom: false,
      priceNote: "R$ 94,99 pagando no Pix.",
      coupon: "", couponInfo: "",
      dayDeal: true, featured: true, date: "2026-12-02", active: true
    },
    /* ---------------- COZINHA ---------------- */
    {
      id: "mixer-eletrico-batedor-2-em-1",
      name: "Mixer Elétrico Batedor 2 em 1 para Café e Bebidas",
      store: "shopee", category: "cozinha",
      oldPrice: 89.99, price: 17.75,
      image: img("sg-11134201-7rd48-lupf3z3a40mxf1"),
      gallery: [img("br-11134201-820la-mr34v6kcyghw97"), img("sg-11134201-7rd3s-lupf42ff87aked"), img("sg-11134201-7rd5i-lupf444qqgrtc9")],
      link: "https://s.shopee.com.br/7AfascVAfE",
      description: "Mini batedor elétrico 2 em 1 para espumar leite e café, misturar bebidas e bater clara de ovo.\nMais de 200 mil vendidos, nota 4,8. Loja Isabela Top.",
      priceFrom: false,
      coupon: "", couponInfo: "",
      dayDeal: true, featured: false, date: "2026-12-02", active: true
    },
    {
      id: "potes-de-vidro-hermeticos",
      name: "Conjunto de Potes de Vidro Herméticos",
      store: "shopee", category: "cozinha",
      oldPrice: 62.90, price: 20.16,
      image: img("br-11134207-820md-mucaft9u86bmd5"),
      gallery: [img("br-11134207-81zuc-mkwlfzi6oyrnbc"), img("br-11134207-820lu-moske1m4qgw325"), img("br-11134207-820m4-mvc7pbst6v43b6")],
      link: "https://s.shopee.com.br/1CQLSMVb9",
      description: "Potes de vidro com tampa hermética (kits de 2 a 10 peças) para marmita e mantimentos. Vão ao micro-ondas, ao freezer e ao forno.\nMais de 40 mil vendidos, nota 4,9. Loja Larsul.",
      priceNote: "R$ 20,16 é o kit com 2 potes de 370 ml. Kits com mais potes custam mais.",
      coupon: "", couponInfo: "",
      dayDeal: false, featured: false, date: "2026-12-02", active: true
    },
    {
      id: "kit-6-formas-silicone-air-fryer",
      name: "Kit 6 Formas de Silicone para Air Fryer",
      store: "shopee", category: "cozinha",
      oldPrice: 69.90, price: 12.49,
      image: img("br-11134207-81ztc-mk35l9kuakg158"),
      gallery: [img("br-11134207-81ztc-mk35l9isz7cw69"), img("br-11134207-81ztc-mk35l9jo9qtcb6"), img("br-11134207-81ztc-mk35l9ku95vl16")],
      link: "https://s.shopee.com.br/7fbrTYO7VH",
      description: "Formas de silicone antiaderentes com alça, feitas para a air fryer: facilitam a limpeza e protegem o cesto.\nMais de 100 mil vendidos, nota 4,6. Loja MVO Comércio de Variedades.",
      priceNote: "Entre R$ 12,49 e R$ 16,99, conforme a cor.",
      coupon: "", couponInfo: "",
      dayDeal: false, featured: false, date: "2026-12-02", active: true
    },
    /* ---------------- ESPORTES ---------------- */
    {
      id: "garrafa-termica-watersy-500ml",
      name: "Garrafa Térmica Watersy 500ml (48h Gelada)",
      store: "shopee", category: "esportes",
      oldPrice: 118.00, price: 27.98,
      image: img("br-11134207-820lb-msl12l6zbq4k5a"),
      gallery: [img("br-11134207-820lp-mstj6ve6ku854e"), img("br-11134207-81z1k-mgzondp8purk02"), img("br-11134207-820lm-msl12l6z8wzocb")],
      link: "https://s.shopee.com.br/BVqXnYg4P",
      description: "Garrafa térmica de 500 ml que mantém a bebida gelada por até 48 horas. Ideal para academia, futebol e o dia a dia.\nMais de 30 mil vendidos, nota 5,0. Loja Watersy Store.",
      priceNote: "Entre R$ 27,98 e R$ 59,00, conforme a cor.",
      coupon: "", couponInfo: "",
      dayDeal: true, featured: true, date: "2026-12-02", active: true
    },
    {
      id: "legging-esportiva-cintura-alta-bolso",
      name: "Calça Legging Esportiva Cintura Alta com Bolso",
      store: "shopee", category: "esportes",
      oldPrice: 169.99, price: 49.98,
      image: img("br-11134207-820ls-mw88uohinls03e"),
      gallery: [img("br-11134207-820l9-mn9ss5f3mrk467"), img("br-11134207-820mb-mr5djt39179i25"), img("br-11134207-820l4-msunkzdgg2dhc6")],
      link: "https://s.shopee.com.br/6L6Tt8oO1p",
      description: "Legging de cintura alta com bolso, tecido respirável e sem transparência, para academia, yoga e corrida.\nMais de 20 mil vendidos, nota 4,9. Loja FROOG-8.",
      priceNote: "R$ 49,98 é a opção mais barata. Algumas cores e os conjuntos com top chegam a R$ 169,99.",
      coupon: "", couponInfo: "",
      dayDeal: false, featured: false, date: "2026-12-02", active: true
    },
    /* ---------------- INFANTIL ---------------- */
    {
      id: "lousa-magica-lcd-infantil",
      name: "Lousa Mágica LCD Infantil para Desenhar",
      store: "shopee", category: "infantil",
      oldPrice: 40.00, price: 12.39,
      image: img("sg-11134201-7reo6-m8ggjvcs2vm99b"),
      gallery: [img("sg-11134201-7renf-m8ggjx1jkjsm9d"), img("sg-11134201-7rens-m8ggjyhzh7rlf0"), img("sg-11134201-7ren6-m8ggk00n983a56")],
      link: "https://s.shopee.com.br/6q2kU4UTpu",
      description: "Tablet de escrever e desenhar com tela LCD, em 8,5, 10 ou 12 polegadas. Apaga com um botão e não usa papel.\nMais de 200 mil vendidos, nota 4,8. Loja ZSZ Official Store.",
      priceNote: "Entre R$ 12,39 e R$ 16,99, conforme o tamanho (8,5 a 12 polegadas).",
      coupon: "", couponInfo: "",
      dayDeal: true, featured: false, date: "2026-12-02", active: true
    },
    {
      id: "mochila-escolar-infantil-creche",
      name: "Mochila Escolar Infantil para Creche e Pré-Escola",
      store: "shopee", category: "infantil",
      oldPrice: 79.90, price: 19.98,
      image: img("br-11134207-7r98o-lxv53l2fzgr601"),
      gallery: [img("br-11134207-7r98o-lxv53l2g0vbmb2"), img("br-11134207-7r98o-lxv53l2g29w246"), img("br-11134207-7r98o-lxv53l2fv91u1a")],
      link: "https://s.shopee.com.br/7fbrTbwRvc",
      description: "Mochila pequena para crianças da creche e da pré-escola, em vários modelos.\nMais de 9 mil vendidos, nota 4,7. Loja magazineurbano.",
      priceFrom: false,
      coupon: "", couponInfo: "",
      dayDeal: false, featured: false, date: "2026-12-02", active: true
    },
    /* ---------------- OUTROS ---------------- */
    {
      id: "pasta-sanfonada-12-divisorias-a4",
      name: "Pasta Sanfonada A4 com 12 Divisórias",
      store: "shopee", category: "outros",
      oldPrice: 40.99, price: 11.89,
      image: img("br-11134207-7r98o-m3njv00ndrugd2"),
      gallery: [img("br-11134207-7r98o-m3njv00nf6ew34"), img("br-11134207-7r98o-m3njv00ngkzcd9"), img("br-11134207-7r98o-m3njv00nhzjsbe")],
      link: "https://s.shopee.com.br/7fbrTTUx61",
      description: "Pasta sanfonada tamanho A4 com 12 divisórias (ou versão prancheta) para organizar documentos da casa, do escritório ou da escola.\nMais de 100 mil vendidos, nota 4,9. Loja Good Buy Utilidades do Lar.",
      priceFrom: false,
      coupon: "", couponInfo: "",
      dayDeal: false, featured: false, date: "2026-12-02", active: true
    },
    {
      id: "jornal-pet-higienico-biodegradavel",
      name: "Jornal Pet Higiênico Biodegradável",
      store: "shopee", category: "outros",
      oldPrice: 28.00, price: 17.80,
      image: img("br-11134207-7r98o-mddbabnmy2peb8"),
      gallery: [img("br-11134207-7r98o-mddbabnmwo4ye2"), img("br-11134207-7r98o-mddbabnn53jm8d")],
      link: "https://s.shopee.com.br/8AY84XL0sl",
      description: "Folhas de jornal higiênico para pets, biodegradáveis, atóxicas e que não mancham. Kits de 50 a 200 folhas.\nMais de 70 mil vendidos, nota 4,8. Loja Print Park.",
      priceNote: "O valor muda conforme a quantidade de folhas do kit (50 a 200).",
      coupon: "", couponInfo: "",
      dayDeal: false, featured: false, date: "2026-12-02", active: true
    }
  ];
})();
