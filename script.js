const products = [
{id:1,name:"Aurora Wireless Headphones",category:"electronics",price:149.00,desc:"Noise-cancelling over-ear headphones with 30-hour battery life and plush memory-foam cushions. Immersive sound for work, travel, and everything between.",badge:"Bestseller"},
{id:2,name:"Lumina Desk Lamp",category:"home",price:69.00,desc:"Minimalist LED desk lamp with touch controls, three color temperatures, and a brushed aluminum base. Perfect for focused work.",badge:"New"},
{id:3,name:"Apex Runner Sneakers",category:"fashion",price:119.00,desc:"Lightweight running sneakers with breathable mesh upper and responsive cushioning. Built for the city, ready for the trail.",badge:"Trending"},
{id:4,name:"Glow Serum Set",category:"beauty",price:42.00,desc:"Hydrating vitamin C serum duo for radiant skin. Dermatologist-tested, cruelty-free, and packaged in recyclable glass.",badge:"Eco"},
{id:5,name:"Nova Smartwatch",category:"electronics",price:199.00,desc:"Health-focused smartwatch with heart-rate, sleep tracking, and GPS. Always-on Retina display in a titanium case.",badge:"Bestseller"},
{id:6,name:"Terracotta Planter Trio",category:"home",price:38.00,desc:"Set of three hand-glazed ceramic planters in earthy tones. Includes drainage saucers for happy indoor plants.",badge:"Handmade"},
{id:7,name:"Urban Tote Bag",category:"fashion",price:75.00,desc:"Spacious canvas tote with leather accents and interior pockets. Designed for laptops, groceries, and daily adventures.",badge:"New"},
{id:8,name:"Calm Diffuser",category:"beauty",price:54.00,desc:"Ultrasonic aroma diffuser with soft LED glow and timer. Fill your space with essential oils and tranquility.",badge:"Wellness"},
{id:9,name:"Trail Pro Bottle",category:"sport",price:32.00,desc:"Insulated stainless steel bottle that keeps drinks cold for 24h or hot for 12h. Leak-proof and BPA-free.",badge:"Eco"},
{id:10,name:"Echo Earbuds",category:"electronics",price:89.00,desc:"True wireless earbuds with adaptive ANC, spatial audio, and IPX4 water resistance. Compact charging case included.",badge:"Bestseller"},
{id:11,name:"Wool Throw Blanket",category:"home",price:88.00,desc:"Soft merino wool throw in neutral tones. Cozy weight for sofas, beds, and chilly evenings.",badge:"Cozy"},
{id:12,name:"Run Shorts",category:"sport",price:45.00,desc:"Lightweight, quick-dry running shorts with zip pocket and reflective details. Freedom of motion for every mile.",badge:"Performance"}
];

// Line icons per category, shown on soft tiles in place of photos.
const ICONS={
electronics:'<path d="M3 14v-2a9 9 0 0 1 18 0v2"/><path d="M21 15a2 2 0 0 1-2 2h-1v-6h1a2 2 0 0 1 2 2zM3 15a2 2 0 0 0 2 2h1v-6H5a2 2 0 0 0-2 2z"/>',
home:'<path d="M9 2h6l3 8H6z"/><path d="M12 10v9"/><path d="M8 21h8"/>',
fashion:'<path d="M6 7h12l1 14H5z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>',
beauty:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
sport:'<path d="M9 2h6v3H9z"/><path d="M8 5h8v15a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2z"/><path d="M8 11h8"/>',
lifestyle:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>'
};
const tile=cat=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[cat]||ICONS.lifestyle}</svg>`;

let cart=0;
const cartCount=document.getElementById('cart-count');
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
const matchSearch=p.name.toLowerCase().includes(search)||p.desc.toLowerCase().includes(search);
return matchCat&&matchSearch;
});
const show=filtered.slice(0,displayed);
show.forEach(p=>{
const card=document.createElement('article');
card.className='product-card';
card.innerHTML=`
<div class="product-image tone-${p.category}">${tile(p.category)}</div>
<span class="product-badge">${p.badge}</span>
<div class="product-info">
<span class="product-category">${p.category.split(' ').map(w=>w[0].toUpperCase()+w.slice(1)).join(' ')}</span>
<h3 class="product-title">${p.name}</h3>
<div class="product-price">$${p.price.toFixed(2)}</div>
<div class="product-actions">
<button class="btn-sm primary" onclick="addToCart(${p.id})">Add to Cart</button>
<button class="btn-sm" onclick="openModal(${p.id})">View</button>
</div>
</div>
`;
grid.appendChild(card);
});
loadMore.style.display=displayed<filtered.length?'inline-block':'none';
}

function addToCart(id){
cart++;
cartCount.textContent=cart;
const btn=event&&event.target;
if(btn){const original=btn.textContent;btn.textContent='Added';setTimeout(()=>btn.textContent=original,900);}
}

function openModal(id){
const p=products.find(x=>x.id===id);
document.getElementById('modal-title').textContent=p.name;
document.getElementById('modal-category').textContent=p.category.split(' ').map(w=>w[0].toUpperCase()+w.slice(1)).join(' ');
document.getElementById('modal-price').textContent='$'+p.price.toFixed(2);
document.getElementById('modal-desc').textContent=p.desc;
const mi=document.getElementById('modal-image');
mi.className='modal-image tone-'+p.category;
mi.innerHTML=tile(p.category);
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
document.querySelector('.modal-add').addEventListener('click',()=>{cart++;cartCount.textContent=cart;closeModal();});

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
