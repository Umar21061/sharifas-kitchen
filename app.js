const $=s=>document.querySelector(s);
const icons={
call:'M4 3h4l2 5-3 2q2 5 7 7l2-3 5 2v4q0 2-4 1Q4 18 3 6q0-3 1-3Z',
insta:'M8 3h8q5 0 5 5v8q0 5-5 5H8q-5 0-5-5V8q0-5 5-5ZM16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0M17 7h.3',
tiktok:'M13 3h3q.5 4 5 5v3q-3 0-5-2v6a6 6 0 1 1-7-6v3a3 3 0 1 0 4 3Z',
arrow:'M4 12h16m-7-7 7 7-7 7',search:'M16 16l5 5M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0',bag:'M4 7h16l1 14H3ZM8 10V6a4 4 0 0 1 8 0v4',chat:'M3 21l1.3-4.7A9.5 9.5 0 1 1 8 20ZM8 7q-2 3 3 7t6 0l-3-1.5-1 1q-3-1-3.5-3.5l1-1L9 7Z'};
document.querySelectorAll('i').forEach(i=>i.innerHTML='<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[i.dataset.icon]+'"/></svg>');
const wa=t=>'https://wa.me/923162804505?text='+encodeURIComponent(t);
document.querySelectorAll('.wa').forEach(a=>a.href=wa(a.dataset.msg||'Assalam o Alaikum Sharifa’s Kitchen! I would like to ask about your menu.'));
function toggle(open){$('nav').classList.toggle('open',open);$('#toggle').setAttribute('aria-expanded',open)}
$('#toggle').onclick=()=>toggle(!$('nav').classList.contains('open'));
$('nav').onclick=()=>toggle(false);
const slides=[
['Ghar ka swaad,','dil se bana!','From fragrant biryani to crispy samosas, enjoy the taste of homemade Pakistani food.','Explore Menu','#menu'],
['Crispy Bites.','Chai Time.','Stock up on frozen chicken samosas and rolls, ready to fry at home.','Frozen Items','#frozen'],
['Big Gatherings.','Bigger Flavours.','Bring everyone together over a homemade feast from Sharifa’s Kitchen.','Bulk Orders','#bulk']];
let current;
function slide(n){
 current=(n+3)%3;
 const [a,b,c,d,e]=slides[current];
 $('.photo').className='photo slide'+current;
 $('h1').innerHTML=a+'<br><em>'+b+'</em>';$('#copy').textContent=c;
 $('#explore').firstChild.nodeValue=d+' ';$('#explore').href=e;
 $('#dots').innerHTML=slides.map((_,i)=>'<button aria-label="Banner '+(i+1)+'" aria-pressed="'+(current===i)+'" onclick="slide('+i+')"></button>').join('');
}
$('#prev').onclick=()=>slide(current-1);$('#next').onclick=()=>slide(current+1);slide(0);
const groups=['All Items','Rice','Noodles & Pasta','Shashlik','Desi Specials','Frozen Items','Kababs'];
// Name, category, rupees (0 means request quote), unit
const dishes=[
['Biryani',4,0,'kg'],['Chicken Chow Mein',2,650],['Chicken Samosa',5,0],['Chicken Shashlik',3,450],
['Noodles',2,200,'Half box'],['Chicken Macaroni',2,600],['Veg Macaroni',2,500],['Chicken Fried Rice',1,750],
['Veg Fried Rice',1,700],['Veg Chow Mein',2,550],['Shashlik with Rice',3,850],['Karahi',4,0,'kg'],
['Daal Chawal',4,0,'kg'],['Aloo Gosht',4,0,'kg'],['Chicken Roll',5,0],['Shami Kabab',6,0],['Noodles',2,400,'Full box']];
let basket={},group=0;
try{basket=JSON.parse(localStorage.sharifasOrder||'{}')}catch{}
const money=v=>'Rs. '+v.toLocaleString('en-US');
function photo(i){if(i===16)i=4;return '<div class="dish p'+i+'" style="background-position:'+((i%4)*100/3)+'% '+(Math.floor(i/4)*100/3)+'%"></div>'}
function choose(i){group=i;$('input').value='';render()}
$('#snacks').onclick=()=>choose(5);
$('input').oninput=render;
function render(){
 $('#filters').innerHTML=groups.map((g,i)=>'<button aria-pressed="'+(i===group)+'" onclick="choose('+i+')">'+g+'</button>').join('');
 $('#items').innerHTML=dishes.map(([name,g,price,u],i)=>{
 if(group&&g!==group&&!(group===1&&[0,10,12].includes(i))||!name.toLowerCase().includes($('input').value.trim().toLowerCase()))return '';
 return '<article>'+photo(i)+'<div class="details"><small>'+groups[g]+(u?' · '+(u==='kg'?'1 kg minimum':u):'')+'</small><h3>'+name+'</h3><div class="row"><strong>'+(price?money(price):'Ask for price')+'</strong><button aria-label="Add '+name+'" onclick="change('+i+',1);showOrder()">+</button></div></div></article>'
 }).join('')||'<p>No dishes found. <button onclick="choose(0)">Show all items</button></p>';
 $('#cart b').textContent=Object.values(basket).reduce((a,b)=>a+b,0)
}
function change(i,delta){
 basket[i]=Math.min(999,(basket[i]||0)+delta);if(!basket[i])delete basket[i];
 try{localStorage.sharifasOrder=JSON.stringify(basket)}catch{}
 render();if($('dialog').open)showOrder()
}
function showOrder(){
 toggle(false);
 let total=0,quote=false,message='Assalam o Alaikum! Please confirm my order and final price:\n';
 $('#lines').innerHTML=Object.entries(basket).map(([i,q])=>{
 let [name,g,p,u]=dishes[i];total+=q*p;if(!p)quote=true;
 let title=name+(u?' ('+u+')':'');
 message+=q+' × '+title+' — '+(p?money(p*q):'please quote')+'\n';
 return '<div class="row line"><div>'+title+'<small>'+(p?money(p*q):'Price on request')+'</small></div><div class="qty"><button aria-label="Decrease '+name+'" onclick="change('+i+',-1)">−</button>'+q+'<button aria-label="Increase '+name+'" onclick="change('+i+',1)">+</button></div></div>'
 }).join('')||'<p>Your order is empty.</p>';
 $('#summary').innerHTML=Object.keys(basket).length?
 (total?'<strong>'+(quote?'Priced items only':'Subtotal')+' · '+money(total)+'</strong>':'')+'<p>'+(quote?'Unpriced items need a quote. ':'')+'Confirm availability and final total with the kitchen on WhatsApp.</p><a class="btn" href="'+wa(message)+'">Continue to WhatsApp ↗</a>':'<button class="btn" onclick="document.querySelector(\'dialog\').close();location.hash=\'menu\'">Explore Menu</button>';
 if(!$('dialog').open)$('dialog').showModal()
}
$('#cart').onclick=showOrder;$('#close').onclick=()=>$('dialog').close();render();
