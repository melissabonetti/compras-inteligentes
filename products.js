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

   As ofertas abaixo foram escolhidas no portal de afiliados da Shopee
   (conta Compras Inteligentes) em 02/12/2026 e 03/12/2026: desconto de 20% ou mais,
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
    /* ---------------- NOVAS: CASA, COZINHA, NATAL, SOM, INFANTIL (03/12) ---------------- */
    {
      id: "luminaria-sensor-presenca-kit",
      name: "Kit Luminárias LED Sem Fio com Sensor de Presença",
      store: "shopee", category: "casa",
      oldPrice: 49.96, price: 24.96,
      image: img("br-11134207-81z1k-mfx1nwg2f404fb"),
      gallery: [img("br-11134207-81z1k-mfx1i14i9893ba"), img("br-11134207-81z1k-mfx1i14iamtj3c"), img("br-11134207-81z1k-mfx1i14ic1dzfc")],
      link: "https://s.shopee.com.br/2BGwJSGLpx",
      description: "Luminárias recarregáveis por USB que acendem sozinhas quando alguém passa. Boas para armário, escada e corredor.\nMais de 1 mil vendidos, nota 4,8.",
      priceNote: "R$ 24,96 é o kit mais em conta. Kits com mais unidades chegam a R$ 76,96.",
      coupon: "", couponInfo: "",
      dayDeal: true, featured: false, date: "2026-12-03", active: true
    },
    {
      id: "luminaria-touch-noturna-recarregavel",
      name: "Luminária Noturna de Toque Sem Fio Recarregável",
      store: "shopee", category: "casa",
      oldPrice: 30.00, price: 10.50,
      image: img("sg-11134201-23020-sfdtauo2grnvfc"),
      gallery: [img("sg-11134201-23020-ufhwrgp2grnv3d"), img("sg-11134201-23020-dr1epsp2grnv46"), img("sg-11134201-23020-1mwue8p2grnv5b")],
      link: "https://s.shopee.com.br/5VXO2KbjkH",
      description: "Luz redonda que acende com um toque, recarregável por USB, com ímã e adesivo para fixar na parede, no armário ou na cabeceira.\nMais de 5 mil vendidos, nota 4,9. Loja Hbparty.",
      priceNote: "R$ 10,50 é a opção mais simples; a de 3 cores sai R$ 21,00. Produto internacional: a entrega demora mais e pode haver imposto de importação.",
      coupon: "", couponInfo: "",
      dayDeal: false, featured: false, date: "2026-12-03", active: true
    },
    {
      id: "air-fryer-midea-widemax-45l",
      name: "Fritadeira Air Fryer Midea Widemax 4,5 L 1500 W",
      store: "shopee", category: "cozinha",
      oldPrice: 207.00, price: 196.65,
      image: img("br-11134207-81ztc-mkb02w27nn5u7b"),
      gallery: [img("br-11134207-81ztc-mkb02w27t9fm40"), img("br-11134207-81ztc-mkb02w27qgaqaa"), img("br-11134207-81ztc-mkb02w27p1qadf")],
      link: "https://s.shopee.com.br/2LaMVlFiV0",
      description: "Air fryer de 4,5 litros com interior de alumínio, em 127 V ou 220 V. Estocada e entregue pela Shopee.\nMais de 2 mil vendidos, nota 4,9.",
      priceFrom: false,
      priceNote: "R$ 196,65 é pagando no Pix. Nos outros meios sai R$ 207,00, em até 12x.",
      coupon: "", couponInfo: "",
      dayDeal: true, featured: false, date: "2026-12-03", active: true
    },
    {
      id: "jogo-panelas-legacy-ceramico-5-pecas",
      name: "Jogo de Panelas Legacy Antiaderente Cerâmico 5 Peças",
      store: "shopee", category: "cozinha",
      oldPrice: 262.90, price: 210.32,
      image: img("br-11134207-81z1k-mf2p13dpzuvbd9"),
      gallery: [img("br-11134207-81z1k-mf2p13dq5h53e2"), img("br-11134207-81z1k-mf2p13dq19fr5c")],
      link: "https://s.shopee.com.br/2Vtmi4F5A3",
      description: "Jogo de 5 panelas com revestimento cerâmico antiaderente e tampas de vidro. Estocado e entregue pela Shopee.\nMais de 10 mil vendidos, nota 4,9. Loja Na Web Group De Marcas.",
      priceFrom: false,
      priceNote: "R$ 210,32 é pagando no Pix. Nos outros meios sai R$ 262,90, em até 12x.",
      coupon: "", couponInfo: "",
      dayDeal: true, featured: false, date: "2026-12-03", active: true
    },
    {
      id: "cascata-led-natal-figuras",
      name: "Cascata de LED de Natal com Figuras (Estrela, Lua e Papai Noel)",
      store: "shopee", category: "natal",
      oldPrice: 49.49, price: 31.99,
      image: img("br-11134207-81z1k-mdyvmiiv7j7l50"),
      gallery: [img("br-11134207-7r98o-m1zmtt8d54rj9e"), img("br-11134207-81z1k-mdyvmiiv64n5ab")],
      link: "https://s.shopee.com.br/1LhpJvJWWq",
      description: "Cortina de luzes em cascata com figuras natalinas, para janela, sacada ou parede.\nMais de 30 mil vendidos, nota 4,9.",
      priceNote: "Entre R$ 31,99 e R$ 44,99, conforme o modelo.",
      coupon: "", couponInfo: "",
      dayDeal: true, featured: false, date: "2026-12-03", active: true
    },
    {
      id: "arvore-natal-branca-nevada-120cm",
      name: "Árvore de Natal Branca Nevada 120 cm com 110 Galhos",
      store: "shopee", category: "natal",
      oldPrice: 79.99, price: 39.99,
      image: img("br-11134207-7r98o-m23yaihto9g12c"),
      gallery: [img("br-11134207-820mh-mutubaol1gqq09"), img("br-11134207-7r98o-m23yaihth8lt72"), img("br-11134207-7r98o-m23yaihtfu1d95")],
      link: "https://s.shopee.com.br/1W1FWEItBt",
      description: "Árvore de Natal branca com efeito nevado, 1,20 m de altura e 110 galhos.\nMais de 6 mil vendidos, nota 4,8.",
      priceFrom: false,
      coupon: "", couponInfo: "",
      dayDeal: true, featured: false, date: "2026-12-03", active: true
    },
    {
      id: "caixa-som-bluetooth-al006",
      name: "Caixa de Som Bluetooth Portátil AL-006",
      store: "shopee", category: "eletronicos",
      oldPrice: 62.96, price: 31.96,
      image: img("sg-11134201-8260z-mkcuz65ruigy31"),
      gallery: [img("br-11134201-820m0-mr7p200rhlvr62"), img("sg-11134201-8260z-mkcuz95iv4sn8c")],
      link: "https://s.shopee.com.br/80EjGFESU4",
      description: "Caixinha de som Bluetooth compacta, que também toca MP3. Várias cores.\nMais de 10 mil vendidos, nota 4,9. Loja Ankco Shop.",
      priceNote: "Entre R$ 31,96 e R$ 34,96, conforme a cor.",
      coupon: "", couponInfo: "",
      dayDeal: false, featured: false, date: "2026-12-03", active: true
    },
    {
      id: "caixa-som-bluetooth-tws-led",
      name: "Caixa de Som Bluetooth Portátil TWS com LED e Rádio FM",
      store: "shopee", category: "eletronicos",
      oldPrice: 119.96, price: 50.96,
      image: img("br-11134207-820m8-mnd3euz4ngn858"),
      gallery: [img("br-11134207-820lz-mnd3euz1c2dce5"), img("br-11134207-820lu-mnd3euyu5lvoe4")],
      link: "https://s.shopee.com.br/8AY9SYDp97",
      description: "Caixa de som com luzes LED, rádio FM, entrada USB e cartão SD, e função TWS para parear duas caixas.\nMais de 5 mil vendidos, nota 4,9.",
      priceFrom: false,
      coupon: "", couponInfo: "",
      dayDeal: true, featured: false, date: "2026-12-03", active: true
    },
    {
      id: "labirinto-montessori-cores",
      name: "Brinquedo Educativo Labirinto Montessori de Cores",
      store: "shopee", category: "infantil",
      oldPrice: 59.99, price: 34.99,
      image: img("br-11134207-81z1k-mg5c82jyskcna1"),
      gallery: [img("br-11134207-820l5-mm346i0a2y9y16"), img("br-11134207-820m2-mm346i0a4cue43")],
      link: "https://s.shopee.com.br/8KrZerDBoA",
      description: "Labirinto de bolinhas para separar por cores, que ajuda na coordenação motora. Vários modelos.\nMais de 5 mil vendidos, nota 4,8.",
      priceNote: "R$ 34,99 é a opção mais em conta; o preço varia conforme o modelo.",
      coupon: "", couponInfo: "",
      dayDeal: false, featured: false, date: "2026-12-03", active: true
    },
    {
      id: "kit-montessori-madeira-formas",
      name: "Brinquedo Montessori de Madeira (Formas, Torre e Xilofone)",
      store: "shopee", category: "infantil",
      oldPrice: 31.99, price: 16.88,
      image: img("br-11134207-820m0-ms39vwxvvrie72"),
      gallery: [img("br-11134207-820ls-ms39vwxvx62u40"), img("br-11134207-820ll-mt3792igl4w466")],
      link: "https://s.shopee.com.br/8VAzrACYTD",
      description: "Brinquedos de madeira para os pequenos: prancha de formas geométricas, torre colorida e xilofone, separados ou em kit.\nQuase mil vendidos, nota 4,8.",
      priceNote: "R$ 16,88 é a opção mais em conta; os kits com mais de um brinquedo custam mais.",
      coupon: "", couponInfo: "",
      dayDeal: false, featured: false, date: "2026-12-03", active: true
    },
    {
      id: "suporte-notebook-regulavel",
      name: "Suporte para Notebook Regulável",
      store: "shopee", category: "informatica",
      oldPrice: 30.00, price: 19.99,
      image: img("br-11134201-7qukw-les42r9fykv33e"),
      gallery: [img("br-11134201-820m8-mr2b79vz864ma2"), img("br-11134201-7qukw-les447wixd0f20")],
      link: "https://s.shopee.com.br/8fUQ3TBv8G",
      description: "Base de plástico com regulagem de altura, para deixar a tela na altura dos olhos e ventilar o notebook. Branco, preto ou rosa.\nMais de 10 mil vendidos, nota 4,8.",
      priceNote: "R$ 19,99 na cor mais em conta; as outras chegam a R$ 30,00.",
      coupon: "", couponInfo: "",
      dayDeal: false, featured: false, date: "2026-12-03", active: true
    },
    /* ---------------- NOVAS: BELEZA (óleos, perfumes e cuidados) ---------------- */
    {
      id: "oleo-elseve-extraordinario-loreal",
      name: "Óleo Extraordinário L'Oréal Elseve 100 ml",
      store: "shopee", category: "beleza",
      oldPrice: 60.59, price: 36.90,
      image: img("br-11134207-820m1-mvnjz2y8ei9s55"),
      gallery: [img("br-11134207-820lg-mvnjz2y8r5ds32"), img("br-11134207-820ma-mvnjz2y8mxogd7"), img("br-11134207-820m4-mvnjz2y8pqtc4c")],
      link: "https://s.shopee.com.br/W8hnjzSVE",
      description: "Óleo finalizador antifrizz com proteção térmica, para nutrir e dar brilho aos fios.\nVendido pela loja oficial L'Oréal Paris. Mais de 70 mil vendidos, nota 4,9.",
      priceFrom: false,
      coupon: "", couponInfo: "",
      dayDeal: true, featured: false, date: "2026-12-03", active: true
    },
    {
      id: "oleo-nutritivo-3-em-1-ox-nutre",
      name: "Óleo Nutritivo 3 em 1 OX Nutre 120 ml",
      store: "shopee", category: "beleza",
      oldPrice: 41.90, price: 29.98,
      image: img("br-11134207-820lm-mvhtvo39eaypf8"),
      gallery: [img("br-11134201-820lj-mr0u9vjqvb4524"), img("sg-11134201-7rd6j-m7ciyhjb7kj088"), img("sg-11134201-7rd5s-m7ciyihzsth11d")],
      link: "https://s.shopee.com.br/20xVaUtkSV",
      description: "Óleo multifuncional OX para cabelo, corpo e unhas, que nutre e hidrata.\nVendido pela loja oficial Mundo da Lele. Mais de 100 mil vendidos, nota 4,9.",
      priceFrom: false,
      coupon: "", couponInfo: "",
      dayDeal: false, featured: false, date: "2026-12-03", active: true
    },
    {
      id: "hidratacao-ouro-marroquino-fina-maria",
      name: "Hidratação Ouro Marroquino Efeito Teia Fina Maria",
      store: "shopee", category: "beleza",
      oldPrice: 79.80, price: 39.90,
      image: img("sg-11134201-8259h-mvrwlketvcw589"),
      gallery: [img("br-11134207-820lo-mvnm7klncr9f1b"), img("br-11134207-820lm-mvlstqjjs4cgfa"), img("br-11134207-820lk-mvnm7klne5tva7")],
      link: "https://s.shopee.com.br/LpHbR05qD",
      description: "Tratamento capilar com óleos marroquinos que hidrata, reduz o frizz e dá brilho com efeito teia.\nMais de 80 mil vendidos, nota 4,9. Loja Distribuidora Oficial Fina Maria.",
      priceFrom: false,
      coupon: "", couponInfo: "",
      dayDeal: true, featured: false, date: "2026-12-03", active: true
    },
    {
      id: "oleo-rosa-mosqueta-10ml",
      name: "Óleo Vegetal de Rosa Mosqueta 10 ml",
      store: "shopee", category: "beleza",
      oldPrice: 14.99, price: 14.99,
      image: img("br-11134207-820lc-mo7r9h006ltu3f"),
      gallery: [img("br-11134207-820lx-mo7r9gzyz284bc"), img("br-11134207-820l8-mo7r9h083r417b"), img("br-11134207-820md-mo7r9h082cjl0a")],
      link: "https://s.shopee.com.br/BVrP80jBC",
      description: "Óleo vegetal puro de rosa mosqueta para pele, rosto, corpo, cabelos e unhas.\nMais de 40 mil vendidos, nota 4,9. Loja Império-UTO.",
      priceFrom: false,
      priceNote: "Sem desconto no momento. R$ 14,84 pagando no Pix.",
      coupon: "", couponInfo: "",
      dayDeal: false, featured: false, date: "2026-12-03", active: true
    },
    {
      id: "oleo-cachos-dos-sonhos-salon-line",
      name: "Óleo de Tratamento Cachos dos Sonhos Salon Line 50 ml",
      store: "shopee", category: "beleza",
      oldPrice: 21.00, price: 16.70,
      image: img("sg-11134201-8259l-mfuyrg0z35720f"),
      gallery: [img("sg-11134201-825a1-mfuyrg1c740aea")],
      link: "https://s.shopee.com.br/1CRCp1MWB",
      description: "Óleo de tratamento para cabelos cacheados, que nutre e ajuda a definir os cachos.\nVendido pela loja oficial Salon Line. Mais de 20 mil vendidos, nota 4,9.",
      priceFrom: false,
      coupon: "", couponInfo: "",
      dayDeal: false, featured: false, date: "2026-12-03", active: true
    },
    {
      id: "kit-terapia-capilar-coco-ricino-alecrim",
      name: "Kit Terapia Capilar Óleo de Coco + Rícino + Alecrim",
      store: "shopee", category: "beleza",
      oldPrice: 19.90, price: 9.90,
      image: img("sg-11134201-82587-mrk5utdsf56pd7"),
      gallery: [img("sg-11134201-8259y-mrk5uv0xyw3me0"), img("sg-11134201-8258o-mrk5uucsk64h6f"), img("sg-11134201-8258m-mrk5uv86j6yp89")],
      link: "https://s.shopee.com.br/AUw3i7nmsH",
      description: "Mistura de óleos de coco, rícino e alecrim (60 ml) para umectação e fortalecimento dos fios.\nMais de 3 mil vendidos, nota 4,8. Loja RC_Cosmeticos.",
      priceNote: "Entre R$ 9,90 e R$ 16,90, conforme o kit.",
      coupon: "", couponInfo: "",
      dayDeal: true, featured: false, date: "2026-12-03", active: true
    },
    {
      id: "perfume-attracione-feminino",
      name: "Perfume Feminino Attracione Woman",
      store: "shopee", category: "beleza",
      oldPrice: 169.00, price: 49.00,
      image: img("br-11134207-7r98o-m9g8de45a3w911"),
      gallery: [img("br-11134207-7r98o-m9g8de45bigp8f"), img("br-11134207-7r98o-m966w3vtdo8y4a"), img("br-11134207-7r98o-m966w3vthvya64")],
      link: "https://s.shopee.com.br/9zzn7CpgtC",
      description: "Versão feminina do perfume Attracione, vendida pela loja oficial da marca.\nMais de 10 mil vendidos, nota 4,8.",
      priceNote: "R$ 49,00 é a opção mais em conta. Kits com mais unidades chegam a R$ 135,00.",
      coupon: "", couponInfo: "",
      dayDeal: true, featured: false, date: "2026-12-03", active: true
    },
    {
      id: "body-splash-barbarius-primacial",
      name: "Body Splash Masculino Barbarius Primacial 200 ml",
      store: "shopee", category: "beleza",
      oldPrice: 43.54, price: 43.54,
      image: img("br-11134207-820m0-mukmdt0eigw203"),
      gallery: [img("br-11134207-820lo-mr09nzeq835z1a"), img("br-11134207-81zu6-mkv0dsq181s224"), img("br-11134207-820lw-mr09nzeq9hqf0e")],
      link: "https://s.shopee.com.br/AAJDJVp3YF",
      description: "Body splash masculino de fragrância amadeirada.\nVendido pela loja oficial Primacial. Mais de 50 mil vendidos, nota 4,7.",
      priceFrom: false,
      priceNote: "Sem desconto no momento. R$ 43,10 pagando no Pix.",
      coupon: "", couponInfo: "",
      dayDeal: false, featured: false, date: "2026-12-03", active: true
    },
    {
      id: "body-splash-arabe-ayra-primacial",
      name: "Body Splash Feminino Árabe Ayra Primacial 100 ml",
      store: "shopee", category: "beleza",
      oldPrice: 39.90, price: 24.90,
      image: img("br-11134207-820m1-mukoqlfdn280c5"),
      gallery: [img("br-11134207-7r98o-mc98jpmkcpgrf6"), img("br-11134207-820me-mqp5oycelmo1b1"), img("br-11134207-820m0-mqp5oyceitj509")],
      link: "https://s.shopee.com.br/5fqnxF6BgO",
      description: "Body splash feminino de inspiração árabe, com fragrância floral.\nVendido pela loja oficial Primacial. Mais de 20 mil vendidos, nota 4,8.",
      priceFrom: false,
      coupon: "", couponInfo: "",
      dayDeal: true, featured: false, date: "2026-12-03", active: true
    },
    {
      id: "body-splash-my-sweet-delight-barbours",
      name: "Body Splash My Sweet Delight Barbour's Beauty 200 ml",
      store: "shopee", category: "beleza",
      oldPrice: 54.90, price: 54.90,
      image: img("br-11134207-820lr-mq228ungk5c142"),
      gallery: [img("br-11134207-820m6-mq228unoy5fm3f"), img("br-11134207-820m5-mq228unozk024e"), img("br-11134207-820m1-mq228unowqv6f1")],
      link: "https://s.shopee.com.br/5qAE9Y5YLR",
      description: "Body splash de fragrância doce e fresca, um dos queridinhos da Barbour's Beauty.\nVendido pela loja oficial Barbour's Beauty. Mais de 30 mil vendidos, nota 4,8.",
      priceFrom: false,
      priceNote: "Sem desconto no momento. R$ 53,40 pagando no Pix.",
      coupon: "", couponInfo: "",
      dayDeal: false, featured: false, date: "2026-12-03", active: true
    },
    {
      id: "body-splash-cheiro-de-perigo-spoiler",
      name: "Body Splash Cheiro de Perigo Spoiler 200 ml",
      store: "shopee", category: "beleza",
      oldPrice: 99.90, price: 69.90,
      image: img("br-11134207-820lz-mts5mch6xtz64f"),
      gallery: [img("br-11134207-820lf-mts5mch7ah36fe"), img("br-11134207-820m4-mts5mch70n422b"), img("br-11134207-820lf-mts5mch721oi5c")],
      link: "https://s.shopee.com.br/1qe5ODKn2R",
      description: "Body splash feminino de fragrância marcante, para usar de dia e de noite.\nVendido pela loja oficial Spoiler. Mais de 8 mil vendidos, nota 4,9.",
      priceFrom: false,
      coupon: "", couponInfo: "",
      dayDeal: false, featured: false, date: "2026-12-03", active: true
    },
    {
      id: "kit-sos-hidratacao-ricino-salon-line",
      name: "Kit S.O.S Hidratação Óleo de Rícino Salon Line (Shampoo + Condicionador 1 L)",
      store: "shopee", category: "beleza",
      oldPrice: 73.50, price: 49.35,
      image: img("br-11134207-820l9-mq80n6l4qkub32"),
      gallery: [img("br-11134207-820mh-mq80n6l4p69vcc"), img("br-11134207-820mg-mpwv9cefhpts9c"), img("br-11134207-820li-mpwv9ceflxj457")],
      link: "https://s.shopee.com.br/20xVaWK9hU",
      description: "Shampoo e condicionador de 1 litro com óleo de rícino, para hidratar e fortalecer os fios.\nVendido pela loja oficial Salon Line. Mais de 80 mil vendidos, nota 4,9.",
      priceFrom: false,
      coupon: "", couponInfo: "",
      dayDeal: false, featured: false, date: "2026-12-03", active: true
    },
    {
      id: "hidratante-facial-kokeshi-pele-de-porcelana",
      name: "Hidratante Facial Pele de Porcelana Kokeshi 30 g",
      store: "shopee", category: "beleza",
      oldPrice: 42.90, price: 32.25,
      image: img("br-11134207-820m6-mq3n8g0o1ama14"),
      gallery: [img("br-11134207-820le-mq3n8g0o43r66c"), img("br-11134207-820mh-mq3n8g0o2p6q2b"), img("br-11134207-820m6-mq3n8g0nvocid3")],
      link: "https://s.shopee.com.br/2BGvmpJWMX",
      description: "Creme hidratante facial com extrato de arroz, para uma pele com aspecto uniforme e macio.\nVendido pela loja oficial Kokeshi. Mais de 100 mil vendidos, nota 4,9.",
      priceFrom: false,
      coupon: "", couponInfo: "",
      dayDeal: false, featured: false, date: "2026-12-03", active: true
    },
    {
      id: "creme-corporal-popozuda-termoativo",
      name: "Creme Corporal Termoativo Popozuda 200 g",
      store: "shopee", category: "beleza",
      oldPrice: 159.90, price: 79.90,
      image: img("br-11134207-820l7-mu2f856jdx4y80"),
      gallery: [img("br-11134207-820m8-mu2f856j435ub7"), img("br-11134207-820lw-mu2f856j2ole2e"), img("br-11134207-820la-mu2f856j6waq82")],
      link: "https://s.shopee.com.br/2LaLz8It1a",
      description: "Creme corporal com efeito de aquecimento, indicado pela marca para estrias e celulite.\nVendido pela loja oficial Popozuda. Mais de 20 mil vendidos, nota 4,9.",
      priceNote: "R$ 79,90 é a unidade. Kits chegam a R$ 289,90.",
      coupon: "", couponInfo: "",
      dayDeal: false, featured: false, date: "2026-12-03", active: true
    },
    {
      id: "locao-hidratante-cerave-473ml",
      name: "Loção Hidratante Corporal CeraVe 473 ml",
      store: "shopee", category: "beleza",
      oldPrice: 98.68, price: 98.68,
      image: img("br-11134207-820ll-mti5ca6mdn28b4"),
      gallery: [img("br-11134207-820m0-ms5v7qbr3nd147"), img("br-11134207-820lc-mtihsah3ucxt51"), img("br-11134207-820lp-mtif2m4xjf2997")],
      link: "https://s.shopee.com.br/2VtmBRIFgd",
      description: "Loção hidratante CeraVe de textura fluida, com ácido hialurônico e ceramidas.\nVendida pela loja oficial CeraVe. Mais de 9 mil vendidos, nota 4,9.",
      priceFrom: false,
      priceNote: "Sem desconto no momento.",
      coupon: "", couponInfo: "",
      dayDeal: false, featured: false, date: "2026-12-03", active: true
    },
    {
      id: "kit-13-pinceis-maquiagem",
      name: "Kit 13 Pincéis de Maquiagem Kabuki",
      store: "shopee", category: "beleza",
      oldPrice: 20.00, price: 11.98,
      image: img("br-11134207-820lk-mmvxxzgnjh1g4c"),
      gallery: [img("br-11134201-820m3-mr28t5d2w4cndf"), img("sg-11134201-81zwe-mirnjlxz84jq69"), img("sg-11134201-81ztx-mirnj0zcvcau29")],
      link: "https://s.shopee.com.br/30q2mMbvyP",
      description: "Conjunto com 13 pincéis de maquiagem para base, contorno, pó e sombra.\nVendido pela loja oficial ANA1108. Mais de 100 mil vendidos, nota 4,7.",
      priceFrom: false,
      coupon: "", couponInfo: "",
      dayDeal: true, featured: false, date: "2026-12-03", active: true
    },
    /* ---------------- NOVAS: NATAL ---------------- */
    {
      id: "papai-noel-escalador-musical",
      name: "Papai Noel Escalador Musical que Sobe na Corda",
      store: "shopee", category: "natal",
      oldPrice: 229.99, price: 67.79,
      image: img("br-11134207-820m8-mrgqfqm8stfpdf"),
      gallery: [img("br-11134207-81z1k-mgr3sq19crnoa7"), img("br-11134207-81z1k-mgr3sq1c8pol24"), img("br-11134207-81z1k-mgr3sq1ptjb48a")],
      link: "https://s.shopee.com.br/7fbrdFasKV",
      description: "Enfeite de Natal elétrico: o Papai Noel sobe e desce pela corda tocando música. Faz sucesso com as crianças e na decoração da árvore.\nMais de 7 mil vendidos, nota 4,9. Loja lampadasstore.",
      priceFrom: false,
      coupon: "", couponInfo: "",
      dayDeal: true, featured: true, date: "2026-12-03", active: true
    },
    {
      id: "cortina-led-fio-de-fada-300-leds",
      name: "Cortina de LED Fio de Fada 300 LEDs 3x3 m com Controle",
      store: "shopee", category: "natal",
      oldPrice: 39.00, price: 25.15,
      image: img("br-11134207-81z1k-me7jhbi32byad0"),
      gallery: [img("br-11134207-81z1k-me7jhbi3553642"), img("br-11134207-81z1k-me7564hda41v8f"), img("br-11134207-81z1k-me7jhbi33qiqe8")],
      link: "https://s.shopee.com.br/7Kz1Edc90P",
      description: "Cortina de luzes de fio de fada com 300 LEDs, 3 x 3 metros, 8 modos de iluminação e controle remoto. Ideal para janelas, paredes e festas de fim de ano.\nMais de 40 mil vendidos, nota 4,8. Loja Yasmin Universal.",
      priceNote: "Entre R$ 25,15 e R$ 33,75, conforme a cor.",
      coupon: "", couponInfo: "",
      dayDeal: true, featured: true, date: "2026-12-03", active: true
    },
    {
      id: "projetor-led-natalino-16-temas",
      name: "Projetor LED Natalino com 16 Temas",
      store: "shopee", category: "natal",
      oldPrice: 99.00, price: 39.88,
      image: img("br-11134207-820lg-mtw3amr9o4xu08"),
      gallery: [img("br-11134207-820lx-mtw3amr9cwea15"), img("br-11134207-820la-mtw3md5ficqp1a"), img("br-11134207-820l6-mtw3amr9h43m90")],
      link: "https://s.shopee.com.br/7pvHpYaEzW",
      description: "Projetor de luzes com 16 desenhos de Natal coloridos que giram na parede ou na fachada da casa. Decora sem precisar de escada nem fios pela casa toda.\nMais de 10 mil vendidos, nota 4,6. Loja PENGFA TECH.",
      priceFrom: false,
      coupon: "", couponInfo: "",
      dayDeal: true, featured: true, date: "2026-12-03", active: true
    },
    {
      id: "pisca-pisca-natal-100-leds-10m",
      name: "Pisca-Pisca de Natal 100 LEDs 10 m com 8 Funções",
      store: "shopee", category: "natal",
      oldPrice: 29.90, price: 11.99,
      image: img("sg-11134201-7rdyh-m0yj94qxv1hjb2"),
      gallery: [img("sg-11134201-7rdx8-m0yj95fcvawv43"), img("sg-11134201-7rdx4-m0yj97qbhwkw53"), img("sg-11134201-7rdvr-m0yj9a0664f8a0")],
      link: "https://s.shopee.com.br/7VIRQwbVfQ",
      description: "Cordão de pisca-pisca com 100 LEDs e 10 metros, 8 funções de iluminação e várias cores. Para a árvore, a varanda ou a vitrine.\nMais de 100 mil vendidos, nota 4,9. Loja ANJIN IMPORTS.",
      priceNote: "Entre R$ 11,99 e R$ 16,99, conforme a cor e a voltagem.",
      coupon: "", couponInfo: "",
      dayDeal: true, featured: false, date: "2026-12-03", active: true
    },
    /* ---------------- NOVAS: ELETRÔNICOS ---------------- */
    {
      id: "headphone-bluetooth-bateria-longa",
      name: "Headphone Bluetooth Sem Fio com Bateria de Longa Duração",
      store: "shopee", category: "eletronicos",
      oldPrice: 80.00, price: 46.99,
      image: img("br-11134207-820lw-mozd89yz0xdx96"),
      gallery: [img("sg-11134201-81zuw-mn2ybqxr7qbn74"), img("sg-11134201-81zw3-mn2ybrc6l7nme1"), img("sg-11134201-81zv9-mn2ybrbdhdl4d1")],
      link: "https://s.shopee.com.br/30q24fsdnc",
      description: "Headphone Bluetooth 5.0 sem fio, dobrável e com bateria de longa duração. Bom para música, aulas e chamadas.\nMais de 70 mil vendidos, nota 4,8. Loja Escolha Simples.",
      priceNote: "Entre R$ 46,99 e R$ 49,99, conforme a cor.",
      coupon: "", couponInfo: "",
      dayDeal: false, featured: false, date: "2026-12-03", active: true
    },
    {
      id: "fone-bluetooth-infantil-orelha-gatinho",
      name: "Fone Bluetooth Infantil Orelha de Gatinho com LED",
      store: "shopee", category: "eletronicos",
      oldPrice: 26.10, price: 26.10,
      image: img("sg-11134201-820nh-mnq01ce18zr689"),
      gallery: [img("sg-11134201-820lw-mnq01chwmgatbb"), img("sg-11134201-820mq-mnq01cm6xxxi00"), img("sg-11134201-820lb-mnq01dfc2i2q41")],
      link: "https://s.shopee.com.br/1gKeUFAVmX",
      description: "Fone sem fio com orelhinhas de gato e luz de LED, em várias cores. Ótima ideia de presente para crianças.\nMais de 20 mil vendidos, nota 4,9. Loja TOP SHOP ELETRONICO.",
      priceFrom: false,
      priceNote: "Sem desconto no momento; pode sair um pouco mais barato com os cupons da loja.",
      coupon: "", couponInfo: "",
      dayDeal: false, featured: false, date: "2026-12-03", active: true
    },
    /* ---------------- NOVAS: INFORMÁTICA ---------------- */
    {
      id: "carregador-turbo-20w-cabo-iphone",
      name: "Carregador Turbo 20W USB-C + Cabo para iPhone",
      store: "shopee", category: "informatica",
      oldPrice: 50.00, price: 18.49,
      image: img("sg-11134201-7rbkw-lpcg9rytbas79a"),
      gallery: [img("sg-11134201-7rbnb-lpcg9tmgw06562"), img("sg-11134201-7rbnk-lpcg9uqp94w889"), img("sg-11134201-7rbmp-lpcg9wgar01f83")],
      link: "https://s.shopee.com.br/1W1EHwB97W",
      description: "Fonte de carregamento rápido de 20 W com saída USB-C e cabo compatível com iPhone.\nMais de 70 mil vendidos, nota 4,8. Loja ZSZ_SHOP.",
      priceFrom: false,
      coupon: "", couponInfo: "",
      dayDeal: true, featured: false, date: "2026-12-03", active: true
    },
    {
      id: "power-bank-10000mah",
      name: "Carregador Portátil Power Bank 10.000 mAh",
      store: "shopee", category: "informatica",
      oldPrice: 37.49, price: 37.49,
      image: img("br-11134207-820lh-mw070kyygao120"),
      gallery: [img("br-11134207-7qukw-lgz1jaufe0ty23")],
      link: "https://s.shopee.com.br/1Lho5dBmSV",
      description: "Bateria externa universal para carregar o celular fora de casa, com versões de 10.000 e 5.000 mAh.\nMais de 80 mil vendidos, nota 4,6. Loja LUFEE ACESSÓRIOS.",
      priceFrom: false,
      priceNote: "R$ 36,49 pagando no Pix.",
      coupon: "", couponInfo: "",
      dayDeal: false, featured: false, date: "2026-12-03", active: true
    },
    /* ---------------- NOVAS: CASA E DECORAÇÃO ---------------- */
    {
      id: "saco-organizador-cobertores-roupas",
      name: "Saco Organizador para Cobertores e Roupas Anti-Poeira",
      store: "shopee", category: "casa",
      oldPrice: 30.00, price: 13.99,
      image: img("br-11134207-820me-ms990bs5pmo485"),
      gallery: [img("br-11134207-820ld-ms990bs5r18ke3"), img("br-11134207-820ln-ms990bs5v8xw15"), img("br-11134207-820lq-mqy49e5uqfpj4c")],
      link: "https://s.shopee.com.br/9AQfQ1hxZ2",
      description: "Caixa-saco dobrável com zíper e alças para guardar cobertores, edredons e roupas de frio, protegendo da poeira.\nMais de 300 mil vendidos, nota 4,9. Loja OnShopComercio.",
      priceFrom: false,
      coupon: "", couponInfo: "",
      dayDeal: true, featured: false, date: "2026-12-03", active: true
    },
    {
      id: "sapateira-desmontavel-4-ou-5-andares",
      name: "Sapateira Desmontável de 4 ou 5 Andares",
      store: "shopee", category: "casa",
      oldPrice: 50.00, price: 19.98,
      image: img("br-11134207-7r98o-m275pnv5hbnq94"),
      gallery: [img("br-11134207-7r98o-ls74wbln90l792"), img("br-11134207-7r98o-m275pnv5aati0c"), img("br-11134207-7r98o-m275pnv5bpdy29")],
      link: "https://s.shopee.com.br/907FDiiau1",
      description: "Sapateira multiuso de montar, sem ferramentas, com 4 ou 5 andares. Organiza sapatos, brinquedos e objetos.\nMais de 200 mil vendidos, nota 4,6. Loja DonaLarana Casa.",
      priceFrom: false,
      coupon: "", couponInfo: "",
      dayDeal: false, featured: false, date: "2026-12-03", active: true
    },
    {
      id: "prateleira-canto-banheiro",
      name: "Prateleira de Canto para Banheiro sem Furos",
      store: "shopee", category: "casa",
      oldPrice: 42.99, price: 11.45,
      image: img("br-11134207-81z1k-mfvb2gx4p34791"),
      gallery: [img("br-11134207-81z1k-mfvb2gx4qhondf"), img("br-11134207-81z1k-mfvb2gx4rw936b"), img("br-11134207-81z1k-mfvb2gx4tatjc2")],
      link: "https://s.shopee.com.br/4B1zSrDvXH",
      description: "Suporte de canto ou reto para shampoo e sabonete, em kits de 1 ou 2 peças, que se fixa na parede sem furar.\nMais de 100 mil vendidos, nota 4,7. Loja Papala Home Store.",
      priceFrom: false,
      coupon: "", couponInfo: "",
      dayDeal: false, featured: false, date: "2026-12-03", active: true
    },
    /* ---------------- NOVAS: BELEZA ---------------- */
    {
      id: "hidratante-labial-carmed",
      name: "Hidratante Labial Carmed",
      store: "shopee", category: "beleza",
      oldPrice: 23.90, price: 9.99,
      image: img("br-11134207-7r98o-m0ejjwwjyv1c68"),
      gallery: [img("br-11134207-820lp-mle2nmz5fwnab4"), img("br-11134207-81z1k-mfbckuaejkedf1"), img("br-11134207-81z1k-mfbckuaekyyt49")],
      link: "https://s.shopee.com.br/50b6SOAkqS",
      description: "Hidratante labial Carmed em várias versões e sabores, um dos queridinhos do momento. Bom para presentear.\nVendido pela loja oficial Droga Clara. Mais de 200 mil vendidos, nota 4,9.",
      priceNote: "Entre R$ 9,99 e R$ 34,90, conforme a versão e a quantidade.",
      coupon: "", couponInfo: "",
      dayDeal: true, featured: false, date: "2026-12-03", active: true
    },
    {
      id: "protetor-solar-hidrabene-fps70",
      name: "Protetor Solar Facial Clareador Hidrabene FPS 70",
      store: "shopee", category: "beleza",
      oldPrice: 59.90, price: 28.95,
      image: img("br-11134207-820m1-mvp0dwbg6jgg0a"),
      gallery: [img("br-11134207-820lk-mvoyqqp7n4zl6a"), img("br-11134207-820ly-mvp0dwbgar5s04"), img("br-11134207-820mf-mvoyqqp7rcox71")],
      link: "https://s.shopee.com.br/5AuWehA7VV",
      description: "Protetor solar facial FPS 70 com ação clareadora, para usar todos os dias.\nVendido pela loja oficial Hidrabene. Mais de 100 mil vendidos, nota 4,9.",
      priceNote: "R$ 28,95 é a unidade. Os kits saem por até R$ 111,27.",
      coupon: "", couponInfo: "",
      dayDeal: false, featured: false, date: "2026-12-03", active: true
    },
    {
      id: "gel-facial-kokeshi-gota-colageno",
      name: "Creme Gel Facial Gota de Colágeno Kokeshi 45 g",
      store: "shopee", category: "beleza",
      oldPrice: 63.90, price: 41.49,
      image: img("br-11134207-820lp-mrvgs50iy8zr1f"),
      gallery: [img("br-11134207-820lg-mrvgs50iwufb2a"), img("br-11134207-820lx-mrvgs50iznk791"), img("br-11134207-820le-mrvgs50ivfuv15")],
      link: "https://s.shopee.com.br/4fyG3mC1WQ",
      description: "Creme gel regenerador facial com colágeno, de textura leve, para hidratar a pele.\nVendido pela loja oficial Kokeshi. Mais de 80 mil vendidos, nota 4,9.",
      priceFrom: false,
      coupon: "", couponInfo: "",
      dayDeal: false, featured: false, date: "2026-12-03", active: true
    },
    /* ---------------- NOVAS: COZINHA ---------------- */
    {
      id: "liquidificador-mondial-turbo-l99",
      name: "Liquidificador Mondial Turbo L-99 550 W",
      store: "shopee", category: "cozinha",
      oldPrice: 107.35, price: 107.35,
      image: img("br-11134207-7r98o-mc83lzgst4gw71"),
      gallery: [img("br-11134207-7r98o-mc83lzgskp284e"), img("br-11134207-7r98o-mc83lzgsjahsc3"), img("br-11134207-7r98o-mc83lzgsrpwga7")],
      link: "https://s.shopee.com.br/4qHgG5BOBT",
      description: "Liquidificador Mondial de 550 W com 3 velocidades e função turbo.\nVendido pela loja oficial LOI BRASIL. Mais de 200 mil vendidos, nota 4,9.",
      priceFrom: false,
      priceNote: "Sem desconto no momento, mas é um dos liquidificadores mais vendidos da Shopee.",
      coupon: "", couponInfo: "",
      dayDeal: false, featured: false, date: "2026-12-03", active: true
    },
    {
      id: "cozedor-de-ovos-eletrico",
      name: "Cozedor de Ovos Elétrico a Vapor",
      store: "shopee", category: "cozinha",
      oldPrice: 100.00, price: 28.21,
      image: img("br-11134207-7r98o-mbxi2wd1amvtfc"),
      gallery: [img("br-11134207-7r98o-mbuwye1t2h7r11"), img("br-11134207-7r98o-mbuwye1t6ox320"), img("br-11134207-7r98o-mbuwye1t83hj63")],
      link: "https://s.shopee.com.br/1Lho5ep6zF",
      description: "Cozinha vários ovos de uma vez no vapor, no ponto certo, sem panela nem fogão.\nMais de 100 mil vendidos, nota 4,9. Loja PENGFA TECH.",
      priceNote: "Entre R$ 28,21 e R$ 36,99, conforme a cor e a voltagem.",
      coupon: "", couponInfo: "",
      dayDeal: true, featured: false, date: "2026-12-03", active: true
    },
    {
      id: "grill-sanduicheira-fama-750w",
      name: "Grill e Sanduicheira Fama 750 W",
      store: "shopee", category: "cozinha",
      oldPrice: 99.90, price: 49.90,
      image: img("sg-11134201-825bd-muw5iewyqdca83"),
      gallery: [img("sg-11134201-8258b-muw5if34xxj7f9"), img("sg-11134201-8258t-muw5if6o53b5d0"), img("sg-11134201-821f2-mgwuwyfluzgp80")],
      link: "https://s.shopee.com.br/1qe4gZnCyM",
      description: "Grill e sanduicheira com revestimento cerâmico antiaderente e 750 W de potência.\nVendido pela loja oficial Britânia. Mais de 20 mil vendidos, nota 4,9.",
      priceFrom: false,
      coupon: "", couponInfo: "",
      dayDeal: false, featured: false, date: "2026-12-03", active: true
    },
    /* ---------------- NOVAS: ESPORTES ---------------- */
    {
      id: "tenis-meia-feminino-calce-facil",
      name: "Tênis Meia Feminino Calce Fácil",
      store: "shopee", category: "esportes",
      oldPrice: 59.90, price: 29.90,
      image: img("br-11134207-820ma-mnx8czipq39ea6"),
      gallery: [img("br-11134207-7r98o-lzjvttlp3x5h7e"), img("br-11134207-7r98o-lzjvttlpjdc121"), img("br-11134207-7r98o-lklsn21npbj067")],
      link: "https://s.shopee.com.br/1gKeUGnqJL",
      description: "Tênis estilo meia, leve e confortável, que se calça sem cadarço. Para caminhada, academia e o dia a dia.\nMais de 400 mil vendidos, nota 4,7. Loja ESSER CALÇADOS.",
      priceNote: "Entre R$ 29,90 e R$ 32,90, conforme a cor e o tamanho.",
      coupon: "", couponInfo: "",
      dayDeal: true, featured: false, date: "2026-12-03", active: true
    },
    {
      id: "aparelho-abdominal-portatil-ventosas",
      name: "Aparelho de Abdominal Portátil com Ventosas",
      store: "shopee", category: "esportes",
      oldPrice: 109.00, price: 35.99,
      image: img("br-11134207-81z1k-mg93czpmz30ld9"),
      gallery: [img("br-11134207-7r98o-lyny5idv9kpx49"), img("br-11134207-7r98o-lyny5idvazadd2"), img("br-11134207-7r98o-lyny5idvcdutd5")],
      link: "https://s.shopee.com.br/qlXUjr10C",
      description: "Suporte de abdominal que gruda no chão com ventosas fortes, com 3 ajustes. Para treinar em casa.\nMais de 40 mil vendidos, nota 4,9. Loja DG Store1.",
      priceNote: "Entre R$ 35,99 e R$ 36,99.",
      coupon: "", couponInfo: "",
      dayDeal: false, featured: false, date: "2026-12-03", active: true
    },
    /* ---------------- NOVAS: MODA ---------------- */
    {
      id: "vestido-midi-algodao-com-bolsos",
      name: "Vestido Midi 100% Algodão com Bolsos",
      store: "shopee", category: "moda",
      oldPrice: 129.99, price: 37.99,
      image: img("br-11134207-7r98o-mabc3ibg01vd7b"),
      gallery: [img("br-11134207-7r98o-mabc3ibg1gftfc"), img("br-11134207-7r98o-mabc3ibg2v09e5"), img("br-11134207-820lj-mvf00cg9y7ltf4")],
      link: "https://s.shopee.com.br/gS7IQreLB",
      description: "Vestido midi de algodão, confortável e com bolsos, para usar no dia a dia.\nMais de 6 mil vendidos, nota 4,8. Loja Donna Ve.",
      priceNote: "Entre R$ 37,99 e R$ 39,99, conforme a cor e o tamanho.",
      coupon: "", couponInfo: "",
      dayDeal: false, featured: false, date: "2026-12-03", active: true
    },
    {
      id: "vestido-midi-duna-manga-bufante",
      name: "Vestido Midi Duna com Manga Bufante e Laço",
      store: "shopee", category: "moda",
      oldPrice: 190.00, price: 68.99,
      image: img("br-11134207-820lq-mvun78v1a802d3"),
      gallery: [img("br-11134207-820lx-msh7c2tq45qcd3"), img("br-11134207-820lo-mvun78v18tfmb5"), img("br-11134207-820ma-mvun78v10e0yce")],
      link: "https://s.shopee.com.br/2LaLHVgMb1",
      description: "Vestido midi acinturado com manga bufante e laço, bom para as festas de fim de ano.\nMais de 9 mil vendidos, nota 4,9. Loja AVIE MODA.",
      priceFrom: false,
      coupon: "", couponInfo: "",
      dayDeal: false, featured: false, date: "2026-12-03", active: true
    },
    /* ---------------- NOVAS: INFANTIL ---------------- */
    {
      id: "kit-8-mordedores-bebe",
      name: "Kit 8 Mordedores Sensoriais para Bebê com Chocalho",
      store: "shopee", category: "infantil",
      oldPrice: 39.99, price: 23.50,
      image: img("br-11134207-820ma-mrhk6vuqjnk580"),
      gallery: [img("sg-11134201-7rdxk-mdm3xq3tnu1gcc"), img("sg-11134201-7rdwz-mdm3xshk50qk73"), img("sg-11134201-7rdyv-mdm3xv6o6us5b1")],
      link: "https://s.shopee.com.br/2qWbsQeSa8",
      description: "Kit com 8 mordedores macios e chocalhos para estimular os sentidos do bebê e aliviar o desconforto dos dentinhos.\nMais de 70 mil vendidos, nota 4,9. Loja LALA TOYS.",
      priceFrom: false,
      coupon: "", couponInfo: "",
      dayDeal: false, featured: false, date: "2026-12-03", active: true
    },
    {
      id: "bicicleta-infantil-aro-12-nathor",
      name: "Bicicleta Infantil Aro 12 Nathor com Rodinhas",
      store: "shopee", category: "infantil",
      oldPrice: 189.91, price: 189.91,
      image: img("br-11134201-820lg-mqyemhwtko3o9e"),
      gallery: [img("br-11134207-7r98o-lzf3edblvjx1d5"), img("br-11134201-820lr-mr5waf170r2d48"), img("br-11134207-7r98o-ly6z360841at4a")],
      link: "https://s.shopee.com.br/2gDBg7f5v7",
      description: "Bicicleta infantil aro 12 da Nathor com rodinhas, cestinha e freio a tambor. Presente clássico de Natal.\nVendida pela loja oficial Zociella Kids. Mais de 40 mil vendidos, nota 4,9.",
      priceFrom: false,
      priceNote: "Sem desconto no momento.",
      coupon: "", couponInfo: "",
      dayDeal: false, featured: false, date: "2026-12-03", active: true
    },
    /* ---------------- NOVAS: OUTROS ---------------- */
    {
      id: "coleira-peitoral-com-guia-caes",
      name: "Coleira Peitoral com Guia para Cães Pequenos e Médios",
      store: "shopee", category: "outros",
      oldPrice: 24.90, price: 13.89,
      image: img("br-11134207-7r98o-m16zhf1ljn7yae"),
      gallery: [img("br-11134207-7r98o-m16zhf1lgu32d3"), img("br-11134207-7r98o-m16zhf1ll1seab"), img("br-11134207-7r98o-m16zhf1lnuxa06")],
      link: "https://s.shopee.com.br/3B9SH2dBuE",
      description: "Peitoral acolchoado com guia para passear com cães pequenos e médios, em várias cores e tamanhos.\nMais de 100 mil vendidos, nota 4,9. Loja lucky chegou.",
      priceNote: "Entre R$ 13,89 e R$ 20,99, conforme o tamanho.",
      coupon: "", couponInfo: "",
      dayDeal: false, featured: false, date: "2026-12-03", active: true
    },
    {
      id: "racao-umida-friskies-caixa-15",
      name: "Ração Úmida Friskies 85 g – Caixa com 15",
      store: "shopee", category: "outros",
      oldPrice: 79.90, price: 32.90,
      image: img("br-11134207-820l6-mqce0aqfsikhfd"),
      gallery: [img("br-11134207-820m7-ms2v0d0gqvwme9"), img("br-11134207-820lt-ms2v0d0go2rqb2"), img("br-11134207-820lp-ms2v0d0gmo7a87")],
      link: "https://s.shopee.com.br/30q24jdpFD",
      description: "Caixa com 15 sachês de ração úmida Friskies para gatos.\nVendida pela loja oficial LeluPets. Mais de 90 mil vendidos, nota 5,0.",
      priceNote: "Entre R$ 32,90 e R$ 39,90, conforme o sabor.",
      coupon: "", couponInfo: "",
      dayDeal: false, featured: false, date: "2026-12-03", active: true
    },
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
      dayDeal: true, featured: false, date: "2026-12-02", active: true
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
      dayDeal: false, featured: false, date: "2026-12-02", active: true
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
      dayDeal: true, featured: false, date: "2026-12-02", active: true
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
