const $=i=>document.getElementById(i);
const fecha=()=>{$('nav').classList.remove('aberto');$('menu').setAttribute('aria-expanded','false')};
$('menu').onclick=()=>$('menu').setAttribute('aria-expanded',$('nav').classList.toggle('aberto'));
$('nav').onclick=fecha;
/* aberto agora (horário de Brasília) */
const agora=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:'America/Sao_Paulo',weekday:'short',hour:'numeric',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
const on=agora.weekday!=='Sun'&&+agora.hour>=8&&+agora.hour<18;
$('status').classList.toggle('on',on);$('status').lastElementChild.textContent=on?'Dentro do horário de atendimento':'Fora do horário: seg. a sáb., 8h às 18h';
/* a segunda linha do CTA ocupa a largura toda */
const linhaCTA=document.querySelector('.cta h2 span:last-child');
function ajusta(){
 linhaCTA.style.fontSize='100px';
 linhaCTA.style.fontSize=(100*linhaCTA.parentNode.clientWidth/linhaCTA.getBoundingClientRect().width*.995)+'px';
}
ajusta();addEventListener('resize',ajusta);if(document.fonts)document.fonts.ready.then(ajusta);

/* abas do tipo de serviço */
const abas=[...document.querySelectorAll('[role=tab]')];
function escolhe(a){abas.forEach(b=>{const s=b===a;b.setAttribute('aria-selected',s);b.tabIndex=s?0:-1;$(b.getAttribute('aria-controls')).hidden=!s})}
abas.forEach((b,i)=>{b.onclick=()=>escolhe(b);b.onkeydown=e=>{if(/^Arrow/.test(e.key)){e.preventDefault();const o=abas[1-i];escolhe(o);o.focus()}}});
/* galeria */
/* barra de progresso da leitura */
const barra=document.querySelector('.progresso');
const rola=()=>barra.style.transform='scaleX('+(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))+')';
addEventListener('scroll',rola,{passive:true});rola();
/* frase do topo e entrada das seções */
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const gt=$('gt'),ops=['da obra.','da reforma.','do caminho.','da sua casa.'];let n=0;
 setInterval(()=>{gt.classList.remove('troca');void gt.offsetWidth;gt.textContent=ops[n=(n+1)%ops.length];gt.classList.add('troca')},2600);
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('surge');io.unobserve(e.target)}}),{threshold:.08});
 document.querySelectorAll('main section:not(#passos),.card').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight)io.observe(el)});
}
