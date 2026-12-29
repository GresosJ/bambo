// CARDÁPIO DO BAMBOO LOUNGE
// Para mudar um preço ou prato, edite só este arquivo.
// Cada item: ["Nome", preço em reais, "descrição (opcional)"]
const CARDAPIO = {
  comer: [
    { id: "peixes", nome: "Peixes", itens: [
      ["Posta de peixe frito", 180, "Grelhado no azeite, arroz branco e purê de batata"],
      ["Peixe ao molho de camarão", 195, "Arroz branco e pirão do próprio molho"],
      ["Peixada à la Bamboo", 189, "Arroz branco, pirão e legumes"],
      ["Filé de salmão", 195, "Grelhado no azeite, arroz de brócolis, batata sauté e molho de maracujá"],
      ["Peixe inteiro", 220, "Arroz branco e legumes salteados na manteiga"]] },
    { id: "crustaceos", nome: "Crustáceos", itens: [
      ["Moqueca de camarão", 200, "Arroz branco e pirão do próprio molho"],
      ["Camarão à milanesa", 205, "Arroz à grega e purê de batata"],
      ["Camarão ao pomodoro", 195, "Espaguete, talharim, molho de tomate e queijo parmesão"],
      ["Lagosta grelhada", 345, "Arroz à piamontese e batatas à manteiga"],
      ["Sinfonia marítima", 250, "Arroz de açafrão, peixe, mexilhão, camarão, lula e polvo"]] },
    { id: "carnes", nome: "Carnes", itens: [
      ["Parmegiana bovina", 180, "Espaguete com molho de tomate e batata frita"],
      ["Parmegiana de frango", 149, "Espaguete com molho de tomate e batata frita"],
      ["Carne de sol", 170, "Arroz branco, feijão macassar, macaxeira frita e vinagrete"],
      ["Picanha", 195, "Arroz branco, feijão macassar, macaxeira frita e vinagrete"],
      ["Filé mignon pomodoro", 170, "Espaguete, molho de tomate e queijo parmesão"],
      ["Filé mignon grelhado", 195, "Arroz branco e batata sauté"],
      ["Filé de peito de frango grelhado", 149, "Arroz, feijão macassar e legumes cozidos"]] },
    { id: "individuais", nome: "Pratos individuais", itens: [
      ["Frango à milanesa", 69, "Espaguete ao molho de tomate e batata frita"],
      ["Carne de sol", 85, "Arroz branco, feijão macassar e macaxeira"],
      ["Filé de peixe à dorê", 75, "Arroz branco e batata frita"]] },
    { id: "arrumadinhos", nome: "Arrumadinhos", itens: [
      ["Arrumadinho de carne de sol", 85],
      ["Arrumadinho de charque", 85]] },
    { id: "saladas", nome: "Saladas", itens: [
      ["Salada de camarão", 60, "Camarão, tomate, alface, cebola, brócolis e molho rosé"],
      ["Salada mista", 55, "Alface, tomate, queijo mussarela, palmito, milho e azeitona"]] },
    { id: "petiscos", nome: "Petiscos", itens: [
      ["Batata frita", 27], ["Macaxeira frita", 27], ["Agulha frita", 74],
      ["Espetinho de carne", 26], ["Espetinho de frango", 21], ["Camarão ao alho e óleo", 139],
      ["Isca de peixe", 79], ["Isca de frango", 60], ["Frango a passarinho", 63],
      ["Filé com fritas", 95], ["Carne de sol com macaxeira", 95], ["Camarão à la Bamboo", 155],
      ["Tábua de frios", 80]] },
    { id: "pasteis", nome: "Pastéis", nota: "10 unidades", itens: [
      ["Frango", 34], ["Carne", 35], ["Queijo do Reino", 40], ["Mistos", 40]] },
    { id: "bolinhos", nome: "Bolinhos", nota: "10 unidades", itens: [
      ["Bacalhau", 50], ["Carne de sol", 46]] },
    { id: "caldinhos", nome: "Caldinhos", itens: [
      ["Feijão", 17], ["Camarão", 17], ["Peixe", 17], ["Marisco", 17], ["Mocotó", 17], ["Dobradinha", 17]] },
    { id: "porcoes", nome: "Porções", itens: [
      ["Arroz branco", 19], ["Feijão", 19], ["Purê de batata", 19], ["Farofa", 14], ["Vinagrete", 14], ["Pirão", 19]] },
    { id: "sobremesas", nome: "Sobremesas do dia", itens: [
      ["Delícia de abacaxi", 19], ["Pudim de leite", 19], ["Brigadeiro de colher", 19], ["Mousse de maracujá", 19]] }
  ],
  beber: [
    { id: "caipis", nome: "Caipi frutas", itens: [
      ["Caipirinha", 18, "Cachaça, limão, açúcar e gelo"],
      ["Caipirinha envelhecida", 23, "51 Gold, limão, açúcar e gelo"],
      ["Caipiroska", 24, "Vodka, limão, açúcar e gelo"],
      ["Caipisaquê", 23, "Saquê, limão, açúcar e gelo"],
      ["Caipiríssima", 22, "Rum branco, limão, açúcar e gelo"],
      ["Caipiroska stand", 29, "Vodka Absolut, limão, açúcar e gelo"],
      ["Mentirosca", 15, "Limão, refrigerante e gelo"],
      ["Caipifruta", 28, "Vodka, fruta da época, açúcar e gelo"]] },
    { id: "long-drinks", nome: "Long drinks", itens: [
      ["Gin tônica", 29, "Gin, água tônica, limão, especiarias e gelo"],
      ["Gin tropical", 34, "Gin, energético tropical, especiarias e gelo"],
      ["Love gin", 34, "Gin, energético vermelho, morango, especiarias e gelo"],
      ["Piña colada", 29, "Rum branco, suco de abacaxi, leite de coco"],
      ["Tequila sunrise", 25, "Tequila, suco de laranja e xarope de granadine"],
      ["Mojito", 27, "Rum branco, hortelã, limão, açúcar e gelo"],
      ["Cuba libre", 24, "Rum branco, limão, refrigerante de cola e gelo"],
      ["Moscow mule", 34, "Vodka, ginger ale, limão, espuma de gengibre e gelo"],
      ["Aperol spritz", 35, "Aperol, espumante prosecco, água com gás, fatia de laranja e gelo"],
      ["Mojito de cola", 25, "Rum Big Apple, hortelã, suco de limão, refrigerante de cola e gelo"],
      ["Sex on the beach", 32, "Vodka, licor de pêssego, suco de laranja e grenadine"],
      ["Caribe brasileiro", 29, "Vodka, suco de laranja, curaçau blue e gelo"],
      ["Coquetel de frutas sem álcool", 22, "Suco de frutas, leite condensado, groselha e gelo"],
      ["Coquetel de frutas com álcool", 28, "Vodka, suco de frutas, leite condensado, groselha e gelo"]] },
    { id: "short-drinks", nome: "Short drinks", itens: [
      ["Dry martini", 24, "Gin, vermute extra dry e azeitona"],
      ["Cosmopolitan", 25, "Vodka, triple sec, suco de cranberry e suco de limão"],
      ["Margarita", 29, "Tequila branca, suco de limão, licor de laranja e sal"],
      ["Negroni", 28, "Gin, Campari, vermute tinto"],
      ["Rabo de galo", 27, "Cachaça envelhecida, vermute tinto, bitter, laranja e gelo"]] },
    { id: "cervejas", nome: "Cervejas", itens: [
      ["Heineken long neck", 17], ["Corona long neck", 17], ["Stella long neck", 14], ["Budweiser long neck", 14],
      ["Cabaré Ice long neck", 14], ["Heineken Zero long neck", 17], ["Petra lata", 8], ["Skol lata", 8],
      ["Heineken 600 ml", 27], ["Petra 600 ml", 17], ["Amstel 600 ml", 19], ["Budweiser 600 ml", 23]] },
    { id: "sucos", nome: "Sucos de frutas", itens: [["Copo", 12], ["Jarra", 26]] },
    { id: "refrigerantes", nome: "Refrigerantes", itens: [
      ["Coca-Cola", 9], ["Coca-Cola Zero", 9], ["Coca-Cola KS", 7], ["Fanta Laranja", 9], ["Fanta Uva", 9],
      ["Sprite", 9], ["Sprite Zero", 9], ["Guaraná Antarctica", 9], ["Guaraná Zero", 9]] },
    { id: "aguas", nome: "Água, coco e café", itens: [
      ["Água sem gás", 6], ["Água com gás", 7], ["H2O", 13], ["Água tônica", 9], ["Coco verde", 7],
      ["Água de coco (jarra)", 26], ["Café expresso", 7]] },
    { id: "energeticos", nome: "Energéticos", itens: [["Red Bull", 23], ["Monster", 22], ["TNT", 17]] },
    { id: "espumantes", nome: "Espumantes", itens: [["Rio Sol", 90], ["Casa Perini brut", 135]] },
    { id: "vinhos-brancos", nome: "Vinhos brancos", itens: [["Carta Vieja", 90], ["Miolo Reserva", 115], ["Rio Sol", 75]] },
    { id: "vinhos-tintos", nome: "Vinhos tintos", itens: [
      ["Carta Vieja", 92], ["Rio Sol", 75], ["Miolo Seleção", 126], ["Quinta do Morgado", 40]] },
    { id: "aguardentes", nome: "Aguardentes", itens: [
      ["51", 6], ["Pitú", 5], ["Ypióca", 7], ["Sagatiba", 9], ["Salinas", 9], ["Pitú Gold", 12], ["51 Gold", 9],
      ["Caraçuípe ouro", 12], ["Caraçuípe prata", 9]] },
    { id: "vodkas", nome: "Vodkas", nota: "dose", itens: [["Smirnoff", 12], ["Absolut", 22], ["Cîroc", 25], ["Stolichnaya", 21]] },
    { id: "whisky", nome: "Whisky", nota: "dose", itens: [
      ["White Horse", 14], ["Red Label", 18], ["Black Label", 24], ["Old Parr", 24], ["Jack Daniel’s", 24]] },
    { id: "gin", nome: "Gin", nota: "dose", itens: [["Tanqueray", 23], ["Gordon’s", 18], ["Beefeater", 19], ["Bombay", 20]] },
    { id: "tequilas", nome: "Tequilas", nota: "dose", itens: [["Prata", 21], ["Ouro", 21]] },
    { id: "rum", nome: "Rum", nota: "dose", itens: [["Bacardi carta branca", 9], ["Bacardi carta ouro", 9]] },
    { id: "conhaques", nome: "Conhaques", itens: [["Domecq", 8]] },
    { id: "bitter", nome: "Bitter", nota: "dose", itens: [["Campari", 12], ["Aperol", 13]] },
    { id: "vermouth", nome: "Vermouth", nota: "dose", itens: [["Bianco", 7], ["Rosso", 7], ["Rosé", 7], ["Dry", 7]] },
    { id: "licores", nome: "Licores", nota: "dose", itens: [["Frangelico", 22], ["Cointreau", 22], ["Baileys", 21], ["Amarula", 23]] },
    { id: "garrafas", nome: "Garrafas", itens: [
      ["Campari", 125], ["Bacardi Carta Blanca", 125], ["Vodka Smirnoff", 135], ["Vodka Absolut", 220], ["Gin Tanqueray", 280],
      ["JW Red Label", 245], ["Old Parr", 350], ["Chivas 12 anos", 330], ["White Horse", 160]] }
  ]
};

