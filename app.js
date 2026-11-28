'use strict';

// ==========================================
// CONFIGURACIÓN Y FUNCIONES AUXILIARES
// ==========================================

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

const store = window.STORE;

const products = store.products;

const featured = products.filter(
    p => p.featured && p.available
);

const fmt = c => new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
}).format(c / 100);

const price = p => p.priceCents === null
    ? 'Precio por confirmar'
    : fmt(p.priceCents);

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
}[c]));

const theme = p => `
    --bg:${p.theme.bg};
    --light:${p.theme.light};
    --accent:${p.theme.accent}
`;

const byId = id => products.find(p => p.id === id);

const clamp = n => Math.max(
    0,
    Math.min(99, Math.trunc(Number(n) || 0))
);

// ==========================================
// CARRITO PERSISTENTE
// ==========================================

let cart = {};

try {

    const saved = JSON.parse(
        localStorage.getItem('maraditos-cart-v1') || '{}'
    );

    for (const p of products) {

        if (p.available && clamp(saved?.[p.id])) {

            cart[p.id] = clamp(saved[p.id]);

        }

    }

} catch {}

let quantities = Object.fromEntries(
    products.map(p => [p.id, 1])
);

let slide = 0;
let changing = false;
let toastTimer;
let lastFocus;

const dialog = $('#cart');

// ==========================================
// NOTIFICACIONES
// ==========================================

function toast(message) {

    const t = $('#toast');

    t.textContent = message;

    t.classList.add('show');

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {

        t.classList.remove('show');

    }, 2500);

}

// ==========================================
// HERO - CARRUSEL DE PRODUCTOS
// ==========================================

function hero(i = 0) {

    if (!featured.length) {

        $('#hero-content').innerHTML = `
            <div class="hero-copy">

                <h1>Un antojo con mucha personalidad.</h1>

                <a class="btn primary" href="#menu">
                    Ver menú
                </a>

            </div>
        `;

        return;

    }

    slide = (i + featured.length) % featured.length;

    const p = featured[slide];

    const h = $('#inicio');

    for (const [k, v] of Object.entries(p.theme)) {

        h.style.setProperty('--hero-' + k, v);

    }

    $('#hero-content').innerHTML = `

        <div class="hero-copy enter">

            <span class="eyebrow">

                ✦ HELADOS DE FRUTA · SABOR
                ${String(slide + 1).padStart(2, '0')}

            </span>

            <h1>
                ${esc(p.hero[0])}
                <span>${esc(p.hero[1])}</span>
            </h1>

            <p class="tagline">
                ${esc(p.tagline)}
            </p>

            <p class="description">
                ${esc(p.description)}
            </p>

            <div class="ingredient-list">

                ${p.ingredients.map(i => `
                    <span>✦ ${esc(i)}</span>
                `).join('')}

            </div>

            <p class="hero-price">

                ${esc(price(p))}

                ${p.priceCents !== null
                    ? '<small>/ unidad</small>'
                    : ''}

            </p>

            <div class="hero-actions">

                <button
                    class="btn primary"
                    data-add="${esc(p.id)}"
                    data-single="true"
                >
                    ¡Quiero probarlo! <span>＋</span>
                </button>

                <a class="btn secondary" href="#menu">
                    Ver menú ↓
                </a>

            </div>

        </div>

        <div
            class="hero-art"
            data-flavor="${esc(p.id)}"
            aria-hidden="true"
        >

            <div class="art-disc"></div>

            <img
                class="hero-pet"
                src="${esc(p.pet)}"
                alt=""
            >

            <img
                class="hero-cup"
                src="${esc(p.cup)}"
                alt=""
            >

            <span class="spark s1">
                ${esc(p.emoji)}
            </span>

            <span class="spark s2">✦</span>

            <span class="spark s3">♥</span>

            <span class="hero-sticker">
                Inspirado en ${esc(p.mascot)} 🐾
            </span>

        </div>

    `;

    $('#slide-counter').textContent =
        `${String(slide + 1).padStart(2, '0')} / ` +
        `${String(featured.length).padStart(2, '0')}`;

    $('#dots').innerHTML = featured.map((p, j) => `

        <button
            class="${j === slide ? 'active' : ''}"
            data-slide="${j}"
            aria-label="Mostrar ${esc(p.name)}"
            aria-pressed="${j === slide}"
        ></button>

    `).join('');

}

