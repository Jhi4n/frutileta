/* Frutileta: ruleta independiente. Configuración en catalogo.js. */
(() => {
  'use strict';
  const config = window.STORE?.wheel;
  const section = document.getElementById('ruleta');
  const nav = document.getElementById('wheel-link');
  if (!section) return;
  const options = config?.options || [];
  if (!config?.enabled || options.length < 2 || options.some(o => !Number.isFinite(o.weight) || o.weight < 0) || !options.some(o => o.weight > 0)) {
    section.hidden = true;
    if (nav) nav.hidden = true;
    return;
  }
  const svg = section.querySelector('.fr-wheel-svg');
  const rotor = svg.querySelector('.fr-wheel-rotor');
  const lamps = svg.querySelector('.fr-wheel-lamps');
  const button = section.querySelector('.fr-spin-btn');
  const buttonText = button.querySelector('span');
  const result = section.querySelector('.fr-result-overlay');
  const board = result.querySelector('.fr-result-board');
  const headline = result.querySelector('#fr-result-title');
  const detail = result.querySelector('#fr-result-detail');
  const closeResult = result.querySelector('.fr-result-close');
  const form = section.querySelector('.fr-code-form');
  const input = section.querySelector('#fr-wheel-code');
  const codeStatus = section.querySelector('#fr-code-status');
  const spinStatus = section.querySelector('.fr-spin-status');
  const stage = section.querySelector('.fr-wheel-stage');
  const startCode = config.initialCode;
  const storageKey = 'frutileta-wheel-next-code-v1';
  let checking = false;
  const validInitial = Number.isInteger(startCode) && startCode >= 10000 && startCode <= 99999;
  function getNextCode(){
    if(!validInitial) throw new Error('Configuración de código inválida.');
    const raw = localStorage.getItem(storageKey);
    const next = raw === null ? startCode : Number(raw);
    if(!Number.isInteger(next) || next < 10000 || next > 100000) throw new Error('Estado de código inválido.');
    return Math.max(startCode,next);
  }
  function consumeCode(value){
    const next = getNextCode();
    if(next > 99999) return 'exhausted';
    if(!/^\d{5}$/.test(value) || Number(value)!==next) return 'invalid';
    localStorage.setItem(storageKey,String(next+1));
    return 'ok';
  }
  function setError(message){codeStatus.textContent=message;input.setAttribute('aria-invalid','true');}
  input.addEventListener('input',()=>{input.value=input.value.replace(/[^0-9]/g,'').slice(0,5);codeStatus.textContent='';input.removeAttribute('aria-invalid');});
  function dismissResult(){
    result.hidden=true;button.disabled=false;input.disabled=false;spinStatus.textContent='';input.focus({preventScroll:true});
  }
  closeResult.addEventListener('click',dismissResult);
  result.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();dismissResult();}});
  const lights = result.querySelector('.fr-board-lights');
  for(let i=0;i<32;i++){
    const bulb=document.createElement('i');
    let x,y;
    if(i<12){x=5+i*90/11;y=4;}
    else if(i<24){x=5+(i-12)*90/11;y=96;}
    else if(i<28){x=2.5;y=20+(i-24)*60/3;}
    else{x=97.5;y=20+(i-28)*60/3;}
    bulb.style.setProperty('--x',x+'%');bulb.style.setProperty('--y',y+'%');bulb.style.setProperty('--delay',`${(i%4)*-.16}s`);lights.append(bulb);
  }
  const confetti = section.querySelector('.fr-confetti');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const NS = 'http://www.w3.org/2000/svg';
  const slice = 360 / options.length;
  const polar = (radius, degrees) => ({x:250+radius*Math.sin(degrees*Math.PI/180),y:250-radius*Math.cos(degrees*Math.PI/180)});
  const el = (tag, attrs = {}, content) => {
    const node = document.createElementNS(NS, tag);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
    if (content !== undefined) node.textContent = content;
    return node;
  };
  options.forEach((option, index) => {
    const center = index * slice;
    const a = polar(213, center - slice / 2);
    const b = polar(213, center + slice / 2);
    const sector = el('g');
    sector.append(el('path',{d:`M 250 250 L ${a.x} ${a.y} A 213 213 0 ${slice > 180 ? 1 : 0} 1 ${b.x} ${b.y} Z`,fill:option.color,stroke:'#fff4a4','stroke-width':2.6}));
    const pos = polar(147, center);
    // Etiquetas tangenciales, invertidas en la mitad inferior para facilitar la lectura.
    const angle = center > 90 && center < 270 ? center + 180 : center;
    const label = el('g',{transform:`translate(${pos.x} ${pos.y}) rotate(${angle})`});
    const lines = option.lines || [option.label];
    lines.forEach((line,j) => {
      label.append(el('text',{x:0,y:(j-(lines.length-1)/2)*20+6,'text-anchor':'middle','font-size':Math.min(options.length > 8 ? 15 : 19, 190 / Math.max(1,line.length)),'font-weight':950,fill:option.textColor||'#fff9e8',stroke:option.outline||'#49240d','stroke-width':2.2,'paint-order':'stroke','stroke-linejoin':'round','font-family':'system-ui, sans-serif'},line));
    });
    sector.append(label);
    rotor.append(sector);
  });
  rotor.append(el('circle',{cx:250,cy:250,r:213,fill:'url(#fr-wheel-gloss)', 'pointer-events':'none'}));
  for(let i=0;i<24;i++){
    const p=polar(230,i*15);
    lamps.append(el('circle',{cx:p.x,cy:p.y,r:5.6,fill:'#fff5bf',stroke:'#ffe36a','stroke-width':2,filter:'url(#fr-wheel-glow)'}));
  }
  section.querySelector('.fr-wheel-disclaimer').textContent = config.demo ? 'Modo demostración: no hay premios canjeables. Los segmentos tienen probabilidades distintas; consulta el detalle.' : 'Promoción sujeta a las condiciones y confirmación de Frutileta. El resultado no es un cupón verificado.';
  const weightSum = options.reduce((sum, o) => sum + o.weight, 0);
  const oddsList = section.querySelector('.fr-wheel-odds ul');
  if (oddsList) [...options.reduce((map,o)=>{ const prev=map.get(o.label); map.set(o.label,{...o,weight:(prev?.weight||0)+o.weight}); return map; },new Map()).values()].forEach(o => {
    const li = document.createElement('li');
    const name = document.createElement('span');
    const chance = document.createElement('strong');
    name.textContent = o.label;
    chance.textContent = o.weight === 0 ? '0% · no disponible' : (100 * o.weight / weightSum).toLocaleString('es-EC', {maximumFractionDigits:2}) + '%';
    li.append(name, chance); oddsList.append(li);
  });
  let rotation = 0;
  let spinning = false;
  function selectIndex(){
    const total = options.reduce((sum,o)=>sum+o.weight,0);
    let value = Math.random()*total;
    for(let i=0;i<options.length;i++){value-=options[i].weight;if(value<0)return i;}
    return options.findLastIndex(o=>o.weight>0);
  }
  function celebrate(){
    if(reduced.matches)return;
    confetti.replaceChildren();
    for(let i=0;i<36;i++){
      const piece=document.createElement('i');
      piece.style.setProperty('--x',`${15+Math.random()*70}%`);
      piece.style.setProperty('--dx',`${(Math.random()-.5)*260}px`);
      piece.style.setProperty('--size',`${7+Math.random()*7}px`);
      piece.style.setProperty('--delay',`${Math.random()*.3}s`);
      piece.style.setProperty('--color',['#f70b54','#ffba08','#7ab915','#ff7040','#fff'][i%5]);
      confetti.append(piece);
    }
    setTimeout(()=>confetti.replaceChildren(),2200);
  }
  function spin(){
    if(spinning)return;
    spinning=true;button.disabled=true;input.disabled=true;buttonText.textContent='Girando…';
    result.hidden=true;board.classList.remove('is-win','is-lose','is-retry');
    spinStatus.textContent='¡Mucha suerte! La ruleta está girando.';
    section.classList.add('is-spinning');
    const index=selectIndex();
    const winner=options[index];
    const jitter=(Math.random()-.5)*slice*.55;
    const target=((360-index*slice+jitter)%360+360)%360;
    const current=((rotation%360)+360)%360;
    const delta=(target-current+360)%360;
    const next=rotation+(5+Math.floor(Math.random()*2))*360+delta;
    const duration=reduced.matches?0:4600;
    let completed=false;
    let timer;
    function finish(){
      if(completed)return;completed=true;clearTimeout(timer);
      rotor.removeEventListener('transitionend',end);
      rotor.style.transition='none';
      rotation=target;rotor.style.transform=`rotate(${rotation}deg)`;
      spinning=false;buttonText.textContent='Girar';
      section.classList.remove('is-spinning');
      headline.textContent=winner.label;
      detail.textContent=(config.demo?'Resultado de prueba. ':'')+winner.message;
      board.classList.add(winner.kind==='win'?'is-win':winner.kind==='retry'?'is-retry':'is-lose');
      spinStatus.textContent='';result.hidden=false;
      headline.focus({preventScroll:true});
      const rect=board.getBoundingClientRect();
      if(rect.top<95 || rect.bottom>window.innerHeight-20) board.scrollIntoView({block:'center',behavior:reduced.matches?'instant':'smooth'});
      if(winner.kind==='win')celebrate();
    }
    function end(e){if(e.target===rotor&&e.propertyName==='transform')finish();}
    rotor.addEventListener('transitionend',end);
    rotor.style.transition=duration?`transform ${duration}ms cubic-bezier(.12,.73,.12,1)`:'none';
    rotor.style.transform=`rotate(${next}deg)`;
    rotation=next;
    timer=setTimeout(finish,duration+120);
  }
  form.addEventListener('submit',async e=>{
    e.preventDefault();
    if(spinning || checking || !result.hidden)return;
    const value=input.value.trim();
    if(!/^\d{5}$/.test(value)){setError('Ingresa un código de cinco dígitos.');input.focus();return;}
    checking=true;button.disabled=true;input.disabled=true;
    try{
      // Web Locks coordina las pestañas del mismo origen cuando está disponible.
      const status=navigator.locks?.request
        ? await navigator.locks.request(storageKey,()=>consumeCode(value))
        : consumeCode(value);
      if(status!=='ok'){
        setError(status==='exhausted'?'Se agotaron los códigos. Contacta con Frutileta.':'Código incorrecto o ya utilizado. Solicita un código válido.');
        return;
      }
      input.value='';input.removeAttribute('aria-invalid');codeStatus.textContent='Código aceptado. ¡Buena suerte!';
      spin();
    }catch(err){setError('No se pudo guardar el código. Habilita el almacenamiento del navegador e inténtalo de nuevo.');}
    finally{checking=false;if(!spinning && result.hidden){button.disabled=false;input.disabled=false;input.focus();}}
  });
})();
