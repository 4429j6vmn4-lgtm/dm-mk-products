const products = [
{id:1,name:"Aurora Wireless Headphones",category:"electronics",price:149.00,desc:"Noise-cancelling over-ear headphones with 30-hour battery life and plush memory-foam cushions. Immersive sound for work, travel, and everything between.",badge:"Bestseller",image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80"},
{id:2,name:"Lumina Desk Lamp",category:"home",price:69.00,desc:"Minimalist LED desk lamp with touch controls, three color temperatures, and a brushed aluminum base. Perfect for focused work.",badge:"New",image:"https://images.unsplash.com/photo-1507473885765-e2ed089f0cba?w=600&q=80"},
{id:3,name:"Apex Runner Sneakers",category:"fashion",price:119.00,desc:"Lightweight running sneakers with breathable mesh upper and responsive cushioning. Built for the city, ready for the trail.",badge:"Trending",image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80"},
{id:4,name:"Glow Serum Set",category:"beauty",price:42.00,desc:"Hydrating vitamin C serum duo for radiant skin. Dermatologist-tested, cruelty-free, and packaged in recyclable glass.",badge:"Eco",image:"https://images.unsplash.com/photo-1556228578-0d85b6f3e1e5?w=600&q=80"},
{id:5,name:"Nova Smartwatch",category:"electronics",price:199.00,desc:"Health-focused smartwatch with heart-rate, sleep tracking, and GPS. Always-on Retina display in a titanium case.",badge:"Bestseller",image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80"},
{id:6,name:"Terracotta Planter Trio",category:"home",price:38.00,desc:"Set of three hand-glazed ceramic planters in earthy tones. Includes drainage saucers for happy indoor plants.",badge:"Handmade",image:"https://images.unsplash.com/photo-1590507218431-034c7bfd6e4e?w=600&q=80"},
{id:7,name:"Urban Tote Bag",category:"fashion",price:75.00,desc:"Spacious canvas tote with leather accents and interior pockets. Designed for laptops, groceries, and daily adventures.",badge:"New",image:"https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80"},
{id:8,name:"Calm Diffuser",category:"beauty",price:54.00,desc:"Ultrasonic aroma diffuser with soft LED glow and timer. Fill your space with essential oils and tranquility.",badge:"Wellness",image:"https://images.unsplash.com/photo-1601302293692-79ebc59113a2?w=600&q=80"},
{id:9,name:"Trail Pro Bottle",category:"sport",price:32.00,desc:"Insulated stainless steel bottle that keeps drinks cold for 24h or hot for 12h. Leak-proof and BPA-free.",badge:"Eco",image:"https://images.unsplash.com/photo-1602124112738-f6952bbe6f63?w=600&q=80"},
{id:10,name:"Echo Earbuds",category:"electronics",price:89.00,desc:"True wireless earbuds with adaptive ANC, spatial audio, and IPX4 water resistance. Compact charging case included.",badge:"Bestseller",image:"https://images.unsplash.com/photo-1590658159793-096cbe3a5b3c?w=600&q=80"},
{id:11,name:"Wool Throw Blanket",category:"home",price:88.00,desc:"Soft merino wool throw in neutral tones. Cozy weight for sofas, beds, and chilly evenings.",badge:"Cozy",image:"https://images.unsplash.com/photo-1606949752358-7a2890879ed9?w=600&q=80"},
{id:12,name:"Run Shorts",category:"sport",price:45.00,desc:"Lightweight, quick-dry running shorts with zip pocket and reflective details. Freedom of motion for every mile.",badge:"Performance",image:"https://images.unsplash.com/photo-1515886657617-9837cbe10982?w=600&q=80"}
];

let cart=0;
const cartCount=document.getElementById('cart-count');
const grid=document.getElementById('product-grid');
const searchInput=document.getElementById('search-input');
const pills=document.querySelectorAll('.filter-pill');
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
<div class="product-image" style="background-image:url('${p.image}');background-size:cover;background-position:center"></div>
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
document.getElementById('modal-image').style.backgroundImage=`url('${p.image}')`;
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
document.getElementById('header').style.boxShadow=window.scrollY>20?'0 4px 24px -8px rgba(0,0,0,0.5)':'none';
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
