/* VOYAGE DE RÊVE - APP.JS */

const WHATSAPP = '916200062060';
const ADMIN_EMAIL = 'admin@voyagedereve.com';
const ADMIN_PASSWORD = 'Admin@123';

/* DESTINATIONS */

const destinations = [
  {id:'india-jaipur',country:'India',city:'Jaipur & Rajasthan',region:'Rajasthan',days:7,price:899,image:'https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=1200&q=85',tag:'Culture & heritage',desc:'Palaces, colourful bazaars and desert landscapes.'},
  {id:'india-kerala',country:'India',city:'Kerala Backwaters',region:'Kerala',days:6,price:749,image:'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=85',tag:'Nature escape',desc:'Houseboats, tea gardens and tropical greenery.'},
  {id:'india-kashmir',country:'India',city:'Kashmir Valley',region:'Kashmir',days:6,price:999,image:'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1200&q=85',tag:'Mountain escape',desc:'Alpine lakes, gardens and Himalayan views.'},
  {id:'india-agra',country:'India',city:'Agra & Delhi',region:'North India',days:4,price:499,image:'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=85',tag:'Iconic India',desc:'The Taj Mahal, historic streets and grand forts.'},
  {id:'nepal-kathmandu',country:'Nepal',city:'Kathmandu Valley',region:'Bagmati',days:5,price:599,image:'https://images.unsplash.com/photo-1605640840605-14ac1855827b?auto=format&fit=crop&w=1200&q=85',tag:'Culture & temples',desc:'Ancient squares, stupas and mountain culture.'},
  {id:'nepal-pokhara',country:'Nepal',city:'Pokhara',region:'Gandaki',days:5,price:649,image:'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=85',tag:'Lakes & mountains',desc:'Peaceful lakeside days beneath the Annapurna range.'},
  {id:'nepal-chitwan',country:'Nepal',city:'Chitwan National Park',region:'Chitwan',days:3,price:429,image:'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1200&q=85',tag:'Wildlife',desc:'Jungle landscapes and rich wildlife experiences.'},
  {id:'sri-lanka-sigiriya',country:'Sri Lanka',city:'Sigiriya & Cultural Triangle',region:'Central Province',days:5,price:699,image:'https://images.unsplash.com/photo-1588598198321-9735fd5f4f7f?auto=format&fit=crop&w=1200&q=85',tag:'Heritage',desc:'Rock fortresses, ancient cities and lush countryside.'},
  {id:'sri-lanka-ella',country:'Sri Lanka',city:'Ella & Hill Country',region:'Uva',days:4,price:549,image:'https://images.unsplash.com/photo-1546708973-b339540b5162?auto=format&fit=crop&w=1200&q=85',tag:'Scenic rail journey',desc:'Tea plantations, misty hills and iconic train rides.'},
  {id:'sri-lanka-galle',country:'Sri Lanka',city:'Galle & South Coast',region:'Southern Province',days:5,price:629,image:'https://images.unsplash.com/photo-1533104816931-20fa691ff6ca?auto=format&fit=crop&w=1200&q=85',tag:'Coastal retreat',desc:'Colonial charm, beaches and ocean-side living.'},
  {id:'bhutan-paro',country:'Bhutan',city:'Paro & Tiger’s Nest',region:'Paro',days:5,price:1199,image:'https://images.unsplash.com/photo-1544735716-3e6a8b5f4b8d?auto=format&fit=crop&w=1200&q=85',tag:'Himalayan wonder',desc:'Sacred monasteries and dramatic mountain trails.'},
  {id:'bhutan-thimphu',country:'Bhutan',city:'Thimphu',region:'Thimphu',days:4,price:999,image:'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=85',tag:'Local culture',desc:'Discover Bhutanese traditions, markets and cuisine.'},
  {id:'bhutan-punakha',country:'Bhutan',city:'Punakha Valley',region:'Punakha',days:4,price:899,image:'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=85',tag:'Valley escape',desc:'Riverside dzongs, suspension bridges and green valleys.'}
];

/* TRANSLATIONS */

