// CHANGE THIS NUMBER to your WhatsApp number: Sri Lanka example 94771234567
const WHATSAPP_NUMBER = "947XXXXXXXX";
// Replace these sample listings with your real products and image URLs.
const products = [
{id:1,name:"Toyota Aqua Hybrid Battery",make:"Toyota",model:"Aqua",category:"Car Parts",condition:"Used - Japan Import",price:"Contact for price",desc:"Japanese imported hybrid battery. Ask us to confirm compatibility.",image:"https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=800&q=80"},
{id:2,name:"Nissan Note Headlight",make:"Nissan",model:"Note",category:"Car Parts",condition:"Used - Japan Import",price:"LKR 28,000",desc:"Headlight assembly for selected Nissan Note models.",image:"https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80"},
{id:3,name:"Honda Fit Side Mirror",make:"Honda",model:"Fit",category:"Car Parts",condition:"Used - Japan Import",price:"Contact for price",desc:"Japanese imported side mirror. Confirm colour and compatibility.",image:"https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=800&q=80"},
{id:4,name:"Suzuki Every Starter Motor",make:"Suzuki",model:"Every",category:"Van Parts",condition:"Used - Japan Import",price:"LKR 18,500",desc:"Starter motor for selected Suzuki Every models.",image:"https://images.unsplash.com/photo-1507136566006-cfc505b114fc?auto=format&fit=crop&w=800&q=80"},
{id:5,name:"Kubota Hydraulic Pump",make:"Kubota",model:"RX / KX Series",category:"Excavator Parts",condition:"Used - Japan Import",price:"Contact for price",desc:"Send your machine model and serial details to check fitment.",image:"https://images.unsplash.com/photo-1580901368919-7738efb0f87e?auto=format&fit=crop&w=800&q=80"},
{id:6,name:"Komatsu Control Valve",make:"Komatsu",model:"PC Series",category:"Excavator Parts",condition:"Used - Japan Import",price:"Contact for price",desc:"Used imported control valve. Exact machine model is required.",image:"https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80"},
{id:7,name:"Toyota Alternator",make:"Toyota",model:"Various models",category:"Electrical Parts",condition:"Used - Japan Import",price:"LKR 25,000",desc:"Contact us with your vehicle and engine details.",image:"https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=800&q=80"},
{id:8,name:"Nissan Caravan Door Handle",make:"Nissan",model:"Caravan",category:"Van Parts",condition:"Used - Japan Import",price:"Contact for price",desc:"Confirm side and model year with our team.",image:"https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80"}
];
const $=id=>document.getElementById(id), grid=$("grid"), modal=$("modal");
const wa=msg=>`https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g,"")}?text=${encodeURIComponent(msg)}`;
function render(){let q=$("search").value.toLowerCase(),c=$("cat").value,m=$("make").value;let list=products.filter(p=>[p.name,p.make,p.model,p.category].join(" ").toLowerCase().includes(q)&&(c==="all"||p.category===c)&&(m==="all"||p.make===m));grid.innerHTML=list.map(p=>`<div class="card"><img src="${p.image}" alt="${p.name}"><div class="details"><small>${p.make} · ${p.category}</small><h3>${p.name}</h3><p>${p.model} · ${p.condition}</p><div class="price">${p.price}</div><button data-id="${p.id}">View Details</button></div></div>`).join("");$("empty").hidden=!!list.length;}
function show(id){let p=products.find(x=>x.id===+id);$("mi").src=p.image;$("mc").textContent=p.category;$("mt").textContent=p.name;$("md").textContent=p.desc;$("ms").textContent=`${p.make} · ${p.model} · ${p.condition}`;$("mp").textContent=p.price;$("order").href=wa(`Hello, I am interested in ${p.name}. Make: ${p.make}. Model: ${p.model}. Please share availability and price.`);modal.classList.add("open");}
grid.addEventListener("click",e=>{let b=e.target.closest("[data-id]");if(b)show(b.dataset.id)});
["search","cat","make"].forEach(id=>$(id).addEventListener("input",render));
document.querySelectorAll("[data-cat]").forEach(b=>b.addEventListener("click",()=>{$("cat").value=b.dataset.cat;render();$("products").scrollIntoView({behavior:"smooth"})}));
document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",()=>modal.classList.remove("open")));
document.addEventListener("keydown",e=>{if(e.key==="Escape")modal.classList.remove("open")});
$("menu").onclick=()=>$("nav").classList.toggle("show");
const general=wa("Hello, I would like to inquire about Japanese imported vehicle parts.");
["headwa","requestwa","footwa"].forEach(id=>{ $(id).href=general;$(id).target="_blank"; });
$("year").textContent=new Date().getFullYear();render();