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

/* Equilíbrio: haste apoiada numa base que a pessoa move */
const palco=$("[data-palco]"),base=$("[data-base]"),cau=$("[data-caule]"),fol=$("[data-folha]"),cab=$("[data-cab]"),av=$("[data-aviso]"),tp=$("[data-tempo]"),gs=$$("[data-gotas] li");
let W=1000,H=520,esc=1;const L=300;
const J={fase:"espera",x:500,v:0,alvo:500,ang:0,w:0,t:0,abre:0,tec:false,ganhou:false};
function mede(){const r=palco.getBoundingClientRect();esc=r.height/H;const a=W;W=r.width/esc;palco.setAttribute("viewBox",`0 0 ${W} ${H}`);$("[data-chao]").setAttribute("d",`M0 ${H-1}H${W}`);J.x*=W/a;J.alvo*=W/a;desenha()}
const lim=x=>Math.max(70,Math.min(W-70,x));
function desenha(){const by=H-150/esc/2+4,a=J.ang,cx=J.x+Math.sin(a*.3)*L*.5,cy=by-Math.cos(a*.3)*L*.5,tx=J.x+Math.sin(a)*L,ty=by-Math.cos(a)*L;
  cau.setAttribute("d",`M${J.x} ${by}Q${cx} ${cy} ${tx} ${ty}`);
  fol.setAttribute("transform",`translate(${J.x+Math.sin(a*.35)*22} ${by-14})rotate(${a*26})scale(1.15)`);
  cab.setAttribute("transform",`translate(${tx} ${ty})rotate(${Math.atan2(tx-cx,cy-ty)*57.3})scale(2.7)translate(-239.3 -127)`);
  cab.style.setProperty("--a",(-13+J.abre*28).toFixed(2));base.style.left=J.x*esc+"px"}
const diz=t=>{if(av.textContent!=t)av.textContent=t};
function placar(){tp.textContent=br(J.t);gs.forEach((g,i)=>g.classList.toggle("on",J.t>=i+1))}
function comeca(tec){if(J.fase=="joga")return;Object.assign(J,{fase:"joga",t:0,tec,ganhou:false,w:0,ang:(Math.random()<.5?-1:1)*.16,alvo:J.x});base.classList.add("on");placar();diz(tec?"Use as setas para os lados.":"Leve a base para o lado em que a flor pende.")}
function acaba(caiu){if(J.fase!="joga")return;J.fase=caiu?"caiu":"volta";J.fim=0;base.classList.remove("on");recorde=Math.max(recorde,J.t);
  const s=br(J.t);diz(J.t>=10?`A flor abriu: ${s} segundos em pé. Esse tempo já vai na sua mensagem.`:J.t>=4?`${s} segundos em pé. Quer tentar os dez?`:caiu?"Ela tombou. Tente de novo, com movimentos curtos.":"Segure a base e continue arrastando.");mensagens()}
function passo(dt){
  if(J.fase=="joga"){J.t+=dt;const a=Math.max(-5200,Math.min(5200,(J.alvo-J.x)*150-J.v*24));J.v+=a*dt;J.x+=J.v*dt;
    const g=1+Math.min(1,J.t/3)*.4,sopro=Math.sin(J.t*1.7)*.05+Math.sin(J.t*.63+1)*.05;
    J.w+=(g*Math.sin(J.ang)-a/L*(W<700?3.2:2.2)*Math.cos(J.ang)+sopro-.7*(J.x-W/2)/(W/2)-J.w*1.2)*dt;J.ang+=J.w*dt;J.abre+=(Math.min(1,J.t/10)-J.abre)*dt*3;
    if(J.t>=10&&!J.ganhou){J.ganhou=true;diz("Dez segundos. A flor abriu!")}
    if(Math.abs(J.ang)>1.15)acaba(true)}
  else{J.fim=(J.fim||0)+dt;J.v*=Math.exp(-dt*9);J.x=lim(J.x+J.v*dt);if(J.fase!="caiu"||J.fim>.7)J.x+=(W/2-J.x)*dt*2.6;
    if(J.fase=="caiu"&&J.fim<.7){const q=Math.sign(J.ang)*1.42;J.w+=((q-J.ang)*60-J.w*9)*dt}
    else{if(J.fase!="espera"&&J.fim>2.4)J.fase="espera";const vai=CALMO?0:Math.sin(performance.now()/1100)*.05;J.w+=((vai-J.ang)*14-J.w*6.4)*dt;
      const o=J.ganhou?1:.35;J.abre+=(o-J.abre)*dt*1.6}
    J.ang+=J.w*dt}}
let ant=0,roda=false,resto=0;
function quadro(t){if(!roda)return;resto+=Math.min(.06,(t-ant)/1000);ant=t;while(resto>=1/240){passo(1/240);resto-=1/240}desenha();if(J.fase=="joga")placar();requestAnimationFrame(quadro)}
new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!roda){roda=true;ant=performance.now();requestAnimationFrame(quadro)}else if(!v){roda=false;acaba(false)}}).observe(palco);
let dx=0;const px=e=>(e.clientX-palco.getBoundingClientRect().left)/esc;
base.addEventListener("pointerdown",e=>{if(e.button)return;base.setPointerCapture(e.pointerId);dx=J.x-px(e);comeca(false)});
base.addEventListener("pointermove",e=>{if(base.hasPointerCapture(e.pointerId))J.alvo=lim(px(e)+dx)});
["pointerup","pointercancel"].forEach(n=>base.addEventListener(n,()=>{if(!J.tec)acaba(false)}));
base.addEventListener("keydown",e=>{const s={ArrowLeft:-1,ArrowRight:1}[e.key];if(s){e.preventDefault();comeca(true);J.alvo=lim(J.alvo+s*26)}else if(e.key=="Escape")acaba(false)});
base.addEventListener("blur",()=>{if(J.tec)acaba(false)});
J.abre=.35;addEventListener("resize",mede);mede();
window.reno={estado:()=>({fase:J.fase,t:+J.t.toFixed(2),ang:+J.ang.toFixed(3),x:Math.round(J.x),recorde:+recorde.toFixed(2)}),J};

/* Aparelhos */
const ap=$$("[data-ap]");
function escolhe(b){ap.forEach(o=>{const s=o==b;o.setAttribute("aria-checked",s);o.tabIndex=s?0:-1});aparelho=b.dataset.ap;$("[data-escolha]").textContent=`Sua mensagem: quero começar ${aparelho=="Cadeira"?"pela":"pelo"} ${aparelho}.`;mensagens()}
ap.forEach((b,i)=>{b.addEventListener("click",()=>escolhe(b));b.addEventListener("keydown",e=>{const s={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(s){e.preventDefault();const o=ap[(i+s+4)%4];o.focus();escolhe(o)}})});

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
