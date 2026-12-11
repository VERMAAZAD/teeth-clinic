const T=[
["Check-up &amp; cleaning","Exam, scaling and polishing that keep gums and teeth healthy.","Everyone, every six months. Especially if you have bleeding gums, bad breath or tartar.","The doctor checks teeth, gums and bite. Scaling removes plaque and tartar, then polishing smooths the surface. About 30 to 45 minutes.","Gums may feel tender for a day. Use a soft brush and warm salt-water rinses.","M12 3v18M3 12h18"],
["Fillings &amp; root canal","Repair cavities and save infected teeth instead of removing them.","Anyone with toothache, sensitivity to hot or cold, or a visible hole in a tooth.","The area is numbed. Decay or infected pulp is cleaned out, the space is sealed and the tooth is rebuilt. Root canals may take one or two visits.","Avoid hard food until the numbness fades. A crown is often advised after a root canal.","M6 4c4-2 8-2 12 0v8c0 4-2 8-3 8s-1-4-3-4-2 4-3 4-3-4-3-8z"],
["Dental implants","A permanent replacement for missing teeth that looks and feels natural.","Adults with one or many missing teeth and healthy gums and bone.","A titanium post is placed in the jaw, heals for a few months, then a custom crown is fitted. We plan carefully with you first.","Keep the area very clean, avoid smoking and attend all follow-ups.","M8 3h8v6H8zM10 9v12M14 9v12"],
["Braces &amp; aligners","Straighten teeth and correct the bite for a healthier, better-looking smile.","Children, teenagers and adults with crowding, gaps or a misaligned bite.","We assess the bite, explain options and fit the appliance. Adjustments happen every few weeks over many months.","Brush after every meal, use interdental brushes and avoid sticky food.","M3 10h18v4H3zM7 10v4M12 10v4M17 10v4"],
["Teeth whitening","Remove stains from tea, coffee and tobacco for a visibly brighter smile.","Healthy teeth with surface stains. Not suitable for everyone, so we check first.","The teeth are cleaned, gums protected and whitening gel applied. Results appear in a single visit.","Avoid tea, coffee, red wine and smoking for 48 hours.","M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"],
["Crowns &amp; bridges","Strong, natural-looking caps and bridges for damaged or missing teeth.","Cracked, heavily filled or root-treated teeth, or gaps from lost teeth.","The tooth is shaped, an impression is taken and a custom crown or bridge is made, with a temporary one in between.","Clean under bridges with floss threaders and avoid biting very hard items.","M4 16l2-9 6 4 6-4 2 9z"],
["Dentures","Comfortable full or partial dentures that restore chewing and speech.","People missing several or all teeth who prefer a removable option.","Impressions and trial fittings ensure comfort and a natural look. Adjustments follow in the first weeks.","Remove at night, clean daily and soak in denture solution.","M3 9c4-4 14-4 18 0v3c-4 4-14 4-18 0z"],
["Children’s dentistry","Friendly, fear-free care that builds healthy habits early.","Babies from first teeth up to teens.","Short, playful visits with fluoride, sealants and tooth-brushing coaching for parents and kids.","Supervise brushing until about age eight and limit sugary snacks.","M12 4a4 4 0 100 8 4 4 0 000-8zM5 21c0-5 3-7 7-7s7 2 7 7"]];

const TI=['checkup-cleaning','fillings-root-canal','dental-implants','braces-aligners','teeth-whitening','crowns-bridges','dentures','childrens-dentistry'];

