{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const wa=t=>"https://wa.me/5534997368784?text="+encodeURIComponent(t),oi="Olá! Vi o site da Over Prime e quero saber como começar a treinar.";
$$("[data-wa]").forEach(a=>{a.href=wa(oi);a.target="_blank";a.rel="noopener"});$("[data-year]").textContent=new Date().getFullYear();
$$("h2").forEach(el=>{const w=el.textContent.trim().split(/\s+/);el.dataset.w="";el.replaceChildren(...w.flatMap((x,i)=>{const o=document.createElement("span"),n=document.createElement("span");o.className="w";o.style.setProperty("--i",i);n.textContent=x;o.append(n);return i?[" ",o]:[o]}))});
const nav=$(".nav"),bg=$(".nav__burger"),abre=v=>{nav.classList.toggle("open",v);bg.setAttribute("aria-expanded",v);bg.setAttribute("aria-label",v?"Fechar menu":"Abrir menu")};
bg.onclick=()=>abre(!nav.classList.contains("open"));$$(".nav__mobile a").forEach(a=>a.onclick=()=>abre(false));
// horário de Uberaba
const u=[5,22],H=[[7,12],u,u,u,u,u,[7,18]];
const hora=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Sao_Paulo",weekday:"short",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value]));
const d=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday),h=+p.hour+p.minute/60,o=H[d],on=h>=o[0]&&h<o[1];
document.body.classList.toggle("on",on);$("[data-est]").textContent=on?"Aberta agora":"Fechada agora";$("[data-status]").textContent=on?`até as ${o[1]}h de hoje`:h<o[0]?`abre hoje às ${o[0]}h`:`abre amanhã às ${H[(d+1)%7][0]}h`;
$$(".dias button").forEach(b=>b.classList.toggle("hoje",+b.dataset.d==d))};hora();setInterval(hora,6e4);
// marque os dias
const ds=$$(".dias button"),junta=m=>m.length<2?m[0]:m.slice(0,-1).join(", ")+" e "+m.at(-1),soma=()=>{const m=ds.filter(b=>b.getAttribute("aria-pressed")=="true").map(b=>b.dataset.m),c=$("[data-conta]"),t=m.length==7?"todos os dias":m.length?junta(m):"";
c.textContent=t?t[0].toUpperCase()+t.slice(1):"Marque pelo menos um dia";c.classList.remove("muda");void c.offsetWidth;c.classList.add("muda");const a=$("[data-soma]");a.href=wa(t?`Olá! Vi o site da Over Prime e quero treinar ${m.length==7?t:"nestes dias: "+t}. Como faço para começar?`:oi);a.target="_blank";a.rel="noopener"};
ds.forEach(b=>b.onclick=()=>{b.setAttribute("aria-pressed",b.getAttribute("aria-pressed")!="true");soma()});soma();
new IntersectionObserver(([e])=>{nav.classList.toggle("s",!e.isIntersecting);$(".wa").classList.toggle("off",e.isIntersecting)},{rootMargin:"-70px 0px 0px"}).observe($(".topo__l"));
const calmo=matchMedia("(prefers-reduced-motion:reduce)").matches,conta=b=>{const n=+b.dataset.n,t0=performance.now(),q=t=>{const k=Math.min(1,Math.max(0,(t-t0)/900));b.textContent=(n*(1-(1-k)**3)).toFixed(1).replace(".",",");if(k<1)requestAnimationFrame(q)};requestAnimationFrame(q)};
const olho=new IntersectionObserver(es=>es.forEach(({isIntersecting:v,target:e})=>{if(!v)return;olho.unobserve(e);e.classList.add("v");if(!calmo)e.querySelectorAll("[data-n]").forEach(conta)}),{threshold:.15,rootMargin:"0px 0px -6% 0px"});
$$("[data-v],[data-w],.fim").forEach(e=>olho.observe(e));}
