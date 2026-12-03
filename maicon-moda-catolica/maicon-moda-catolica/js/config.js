/* CONFIGURAÇÕES DA LOJA — edite aqui */
const WA="5531995973359";            // WhatsApp (55 + DDD + número, só números)
const IG="maiconmodacatolica";       // Instagram, sem o @
const VIP="",PL="";                  // links do grupo VIP e da playlist (https://...). Vazio = botão escondido
const PRICE=8999; // PREÇO em centavos (8999 = R$ 89,99). null mostra "Consulte o valor". Cada camiseta aceita pr:valor.
const STD=["P","M","G","GG"];
const MOD={"Oversized":STD,"Camiseta Básica":STD,"Baby Look":STD,"Plus Size":["G1","G2","G3","G4","G5"],"Infantil":["4","6","8","10","12","14","16"]};
const R=["Largura / circunferência","Comprimento frente","Manga","Ombro a ombro"];
const TB={"Oversized":[["Largura",53,56,58,61],["Altura",69,71,73,75],["Manga",15,16,17,18]],
"Camiseta Básica":[[R[0],100,106,112,118],[R[1],69,72,75,78],[R[2],21.5,22,22.5,23],[R[3],37,40,43,46]],
"Baby Look":[[R[0],74,80,86,92],[R[1],64,67,68,70],[R[2],14.2,15,15.8,16.6],[R[3],35,37,39,41]],
"Plus Size":[[R[0],122,126,130,134,138],[R[1],79,81,83,85,87],[R[2],23.5,24,24.5,25.5,25.5],[R[3],49,52,52,56,58]],
"Infantil":[["Manga",9,10,10,13,13,14,15],["Largura",32,34,35,38,39,42,43],["Altura",44,46,48,51,52,58,60],["Ombro",27,29,30,32,33,36,37]]};
