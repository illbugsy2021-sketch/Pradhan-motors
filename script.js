const PHONE="7506927253";
const $=id=>document.getElementById(id);
function note(t){$('note').textContent=t;$('note').hidden=false;clearTimeout(note.t);note.t=setTimeout(()=>$('note').hidden=true,4000)}

document.querySelectorAll('.call').forEach(a=>{a.href=PHONE?"tel:+91"+PHONE:"#";if(!PHONE)a.onclick=e=>{e.preventDefault();note("Phone number has not been added yet.")}});
const WA="https://wa.me/91"+PHONE+"?text="+encodeURIComponent("Hello Pradhan Motors, I want to enquire about a vehicle.");
document.querySelectorAll('.wa').forEach(a=>a.href=WA);
document.querySelectorAll('.cp').forEach(b=>b.onclick=()=>{const n=b.dataset.n;(navigator.clipboard?navigator.clipboard.writeText(n):Promise.reject()).then(()=>note("Number copied"),()=>note("Select the number and copy it"))});
// [type, name, details, price, image]
const items=[
  ["Bike", "Bajaj Pulsar NS 125", "2022 end · BS6 · 125cc · 1st owner · EMI option", "₹70,000", "images/01-bajaj-pulsar-ns-125.jpg"],
  ["Bike", "Hero Xpulse 200 ABS", "2020 end · 1st owner · Finance available", "₹75,000 final", "images/02-hero-xpulse-200-abs.jpg"],
  ["Scooty", "Yamaha Fascino 110", "2016 · BS4 · 1st owner", "₹30,000 final", "images/03-yamaha-fascino-110.jpg"],
  ["Scooty", "Honda Activa 4G", "2018 · 1st owner", "₹35,000 final", "images/04-honda-activa-4g.jpg"],
  ["Bike", "Bajaj Vikrant 150", "2017 · BS4 · 1st owner", "₹25,000 final", "images/05-bajaj-vikrant-150.jpg"],
  ["Scooty", "TVS Jupiter ZX 110", "2023 · 1st owner · Finance options available", "₹60,000", "images/06-tvs-jupiter-zx-110.jpg"],
  ["Scooty", "Suzuki scooty", "Call for model and year", "₹85,000", "images/07-suzuki-scooty.jpg"],
  ["Scooty", "Hero Maestro Edge", "2018 · 2nd owner", "₹35,000", "images/08-hero-maestro-edge.jpg"],
  ["Scooty", "Honda Activa 110", "2013 Nov · 1st owner", "₹22,000 final", "images/09-honda-activa-110.jpg"],
  ["Scooty", "Hero Maestro Edge Top", "2019 · 1st owner", "₹39,000 final", "images/10-hero-maestro-edge-top.jpg"],
  ["Scooty", "TVS Jupiter 125 Disk", "2024 · 1st owner", "₹70,000 final", "images/11-tvs-jupiter-125-disk.jpg"],
  ["Scooty", "Honda Activa 5G", "2018 · 1st owner", "₹45,000 final", "images/12-honda-activa-5g.jpg"],
  ["Scooty", "TVS Wego Digital Meter", "2017", "₹28,000 final", "images/13-tvs-wego-digital-meter.jpg"],
  ["Scooty", "Honda Activa 4G 110", "2017 Dec · BS4 · 2nd owner", "₹35,000 final", "images/14-honda-activa-4g-110.jpg"],
  ["Scooty", "Suzuki Access 125 Disk", "2019 · BS4 · 2nd owner · 125cc · No work pending", "₹45,000", "images/15-suzuki-access-125-disk.jpg"],
  ["Scooty", "TVS Wego", "2014", "₹25,000 final", "images/16-tvs-wego.jpg"],
  ["Scooty", "Suzuki Access 125 Disk", "2022 Oct · BS6 · EMI available", "₹63,000 final", "images/17-suzuki-access-125-disk.jpg"],
  ["Bike", "Hero Passion Pro", "2018 · BS4 · 1st owner · 100cc · Mileage 60 to 65", "₹40,000 negotiable", "images/18-hero-passion-pro.jpg"],
  ["Scooty", "TVS Ntorq 125 White", "2019 · BS4 · 1st owner · 125cc · New tyres · No work pending", "₹45,000 final", "images/19-tvs-ntorq-125-white.jpg"],
  ["Scooty", "TVS Ntorq 125 Green", "2019 · BS4 · 1st owner · 125cc", "₹45,000 final", "images/20-tvs-ntorq-125-green.jpg"],
  ["Scooty", "TVS Wego Digital 110", "2019 · BS4 · 1st owner · Silver black · 23,000 km", "₹35,000 final", "images/21-tvs-wego-digital-110.jpg"],
  ["Scooty", "Hero Maestro Edge 110", "2016", "₹30,000 final", "images/22-hero-maestro-edge-110.jpg"],
  ["Scooty", "Honda Activa DLX 6G", "2023", "₹58,000 final", "images/23-honda-activa-dlx-6g.jpg"],
  ["Bike", "Yamaha R15 V2", "2017 · 2nd owner · Grey · Mileage 35 to 40", "₹55,000 final", "images/24-yamaha-r15-v2.jpg"],
  ["Scooty", "Honda Dio Repsol", "2021 · BS6 · 1st owner · 23,000 km", "₹55,000 final", "images/25-honda-dio-repsol.jpg"],
  ["Scooty", "TVS Ntorq 125", "2018 · BS4 · 1st owner · Grey black", "₹43,000 cash", "images/26-tvs-ntorq-125.jpg"],
  ["Scooty", "Honda Activa 5G 110", "2019 · 1st owner · Silver · Finance options available", "₹45,000 final", "images/27-honda-activa-5g-110.jpg"],
  ["Scooty", "Honda Aviator 110", "2018 · BS4 · 1st owner", "₹42,000 final cash", "images/28-honda-aviator-110.jpg"]
];
function show(k){
 if(!items.length){$('stock').innerHTML='<p>New stock is being added. Call or message us on WhatsApp to ask what is available.</p>';[...$('chips').children].forEach(c=>c.setAttribute('aria-pressed',c.dataset.k===k));return}
 $('stock').innerHTML=items.filter(i=>k==="All"||i[0]===k).map(i=>`<article class="item"><img src="${i[4]}" alt="${i[1]}"><h3>${i[1]}</h3><p>${i[2]}</p><div class="price">${i[3]}</div><button class="btn o" data-t="${i[0]}" data-n="${i[1]}">Enquire</button></article>`).join('');
 [...$('chips').children].forEach(c=>c.setAttribute('aria-pressed',c.dataset.k===k))}
["All","Bike","Scooty"].forEach(k=>{const b=document.createElement('button');b.className="btn o chip";b.dataset.k=k;b.textContent=k;b.onclick=()=>show(k);$('chips').append(b)});
$('stock').onclick=e=>{const t=e.target.dataset.t;if(t){$('type').value=t;$('msg').value=e.target.dataset.n;$('enquiry').scrollIntoView();$('name').focus({preventScroll:true})}};
$('f').onsubmit=e=>{e.preventDefault();if(!PHONE)return note("WhatsApp number has not been added yet, so nothing was sent.");
 window.open("https://wa.me/91"+PHONE+"?text="+encodeURIComponent(`Hello Pradhan Motors, I am ${$('name').value}. I am looking for a ${$('type').value}: ${$('msg').value}`),"_blank")};
show("All");
