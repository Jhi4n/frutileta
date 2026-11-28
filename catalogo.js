/* EDITA ESTE ARCHIVO para cambiar productos, precios, horarios y WhatsApp.
   priceCents: 75 = $0.75; null = precio por confirmar.
   WhatsApp: número internacional, solo dígitos (593 + número sin el 0 inicial).
   El nombre de la tercera mascota está pendiente de confirmar. */
window.STORE = {
  brand: 'Frutileta', whatsapp: '593939601857', hours: '', delivery: '', socials: [],
  products: [
    {id:'maracumango', name:'Maracumangos de Mari', hero:['Maracumangos','de Mari'], mascot:'Mari', mascotBio:'La sonrisa que inspira nuestro sabor de mango.', tagline:'Dulce, ácido y lleno de sabor.', description:'Mango verde, mango dulce y un toque de chamoy.', ingredients:['Mango verde','Mango dulce','Chamoy'], priceCents:100, available:true, featured:true, theme:{bg:'#ffc52f',light:'#fff0a8',ink:'#67370d',accent:'#d90a45'}, image:'assets/mari.webp', cup:'assets/mari-cup.webp', pet:'assets/mari-pet.webp', emoji:'🥭'},
    {id:'bichelado', name:'Bichelados de Horus', hero:['Bichelados','de Horus'], mascot:'Horus', mascotBio:'El toque curioso y diferente de nuestra familia.', tagline:'Una explosión de frescura.', description:'Mango biche, mango dulce, sirope de menta y tajín.', ingredients:['Mango biche','Mango dulce','Menta','Tajín'], priceCents:100, available:true, featured:true, theme:{bg:'#94c92b',light:'#eaf7a8',ink:'#23440c',accent:'#265b13'}, image:'assets/horus.webp', cup:'assets/horus-cup.webp', pet:'assets/horus-pet.webp', emoji:'🍃'},
    {id:'coquileta', name:'Coquiletas de sandía', hero:['Coquiletas','de sandía'], mascot:'Coqui', mascotBio:'La inspiración de nuestro antojo de sandía.', tagline:'Frutal, intenso e irresistible.', description:'Sandía, chamoy, tajín y centro de tamarindo tipo tarugo.', ingredients:['Sandía','Chamoy','Tajín','Tamarindo'], priceCents:100, available:true, featured:true, theme:{bg:'#ff5671',light:'#ffe2e6',ink:'#77142d',accent:'#a80737'}, image:'assets/coqui.webp', cup:'assets/coqui-cup.webp', pet:'assets/coqui-pet.webp', emoji:'🍉'}
  ],
  // Las promociones sin precio confirmado no se venden como combos.
  promotions: [{id:'trio', active:true, title:'Tres sabores, una familia.', description:'Descubre los tres antojos de nuestra familia y arma tu propia combinación.', image:'assets/trio.webp', action:'Explorar menú', href:'#menu'}]
};