// ==========================================
// TRANSICIÓN ENTRE PRODUCTOS
// ==========================================

function changeSlide(n) {

    if (changing || !featured.length) return;

    changing = true;

    const el = $('#hero-content');

    el.classList.add('changing');

    setTimeout(() => {

        hero(n);

        el.classList.remove('changing');

        changing = false;

    }, 190);

}

// ==========================================
// SELECTOR DE CANTIDADES
// ==========================================

function quantityHtml(id, value, kind = 'menu') {

    return `

        <div class="qty">

            <button
                data-qty="${esc(id)}"
                data-kind="${kind}"
                data-delta="-1"
                aria-label="Disminuir cantidad de ${esc(byId(id).name)}"
            >
                −
            </button>

            <output
                aria-live="polite"
                id="${kind}-qty-${esc(id)}"
            >
                ${value}
            </output>

            <button
                data-qty="${esc(id)}"
                data-kind="${kind}"
                data-delta="1"
                aria-label="Aumentar cantidad de ${esc(byId(id).name)}"
            >
                +
            </button>

        </div>

    `;

}

// ==========================================
// CATÁLOGO DE PRODUCTOS
// ==========================================

function renderMenu() {

    $('#product-grid').innerHTML = products.map(p => `

        <article
            class="product-card reveal"
            id="product-${esc(p.id)}"
            style="${theme(p)}"
        >

            <div class="product-visual">

                <img
                    class="card-pet"
                    src="${esc(p.pet)}"
                    alt="${esc(p.mascot)}"
                    loading="lazy"
                >

                <img
                    class="card-cup"
                    src="${esc(p.cup)}"
                    alt="${esc(p.name)}"
                    loading="lazy"
                >

                <span class="card-emoji" aria-hidden="true">

                    ${esc(p.emoji)}

                </span>

                <span class="price-pill">

                    ${p.available ? esc(price(p)) : 'Agotado'}

                </span>

            </div>

            <div class="product-body">

                <h3>${esc(p.name)}</h3>

                <p>${esc(p.description)}</p>

                ${p.available ? `

                    <div class="product-actions">

                        ${quantityHtml(
                            p.id,
                            quantities[p.id]
                        )}

                        <button
                            class="btn primary"
                            data-add="${esc(p.id)}"
                        >
                            Agregar ＋
                        </button>

                    </div>

                ` : `

                    <button class="btn secondary" disabled>
                        No disponible
                    </button>

                `}

            </div>

        </article>

    `).join('') || '<p>Pronto tendremos nuevos sabores.</p>';

    // ======================================
    // MASCOTAS
    // ======================================

    const pets = [
        ...new Map(
            products.map(p => [p.mascot, p])
        ).values()
    ];

    $('#pet-grid').innerHTML = pets.map(p => `

        <article
            class="pet-card reveal"
            style="${theme(p)}"
        >

            <div class="pet-photo">

                <img
                    src="${esc(p.pet)}"
                    alt="${esc(p.mascot)}"
                    loading="lazy"
                >

                <span aria-hidden="true">

                    ${p.mascot === 'Horus' ? '👑' : '♥'}

                </span>

            </div>

            <h3>${esc(p.mascot)}</h3>

            <p>${esc(p.mascotBio)}</p>

            <button data-goto-product="${esc(p.id)}">

                Conoce su sabor →

            </button>

        </article>

    `).join('');

    // ======================================
    // PROMOCIONES
    // ======================================

    const promos = store.promotions.filter(p => p.active);

    $('#promociones').hidden = !promos.length;

    $('#promo-link').hidden = !promos.length;

    $('#promo-grid').innerHTML = promos.map(p => `

        <article class="promo-card reveal">

            <div class="promo-copy">

                <span class="kicker">

                    ✦ DESCUBRE MÁS

                </span>

                <h3>${esc(p.title)}</h3>

                <p>${esc(p.description)}</p>

                <a
                    class="btn primary"
                    href="${esc(p.href)}"
                >
                    ${esc(p.action)} →
                </a>

            </div>

            <img
                class="promo-photo"
                src="${esc(p.image)}"
                alt="Tres sabores de helados"
                loading="lazy"
            >

        </article>

    `).join('');

    // ======================================
    // INFORMACIÓN DEL NEGOCIO
    // ======================================

    $('#business-details').innerHTML = [

        store.hours &&
            `<span>◷ ${esc(store.hours)}</span>`,

        store.delivery &&
            `<span>⌖ ${esc(store.delivery)}</span>`,

        ...store.socials
            .filter(s => /^https:\/\//.test(s.url))
            .map(s => `

                <a
                    href="${esc(s.url)}"
                    target="_blank"
                    rel="noopener noreferrer"
                >

                    ${esc(s.label)} ↗

                </a>

            `)

    ].filter(Boolean).join('');

}

// ==========================================
// OBTENER PRODUCTOS DEL CARRITO
// ==========================================

function items() {

    return products
        .filter(p => p.available && cart[p.id] > 0)
        .map(p => ({
            p,
            q: cart[p.id]
        }));

}

// ==========================================
// CALCULAR TOTALES
// ==========================================

function totals() {

    const list = items();

    return {

        count: list.reduce(
            (s, x) => s + x.q,
            0
        ),

        known: list.reduce(
            (s, x) => s + (x.p.priceCents ?? 0) * x.q,
            0
        ),

        pending: list.some(
            x => x.p.priceCents === null
        )

    };

}

// ==========================================
// GUARDAR CARRITO
// ==========================================

function save() {

    try {

        localStorage.setItem(
            'maraditos-cart-v1',
            JSON.stringify(cart)
        );

    } catch {}

    renderCart();

}

// ==========================================
// RENDERIZAR CARRITO
// ==========================================

function renderCart() {

    const list = items();

    const {
        count,
        known,
        pending
    } = totals();

    $$('[data-cart-count]').forEach(e => {

        e.textContent = count;

    });

    $('#float-summary').textContent = count

        ? `${count} ${count === 1 ? 'producto' : 'productos'} · ${
            pending ? 'Por confirmar' : fmt(known)
        }`

        : 'Aún vacío';

    $('#cart-items').innerHTML = list.length

        ? list.map(({ p, q }) => `

            <div class="cart-row" style="${theme(p)}">

                <img src="${esc(p.cup)}" alt="">

                <div>

                    <h3>${esc(p.name)}</h3>

                    <p>

                        ${p.priceCents === null
                            ? 'Precio por confirmar'
                            : fmt(p.priceCents * q)}

                    </p>

                    ${quantityHtml(p.id, q, 'cart')}

                </div>

                <button
                    class="remove"
                    data-remove="${esc(p.id)}"
                    aria-label="Eliminar ${esc(p.name)}"
                >
                    ×
                </button>

            </div>

        `).join('')

        : `

            <div class="empty">

                <span>🛍️</span>

                <h3>Tu pedido está vacío</h3>

                <p>
                    Agrega tus sabores favoritos para empezar.
                </p>

                <button class="btn primary" data-menu>

                    Ver menú

                </button>

            </div>

        `;

    $('#total-label').textContent = pending

        ? 'Subtotal conocido'

        : 'Subtotal';

    $('#cart-total').textContent = pending && !known

        ? 'Por confirmar'

        : fmt(known);

    $('#cart-hint').textContent = pending

        ? 'Hay productos con precio pendiente. Confirmaremos el total y la entrega por WhatsApp.'

        : 'La entrega, si aplica, se confirma por WhatsApp.';

    $('#checkout').disabled = !count;

    $('#copy-order').disabled = !count;

    $('#cart-bottom').hidden = !count;

}

// ==========================================
// AGREGAR PRODUCTOS
// ==========================================

function add(id, n) {

    const p = byId(id);

    if (!p?.available) return;

    cart[id] = clamp(
        (cart[id] || 0) + n
    );

    save();

    toast(`${p.name} · agregado al pedido`);

}

// ==========================================
// ABRIR Y CERRAR CARRITO
// ==========================================

function openCart() {

    if (dialog.open) return;

    lastFocus = document.activeElement;

    renderCart();

    dialog.showModal();

    document.body.style.overflow = 'hidden';

    $('#close-cart').focus();

}

function closeCart() {

    if (dialog.open) {

        dialog.close();

    }

}

dialog.addEventListener('close', () => {

    document.body.style.overflow = '';

    lastFocus?.focus();

});

dialog.addEventListener('click', e => {

    if (e.target === dialog) {

        closeCart();

    }

});

// ==========================================
// GENERAR MENSAJE DE WHATSAPP
// SIN EMOJIS AUTOMÁTICOS NI PRECIOS FIJOS
// ==========================================

function orderText() {

    const lista = items();

    const {
        count,
        known,
        pending
    } = totals();

    const lines = [

        `¡Hola! Quisiera realizar un pedido de ${store.brand}:`,

        '',

        'Detalle del pedido:',

        ''

    ];

    // El precio se obtiene directamente de catalogo.js

    lista.forEach(({ p, q }) => {

        const subtotalProducto = p.priceCents === null

            ? 'Precio por confirmar'

            : fmt(p.priceCents * q);

        lines.push(
            `- ${q} x ${p.name} - ${subtotalProducto}`
        );

    });

    lines.push('');

    lines.push(`Cantidad total: ${count}`);

    if (pending) {

        lines.push(
            `Subtotal conocido: ${known ? fmt(known) : 'Por confirmar'} (faltan precios)`
        );

    } else {

        lines.push(
            `Subtotal: ${fmt(known)}`
        );

    }

    const note = $('#note').value.trim();

    if (note) {

        lines.push('');

        lines.push(`Nota: ${note}`);

    }

    lines.push('');

    lines.push(
        '¿Me confirmas la disponibilidad y la entrega?'
    );

    lines.push('¡Gracias!');

    return lines.join('\n');

}

// ==========================================
// COPIAR MENSAJE DEL PEDIDO
// ==========================================

async function copyOrder() {

    const msg = orderText();

    try {

        await navigator.clipboard.writeText(msg);

        toast('¡Mensaje copiado!');

    } catch {

        const field = document.createElement('textarea');

        field.value = msg;

        dialog.append(field);

        field.select();

        try {

            if (document.execCommand('copy')) {

                toast('¡Mensaje copiado!');

            } else {

                toast('Selecciona y copia el mensaje.');

            }

        } catch {

            toast('No se pudo copiar automáticamente.');

        }

        field.remove();

    }

}

// ==========================================
// ENVIAR PEDIDO A WHATSAPP
// ==========================================

$('#checkout').addEventListener('click', () => {

    // Evitar pedidos vacíos

    if (!totals().count) return;

    // Obtener número desde catalogo.js

    const phone = store.whatsapp.replace(/\D/g, '');

    // Validar número de WhatsApp

    if (!/^\d{8,15}$/.test(phone)) {

        copyOrder();

        $('#cart-hint').textContent =
            'WhatsApp aún no está configurado. Configura tu número en catalogo.js.';

        return;

    }

    // Generar mensaje con precios actualizados

    const message = orderText();

    // Construir enlace de WhatsApp

    const url =
        `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    // Abrir conversación con mensaje precargado

    window.open(
        url,
        '_blank',
        'noopener,noreferrer'
    );

});

// ==========================================
// EVENTOS DEL CARRITO
// ==========================================

$('#copy-order').addEventListener(
    'click',
    copyOrder
);

$('#close-cart').addEventListener(
    'click',
    closeCart
);

$('#contact-order').addEventListener('click', () => {

    if (totals().count) {

        openCart();

    } else {

        $('#menu').scrollIntoView({
            behavior: 'smooth'
        });

    }

});

// ==========================================
// CONTROLES DEL CARRUSEL
// ==========================================

$('#prev').addEventListener('click', () => {

    changeSlide(slide - 1);

});

$('#next').addEventListener('click', () => {

    changeSlide(slide + 1);

});

// ==========================================
// DESLIZAMIENTO TÁCTIL
// ==========================================

let startX = 0;
let startY = 0;

$('#hero-content').addEventListener('touchstart', e => {

    startX = e.changedTouches[0].screenX;

    startY = e.changedTouches[0].screenY;

}, {
    passive: true
});

$('#hero-content').addEventListener('touchend', e => {

    const dx = e.changedTouches[0].screenX - startX;

    const dy = e.changedTouches[0].screenY - startY;

    if (
        Math.abs(dx) > 55 &&
        Math.abs(dx) > Math.abs(dy) * 1.5
    ) {

        changeSlide(
            slide + (dx < 0 ? 1 : -1)
        );

    }

}, {
    passive: true
});

// ==========================================
// REPRODUCCIÓN AUTOMÁTICA DEL CARRUSEL
// ==========================================

let autoplay;

function resetAuto() {

    clearInterval(autoplay);

    if (
        !matchMedia('(prefers-reduced-motion: reduce)').matches &&
        featured.length > 1
    ) {

        autoplay = setInterval(() => {

            if (
                !document.hidden &&
                !dialog.open &&
                window.scrollY < 150 &&
                !$('#inicio').matches(':hover') &&
                !$('#inicio').contains(document.activeElement)
            ) {

                changeSlide(slide + 1);

            }

        }, 8500);

    }

}

resetAuto();

// ==========================================
// MENÚ RESPONSIVE
// ==========================================

const nav = $('#nav');

const toggle = $('#nav-toggle');

toggle.addEventListener('click', () => {

    const open = nav.classList.toggle('open');

    toggle.setAttribute(
        'aria-expanded',
        String(open)
    );

});

nav.addEventListener('click', e => {

    if (e.target.closest('a')) {

        nav.classList.remove('open');

        toggle.setAttribute(
            'aria-expanded',
            'false'
        );

    }

});

// ==========================================
// EVENTOS GENERALES
// ==========================================

document.addEventListener('click', e => {

    const b = e.target.closest('button');

    if (!b) return;

    // Abrir carrito

    if (b.hasAttribute('data-open-cart')) {

        openCart();

    }

    // Cambiar producto del carrusel

    if (b.dataset.slide !== undefined) {

        changeSlide(
            Number(b.dataset.slide)
        );

    }

    // Agregar producto

    if (b.dataset.add) {

        add(
            b.dataset.add,

            b.dataset.single
                ? 1
                : quantities[b.dataset.add]
        );

    }

    // Modificar cantidades

    if (b.dataset.qty) {

        const id = b.dataset.qty;

        const delta = Number(b.dataset.delta);

        if (b.dataset.kind === 'cart') {

            const q = clamp(
                (cart[id] || 0) + delta
            );

            if (q) {

                cart[id] = q;

            } else {

                delete cart[id];

            }

            save();

            const target = $(
                `[data-qty="${id}"][data-kind="cart"][data-delta="${delta}"]`
            );

            target?.focus();

        } else {

            quantities[id] = Math.max(
                1,
                clamp(quantities[id] + delta)
            );

            $(`#menu-qty-${id}`).textContent =
                quantities[id];

        }

    }

    // Eliminar producto

    if (b.dataset.remove) {

        delete cart[b.dataset.remove];

        save();

    }

    // Ir a un producto específico

    if (b.dataset.gotoProduct) {

        document
            .getElementById(
                `product-${b.dataset.gotoProduct}`
            )
            ?.scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            });

    }

    // Regresar al menú

    if (b.hasAttribute('data-menu')) {

        closeCart();

        $('#menu').scrollIntoView({
            behavior: 'smooth'
        });

    }

});

// ==========================================
// INICIALIZACIÓN
// ==========================================

renderMenu();

hero();

renderCart();

$('#year').textContent =
    new Date().getFullYear();

$('#brand-footer').textContent =
    store.brand;

document.title =
    `${store.brand} — Helados de fruta`;

// ==========================================
// ANIMACIONES DURANTE EL SCROLL
// ==========================================

if ('IntersectionObserver' in window) {

    document.documentElement.classList.add('js');

    const observer = new IntersectionObserver(

        entries => {

            for (const e of entries) {

                if (e.isIntersecting) {

                    e.target.classList.add('seen');

                    observer.unobserve(e.target);

                }

            }

        },

        {
            threshold: 0.1
        }

    );

    $$('.reveal').forEach(el => {

        observer.observe(el);

    });

    const navObserver = new IntersectionObserver(

        entries => {

            entries.forEach(e => {

                if (e.isIntersecting) {

                    $$('.nav a').forEach(a => {

                        a.classList.toggle(
                            'active',
                            a.hash === '#' + e.target.id
                        );

                    });

                }

            });

        },

        {
            rootMargin: '-25% 0px -55% 0px'
        }

    );

    $$('main section:not([hidden])').forEach(s => {

        navObserver.observe(s);

    });

}