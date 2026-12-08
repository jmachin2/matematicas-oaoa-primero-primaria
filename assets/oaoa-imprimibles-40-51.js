(()=>{'use strict';
const p=Number(document.body.dataset.page),host=document.getElementById('richPrintHost');if(!host||p<40||p>51)return;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const names={40:'Parejas del 8, 9 y 10 · ladrillos',41:'Sacos de Paco · diagramas',42:'Sumas hasta 10 · estuche',43:'Clasifico sumas · árboles',44:'Cálculo mental · dinero',45:'Sumas en árbol · orden',46:'Parejas del 2 al 7',47:'Parejas del 8, 9 y 10',48:'Parejas del 6 al 10',49:'Reto final de descomposición',50:'Relaciones suma y resta',51:'Familias de operaciones'};
const nums={40:[8,9,10],41:[5,6,7,8,9,10],42:[5,7,8,9,10],43:[6,7,8,9,10],44:[3,4,5,6,7,8,9,10],45:[2,3,4,5,6,7,8,9,10],46:[2,3,4,5,6,7],47:[8,9,10],48:[6,7,8,9,10],49:[3,4,5,6,7,8,9,10],50:[3,4,5,6,7,8,9,10],51:[6,7,8,9,10]};
const colors={1:'#ffffff',2:'#e53d3d',3:'#7fc86c',4:'#ed9abc',5:'#f1d34d',6:'#3f8d52',7:'#262626',8:'#8b5a35',9:'#2d75b9',10:'#e68b2c'};
let type='ampliacion',version=1,canvas=null,downloads=0;
const labels={ampliacion:'Ampliación',refuerzo:'Refuerzo',tarea:'Tarea',tea:'TEA',pictogramas:'Pictogramas'};
host.innerHTML='<div class="math-tools noprint" style="margin:0"><a class="control" href="../editor-imprimibles/?pagina='+p+'" target="_blank" rel="noopener">✏️ Editor opcional</a><span class="sub">Cinco modalidades · Vista previa A4</span></div><div class="pdf-layout"><aside class="pdf-types"><h3>Elige</h3>'+Object.entries(labels).map(([k,v])=>'<button class="pdf-type '+(k===type?'selected':'')+'" data-rich-type="'+k+'">'+v+'</button>').join('')+'</aside><div class="pdf-panel"><div class="pdf-title" id="richPdfTitle">Ampliación · Página '+p+'</div><div class="pdf-preview" id="richPdfPreview"></div><div class="actions"><button class="action" id="richRegen">↻ Otra versión</button><button class="action primary" id="richDownload">⬇ Descargar PDF</button></div><p class="sub" style="margin-top:8px">Vista previa A4. Las cinco modalidades adaptan los ejercicios a distintos niveles de apoyo, manteniendo el contenido matemático.</p></div></div>';
const w=1240,h=1754;
function rect(g,x,y,w,h,fill='#fff',stroke='#c6d9e3',r=12,l=2){g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=fill;g.fill();g.strokeStyle=stroke;g.lineWidth=l;g.stroke()}
function text(g,s,x,y,size=25,bold=true,align='left',color='#17384e'){g.fillStyle=color;g.textAlign=align;g.textBaseline='alphabetic';g.font=(bold?'700 ':'400 ')+size+'px Arial';g.fillText(String(s),x,y)}
function line(g,x1,y1,x2,y2,c='#879dab',width=2){g.strokeStyle=c;g.lineWidth=width;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke()}
function wrap(g,s,x,y,maxW=1020,sz=26,dy=36){let words=String(s).split(' '),cur='',row=y;for(const word of words){let probe=cur?cur+' '+word:word;g.font='400 '+sz+'px Arial';if(g.measureText(probe).width>maxW&&cur){text(g,cur,x,row,sz,false);row+=dy;cur=word}else cur=probe}if(cur)text(g,cur,x,row,sz,false);return row}
function taskBox(g,y,label,height=265){rect(g,66,y,1108,height,'#fff','#c8dce7',15,3);text(g,label,95,y+48,30);return y+75}
function blank(g,x,y,w=90){rect(g,x,y,w,53,'#fff','#8faabc',7,2)}
function rod(g,n,x,y,u=39){let cw=n*u;rect(g,x,y,cw,44,colors[n],'#294b5d',5,2);text(g,n,x+cw/2,y+30,22,true,'center',n>=6&&n<=9?'#fff':'#17384e')}
function diagram(g,total,a,y=230){rect(g,550,y,130,67,'#eff8fd','#6c93aa',12,3);text(g,total,615,y+46,38,true,'center');line(g,615,y+67,440,y+142,'#6793ad',4);line(g,615,y+67,790,y+142,'#6793ad',4);rect(g,369,y+142,150,68);text(g,a,445,y+187,38,true,'center');blank(g,718,y+142,150)}
function euro(g,n,x,y){if(n===5){rect(g,x,y,124,70,'#d7f0dc','#6b9b75',10,3);text(g,'5 €',x+62,y+45,32,true,'center')}else{g.fillStyle=n===2?'#e7d0ac':'#f3d16b';g.strokeStyle='#b48b3a';g.lineWidth=4;g.beginPath();g.arc(x+37,y+37,36,0,Math.PI*2);g.fill();g.stroke();text(g,n+' €',x+37,y+48,27,true,'center')}}

const moneySacks={41:[[5,1,1],[5,5],[2,2,1],[2,2,5]],44:[[5,2],[5,1,1],[1,2],[2,2,2],[1,5],[5,1,2],[2,2,5],[5,5]]};
function moneyValues(index){let a=moneySacks[p]||moneySacks[41];return a[(index+version-1)%a.length]}
function moneyExpression(index){return moneyValues(index).map(n=>n+' €').join(' + ')}
function sack(g,index,x,y){let a=moneyValues(index);a.forEach((v,i)=>euro(g,v,x+i*137,y));return a.reduce((q,v)=>q+v,0)}
function ticket(g,a,b,x,y){rect(g,x,y,470,180,'#fafcfe','#c5dbe8',12);text(g,a+' + '+b+' =',x+45,y+78,40);blank(g,x+290,y+35,120);rod(g,a,x+34,y+112,22);rod(g,b,x+50+a*22,y+112,22)}
function selected(i){let arr=nums[p];return arr[(i+version-1)%arr.length]}
function rowPair(g,y,n,a){text(g,n+' = '+a+' +',165,y+43,36);blank(g,395,y,135);rod(g,a,630,y,24);rod(g,n-a,660+a*24,y,24)}
function operations(g,y,n,a){let b=n-a;text(g,a+' + '+b+' =',155,y+50,40);blank(g,445,y+3,100);text(g,n+' − '+a+' =',640,y+50,38);blank(g,950,y+3,100)}
function drawing(g){g.fillStyle='#fffefa';g.fillRect(0,0,w,h);text(g,(type==='tea'?'FICHA ESTRUCTURADA':labels[type].toUpperCase())+' · OAOA',620,74,37,true,'center');text(g,'PÁGINA '+p+' · '+names[p].toUpperCase(),620,122,25,true,'center','#546d7e');text(g,'Nombre:',70,183,25);line(g,172,189,550,189);text(g,'Fecha:',750,183,25);line(g,841,189,1140,189);text(g,'Versión '+version,1100,222,19,true,'right','#60798a');}
function createSheet(){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');drawing(g);
 const number=selected(0),a=Math.max(1,Math.floor(number/2)),b=number-a,kind=([41,44].includes(p)?'money':[50,51].includes(p)?'family':[42,43,45].includes(p)?'mixed':'pairs');
 if(type==='tea'){
  ['MIRA','CONSTRUYE','COMPLETA','REVISA'].forEach((word,i)=>{rect(g,74+i*289,252,268,80,'#fff7c8','#a7a06a',12,3);text(g,(i+1)+'. '+word,208+i*289,305,26,true,'center')});
  taskBox(g,380,'1. MIRA EL MODELO.',290);
  if(kind==='money'){sack(g,0,180,505);text(g,'TOTAL = ____ €',735,562,33,true)}
  else{rod(g,number,300,484,48);rod(g,a,280,567,42);rod(g,b,300+a*42,567,42);text(g,number+' = '+a+' + '+b,840,570,37,true,'center')}
  taskBox(g,708,'2. COMPLETA UNA SOLA ACTIVIDAD.',295);text(g,kind==='money'?moneyExpression(0)+' =':kind==='family'?number+' − '+a+' =':number+' = '+a+' +',300,859,44);blank(g,780,810,150);
  taskBox(g,1043,'3. DIBUJA O COLOCA LAS PARTES.',250);rect(g,125,1124,990,115,'#f7fbfd','#bdd6e2',8);
  taskBox(g,1340,'4. REVISA TU TRABAJO.',250);['He mirado el modelo.','He completado la actividad.','He comprobado mi respuesta.'].forEach((q,i)=>{rect(g,160,1409+i*58,33,33);text(g,q,222,1436+i*58,26,false)});
 }else if(type==='pictogramas'){
  const steps=[['👁','MIRA'],['➕','JUNTA'],['✎','ESCRIBE'],['✓','REVISA']];
  steps.forEach(([sym,name],i)=>{rect(g,75+i*290,252,260,150,'#fff','#9bb9cb',15,3);text(g,sym,205+i*290,334,62,true,'center');text(g,name,205+i*290,376,25,true,'center')});
  taskBox(g,442,'1. MIRA LA CANTIDAD.',340);kind==='money'?sack(g,0,210,565):rod(g,number,300,560,55);
  taskBox(g,812,'2. JUNTA LAS PARTES.',340);kind==='money'?sack(g,0,210,928): (rod(g,a,250,924,41),rod(g,b,250+a*41+10,924,41));
  taskBox(g,1182,'3. ESCRIBE Y REVISA.',340);text(g,kind==='money'?moneyExpression(0)+' =':number+' = '+a+' +',240,1345,42);blank(g,680,1300,150);text(g,'☐ He comprobado mi respuesta.',250,1465,28);
 }else if(type==='refuerzo'){
  taskBox(g,250,'1. COMPLETA CON AYUDA DE LAS REGLETAS.',470);
  for(let i=0;i<3;i++){let n=selected(i),aa=Math.max(1,Math.floor(n/2));rowPair(g,338+i*112,n,aa)}
  taskBox(g,757,'2. OBSERVA Y COMPLETA.',345);if(kind==='money'){sack(g,0,140,852);text(g,'TOTAL =',740,904,30);blank(g,940,850,125)}else diagram(g,number,a,842);
  taskBox(g,1140,'3. DIBUJA OTRA FORMA DE REPRESENTARLO.',365);rect(g,110,1235,1020,204,'#fbfeff','#c6dce7');
 }else if(type==='tarea'){
  taskBox(g,251,'1. EN CASA: REPRESENTA UNA CANTIDAD CON OBJETOS.',430);text(g,'Cantidad: '+number,110,346,32);rect(g,115,390,1010,230,'#f9fcff','#c4d6e0');
  taskBox(g,716,'2. ESCRIBE UNA OPERACIÓN.',270);text(g,kind==='family'?number+' − '+a+' = ___':kind==='money'?moneyExpression(0)+' = ___ €':number+' = ___ + ___',330,890,42);
  taskBox(g,1021,'3. BUSCA OTRA FORMA Y DIBÚJALA.',400);rect(g,115,1125,1010,225,'#f9fcff','#c4d6e0');
  taskBox(g,1451,'4. EXPLICA TU ESTRATEGIA.',190);line(g,120,1553,1100,1553);line(g,120,1606,1100,1606);
 }else{
  taskBox(g,249,'1. RESUELVE Y REPRESENTA.',610);
  for(let i=0;i<4;i++){let n=selected(i),aa=Math.max(1,Math.floor(n/2));if(kind==='family')operations(g,332+i*121,n,aa);else if(kind==='money'){sack(g,i,115,316+i*118);text(g,'=',720,361+i*118,36);blank(g,800,321+i*118,120)}else rowPair(g,328+i*125,n,aa)}
  taskBox(g,903,'2. BUSCA OTRA ESTRATEGIA.',315);wrap(g,'¿Cómo puedes saber el resultado sin empezar a contar desde uno?',115,994,930,31,42);line(g,125,1080,1100,1080);line(g,125,1140,1100,1140);
  taskBox(g,1250,'3. RETO DE AMPLIACIÓN.',330);if(kind==='family')text(g,'Escribe una suma y dos restas relacionadas.',125,1360,29);else text(g,'Construye una pareja distinta y explica cómo lo sabes.',125,1360,29);rect(g,125,1390,980,110,'#f9fcff','#c5d8e2');
  if(p===40){text(g,'Ladrillos: completa los huecos de los totales.',135,1450,27);rect(g,740,1430,105,64);text(g,'10',793,1471,29,true,'center');rect(g,680,1494,105,54);rect(g,790,1494,105,54);text(g,'7',732,1530,30,true,'center')}
  if(p===42)text(g,'Estuche: 10 lápices; cogemos 7. ¿Cuántos quedan?',135,1470,27);
  if(p===43)text(g,'Clasifica: 8 + 2 es igual a 10, 5 + 3 es menor.',135,1470,25);
  if(p===45)text(g,'Ordena: 1, __, 3, __, 5, __, 7, __, 9, __',135,1470,27);
  if(p===41)text(g,'Dibuja un diagrama que tenga total 10.',135,1470,27);
  if(p===44)text(g,'Calcula mentalmente y señala: 10, 7, 9, 6, 5, 4, 3.',135,1470,25);

 }
 text(g,'Matemáticas OAOA · CEIP Camino Largo · 1.º de Primaria',620,1717,20,true,'center','#60798a');return c}
function render(){canvas=createSheet();const box=$('#richPdfPreview');box.innerHTML='';canvas.style.width='100%';canvas.style.height='auto';box.appendChild(canvas);$('#richPdfTitle').textContent=labels[type]+' · Página '+p+' · versión '+version}
$$('[data-rich-type]').forEach(b=>b.onclick=()=>{$$('[data-rich-type]').forEach(q=>q.classList.remove('selected'));b.classList.add('selected');type=b.dataset.richType;version=1;render()});
$('#richRegen').onclick=()=>{version++;render()};
function bytes(s){return new TextEncoder().encode(s)}
function join(xs){let n=xs.reduce((a,b)=>a+b.length,0),u=new Uint8Array(n),i=0;xs.forEach(x=>{u.set(x,i);i+=x.length});return u}
function imageBytes(data){let str=atob(data.split(',')[1]);let u=new Uint8Array(str.length);for(let i=0;i<str.length;i++)u[i]=str.charCodeAt(i);return u}
function pdfFromCanvas(c){let jpg=imageBytes(c.toDataURL('image/jpeg',.92)),ob=[];ob[1]=bytes('<< /Type /Catalog /Pages 2 0 R >>');ob[2]=bytes('<< /Type /Pages /Count 1 /Kids [3 0 R] >>');ob[3]=bytes('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im 4 0 R >> >> /Contents 5 0 R >>');ob[4]=join([bytes('<< /Type /XObject /Subtype /Image /Width '+c.width+' /Height '+c.height+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jpg.length+' >>\nstream\n'),jpg,bytes('\nendstream')]);const stream=bytes('q\n595.28 0 0 841.89 0 0 cm\n/Im Do\nQ\n');ob[5]=join([bytes('<< /Length '+stream.length+' >>\nstream\n'),stream,bytes('\nendstream')]);const header=bytes('%PDF-1.4\n%OAOA\n'),parts=[header],offset=[0];let pos=header.length;for(let i=1;i<=5;i++){offset[i]=pos;let body=join([bytes(i+' 0 obj\n'),ob[i],bytes('\nendobj\n')]);parts.push(body);pos+=body.length}let ref='xref\n0 6\n0000000000 65535 f \n';for(let i=1;i<=5;i++)ref+=String(offset[i]).padStart(10,'0')+' 00000 n \n';ref+='trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n'+pos+'\n%%EOF';parts.push(bytes(ref));return new Blob([join(parts)],{type:'application/pdf'})}
$('#richDownload').onclick=()=>{if(!canvas)render();const blob=pdfFromCanvas(canvas),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='OAOA_pagina_'+p+'_'+type+'_v'+version+'.pdf';document.body.appendChild(a);a.click();downloads++;setTimeout(()=>{URL.revokeObjectURL(url);a.remove()},10000)};
render();
})();