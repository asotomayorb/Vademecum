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
 const items=filtered();
 // La ficha solo permanece abierta mientras su medicamento siga en los resultados.
 if(state.active&&!items.some(d=>d.slug===state.active)){
  state.active=null;
  $("#drugDetail").innerHTML='<div class="empty"><h3>Selecciona un fármaco</h3><p>Su ficha clínica aparecerá aquí.</p></div>';
 }
 $("#resultCount").textContent="("+items.length+")";$("#drugList").replaceChildren();
 if(!items.length){$("#drugList").innerHTML='<div class="no-results">No hay coincidencias.</div>';$("#drugDetail").innerHTML='<div class="empty"><h3>Sin resultados</h3></div>';return;}
 items.forEach(d=>{
  const b=document.createElement("div");b.className="drug-card"+(state.active===d.slug?" active":"");
  b.setAttribute("role","button");b.setAttribute("tabindex","0");
  b.innerHTML='<span class="drug-card-main"><span class="drug-card-title"><strong></strong><span class="tags category-tags"></span></span><small class="route"></small></span><span class="tags function-tags"></span>';
  b.querySelector("strong").textContent=d.nombre;b.querySelector(".route").textContent=d.vias.join(" · ");
  orderedTags(d.categorias,"category").forEach(t=>b.querySelector(".category-tags").append(makeTag(t,"category")));
  orderedTags(d.funciones,"function").forEach(t=>b.querySelector(".function-tags").append(makeTag(t,"function",d)));
  b.addEventListener("click",()=>select(d.slug));
  b.addEventListener("keydown",e=>{if(e.target===b&&(e.key==="Enter"||e.key===" ")){e.preventDefault();select(d.slug);}});
  $("#drugList").append(b);
 });
 syncTagStates();
}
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
const atcGroupLabels={A:"Digestivo y metabolismo",B:"Sangre y órganos hematopoyéticos",C:"Sistema cardiovascular",D:"Dermatológicos",G:"Genitourinario y hormonas sexuales",H:"Preparados hormonales sistémicos",J:"Antiinfecciosos sistémicos",L:"Antineoplásicos e inmunomoduladores",M:"Sistema musculoesquelético",N:"Sistema nervioso",P:"Antiparasitarios",R:"Sistema respiratorio",S:"Órganos de los sentidos",V:"Varios"};
const categoryGroupMap={"#DigestivoMetabolismo":"A","#Hematología":"B","#Cardiovascular":"C","#Dermatología":"D","#Genitourinario":"G","#EndocrinoMetabólico":"H","#Antiinfeccioso":"J","#OncologíaInmunología":"L","#Musculoesquelético":"M","#SistemaNervioso":"N","#Antiparasitarios":"P","#Respiratorio":"R","#ÓrganosSentidos":"S","#Otros":"V"};
const transversalCategoryFunctions={"#DolorFiebre":["#Analgésico","#Antipirético","#Antiinflamatorio"]};
const functionTaxonomy=[
 ["#Analgésico","Analgésico","N"],["#Antipirético","Antipirético","N"],["#Antiinflamatorio","Antiinflamatorio","M"],["#Antirreumático","Antirreumático","M"],["#Antigotoso","Antigotoso","M"],
 ["#AntiagregantePlaquetario","Antiagregante plaquetario","B"],["#Anticoagulante","Anticoagulante","B"],["#Hemostático","Hemostático","B"],
 ["#Antihipertensivo","Antihipertensivo","C"],["#Antianginoso","Antianginoso","C"],["#Antiarrítmico","Antiarrítmico","C"],["#Hipolipemiante","Hipolipemiante","C"],["#Diurético","Diurético","C"],
 ["#Antidiabético","Antidiabético","A"],["#Hormonal","Hormonal / sustitución endocrina","H"],["#Antiulceroso","Antiulceroso / antisecretor","A"],["#Antiemético","Antiemético","A"],["#Laxante","Laxante","A"],["#Antidiarreico","Antidiarreico","A"],["#Antiespasmódico","Antiespasmódico","A"],
 ["#Antibiótico","Antibiótico","J"],["#Antiviral","Antiviral","J"],["#Antifúngico","Antifúngico","J"],["#Antiparasitario","Antiparasitario","P"],
 ["#Inmunosupresor","Inmunosupresor","L"],["#Antineoplásico","Antineoplásico","L"],
 ["#Antiepiléptico","Antiepiléptico","N"],["#Antidepresivo","Antidepresivo","N"],["#Ansiolítico","Ansiolítico","N"],["#Antipsicótico","Antipsicótico","N"],["#Anestésico","Anestésico","N"],
 ["#Broncodilatador","Broncodilatador","R"],["#Antialérgico","Antialérgico","R"],["#Corticosteroide","Corticosteroide","H"],["#RelajanteMuscular","Relajante muscular","M"],["#Antiglaucomatoso","Antiglaucomatoso","S"],["#Antitusivo","Antitusivo","R"],["#Descongestionante","Descongestionante","R"],["#Antídoto","Antídoto","V"]
];
// Orden clínico cualitativo: prioriza grupos y funciones de uso habitual en Chile.
// No se calcula desde la cantidad de fichas del catálogo.
// La jerarquía es orientativa, no una estadística nacional vigente.
const clinicalUseRank={
 category:[
  "#DolorFiebre","#Cardiovascular","#DigestivoMetabolismo","#EndocrinoMetabólico",
  "#Musculoesquelético","#Genitourinario","#SistemaNervioso","#Hematología",
  "#Antiinfeccioso","#Respiratorio","#Dermatología","#ÓrganosSentidos",
  "#OncologíaInmunología","#Antiparasitarios","#Otros"
 ],
 function:[
  "#Analgésico","#Antihipertensivo","#Antidiabético","#Hipolipemiante","#Diurético",
  "#Antiulceroso","#Antiinflamatorio","#Hormonal","#AntiagregantePlaquetario",
  "#Antipirético","#Anticoagulante","#Antibiótico","#Broncodilatador",
  "#Antialérgico","#Antidepresivo","#Antiepiléptico","#Ansiolítico",
  "#Antiemético","#Laxante","#Antidiarreico","#Corticosteroide",
  "#Antianginoso","#Antiarrítmico","#Antiviral","#Antifúngico",
  "#Antirreumático","#Antigotoso","#Antiespasmódico","#Antitusivo",
  "#Descongestionante","#RelajanteMuscular","#Antipsicótico","#Anestésico",
  "#Antiparasitario","#Inmunosupresor","#Antineoplásico","#Hemostático",
  "#Antiglaucomatoso","#Antídoto"
 ]
};
function compareTags(a,b,type){
 const order=clinicalUseRank[type];
 const rankA=order.indexOf(a)<0?999:order.indexOf(a);
 const rankB=order.indexOf(b)<0?999:order.indexOf(b);
 return rankA-rankB||a.localeCompare(b,"es");
}
function orderTaxonomiesByCatalog(){
 categoryTaxonomy.sort((a,b)=>compareTags(a[0],b[0],"category"));
 functionTaxonomy.sort((a,b)=>compareTags(a[0],b[0],"function"));
}
function orderedTags(tags,type){return [...(tags||[])].sort((a,b)=>compareTags(a,b,type));}
function makeTag(tag,type,drug=null){
 const s=document.createElement("button");s.type="button";
 s.className="tag filter-tag "+(type==="category"?"category-tag "+categoryClass(tag):"function-tag");
 s.dataset.tag=tag;s.dataset.filterType=type;
 s.textContent=tag.replace(/^#/,"");
 s.title="Filtrar por "+(type==="category"?"categoría":"función")+": "+s.textContent;
 s.setAttribute("aria-label",s.title);
 s.addEventListener("click",e=>{e.preventDefault();e.stopPropagation();applyTagFilter(tag,type,drug);});
 return s;
}
function syncTagStates(){
 document.querySelectorAll(".filter-tag").forEach(el=>{
  const active=el.dataset.filterType==="category"?state.category===el.dataset.tag:state.fn===el.dataset.tag;
  el.setAttribute("aria-pressed",String(active));el.classList.toggle("selected",active);
 });
}
function categoryForFunction(tag,drug=null){
 const matched=drug||state.drugs.find(d=>d.funciones.includes(tag));
 if(matched?.categorias?.length)return matched.categorias.includes(state.category)?state.category:matched.categorias[0];
 const code=functionTaxonomy.find(([value])=>value===tag)?.[2];
 return Object.keys(categoryGroupMap).find(category=>categoryGroupMap[category]===code)||"";
}
function applyTagFilter(tag,type,drug=null){
 if(type==="category"){
  state.category=state.category===tag?"":tag;$("#categoryFilter").value=state.category;
  if(!state.category){state.fn="";$("#functionFilter").value="";}
  refreshFunctionFilter();
 }else{
  // La función siempre lleva consigo una categoría superior. Si el fármaco
  // tiene varias, conservar la ya seleccionada cuando sea compatible;
  // de lo contrario elegir la primera categoría asociada a esa ficha.
  const deselecting=state.fn===tag;
  if(deselecting){state.fn="";$("#functionFilter").value="";}
  else{
   const parent=categoryForFunction(tag,drug);
   if(parent){state.category=parent;$("#categoryFilter").value=parent;refreshFunctionFilter();}
   state.fn=tag;$("#functionFilter").value=tag;
  }
 }
 render();syncTagStates();syncCustomDropdowns();
}
function refreshFunctionFilter(){
 const select=$("#functionFilter");
 const previous=state.fn;select.replaceChildren();
 const placeholder=document.createElement("option");placeholder.value="";
 placeholder.textContent="Todas";
 select.append(placeholder);select.disabled=false;
 const groupCode=categoryGroupMap[state.category];
 const transversalFunctions=transversalCategoryFunctions[state.category];
 let allowedTags;
 if(!state.category) allowedTags=new Set(functionTaxonomy.map(([value])=>value));
 else{
  const base=functionTaxonomy.filter(([value,,code])=>transversalFunctions?transversalFunctions.includes(value):code===groupCode);
  const linked=state.drugs.filter(d=>d.categorias.includes(state.category)).flatMap(d=>d.funciones);
  allowedTags=new Set([...base.map(([value])=>value),...linked]);
 }
 functionTaxonomy.filter(([value])=>allowedTags.has(value))
  .sort((a,b)=>a[1].localeCompare(b[1],"es",{sensitivity:"base"}))
  .forEach(([value,label])=>{
   const option=document.createElement("option");option.value=value;option.textContent=label;
   option.disabled=!!state.category&&!state.drugs.some(d=>d.categorias.includes(state.category)&&d.funciones.includes(value));
   select.append(option);
  });
 if(previous&&[...select.options].some(o=>o.value===previous&&!o.disabled)){state.fn=previous;select.value=previous;}
 else{state.fn="";select.value="";}
 syncCustomDropdowns();
}
function renderAlertas(alertas){
 if(!Array.isArray(alertas)||!alertas.length)return null;
 const wrap=document.createElement("aside");wrap.className="clinical-alert";
 const label=document.createElement("strong");label.textContent="Alerta";wrap.append(label);
 const message=document.createElement("span");message.textContent=alertas[0];wrap.append(message);return wrap;
}
async function select(slug){
 if(state.active===slug){
  state.active=null;render();
  $("#drugDetail").innerHTML='<div class="empty"><h3>Selecciona un fármaco</h3><p>Su ficha clínica aparecerá aquí.</p></div>';
  return;
 }
 state.active=slug;render();const d=state.drugs.find(x=>x.slug===slug);
 $("#drugDetail").innerHTML='<p class="muted">Cargando ficha…</p>';
 try{
  const r=await fetch("farmacos/"+encodeURIComponent(slug)+".md");if(!r.ok)throw Error("HTTP "+r.status);
  const p=parse(await r.text());
  const head=document.createElement("header");head.className="detail-head";
  head.innerHTML='<div class="detail-title-row"><h2></h2><span class="detail-route"></span></div><div class="tags taxonomy-tags"></div>';
  head.querySelector("h2").textContent=p.meta.nombre||d.nombre;
  head.querySelector(".detail-route").textContent=(p.meta.vias||d.vias||[]).join(" · ");
  orderedTags(p.meta.categorias||d.categorias,"category").forEach(t=>head.querySelector(".taxonomy-tags").append(makeTag(t,"category")));
  orderedTags(p.meta.funciones||d.funciones,"function").forEach(t=>head.querySelector(".taxonomy-tags").append(makeTag(t,"function",d)));
  syncTagStates();
  const content=document.createElement("div");content.className="drug-content";
  content.innerHTML=window.marked?marked.parse(p.body):"<pre></pre>";
  if(!window.marked)content.querySelector("pre").textContent=p.body;
  const sectionIcons=[
   '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M19 10h20l8 8v36H19z"/><path d="M39 10v9h8M26 29h14M26 37h8M26 45h14"/><circle class="icon-accent" cx="47" cy="43" r="10"/><path d="M47 37v12M41 43h12"/></svg>',
   '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M14 42l22-22a12 12 0 0 1 17 17L31 59a12 12 0 0 1-17-17z"/><path d="M23 50l25-25"/><circle class="icon-accent" cx="45" cy="18" r="10"/><path d="M45 12v6l4 2"/></svg>',
   '<svg viewBox="0 0 64 64" aria-hidden="true"><circle class="icon-accent" cx="22" cy="19" r="8"/><circle cx="45" cy="22" r="7"/><path d="M7 53c1-11 6-17 15-17s14 6 15 17zM36 39c3-4 6-6 10-6 7 0 11 6 12 15H39"/></svg>',
   '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 7l21 8v15c0 13-8 22-21 28C19 52 11 43 11 30V15z"/><path class="icon-accent" d="M17 32h10l5-9 6 18 5-9h5v6H40l-2 5-6-17-4 8H17z"/></svg>',
   '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="5" y="13" width="27" height="14" rx="7" transform="rotate(-25 18.5 20)"/><path d="M14 11l8 14"/><rect x="32" y="38" width="27" height="14" rx="7" transform="rotate(-25 45.5 45)"/><path d="M41 36l8 14"/><path class="icon-accent" d="M29 25l6 6-6 6-6-6z"/><path d="M29 28v6M26 31h6"/></svg>',
   '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M23 8h18M27 8v17L13 49a5 5 0 0 0 4 8h30a5 5 0 0 0 4-8L37 25V8"/><path class="icon-accent" d="M20 45h24l7 10H13z"/><path d="M32 32v8M32 45v1"/></svg>',
   '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M9 13h19a8 8 0 0 1 8 8v34a8 8 0 0 0-8-8H9zM55 13H36v42a8 8 0 0 1 8-8h11z"/><path class="icon-accent" d="M16 22h12v3H16zM16 30h12v3H16zM42 22h7v3h-7z"/><circle cx="47" cy="43" r="8"/><path d="M53 49l6 6"/></svg>'
  ];
  content.querySelectorAll("details>summary").forEach((summary,index)=>{
   const label=summary.textContent.trim();
   const match=label.match(/^([1-7])\./);
   const iconIndex=match?Number(match[1])-1:index;
   if(iconIndex<0||iconIndex>6)return;
   const icon=document.createElement("span");icon.className="section-icon section-icon-"+(iconIndex+1);icon.innerHTML=sectionIcons[iconIndex];
   const text=document.createElement("span");text.className="section-title";text.textContent=label;
   summary.replaceChildren(icon,text);
  });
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
  orderTaxonomiesByCatalog();
  categoryTaxonomy.forEach(([value,label])=>{
   const o=document.createElement("option");o.value=value;o.textContent=label;o.className=categoryClass(value);
   o.disabled=!state.drugs.some(d=>d.categorias.includes(value));
   $("#categoryFilter").append(o);
  });
  refreshFunctionFilter();
  syncCustomDropdowns();
  render();
 }catch(e){$("#drugList").textContent="No se pudo cargar el catálogo.";console.error(e);}
}
$("#searchInput").oninput=e=>{state.query=e.target.value;render();};
$("#searchReset").onclick=()=>{
 state.query="";state.category="";state.fn="";state.active=null;
 $("#searchInput").value="";$("#categoryFilter").value="";refreshFunctionFilter();
 $("#functionFilter").value="";
 syncCustomDropdowns();
 $("#drugDetail").innerHTML='<div class="empty"><h3>Selecciona un fármaco</h3><p>Su ficha clínica aparecerá aquí.</p></div>';
 render();$("#searchInput").focus();
};
$("#categoryFilter").onchange=e=>{state.category=e.target.value;refreshFunctionFilter();render();syncCustomDropdowns();};
$("#functionFilter").onchange=e=>{
 state.fn=e.target.value;
 if(state.fn){const parent=categoryForFunction(state.fn);if(parent){state.category=parent;$("#categoryFilter").value=parent;}}
 refreshFunctionFilter();
 $("#functionFilter").value=state.fn;
 syncCustomDropdowns();
 render();
};

function closeCustomDropdowns(except=null){
 document.querySelectorAll(".custom-select.open").forEach(menu=>{
  if(menu!==except){menu.classList.remove("open");menu.querySelector(".select-panel").hidden=true;menu.querySelector(".select-trigger").setAttribute("aria-expanded","false");}
 });
}
function syncCustomDropdowns(){
 document.querySelectorAll(".custom-select").forEach(menu=>{
  const type=menu.dataset.filter, native=$("#"+(type==="category"?"categoryFilter":"functionFilter"));
  const trigger=menu.querySelector(".select-trigger"), valueLabel=menu.querySelector(".select-value");
  const panel=menu.querySelector(".select-panel"), optionsBox=menu.querySelector(".select-options"), search=menu.querySelector(".select-search");
  const selected=native.options[native.selectedIndex];
  valueLabel.textContent=selected?.textContent||"Todas";
  // Mantener en el control cerrado el color de la categoría seleccionada.
  trigger.classList.remove("category-option",...([...trigger.classList].filter(name=>name.startsWith("cat-"))));
  if(type==="category"&&selected?.value){
   trigger.classList.add("category-option",categoryClass(selected.value));
  }
  trigger.disabled=native.disabled;
  trigger.setAttribute("aria-label",(type==="category"?"Categoría: ":"Función: ")+valueLabel.textContent);
  optionsBox.replaceChildren();
  [...native.options].forEach(option=>{
   const button=document.createElement("button");button.type="button";button.className="select-option"+(type==="category"?" category-option tag "+(option.value?categoryClass(option.value):""):"");
   button.setAttribute("role","option");button.setAttribute("aria-selected",String(option.value===native.value));button.disabled=option.disabled;
   const text=document.createElement("span");text.textContent=option.textContent;button.append(text);
   if(option.value===native.value){const check=document.createElement("span");check.className="option-check";check.textContent="✓";button.append(check);}
   button.addEventListener("click",()=>{native.value=option.value;native.dispatchEvent(new Event("change",{bubbles:true}));closeCustomDropdowns();search.value="";});
   optionsBox.append(button);
  });
  if(search.value)filterCustomOptions(menu,search.value);
 });
}
function filterCustomOptions(menu,query){
 const q=norm(query), buttons=[...menu.querySelectorAll(".select-option")];let visible=0;
 buttons.forEach(button=>{const match=norm(button.textContent).includes(q);button.hidden=!match;if(match)visible++;});
 let empty=menu.querySelector(".select-empty");
 if(!visible){if(!empty){empty=document.createElement("div");empty.className="select-empty";empty.textContent="Sin coincidencias";menu.querySelector(".select-options").append(empty);}}
 else if(empty)empty.remove();
}
document.querySelectorAll(".custom-select").forEach(menu=>{
 const trigger=menu.querySelector(".select-trigger"),panel=menu.querySelector(".select-panel"),search=menu.querySelector(".select-search");
 trigger.addEventListener("click",()=>{const opening=!menu.classList.contains("open");closeCustomDropdowns();if(opening){menu.classList.add("open");panel.hidden=false;trigger.setAttribute("aria-expanded","true");search.value="";filterCustomOptions(menu,"");search.focus();}});
 search.addEventListener("input",()=>filterCustomOptions(menu,search.value));
 search.addEventListener("keydown",e=>{if(e.key==="Escape"){closeCustomDropdowns();trigger.focus();}if(e.key==="Enter"){const first=[...menu.querySelectorAll(".select-option")].find(b=>!b.disabled&&!b.hidden);if(first)first.click();}});
});
document.addEventListener("click",e=>{if(!e.target.closest(".custom-select"))closeCustomDropdowns();});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeCustomDropdowns();});
$("#themeToggle").onclick=()=>{document.documentElement.dataset.theme=document.documentElement.dataset.theme==="dark"?"light":"dark";localStorage.setItem("vademecum-theme",document.documentElement.dataset.theme);};
const theme=localStorage.getItem("vademecum-theme");if(theme)document.documentElement.dataset.theme=theme;
document.addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();$("#searchInput").focus();}});
init();