const translations = {
en:{
navHome:'Home',navDest:'Destinations',navAbout:'Our approach',navContact:'Contact',
login:'Login',account:'My account',admin:'Admin',
eyebrow:'TAILOR-MADE JOURNEYS • SOUTH ASIA',
hero1:'The world is wide.',hero2:'Your journey should be personal.',
heroText:'Thoughtfully designed journeys through India, Nepal, Sri Lanka and Bhutan — made for curious travellers.',
explore:'Explore destinations',plan:'Plan your journey',
introLabel:'A DIFFERENT WAY TO TRAVEL',
introTitle:'Travel deeper. Feel more.',
introText:'From Himalayan horizons to tropical shores, we connect you with places, people and stories that make every journey meaningful.',
destTitle:'Find your somewhere',
destText:'Four remarkable countries. Countless ways to experience them.',
all:'All destinations',from:'From',days:'days',view:'Discover journey',
whyLabel:'THE VOYAGE DE RÊVE DIFFERENCE',
whyTitle:'Thoughtful travel, beautifully considered',
why1:'Made around you',why1t:'Personal itineraries shaped around your interests, pace and travel style.',
why2:'Local connections',why2t:'Meet the people and discover the traditions that bring each place to life.',
why3:'Here when you need us',why3t:'A dedicated team to support you before and throughout your journey.',
ctaTitle:'Your next story starts here.',
ctaText:'Tell us what inspires you. We’ll help shape a journey worth remembering.',
ctaButton:'Talk to our team',
contactTitle:'Let’s plan your next journey',
contactText:'Have a question or planning a trip? Our team is here to help.',
customerLogin:'Customer login',adminLogin:'Admin login',
loginTitle:'Welcome back',loginSub:'Sign in to continue your journey.',
signup:'Create account',email:'Email address',password:'Password',
fullName:'Full name',signIn:'Sign in',create:'Create account',
dashboard:'My account',bookings:'My bookings',
noBookings:'You have no bookings yet.',
bookingTitle:'Plan your journey',travelDate:'Travel date',
travellers:'Travellers',notes:'Special requests (optional)',
sendBooking:'Create booking',
bookingSuccess:'Your booking request has been created.',
invoice:'Download invoice',status:'Status',pending:'Pending',
adminTitle:'Admin dashboard',totalBookings:'Total bookings',
customers:'Customers',manageBookings:'Manage bookings',
customer:'Customer',trip:'Journey',date:'Travel date',
amount:'Total',action:'Action',confirm:'Confirm',cancel:'Cancel',
country:'Country',duration:'Duration',price:'Price per person',
secureNote:'Demo account system: connect a secure backend before publishing.'
},

fr:{
navHome:'Accueil',navDest:'Destinations',navAbout:'Notre approche',navContact:'Contact',
login:'Connexion',account:'Mon compte',admin:'Admin',
eyebrow:'VOYAGES SUR MESURE • ASIE DU SUD',
hero1:'Le monde est vaste.',hero2:'Votre voyage est unique.',
heroText:'Des voyages imaginés avec soin en Inde, au Népal, au Sri Lanka et au Bhoutan — pour les voyageurs curieux.',
explore:'Explorer les destinations',plan:'Créer mon voyage',
introLabel:'UNE AUTRE FAÇON DE VOYAGER',
introTitle:'Voyager plus loin. Ressentir davantage.',
introText:'Des sommets de l’Himalaya aux rivages tropicaux, nous vous rapprochons des lieux, des habitants et des histoires qui rendent chaque voyage unique.',
destTitle:'Trouvez votre ailleurs',
destText:'Quatre pays remarquables. Mille façons de les découvrir.',
all:'Toutes les destinations',from:'À partir de',days:'jours',view:'Découvrir',
whyLabel:'L’ESPRIT VOYAGE DE RÊVE',
whyTitle:'Le voyage pensé avec élégance',
why1:'Imaginé pour vous',why1t:'Des itinéraires personnels selon vos envies, votre rythme et votre style.',
why2:'Rencontres locales',why2t:'Rencontrez les habitants et découvrez les traditions qui font vivre chaque lieu.',
why3:'À vos côtés',why3t:'Une équipe dédiée avant et pendant votre voyage.',
ctaTitle:'Votre prochaine histoire commence ici.',
ctaText:'Parlez-nous de vos envies. Nous imaginerons un voyage inoubliable.',
ctaButton:'Parler à notre équipe',
contactTitle:'Imaginons votre prochain voyage',
contactText:'Une question ou un projet de voyage ? Notre équipe est là pour vous aider.',
customerLogin:'Espace client',adminLogin:'Espace admin',
loginTitle:'Ravi de vous retrouver',
loginSub:'Connectez-vous pour poursuivre votre voyage.',
signup:'Créer un compte',email:'Adresse e-mail',password:'Mot de passe',
fullName:'Nom complet',signIn:'Se connecter',create:'Créer un compte',
dashboard:'Mon compte',bookings:'Mes réservations',
noBookings:'Vous n’avez pas encore de réservation.',
bookingTitle:'Organiser votre voyage',travelDate:'Date de départ',
travellers:'Voyageurs',notes:'Demandes particulières (facultatif)',
sendBooking:'Créer la réservation',
bookingSuccess:'Votre demande de réservation a été créée.',
invoice:'Télécharger la facture',status:'Statut',pending:'En attente',
adminTitle:'Tableau de bord admin',totalBookings:'Réservations',
customers:'Clients',manageBookings:'Gérer les réservations',
customer:'Client',trip:'Voyage',date:'Date',amount:'Total',
action:'Action',confirm:'Confirmer',cancel:'Annuler',
country:'Pays',duration:'Durée',price:'Prix par personne',
secureNote:'Compte de démonstration : connectez un serveur sécurisé avant publication.'
}
};

