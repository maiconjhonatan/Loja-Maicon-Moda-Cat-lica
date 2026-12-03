(()=>{"use strict";
const MAX=10,KEY="mjmc_cart_v2";
const $=(s,r=document)=>r.querySelector(s);
const brl=c=>(c/100).toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
const has=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const prod=id=>P.find(p=>p.id===id);
const price=p=>p.pr??PRICE;
const money=c=>c==null?"Consulte o valor":brl(c);
const free=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().includes("piedade dos gerais");
function h(t,a,...k){const e=document.createElement(t);for(const x in a||{}){if(x==="text")e.textContent=a[x];else if(x.startsWith("on"))e.addEventListener(x.slice(2),a[x]);else if(x==="style")e.style.cssText=a[x];else e.setAttribute(x,a[x])}for(const c of k.flat())if(c!=null)e.append(c);return e}
let cart=[],filter="*",cat="*";
const colOk=x=>{const p=prod(x.id);return !p.cores||p.cores.some(o=>o.c===x.c)};
const valid=x=>x&&prod(x.id)&&colOk(x)&&has(MOD,x.m)&&MOD[x.m].includes(x.s)&&Number.isInteger(x.q)&&x.q>=1&&x.q<=MAX;
function load(){try{const r=JSON.parse(localStorage.getItem(KEY)||"[]");return Array.isArray(r)?r.slice(0,30).filter(valid).map(x=>({id:x.id,m:x.m,s:x.s,q:x.q,c:prod(x.id).cores?x.c:undefined})):[]}catch(e){return[]}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(cart))}catch(e){}}
const SW={"Off-white":"#efe6d6","Marrom":"#4a2c1d","Bege":"#d9c9a8","Branca":"#ffffff","Preta":"#151515","Verde militar":"#4b5320","Azul":"#2f5fa8","Azul-marinho":"#1f2a4d","Roxa":"#6b4a8a","Verde":"#3f6b3a","Vinho":"#6e1420","Cinza":"#b9bcc4","Rosa":"#f2b3c6","Vermelha":"#c8202a","Caramelo":"#c9a074"};
const dots=p=>{const L=p.cores||[{c:p.c}];return h("span",{class:"cl dots"},...L.map(o=>h("i",{style:"background:"+(SW[o.k||o.c]||"#999"),title:o.c})),h("span",{text:L.length>1?L.length+" "+(p.opt||"cores"):p.c}))};
const norm=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
function grid(){const q=norm($("#q").value.trim());const L=P.filter(p=>(filter==="*"||p.t.includes(filter))&&(cat==="*"||(p.g||"u")===cat)&&(!q||norm(p.n+" "+p.c+" "+p.d).includes(q)));$("#rc").textContent=L.length?L.length+(L.length===1?" camiseta":" camisetas"):(cat!=="*"&&!q?"Em breve, novidades nesta categoria.":"Nenhuma camiseta encontrada. Tente outra palavra.");$("#grid").replaceChildren(...L.map(p=>{const vs=p.cores&&filter!=="*"?p.cores.filter(o=>o.t===filter):[];return vs.length?{...p,c:vs.map(o=>o.c).join(" e "),i:vs[0].i||p.i,wm:vs[0].i?vs[0].wm:p.wm,w:vs[0].w,cores:vs}:p}).map(p=>h("button",{class:"card",type:"button","aria-label":p.n+", "+p.c+", "+money(price(p)),onclick:()=>openP(p)},h("span",{class:"tile"+(p.wm?" wm":"")},h("img",{src:p.i,alt:"Camiseta "+p.n+", frente e costas",loading:"lazy"})),h("span",{class:"nm",text:p.n}),dots(p),h("span",{class:"pr",text:money(price(p))}),h("span",{class:"add",text:"Adicionar ao carrinho"}))))}
function openP(p){const d=$("#pd");let m=null,s=null,q=1,col=null;
const err=h("p",{class:"err",role:"alert"}),sz=h("div",{class:"sizes",role:"group","aria-label":"Tamanho"}),md=h("div",{class:"sizes",role:"group","aria-label":"Modelo"});
const pick=(box,v,fn)=>e=>{box.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",String(b===e.currentTarget)));fn(v);err.textContent=""};
const draw=()=>{s=null;sz.replaceChildren(...MOD[m].map(z=>h("button",{type:"button","aria-pressed":"false",text:z,onclick:pick(sz,z,v=>{s=v})})))};
sz.append(h("span",{class:"cl",text:"Escolha o modelo primeiro."}));
(p.mod||Object.keys(MOD).filter(k=>k!=="Infantil")).forEach(k=>md.append(h("button",{type:"button","aria-pressed":"false",text:k,onclick:pick(md,k,v=>{m=v;draw()})})));
if(p.mod&&p.mod.length===1){m=p.mod[0];md.firstChild.setAttribute("aria-pressed","true");draw()}
const img=h("img",{src:p.i,alt:"Camiseta "+p.n+", frente e costas"});
const cb=h("div",{class:"sizes",role:"group","aria-label":"Cor"});
const vt=h("div",{class:"vt"}),pw=h("div",{class:"pw"+(p.wm?" wm":"")},img,vt),note=h("p",{class:"note"});
const setV=o=>{img.src=o.i||p.i;pw.classList.toggle("wm",!!(o.i?o.wm:p.wm));note.textContent=o.fb?"Foto ilustrativa: esta cor segue o mesmo modelo da foto.":"";const L=[o.i||p.i,o.w].filter(Boolean);vt.replaceChildren(...(L.length>1?L.map(u=>h("button",{type:"button","aria-label":"Ver foto",onclick:()=>{img.src=u}},h("img",{src:u,alt:""}))):[]))};
if(p.cores)p.cores.forEach(o=>cb.append(h("button",{type:"button","aria-pressed":"false",text:o.c,onclick:pick(cb,o.c,v=>{col=v;setV(o)})})));
if(p.cores&&p.cores.length===1){col=p.cores[0].c;cb.firstChild.setAttribute("aria-pressed","true")}
setV(p.cores?p.cores[0]:p);
const qv=h("span",{text:"1","aria-live":"polite"});
const step=n=>()=>{q=Math.min(MAX,Math.max(1,q+n));qv.textContent=String(q)};
d.replaceChildren(h("button",{class:"x",type:"button","data-c":"","aria-label":"Fechar",text:"×"}),
h("div",{class:"pg"},pw,
h("div",{class:"pi"},h("h2",{text:p.n}),h("p",{class:"cl",text:"Cor: "+p.c}),h("p",{text:money(price(p))}),h("p",{text:p.d}),...(p.info||[]).map(([a,b])=>h("details",{},h("summary",{text:a}),h("p",{text:b}))),
p.cores?h("p",{class:"lb",text:"Cor"}):null,p.cores?cb:null,note,h("p",{class:"lb",text:"Modelo"}),md,h("p",{class:"lb",text:"Tamanho"}),sz,
h("button",{class:"lk",type:"button","data-d":"mt",text:"Ver tabela de medidas"}),
h("p",{class:"lb",text:"Quantidade"}),
h("div",{class:"qty"},h("button",{type:"button","aria-label":"Menos uma unidade",text:"−",onclick:step(-1)}),qv,h("button",{type:"button","aria-label":"Mais uma unidade",text:"+",onclick:step(1)})),
err,h("button",{class:"btn full",type:"button",text:"Adicionar ao carrinho",onclick:()=>{if(p.cores&&!col){err.textContent="Escolha a cor para continuar.";return}if(!m||!s){err.textContent=!m?"Escolha o modelo para continuar.":"Escolha o tamanho para continuar.";return}add(p.id,m,s,q,col);d.close();$("#bd").showModal()}}))));
d.showModal()}
function add(id,m,s,q,c){const x=cart.find(i=>i.id===id&&i.m===m&&i.s===s&&i.c===(c||undefined));if(x)x.q=Math.min(MAX,x.q+q);else cart.push({id,m,s,q,c:c||undefined});save();bag()}
function chg(i,n){i.q=Math.min(MAX,Math.max(1,i.q+n));save();bag()}
const known=()=>cart.every(i=>price(prod(i.id))!=null);
const total=()=>cart.reduce((a,i)=>a+(price(prod(i.id))||0)*i.q,0);
function bag(){const n=cart.reduce((a,i)=>a+i.q,0),c=$("#cnt");c.textContent=String(n);c.hidden=!n;
$("#items").replaceChildren(...(cart.length?cart.map(i=>{const p=prod(i.id);return h("li",{},h("img",{src:((p.cores&&p.cores.find(o=>o.c===i.c))||{}).i||p.i,alt:""}),h("div",{},h("strong",{text:p.n}),h("span",{text:(i.c?i.c+", ":"")+i.m+", tamanho "+i.s+", "+money(price(p))}),
h("div",{class:"qty sm"},h("button",{type:"button","aria-label":"Menos uma unidade",text:"−",onclick:()=>chg(i,-1)}),h("span",{text:String(i.q)}),h("button",{type:"button","aria-label":"Mais uma unidade",text:"+",onclick:()=>chg(i,1)})),
h("button",{class:"lk",type:"button",text:"Remover",onclick:()=>{cart=cart.filter(x=>x!==i);save();bag()}})))}):[h("li",{class:"empty",text:"Seu carrinho está vazio. Escolha uma camiseta na coleção."})]));
$("#sub").textContent=known()?brl(total()):"A combinar";$("#fin").disabled=!cart.length}
const clean=s=>s.replace(/[\u0000-\u001f\u007f<>]/g," ").replace(/\s+/g," ").trim().slice(0,60);
function go(m){const a=h("a",{href:"https://wa.me/"+WA+"?text="+encodeURIComponent(m),target:"_blank",rel:"noopener noreferrer"});document.body.append(a);a.click();a.remove()}
$("#ct").addEventListener("input",()=>{$("#fr").hidden=!free($("#ct").value)});
$("#ck").addEventListener("submit",e=>{e.preventDefault();const nm=clean($("#nm").value),ct=clean($("#ct").value),er=$("#ckerr");
if(!cart.length){er.textContent="Adicione ao menos uma camiseta ao carrinho.";return}
if(nm.length<2){er.textContent="Informe seu nome.";$("#nm").focus();return}
if(ct.length<2){er.textContent="Informe sua cidade e estado.";$("#ct").focus();return}
if(!$("#ok").checked){er.textContent="Marque que você leu a Política de Privacidade para continuar.";return}
er.textContent="";
const L=cart.flatMap(i=>{const p=prod(i.id),v=price(p);return ["• "+i.q+"x "+p.n,"   Modelo: "+i.m+" | Tamanho: "+i.s+" | Cor: "+(i.c||p.c),"   Valor: "+(v==null?"a combinar":brl(v)+" cada, "+brl(v*i.q))]});
go(["Olá! Quero fazer um pedido pelo site da Maicon Jhonatan Moda Católica:","",...L,"","Total dos produtos: "+(known()?brl(total()):"a combinar"),"Entrega: "+(free(ct)?"grátis (Piedade dos Gerais)":"frete a combinar"),"","Nome: "+nm,"Cidade/UF: "+ct,"","Pode me passar as formas de pagamento e o prazo?"].join("\n"))});
function openD(k){const d=$("#"+k),c=$(".lgc",d);
if(k==="mt")c.replaceChildren(h("h2",{text:"Tabela de medidas"}),h("p",{class:"sub",text:"Medidas em centímetros. Podem variar até 3%; no infantil, até 2 cm."}),...Object.keys(TB).map(n=>h("div",{class:"tw"},h("table",{},h("caption",{text:n}),h("thead",{},h("tr",{},h("th",{text:""}),...MOD[n].map(z=>h("th",{text:z})))),h("tbody",{},...TB[n].map(r=>h("tr",{},...r.map((v,i)=>h(i?"td":"th",{text:String(v).replace(".",",")})))))))));
else c.replaceChildren(h("h2",{text:DOC[k][0]}),...DOC[k][1].flatMap(([a,b])=>[h("h3",{text:a}),h("p",{text:b})]));
d.showModal()}
document.addEventListener("click",e=>{const o=e.target.closest("[data-d]");if(o){e.preventDefault();openD(o.dataset.d);return}const c=e.target.closest("[data-c]");if(c)c.closest("dialog").close()});
document.querySelectorAll("#flt button").forEach(b=>b.addEventListener("click",()=>{filter=b.dataset.f;document.querySelectorAll("#flt button").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));grid()}));
document.querySelectorAll("dialog").forEach(d=>d.addEventListener("click",e=>{if(e.target===d)d.close()}));
document.querySelectorAll("#cat button").forEach(b=>b.addEventListener("click",()=>{cat=b.dataset.g;document.querySelectorAll("#cat button").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));grid()}));
$("#clr").addEventListener("click",()=>{cart=[];save();bag()});
$("#bagBtn").addEventListener("click",()=>$("#bd").showModal());
$("#q").addEventListener("input",grid);
document.documentElement.style.setProperty("--wm","url("+$(".brand img").src+")");
document.querySelectorAll(".gal figure").forEach(g=>g.classList.add("wm"));
if(/^[A-Za-z0-9._]{1,30}$/.test(IG)){const u="https://www.instagram.com/"+IG+"/";document.querySelectorAll(".igl").forEach(a=>{a.href=u;a.hidden=false})}
function view(){const s=location.hash==="#catalogo";$("#home").hidden=s;$("#shop").hidden=!s;document.body.classList.toggle("home",!s);window.scrollTo(0,0)}
addEventListener("hashchange",view);
$("#yr").textContent=String(new Date().getFullYear());
document.querySelectorAll(".lgo2").forEach(i=>{i.src=$(".hlogo").src});
[["#vipB",VIP],["#plB",PL]].forEach(([i,u])=>{try{const x=new URL(u);if(x.protocol==="https:"){$(i).href=x.href;$(i).hidden=false}}catch(e){}});
cart=load();grid();bag();view();
})();
