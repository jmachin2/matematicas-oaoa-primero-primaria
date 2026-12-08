(()=>{'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const config={min:1,max:41};
let version=1,view='test',last=[];
const esc=v=>String(v).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const number=(n)=>Number.isInteger(+n)?+n:0;
const levels=['IN','SU/BI','NT','SB'];
const criteria=[
 ['1.1','Comprende el problema y representa datos','T13 / M3'],
 ['2.1','Elige y aplica estrategias pertinentes','T6–T10 / M1–M3'],
 ['2.2','Selecciona una operación coherente','T13 / M3'],
 ['2.3','Comprueba y explica la solución','T13 / M3'],
 ['3.1','Investiga patrones y relaciones','T5,T7,T10 / M1–M2'],
 ['4.1','Reconoce regularidades en secuencias','T1,T2 / M2'],
 ['4.2','Resuelve secuencias o patrones','T1 / M2'],
 ['5.2','Conecta matemáticas y vida cotidiana','T11–T13'],
 ['6.1','Comprende vocabulario matemático','T8–T13 / M1–M3'],
 ['6.2','Comunica ideas y procesos matemáticos','T10,T13 / M1–M3']
];
const descriptors=[
 ['Representa el problema · 1.1','No identifica el total y las partes, o la representación resulta incoherente.','Identifica datos y representa la situación con apoyos ordinarios.','Representa correctamente los datos con autonomía creciente.','Representa con claridad y justifica por qué su diagrama responde a la situación.'],
 ['Estrategia y operación · 2.1 / 2.2','La operación o estrategia no corresponde al problema, incluso con mediación.','Elige y aplica una estrategia u operación adecuada a la situación.','Selecciona con creciente autonomía una estrategia adecuada y obtiene el resultado.','Elige, aplica y justifica con autonomía una estrategia; puede contrastarla con otra.'],
 ['Verificación · 2.3','No contrasta la respuesta con el enunciado ni explica el proceso con claridad.','Comprueba con guía que el resultado responde a la pregunta.','Revisa con autonomía creciente y comunica el procedimiento de manera clara.','Contrasta de forma autónoma y explica la coherencia de la solución.'],
 ['Parejas y relaciones · 3.1','No consigue relacionar las partes y el total con los apoyos previstos.','Construye e identifica parejas y patrones con material y guía.','Encuentra varias descomposiciones y explica su relación con claridad.','Generaliza relaciones, propone alternativas y comprueba su validez.'],
 ['Series y patrones · 4.1 / 4.2','No continúa la secuencia ni reconoce la regularidad con mediación.','Completa series y reconoce la regularidad con guía ordinaria.','Resuelve las series y describe el patrón con autonomía creciente.','Generaliza el patrón y utiliza la regla para predecir nuevos términos.'],
 ['Dinero y contexto · 5.2','Confunde el valor de las piezas y no interpreta el contexto.','Suma valores monetarios y reconoce equivalencias sencillas.','Compara combinaciones equivalentes con creciente autonomía.','Inventa equivalencias válidas y las justifica en contexto.'],
 ['Comunicación · 6.1 / 6.2','Utiliza de forma poco adecuada los términos y su explicación no aclara el proceso.','Comprende y usa vocabulario básico para expresar una estrategia.','Expresa procesos y usa términos matemáticos con claridad creciente.','Explica con precisión, escucha y ajusta su representación o argumento.']
];
const baseGroups=[
 [{id:1,first:1,skill:'series',weight:2,criteria:['4.1','4.2']},{id:2,first:3,skill:'anterior',weight:1,criteria:['4.1']},{id:3,first:2,skill:'conteo',weight:1,criteria:['6.1']},{id:4,first:12,skill:'sumacinco',weight:1,criteria:['3.1']}],
 [{id:5,first:22,skill:'parejas',weight:2,criteria:['3.1','6.2']},{id:6,first:10,skill:'sumas',weight:2,criteria:['2.1']},{id:7,first:23,skill:'clasificacion',weight:2,criteria:['3.1','2.1']}],
 [{id:8,first:24,skill:'diagramas',weight:2,criteria:['3.1','6.1']},{id:9,first:26,skill:'ladrillos',weight:2,criteria:['3.1']},{id:10,first:26,skill:'arbol',weight:2,criteria:['3.1','6.2']}],
 [{id:11,first:27,skill:'dinero',weight:2,criteria:['5.2','2.1']},{id:12,first:27,skill:'igualdinero',weight:1,criteria:['5.2']},{id:13,first:31,skill:'problema',weight:3,criteria:['1.1','2.1','2.2','2.3','6.2']}]
];
const solutions={
1:'Ascendente: 3, 5, 7, 9. Descendente: 9, 7, 5, 3.',
2:'Anterior/posterior: 2–3–4; 5–6–7; 8–9–10.',
3:'De izquierda a derecha: 4, 7, 9, 10.',
4:'Correctas: 1+4; 3+2; 5+0. 2+2 suma 4.',
5:'8=3+5; 9=5+4; 10=7+3. Las otras parejas admiten varias soluciones válidas.',
6:'6, 8, 7, 6, 9 y 10.',
7:'Dan 8: 3+5, 1+7, 4+4. Menores de 8: 4+2, 2+3, 3+4.',
8:'5=2+3; 7=3+4; 9=5+4; 10=6+4.',
9:'7=3+4; 9=5+4; 10=7+3.',
10:'7=5+2 y 5=2+3.',
11:'Sacos: 7 €, 5 €, 7 €, 10 €.',
12:'Sacos 1 y 3; ambos valen 7 €.',
13:'3 lápices. 8=5+3; se admiten las operaciones equivalentes ya enseñadas.'
};
const dotset=n=>'<span class="dots">'+Array.from({length:n},()=>'<span></span>').join('')+'</span>';
const blank='□';
const rodColors={1:'#f7f4ec',2:'#d95757',3:'#9acb6a',4:'#ed9abc',5:'#edda4a',6:'#2d7b4d',7:'#202020',8:'#8b5a35',9:'#337bb4',10:'#e58d32'};
function miniRod(n){return '<span class="exam-rod" style="--units:'+n+';--rod-color:'+rodColors[n]+'">'+n+'</span>'}
function rodModel(total,a){return '<div class="exam-rod-model" aria-label="Modelo de regletas: '+total+' y '+a+' más su complemento"><div class="exam-rod-row"><small>Todo</small>'+miniRod(total)+'</div><div class="exam-rod-row"><small>Partes</small>'+miniRod(a)+'<span class="exam-empty-rod">?</span></div></div>'}

const branch=(total,a,b)=>'<div class="tree"><div class="node">'+total+'</div><div class="fork"></div><div class="branches"><div class="node">'+a+'</div><div class="node">'+b+'</div></div></div>';
const sacks=[[5,1,1],[2,2,1],[5,2],[5,5]];
const money=(arr,i)=>'<div><strong>Saco '+(i+1)+'</strong><div class="sack">'+arr.map(n=>n===5?'<span class="banknote">'+n+' €</span>':'<span class="coin">'+n+' €</span>').join('')+'</div><div>Valor: ______ €</div></div>';
const mathgrid=items=>'<div class="math-grid math">'+items.map(x=>'<div>'+x+'</div>').join('')+'</div>';
function taskHTML(t,shift=0){
 const id=t.id, heading={1:'Completa las series numéricas.',2:'Escribe el número anterior y el posterior.',3:'Cuenta los puntos y escribe el total.',4:'Rodea todas las sumas que forman 5.',5:'Caza el número: completa las parejas.',6:'Calcula las sumas.',7:'Pinta las sumas que dan 8. Marca las menores de 8.',8:'Completa los diagramas parte-todo.',9:'Completa los ladrillos. Las partes forman el total.',10:'Completa el árbol: descompón primero el 7.',11:'Sacos de Paco: suma el valor del dinero.',12:'¿Qué dos sacos tienen el mismo valor?',13:'Lee, dibuja, calcula y responde.'}[id];
 let body='';
 if(id===1)body=mathgrid(['1, 2, __, 4, __, 6, __, 8, __, 10','10, __, 8, __, 6, __, 4, __, 2, 1']);
 if(id===2)body='<div class="row">'+[3,6,9].map(n=>'<div class="math">__ &nbsp; '+n+' &nbsp; __</div>').join('')+'</div><p class="sub">Escribe «antes» y «después».</p>';
 if(id===3)body='<div class="counting">'+[4,7,9,10].map(n=>'<div>'+dotset(n)+'<div class="line"></div></div>').join('')+'</div>';
 if(id===4)body=mathgrid(['1 + 4','2 + 2','3 + 2','5 + 0'])+'<div>Explica cómo lo has sabido:</div><div class="line"></div>';
 if(id===5)body=rodModel(8,3)+'<div class="math-grid math">'+[8,9,10].map((n,i)=>'<div>'+n+' = '+[3,5,7][i]+' + __<br>Otra pareja:<br>'+n+' = __ + __</div>').join('')+'</div>';
 if(id===6)body=mathgrid(['4 + 2 = __','5 + 3 = __','6 + 1 = __','3 + 3 = __','7 + 2 = __','8 + 2 = __']);
 if(id===7)body='<p class="sub">Si da 8, colorea o rodea. Si es menor, haz una cruz.</p>'+mathgrid(['3 + 5','4 + 2','1 + 7','2 + 3','4 + 4','3 + 4']);
 if(id===8)body='<div class="row" style="justify-content:space-around">'+[[5,2,'__'],[7,3,'__'],[9,5,'__'],[10,6,'__']].map(([n,a,b])=>branch(n,a,b)).join('')+'</div>';
 if(id===9)body='<div class="row" style="justify-content:space-around">'+[[7,3,'__'],[9,5,'__'],[10,'__',3]].map(([n,a,b])=>branch(n,a,b)).join('')+'</div>';
 if(id===10)body='<div class="row" style="align-items:center;justify-content:space-around">'+branch(7,5,'__')+branch(5,2,'__')+'</div><div class="sub">Primero separa el 7. Después, descompón el 5.</div>';
 if(id===11)body='<div class="money-grid">'+sacks.map(money).join('')+'</div>';
 if(id===12)body='<div>Los sacos __ y __ valen lo mismo.</div><div>¿Por qué?</div><div class="line"></div>';
 if(id===13)body='<div class="problem">En un estuche hay 8 lápices. Cinco son azules. <strong>¿Cuántos lápices NO son azules?</strong></div><div>Dibujo o diagrama:</div><div style="border:1px solid #aebdc6;min-height:64px;flex:1"></div><div>Operación: ______________________</div><div>Resultado: __________</div><div>Respuesta: _________________________________</div><div class="row"><span class="check"></span>He comprobado mi respuesta.</div>';
 return '<section class="task task-'+id+'" data-task="'+id+'"><div class="task-head"><span class="task-number">'+String(id).padStart(2,'0')+'</span><strong class="task-heading">'+heading+'</strong></div><div class="task-content">'+body+'</div></section>'
}
function header(title,page,total,range,seed){return '<div class="sheet-head"><div class="sheet-label">MATEMÁTICAS OAOA · 1.º PRIMARIA</div><div class="sheet-main-title">'+title+'</div><div class="sheet-page-count">HOJA '+page+' DE '+total+'</div></div><div class="meta"><span>Nombre: <span class="write-rule"></span></span><span>Fecha: <span class="write-rule short"></span></span><span>Grupo: ______</span></div><div class="sheet-stage-strip"><span>1 · OBSERVO</span><span>2 · RESUELVO</span><span>3 · COMPRUEBO</span></div>'}
function paper(title,page,total,range,seed,tasks){return '<article class="sheet test-paper" data-test-page="'+page+'">'+header(title,page,total,range,seed)+tasks.map(t=>taskHTML(t,seed)).join('')+'<div class="sheet-foot"><span>CEIP CAMINO LARGO · FICHAS '+range+'</span><span>OAOA · '+page+' / '+total+'</span></div></article>'}
function compress(groups,count){
 if(count===4)return groups;
 const all=groups.flat();
 const priorities=[1,3,5,6,7,8,9,10,11,13,2,4,12];
 let keep=count===3?[1,2,3,5,6,7,8,9,10,11,12,13]:count===2?[1,3,5,6,7,8,10,11,13]:[1,5,6,8,13];
 const result=all.filter(t=>keep.includes(t.id)).sort((a,b)=>priorities.indexOf(a.id)-priorities.indexOf(b.id));
 const out=Array.from({length:count},()=>[]);
 result.forEach((t,i)=>out[Math.min(count-1,Math.floor(i*count/result.length))].push(t));
 return out
}
function getConfig(){
 const from=number($('#start').value),to=number($('#end').value),length=number($('#length').value),mode=$('#mode').value;
 if(from<1||to>41||from>to||length<1||length>4)return {error:'Elige fichas entre 1 y 41, en orden, y una extensión válida.'};
 const coverageLast={1:39,2:39,3:39,4:39,5:41,6:41,7:41,8:41,9:41,10:41,11:41,12:41,13:41};
 const candidate=baseGroups.map(group=>group.filter(t=>t.first<=to && coverageLast[t.id]>=from && (mode==='global'||(mode==='numeracion'&&[1,2,3].includes(t.id))||(mode==='calculo'&&[4,5,6,7,8,9,10].includes(t.id))||(mode==='problemas'&&[11,12,13].includes(t.id)))));
 let active=candidate.flat();
 if(!active.length)return {error:'Este intervalo no contiene actividades disponibles para la modalidad seleccionada en el piloto.'};
 // No se afirma que una ficha concreta implique por sí sola el dominio de toda la estrategia.
 let grouped=compress(candidate,length);
 grouped=grouped.map(g=>g.filter(t=>active.some(x=>x.id===t.id))).filter(g=>g.length);
 while(grouped.length<length){let idx=grouped.findIndex(g=>g.length>1);if(idx<0)break;grouped.splice(idx+1,0,grouped[idx].splice(Math.ceil(grouped[idx].length/2)))}
 if(grouped.length!==length)return {error:'No hay suficientes tareas independientes para ocupar '+length+' páginas sin repetir ejercicios. Amplía el intervalo o reduce la extensión.'};
 const unique=new Set(grouped.flat().map(t=>t.id)),covered=new Set(grouped.flat().flatMap(t=>t.criteria));
 if($('#manip').checked) ['3.1','6.2','2.1'].forEach(c=>covered.add(c));
 if($('#oral').checked) ['2.3','6.2','6.1'].forEach(c=>covered.add(c));
 return {from,to,length,mode,difficulty:$('#difficulty').value,manip:$('#manip').checked,oral:$('#oral').checked,grouped,unique,covered};
}
function rubricPages(c){
 const visible=criteria.filter(row=>c.covered.has(row[0]));
 let rows=visible.map(([criterion,indicator,tasks])=>'<tr><td class="criterion">'+criterion+'</td><td>'+indicator+'</td><td>'+tasks+'</td>'+levels.map(x=>'<td style="text-align:center">□</td>').join('')+'</tr>').join('');
 const intro='Documento de registro del instrumento. No sustituye las rúbricas oficiales ni asigna por sí solo calificación de área. Escala: IN, SU/BI, NT y SB.';
 const one='<article class="sheet rubric-paper" data-rubric-page="1">'+header('Rúbrica analítica instrumental',1,2,c.from+'–'+c.to,version)+'<div class="small">'+intro+'</div><table class="rubric-table"><thead><tr><th>Criterio</th><th>Indicador observable</th><th>Evidencias</th><th>IN</th><th>SU/BI</th><th>NT</th><th>SB</th></tr></thead><tbody>'+rows+'</tbody></table><h3>Significado de los niveles</h3><table class="rubric-table"><tbody>'+[
 ['IN','La evidencia no permite confirmar el aprendizaje esencial, incluso con mediación habitual.'],
 ['SU/BI','Evidencia el aprendizaje esencial mediante estrategias adecuadas y apoyo ordinario.'],
 ['NT','Realiza el desempeño con autonomía creciente, representación correcta y explicación clara.'],
 ['SB','Explica, contrasta y relaciona con autonomía y propone alternativas válidas.']].map(x=>'<tr><th>'+x[0]+'</th><td>'+x[1]+'</td></tr>').join('')+'</tbody></table><p class="small">Apoyo: AU (autónomo), VG (guía verbal), MD (modelo docente), NE (no evaluable). El uso autónomo de regletas no disminuye el nivel.</p><div class="line"></div><div>Fortalezas: ______________________________________________</div><div class="line"></div><div>Estrategia de mejora: _______________________________________</div><div class="sheet-foot">Rúbrica instrumental · Canarias · Primer ciclo</div></article>';
 const table='<table class="rubric-table"><thead><tr><th>Indicador / criterio</th><th>IN</th><th>SU/BI</th><th>NT</th><th>SB</th></tr></thead><tbody>'+descriptors.filter(d=>d[0].split('·').pop().split('/').some(s=>visible.some(r=>s.trim()===r[0]))).map(d=>'<tr>'+d.map(v=>'<td>'+esc(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
 const two='<article class="sheet rubric-paper" data-rubric-page="2">'+header('Descriptores observables',2,2,c.from+'–'+c.to,version)+'<p class="small">Concreción orientativa del instrumento; contrastar con el descriptor oficial completo del criterio y las demás evidencias del curso.</p>'+table+'<p class="small">Marco normativo: Decreto 211/2022; Orden de 31 de mayo de 2023; rúbricas de Matemáticas del primer ciclo, Resolución de 15 de mayo de 2025. Comprobar instrucciones complementarias del curso 2026–2027.</p><div class="sheet-foot">No equivale a calificación trimestral automática</div></article>';
 return [one,two]
}
function guidePages(c){
 const tasks=c.grouped.flat(),list=tasks.map(t=>'<tr><th>T'+t.id+'</th><td>'+solutions[t.id]+'</td><td>'+t.criteria.join(', ')+'</td></tr>').join('');
 const first='<article class="sheet guide-paper staff-document">'+header('Guía de corrección y trazabilidad',1,2,c.from+'–'+c.to,version)+'<h2>Soluciones y criterios relacionados</h2><table class="rubric-table"><thead><tr><th>Tarea</th><th>Solución / observación</th><th>Criterios candidatos</th></tr></thead><tbody>'+list+'</tbody></table><p class="small">Se admiten estrategias matemáticas válidas distintas de las previstas cuando respetan el contenido ya trabajado. Los códigos de criterio indican evidencia potencial, no calificación automática.</p><h3>Cobertura curricular</h3><p>'+[...c.covered].sort().join(' · ')+'</p><p class="small">Criterios no muestreados en este instrumento: '+criteria.filter(x=>!c.covered.has(x[0])).map(x=>x[0]).join(', ')+'.</p><div class="sheet-foot">Guía docente · OAOA</div></article>';
 const manip=c.manip?'<h3>Retos manipulativos (8–12 minutos, individual)</h3><p><strong>M1. Caza del 8:</strong> construir el 8 de tres formas con regletas y justificar cada pareja (3.1, 6.2).</p><p><strong>M2. Descomposición:</strong> construir 7, separar 5 y una parte, y descomponer 5 en 2 y otra parte (3.1, 4.1, 6.2).</p><p><strong>M3. Estuche:</strong> representar 8 lápices, 5 azules; averiguar cuántos no son azules y comprobar (1.1, 2.1–2.3, 6.2).</p>':'<p>Evaluación manipulativa no seleccionada.</p>';
 const oral=c.oral?'<h3>Preguntas orales</h3><p>«¿Cómo sabes que esas dos regletas forman el 8?» · «¿Puedes hacerlo de otra manera?» · «¿Qué parte no cambia?» · «¿Cómo compruebas el resultado?»</p>':'<p>Evaluación oral no seleccionada.</p>';
 const second='<article class="sheet guide-paper staff-document">'+header('Retos y registro de observación',2,2,c.from+'–'+c.to,version)+manip+oral+'<h3>Registro de las evidencias</h3><table class="rubric-table"><thead><tr><th>Reto</th><th>Construcción</th><th>Explicación</th><th>Comprobación</th><th>Apoyo</th></tr></thead><tbody>'+['M1','M2','M3'].map(m=>'<tr><th>'+m+'</th><td>□ bien □ parcial □ no</td><td>□ clara □ parcial</td><td>□ sí □ no</td><td>AU / VG / MD / NE</td></tr>').join('')+'</tbody></table><h3>Administración</h3><p>Cuadernillo escrito en dos momentos, con lecturas de consignas cuando sea el apoyo habitual del alumno. Los retos individuales completan la evidencia. No penalizar automáticamente el uso autónomo de material.</p><p><strong>Precaución:</strong> no deducir una calificación de área a partir de una prueba aislada; contrastar con otras observaciones y producciones.</p><div class="sheet-foot">Guía docente · OAOA · Canarias</div></article>';
 return [first,second]
}
function titles(c){return c.grouped.map(g=>g.some(x=>x.id>=11)?'Dinero y resolución de problemas':g.some(x=>x.id>=8)?'Diagramas y relaciones':g.some(x=>x.id>=5)?'Sumas, parejas y cálculo':'Números, cantidades y orden hasta el 10')}
function render(){
 const c=getConfig();if(c.error){$('#status').textContent=c.error;$('#status').className='status warn';$('#preview').innerHTML='';return}
 const range=c.from+'–'+c.to;
 const taskNames=titles(c);
 const test=c.grouped.map((g,i)=>paper(taskNames[i],i+1,c.length,range,version,g));
 last=test;
 const rubrics=rubricPages(c),guides=guidePages(c);
 $('#preview').innerHTML=[...test,...rubrics,...guides].join('');
 setView(view);
 let warn=[];
 if(c.length<=2)warn.push('La extensión elegida limita la cobertura de estrategias.');
 if(c.from>1)warn.push('Es una selección parcial del banco piloto: revisar manualmente el alcance de las estrategias previas.');
 if(c.to<41)warn.push('La prueba omite algunas estrategias del piloto 1–41.');
 if(c.difficulty!=='ordinaria')warn.push('La adaptación seleccionada requiere revisión pedagógica antes de su uso; el piloto de referencia es ordinario.');
 $('#status').textContent='Prueba v'+version+' · '+c.length+' páginas A4 · '+c.grouped.flat().length+' tareas · '+c.covered.size+' criterios con evidencias candidatas. '+warn.join(' ');
 $('#status').className='status'+(warn.length?' warn':' good');
 $('#overview').textContent='Fichas '+range+' · '+c.grouped.flat().length+' tareas · niveles IN, SU/BI, NT y SB · versión '+version;
}
function setView(v){
 view=v;document.body.dataset.print=v;
 $$('[data-view]').forEach(x=>x.classList.toggle('active',x.dataset.view===v));
 $$('.sheet').forEach(x=>x.classList.toggle('hidden',!(v==='test'&&x.classList.contains('test-paper'))&&!(v==='rubric'&&x.classList.contains('rubric-paper'))&&!(v==='guide'&&x.classList.contains('guide-paper'))));
 $('#outputTitle').textContent={test:'Cuadernillo del alumnado',rubric:'Rúbrica analítica por criterios',guide:'Guía docente, retos y soluciones'}[v]
}
$$('[data-view]').forEach(x=>x.onclick=()=>setView(x.dataset.view));
$('#generate').onclick=render;
$('#another').onclick=()=>{version++;render()};
$('#print').onclick=()=>{if(!$('#preview .sheet:not(.hidden)'))return;window.print()};
['start','end','length','mode','difficulty','manip','oral'].forEach(id=>$('#'+id).addEventListener('change',render));
render();
})();