/* APP STATE */

let state = {
lang:'en',
page:'home',
country:'All',
mobile:false,
user:JSON.parse(localStorage.getItem('vdr_user') || 'null'),
selected:null,
authRole:'customer',
authMode:'login',
error:'',
notice:'',
booking:{date:'',travellers:2,notes:''}
};

const t = () => translations[state.lang];
const money = n => '€' + Number(n).toLocaleString('en-US');

const bookings = () => JSON.parse(localStorage.getItem('vdr_bookings') || '[]');
const saveBookings = data => localStorage.setItem('vdr_bookings',JSON.stringify(data));

const esc = s => String(s ?? '').replace(/[&<>"']/g,c=>({
'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
}[c]));

/* COMMON FUNCTIONS */

function whatsapp(text='Hello! I would like to plan a trip with Voyage de Rêve.') {
window.open(
`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`,
'_blank',
'noopener,noreferrer'
);
}

function nav(page) {
state.page = page;
state.mobile = false;
state.notice = '';
state.error = '';
render();
window.scrollTo({top:0,behavior:'smooth'});
}

/* HEADER */

function header() {
return `
<header class="site-header">

<a class="brand" href="#" data-action="home">
<span class="brand-mark">V<span>✦</span></span>
<span class="brand-copy">
<strong>VOYAGE DE RÊVE</strong>
<small>TRAVEL • DISCOVER • FEEL</small>
</span>
</a>

<button class="mobile-toggle" data-action="mobile" aria-label="Toggle menu">
${state.mobile?'✕':'☰'}
</button>

<nav class="main-nav ${state.mobile?'is-open':''}">
<button data-action="home">${t().navHome}</button>
<button data-scroll="destinations">${t().navDest}</button>
<button data-scroll="approach">${t().navAbout}</button>
<button data-scroll="contact">${t().navContact}</button>
</nav>

<div class="header-actions">

<label class="lang-select-wrap">
<span>◎</span>
<select class="lang-select" data-language-select aria-label="Select language">
<option value="en" ${state.lang==='en'?'selected':''}>English</option>
<option value="fr" ${state.lang==='fr'?'selected':''}>Français</option>
</select>
</label>

${state.user ? `
<div class="user-menu">
<button class="outline-btn small" data-action="dashboard">
${state.user.role==='admin'?t().admin:t().account}
</button>
<button class="icon-btn" data-action="logout">↪</button>
</div>
` : `
<button class="dark-btn small" data-action="login">${t().login} ↗</button>
`}

</div>
</header>`;
}

