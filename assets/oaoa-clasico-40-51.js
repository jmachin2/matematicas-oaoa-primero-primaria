(()=>{'use strict';
const p=Number(document.body.dataset.page), $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const C={1:'#f7f4ec',2:'#d95757',3:'#9acb6a',4:'#ed9abc',5:'#edda4a',6:'#2d7b4d',7:'#202020',8:'#8b5a35',9:'#337bb4',10:'#e58d32'};
const data={
40:{title:'Parejas y ladrillos del 8, 9 y 10',intro:'74 · Parejas del 8, 9 y 10 / 75 · Ladrillos',word:'COMPLEMENTO',def:'La parte que falta para completar una cantidad.',kind:'pairs',nums:[8,9,10],bricks:[[10,5,5],[9,5,4],[8,4,4],[10,7,3],[7,5,2],[10,8,2]],goal:'Identifica las parejas de 8, 9 y 10 y completa los ladrillos de parte-todo.'},
41:{title:'Sacos de Paco y diagramas',intro:'76 · Billetes y monedas / 77 · Diagramas hasta 10',word:'TOTAL',def:'La cantidad que obtenemos al juntar todas las partes.',kind:'money',sacks:[[5,1,1],[5,5],[2,2,1],[2,2,5]],diagrams:[[10,8,2],[10,6,4],[10,7,3],[10,5,5]],goal:'Calcula cantidades de dinero y completa diagramas de composición y descomposición.'},
42:{title:'Sumas hasta el 10 y problema del estuche',intro:'78 · Sumas hasta el 10 / 79 · Problema del estuche',word:'RESTA',def:'Operación que permite quitar o encontrar lo que queda.',kind:'sums',sums:[[9,1],[4,1],[7,2],[7,1],[5,5],[1,1]],goal:'Resuelve las seis sumas de la ficha y el problema de los diez lápices.'},
43:{title:'Clasifico sumas y completo el árbol',intro:'80 · Colorea sumas / 81 · Completa el diagrama',word:'IGUAL',def:'Dos cantidades son iguales cuando tienen el mismo valor.',kind:'classify',sums:[[8,2],[9,1],[5,3],[3,3],[6,3],[7,3],[6,2],[1,9],[5,5],[2,6],[6,4],[5,2]],diagrams:[[10,6,4],[6,3,3],[4,2,2]],goal:'Distingue sumas iguales o menores que 10 y descompón el árbol de la ficha.'},
44:{title:'Cálculo mental y Sacos de Paco',intro:'82 · Escucha la suma / 83 · Billetes y monedas',word:'CÁLCULO MENTAL',def:'Encontrar un resultado razonando sin escribir la operación.',kind:'moneymental',mental:[10,7,9,6,5,4,3],sacks:[[5,2],[5,1,1],[1,2],[2,2,2],[1,5],[5,1,2],[2,2,5],[5,5]],goal:'Escucha sumas y señala su resultado; calcula el dinero de cada saco.'},
45:{title:'Sumas en árbol y orden numérico',intro:'84 · Sumas en árbol / 85 y 86 · Orden numérico',word:'ORDEN',def:'Organizar cantidades de menor a mayor o de mayor a menor.',kind:'order',sums:[[3,2],[9,1],[5,1],[2,2],[7,3],[5,4],[4,3],[6,4]],goal:'Suma en árbol y ordena del 1 al 10 en ambos sentidos.'},
46:{title:'Reto: descomposición hasta 7',intro:'87 · Nivel 1: descomposición del 2 al 7',word:'DESCOMPONER',def:'Separar un número en partes que juntas forman el total.',kind:'pairs',nums:[2,3,4,5,6,7],goal:'Completa las parejas de los números 2, 3, 4, 5, 6 y 7.'},
47:{title:'Reto: descomposición de 8, 9 y 10',intro:'87 · Nivel 1: números 8, 9 y 10',word:'PAREJAS',def:'Dos números que sumados forman una cantidad.',kind:'pairs',nums:[8,9,10],goal:'Completa las parejas del 8, 9 y 10 que aparecen en la ficha.'},
48:{title:'Reto: descomposición del 6 al 10',intro:'87 · Nivel 2: descomposición del 6 al 10',word:'COMPLEMENTO',def:'La cantidad que falta para obtener el total.',kind:'pairs',nums:[6,7,8,9,10],goal:'Consolida las parejas del 6, 7, 8, 9 y 10.'},
49:{title:'Reto final: ¡memorízalas!',intro:'87 · Nivel 3: descomposición hasta el 10',word:'MEMORIZAR',def:'Recordar relaciones numéricas que ya hemos comprendido.',kind:'speed',nums:[3,4,5,6,7,8,9,10],goal:'Recuerda con comprensión las parejas de los números del 3 al 10.'},
50:{title:'Suma y resta: ¿qué observas?',intro:'1 · Relacionamos una suma con dos restas',word:'OPERACIONES RELACIONADAS',def:'Una suma y dos restas que usan el mismo total y sus dos partes.',kind:'family',families:[[2,1],[4,1],[3,2],[6,1]],goal:'Comprende que por cada suma conocida puedes obtener dos restas.'},
51:{title:'Practico suma y resta hasta el 10',intro:'2 · Suma y resta: familias de operaciones',word:'SUMA Y RESTA',def:'Dos operaciones relacionadas por las mismas cantidades.',kind:'family',families:[[6,4],[6,2],[5,3],[6,1],[7,2],[8,1]],goal:'Completa las familias de suma y resta de la página 51.'}
};
const d=data[p]; if(!d)return;
const r=n=>n===0?'<span class="math-rod">0</span>':'<span class="math-rod" style="background:'+C[n]+';color:'+([6,7,8,9].includes(n)?'white':'#17384e')+';width:'+Math.max(30,27*n)+'px">'+n+'</span>';
const esc=s=>String(s).replace(/[&<>"]/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[x]));
let current=1,sound=true,pairIndex=0,drawMode='navigate',paths=[],active=null,selectedRods=[],mode='tarea',variant=0,mentalIndex=0;
function tone(ok){if(!sound)return;try{const ac=new(window.AudioContext||window.webkitAudioContext)(),o=ac.createOscillator(),g=ac.createGain();o.connect(g);g.connect(ac.destination);o.frequency.value=ok?660:245;g.gain.value=.045;o.start();o.stop(ac.currentTime+.14);o.onended=()=>ac.close()}catch(e){}}
function say(t){if(!sound||!('speechSynthesis' in window))return;try{speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(t);u.lang='es-ES';u.rate=.8;speechSynthesis.speak(u)}catch(e){}}
function message(text,ok){const x=$('#mathMessage');if(x){x.textContent=text;x.className='math-msg '+(ok?'feedback ok':'feedback err')}tone(ok)}
function workCard(label,answer,hint){return '<div class="math-task"><div class="math-task-label">'+label+'</div><input class="math-answer" data-answer="'+answer+'" inputmode="numeric" aria-label="Respuesta"><div class="math-inspect">'+(hint||'Comprueba el resultado con una estrategia matemática.')+'</div></div>'}
function workSums(arr){return '<div class="math-grid">'+arr.map(x=>workCard(x[0]+' + '+x[1]+' = ___',x[0]+x[1])).join('')+'</div>'}
function pairs(n){let out=[];for(let a=1;a<=Math.floor(n/2);a++)out.push([a,n-a]);return out}
function gridPairs(nums,short){return '<div class="math-grid">'+nums.flatMap(n=>pairs(n).filter((_,i)=>!short||i%2===0).map(([a,b])=>workCard(n+' = '+a+' + ___',b,'Total '+n+': dos partes que se complementan.'))).join('')+'</div>'}
function sacks(xs){return '<div class="math-grid">'+xs.map((vals,i)=>'<div class="math-task"><div class="math-task-label">Saco '+(i+1)+'</div><div class="math-coins">'+vals.map(n=>n===5?'<span class="math-note">5 €</span>':'<span class="math-coin">'+n+'€</span>').join('')+'</div>'+workCard('En total hay ___ €',vals.reduce((a,b)=>a+b,0))+'</div>').join('')+'</div>'}
function tree(total,a,b){return '<div style="text-align:center;max-width:290px;margin:auto"><div class="math-line" style="border:3px solid #528196;border-radius:8px;display:inline-block">'+total+'</div><svg viewBox="0 0 300 55" width="100%" height="52"><path d="M150 0 L70 53 M150 0 L230 53" stroke="#528196" stroke-width="4" fill="none"/></svg><div class="visual-board" style="justify-content:space-between"><span class="math-line">'+a+'</span><span class="math-line">'+(b===null?'?':b)+'</span></div></div>'}
function brick(total,a,b){return '<div style="text-align:center;display:grid;justify-items:center;margin:auto;font-size:30px;font-weight:900"><div style="border:3px solid #dc8c75;width:106px;padding:8px">'+(total===null?'?':total)+'</div><div style="display:flex"><div style="border:3px solid #dc8c75;width:106px;padding:8px">'+(a===null?'?':a)+'</div><div style="border:3px solid #dc8c75;width:106px;padding:8px">'+(b===null?'?':b)+'</div></div></div>'}

function worksheetTrees(arr){return '<div class="math-grid">'+arr.map(([a,b])=>'<div class="math-task"><h3>84. Suma en árbol</h3>'+tree('?',a,b)+workCard(a+' + '+b+' = ___',a+b,'Primero junta las partes, después escribe el total.')+'</div>').join('')+'</div>'}
function diagram41(){const nodes=[[10,null,2,8],[null,6,4,10],[null,7,3,10],[10,5,null,5]];
return '<div class="math-grid">'+nodes.map(([t,a,b,answer],i)=>'<div class="math-task"><h3>Diagrama '+(i+1)+'</h3>'+tree(t===null?'?':t,a===null?'?':a,b===null?null:b)+workCard((t===null?'___':t)+' = '+(a===null?'___':a)+' + '+(b===null?'___':b),answer,'Completa el cuadro que aparece vacío.')+'</div>').join('')+'</div>'}
function tree43(){const problems=[['10 = 6 + ___',4],['6 = ___ + 3',3],['3 = 1 + ___',2],['4 = 2 + ___',2],['2 = ___ + 1',1]];
return '<div class="card"><h3>81. Descomposición sucesiva del 10</h3><div class="math-grid"><div>'+tree(10,6,null)+'</div><div>'+tree(6,'?',3)+'</div><div>'+tree(4,2,null)+'</div></div><p>Completa las ramas para llegar a unidades.</p><div class="math-grid">'+problems.map(([text,answer])=>workCard(text,answer)).join('')+'</div></div>'}
function classify(){return '<div class="math-grid">'+d.sums.map(([a,b])=>'<div class="math-task" data-class="'+(a+b===10?'igual':'menor')+'"><div class="math-task-label">'+a+' + '+b+'</div><div class="math-tools"><button class="math-btn cls" data-choice="igual">🟠 Igual a 10</button><button class="math-btn cls" data-choice="menor">🔵 Menor que 10</button></div><div class="math-msg"></div></div>').join('')+'</div>'}
function families(xs){return '<div class="math-grid">'+xs.map(([a,b])=>'<div class="math-task"><div class="visual-board">'+r(a)+r(b)+'</div><div class="math-question">'+workCard(a+' + '+b+' = ___',a+b)+workCard((a+b)+' − '+a+' = ___',b)+workCard((a+b)+' − '+b+' = ___',a)+'</div></div>').join('')+'</div>'}
const blocks={
40:{construct:'Construye con regletas el 8, el 9 y el 10. Busca sus parejas.',get complete(){return gridPairs([8,9,10])},observe:'En el 8 hay cuatro parejas sin repetir; en el 9, cuatro; en el 10, cinco. ¿Qué pasa cuando intercambias las partes?'},
41:{construct:'Forma cantidades con monedas y billetes. Agrupa el dinero de cada saco.',get complete(){return sacks(d.sacks.slice(0,4))},observe:'Cinco euros pueden obtenerse con varias combinaciones. ¿Cambia el valor al cambiar las monedas?'},
42:{construct:'Representa cada suma con dos regletas. Después resuélvela.',get complete(){return workSums(d.sums)},observe:'En 9 + 1 y 5 + 5 obtenemos 10. ¿Cómo son las partes de cada suma?'},
43:{construct:'Construye las sumas con regletas y decide si llegan a 10.',get complete(){return classify()},observe:'Cuando el total es 10 podemos encontrar una pareja complementaria; si es menor, falta una parte hasta 10.'},
44:{construct:'Escucha la suma, calcula de cabeza y comprueba con regletas.',get complete(){return sacks(d.sacks)},observe:'Podemos contar el dinero empezando por el billete de mayor valor.'},
45:{construct:'Construye los árboles de suma del libro con dos regletas.',get complete(){return workSums(d.sums)},observe:'En las sumas del árbol, cambiar el orden de las partes no cambia el total.'},
46:{construct:'Forma las parejas del 2 al 7 con regletas y escribe las que faltan.',get complete(){return gridPairs(d.nums)},observe:'Un número se puede descomponer de varias formas sin alterar su valor.'},
47:{construct:'Construye el 8, el 9 y el 10 y busca todas sus parejas.',get complete(){return gridPairs(d.nums)},observe:'Al aumentar el total aparecen nuevas parejas numéricas.'},
48:{construct:'Recuerda las parejas de 6, 7, 8, 9 y 10. Usa regletas si hace falta.',get complete(){return gridPairs(d.nums)},observe:'Utiliza una pareja conocida para encontrar la siguiente.'},
49:{construct:'Representa el número antes de memorizar sus parejas.',get complete(){return gridPairs(d.nums,true)},observe:'Memorizar no significa adivinar: debes poder justificar la pareja con material o un dibujo.'},
50:{construct:'Forma con regletas una suma. Retira una parte y observa qué queda.',get complete(){return families(d.families)},observe:'Una suma y dos restas comparten el mismo total y las mismas partes.'},
51:{construct:'Construye cada familia de operaciones antes de calcular.',get complete(){return families(d.families)},observe:'Puedes comprobar una resta sumando las dos partes.'}
};
function buildRods(){return '<div class="math-rods" id="rodArea"></div><div class="math-tools">'+Array.from({length:10},(_,i)=>'<button class="math-btn" data-rod="'+(i+1)+'">'+(i+1)+'</button>').join('')+'</div><div class="math-tools"><button class="math-btn" id="undoRod">↶ Retirar</button><button class="math-btn" id="clearRod">Limpiar</button><button class="math-btn primary" id="sumRod">Comprobar el total</button></div>'}
function buildFirst(){return '<div class="math-columns"><div class="card"><div class="prompt">'+blocks[p].construct+'</div>'+buildRods()+'<div class="math-msg" id="rodFeedback"></div></div><div class="side"><div class="card"><div class="prompt">Palabra matemática</div><div class="big" style="font-size:1.55rem">'+esc(d.word)+'</div><div class="sub">'+esc(d.def)+'</div></div><div class="rule">Construye → representa → explica → comprueba antes de responder.</div><div class="card"><strong>Objetivo de la ficha</strong><p>'+esc(d.goal)+'</p></div></div></div>'}
function buildCompleto(){return '<div class="prompt">'+esc(d.intro)+'</div>'+blocks[p].complete+'<div class="math-tools"><button class="math-btn primary" id="checkComplete">✓ Comprobar respuestas</button><button class="math-btn" id="resetComplete">↻ Reiniciar</button></div><div class="math-msg" id="mathMessage" role="status"></div>'}
function buildPienso(){let n=d.nums?d.nums[0]:10;return '<div class="math-columns"><div class="card"><div class="prompt">Piensa primero, explica tu estrategia y descubre el resultado.</div><div class="big" id="oralQuestion">'+n+' = 1 + ?</div><div class="math-tools"><button class="math-btn primary" id="oralReveal">Mostrar respuesta</button><button class="math-btn" id="oralNext">Otro desafío</button><button class="math-btn" id="oralSpeak">🔊 Escuchar</button></div><div id="oralExplain" class="math-msg"></div></div><div class="side"><div class="card"><div class="prompt">Ayuda</div><p>Usa los dedos o las regletas solo después de formular una primera hipótesis.</p></div><div class="rule">Explica el procedimiento, no solamente el resultado.</div></div></div>'}
function buildCalculo(){let body=d.kind==='family'?families(d.families):d.kind==='classify'?classify():d.sums?workSums(d.sums):d.sacks?sacks(d.sacks):gridPairs(d.nums||[8,9,10],true);return body+'<div class="math-tools"><button class="math-btn primary" data-check-step="4">✓ Comprobar respuestas</button><button class="math-btn" data-reset-step="4">↻ Limpiar</button></div><div class="math-msg" data-feedback-step="4"></div>'}
function buildObserve(){let detail='';
if(p===40)detail='<div class="math-grid">'+d.bricks.map(([n,a,b])=>'<div class="math-task">'+brick(n,a,null)+workCard(n+' = '+a+' + ___',b)+'</div>').join('')+'</div>';
else if(p===41)detail=diagram41();
else if(p===43)detail=tree43();
else if(p===45)detail='<p>Ordena del 1 al 10:</p><div class="math-tools"><button class="math-btn" id="asc">Menor → mayor</button><button class="math-btn" id="desc">Mayor → menor</button></div><div class="math-order" id="orderButtons"></div><div id="orderChosen" class="math-line"></div><div id="orderInfo" class="math-msg"></div>';
else if(p===44)detail='<p>82 · Escucha y señala el resultado:</p><div class="math-tools"><button class="math-btn primary" id="mentalHear">🔊 Escuchar número</button><button class="math-btn" id="mentalNext">Otro número</button></div><div class="math-grid">'+[10,7,9,6,5,4,3].map(n=>'<button class="math-btn math-choice" data-mental="'+n+'">'+n+'</button>').join('')+'</div><div id="mentalInfo" class="math-msg"></div>';
else detail='<div class="visual-board">'+r(2)+r(1)+'<span style="font-size:32px">=</span>'+r(3)+'</div><p>¿Qué permanece y qué cambia al intercambiar o retirar una parte?</p>';
return '<div class="rule">'+esc(blocks[p].observe)+'</div>'+detail+'<div class="math-tools"><button class="math-btn primary" data-check-step="5">✓ Comprobar</button><button class="math-btn" data-reset-step="5">↻ Limpiar</button></div><div class="math-msg" data-feedback-step="5"></div>'}

const problemData={
40:{text:'Hay 10 bloques en una construcción. Cinco están colocados. ¿Cuántos faltan?',total:10,known:5,answer:5,op:'sub',expr:'10-5',unit:'bloques'},
41:{text:'En un saco hay un billete de 5 € y dos monedas de 1 €. ¿Cuánto dinero hay?',total:7,known:5,answer:7,op:'sum',expr:'5+1+1',unit:'euros'},
42:{text:'Hay 10 lápices en un estuche. Cogemos 7. ¿Cuántos quedan?',total:10,known:7,answer:3,op:'sub',expr:'10-7',unit:'lápices'},
43:{text:'Diez fichas forman una colección. Separamos 6. ¿Cuántas quedan?',total:10,known:6,answer:4,op:'sub',expr:'10-6',unit:'fichas'},
44:{text:'En un saco hay un billete de 5 € y una moneda de 2 €. ¿Cuánto dinero hay en total?',total:7,known:5,answer:7,op:'sum',expr:'5+2',unit:'euros'},
45:{text:'En una fila hay 6 niños. Llegan 3 niños más. ¿Cuántos hay ahora?',total:9,known:6,answer:9,op:'sum',expr:'6+3',unit:'niños'},
46:{text:'Tenemos 7 regletas pequeñas. Utilizamos 4. ¿Cuántas quedan?',total:7,known:4,answer:3,op:'sub',expr:'7-4',unit:'regletas'},
47:{text:'Formamos el 9 con una regleta de 5. ¿Cuánto falta hasta 9?',total:9,known:5,answer:4,op:'sub',expr:'9-5',unit:'unidades'},
48:{text:'Queremos completar 10 fichas. Ya tenemos 8. ¿Cuántas faltan?',total:10,known:8,answer:2,op:'sub',expr:'10-8',unit:'fichas'},
49:{text:'Para llegar a 10 tengo 6. ¿Qué complemento necesito?',total:10,known:6,answer:4,op:'sub',expr:'10-6',unit:'unidades'},
50:{text:'Hay 8 fichas. Retiramos 3. ¿Cuántas quedan? Escribe también una suma que lo compruebe.',total:8,known:3,answer:5,op:'sub',expr:'8-3',unit:'fichas'},
51:{text:'Hay 9 piezas. Quitamos 4. ¿Cuántas quedan? Comprueba con la suma relacionada.',total:9,known:4,answer:5,op:'sub',expr:'9-4',unit:'piezas'}
};
function buildProblem(){
 const x=problemData[p];const isSum=x.op==='sum';const part=isSum?x.total-x.known:x.answer;
 const choices=[x.answer,(x.answer+1)%11,(x.answer+2)%11].sort((a,b)=>a-b);
 return '<div class="book-problem" id="printableProblem"><h2 class="book-heading">Resolvemos un problema…</h2>'
 +'<p class="book-sub">Problema de práctica relacionado con la página '+p+'.</p>'
 +'<p class="problem-text">'+x.text+'</p>'
 +'<div class="book-layout"><div class="book-schema"><strong>Total</strong><div class="book-top">'+x.total+'</div><div class="book-stems"></div><div class="book-bottom"><div class="book-part"><div class="book-part-box">'+x.known+'</div><small>Parte conocida</small></div><div class="book-part"><div class="book-part-box">'+(isSum?part:'?')+'</div><small>Otra parte</small></div></div></div>'
 +'<div class="book-side"><div class="book-label">1. Elijo la operación</div>'
 +'<label class="book-option add"><input name="operation" value="sum" type="radio"> Suma</label>'
 +'<label class="book-option sub"><input name="operation" value="sub" type="radio"> Resta</label>'
 +'<div class="book-label">2. Escribo la operación</div><input class="book-operation" id="bookOperation" placeholder="Ej.: 10 − 7 = 3" aria-label="Escribe una operación con su resultado">'
 +'<div class="book-label">3. Elijo el resultado</div><div class="answer-row" id="problemAnswers">'+choices.map(n=>'<button type="button" class="choice" data-problem-answer="'+n+'">'+n+'</button>').join('')+'</div>'
 +'</div></div><div class="book-label" style="text-align:left;margin-top:12px">4. Escribo la respuesta completa</div>'
 +'<textarea class="book-answer" id="bookAnswer" aria-label="Escribe la respuesta en una oración"></textarea>'
 +'<div class="book-feedback" id="bookFeedback" role="status" aria-live="polite"></div>'
 +'<div class="book-actions"><button type="button" id="bookHelp">🧩 Ayuda con regletas</button><button type="button" id="bookCheck">✓ Comprobar</button><button type="button" id="bookReset">↻ Limpiar</button><button type="button" id="bookPrint">🖨 Imprimir problema</button></div>'
 +'<div id="bookHelpText" class="notice" style="display:none"></div></div>'
}
function buildSheet(){
const image='../assets/paginas-originales/pagina-'+p+'.webp';
const pdf='../assets/paginas-originales/pagina-'+p+'.pdf';
return '<div class="sheet-stage"><div class="viewer"><div class="sheet-layer" id="sheetLayer">'
+'<div class="math-sheet-view math-single-sheet" id="mathSheet"><img id="originalPageImage" class="oaoa-original-single-page" src="'+image+'" alt="Página original '+p+' del libro OAOA, una sola hoja" loading="eager">'
+'<canvas id="annot" aria-label="Anotación digital sobre la ficha individual"></canvas></div></div></div>'
+'<aside class="tools"><h3>Ficha original · Página '+p+'</h3>'
+'<div class="notice">Aquí se muestra <strong>únicamente la página '+p+'</strong> del libro OAOA. Puedes señalar y escribir sobre la imagen con las herramientas de pizarra.</div>'
+'<div class="tool-grid"><button class="toolbtn active" data-tool="navigate">↕ Navegar</button><button class="toolbtn" data-tool="pen">✏️ Lápiz</button><button class="toolbtn" data-tool="highlight">🖍️ Resaltar</button><button class="toolbtn" data-tool="check">✓ Marca</button><button class="toolbtn" data-tool="eraser">⌫ Goma</button><button class="toolbtn" id="undoAnnot">↶ Deshacer</button><button class="toolbtn" id="clearAnnot">🧹 Limpiar</button></div>'
+'<a class="control" href="'+pdf+'" target="_blank" rel="noopener">📄 Abrir PDF de esta página (1 hoja)</a>'
+'<a class="control" href="'+pdf+'" download="OAOA_pagina_'+p+'.pdf">⬇ Descargar solo la página '+p+'</a>'
+'<p class="sub" id="sheetStatus">Original del libro · una página · formato A4.</p>'
+'</aside></div>';
}
function printExercises(){if(d.kind==='family')return d.families.map(([a,b])=>a+' + '+b+' = ____　 '+(a+b)+' − '+a+' = ____　 '+(a+b)+' − '+b+' = ____');
if(d.kind==='money'||d.kind==='moneymental')return d.sacks.slice(0,5).map(x=>x.join(' € + ')+' € = ____ €');
if(d.sums)return d.sums.map(x=>x.join(' + ')+' = ____');
return (d.nums||[8,9,10]).flatMap(n=>pairs(n).slice(0,2).map(([a,b])=>n+' = '+a+' + ____'))}
function buildPrint(){const ex=printExercises();return '<div id="richPrintHost"></div><div style="display:none" aria-hidden="true"><div class="card" style="margin:5px 0 12px;background:#fff9e3;border-color:#e6be65"><strong>📄 Imprimibles · Página '+p+'</strong><p>Elige refuerzo, tarea o ampliación. Puedes cambiar las cantidades de práctica sin modificar los ejercicios de la página original.</p><div class="math-tools noprint"><button class="math-btn" data-mode="refuerzo">Refuerzo</button><button class="math-btn" data-mode="tarea">Tarea</button><button class="math-btn" data-mode="ampliacion">Ampliación</button><button class="math-btn" id="varyPrint">🔀 Cambiar cantidades</button><button class="math-btn primary" id="printNow">🖨 Imprimir / PDF</button></div></div><div class="math-paper" id="paper"><h2>Matemáticas OAOA · Página '+p+'</h2><p>Nombre: __________________________ Fecha: ____________</p><p><strong>'+esc(d.title)+'</strong> · <span id="paperMode">Tarea</span></p><hr><h3>1. Construyo, calculo y explico</h3><div id="paperExercises">'+ex.map(t=>'<div class="paper-line">'+esc(t)+'</div>').join('')+'</div><h3>2. Represento</h3><p>Dibuja regletas, puntos, billetes o un diagrama que explique una operación.</p><div class="paper-line"></div><div class="paper-line"></div><h3>3. Explico mi estrategia</h3><p>He resuelto el ejercicio porque __________________________________</p><div class="paper-line"></div></div></div>'}
const help='<div class="teacher-item"><strong>Referencia del libro</strong>'+esc(d.intro)+'</div><div class="teacher-item"><strong>Objetivo</strong>'+esc(d.goal)+'</div><div class="teacher-item"><strong>Secuencia</strong>Manipulación con regletas → representación → explicación oral → cálculo → aplicación.</div><div class="teacher-item"><strong>Vocabulario</strong>'+esc(d.word)+': '+esc(d.def)+'</div><div class="teacher-item"><strong>Comprobación</strong>No dar el resultado antes de que el alumnado ensaye una estrategia. Verificar el total y sus partes.</div><div class="teacher-item"><strong>Evaluación</strong>Observar la representación, la autonomía y la justificación, no solo el resultado.</div><div class="teacher-item"><strong>Atención a la diversidad</strong>Permitir apoyo manipulativo, dictado oral y actividad imprimible graduada.</div><div class="teacher-item"><strong>Colores correctos</strong>2 rojo y 4 rosa, nunca violeta.</div>';
const body= '<div class="app"><header class="topbar"><div class="brand"><div class="icon">'+p+'</div><div><h1>Página '+p+' · '+esc(d.title)+'</h1><small>'+esc(d.intro)+'</small></div></div><div class="top-actions"><a class="control" href="../fichas/">← Menú de fichas</a><a class="control" href="../recursos/tabla-del-10/" target="_blank">🔴🔵 Marco de diez</a><button class="control" id="teacherBtn">👩‍🏫 Ayuda docente</button><button class="control" id="soundBtn">🔊 Sonido</button></div></header><nav class="tabs-wrap"><div class="tabs">'+['Construyo','Completo','Pienso y digo','Calculo','¿Qué observas?','Problema','Ver la ficha','Imprimibles'].map((x,i)=>'<button class="tab '+(i===0?'active':'')+'" data-step="'+(i+1)+'">'+(i+1)+' · '+x+'</button>').join('')+'</div></nav><main class="main"><div class="badge">P'+p+' · OAOA</div>'+
[buildFirst(),buildCompleto(),buildPienso(),buildCalculo(),buildObserve(),buildProblem(),buildSheet(),buildPrint()].map((x,i)=>'<section class="step '+(i===0?'active':'')+'" data-step="'+(i+1)+'"><div class="head"><div class="title">'+(i+1)+'. '+['Construyo','Completo','Pienso y digo','Calculo','¿Qué observas?','Problema','Ver la ficha','Imprimibles'][i]+'</div></div>'+x+'</section>').join('')+
'</main></div><div class="teacher-modal" id="teacherModal"><div class="teacher-box"><div class="head"><h2>👩‍🏫 Ayuda docente · Página '+p+'</h2><button class="action" id="closeTeacher">Cerrar</button></div><div class="teacher-grid">'+help+'</div></div></div>';
$('#app').innerHTML=body;
function go(n){current=n;$$('.step').forEach(e=>e.classList.toggle('active',+e.dataset.step===n));$$('.tab').forEach(e=>{e.classList.toggle('active',+e.dataset.step===n);if(+e.dataset.step<n)e.classList.add('done')});location.hash='step'+n;if(n===7)setTimeout(sizeCanvas,130);if(n===8)generatePrint();window.scrollTo(0,0)}
$$('.tab').forEach(e=>e.onclick=()=>go(+e.dataset.step));$('#soundBtn').onclick=()=>{sound=!sound;$('#soundBtn').textContent=sound?'🔊 Sonido':'🔇 Sonido'};
$('#teacherBtn').onclick=()=>$('#teacherModal').classList.add('open');$('#closeTeacher').onclick=()=>$('#teacherModal').classList.remove('open');
function repaintRods(){$('#rodArea').innerHTML=selectedRods.length?selectedRods.map(r).join(''):'<span class="sub">Selecciona regletas para formar un total.</span>'}
$$('[data-rod]').forEach(b=>b.onclick=()=>{selectedRods.push(+b.dataset.rod);if(selectedRods.length>8)selectedRods.shift();repaintRods()});$('#undoRod').onclick=()=>{selectedRods.pop();repaintRods()};$('#clearRod').onclick=()=>{selectedRods=[];repaintRods();$('#rodFeedback').textContent=''};$('#sumRod').onclick=()=>{const t=selectedRods.reduce((a,b)=>a+b,0);$('#rodFeedback').textContent=t?'El total de tus regletas es '+t+'. ¿Puedes representarlo de otra manera?':'Coloca primero alguna regleta.';tone(t>0)};repaintRods();
function check(scope){
let cnt=0,ok=0;
scope.querySelectorAll('input[data-answer]').forEach(e=>{
 if(!e.value.trim())return;
 cnt++;const good=Number(e.value)===Number(e.dataset.answer);ok+=good?1:0;
 e.closest('.math-task').classList.toggle('correct',good);
 e.closest('.math-task').classList.toggle('incorrect',!good);
});
scope.querySelectorAll('[data-class]').forEach(card=>{
 if(!card.dataset.selected)return;
 cnt++;let good=card.dataset.selected===card.dataset.class;ok+=good?1:0;
 card.classList.toggle('correct',good);card.classList.toggle('incorrect',!good);
});
return [ok,cnt]
}
function resetAnswers(scope){
scope.querySelectorAll('input[data-answer]').forEach(e=>e.value='');
scope.querySelectorAll('.math-task').forEach(e=>e.classList.remove('correct','incorrect'));
scope.querySelectorAll('[data-class]').forEach(e=>{
 e.dataset.selected='';
 const feedback=e.querySelector('.math-msg');if(feedback)feedback.textContent='';
 e.querySelectorAll('.cls').forEach(b=>b.classList.remove('picked'));
})
}
$('#checkComplete').onclick=()=>{
 const [ok,n]=check($('.step[data-step="2"]'));
 message(n?'Has acertado '+ok+' de '+n+' respuestas. Explica una de ellas.':'Resuelve una actividad antes de comprobar.',n>0&&n===ok)
};
$('#resetComplete').onclick=()=>{resetAnswers($('.step[data-step="2"]'));$('#mathMessage').textContent=''};
$$('[data-check-step]').forEach(b=>b.onclick=()=>{
 const n=b.dataset.checkStep,el=$('.step[data-step="'+n+'"]'),[good,total]=check(el),f=$('[data-feedback-step="'+n+'"]');
 f.textContent=total?'Respuestas correctas: '+good+' de '+total+'.':'Completa una actividad antes de comprobar.';
 f.className='math-msg '+(total&&good===total?'feedback ok':'feedback err');tone(total>0&&good===total)
});
$$('[data-reset-step]').forEach(b=>b.onclick=()=>{
 let n=b.dataset.resetStep;
 resetAnswers($('.step[data-step="'+n+'"]'));
 $('[data-feedback-step="'+n+'"]').textContent=''
});
$$('.cls').forEach(b=>b.onclick=()=>{
 const card=b.closest('[data-class]');card.dataset.selected=b.dataset.choice;
 card.querySelectorAll('.cls').forEach(x=>x.classList.toggle('picked',x===b));
 const good=card.dataset.class===b.dataset.choice;
 card.querySelector('.math-msg').textContent=good?'✓ ¡Correcto!':'Revisa el resultado de la suma.';
 card.querySelector('.math-msg').className='math-msg '+(good?'feedback ok':'feedback err');
 tone(good)
});
function oral(){let t=d.nums?d.nums[pairIndex%d.nums.length]:d.families?d.families[pairIndex%d.families.length].reduce((a,b)=>a+b,0):10;let a=Math.min(t-1,(pairIndex%Math.max(1,t-1))+1);$('#oralQuestion').textContent=t+' = '+a+' + ?';$('#oralQuestion').dataset.solution=t-a;$('#oralExplain').textContent=''}$('#oralReveal').onclick=()=>{let x=$('#oralQuestion');x.textContent=x.textContent.replace('?',x.dataset.solution);$('#oralExplain').textContent='Explica cómo has encontrado el complemento.';tone(true)};$('#oralNext').onclick=()=>{pairIndex++;oral()};$('#oralSpeak').onclick=()=>say($('#oralQuestion').textContent.replace('?', 'qué número'));oral();
if($('#mentalHear')){function hear(){let v=d.mental[mentalIndex%d.mental.length];$('#mentalHear').dataset.number=v;const spoken={10:'cinco más cinco',7:'cuatro más tres',9:'seis más tres',6:'cuatro más dos',5:'dos más tres',4:'uno más tres',3:'uno más dos'};say('¿Cuánto es '+spoken[v]+'?')}$('#mentalHear').onclick=hear;$('#mentalNext').onclick=()=>{mentalIndex++;hear()};$$('[data-mental]').forEach(b=>b.onclick=()=>{let v=Number($('#mentalHear').dataset.number||d.mental[mentalIndex%d.mental.length]),good=Number(b.dataset.mental)===v;$('#mentalInfo').textContent=good?'✓ Correcto.':'Prueba otra vez.';tone(good)});$('#mentalHear').dataset.number=d.mental[0]}
if($('#orderButtons')){let sequence=[],descending=false;function orderDraw(){$('#orderButtons').innerHTML=[7,2,9,4,1,6,10,3,8,5].map(n=>'<button class="math-btn" data-num="'+n+'" '+(sequence.includes(n)?'disabled':'')+'>'+n+'</button>').join('');$$('[data-num]').forEach(b=>b.onclick=()=>{const n=Number(b.dataset.num),expect=descending?10-sequence.length:sequence.length+1;if(n!==expect){$('#orderInfo').textContent='Ese número no sigue el orden. Busca '+expect+'.';tone(false);return}sequence.push(n);$('#orderChosen').textContent=sequence.join(' · ');$('#orderInfo').textContent=sequence.length===10?'✓ ¡Orden completo!':'✓ Sigue con el siguiente.';tone(true);orderDraw()})}$('#asc').onclick=()=>{descending=false;sequence=[];$('#orderChosen').textContent='';orderDraw()};$('#desc').onclick=()=>{descending=true;sequence=[];$('#orderChosen').textContent='';orderDraw()};orderDraw()}

let selectedProblemAnswer=null;
$$('[data-problem-answer]').forEach(button=>button.onclick=()=>{
 selectedProblemAnswer=Number(button.dataset.problemAnswer);
 $$('[data-problem-answer]').forEach(x=>x.classList.toggle('good',x===button));
});
$('#bookHelp').onclick=()=>{
 const x=problemData[p],el=$('#bookHelpText');
 el.style.display=el.style.display==='none'?'block':'none';
 el.innerHTML='Representa el total con regletas o dibujos. '+(x.op==='sum'?'Junta las partes y calcula el total.':'Retira la parte conocida y comprueba cuánto queda.')+
 '<div class="workrow" style="margin-top:9px">'+r(x.total)+'</div><p>El total es '+x.total+'. Una de las partes es '+x.known+'.</p>';
};
function normalizedOperation(value){return String(value||'').replace(/[−–—]/g,'-').replace(/×/g,'*').replace(/\s/g,'').replace(/€/g,'').toLowerCase()}
function checkProblemOperation(value,x){
 const cleaned=normalizedOperation(value);
 if(!/^\d+(?:[+\-]\d+)+(?:=\d+)?$/.test(cleaned))return false;
 const sections=cleaned.split('=');
 if(sections.length>2)return false;
 const tokens=sections[0].match(/\d+|[+\-]/g);
 if(!tokens||tokens.length<3||tokens.length%2===0)return false;
 const values=[],operators=[];
 tokens.forEach((v,i)=>{if(i%2===0)values.push(Number(v));else operators.push(v)});
 const sign=x.op==='sum'?'+':'-';
 if(operators.some(op=>op!==sign))return false;
 let result=values[0];
 for(let i=1;i<values.length;i++)result=sign==='+'?result+values[i]:result-values[i];
 if(result!==x.answer||(sections.length===2&&Number(sections[1])!==x.answer))return false;
 if(x.op==='sub')return values.length===2&&values[0]===x.total&&values[1]===x.known;
 return values.includes(x.known)&&values.reduce((a,b)=>a+b,0)===x.total;
}
$('#bookCheck').onclick=()=>{
 const x=problemData[p],picked=$('input[name="operation"]:checked')?.value;
 const operation=$('#bookOperation').value,answer=$('#bookAnswer').value.trim();
 const validKind=picked===x.op;
 const validOperation=checkProblemOperation(operation,x);
 const validSelected=selectedProblemAnswer===x.answer;
 const validSentence=new RegExp('(^|\\D)'+x.answer+'(\\D|$)').test(answer) && answer.length>=8;
 const issues=[];
 if(!validKind)issues.push('elige la operación adecuada');
 if(!validOperation)issues.push('comprueba la operación y el resultado');
 if(!validSelected)issues.push('elige el número correcto');
 if(!validSentence)issues.push('escribe una oración completa con el resultado');
 const ok=!issues.length;
 $('#bookFeedback').textContent=ok?'✓ ¡Muy bien! '+x.answer+' '+x.unit+'. Explica cómo lo has comprobado.':'Revisa: '+issues.join('; ')+'.';
 $('#bookFeedback').className='book-feedback '+(ok?'feedback ok':'feedback err');
 tone(ok);
};
$('#bookReset').onclick=()=>{
 selectedProblemAnswer=null;
 $('#bookOperation').value='';$('#bookAnswer').value='';
 $$('input[name="operation"]').forEach(x=>x.checked=false);
 $$('[data-problem-answer]').forEach(x=>x.classList.remove('good','bad'));
 $('#bookFeedback').textContent='';$('#bookFeedback').className='book-feedback';
 $('#bookHelpText').style.display='none';
};
$('#bookPrint').onclick=()=>{document.body.classList.add('printing-problem');try{window.print()}finally{const reset=()=>document.body.classList.remove('printing-problem');window.addEventListener('afterprint',reset,{once:true});setTimeout(reset,1000)}};
let canvas=$('#annot'),ctx=canvas.getContext('2d');
$('#originalPageImage').addEventListener('load',()=>{if(current===7)sizeCanvas()});$('#originalPageImage').addEventListener('error',()=>{$('#sheetStatus').textContent='La imagen individual todavía no se ha publicado correctamente. Comprueba el recurso en GitHub.'});
function sizeCanvas(){let x=$('#mathSheet').getBoundingClientRect();const dpr=window.devicePixelRatio||1;canvas.width=Math.max(1,Math.floor(x.width*dpr));canvas.height=Math.max(1,Math.floor(x.height*dpr));draw()}
function draw(){ctx.clearRect(0,0,canvas.width,canvas.height);for(let pa of paths){ctx.beginPath();ctx.strokeStyle=pa.color;ctx.lineWidth=pa.width*(window.devicePixelRatio||1);ctx.lineCap='round';ctx.lineJoin='round';pa.points.forEach(([x,y],i)=>{if(i)ctx.lineTo(x*canvas.width,y*canvas.height);else ctx.moveTo(x*canvas.width,y*canvas.height)});ctx.stroke()}}
function pt(e){let z=canvas.getBoundingClientRect();return [(e.clientX-z.left)/z.width,(e.clientY-z.top)/z.height]}
canvas.addEventListener('pointerdown',e=>{if(drawMode==='navigate')return;e.preventDefault();canvas.setPointerCapture(e.pointerId);active={color:drawMode==='highlight'?'rgba(234,197,38,.68)':drawMode==='eraser'?'white':drawMode==='check'?'#308c57':'#17384e',width:drawMode==='highlight'?18:drawMode==='eraser'?30:3,points:[pt(e)]};paths.push(active);draw()});
canvas.addEventListener('pointermove',e=>{if(active){active.points.push(pt(e));draw()}});canvas.addEventListener('pointerup',()=>active=null);
$$('[data-tool]').forEach(b=>b.onclick=()=>{drawMode=b.dataset.tool;canvas.style.pointerEvents=drawMode==='navigate'?'none':'auto';$$('[data-tool]').forEach(c=>c.classList.toggle('active',c===b))});canvas.style.pointerEvents='none';$('#undoAnnot').onclick=()=>{paths.pop();draw()};$('#clearAnnot').onclick=()=>{paths=[];draw()};window.addEventListener('resize',()=>{if(current===7)sizeCanvas()});
$$('[data-mode]').forEach(b=>b.onclick=()=>{mode=b.dataset.mode;generatePrint()});$('#varyPrint').onclick=()=>{variant++;generatePrint()};$('#printNow').onclick=()=>window.print();
function generatePrint(){let titles={refuerzo:'Refuerzo',tarea:'Tarea',ampliacion:'Ampliación'};$('#paperMode').textContent=titles[mode];let arr=printExercises();if(mode==='refuerzo')arr=arr.slice(0,Math.max(3,Math.floor(arr.length/2)));if(mode==='ampliacion')arr=arr.concat(arr.slice(0,Math.min(3,arr.length)));if(variant%2){arr=arr.map(x=>x.replace(/(\d+) \+ (\d+)/,(z,a,b)=>b+' + '+a))}$('#paperExercises').innerHTML=arr.map(x=>'<div class="paper-line">'+esc(x)+'</div>').join('')}
generatePrint();sizeCanvas();
let h=location.hash.match(/step(\d+)/);if(h)go(Math.max(1,Math.min(8,Number(h[1]))));
})();