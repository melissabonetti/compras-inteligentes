/* =========================================================
   CONFIGURAÇÕES DO SITE
   Edite aqui o nome, o link do grupo VIP, as lojas e as categorias.
   ========================================================= */
window.SITE_CONFIG = {
  // Nome e textos principais
  siteName: "Compras Inteligentes",
  slogan: "Achadinhos e promoções com desconto de verdade",
  // Endereço final do seu site (usado para compartilhar). Ex.: "https://comprasinteligentes.com.br"
  // Pode deixar vazio: o site usa o endereço atual automaticamente.
  siteUrl: "",

  // >>> COLE AQUI O LINK DO SEU GRUPO VIP DO WHATSAPP <<<
  whatsappGroupUrl: "https://chat.whatsapp.com/K9jphIBHSoBC5JrLnY1UF2",

  // Quantos produtos aparecem na lista da página inicial antes do "Carregar mais"
  homeListSize: 12,

  // Aviso exibido perto do botão de compra
  affiliateNotice:
    "Ao comprar por este link, podemos receber uma comissão sem custo adicional para você.",

  // Lojas: o "id" é o que você usa no campo "store" de cada produto
  stores: {
    amazon:       { name: "Amazon",          short: "AMZ", color: "#232F3E", text: "#FF9900" },
    shopee:       { name: "Shopee",          short: "SHP", color: "#EE4D2D", text: "#FFFFFF" },
    mercadolivre: { name: "Mercado Livre",   short: "ML",  color: "#FFE600", text: "#2D3277" },
    aliexpress:   { name: "AliExpress",      short: "ALI", color: "#E43225", text: "#FFFFFF" },
    magalu:       { name: "Magazine Luiza",  short: "MGL", color: "#0086FF", text: "#FFFFFF" },
    kabum:        { name: "KaBuM!",          short: "KBM", color: "#FF6500", text: "#FFFFFF" },
    outros:       { name: "Outra loja",      short: "LOJA", color: "#4B4763", text: "#FFFFFF" }
  },

  // Categorias: o "id" é o que você usa no campo "category" de cada produto
  categories: [
    { id: "natal",       name: "Natal" },
    { id: "eletronicos", name: "Eletrônicos" },
    { id: "informatica", name: "Informática" },
    { id: "casa",        name: "Casa e decoração" },
    { id: "beleza",      name: "Beleza" },
    { id: "moda",        name: "Moda" },
    { id: "cozinha",     name: "Cozinha" },
    { id: "esportes",    name: "Esportes" },
    { id: "infantil",    name: "Infantil" },
    { id: "outros",      name: "Outros" }
  ]
};
