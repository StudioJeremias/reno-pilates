const ZAP="5535998822503"; // vazio = os botões levam ao Instagram
const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)],CALMO=matchMedia("(prefers-reduced-motion:reduce)").matches;

/* Mensagem do WhatsApp */
let recorde=0,aparelho="";
const br=n=>n.toFixed(1).replace(".",",");
function mensagens(){if(!ZAP)return;$$("[data-wa]").forEach(a=>{const b=a.dataset.b;let m="Olá! Vi o site do Renó Pilates Studio";
  if(b=="jogo"&&recorde>=4)m+=`, equilibrei a tulipa por ${br(recorde)} segundos`;
  m+=b=="sala"&&aparelho?` e quero começar pelo ${aparelho}. Como marco uma aula?`.replace("pelo Cadeira","pela Cadeira"):" e quero marcar uma aula.";
  a.href=`https://wa.me/${ZAP}?text=${encodeURIComponent(m)}`})}
mensagens();$("[data-ano]").textContent=new Date().getFullYear();

/* Abertura */
const abre=$(".abre");let ta;
function abertura(){if(CALMO)return;clearTimeout(ta);abre.classList.remove("vai");abre.getBoundingClientRect();abre.classList.add("vai");ta=setTimeout(()=>abre.classList.remove("vai"),3500)}
abertura();$(".marca").addEventListener("click",abertura);

/* Entradas */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("v");io.unobserve(e.target)}}),{threshold:.15});
$$(".sobe,.ap,.jardim").forEach(e=>CALMO?e.classList.add("v"):io.observe(e));

/* Horário no fuso de Itajubá. ?quando=2026-12-28T10:00 simula */
const HR={1:[7,20],2:[7,20],3:[7,20],4:[7,20],5:[7,12]},DIA=["domingo","segunda","terça","quarta","quinta","sexta","sábado"],teste=new URLSearchParams(location.search).get("quando");
const agora=()=>teste?new Date(teste+":00Z"):new Date(Date.now()-3*36e5);
const feriado=d=>{const a=d.getUTCFullYear(),k=d.toISOString().slice(5,10);if(["01-01","04-21","05-01","09-07","10-12","11-02","11-15","11-20","12-25"].includes(k))return true;
  const c=a/100|0,g=a%19,h=(19*g+c-(c>>2)-((c-((c+8)/25|0)+1)/3|0)+15)%30,l=(32+2*(c%4)+2*((a%100)>>2)-h-(a%4))%7,m=(g+11*h+22*l)/451|0,x=h+l-7*m+114,p=Date.UTC(a,(x/31|0)-1,x%31+1),n=Math.round((Date.UTC(a,d.getUTCMonth(),d.getUTCDate())-p)/864e5);return[-48,-47,-2,60].includes(n)};
function relogio(){const d=agora(),q=d.getUTCDay(),h=d.getUTCHours()+d.getUTCMinutes()/60,H=HR[q],f=feriado(d),a=$("[data-st]"),b=$("[data-st2]"),p=$("[data-hoje]"),on=H&&!f&&h>=H[0]&&h<H[1];
  if(f){a.textContent="Hoje é feriado";b.textContent="confirme pelo WhatsApp"}
  else if(on){a.textContent="Aberto agora";b.textContent=`até às ${H[1]}h`}
  else{let n=0;if(!(H&&h<H[0]))do{n++}while(!HR[(q+n)%7]||feriado(new Date(+d+n*864e5)));a.textContent="Fechado agora";b.textContent=`abre ${n==0?"hoje":n==1?"amanhã":"na "+DIA[(q+n)%7]}, às 7h`}
  $$(".jardim li").forEach(l=>{const e=+l.dataset.d==q;l.classList.toggle("hj",e);l.style.setProperty("--a",e&&$(".jardim").classList.contains("v")?(on?17:-13):"");if(!e)l.style.removeProperty("--a")});
  p.textContent=(on?"A flor de hoje está aberta. ":f?"":"Agora a flor de hoje está fechada. ")+"As aulas são com agendamento."}
relogio();setInterval(relogio,30000);new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){setTimeout(relogio,900);o.disconnect()}},{threshold:.15}).observe($(".jardim"));
/* o que tem: os itens entram uma vez */
;(()=>{const s=document.querySelector(".oq"),g=s&&s.querySelector(".oq__g");if(!g||!("IntersectionObserver" in window))return;s.classList.add("esp");const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){o.disconnect();s.classList.remove("esp")}},{threshold:.12});o.observe(g)})();
/* barra do topo: logo pequena depois da logo grande e menu de tela cheia no celular */
;(()=>{const b=document.querySelector(".bx"),h=b.querySelector(".bx__h"),m=document.getElementById("bx-menu"),t=document.querySelector(".topo"),a=v=>{m.hidden=!v;h.setAttribute("aria-expanded",v);h.setAttribute("aria-label",v?"Fechar menu":"Abrir menu");document.body.style.overflow=v?"hidden":"";r()},r=()=>b.classList.toggle("on",!m.hidden||scrollY>t.offsetHeight*.6);h.addEventListener("click",()=>a(m.hidden));m.querySelectorAll("a").forEach(x=>x.addEventListener("click",()=>a(false)));addEventListener("keydown",e=>{if(e.key=="Escape"&&!m.hidden){a(false);h.focus()}});matchMedia("(min-width:901px)").addEventListener("change",e=>{if(e.matches&&!m.hidden)a(false)});addEventListener("scroll",r,{passive:true});r()})();