/* HOME PAGE */

function home() {
const list = destinations.filter(d =>
state.country==='All' || d.country===state.country
);

return `
<main>

<section class="hero">
<div class="hero-image"></div>
<div class="hero-shade"></div>

<div class="hero-content">
<div class="eyebrow light">${t().eyebrow}</div>
<h1>${t().hero1}<br>${t().hero2}</h1>
<p>${t().heroText}</p>

<div class="hero-actions">
<button class="cream-btn" data-scroll="destinations">
${t().explore} →
</button>
<button class="text-btn light-text" data-action="whatsapp">
${t().plan} ↗
</button>
</div>
</div>

<div class="hero-caption">
<span>01 / 04</span>
<span>INDIA · NEPAL · SRI LANKA · BHUTAN</span>
</div>
</section>

<section class="intro section-wrap">
<div class="intro-image">
<img src="https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1000&q=85" alt="Beautiful travel landscape">
<span class="image-stamp">A JOURNEY<br>TO REMEMBER</span>
</div>

<div class="intro-copy">
<div class="eyebrow">${t().introLabel}</div>
<h2>${t().introTitle}</h2>
<p>${t().introText}</p>
<div class="intro-signature">Voyage de Rêve <span>—</span> Your travel partner</div>
</div>
</section>

<section class="destinations-section" id="destinations">
<div class="section-wrap">

<div class="section-heading">
<div>
<div class="eyebrow">${t().country.toUpperCase()} · 04 COUNTRIES</div>
<h2>${t().destTitle}</h2>
<p>${t().destText}</p>
</div>
<span class="heading-index">01 — 04</span>
</div>

<div class="filter-row">
${['All','India','Nepal','Sri Lanka','Bhutan'].map(c=>`
<button class="filter-chip ${state.country===c?'active':''}" data-country="${c}">
${c==='All'?t().all:c}
</button>
`).join('')}
</div>

<div class="destination-grid">
${list.map(d=>`
<article class="destination-card">

<button class="destination-image" data-book="${d.id}">
<img src="${d.image}" alt="${esc(d.city)}, ${d.country}" loading="lazy">
<span class="image-tag">${d.tag}</span>
<span class="image-arrow">↗</span>
</button>

<div class="destination-info">
<div class="destination-meta">
<span>⌖ ${d.country}</span>
<span>${d.days} ${t().days}</span>
</div>

<h3>${esc(d.city)}</h3>
<p>${d.desc}</p>

<div class="card-bottom">
<span class="price-label">
${t().from} <strong>${money(d.price)}</strong>
<small> / person</small>
</span>
<button class="link-arrow" data-book="${d.id}">${t().view} →</button>
</div>
</div>
</article>
`).join('')}
</div>
</div>
</section>

<section class="approach-section section-wrap" id="approach">
<div class="approach-top">
<div class="eyebrow">${t().whyLabel}</div>
<h2>${t().whyTitle}</h2>
</div>

<div class="feature-grid">
<div class="feature">
<span class="feature-icon">✧</span>
<h3>${t().why1}</h3>
<p>${t().why1t}</p>
</div>
<div class="feature">
<span class="feature-icon">✦</span>
<h3>${t().why2}</h3>
<p>${t().why2t}</p>
</div>
<div class="feature">
<span class="feature-icon">◇</span>
<h3>${t().why3}</h3>
<p>${t().why3t}</p>
</div>
</div>
</section>

<section class="cta-band">
<div>
<div class="eyebrow light">YOUR NEXT ADVENTURE</div>
<h2>${t().ctaTitle}</h2>
<p>${t().ctaText}</p>
</div>
<button class="cream-btn" data-action="whatsapp">${t().ctaButton} ↗</button>
</section>

</main>

<footer class="footer" id="contact">
<div class="footer-main">

<div class="footer-brand">
<a class="brand brand-footer" href="#" data-action="home">
<span class="brand-mark">V<span>✦</span></span>
<span class="brand-copy">
<strong>VOYAGE DE RÊVE</strong>
<small>TRAVEL • DISCOVER • FEEL</small>
</span>
</a>
<p>${t().contactText}</p>
</div>

<div class="footer-contact">
<h3>${t().contactTitle}</h3>
<a href="https://www.instagram.com/" target="_blank">◎ Instagram</a>
<a href="https://www.facebook.com/" target="_blank">f Facebook</a>
<button data-action="whatsapp">◉ WhatsApp · +91 62000 62060</button>
</div>

<div class="footer-admin">
<h3>Quick access</h3>
<button data-action="login">${t().customerLogin} ↗</button>
<button data-action="admin-login">${t().adminLogin} ↗</button>
</div>

</div>

<div class="footer-bottom">
<span>© ${new Date().getFullYear()} Voyage de Rêve. All rights reserved.</span>
<span>Made for meaningful journeys.</span>
</div>
</footer>
`;
}