// Capítulos do cardápio no site: cada um junta algumas categorias e leva uma foto.
const CAPITULOS = [
  { nome: "Do mar", foto: "camarao", alt: "Camarão empanado segurado sobre o prato", grupos: ["peixes", "crustaceos"] },
  { nome: "Carnes e individuais", foto: "panela", alt: "Prato servido na panela sobre mesa de madeira", grupos: ["carnes", "individuais", "arrumadinhos"] },
  { nome: "Petiscos", foto: "garfada", alt: "Camarão em primeiro plano", grupos: ["petiscos", "pasteis", "bolinhos", "caldinhos"] },
  { nome: "Saladas, porções e doces", foto: "mesa", alt: "Cliente saboreando camarões sob a palha", grupos: ["saladas", "porcoes", "sobremesas"] },
  { nome: "Coquetéis", foto: "caipi", alt: "Copo de caipirinha com limão sob o telhado de palha", grupos: ["caipis", "long-drinks", "short-drinks"] },
  { nome: "Cervejas e sem álcool", foto: "frutas", alt: "Coquetel cremoso decorado com laranja", grupos: ["cervejas", "sucos", "refrigerantes", "aguas", "energeticos"] },
  { nome: "Vinhos", foto: "praia", alt: "Coqueiros e mar turquesa", grupos: ["espumantes", "vinhos-brancos", "vinhos-tintos"] },
  { nome: "Doses e garrafas", foto: "martini", alt: "Drink azul em taça de martini", grupos: ["aguardentes", "vodkas", "whisky", "gin", "tequilas", "rum", "conhaques", "bitter", "vermouth", "licores", "garrafas"] }
];
