(()=>{'use strict';
const p=Number(document.body.dataset.page),area=document.getElementById('rodArea');if(!area||p<40||p>51)return;
const colors={1:'#f7f4ec',2:'#d95757',3:'#9acb6a',4:'#ed9abc',5:'#edda4a',6:'#2d7b4d',7:'#202020',8:'#8b5a35',9:'#337bb4',10:'#e58d32'};
const targets={40:[8,9,10],41:[5,7,10],42:[10],43:[10,8,9],44:[3,5,7,10],45:[5,8,10],46:[2,3,4,5,6,7],47:[8,9,10],48:[6,7,8,9,10],49:[3,4,5,6,7,8,9,10],50:[3,5,7],51:[6,7,8,9,10]};
const values=targets[p],panel=document.createElement('div');panel.className='oaoa-p22-manip';area.parentNode.insertBefore(panel,area);
let target=values[0],parts=[],found=new Map();
const rod=(n)=>'<span class="oaoa-p22-rod" style="--units:'+n+';background:'+colors[n]+';color:'+([6,7,8,9].includes(n)?'#fff':'#17384e')+'">'+n+'</span>';
panel.innerHTML='<div class="oaoa-p22-top"><div><strong>TODO: <span id="oaoaTargetLabel">'+target+'</span></strong><div id="oaoaTargetRod">'+rod(target)+'</div></div><div><strong>Cambio de número</strong><div id="oaoaTargets" class="oaoa-p22-targets"></div></div></div><div class="oaoa-p22-prompt">Busca dos regletas que, juntas, tengan exactamente la misma longitud que la regleta del todo.</div><div id="oaoaBench" class="oaoa-p22-bench" aria-label="Zona para colocar dos regletas"><span class="sub">Coloca aquí dos regletas</span></div><div id="oaoaTray" class="oaoa-p22-tray" aria-label="Bandeja de regletas"></div><div class="oaoa-p22-actions"><button type="button" class="action primary" id="oaoaCheck">✓ Comprobar</button><button type="button" class="action" id="oaoaClear">🧹 Borrar</button><button type="button" class="action" id="oaoaSave">⭐ Guardar pareja</button></div><div id="oaoaFeedback" class="feedback" aria-live="polite">Compara las longitudes antes de escribir la suma.</div><div class="oaoa-p22-saved"><strong>Parejas descubiertas</strong><div id="oaoaPairs" class="oaoa-p22-pairs"></div></div>';
area.style.display='none';
const old=area.parentNode;old.querySelectorAll('#undoRod,#clearRod,#sumRod,[data-rod]').forEach(x=>{x.style.display='none'});
const $=s=>panel.querySelector(s),all=s=>[...panel.querySelectorAll(s)];
function paint(){let b=$('#oaoaBench');b.innerHTML=parts.length?parts.map((n,i)=>'<button type="button" class="oaoa-p22-picked" data-remove="'+i+'" title="Pulsar para quitar la regleta">'+rod(n)+'</button>').join(''):'<span class="sub">Coloca aquí dos regletas</span>';all('[data-remove]').forEach(x=>x.onclick=()=>{parts.splice(Number(x.dataset.remove),1);paint()})}
function tray(){const box=$('#oaoaTray');box.innerHTML='';for(let n=1;n<target;n++){let b=document.createElement('button');b.type='button';b.className='oaoa-p22-option';b.draggable=true;b.dataset.value=n;b.innerHTML=rod(n);b.onclick=()=>add(n);b.addEventListener('dragstart',e=>e.dataTransfer.setData('text/plain',String(n)));box.appendChild(b)}}
function change(v){target=v;parts=[];paint();tray();$('#oaoaTargetLabel').textContent=v;$('#oaoaTargetRod').innerHTML=rod(v);$('#oaoaFeedback').textContent='Construye el '+v+' con dos partes. Explica cómo lo sabes.';all('[data-set-target]').forEach(x=>x.classList.toggle('active',Number(x.dataset.setTarget)===v));drawSaved()}
function add(n){if(parts.length>=2){feedback(false,'Solo necesitas dos regletas. Retira una para cambiarla.');return}if(!n||n>=target)return;parts.push(n);paint()}
function feedback(ok,msg){const f=$('#oaoaFeedback');f.className='feedback '+(ok?'ok':'err');f.textContent=(ok?'✓ ':'↻ ')+msg}
function valid(){return parts.length===2&&parts[0]+parts[1]===target}
function drawSaved(){let set=found.get(target)||new Set();$('#oaoaPairs').textContent=set.size?[...set].map(x=>x.replace(',',' + ')+' = '+target).join('　·　'):'Todavía no hay parejas guardadas'}
$('#oaoaTargets').innerHTML=values.map(n=>'<button type="button" class="oaoa-p22-num" data-set-target="'+n+'">'+n+'</button>').join('');
all('[data-set-target]').forEach(b=>b.onclick=()=>change(Number(b.dataset.setTarget)));
$('#oaoaBench').addEventListener('dragover',e=>e.preventDefault());
$('#oaoaBench').addEventListener('drop',e=>{e.preventDefault();add(Number(e.dataTransfer.getData('text/plain')))});
$('#oaoaCheck').onclick=()=>feedback(valid(),valid()?'Las dos longitudes completan '+target+'. Ahora nombra la suma.':'Las longitudes no coinciden. Ajusta las dos partes.');
$('#oaoaClear').onclick=()=>{parts=[];paint();feedback(true,'Mesa limpia. Construye otra pareja.')};
$('#oaoaSave').onclick=()=>{if(!valid()){feedback(false,'Primero comprueba una pareja que forme '+target+'.');return}let set=found.get(target);if(!set){set=new Set();found.set(target,set)}set.add([...parts].sort((a,b)=>a-b).join(','));drawSaved();feedback(true,'Pareja guardada. ¿Encuentras otra diferente?')};
change(target);
})();