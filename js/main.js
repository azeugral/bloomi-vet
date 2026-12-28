(()=>{
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const topo=$('#topo'),abre=$('#abre'),zap=$('#zap'),hero=$('.hero'),ag=$('#agendar');
const rola=()=>{const y=scrollY,h=hero.offsetHeight;topo.classList.toggle('on',y>h*.45);const r=ag.getBoundingClientRect();zap.classList.toggle('on',y>h*.8&&!(r.top<innerHeight*.8&&r.bottom>innerHeight*.4))};
addEventListener('scroll',rola,{passive:true});rola();
const menu=v=>{topo.classList.toggle('ab',v);abre.setAttribute('aria-expanded',v);abre.setAttribute('aria-label',v?'Fechar menu':'Abrir menu')};
abre.onclick=()=>menu(!topo.classList.contains('ab'));
$$('#menu a').forEach(a=>a.onclick=()=>menu(false));
addEventListener('keydown',e=>e.key==='Escape'&&menu(false));
// entrada simétrica: o que está mais perto do centro entra primeiro
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const r=e.boundingClientRect,d=Math.abs(r.left+r.width/2-innerWidth/2)/innerWidth;e.target.style.setProperty('--d',(d*.35).toFixed(2)+'s');e.target.classList.add('vis');io.unobserve(e.target)}),{threshold:.12});
$$('.sobe').forEach(e=>io.observe(e));
const io2=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vis');io2.unobserve(e.target)}}),{threshold:.35});
[$('#petalas'),$('#fs')].forEach(e=>io2.observe(e));
// pedido pelo WhatsApp
const f=$('#form'),erro=$('#erro');
f.nome.oninput=()=>erro.hidden=true;
f.onsubmit=e=>{e.preventDefault();const v=n=>(f.elements[n]?.value||'').trim();
 if(!v('nome')){erro.hidden=false;f.nome.focus();return}
 const l=[`Olá, Bloomi! Sou *${v('nome')}* e quero agendar.`];
 if(v('pet'))l.push(`*Pet:* ${v('pet')}`);if(v('turma'))l.push(`*Quem é:* ${v('turma')}`);if(v('fase'))l.push(`*Fase:* ${v('fase')}`);if(v('motivo'))l.push(`*Preciso de:* ${v('motivo')}`);if(v('msg'))l.push(`*Recado:* ${v('msg')}`);
 l.push('(pedido enviado pelo site)');window.open('https://wa.me/5519989749191?text='+encodeURIComponent(l.join('\n')),'_blank')};
})();