/* LOGIN PAGE */

function login() {
return `
<main class="auth-page">

<div class="auth-photo">
<img src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=85" alt="Travel landscape">
<div class="auth-photo-copy">
<span>VOYAGE DE RÊVE</span>
<h2>Every journey<br>begins with a dream.</h2>
</div>
</div>

<div class="auth-panel">
<button class="back-link" data-action="home">← ${t().navHome}</button>

<div class="auth-box">
<div class="eyebrow">YOUR JOURNEY, YOUR ACCOUNT</div>
<h1>${t().loginTitle}</h1>
<p>${t().loginSub}</p>

<div class="auth-tabs">
<button class="${state.authRole==='customer'?'selected':''}" data-role="customer">${t().customerLogin}</button>
<button class="${state.authRole==='admin'?'selected':''}" data-role="admin">${t().adminLogin}</button>
</div>

<form class="auth-form" id="auth-form">

${state.authMode==='signup' && state.authRole==='customer' ? `
<label>${t().fullName}
<input name="name" required placeholder="Your full name">
</label>` : ''}

<label>${t().email}
<input name="email" type="email" required placeholder="name@example.com">
</label>

<label>${t().password}
<input name="password" type="password" minlength="6" required placeholder="••••••••">
</label>

${state.error ? `<div class="form-error">${esc(state.error)}</div>` : ''}

<button class="dark-btn full" type="submit">
${state.authMode==='signup'?t().create:t().signIn} →
</button>
</form>

${state.authRole==='customer' ? `
<div class="auth-switch">
${state.authMode==='login'?'New to Voyage de Rêve?':'Already have an account?'}
<button data-action="auth-mode">${state.authMode==='login'?t().signup:t().signIn}</button>
</div>` : `
<div class="demo-credentials">
<strong>Demo admin access</strong><br>
${ADMIN_EMAIL}<br>${ADMIN_PASSWORD}
</div>`}

<p class="secure-note">${t().secureNote}</p>
</div>
</div>
</main>
`;
}

/* BOOKING PAGE */

function bookingPage() {
const d = state.selected;
if (!d) return home();

return `
<main class="form-page">
<div class="form-layout">

<div class="booking-summary">
<img src="${d.image}" alt="${esc(d.city)}">
<div class="eyebrow">${d.country}</div>
<h2>${esc(d.city)}</h2>
<p>${d.desc}</p>

<div class="summary-line">
<span>${t().duration}</span>
<strong>${d.days} ${t().days}</strong>
</div>

<div class="summary-line">
<span>${t().price}</span>
<strong>${money(d.price)}</strong>
</div>
</div>

<div class="booking-form-wrap">
<button class="back-link" data-action="home">← ${t().navDest}</button>
<div class="eyebrow">PERSONALISE YOUR EXPERIENCE</div>
<h1>${t().bookingTitle}</h1>
<p>${t().secureNote}</p>

<form class="booking-form" id="booking-form">

<label>${t().fullName}
<input value="${esc(state.user?.name||'')}" readonly>
</label>

<label>${t().email}
<input value="${esc(state.user?.email||'')}" readonly>
</label>

<div class="form-two">
<label>${t().travelDate}
<input name="date" type="date" min="${new Date().toISOString().slice(0,10)}" value="${state.booking.date}" required>
</label>

<label>${t().travellers}
<select name="travellers">
${Array.from({length:10},(_,i)=>i+1).map(n=>`
<option value="${n}" ${Number(state.booking.travellers)===n?'selected':''}>${n}</option>
`).join('')}
</select>
</label>
</div>

<label>${t().notes}
<textarea name="notes" rows="4">${esc(state.booking.notes)}</textarea>
</label>

${state.error ? `<div class="form-error">${esc(state.error)}</div>` : ''}

<div class="booking-total">
<span>Estimated total</span>
<strong>${money(d.price*Number(state.booking.travellers))}</strong>
</div>

<button class="dark-btn full" type="submit">${t().sendBooking} →</button>

<p class="form-footnote">
Your booking request will also open a WhatsApp message to our team.
Final confirmation is subject to availability.
</p>

</form>
</div>
</div>
</main>
`;
}

