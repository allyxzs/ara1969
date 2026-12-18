// Trilingual page (EN default, PT/ES selector, localStorage).
export const PAGINA = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>African Cuisine Explorer · ara1969</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;background:radial-gradient(900px 500px at 85% -10%,#f8717133,transparent),#0b0f17;color:#e8edf5;min-height:100vh}
header{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between;padding:22px clamp(16px,4vw,44px) 6px}
h1{font-size:clamp(26px,4.4vw,42px);margin:0;letter-spacing:-.02em}h1 .num{color:#f87171}
.sub{color:#9fb0c7;margin:6px 0 0;font-size:clamp(14px,2vw,17px)}
.langs{display:flex;gap:6px;background:#141d2d;border:1px solid #26344c;border-radius:999px;padding:5px}
.langs button{border:0;background:transparent;color:#9fb0c7;padding:7px 15px;border-radius:999px;cursor:pointer;font-weight:700}
.langs button.on{background:#f87171;color:#0b0f17}
main{padding:18px clamp(16px,4vw,44px) 34px;max-width:1180px;margin:0 auto}
.card{background:linear-gradient(160deg,#16202f,#101826);border:1px solid #26344c;border-radius:22px;padding:22px;box-shadow:0 18px 44px #0008;backdrop-filter:blur(6px)}
.hero{text-align:center}.hero svg{max-width:100%;height:auto}.hero p{color:#f87171;font-weight:700;margin:8px 0 0}
.form{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:4px}
label{display:flex;flex-direction:column;gap:7px;font-size:13px;font-weight:700;color:#9fb0c7;text-transform:uppercase;letter-spacing:.06em}
input,select{background:#0d1420;border:1px solid #2b3c58;color:#e8edf5;border-radius:13px;padding:12px 13px;font-size:16px;width:100%}
.actions{display:flex;flex-wrap:wrap;gap:11px;margin-top:18px}
button.go{background:#f87171;color:#0b0f17;border:0;border-radius:999px;padding:13px 26px;font-size:16px;font-weight:800;cursor:pointer}
button.ghost{background:transparent;color:#f87171;border:1.5px solid #f87171;border-radius:999px;padding:12px 22px;font-size:15px;font-weight:700;cursor:pointer}
.note{margin-top:16px;background:#f8717114;border:1px solid #f8717155;border-radius:14px;padding:12px 15px;color:#d7e1ef;font-size:14px}
h2{margin:0 0 14px;font-size:20px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(158px,1fr));gap:12px}
.stat{background:#0d1420;border:1px solid #26344c;border-radius:16px;padding:14px}.stat b{display:block;font-size:26px;color:#f87171;word-break:break-word}
.stat span{font-size:12px;color:#9fb0c7;text-transform:uppercase;letter-spacing:.06em;font-weight:700}
.warn{grid-column:1/-1;background:#2a1a12;border:1px solid #b4530955;border-radius:14px;padding:12px 15px;color:#fcd9b8}
footer{padding:0 clamp(16px,4vw,44px) 26px;color:#7286a0;font-size:13px;text-align:center}
.wrap{display:grid;grid-template-columns:minmax(300px,8fr) minmax(240px,4fr);gap:22px}@media(max-width:760px){.wrap{grid-template-columns:1fr}}.form{grid-template-columns:repeat(3,1fr)}@media(max-width:640px){.form{grid-template-columns:1fr}}.hero svg{width:100%;height:auto}
</style></head><body>
<header><div><h1><span class="num">ara1969</span> <span id="t-title"></span></h1><p class="sub" id="t-subtitle"></p></div>
<nav class="langs" aria-label="Language"><button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button></nav></header>
<main><div class="wrap">
<section class="card"><form class="form" id="form"></form>
<div class="actions"><button class="go" id="run"></button><button class="ghost" id="demo"></button></div></section>
<section class="card hero"><svg viewBox="0 0 320 200" width="320" height="200" role="img" aria-label="hero"><path d="M104 62 q-10 -16 0 -30 q10 -14 0 -26" fill="none" stroke="#f87171" stroke-width="5" stroke-linecap="round" opacity="0.75"/><path d="M160 62 q-10 -16 0 -30 q10 -14 0 -26" fill="none" stroke="#f87171" stroke-width="5" stroke-linecap="round" opacity="0.75"/><path d="M216 62 q-10 -16 0 -30 q10 -14 0 -26" fill="none" stroke="#f87171" stroke-width="5" stroke-linecap="round" opacity="0.75"/><ellipse cx="160" cy="82" rx="118" ry="22" fill="#3b1d16" stroke="#f87171" stroke-width="3"/><path d="M66 78 a34 20 0 0 1 58 -6 a30 18 0 0 1 52 -4 a32 19 0 0 1 62 2 a118 22 0 0 1 -172 8z" fill="#f5d9a8"/><circle cx="104" cy="66" r="4" fill="#d9a45b"/><circle cx="150" cy="60" r="4" fill="#b45309"/><circle cx="196" cy="66" r="4" fill="#d9a45b"/><circle cx="126" cy="72" r="3" fill="#92400e"/><path d="M42 82 h236 l-30 66 a16 16 0 0 1 -15 10 h-146 a16 16 0 0 1 -15 -10 z" fill="#7c2d12" stroke="#431407" stroke-width="3"/><path d="M58 106 l14 14 l14 -14 l14 14 l14 -14 l14 14 l14 -14 l14 14 l14 -14 l14 14 l14 -14 l14 14 l14 -14" fill="none" stroke="#facc15" stroke-width="4"/><ellipse cx="160" cy="172" rx="52" ry="8" fill="#431407"/></svg><p id="t-hero"></p><div class="note" id="t-note"></div></section>
</div>
<section class="card" style="margin-top:22px"><h2 id="t-result"></h2><div class="grid" id="out"></div></section>
</main><footer id="t-footer"></footer>
<script>
var I18N={"en": {"title": "African Cuisine Explorer", "subtitle": "West and East African dishes, staples and quantities", "hero": "The clay bowl, grains steaming", "run": "Explore dish", "demo": "Load demo", "result": "Dish plan", "note": "One pot, patience and a good base: fry the tomato-pepper blend until sweet.", "footer": "Local and private · 127.0.0.1 only · zero dependencies", "f_dish": "Dish", "f_servings": "Servings", "f_heat": "Heat (1-5)", "r_dish": "Dish", "r_region": "Region", "r_staple": "Staple", "r_servings": "Servings", "r_staple_total_g": "Staple total (g)", "r_protein_total_g": "Protein total (g)", "r_cook_min": "Cook (min)", "r_heat_score": "Heat score", "r_warnings": "Warnings", "w_smoke_base": "Party jollof smokes at the base: let it catch slightly, then stir.", "w_thickens": "Egusi thickens as it rests; loosen with stock, not water.", "w_sorghum_leaves": "Sorghum leaves give waakye its colour; remove before serving.", "w_crust": "The rice crust (xoon) is the prize: scrape and share it.", "w_ferment": "Injera batter ferments 2-3 days; plan ahead or buy fresh.", "w_charcoal": "Nyama choma wants charcoal and patience, salt only at the end.", "w_whole_spices": "Toast whole pilau spices; count cardamom pods before serving.", "w_steam_leaves": "Matoke steams in banana leaves until soft enough to mash.", "w_very_hot": "Scotch bonnet territory: warn guests, keep water and bread near.", "opt_jollof_rice": "Jollof rice", "v_jollof_rice": "Jollof rice", "opt_egusi_soup": "Egusi soup", "v_egusi_soup": "Egusi soup", "opt_waakye": "Waakye", "v_waakye": "Waakye", "opt_thieboudienne": "Thiéboudienne", "v_thieboudienne": "Thiéboudienne", "opt_doro_wat": "Doro wat", "v_doro_wat": "Doro wat", "opt_nyama_choma": "Nyama choma", "v_nyama_choma": "Nyama choma", "opt_pilau": "Pilau", "v_pilau": "Pilau", "opt_matoke": "Matoke", "v_matoke": "Matoke", "v_west_africa": "West Africa", "v_east_africa": "East Africa", "v_long_grain_rice": "Long-grain rice", "v_egusi_seeds": "Egusi seeds", "v_rice_and_beans": "Rice & beans", "v_broken_rice": "Broken rice", "v_injera": "Injera", "v_ugali": "Ugali", "v_basmati_rice": "Basmati rice", "v_green_banana": "Green banana"}, "pt": {"title": "African Cuisine Explorer", "subtitle": "Pratos da África Ocidental e Oriental, bases e quantidades", "hero": "A tigela de barro, grãos soltando vapor", "run": "Explorar prato", "demo": "Carregar demo", "result": "Plano do prato", "note": "Uma panela, paciência e boa base: frite a mistura de tomate e pimenta até adoçar.", "footer": "Local e privado · só 127.0.0.1 · zero dependências", "f_dish": "Prato", "f_servings": "Porções", "f_heat": "Picância (1–5)", "r_dish": "Prato", "r_region": "Região", "r_staple": "Base", "r_servings": "Porções", "r_staple_total_g": "Base total (g)", "r_protein_total_g": "Proteína total (g)", "r_cook_min": "Cozinhar (min)", "r_heat_score": "Pontuação de picância", "r_warnings": "Alertas", "w_smoke_base": "Jollof de festa defuma no fundo: deixe pegar um pouco, depois mexa.", "w_thickens": "Egusi engrossa ao descansar; solte com caldo, não água.", "w_sorghum_leaves": "Folhas de sorgo dão a cor do waakye; retire antes de servir.", "w_crust": "A crosta do arroz (xoon) é o prêmio: raspe e compartilhe.", "w_ferment": "A massa da injera fermenta 2–3 dias; planeje ou compre fresca.", "w_charcoal": "Nyama choma pede carvão e paciência, sal só no fim.", "w_whole_spices": "Toste as especiarias inteiras do pilau; conte os cardamomos antes de servir.", "w_steam_leaves": "Matoke cozinha no vapor em folhas de bananeira até amassar.", "w_very_hot": "Território da pimenta scotch bonnet: avise os convidados, água e pão por perto.", "opt_jollof_rice": "Jollof rice", "v_jollof_rice": "Jollof rice", "opt_egusi_soup": "Egusi soup", "v_egusi_soup": "Egusi soup", "opt_waakye": "Waakye", "v_waakye": "Waakye", "opt_thieboudienne": "Thiéboudienne", "v_thieboudienne": "Thiéboudienne", "opt_doro_wat": "Doro wat", "v_doro_wat": "Doro wat", "opt_nyama_choma": "Nyama choma", "v_nyama_choma": "Nyama choma", "opt_pilau": "Pilau", "v_pilau": "Pilau", "opt_matoke": "Matoke", "v_matoke": "Matoke", "v_west_africa": "África Ocidental", "v_east_africa": "África Oriental", "v_long_grain_rice": "Arroz de grão longo", "v_egusi_seeds": "Sementes de egusi", "v_rice_and_beans": "Arroz e feijão", "v_broken_rice": "Arroz quebrado", "v_injera": "Injera", "v_ugali": "Ugali", "v_basmati_rice": "Arroz basmati", "v_green_banana": "Banana verde"}, "es": {"title": "African Cuisine Explorer", "subtitle": "Platos de África Occidental y Oriental, bases y cantidades", "hero": "El cuenco de barro, granos humeantes", "run": "Explorar plato", "demo": "Cargar demo", "result": "Plan del plato", "note": "Una olla, paciencia y buena base: fríe la mezcla de tomate y pimiento hasta que endulce.", "footer": "Local y privado · solo 127.0.0.1 · cero dependencias", "f_dish": "Plato", "f_servings": "Porciones", "f_heat": "Picante (1–5)", "r_dish": "Plato", "r_region": "Región", "r_staple": "Base", "r_servings": "Porciones", "r_staple_total_g": "Base total (g)", "r_protein_total_g": "Proteína total (g)", "r_cook_min": "Cocer (min)", "r_heat_score": "Puntuación de picante", "r_warnings": "Avisos", "w_smoke_base": "El jollof de fiesta se ahúma en el fondo: deja que se pegue un poco y remueve.", "w_thickens": "El egusi espesa al reposar; suelta con caldo, no agua.", "w_sorghum_leaves": "Las hojas de sorgo dan color al waakye; retíralas antes de servir.", "w_crust": "La costra del arroz (xoon) es el premio: raspa y compártela.", "w_ferment": "La masa de injera fermenta 2–3 días; planifica o compra fresca.", "w_charcoal": "El nyama choma pide carbón y paciencia, sal solo al final.", "w_whole_spices": "Tuesta las especias enteras del pilau; cuenta los cardamomos antes de servir.", "w_steam_leaves": "El matoke se cuece al vapor en hojas de plátano hasta poder aplastarlo.", "w_very_hot": "Territorio del scotch bonnet: avisa a los invitados, agua y pan cerca.", "opt_jollof_rice": "Jollof rice", "v_jollof_rice": "Jollof rice", "opt_egusi_soup": "Egusi soup", "v_egusi_soup": "Egusi soup", "opt_waakye": "Waakye", "v_waakye": "Waakye", "opt_thieboudienne": "Thiéboudienne", "v_thieboudienne": "Thiéboudienne", "opt_doro_wat": "Doro wat", "v_doro_wat": "Doro wat", "opt_nyama_choma": "Nyama choma", "v_nyama_choma": "Nyama choma", "opt_pilau": "Pilau", "v_pilau": "Pilau", "opt_matoke": "Matoke", "v_matoke": "Matoke", "v_west_africa": "África Occidental", "v_east_africa": "África Oriental", "v_long_grain_rice": "Arroz de grano largo", "v_egusi_seeds": "Semillas de egusi", "v_rice_and_beans": "Arroz y frijoles", "v_broken_rice": "Arroz partido", "v_injera": "Injera", "v_ugali": "Ugali", "v_basmati_rice": "Arroz basmati", "v_green_banana": "Plátano verde"}};
var FIELDS=[{"id": "dish", "type": "select", "options": ["jollof_rice", "egusi_soup", "waakye", "thieboudienne", "doro_wat", "nyama_choma", "pilau", "matoke"], "default": "jollof_rice"}, {"id": "servings", "type": "number", "options": null, "default": 4}, {"id": "heat", "type": "number", "options": null, "default": 3}];
var lang=localStorage.getItem("ara1969-lang")||"en";
if(!I18N[lang])lang="en";
function t(k){return I18N[lang][k]||k;}
function buildForm(){
  var f=document.getElementById("form");f.innerHTML="";
  FIELDS.forEach(function(fd){
    var lab=document.createElement("label");lab.textContent=t("f_"+fd.id);
    var inp;
    if(fd.type==="select"){inp=document.createElement("select");
      fd.options.forEach(function(o){var op=document.createElement("option");op.value=o;op.textContent=t("opt_"+o);inp.appendChild(op);});
    }else{inp=document.createElement("input");inp.type="number";inp.step="any";}
    inp.id="in-"+fd.id;inp.value=fd.default;lab.appendChild(inp);f.appendChild(lab);
  });
}
function applyLang(){
  document.documentElement.lang=lang==="pt"?"pt-BR":lang;
  ["title","subtitle","hero","note","result","footer"].forEach(function(k){
    document.getElementById("t-"+k).textContent=t(k);});
  document.getElementById("run").textContent=t("run");
  document.getElementById("demo").textContent=t("demo");
  document.querySelectorAll(".langs button").forEach(function(b){
    b.classList.toggle("on",b.dataset.lang===lang);});
  var vals={};FIELDS.forEach(function(fd){var el=document.getElementById("in-"+fd.id);if(el)vals[fd.id]=el.value;});
  buildForm();
  FIELDS.forEach(function(fd){if(vals[fd.id]!==undefined)document.getElementById("in-"+fd.id).value=vals[fd.id];});
}
function fmt(v){
  if(Array.isArray(v))return v.map(function(x){var a=t("w_"+x);if(a!=="w_"+x)return a;
    var b=t("v_"+x);return b!=="v_"+x?b:x;}).join(" · ");
  if(v&&typeof v==="object")return Object.keys(v).map(function(k){return k.replace(/_/g," ")+": "+v[k];}).join(" · ");
  if(typeof v==="string"){var s=t("v_"+v);return s!=="v_"+v?s:v;}
  return String(v);
}
function render(data){
  var out=document.getElementById("out");out.innerHTML="";
  Object.keys(data).forEach(function(k){
    if(k==="warnings"&&(!data[k]||!data[k].length))return;
    var d=document.createElement("div");
    if(k==="warnings"){d.className="warn";d.textContent=t("r_warnings")+": "+fmt(data[k]);}
    else{d.className="stat";var b=document.createElement("b");b.textContent=fmt(data[k]);
      var s=document.createElement("span");s.textContent=t("r_"+k)!=="r_"+k?t("r_"+k):k.replace(/_/g," ");
      d.appendChild(b);d.appendChild(s);}
    out.appendChild(d);
  });
}
function payload(){
  var p={};FIELDS.forEach(function(fd){var v=document.getElementById("in-"+fd.id).value;
    p[fd.id]=fd.type==="select"?v:Number(v);});return p;
}
document.getElementById("run").addEventListener("click",function(){
  fetch("/api/dish",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload())})
    .then(function(r){return r.json();}).then(render);
});
document.getElementById("demo").addEventListener("click",function(){
  fetch("/api/demo").then(function(r){return r.json();}).then(render);
});
document.querySelectorAll(".langs button").forEach(function(b){
  b.addEventListener("click",function(){lang=b.dataset.lang;
    localStorage.setItem("ara1969-lang",lang);applyLang();});
});
applyLang();
fetch("/api/demo").then(function(r){return r.json();}).then(render);
</script></body></html>
`;
