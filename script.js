// Real dm-brand products (names, sizes and photos from dm's product catalogue).
// dm.mk has no online shop, so there are no prices; each card links to the brand on dm.mk.
const products = [
{"id": 1, "brand": "Balea", "name": "Aqua Face Gel Cream", "category": "face", "size": "50 ml", "desc": "Light gel face cream for everyday moisture.", "img": "https://products.dm-static.com/images/f_auto,q_auto,c_fit,h_320,w_320/v1789554291/assets/pas/images/4de5d89f-bd4c-463a-b0e1-4d9dfe9276e4/balea-gesichtscreme-gel-aqua", "bg": "#F1F6F9", "link": "https://www.dm.mk/marki/balea"},
{"id": 2, "brand": "alverde", "name": "Collagen Boost Night Cream", "category": "face", "size": "50 ml", "desc": "Certified natural cosmetics night cream.", "img": "https://products.dm-static.com/images/f_auto,q_auto,c_fit,h_320,w_320/v1779315289/assets/pas/images/883b7067-484c-4308-b686-1deaac9a37fe/alverde-naturkosmetik-nachtcreme-kollagen-boost", "bg": "#F9F1F4", "link": "https://www.dm.mk/marki/alverde-naturkosmetik"},
{"id": 3, "brand": "Balea", "name": "Micellar Water for Dry Skin", "category": "face", "size": "400 ml", "desc": "Cleanses and removes make-up in one step.", "img": "https://products.dm-static.com/images/f_auto,q_auto,c_fit,h_320,w_320/v1782343130/assets/pas/images/20741ea1-8307-4d00-ac70-d3b4b352b413/balea-mizellenwasser-trockene-haut", "bg": "#F9F1F2", "link": "https://www.dm.mk/marki/balea"},
{"id": 4, "brand": "Balea", "name": "Sensitive Shampoo", "category": "hair", "size": "300 ml", "desc": "Mild shampoo for sensitive scalps.", "img": "https://products.dm-static.com/images/f_auto,q_auto,c_fit,h_320,w_320/v1773791860/assets/pas/images/97c37001-24c8-4902-994c-ff3813f02dae/balea-shampoo-sensitive", "bg": "#F1F8F9", "link": "https://www.dm.mk/marki/balea"},
{"id": 5, "brand": "Balea Professional", "name": "Plex Care Hair Oil", "category": "hair", "size": "50 ml", "desc": "Salon-style hair oil from the Professional range.", "img": "https://products.dm-static.com/images/f_auto,q_auto,c_fit,h_320,w_320/v1769036847/assets/pas/images/f323d1d1-2df7-423e-b1b4-d80be8d6f848/balea-professional-haaroel-plex-care", "bg": "#F1F9F4", "link": "https://www.dm.mk/dm-asortiman/kosa/profesionalna-nega/balea-professional"},
{"id": 6, "brand": "alverde", "name": "Herbal Shampoo", "category": "hair", "size": "200 ml", "desc": "Natural cosmetics shampoo with herbs.", "img": "https://products.dm-static.com/images/f_auto,q_auto,c_fit,h_320,w_320/v1790805992/assets/pas/images/c4a5d8b8-cb6d-4e8b-942b-0985ea4bc335/alverde-naturkosmetik-shampoo-kraeuter", "bg": "#F9F7F1", "link": "https://www.dm.mk/marki/alverde-naturkosmetik"},
{"id": 7, "brand": "Balea", "name": "Family Fresh Energy Shower Gel", "category": "body", "size": "500 ml", "desc": "Big family-size shower gel.", "img": "https://products.dm-static.com/images/f_auto,q_auto,c_fit,h_320,w_320/v1776376460/assets/pas/images/d4fe2944-ec38-49c4-ae58-6e87a46d2fb5/balea-duschgel-family-frische-energie", "bg": "#F1F8F9", "link": "https://www.dm.mk/marki/balea"},
{"id": 8, "brand": "Balea MEN", "name": "Deep Sensation Deodorant Spray", "category": "body", "size": "150 ml", "desc": "Deodorant spray from Balea MEN.", "img": "https://products.dm-static.com/images/f_auto,q_auto,c_fit,h_320,w_320/v1785281339/assets/pas/images/63ae541f-7c91-4550-87a5-73e86ddee63b/balea-men-deospray-deep-sensation", "bg": "#F9F3F1", "link": "https://www.dm.mk/marki/balea-men"},
{"id": 9, "brand": "Balea", "name": "Urea Body Lotion", "category": "body", "size": "400 ml", "desc": "Body lotion with urea for dry skin.", "img": "https://products.dm-static.com/images/f_auto,q_auto,c_fit,h_320,w_320/v1769302224/assets/pas/images/8b4c4add-1a46-45a7-a72c-617fc6e12ff0/balea-bodylotion-urea", "bg": "#F1F2F9", "link": "https://www.dm.mk/marki/balea"},
{"id": 10, "brand": "babylove", "name": "Sensitive Baby Wipes", "category": "baby", "size": "2 × 80 wipes", "desc": "Gentle wet wipes, double pack.", "img": "https://products.dm-static.com/images/f_auto,q_auto,c_fit,h_320,w_320/v1776807387/assets/pas/images/54c986ce-a30c-4490-b813-d6035dffea4e/babylove-feuchttuecher-sensitive-2x80-st", "bg": "#F1F6F9", "link": "https://www.dm.mk/marki/babylove"},
{"id": 11, "brand": "babylove", "name": "Nappies Size 8 (18+ kg)", "category": "baby", "size": "21 nappies", "desc": "babylove nappies in Maya the Bee design.", "img": "https://products.dm-static.com/images/f_auto,q_auto,c_fit,h_320,w_320/v1790203277/assets/pas/images/c8762f43-a1cd-497a-b123-d3bd384a40d5/babylove-windeln-biene-maja-gr-8-18-kg", "bg": "#F1F7F9", "link": "https://www.dm.mk/marki/babylove"},
{"id": 12, "brand": "dmBio", "name": "Cocoa Spelt Porridge with Hazelnuts", "category": "health", "size": "500 g", "desc": "Organic porridge from dmBio.", "img": "https://products.dm-static.com/images/f_auto,q_auto,c_fit,h_320,w_320/v1791673846/assets/pas/images/0bb9377d-447a-4a80-807d-24e1ec1cea7c/dmbio-porridge-kakao-dinkel-mit-haselnuessen", "bg": "#F9F3F1", "link": "https://www.dm.mk/marki/dmbio"},
{"id": 13, "brand": "Denkmit", "name": "Lemon Fresh Washing-up Liquid", "category": "home", "size": "1 l", "desc": "Washing-up liquid with lemon scent.", "img": "https://products.dm-static.com/images/f_auto,q_auto,c_fit,h_320,w_320/v1790201068/assets/pas/images/e8514ec5-c34a-4781-81bf-d13d9d36daf0/denkmit-spuelmittel-zitronenfrische", "bg": "#F9F7F1", "link": "https://www.dm.mk/marki/denkmit"},
{"id": 14, "brand": "Denkmit", "name": "Ultra Sensitive Colour Detergent", "category": "home", "size": "27 washes", "desc": "Colour laundry detergent for sensitive skin.", "img": "https://products.dm-static.com/images/f_auto,q_auto,c_fit,h_320,w_320/v1782857192/assets/pas/images/182fbad4-0b5a-4b55-90f3-7e20bec10e19/denkmit-colorwaschmittel-ultra-sensitive", "bg": "#F1F5F9", "link": "https://www.dm.mk/marki/denkmit"},
{"id": 15, "brand": "Profissimo", "name": "2-in-1 Kitchen Cloths", "category": "home", "size": "5 cloths", "desc": "Reusable cloths for the kitchen.", "img": "https://products.dm-static.com/images/f_auto,q_auto,c_fit,h_320,w_320/v1785537817/assets/pas/images/12145197-c8f5-4ede-bffd-74ccf55d1d80/profissimo-2in1-kuechentuecher", "bg": "#F9F1F1", "link": "https://www.dm.mk/marki/profissimo"},
{"id": 16, "brand": "Mivolis", "name": "Magnesium Citrate 400 Sticks", "category": "health", "size": "20 sticks", "desc": "Food supplement granules in single sticks.", "img": "https://products.dm-static.com/images/f_auto,q_auto,c_fit,h_320,w_320/v1775858804/assets/pas/images/d7673307-0257-46f9-9d20-d10d0ec727c5/mivolis-magnesium-citrat-400-granulat-sticks-20-st", "bg": "#F9F1F2", "link": "https://www.dm.mk/marki/mivolis"},
{"id": 17, "brand": "Dontodent", "name": "Antibacterial Toothpaste", "category": "health", "size": "125 ml", "desc": "Everyday toothpaste from Dontodent.", "img": "https://products.dm-static.com/images/f_auto,q_auto,c_fit,h_320,w_320/v1779930034/assets/pas/images/3d60cd19-93aa-46f0-91ce-65c20f1f1ff6/dontodent-zahnpasta-antibakteriell", "bg": "#F1F9F8", "link": "https://www.dm.mk/marki/dontodent"},
{"id": 18, "brand": "dmBio", "name": "Ginger, Lemon & Manuka Herbal Tea", "category": "health", "size": "20 tea bags", "desc": "Organic herbal tea from dmBio.", "img": "https://products.dm-static.com/images/f_auto,q_auto,c_fit,h_320,w_320/v1792015220/assets/pas/images/89002a2d-8853-4bee-bec5-4de07e19b5ef/dmbio-kraeutertee-ingwer-zitrone-und-manuka-20-beutel", "bg": "#F9F6F1", "link": "https://www.dm.mk/marki/dmbio"}
];
// Category labels and fallback line icons (shown if a photo fails to load).
const LABELS={face:'Face care',hair:'Hair',body:'Body care',baby:'Baby',home:'Home',health:'Health & food'};
const ICONS={
face:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
hair:'<path d="M7 3v18M12 3v18M17 3v18"/>',
body:'<path d="M9 2h6v3H9z"/><path d="M8 5h8v15a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2z"/>',
baby:'<circle cx="12" cy="9" r="5"/><path d="M5 21a7 7 0 0 1 14 0"/>',
home:'<path d="M3 11 12 3l9 8"/><path d="M5 10v11h14V10"/>',
health:'<path d="M12 21s-8-5-8-11a5 5 0 0 1 8-4 5 5 0 0 1 8 4c0 6-8 11-8 11z"/>'
};
const tile=cat=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[cat]||ICONS.face}</svg>`;

const grid=document.getElementById('product-grid');
const searchInput=document.getElementById('search-input');
const pills=document.querySelectorAll('#filter-pills .filter-pill');
const loadMore=document.getElementById('load-more');
let activeFilter='all';
let search='';
let displayed=12;

function render(){
grid.innerHTML='';
const filtered=products.filter(p=>{
const matchCat=activeFilter==='all'||p.category===activeFilter;
const matchSearch=(p.brand+' '+p.name+' '+p.desc).toLowerCase().includes(search);
return matchCat&&matchSearch;
});
const show=filtered.slice(0,displayed);
show.forEach(p=>{
const card=document.createElement('article');
card.className='product-card';
card.innerHTML=`
<div class="product-image" style="background-color:${p.bg}"><img src="${p.img}" alt="${p.brand} ${p.name}" loading="lazy" onerror="this.replaceWith(document.createRange().createContextualFragment(tile('${p.category}')))"></div>
<span class="product-badge">${p.brand}</span>
<div class="product-info">
<span class="product-category">${LABELS[p.category]}</span>
<h3 class="product-title">${p.name}</h3>
<div class="product-price">${p.size}</div>
<div class="product-actions">
<button class="btn-sm primary" onclick="openModal(${p.id})">View</button>
<a class="btn-sm" href="${p.link}" target="_blank" rel="noopener">On dm.mk ↗</a>
</div>
</div>
`;
grid.appendChild(card);
});
loadMore.style.display=displayed<filtered.length?'inline-block':'none';
}

function openModal(id){
const p=products.find(x=>x.id===id);
document.getElementById('modal-title').textContent=p.name;
document.getElementById('modal-category').textContent=p.brand+' · '+LABELS[p.category];
document.getElementById('modal-price').textContent=p.size;
document.getElementById('modal-link').href=p.link;
document.getElementById('modal-desc').textContent=p.desc;
const mi=document.getElementById('modal-image');
mi.className='modal-image';
mi.style.backgroundColor=p.bg;
mi.innerHTML='';
const im=new Image();im.src=p.img.replace('h_320,w_320','h_640,w_640');im.alt=p.brand+' '+p.name;mi.append(im);
const modal=document.getElementById('product-modal');
modal.style.display='flex';
document.body.style.overflow='hidden';
}
function closeModal(){
document.getElementById('product-modal').style.display='none';
document.body.style.overflow='';
}

document.getElementById('modal-backdrop').addEventListener('click',closeModal);
document.querySelector('.modal-close').addEventListener('click',closeModal);

searchInput.addEventListener('input',e=>{search=e.target.value.toLowerCase();displayed=12;render();});
pills.forEach(pill=>{
pill.addEventListener('click',()=>{
pills.forEach(p=>p.classList.remove('active'));
pill.classList.add('active');
activeFilter=pill.dataset.filter;
displayed=12;
render();
});
});
loadMore.addEventListener('click',()=>{displayed+=12;render();});

// Category cards filter the product grid
document.querySelectorAll('.category-card').forEach(card=>{
card.addEventListener('click',()=>{
const pill=document.querySelector(`#filter-pills [data-filter="${card.dataset.category}"]`)||document.querySelector('#filter-pills [data-filter="all"]');
pill.click();
document.getElementById('products').scrollIntoView({behavior:'smooth'});
});
});