/* CUSTOMER ACCOUNT */

function accountPage() {
const mine = bookings().filter(b=>b.email===state.user.email);

return `
<main class="dashboard-page">

<div class="dashboard-heading">
<div>
<div class="eyebrow">CUSTOMER SPACE</div>
<h1>${t().dashboard}</h1>
<p>Welcome, ${esc(state.user.name)}</p>
</div>
<button class="outline-btn" data-action="logout">↪ Log out</button>
</div>

${state.notice ? `<div class="success-banner">✓ ${esc(state.notice)}</div>` : ''}

<section class="dashboard-card">
<div class="dashboard-card-head">
<div>
<h2>${t().bookings}</h2>
<p>Your travel plans and booking documents.</p>
</div>
<span>✈</span>
</div>

${mine.length===0 ? `
<div class="empty-state">
<p>${t().noBookings}</p>
<button class="dark-btn" data-action="home">${t().explore} →</button>
</div>
` : `
<div class="booking-list">
${mine.map(b=>`
<div class="booking-row">
<div class="booking-row-main">
<span class="booking-id">${b.id}</span>
<h3>${esc(b.destination)}, ${esc(b.country)}</h3>
<p>${b.date} · ${b.travellers} traveller(s)</p>
</div>

<div class="booking-row-side">
<strong>${money(b.total)}</strong>
<span class="status ${b.status.toLowerCase()}">${b.status}</span>
<button class="outline-btn small" data-invoice="${b.id}">${t().invoice}</button>
</div>
</div>
`).join('')}
</div>`}
</section>
</main>
`;
}

/* ADMIN DASHBOARD */

function adminPage() {
const all = bookings();

return `
<main class="dashboard-page">

<div class="dashboard-heading">
<div>
<div class="eyebrow">VOYAGE DE RÊVE · MANAGEMENT</div>
<h1>${t().adminTitle}</h1>
<p>Signed in as ${esc(state.user.email)}</p>
</div>
<button class="outline-btn" data-action="logout">↪ Log out</button>
</div>

<div class="stats-grid">
<div class="stat-card">
<span>${t().totalBookings}</span>
<strong>${all.length}</strong>
</div>

<div class="stat-card">
<span>${t().customers}</span>
<strong>${new Set(all.map(b=>b.email)).size}</strong>
</div>

<div class="stat-card">
<span>Estimated booking value</span>
<strong>${money(all.reduce((s,b)=>s+b.total,0))}</strong>
</div>
</div>

<section class="dashboard-card">
<div class="dashboard-card-head">
<h2>${t().manageBookings}</h2>
</div>

${all.length===0 ? `
<div class="empty-state">
<p>No bookings to manage yet.</p>
</div>
` : `
<div class="admin-table-wrap">
<table class="admin-table">
<thead>
<tr>
<th>Reference</th>
<th>${t().customer}</th>
<th>${t().trip}</th>
<th>${t().date}</th>
<th>${t().amount}</th>
<th>${t().status}</th>
<th>${t().action}</th>
</tr>
</thead>

<tbody>
${all.map(b=>`
<tr>
<td>${b.id}</td>
<td>${esc(b.name)}<small>${esc(b.email)}</small></td>
<td>${esc(b.destination)}<small>${b.travellers} traveller(s)</small></td>
<td>${b.date}</td>
<td>${money(b.total)}</td>
<td><span class="status ${b.status.toLowerCase()}">${b.status}</span></td>
<td>
<div class="table-actions">
<button data-status="Confirmed" data-id="${b.id}">${t().confirm}</button>
<button data-status="Cancelled" data-id="${b.id}">${t().cancel}</button>
<button data-invoice="${b.id}">Invoice</button>
</div>
</td>
</tr>
`).join('')}
</tbody>
</table>
</div>`}
</section>

<p class="admin-warning">${t().secureNote}</p>
</main>
`;
}

