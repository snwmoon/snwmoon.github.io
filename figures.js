// Native SVG diagrams. Coordinates and amplitudes are schematic, not participant data.
;(() => {
const ink='#3A2B26', blue='#8BA9C4', clay='#C67D53', sand='#E6C28B', pink='#EBDED9',paper='#FAF7F2',warm='#F3ECE6',navy='#1B365D'
const colors=[blue,sand,clay], reduce=matchMedia('(prefers-reduced-motion: reduce)')
const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const path=(d,stroke=ink,w=1.5,fill='none',extra='')=>'<path d="'+d+'" stroke="'+stroke+'" stroke-width="'+w+'" fill="'+fill+'" '+extra+'/>'
const box=(x,y,w,h,fill,r=6,extra='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+fill+'" rx="'+r+'" '+extra+'/>'
const dot=(x,y,r,c,extra='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" '+extra+'/>'
const label=(x,y,s,size=12,weight=500,anchor='middle',fill=ink)=>'<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" fill="'+fill+'" font-size="'+size+'" font-weight="'+weight+'">'+s+'</text>'
const group=(transform,body,extra='')=>'<g transform="'+transform+'" '+extra+'>'+body+'</g>'
const at=(x,y,body,k=1,extra='')=>group('translate('+x+' '+y+') scale('+k+')',body,extra)
const svg=(body,w=300,h=168,cls='')=>'<svg class="'+cls+'" viewBox="0 0 '+w+' '+h+'" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">'+body+'</svg>'
const graph=(n,fn)=>'M'+Array.from({length:n+1},(_,i)=>fn(i/n,i).map(v=>+v.toFixed(2)).join(' ')).join(' L')
const line=(x,y,X,Y,color=ink,w=1.5)=>path('M'+x+' '+y+'L'+X+' '+Y,color,w)
const arrow=(x,y,X,Y,col=ink)=>path('M'+x+' '+y+'C'+(x+X)/2+' '+y+' '+(x+X)/2+' '+Y+' '+X+' '+Y+'m-5 -3 5 3-5 3',col)
const wave=(x,y,w,h,n=110,col=clay)=>seq(n,i=>{
 let t=i/n,a=h*(.09+.91*Math.abs(Math.sin(t*13)*Math.cos(t*8)))*(.28+.72*Math.abs(Math.sin(i*37.3)))
 return line(x+t*w,y-a,x+t*w,y+a,col,Math.min(2,w/n*.6))
})
const bold=(x,y,w,h)=>path(graph(128,t=>[x+t*w,y+h*(.52*Math.sin(30*t)+.29*Math.cos(57*t)+.18*Math.sin(92*t)+.3*Math.cos(14*t))]),ink,1.65)
const brainShell=path('M14 75C-3 65 0 42 14 35Q19 18 39 18Q49 4 70 10Q87 0 102 13Q121 11 130 27C151 29 162 51 153 66Q157 84 135 87Q121 105 97 91L102 108L90 110L78 90Q57 102 42 84Q20 91 14 75Z',ink,1.6,paper)+
 path('M14 35Q24 30 28 42T45 46M39 18Q34 34 54 32T70 10M12 63Q24 50 35 64M42 84Q41 62 60 53T86 25M60 53Q63 70 82 66T108 48Q104 33 117 31M78 90Q63 79 77 66M102 13Q93 21 99 30M130 27Q120 41 132 50T153 66M97 91Q87 78 105 73T124 58M135 87Q123 89 117 80M140 58Q128 72 138 75',ink,1.25)
const regions=[[33,51],[84,35],[120,68]]
function brain(active=0,click=false){
 return brainShell+regions.map(([x,y],i)=>at(x,y,dot(0,0,20,colors[i],'opacity=".22"')+dot(0,0,13,colors[i],'opacity=".5"')+dot(0,0,7,colors[i],'stroke="'+ink+'" stroke-width="1.2"')+dot(0,0,21,'transparent'),1,'class="spot '+(i===active?'lit':'')+'" '+(click?'role="button" tabindex="0" data-region="'+i+'" aria-label="Region '+(i+1)+'" aria-pressed="'+(active===i)+'"':''))).join('')
}
function pills(names,active=0){
 return '<div class="choices">'+names.map((s,i)=>'<button type="button" aria-pressed="'+(active===i)+'">'+s+'</button>').join('')+'</div>'
}
function select(root,fn){
 const buttons=root.querySelectorAll('.choices button')
 buttons.forEach((b,i)=>b.onclick=()=>{buttons.forEach(a=>a.setAttribute('aria-pressed',a===b));fn(i)})
}
function panes(a,b){return '<div class="panes"><div>'+a+'</div><div>'+b+'</div></div>'}
const title=s=>label(150,19,s,13,600)
const playButton='<button class="play" type="button"></button>'
function music(root){
 const blocks=seq(3,i=>at(12+92*i,34,box(0,0,92,91,colors[i],0,'class="tint"')+label(46,112,'State '+(i+1),12,600),1,'class="state"'))
 const states=title('HMM dynamics')+blocks+bold(12,79,276,32)+path('M104 31V129M196 31V129',ink,1.1,'none','stroke-dasharray="3 4"')
 const words=['midnight','drive','home']
 const semantic=label(150,19,'Semantic representation',13,600)+at(121,33,brain(),1.04)+seq(3,i=>at(0,0,box(0,40+i*36,94,24,colors[i],12)+label(47,56+i*36,words[i],12,600)+arrow(97,52+36*i,116+regions[i][0],33+regions[i][1],ink),1,'class="word"'))
 root.innerHTML='<div class="track">'+playButton+'<div class="track-label">Song<br>↓<br>fMRI BOLD</div><div class="timeline"><svg viewBox="0 0 540 60" preserveAspectRatio="none">'+wave(0,14,540,14,170)+bold(0,44,540,11)+'</svg><i></i><input type="range" min="0" max="1000" value="160" aria-label="Song position"></div></div><div class="fork"></div>'+panes(svg(states),svg(semantic))
 const range=root.querySelector('input'),b=root.querySelector('.play'),marker=root.querySelector('.timeline i')
 let moving=!reduce.matches,prev=-1,last=0,position=160,frame
 function sync(){
   marker.style.left=position/10+'%'
   const state=Math.min(2,Math.floor(position*3/1000))
   if(prev===state)return
   prev=state
   for(const group of ['.spot','.word','.state'])root.querySelectorAll(group).forEach((el,i)=>el.classList.toggle('lit',state===i))
   range.setAttribute('aria-valuetext','State '+(state+1)+', '+words[state])
 }
 function tick(now){
   if(!root.isConnected)return
   if(last)position=(position+Math.min(now-last,80)/15)%1000
   last=now;range.value=position;sync();frame=requestAnimationFrame(tick)
 }
 function play(on){
   moving=on;cancelAnimationFrame(frame);last=0
   b.textContent=on?'Ⅱ':'▶';b.setAttribute('aria-label',on?'Pause timeline':'Play timeline')
   if(on)frame=requestAnimationFrame(tick)
 }
 range.onpointerdown=()=>play(false)
 range.oninput=()=>{play(false);position=+range.value;sync()}
 b.onclick=()=>play(!moving)
 sync();play(moving)
}
function scatter(){
 // Four fixed clouds, L2 horizontal and L1 vertical, after Figure 1.
 const centers=[[67,88],[64,113],[167,113],[226,58]]
 return path('M36 12V136H283')+label(162,155,'L2 · English')+group('translate(17 78) rotate(-90)',label(0,0,'L1 · Korean'))+
 centers.map(([x,y],i)=>at(x,y,seq(22,j=>dot(Math.sin(73*j+i)*(i>=2?26:14)*(.4+j/30),Math.cos(13*j+i)*(i===3?35:11),3.6,[clay,blue,sand,'#805047'][i],'stroke="'+paper+'" stroke-width=".75"')),1,'class="cloud c'+i+'"')).join('')
}
const erp=phase=>graph(128,t=>[26+255*t,91+12*Math.sin(26*t)*Math.exp(-3*t)+19*Math.exp(-(((t-.46)/.11)**2))-(9+36*phase)*Math.exp(-(((t-.75)/.123)**2))])
function bilingual(root){
 const plot=box(185,24,64,108,pink,3)+label(217,17,'P600',12,600)+label(62,17,'ERP · ms',12,600)+path('M26 24V132H281')+line(26,91,281,91,blue,1)+path(erp(0),ink,2,'none','class="erp"')+label(26,155,'0')+label(185,155,'500')+label(241,155,'700')+label(285,155,'800')
 root.innerHTML='<div class="trial"><span>Prime <b>nephew</b></span> → <span>Target <b>Brother</b></span> → <span>Categorize + EEG</span></div>'+panes('<div class="pair-title">Prime-target pair semantic similarity</div>'+svg(scatter()),svg(plot))+pills(['Low L2 proficiency','High L2 proficiency'])
 let value=0,id
 function change(i){
   // Proficiency affects the ERP display only.
   const start=performance.now(),initial=value
   cancelAnimationFrame(id)
   function step(now){
     const t=reduce.matches?1:Math.min(1,(now-start)/460)
     value=initial+(i-initial)*t*t*(3-2*t)
     root.querySelector('.erp').setAttribute('d',erp(value))
     if(t<1)id=requestAnimationFrame(step)
   }
   id=requestAnimationFrame(step)
 }
 select(root,change)
}
function roads(){
 return box(11,7,278,154,warm,9)+path('M11 115Q52 82 93 104T172 128Q231 137 289 56',blue,12)+path('M11 81L289 28M59 7L112 161M161 7L222 161M11 140L289 98M11 33L289 148M252 7L202 161',paper,5)+path('M28 8L76 161M135 7L174 161M12 58L289 11M12 153L289 116',pink,2)
}
const densePlaces=[[94,57],[126,81],[140,63],[162,87],[147,94],[193,53],[151,76],[134,97],[104,113],[135,77],[188,109]]
const places=[[37,39],[119,80],[133,61],[160,89],[145,94],[252,31],[149,81],[127,101],[76,139],[143,72],[241,134]]
function gps(){
 return roads()+'<g class="route">'+path('M'+places.map(p=>p.join(' ')).join('L'),ink,1.4)+places.map(([x,y],i)=>dot(x,y,[0,5,8,10].includes(i)?7:5,[0,5,8,10].includes(i)?clay:blue,'stroke="'+paper+'" stroke-width="1.5"')).join('')+'</g>'
}
function bars(labels,heights,cols){
 return svg(title('Recall accuracy')+path('M14 132H286')+seq(2,i=>box(55+i*132,32,58,100,cols[i],5,'class="bar" style="transform:scaleY('+heights[i]+')"')+label(84+i*132,149,labels[i].split(' ')[0],12)+label(84+i*132,168,labels[i].split(' ')[1],12)),300,178)
}
function updateBars(root,values){root.querySelectorAll('.bar').forEach((el,i)=>el.style.transform='scaleY('+values[i]+')')}
function aging(root){
 root.innerHTML=panes('<div class="f-head">5-week GPS</div>'+svg(gps()),bars(['Routine places','Distinct places'],[.53,.82],[blue,clay]))+pills(['Younger adults','Older adults'])
 const route=root.querySelector('.route')
 const dots=[...route.querySelectorAll('circle')]
 let frame
 select(root,i=>{
   const target=i?densePlaces:places
   const start=dots.map(n=>[+n.getAttribute('cx'),+n.getAttribute('cy')])
   const time=performance.now()
   cancelAnimationFrame(frame)
   function move(now){
     if(!root.isConnected)return
     const t=reduce.matches?1:Math.min(1,Math.max(0,(now-time)/600))
     const coords=start.map((point,j)=>point.map((v,k)=>v+(target[j][k]-v)*t*t*(3-2*t)))
     coords.forEach(([x,y],j)=>{dots[j].setAttribute('cx',x);dots[j].setAttribute('cy',y)})
     route.querySelector('path').setAttribute('d','M'+coords.map(p=>p.join(' ')).join('L'))
     if(t<1)frame=requestAnimationFrame(move)
   }
   move(time)
   updateBars(root,i?[.58,.78]:[.53,.82])
 })
}
const pin=path('M0 32C-6 24-23 7-23-7A23 23 0 1 1 23-7C23 7 6 24 0 32Z',ink,1.5,clay)+dot(0,-8,8,paper)
function context(root){
 const icon=svg(path('M10 50L72 25L142 50L192 20M71 25L68 60M142 50L148 22',pink,5)+at(100,33,pin,.83),200,66)
 // Choi et al. (2025), doi:10.3389/fpsyg.2024.1489039, sections 3.2–3.3.
 // Fig. 3 means read from bar heights. Fig. 4 curve endpoints estimated
 // at 0 and ~320,000 s. Interpolate in log-odds, not raw trial data.
 const means=[[.43,.27],[.70,.65]]
 const endpoints=[[[.40,.985],[.245,.277]],[[.715,.81],[.655,.895]]]
 const controls='<div class="place-control">'+icon+pills(['Rare place','Frequent place'])+
  '<label>Dwell time<input aria-label="Dwell time" type="range" min="0" max="100" value="0"><span>Short <span>Long</span></span></label></div>'
 const chart=bars(['Same context','Different context'],means[0],[blue,clay])
 root.innerHTML=panes(controls,'<div class="comparison">'+chart+'<div class="significance" aria-live="polite"></div></div>')+
  '<div class="place-mode"><button type="button" aria-pressed="true">Overall</button><span></span></div>'
 const dwell=root.querySelector('input'),reset=root.querySelector('.place-mode button')
 const note=root.querySelector('.place-mode span'),stats=root.querySelector('.significance')
 const graph=root.querySelector('.comparison svg')
 graph.querySelector('text').insertAdjacentHTML('afterend','<g class="mark"></g><g class="estimates"></g>')
 let frequent=0,overall=true
 function change(){
   const t=dwell.value/100
   const odds=x=>Math.log(x/(1-x))
   const values=overall?means[frequent]:endpoints[frequent].map(([a,b])=>1/(1+Math.exp(-(odds(a)*(1-t)+odds(b)*t))))
   reset.setAttribute('aria-pressed',overall)
   dwell.setAttribute('aria-valuetext',overall?'Overall. Move to explore dwell time.':Math.round(t*320000)+' seconds')
   updateBars(root,values)
   graph.querySelector('.mark').innerHTML=overall?path('M84 42V36H216V42')+label(150,35,frequent?'*':'***',16,700):''
   graph.querySelector('.estimates').innerHTML=values.map((v,i)=>label(84+i*132,132-v*100+(v>.70?19:-5),'≈'+Math.round(100*v)+'%',13,600)).join('')
   stats.textContent=overall?(frequent?'p = .02':'p < .001'):(frequent?'Interaction n.s.':'Interaction p < .001')
   note.textContent=overall?'Fig. 3 · Approx. means':'Fig. 4 · Approx. fit'
 }
 select(root,i=>{frequent=i;change()})
 dwell.oninput=()=>{overall=false;change()}
 reset.onclick=()=>{overall=true;dwell.value=0;change()}
 change()
}
function regression(){
 return label(110,20,'Beta regression',14,600)+path('M52 38V147H211')+label(39,44,'1')+label(39,150,'0')+label(130,174,'Regional volume',14)+group('translate(19 93) rotate(-90)',label(0,0,'MPT p₁',14),'class="axis-param"')+seq(3,i=>path(graph(62,t=>[53+155*t,146-106/(1+Math.exp(-10*(t-.31-i*.19)))]),colors[i],3,'none','class="branch b'+i+'"'))
}
function tree(){
 return label(85,20,'MPT',14,600)+path('M9 97H40M40 97L81 125')+seq(3,i=>path(['M40 97L130 45','M40 97L81 125L130 97','M40 97L81 125L130 154'][i],colors[i],3,'none','class="branch b'+i+'"')+dot(130,[45,97,154][i],6,colors[i])+label(151,[50,102,159][i],['p₁','p₂','p₃'][i],16))+dot(40,97,5,ink)+dot(81,125,5,ink)
}
function structure(root){
 root.innerHTML='<div class="flow">'+svg(label(94,20,'Brain structure',14,600)+at(14,44,brain(0,true)),188,185)+svg(arrow(1,15,30,15),32,30)+svg(tree(),172,185)+svg(arrow(1,15,30,15),32,30)+svg(regression(),220,185)+'</div>'+pills(['Region 1','Region 2','Region 3'])
 function choose(i){
   root.querySelector(".axis-param text").textContent="MPT "+["p₁","p₂","p₃"][i]
   root.querySelectorAll('.branch').forEach(n=>n.classList.toggle('lit',n.classList.contains('b'+i)))
   for(const sel of ['.spot','button'])root.querySelectorAll(sel).forEach((n,j)=>{
     n.classList.toggle('lit',i===j);n.setAttribute('aria-pressed',i===j)
   })
 }
 root.querySelectorAll('.spot').forEach((n,i)=>{
   n.onclick=n.onfocus=()=>choose(i)
   n.onpointerenter=e=>{if(e.pointerType==='mouse')choose(i)}
   n.onkeydown=e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();choose(i)}}
 })
 select(root,choose);choose(0)
}
function objects(){
 const eye=path('M-11 0Q0-14 11 0Q0 14-11 0Z',ink,1.5,'white')+dot(0,0,6,blue)+dot(0,0,3,ink)+dot(1,-2,1.2,'white')+path('M-9-10Q0-16 9-10')
 const eyes=at(-13,1,eye)+at(13,1,eye)
 const ice=path('M-18-11L-2-20L18-13V10L1 20L-18 13Z',ink,1.5,'#c5dfec')+path('M-18-11L1-4L18-13V10L1 20V-4',ink,1.5,blue)+path('M-13-6V7L-9 9M-9-11L-3-14M6 4L13-4','white',2.5)
 const mug=path('M10-6C31-10 26 13 10 10M-18-10H12V8Q12 18 0 18H-6Q-18 18-18 8Z',ink,1.5,sand)+path('M-7-16q-4-3 0-7M2-16q-4-3 0-7')
 const leaf=path('M-16 14Q-25-18 18-19Q21 17-16 14Z',ink,1.5,pink)+path('M-22 21L10-11M-3 2V-8M-9 8L4 6')
 return [eyes,ice,mug,leaf].map((obj,i)=>at(i%2*142,Math.floor(i/2)*76,box(5,4,132,68,warm,9)+at(71,38,obj))).join('')+path('M136 76H148M142 70V82',ink,2)
}
function speech(root){
 root.innerHTML='<div class="voices">Own voice <span>or</span> Peer L2 voice</div><div class="utterance">“eyes”'+svg(wave(2,14,157,14,52),160,28)+'</div>'+svg(objects()+'<g class="gaze">'+path('M142 76Q115 73 105 53T71 38',ink,1.6,'none','stroke-dasharray="4 4"')+dot(115,66,4,ink)+dot(101,48,4,ink)+'</g>'+dot(71,38,27,'none','class="fix" stroke="'+ink+'" stroke-width="2"'),284,152,'objects')+'<div class="listen"><button class="replay" type="button">↻ Replay</button></div>'
 function replay(){
   root.classList.remove('speaking');void root.offsetWidth;root.classList.add('speaking')
 }
 root.querySelector('.replay').onclick=()=>replay()
 replay()
}
function poster(x,y,n){
 const col=[clay,blue,sand][n%3]
 return at(x,y,box(0,0,44,56,col,3)+dot(22,19,13,paper)+path('M0 49L17 20L28 35L37 28L44 43V56H0Z',ink,0,ink)+line(7,50,36,50,paper))
}
function screens(i){
 const daily=label(90,17,'Today’s pick',13,600)+at(16,26,poster(0,0,1),1.36)+label(87,49,'Blue hour',13,600,'start')+label(87,66,'Exhibition',11,400,'start')+box(87,76,72,20,sand,10)+label(123,90,'+10 points',11,600)+label(90,122,'Daily arts bite',11)
 const explore=label(90,16,'Explore genres',13,600)+poster(13,25,0)+poster(68,25,2)+poster(123,25,1)+box(9,73,162,51,paper,9,'stroke="'+ink+'"')+dot(37,98,17,sand)+label(37,104,'★',19)+label(103,96,'Art explorer',12,600)+label(103,111,'Badge earned',11)
 const league=box(5,1,170,31,sand)+label(90,21,'Weekly league',13,600)+['Mia','You','Alex'].map((s,j)=>at(5,37+j*30,box(0,0,170,26,j===1?ink:warm)+dot(16,13,9,colors[j])+label(16,17,j+1,10)+label(34,17,s,12,600,'start',j===1?paper:ink)+label(158,17,[320,280,240][j],11,500,'end',j===1?paper:ink))).join('')
 const map=at(-8,0,roads(),.65)+at(48,35,pin,.52)+at(127,62,pin,.58)+dot(80,66,7,ink,'stroke="white" stroke-width="2"')+label(90,120,'2 friends nearby',12,600)
 return [daily,explore,league,map][i]
}
function funnel(){
 return label(108,17,'Affinity + survey',15,600)+seq(3,i=>at(57+i*35,31,box(0,0,29,28,colors[i],4)+line(6,10,22,10)+line(6,16,16,16)))+label(108,78,'N = 33',13)+path('M35 87L96 112H120L181 87Z',pink,1,pink)+path('M108 94V120M103 115L108 120L113 115')+label(108,139,'4 public arts',15,600)+label(108,161,'datasets',15,600)+label(108,186,'5.2k records',14)
}
function culture(root){
 root.innerHTML='<div class="culture">'+svg(funnel(),216,198)+'<div class="phone"><b>CUL-ER</b><div class="screen"></div>'+pills(['Daily','Explore','League','Map'])+'</div></div>'
 function render(i){root.querySelector('.screen').innerHTML=svg(screens(i),180,130)}
 select(root,render);render(0)
}
function careMark(){
 const flask=path('M8 2H16M9 2V9L3 19Q2 22 5 22H19Q22 22 21 19L15 9V2',navy,1.9)+path('M8 14Q10 13 12 14T16 14L19 20H5Z','none',0,blue)+dot(10,17,1,paper)+dot(13,11,1,navy)
 return flask+label(29,17,'K99 Care',15,700,'start',navy)
}
function logo(){
 return svg(careMark(),110,24)
}
function result(i){
 return box(1,1,118,75,paper,7,'stroke="#1B365D33"')+box(10,11,[70,90,65][i],7,navy,3)+box(10,25,38,11,blue,5)+seq(3,j=>box(10,45+j*8,j===2?57:94,3,pink,1))
}
const query='Oil stains on white shoes'
function search(root){
 root.innerHTML='<div class="browser"><div class="chrome">● ● ●</div>'+logo()+'<div class="query">'+(root.closest('.story')?query:'')+'</div><div class="results">'+seq(3,i=>svg(result(i),120,78))+'</div></div>'
}

function mealScreen(updated=true,offset=0){
 const dishes=['Tomato pasta','Rice bowl','Lentil soup','Bean tacos','Garden salad','Sesame noodles']
 const dish=i=>dot(0,0,20,[sand,blue,pink][i%3])+dot(0,0,16,paper)+dot(0,0,13,[sand,warm,clay][i%3])
   +seq(5,j=>group('rotate('+(72*j+i*17)+')',dot(0,8,3,[clay,'#788c62',ink,blue,paper][(j+i)%5])))
   +path('M-5 2Q-5-7 4-5Q5 3-5 2Z',ink,1,'#85966d')
 const searchBox=box(0,0,184,24,warm,12)+dot(14,11,4,'none','stroke="'+ink+'" stroke-width="1.5"')+path('M17 14l4 4')+label(30,16,'Search recipes',12,400,'start')
 return box(8,5,344,158,'#fffdf9',12,'stroke="#d8c9bc"')+label(26,29,'MealMate',17,700,'start')
  +at(updated?88:154,updated?38:12,searchBox)
  +(updated?'':label(180,60,'For you',14,600))
  +seq(3,i=>at(26+i*106,74,box(0,0,96,76,warm,7)+at(48,28,dish(i+offset))+label(48,65,dishes[i+offset],11,500)))
}
function mealmate(root){
 root.innerHTML=pills(['Pilot · 3 users','Redesign · 13 users'],1)+'<div class="meal-screen" aria-live="polite"></div><button type="button" class="meal-refresh">↻ Refresh suggestions</button>'
 const refresh=root.querySelector('.meal-refresh')
 let offset=0
 function render(updated){
   const screen=root.querySelector('.meal-screen')
   screen.innerHTML=svg(mealScreen(updated,offset),360,168)
   refresh.style.visibility=updated?'visible':'hidden'
 }
 select(root,i=>{offset=0;render(i===1)})
 refresh.onclick=()=>{offset=3-offset;render(true)}
 render(true)
}
const demos={music,bilingualism:bilingual,'memory-aging':aging,place:context,'memory-development':structure,speech,'cul-er':culture,mealmate,search}
function preview(id){
 let art
 switch(id){
 case 'mealmate':art=at(1,12,mealScreen(),.78);break
 case 'music':art=wave(5,52,167,38,52)+bold(5,113,167,21)+at(180,21,brain(1),1.19)+arrow(145,81,179,81);break
 case 'bilingualism':art=at(-9,1,scatter(),.89)+at(164,15,box(130,10,57,115,pink)+path(erp(1),ink,3)+path(erp(0),clay,2),.74);break
 case 'memory-aging':art=at(30,0,gps());break
 case 'place':art=at(10,0,roads())+at(148,74,pin,1.45)+box(210,52,26,81,clay)+box(245,93,26,40,blue);break
 case 'memory-development':art=at(24,26,brain(2))+at(164,-3,tree());break
 case 'speech':art=at(38,8,objects()+path('M142 76Q116 58 71 38',ink,2,'none','stroke-dasharray="3 5"')+dot(71,38,27,'none','stroke="'+ink+'" stroke-width="2"'));break
 case 'cul-er':art=at(46,16,poster(0,0,0),2.4)+at(216,26,poster(0,0,1),2)+at(131,4,box(-3,-3,50,62,paper)+poster(0,0,2),2.8);break
 case 'search':art=box(48,10,264,148,'white',10)+at(125,23,careMark())+box(87,55,186,20,warm,10)+dot(99,64,4,'none','stroke="#1B365D" stroke-width="1.5"')+path('M102 67L105 70',navy)+seq(3,i=>at(58+i*83,88,result(i),.64));break
 }
 return svg(art,360,168)
}
function mount(container,id,title){
 container.innerHTML='<div class="lab" data-demo="'+id+'" role="group" aria-label="'+title.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')+'"><div class="visual"></div><small>'+(id==='search'||id==='cul-er'?'UI concept':id==='place'?'':'Illustrative')+'</small></div>'
 demos[id](container.querySelector('.visual'))
}
for(const el of document.querySelectorAll('[data-figure]')){
 const id=el.dataset.figure
 if(el.matches('button')){
   el.insertAdjacentHTML('beforeend',preview(id)+'<span class="expand" aria-hidden="true">⤢</span>')
   el.onclick=()=>{
     const dlg=document.createElement('dialog')
     dlg.className='demo-modal'
     dlg.setAttribute('aria-label',el.getAttribute('aria-label'))
     dlg.innerHTML='<div class="demo-nav"><a href="'+id+'.html">Project details <svg aria-hidden="true" width="0.86em" height="0.86em" style="vertical-align:-.04em" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M3 13 13 3M4 3h9v9"/></svg></a><button type="button">Close ×</button></div><div class="mount"></div>'
     document.body.append(dlg)
     dlg.onclose=()=>dlg.remove()
     dlg.querySelector('button').onclick=()=>dlg.close()
     dlg.onclick=e=>{if(e.target!==dlg)return;const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close()}
     dlg.showModal()
     mount(dlg.querySelector('.mount'),id,el.getAttribute('aria-label'))
   }
 }else mount(el,id,document.querySelector('h1').textContent)
}
})()