// Mobile menu
const navToggle=document.querySelector('.nav-toggle');
const navMenu=document.getElementById('nav-menu');
function setMenu(open){
navMenu.classList.toggle('open',open);
navToggle.setAttribute('aria-expanded',String(open));
}
navToggle.addEventListener('click',()=>setMenu(!navMenu.classList.contains('open')));

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(a=>{
a.addEventListener('click',e=>{
const hash=a.getAttribute('href');
if(hash&&hash.startsWith('#')&&hash.length>1){
const target=document.querySelector(hash);
if(!target)return;
e.preventDefault();
setMenu(false);
target.scrollIntoView({behavior:'smooth'});
}
});
});

// Header scroll effect
window.addEventListener('scroll',()=>{
document.getElementById('header').style.boxShadow=window.scrollY>20?'0 6px 24px -18px rgba(25,47,80,0.35)':'none';
});

// Year
document.getElementById('year').textContent=new Date().getFullYear();

// Forms
document.getElementById('newsletter').addEventListener('submit',e=>{
e.preventDefault();alert('Thanks for subscribing!');e.target.reset();
});
document.querySelector('#contact form').addEventListener('submit',e=>{
e.preventDefault();alert('Message sent. We\'ll be in touch soon.');e.target.reset();
});

// Init
render();