/* RENDER */

function render() {
document.documentElement.lang = state.lang;

let body =
state.page==='home' ? home() :
state.page==='login' ? login() :
state.page==='booking' ? bookingPage() :
state.page==='account' ? accountPage() :
adminPage();

document.getElementById('app').innerHTML = `
<div class="site-shell">
${header()}
${body}
<a class="floating-whatsapp" href="https://wa.me/${WHATSAPP}" target="_blank" rel="noreferrer" aria-label="WhatsApp">◉</a>
</div>
`;
}

/* BOOKING FUNCTIONS */

function beginBooking(id) {
const d = destinations.find(x=>x.id===id);
state.selected = d;

if (!state.user) {
state.authRole='customer';
state.authMode='login';
nav('login');
return;
}

state.booking = {date:'',travellers:2,notes:''};
nav('booking');
}

function authenticate(form) {
const data = new FormData(form);
const name = String(data.get('name')||'').trim();
const email = String(data.get('email')||'').trim().toLowerCase();
const password = String(data.get('password')||'');

if (state.authRole==='admin') {
if (email===ADMIN_EMAIL && password===ADMIN_PASSWORD) {
state.user = {name:'Voyage Admin',email,role:'admin'};
localStorage.setItem('vdr_user',JSON.stringify(state.user));
nav('admin');
} else {
state.error='Incorrect admin credentials.';
render();
}
return;
}

let users = JSON.parse(localStorage.getItem('vdr_customers')||'[]');

if (state.authMode==='signup') {
if (users.some(u=>u.email===email)) {
state.error='An account with this email already exists.';
render();
return;
}

const user = {name,email,password,role:'customer'};
localStorage.setItem('vdr_customers',JSON.stringify([...users,user]));
state.user = {name,email,role:'customer'};

} else {
const user = users.find(u=>u.email===email && u.password===password);

if (!user) {
state.error='Email or password is incorrect. Create an account if you are new.';
render();
return;
}

state.user = {name:user.name,email:user.email,role:'customer'};
}

localStorage.setItem('vdr_user',JSON.stringify(state.user));
nav('account');
}

function createBooking(form) {
const fd = new FormData(form);
const date = fd.get('date');
const travellers = Number(fd.get('travellers'));
const notes = fd.get('notes')||'';

if (!date) {
state.error='Please select a travel date.';
render();
return;
}

const d = state.selected;

const booking = {
id:`VDR-${Date.now().toString().slice(-8)}`,
email:state.user.email,
name:state.user.name,
destination:d.city,
country:d.country,
date,
travellers,
price:d.price,
total:d.price*travellers,
notes,
status:'Pending'
};

saveBookings([booking,...bookings()]);
state.notice = t().bookingSuccess;
nav('account');

whatsapp(
`Hello Voyage de Rêve!
Booking request: ${booking.id}
Customer: ${booking.name}
Destination: ${booking.destination}, ${booking.country}
Travel date: ${booking.date}
Travellers: ${booking.travellers}
Total estimate: ${money(booking.total)}
Email: ${booking.email}`
);
}

/* INVOICE */

