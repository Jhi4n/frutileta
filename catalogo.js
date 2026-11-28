/* ==========================================
   CONFIGURACIÓN GENERAL DE FRUTILETA
   ========================================== */

// 100 = $1.00
// 75  = $0.75
// 150 = $1.50

const PRECIO_UNITARIO_CENTAVOS = 100;

// Código inicial de la ruleta

const CODIGO_INICIAL_RULETA = 11111;

// ==========================================
// CONFIGURACIÓN DE PREMIOS Y PROBABILIDADES
// ==========================================

const PREMIOS_RULETA = {

    gratis: {
        label: 'Un helado gratis',
        lines: ['1 GRATIS'],
        color: '#ffd323',
        textColor: '#502409',
        outline: '#fff4b2',
        weight: 0,
        kind: 'win',
        message: 'Ganaste un helado gratis.'
    },

    descuento10: {
        label: '10% de descuento',
        lines: ['10%', 'OFF'],
        color: '#80b917',
        weight: 2,
        kind: 'win',
        message: 'Ganaste un 10% de descuento.'
    },

    descuento15: {
        label: '15% de descuento',
        lines: ['15%', 'OFF'],
        color: '#d92d70',
        weight: 1,
        kind: 'win',
        message: 'Ganaste un 15% de descuento.'
    },

    topping: {
        label: 'Topping gratis',
        lines: ['TOPPING', 'GRATIS'],
        color: '#ffd323',
        textColor: '#502409',
        outline: '#fff4b2',
        weight: 5,
        kind: 'win',
        message: 'Ganaste un topping gratis.'
    },

    dosPorUno: {
        label: '2 x 1',
        lines: ['2 x 1'],
        color: '#f34a37',
        weight: 1,
        kind: 'win',
        message: 'Dos helados por el precio de uno.'
    },

    sorpresa: {
        label: 'Premio sorpresa',
        lines: ['PREMIO', 'SORPRESA'],
        color: '#80b917',
        weight: 1,
        kind: 'win',
        message: 'Ganaste un premio sorpresa.'
    },

    reintentar: {
        label: 'Volver a intentar',
        lines: ['VUELVE A', 'INTENTAR'],
        color: '#ffad27',
        textColor: '#502409',
        outline: '#fff4b2',
        weight: 2,
        kind: 'retry',
        message: 'Puedes participar otra vez con un nuevo código.'
    },

    sinPremio: {
        label: 'Sin premio',
        lines: ['SIN', 'PREMIO'],
        color: '#f43372',
        weight: 30,
        kind: 'lose',
        message: 'Esta vez no ganaste. Necesitarás otro código para volver a girar.'
    }

};

// ==========================================
// DISTRIBUCIÓN VISUAL DE LA RULETA
// ==========================================

// El orden determina la posición de cada segmento.
// Puedes repetir opciones sin alterar su
// probabilidad total.

const DISTRIBUCION_RULETA = [

    'gratis',

    'sinPremio',

    'topping',

    'descuento10',

    'reintentar',

    'sinPremio',

    'descuento15',

    'topping',

    'dosPorUno',

    'sinPremio',

    'sorpresa',

    'reintentar'

];

// ==========================================
// GENERAR SEGMENTOS AUTOMÁTICAMENTE
// ==========================================

const OPCIONES_RULETA = DISTRIBUCION_RULETA.map(id => {

    const premio = PREMIOS_RULETA[id];

    // Contar cuántas veces aparece el premio.

    const repeticiones = DISTRIBUCION_RULETA.filter(
        opcion => opcion === id
    ).length;

    // Distribuir el peso entre sus segmentos
    // para mantener la probabilidad original.

    return {

        ...premio,

        weight: premio.weight / repeticiones

    };

});

// ==========================================
// CONFIGURACIÓN DE LA TIENDA
// ==========================================

window.STORE = {

    brand: 'Frutileta',

    whatsapp: '593939601857',

    hours: '',

    delivery: '',

    socials: [],

    // ======================================
    // CATÁLOGO DE PRODUCTOS
    // ======================================

    products: [

        // MARACUMANGOS DE MARI

        {
            id: 'maracumango',

            name: 'Maracumangos de Mari',

            hero: [
                'Maracumangos',
                'de Mari'
            ],

            mascot: 'Mari',

            mascotBio: 'La sonrisa que inspira nuestro sabor de mango.',

            tagline: 'Dulce, ácido y lleno de sabor.',

            description: 'Mango verde, mango dulce y un toque de chamoy.',

            ingredients: [
                'Mango verde',
                'Mango dulce',
                'Chamoy'
            ],

            priceCents: PRECIO_UNITARIO_CENTAVOS,

            available: true,

            featured: true,

            theme: {
                bg: '#ffc52f',
                light: '#fff0a8',
                ink: '#67370d',
                accent: '#d90a45'
            },

            image: 'assets/mari.webp',

            cup: 'assets/mari-cup.webp',

            pet: 'assets/mari-pet.webp',

            emoji: '🥭'
        },

        // BICHELADOS DE HORUS

        {
            id: 'bichelado',

            name: 'Bichelados de Horus',

            hero: [
                'Bichelados',
                'de Horus'
            ],

            mascot: 'Horus',

            mascotBio: 'El toque curioso y diferente de nuestra familia.',

            tagline: 'Una explosión de frescura.',

            description: 'Mango biche, mango dulce, sirope de menta y tajín.',

            ingredients: [
                'Mango biche',
                'Mango dulce',
                'Menta',
                'Tajín'
            ],

            priceCents: PRECIO_UNITARIO_CENTAVOS,

            available: true,

            featured: true,

            theme: {
                bg: '#94c92b',
                light: '#eaf7a8',
                ink: '#23440c',
                accent: '#265b13'
            },

            image: 'assets/horus.webp',

            cup: 'assets/horus-cup.webp',

            pet: 'assets/horus-pet.webp',

            emoji: '🍃'
        },

        // COQUILETAS DE SANDÍA

        {
            id: 'coquileta',

            name: 'Coquiletas de sandía',

            hero: [
                'Coquiletas',
                'de sandía'
            ],

            mascot: 'Coqui',

            mascotBio: 'La inspiración de nuestro antojo de sandía.',

            tagline: 'Frutal, intenso e irresistible.',

            description: 'Sandía, chamoy, tajín y centro de tamarindo tipo tarugo.',

            ingredients: [
                'Sandía',
                'Chamoy',
                'Tajín',
                'Tamarindo'
            ],

            priceCents: PRECIO_UNITARIO_CENTAVOS,

            available: true,

            featured: true,

            theme: {
                bg: '#ff5671',
                light: '#ffe2e6',
                ink: '#77142d',
                accent: '#a80737'
            },

            image: 'assets/coqui.webp',

            cup: 'assets/coqui-cup.webp',

            pet: 'assets/coqui-pet.webp',

            emoji: '🍉'
        }

    ],

    // ======================================
    // RULETA INTERACTIVA
    // ======================================

    wheel: {

        enabled: true,

        demo: true,

        initialCode: CODIGO_INICIAL_RULETA,

        options: OPCIONES_RULETA

    },

    // ======================================
    // PROMOCIONES
    // ======================================

    promotions: [

        {
            id: 'trio',

            active: true,

            title: 'Tres sabores, una familia.',

            description: 'Descubre los tres antojos de nuestra familia y arma tu propia combinación.',

            image: 'assets/trio.webp',

            action: 'Explorar menú',

            href: '#menu'
        }

    ]

};