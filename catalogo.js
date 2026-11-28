/* EDITA ESTE ARCHIVO para cambiar productos, precios, horarios y WhatsApp.
   Cambia PRECIO_UNITARIO_CENTAVOS para actualizar todos los precios.
   100 = $1.00; 75 = $0.75.
   WhatsApp: número internacional, solo dígitos (593 + número sin el 0 inicial).
   El nombre de la tercera mascota está pendiente de confirmar. */
const PRECIO_UNITARIO_CENTAVOS = 100;

window.STORE = {
  brand: 'Frutileta', whatsapp: '593939601857', hours: '', delivery: '', socials: [],
  products: [
    {id:'maracumango', name:'Maracumangos de Mari', hero:['Maracumangos','de Mari'], mascot:'Mari', mascotBio:'La sonrisa que inspira nuestro sabor de mango.', tagline:'Dulce, ácido y lleno de sabor.', description:'Mango verde, mango dulce y un toque de chamoy.', ingredients:['Mango verde','Mango dulce','Chamoy'], priceCents:PRECIO_UNITARIO_CENTAVOS, available:true, featured:true, theme:{bg:'#ffc52f',light:'#fff0a8',ink:'#67370d',accent:'#d90a45'}, image:'assets/mari.webp', cup:'assets/mari-cup.webp', pet:'assets/mari-pet.webp', emoji:'🥭'},
    {id:'bichelado', name:'Bichelados de Horus', hero:['Bichelados','de Horus'], mascot:'Horus', mascotBio:'El toque curioso y diferente de nuestra familia.', tagline:'Una explosión de frescura.', description:'Mango biche, mango dulce, sirope de menta y tajín.', ingredients:['Mango biche','Mango dulce','Menta','Tajín'], priceCents:PRECIO_UNITARIO_CENTAVOS, available:true, featured:true, theme:{bg:'#94c92b',light:'#eaf7a8',ink:'#23440c',accent:'#265b13'}, image:'assets/horus.webp', cup:'assets/horus-cup.webp', pet:'assets/horus-pet.webp', emoji:'🍃'},
    {id:'coquileta', name:'Coquiletas de sandía', hero:['Coquiletas','de sandía'], mascot:'Coqui', mascotBio:'La inspiración de nuestro antojo de sandía.', tagline:'Frutal, intenso e irresistible.', description:'Sandía, chamoy, tajín y centro de tamarindo tipo tarugo.', ingredients:['Sandía','Chamoy','Tajín','Tamarindo'], priceCents:PRECIO_UNITARIO_CENTAVOS, available:true, featured:true, theme:{bg:'#ff5671',light:'#ffe2e6',ink:'#77142d',accent:'#a80737'}, image:'assets/coqui.webp', cup:'assets/coqui-cup.webp', pet:'assets/coqui-pet.webp', emoji:'🍉'}
  ],
  // RULETA: pesos relativos, no porcentajes. demo:true = sin premios canjeables.
  wheel: {
    enabled: true,
    demo: true,
    initialCode: 11111, // Código inicial; avance local por cada giro.
    options: (function(){ const prizes = [
      {label:'¡Gana 1 gratis!', lines:['1 GRATIS'], color:'#ffd323', textColor:'#502409', outline:'#fff4b2', weight:0, kind:'win', message:'Un helado gratis.'},
      {label:'10% de descuento', lines:['10%','OFF'], color:'#80b917', weight:2, kind:'win', message:'Un 10% de descuento.'},
      {label:'15% de descuento', lines:['15%','OFF'], color:'#f43372', weight:1, kind:'win', message:'Un 15% de descuento.'},
      {label:'¡Topping gratis!', lines:['TOPPING','GRATIS'], color:'#ffd323', textColor:'#502409', outline:'#fff4b2', weight:5, kind:'win', message:'Un topping gratis.'},
      {label:'¡2 x 1!', lines:['2 x 1'], color:'#f34a37', weight:1, kind:'win', message:'Dos helados por el precio de uno.'},
      {label:'¡Premio sorpresa!', lines:['PREMIO','SORPRESA'], color:'#80b917', weight:1, kind:'win', message:'Un premio sorpresa.'},
      {label:'Vuelve a intentar', lines:['VUELVE A','INTENTAR'], color:'#ffd323', textColor:'#502409', outline:'#fff4b2', weight:2, kind:'retry', message:'Puedes participar otra vez con un nuevo código.'},
      {label:'Esta vez no ganaste', lines:['SIN','PREMIO'], color:'#f43372', weight:30, kind:'lose', message:'Gracias por participar. Necesitarás otro código para volver a girar.'}
    ]; const order = [0,7,3,1,6,7,2,3,4,7,5,6]; return order.map(i => ({...prizes[i], weight: prizes[i].weight / order.filter(j=>j===i).length})); })()
  },
  // Las promociones sin precio confirmado no se venden como combos.
  promotions: [{id:'trio', active:true, title:'Tres sabores, una familia.', description:'Descubre los tres antojos de nuestra familia y arma tu propia combinación.', image:'assets/trio.webp', action:'Explorar menú', href:'#menu'}]
};
