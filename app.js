const PRODUCTS = [
  {id:'studio-kit',name:'Le kit Studio',category:'Création',description:'Des modèles pour donner vie à votre prochaine idée.',price:18,tag:'BEST-SELLER',initials:'STUDIO',symbol:'✳',style:1},
  {id:'planner-focus',name:'Planner Focus',category:'Organisation',description:'Un planner numérique pour clarifier vos priorités.',price:12,tag:'POPULAIRE',initials:'FOCUS',symbol:'◈',style:2},
  {id:'guide-photo',name:'Photo, les bases',category:'Apprentissage',description:'Un guide pratique pour maîtriser les bases de la photo.',price:15,tag:'NOUVEAU',initials:'FRAME',symbol:'◉',style:3},
  {id:'social-pack',name:'Social Pack',category:'Création',description:'Des visuels prêts à personnaliser pour vos réseaux.',price:22,tag:'36 MODÈLES',initials:'SOCIAL',symbol:'✿',style:4},
  {id:'journal-idees',name:'Journal d’idées',category:'Organisation',description:'Un carnet digital pour garder le fil de vos idées.',price:9,tag:'PETIT PRIX',initials:'IDEAS',symbol:'✎',style:5},
  {id:'mini-cours',name:'Le labo créatif',category:'Apprentissage',description:'Des exercices guidés pour libérer votre créativité.',price:25,tag:'À DÉCOUVRIR',initials:'CREATE',symbol:'✦',style:6}
];
const money = amount => new Intl.NumberFormat('fr-FR',{style:'currency',currency:'EUR'}).format(amount);
let activeCategory='Tous';
let cart=loadCart();
const grid=document.querySelector('#product-grid');
const searchInput=document.querySelector('#product-search');
const cartDrawer=document.querySelector('#cart-drawer');
const overlay=document.querySelector('#drawer-overlay');
const toast=document.querySelector('#toast');
let toastTimer;
function loadCart(){try{return JSON.parse(localStorage.getItem('next-cart')||'{}')}catch{return {}}}
function saveCart(){try{localStorage.setItem('next-cart',JSON.stringify(cart))}catch{/* stockage indisponible */}}
function productArt(product){return `<span class="product-badge">${product.tag}</span><div class="art-object style-${product.style}" style="--art-light:${['','#d3a9ff','#d9c2ff','#f3d9a8','#a8d7c3','#ffb5c2','#a9c5ff'][product.style]};--art-dark:${['','#7046a8','#a77be6','#c5824b','#4e9275','#c75578','#526fbe'][product.style]}"><small>NEXT / DIGITAL</small><strong>${product.initials}</strong><span class="object-symbol">${product.symbol}</span></div>`}
function renderProducts(){const term=searchInput.value.trim().toLocaleLowerCase('fr');const filtered=PRODUCTS.filter(p=>(activeCategory==='Tous'||p.category===activeCategory)&&`${p.name} ${p.category} ${p.description}`.toLocaleLowerCase('fr').includes(term));grid.innerHTML=filtered.map(p=>`<article class="product-card"><div class="product-art" style="--art-bg:${['','#241b33','#211d31','#302218','#1b2b26','#301a28','#1b2339'][p.style]};--art-glow:${['','#8b58c9','#ad8bea','#c58b56','#73bb98','#d7658b','#698ee1'][p.style]}">${productArt(p)}</div><div class="product-info"><p class="product-category">${p.category}</p><h3 class="product-title">${p.name}</h3><p class="product-description">${p.description}</p><div class="product-meta"><span class="product-price">${money(p.price)}</span><button class="add-button" data-add="${p.id}">Ajouter <span aria-hidden="true">+</span></button></div></div></article>`).join('');document.querySelector('#no-results').hidden=filtered.length>0;grid.querySelectorAll('[data-add]').forEach(button=>button.addEventListener('click',()=>addToCart(button.dataset.add)));}
function addToCart(id){cart[id]=(cart[id]||0)+1;saveCart();renderCart();showToast(`${PRODUCTS.find(p=>p.id===id).name} ajouté au panier`)}
function cartQuantity(){return Object.values(cart).reduce((sum,n)=>sum+n,0)}
function renderCart(){const items=PRODUCTS.filter(p=>cart[p.id]);const count=cartQuantity();document.querySelector('#cart-count').textContent=count;document.querySelector('#drawer-count').textContent=`(${count})`;document.querySelector('#cart-empty').hidden=items.length>0;document.querySelector('#cart-footer').hidden=items.length===0;document.querySelector('#cart-items').innerHTML=items.map(p=>`<article class="cart-item"><div class="cart-thumb" style="--art-light:${['','#d3a9ff','#d9c2ff','#f3d9a8','#a8d7c3','#ffb5c2','#a9c5ff'][p.style]};--art-dark:${['','#7046a8','#a77be6','#c5824b','#4e9275','#c75578','#526fbe'][p.style]}">${p.symbol}</div><div><h3>${p.name}</h3><p>${money(p.price)} · numérique</p><div class="quantity-control"><button data-quantity="${p.id}" data-delta="-1" aria-label="Retirer une unité de ${p.name}">−</button><span>${cart[p.id]}</span><button data-quantity="${p.id}" data-delta="1" aria-label="Ajouter une unité de ${p.name}">+</button><button class="remove-item" data-remove="${p.id}" aria-label="Supprimer ${p.name}">×</button></div></div><strong class="cart-item-price">${money(p.price*cart[p.id])}</strong></article>`).join('');const total=items.reduce((sum,p)=>sum+p.price*cart[p.id],0);document.querySelector('#cart-total').textContent=money(total);document.querySelector('#checkout-total').textContent=money(total);document.querySelectorAll('[data-quantity]').forEach(b=>b.addEventListener('click',()=>changeQuantity(b.dataset.quantity,Number(b.dataset.delta))));document.querySelectorAll('[data-remove]').forEach(b=>b.addEventListener('click',()=>{delete cart[b.dataset.remove];saveCart();renderCart()}));}
function changeQuantity(id,delta){cart[id]=(cart[id]||0)+delta;if(cart[id]<=0)delete cart[id];saveCart();renderCart()}
function openCart(){cartDrawer.classList.add('open');cartDrawer.setAttribute('aria-hidden','false');overlay.hidden=false;document.body.classList.add('drawer-open');document.querySelector('#close-cart').focus()}
function closeCart(){cartDrawer.classList.remove('open');cartDrawer.setAttribute('aria-hidden','true');overlay.hidden=true;document.body.classList.remove('drawer-open')}
function showToast(message){toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2300)}
document.querySelectorAll('.filter-chip').forEach(button=>button.addEventListener('click',()=>{activeCategory=button.dataset.category;document.querySelectorAll('.filter-chip').forEach(item=>item.classList.toggle('active',item===button));renderProducts()}));
searchInput.addEventListener('input',renderProducts);
document.querySelector('#open-cart').addEventListener('click',openCart);
document.querySelector('#close-cart').addEventListener('click',closeCart);
overlay.addEventListener('click',closeCart);
document.querySelector('#continue-shopping').addEventListener('click',()=>{closeCart();document.querySelector('#boutique').scrollIntoView({behavior:'smooth'})});
document.querySelector('.search-toggle').addEventListener('click',()=>{document.querySelector('#boutique').scrollIntoView({behavior:'smooth'});setTimeout(()=>searchInput.focus(),350)});
document.querySelector('#checkout-button').addEventListener('click',()=>{closeCart();document.querySelector('#checkout-dialog').showModal()});
document.querySelector('#checkout-form').addEventListener('submit',event=>{event.preventDefault();if(!event.currentTarget.reportValidity())return;cart={};saveCart();renderCart();document.querySelector('#checkout-dialog').close();event.currentTarget.reset();showToast('Commande de démonstration enregistrée — aucun paiement effectué.')});
document.querySelector('#newsletter-form').addEventListener('submit',event=>{event.preventDefault();if(!event.currentTarget.reportValidity())return;event.currentTarget.reset();showToast('Merci ! Inscription de démonstration enregistrée.')});
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeCart()});
document.querySelector('#year').textContent=new Date().getFullYear();
renderProducts();renderCart();
