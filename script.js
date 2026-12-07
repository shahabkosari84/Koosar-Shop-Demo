const categories = [
  {name:'آرایش صورت و لب',icon:'✧',desc:'زیبایی و رنگ‌های ماندگار'},
  {name:'آرایش چشم',icon:'◉',desc:'نگاهی خیره‌کننده'},
  {name:'مراقبت پوست و ضدآفتاب',icon:'❋',desc:'لطافت و محافظت روزانه'},
  {name:'مراقبت مو',icon:'〰',desc:'درخشش و نرمی مو'},
  {name:'عطر و بهداشت',icon:'✦',desc:'رایحه و حس تازگی'}
];
const productSeeds = [
 {name:'کرم‌پودر مخملی',brand:'LUMIÈRE',category:'آرایش صورت و لب',price:890000,symbol:'◈',tag:'پرفروش',best:true,sale:true,desc:'پوشش طبیعی با جلوه‌ای یکدست'},
 {name:'رژ لب ساتن',brand:'MAISON ROUGE',category:'آرایش صورت و لب',price:520000,symbol:'▰',tag:'محبوب',best:true,sale:true,desc:'بافت لطیف با رنگدانه غنی'},
 {name:'رژگونه مخملی',brand:'LUMIÈRE',category:'آرایش صورت و لب',price:460000,symbol:'✿',tag:'منتخب',best:false,sale:false,desc:'رنگی لطیف و طبیعی'},
 {name:'ریمل حجم‌دهنده',brand:'NOIR PARIS',category:'آرایش چشم',price:610000,symbol:'♜',tag:'پرفروش',best:true,sale:false,desc:'حجم‌دهی و تفکیک مژه‌ها'},
 {name:'پالت سایه نود',brand:'GOLDEN HOUR',category:'آرایش چشم',price:1150000,symbol:'▧',tag:'منتخب',best:true,sale:false,desc:'طیف رنگی کاربردی و لوکس'},
 {name:'سرم آبرسان هیالورونیک',brand:'SKIN ROYALE',category:'مراقبت پوست و ضدآفتاب',price:740000,symbol:'♢',tag:'محبوب',best:true,sale:false,desc:'آبرسانی عمیق و ماندگار'},
 {name:'ضدآفتاب SPF50',brand:'DERMA LUX',category:'مراقبت پوست و ضدآفتاب',price:490000,symbol:'☼',tag:'تخفیف ویژه',best:false,sale:true,desc:'محافظت سبک و بی‌رنگ'},
 {name:'ماسک موی ابریشمی',brand:'VELVET HAIR',category:'مراقبت مو',price:680000,symbol:'❋',tag:'جدید',best:false,sale:false,desc:'نرمی و درخشش موها'},
 {name:'روغن ترمیم‌کننده مو',brand:'VELVET HAIR',category:'مراقبت مو',price:570000,symbol:'〰',tag:'محبوب',best:true,sale:true,desc:'تغذیه و لطافت تارهای مو'},
 {name:'ادوپرفیوم آمبر',brand:'ÉLÉGANCE',category:'عطر و بهداشت',price:1850000,symbol:'♙',tag:'پیشنهاد ویژه',best:true,sale:true,desc:'رایحه گرم و عمیق'},
 {name:'ژل شست‌وشوی ملایم',brand:'PURE SKIN',category:'عطر و بهداشت',price:380000,symbol:'◌',tag:'روزانه',best:false,sale:true,desc:'پاکسازی بدون ایجاد خشکی'},
 {name:'بادی میست لطیف',brand:'ÉLÉGANCE',category:'عطر و بهداشت',price:430000,symbol:'✧',tag:'تازه',best:false,sale:false,desc:'رایحه‌ای سبک برای هر روز'}
];
const products = [];
let nextProductId = 1;
const variants = ['نسخه کلاسیک','نسخه پریمیوم','فرمول جدید','انتخاب روز','مجموعه ویژه','مدل لوکس','سری خاص','ادیشن محدود','انتخاب محبوب'];
for (const category of categories) {
  const seeds = productSeeds.filter(p => p.category === category.name);
  for (let i = 0; i < 105; i++) {
    const seed = seeds[i % seeds.length];
    const round = Math.floor(i / seeds.length);
    const price = seed.price + round * 12500;
    products.push({...seed,id:nextProductId++,category:category.name,
      name: round ? `${seed.name} - ${variants[round % variants.length]} ${round + 1}` : seed.name,
      price,old:seed.sale ? Math.round(price * 1.18) : 0,
      best: seed.best || i % 7 === 0, sale: seed.sale || i % 9 === 0,
      tag: (seed.sale || i % 9 === 0) ? 'تخفیف ویژه' : seed.tag});
  }
}
let cart = [];
let currentCategory = '';
let currentFilter = 'all';
const $ = s => document.querySelector(s);
const money = n => new Intl.NumberFormat('fa-IR').format(n) + ' تومان';
function productCard(p){
 return `<article class="product-card"><div class="product-art"><span class="product-tag">${p.tag}</span><span class="product-symbol">${p.symbol}</span></div><div class="product-info"><span class="product-brand">${p.brand}</span><h3>${p.name}</h3><p class="product-desc">${p.desc}</p><div class="price-row"><div><span class="price">${money(p.price)}</span>${p.old?`<span class="old-price">${money(p.old)}</span>`:''}</div><button class="add-cart" data-add="${p.id}" aria-label="افزودن به سبد">+</button></div></div></article>`;
}
function renderProducts(target,items){const el=$(target);if(el)el.innerHTML=items.length?items.map(productCard).join(''):'<p class="empty-cart">محصولی در این بخش پیدا نشد.</p>';}
function renderHome(){
 $('#categoryGrid').innerHTML=categories.map((c,i)=>`<a class="category-card" href="#category-${encodeURIComponent(c.name)}"><span class="category-icon">${c.icon}</span><b>${c.name}</b><small>${c.desc}</small></a>`).join('');
 renderProducts('#bestGrid',products.filter(p=>p.best).slice(0,4));
 renderProducts('#discountGrid',products.filter(p=>p.sale).slice(0,4));
 renderProducts('#allGrid',products);
}
function showCategory(name){
 currentCategory=name;currentFilter='all';
 $('#categoryTitle').textContent=name;$('#categoryHeading').innerHTML=`محصولات <em>${name}</em>`;
 document.querySelectorAll('.filter-tab').forEach(b=>b.classList.toggle('active',b.dataset.filter==='all'));
 renderCategoryProducts();
}
function renderCategoryProducts(){
 let items=products.filter(p=>p.category===currentCategory || (currentCategory==='آف‌های ویژه'&&p.sale));
 if(currentFilter==='best')items=items.filter(p=>p.best);
 if(currentFilter==='sale')items=items.filter(p=>p.sale);
 const sort=$('#sortSelect')?.value;
 if(sort==='price-low')items.sort((a,b)=>a.price-b.price);
 if(sort==='price-high')items.sort((a,b)=>b.price-a.price);
 renderProducts('#categoryProducts',items);
}
function route(){
 const raw=decodeURIComponent(location.hash.slice(1)||'home');
 document.querySelectorAll('.view').forEach(v=>v.classList.remove('active-view'));
 let target=raw.startsWith('category-')?'category':raw;
 if(!$('#'+target))target='home';
 $('#'+target).classList.add('active-view');
 document.querySelectorAll('.nav-link').forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+target));
 if(raw.startsWith('category-'))showCategory(raw.replace('category-',''));
 if(target==='home')window.scrollTo({top:0,behavior:'smooth'});else window.scrollTo({top:0,behavior:'smooth'});
 $('#mainNav').classList.remove('open');
}
function toast(message){const t=$('#toast');t.textContent=message;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2300);}
function updateCart(){
 $('#cartCount').textContent=cart.reduce((n,x)=>n+x.qty,0);
 $('#cartItems').innerHTML=cart.length?cart.map(x=>`<div class="cart-line"><span>${x.name} × ${x.qty}</span><b>${money(x.price*x.qty)}</b><button data-remove="${x.id}">حذف</button></div>`).join(''):'<p class="empty-cart">هنوز محصولی انتخاب نکرده‌اید.</p>';
 $('#cartTotal').textContent=money(cart.reduce((n,x)=>n+x.price*x.qty,0));
}
document.addEventListener('click',e=>{
 const add=e.target.closest('[data-add]');if(add){const p=products.find(x=>x.id===Number(add.dataset.add));const item=cart.find(x=>x.id===p.id);item?item.qty++:cart.push({...p,qty:1});updateCart();toast('محصول به سبد خرید اضافه شد.');}
 const remove=e.target.closest('[data-remove]');if(remove){cart=cart.filter(x=>x.id!==Number(remove.dataset.remove));updateCart();}
 const cat=e.target.closest('.category-card');if(cat){/* hash navigation handles category */}
});
$('#menuToggle').addEventListener('click',()=>$('#mainNav').classList.toggle('open'));
document.querySelectorAll('.dropdown-menu a').forEach(a=>a.addEventListener('click',()=>$('#mainNav').classList.remove('open')));
$('#searchToggle').addEventListener('click',()=>$('#searchPanel').classList.toggle('open'));
$('#searchButton').addEventListener('click',()=>{
 const q=$('#searchInput').value.trim().toLowerCase();if(!q){toast('نام محصول یا برند را وارد کنید.');return;}
 const found=products.filter(p=>(p.name+' '+p.brand+' '+p.category).toLowerCase().includes(q));
 history.pushState(null,'','#all-products');route();renderProducts('#allGrid',found);if(!found.length)toast('محصولی با این عبارت پیدا نشد.');
});
$('#searchInput').addEventListener('keydown',e=>{if(e.key==='Enter')$('#searchButton').click();});
$('#cartButton').addEventListener('click',()=>{$('#cartDrawer').classList.add('open');$('#overlay').classList.add('show');});
function closeCart(){$('#cartDrawer').classList.remove('open');$('#overlay').classList.remove('show');}
$('#closeCart').addEventListener('click',closeCart);$('#overlay').addEventListener('click',closeCart);
$('#checkoutButton').addEventListener('click',()=>toast(cart.length?'این نسخه نمایشی است؛ برای پرداخت باید درگاه و بک‌اند متصل شود.':'سبد خرید شما خالی است.'));
document.querySelectorAll('.filter-tab').forEach(b=>b.addEventListener('click',()=>{currentFilter=b.dataset.filter;document.querySelectorAll('.filter-tab').forEach(x=>x.classList.toggle('active',x===b));renderCategoryProducts();}));
$('#sortSelect').addEventListener('change',renderCategoryProducts);
document.querySelectorAll('.auth-tab').forEach(b=>b.addEventListener('click',()=>{
 document.querySelectorAll('.auth-tab').forEach(x=>x.classList.toggle('active',x===b));
 $('#loginForm').classList.toggle('hidden',b.dataset.auth!=='login');$('#signupForm').classList.toggle('hidden',b.dataset.auth!=='signup');
}));
$('#loginForm').addEventListener('submit',e=>{e.preventDefault();$('#loginMessage').textContent='فرم ورود در نسخه نمایشی ثبت شد؛ برای ورود واقعی به سرور نیاز است.';});
$('#signupForm').addEventListener('submit',e=>{e.preventDefault();$('#signupMessage').textContent='فرم عضویت در نسخه نمایشی ثبت شد؛ برای ذخیره حساب به سرور نیاز است.';});
$('#newsletterForm').addEventListener('submit',e=>{e.preventDefault();toast('از همراهی شما سپاسگزاریم!');e.target.reset();});
window.addEventListener('hashchange',route);
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
renderHome();updateCart();route();