const E=s=>s.replace(/&amp;/g,'&');
document.getElementById('mq').innerHTML=[...T,...T,...T,...T].map(t=>'<span>✦ '+t[0]+'</span>').join('');
const tabs=document.getElementById('tabs'),pan=document.getElementById('panel');
function show(i){
 const t=T[i];
 [...tabs.children].forEach((b,j)=>b.setAttribute('aria-selected',j===i));
 pan.style.animation='none';pan.offsetHeight;pan.style.animation='';
 pan.innerHTML=`<div><h3 style="font-size:1.6rem">${t[0]}</h3><p>${t[1]}</p><h4>Who it helps</h4><p>${t[2]}</p><h4>What happens</h4><p>${t[3]}</p><h4>Aftercare</h4><p>${t[4]}</p><p style="margin-top:20px"><a class="btn" href="#book" data-t="${i}">Book this treatment</a></p></div><div class="timg"><img src="./assets/images/${TI[i]}.jpg" alt="${E(t[0])} at Dr Shashi’s Dental Clinic, Hisar" width="800" height="600" loading="lazy" onerror="this.style.visibility='hidden'"></div>`;
 pan.querySelector('[data-t]').onclick=()=>{sel.selectedIndex=i+1};
}
T.forEach((t,i)=>{const b=document.createElement('button');b.role='tab';b.innerHTML=t[0];b.onclick=()=>show(i);tabs.appendChild(b)});
const sel=document.getElementById('t');
sel.innerHTML='<option>General check-up</option>'+T.map(t=>'<option>'+t[0]+'</option>').join('')+'<option>Dental pain / emergency</option>';
show(0);
const F=[["Is dental treatment painful?","Not with modern care. We use local anaesthesia and gentle techniques, and you can signal us to pause at any time. Tell us if you are anxious and we will adapt."],
["How often should I visit the dentist?","Every six months is right for most people. If you have gum disease, braces or frequent cavities, we may suggest more frequent visits."],
["Do you treat children and seniors?","Yes. Our clinic cares for all ages, with child-friendly visits and comfortable care for older patients, including dentures."],
["How much will my treatment cost?","It depends on the treatment. After the examination we explain the plan and give the cost before we begin, with no surprises."],
["Do I need to book in advance?","Booking is recommended, especially on busy Tuesday evenings and Wednesday afternoons. For dental pain, call and we will try to see you quickly."],
["How long does a root canal take?","Many are completed in one or two visits. The tooth is numbed, so you shouldn’t feel pain. Afterwards a crown is often recommended to protect it."],
["Are dental implants safe, and do they last?","Implants are a well-established option and can last many years with good hygiene and regular check-ups. Suitability depends on your gums and bone, which we assess first."],
["Can I whiten my teeth if I have fillings or sensitive teeth?","Whitening doesn’t change filling colour and can increase sensitivity. We check your teeth first and tell you if it’s a good fit."],
["What should I bring on the first visit?","Bring any previous dental records or X-rays, a list of medicines and details of allergies or health conditions."],
["What payment methods do you accept?","Cash and mobile payments, including tap-to-pay, are supported. Ask at the clinic about anything else."]];
document.getElementById('faqs').innerHTML=F.map(f=>`<details class="rv"><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('');
const H=[["Sunday","9 AM – 6 PM"],["Monday","9 AM – 8 PM"],["Tuesday","9 AM – 8 PM"],["Wednesday","9 AM – 8 PM"],["Thursday","9 AM – 8 PM"],["Friday","9 AM – 5 PM"],["Saturday","9 AM – 8 PM"]],td=new Date().getDay();
document.getElementById('hrs').innerHTML=H.map((h,i)=>`<tr${i===td?' class="today"':''}><td>${h[0]}${i===td?' (today)':''}</td><td>${h[1]}</td></tr>`).join('');
document.getElementById('send').onclick=()=>{
 const n=document.getElementById('n').value.trim(),p=document.getElementById('p').value.trim(),e=document.getElementById('err');
 if(!n||!p){e.textContent='Enter your name and phone number to continue.';return}
 e.textContent='';
 const m=`Hello, I’d like to book an appointment.\nName: ${n}\nPhone: ${p}\nTreatment: ${sel.value}\nPreferred time: ${document.getElementById('d').value||'Any'}`;
 window.open('https://wa.me/918930683789?text='+encodeURIComponent(m),'_blank','noopener');
};
const ba=document.getElementById('ba');ba.querySelector('input').oninput=e=>ba.style.setProperty('--p',e.target.value+'%');
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('on');io.unobserve(x.target)}}),{threshold:.12});
document.querySelectorAll('.rv').forEach((el,i)=>{el.style.transitionDelay=(i%3)*90+'ms';io.observe(el)});
const co=new IntersectionObserver(es=>es.forEach(x=>{if(!x.isIntersecting)return;co.disconnect();
 document.querySelectorAll('[data-n]').forEach(b=>{const n=+b.dataset.n,d=+b.dataset.d||0,t0=performance.now();
  (function f(t){const k=Math.min((t-t0)/1400,1);b.textContent=(n*k).toFixed(d);if(k<1)requestAnimationFrame(f)})(t0)})}),{threshold:.4});
co.observe(document.getElementById('stats'));
const bar=document.getElementById('bar'),tb=document.getElementById('top-btn');
addEventListener('scroll',()=>{const h=document.documentElement;bar.style.width=(scrollY/(h.scrollHeight-innerHeight)*100)+'%';tb.classList.toggle('show',scrollY>700)},{passive:true});
tb.onclick=()=>scrollTo({top:0,behavior:'smooth'});
