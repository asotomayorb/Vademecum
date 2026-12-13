const $=s=>document.querySelector(s);
const state={drugs:[],active:null,query:"",category:"",fn:""};
const norm=s=>(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
function parse(raw){
 const m=raw.match(/^---\s*\n([\s\S]*?)\n---\s*\n?/);
 if(!m)return{meta:{},body:raw};
 const meta={};
 m[1].split("\n").forEach(line=>{
  const x=line.match(/^([\w-]+):\s*(.*)$/);if(!x)return;
  let v=x[2].trim();
  if(v.startsWith("[")&&v.endsWith("]")){const inner=v.slice(1,-1).trim();meta[x[1]]=inner?inner.split(",").map(a=>a.trim()).filter(Boolean):[];}
  else if(v==="true"||v==="false")meta[x[1]]=v==="true";
  else meta[x[1]]=v.replace(/^["']|["']$/g,"");
 });
 return{meta,body:raw.slice(m[0].length)};
}
function filtered(){
 return state.drugs.filter(d=>
  (!state.query||norm([d.nombre,d.slug,...d.vias,...d.categorias,...d.funciones,...(d.keywords||[])].join(" ")).includes(norm(state.query)))&&
  (!state.category||d.categorias.includes(state.category))&&
  (!state.fn||d.funciones.includes(state.fn))
 );
}
function categoryClass(tag){const map={"#Cardiovascular":"cat-cardiovascular","#SistemaNervioso":"cat-neuro","#DolorFiebre":"cat-pain","#Antiinfeccioso":"cat-infectious","#DigestivoMetabolismo":"cat-gi","#Respiratorio":"cat-respiratory","#EndocrinoMetabólico":"cat-endocrine","#Hematología":"cat-heme","#Musculoesquelético":"cat-musculo","#OncologíaInmunología":"cat-onco","#Genitourinario":"cat-uro","#ÓrganosSentidos":"cat-ent-eye","#Dermatología":"cat-derm","#Antiparasitarios":"cat-parasite","#Otros":"cat-other"};return map[tag]||"cat-other";}
function render(){
 const items=filtered();$("#resultCount").textContent="("+items.length+")";$("#drugList").replaceChildren();
 if(!items.length){$("#drugList").innerHTML='<div class="no-results">No hay coincidencias.</div>';$("#drugDetail").innerHTML='<div class="empty"><h3>Sin resultados</h3></div>';return;}
 items.forEach(d=>{
  const b=document.createElement("button");b.className="drug-card"+(state.active===d.slug?" active":"");
  b.innerHTML='<span class="drug-card-main"><strong></strong><small class="route"></small></span><span class="tags"></span>';
  b.querySelector("strong").textContent=d.nombre;b.querySelector(".route").textContent=d.vias.join(" · ");
  (d.categorias||[]).slice(0,1).forEach(t=>{const s=document.createElement("span");s.className="tag category-tag "+categoryClass(t);s.textContent=t.replace(/^#/,"");b.querySelector(".tags").append(s);});
  b.onclick=()=>select(d.slug);$("#drugList").append(b);
 });
}
function renderAlertas(alertas){
 if(!Array.isArray(alertas)||!alertas.length)return null;
 const wrap=document.createElement("aside");wrap.className="clinical-alert";
 const label=document.createElement("strong");label.textContent="Alerta";wrap.append(label);
 const message=document.createElement("span");message.textContent=alertas[0];wrap.append(message);return wrap;
}
async function select(slug){
 state.active=slug;render();const d=state.drugs.find(x=>x.slug===slug);
 $("#drugDetail").innerHTML='<p class="muted">Cargando ficha…</p>';
 try{
  const r=await fetch("farmacos/"+encodeURIComponent(slug)+".md");if(!r.ok)throw Error("HTTP "+r.status);
  const p=parse(await r.text());
  const head=document.createElement("header");head.className="detail-head";
  head.innerHTML='<div class="detail-title-row"><h2></h2><span class="detail-route"></span></div><div class="tags"></div>';
  head.querySelector("h2").textContent=p.meta.nombre||d.nombre;
  head.querySelector(".detail-route").textContent=(p.meta.vias||d.vias||[]).join(" · ");
  [...(p.meta.categorias||[]),...(p.meta.funciones||[])].forEach(t=>{
   const s=document.createElement("span");s.className="tag "+(t.startsWith("#")?"category-tag "+categoryClass(t):"");s.textContent=t.replace(/^#/,"");head.querySelector(".tags").append(s);
  });
  const content=document.createElement("div");content.className="drug-content";
  content.innerHTML=window.marked?marked.parse(p.body):"<pre></pre>";
  if(!window.marked)content.querySelector("pre").textContent=p.body;
  const accordions=[...content.querySelectorAll("details")];
  accordions.forEach(current=>current.addEventListener("toggle",()=>{if(current.open)accordions.forEach(other=>{if(other!==current)other.open=false;});}));
  const box=$("#drugDetail");box.replaceChildren(head);
  const alerts=renderAlertas(p.meta.alertas||d.alertas);if(alerts)box.append(alerts);
  box.append(content);
 }catch(e){$("#drugDetail").textContent="No se pudo cargar la ficha; revisa la ruta y el archivo Markdown.";console.error(e);}
}
async function init(){
 try{
  const r=await fetch("farmacos/index.json");if(!r.ok)throw Error("index.json");
  state.drugs=await r.json();
  const categoryTaxonomy=[
   ["#DigestivoMetabolismo","Digestivo y metabolismo"],
   ["#Hematología","Hematología"],
   ["#Cardiovascular","Cardiovascular"],
   ["#Dermatología","Dermatología"],
   ["#Genitourinario","Genitourinario y salud sexual"],
   ["#EndocrinoMetabólico","Endocrino y metabolismo hormonal"],
   ["#Antiinfeccioso","Antiinfecciosos sistémicos"],
   ["#OncologíaInmunología","Oncología e inmunología"],
   ["#Musculoesquelético","Musculoesquelético"],
   ["#SistemaNervioso","Sistema nervioso"],
   ["#Antiparasitarios","Antiparasitarios"],
   ["#Respiratorio","Respiratorio"],
   ["#ÓrganosSentidos","Órganos de los sentidos"],
   ["#Otros","Otros / varios"],
   ["#DolorFiebre","Dolor y fiebre (transversal)"]
  ];
  categoryTaxonomy.forEach(([value,label])=>{
   const o=document.createElement("option");o.value=value;o.textContent=label;
   o.disabled=!state.drugs.some(d=>d.categorias.includes(value));
   $("#categoryFilter").append(o);
  });
  [...new Set(state.drugs.flatMap(d=>d.funciones))].sort().forEach(v=>{
   const o=document.createElement("option");o.value=v;o.textContent=v.replace(/^#/,"");$("#functionFilter").append(o);
  });
  render();if(state.drugs.length)select(state.drugs[0].slug);
 }catch(e){$("#drugList").textContent="No se pudo cargar el catálogo.";console.error(e);}
}
$("#searchInput").oninput=e=>{state.query=e.target.value;render();};
$("#categoryFilter").onchange=e=>{state.category=e.target.value;render();};
$("#functionFilter").onchange=e=>{state.fn=e.target.value;render();};
$("#themeToggle").onclick=()=>{document.documentElement.dataset.theme=document.documentElement.dataset.theme==="dark"?"light":"dark";localStorage.setItem("vademecum-theme",document.documentElement.dataset.theme);};
const theme=localStorage.getItem("vademecum-theme");if(theme)document.documentElement.dataset.theme=theme;
document.addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();$("#searchInput").focus();}});
init();