function invoice(id) {
const b = bookings().find(x=>x.id===id);
if (!b) return;

const w = window.open('','_blank');
if (!w) {
alert('Please allow pop-ups to download your invoice.');
return;
}

w.document.write(`
<html>
<head>
<title>Voyage de Rêve Invoice</title>
<style>
body{font:14px Arial;padding:45px;color:#263630}
header{background:#25372f;color:white;padding:25px}
h1{font-size:24px}
table{width:100%;margin-top:30px;border-collapse:collapse}
td{padding:12px;border-bottom:1px solid #ddd}
.total{font-size:20px;font-weight:bold;text-align:right;margin-top:25px}
</style>
</head>
<body>

<header>
<h1>VOYAGE DE RÊVE</h1>
TRAVEL BOOKING INVOICE
</header>

<p>Booking reference: ${b.id}</p>
<p>Date issued: ${new Date().toLocaleDateString()}</p>
<p>Customer: ${esc(b.name)} · ${esc(b.email)}</p>

<table>
<tr><td>Destination</td><td>${esc(b.destination)}, ${esc(b.country)}</td></tr>
<tr><td>Travel date</td><td>${b.date}</td></tr>
<tr><td>Travellers</td><td>${b.travellers}</td></tr>
<tr><td>Price per person</td><td>${money(b.price)}</td></tr>
</table>

<p class="total">TOTAL: ${money(b.total)}</p>

<p>This is a booking request invoice, not a tax invoice. Final confirmation and payment terms will be shared by our travel team.</p>

<script>
window.onload=()=>window.print()
<\/script>

</body>
</html>
`);

w.document.close();
}

/* LANGUAGE SELECTOR */

document.addEventListener('change',e=>{
if (e.target.matches('[data-language-select]')) {
state.lang = e.target.value;
render();
}
});

/* CLICK EVENTS */

document.addEventListener('click',e=>{

const a = e.target.closest('[data-action]');

if (a) {
const action = a.dataset.action;

if (action==='home') nav('home');

if (action==='mobile') {
state.mobile = !state.mobile;
render();
}

if (action==='login') {
state.authRole='customer';
state.authMode='login';
nav('login');
}

if (action==='admin-login') {
state.authRole='admin';
state.authMode='login';
nav('login');
}

if (action==='dashboard') {
nav(state.user.role==='admin'?'admin':'account');
}

if (action==='logout') {
state.user=null;
localStorage.removeItem('vdr_user');
nav('home');
}

if (action==='auth-mode') {
state.authMode=state.authMode==='login'?'signup':'login';
state.error='';
render();
}

if (action==='whatsapp') whatsapp();
}

/* SCROLL */

const scroll = e.target.closest('[data-scroll]');

if (scroll) {
const id = scroll.dataset.scroll;

if (state.page!=='home') {
nav('home');
setTimeout(()=>{
document.getElementById(id)?.scrollIntoView({behavior:'smooth'});
},100);
} else {
document.getElementById(id)?.scrollIntoView({behavior:'smooth'});
}
}

/* DESTINATION BOOKING */

const b = e.target.closest('[data-book]');
if (b) beginBooking(b.dataset.book);

/* COUNTRY FILTER */

const c = e.target.closest('[data-country]');

if (c) {
state.country = c.dataset.country;
render();
document.getElementById('destinations')?.scrollIntoView({behavior:'smooth'});
}

/* LOGIN ROLE */

const r = e.target.closest('[data-role]');

if (r) {
state.authRole = r.dataset.role;
state.authMode = 'login';
state.error = '';
render();
}

/* ADMIN BOOKING STATUS */

const s = e.target.closest('[data-status]');

if (s) {
saveBookings(
bookings().map(b=>
b.id===s.dataset.id
? {...b,status:s.dataset.status}
: b
)
);
render();
}

/* INVOICE */

const inv = e.target.closest('[data-invoice]');
if (inv) invoice(inv.dataset.invoice);

});

/* FORM SUBMISSION */

document.addEventListener('submit',e=>{

if (e.target.id==='auth-form') {
e.preventDefault();
authenticate(e.target);
}

if (e.target.id==='booking-form') {
e.preventDefault();
createBooking(e.target);
}

});

/* LIVE BOOKING TOTAL */

document.addEventListener('input',e=>{

if (e.target.name==='travellers' && state.selected) {
state.booking.travellers=e.target.value;

const total = document.querySelector('.booking-total strong');

if (total) {
total.textContent=money(
state.selected.price*Number(e.target.value)
);
}
}

if (e.target.name==='date') {
state.booking.date=e.target.value;
}

if (e.target.name==='notes') {
state.booking.notes=e.target.value;
}

});

/* START WEBSITE */

render();
