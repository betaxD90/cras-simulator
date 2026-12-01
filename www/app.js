import { getActions, getSummary } from './game.js';
import { createSession, dispatch } from './session.js';
import { SCENARIOS } from './scenarios.js';
let session=createSession(), instructions=false, offerOpen=false;
const app=document.querySelector('#app'), audio=document.querySelector('#ambient');
const actionText = {
  'visitar-cras': 'Joana encontra escuta e orientação sobre direitos, serviços e Cadastro Único. Um próximo passo fica registrado na agenda.',
  'visitar-pop': 'No Centro POP, Joana pode receber atendimento mesmo sem documentos e conhecer as possibilidades de apoio.',
  'falar-abordagem': 'Joana conversa com uma equipe de abordagem social e conhece as formas de pedir apoio.',
  'ligar-156': 'A ligação é simulada dentro do jogo. Joana conversa com a equipe e concorda em solicitar pernoite.',
  'pedir-pernoite-pop': 'Com a concordância de Joana, a equipe encaminha um pedido de pernoite à rede.',
  'pedir-pernoite-abordagem': 'Com a concordância de Joana, a equipe encaminha um pedido de pernoite à rede.',
  'pedir-continuado-pop': 'Joana concorda em pedir acolhimento continuado. O Centro POP será sua referência para retorno.',
  'pedir-continuado-abordagem': 'Joana concorda em pedir acolhimento continuado. A abordagem social será sua referência para retorno.',
  'encaminhar-documento': 'A equipe ajuda Joana a encaminhar o pedido de documentação. Esta etapa não significa que o documento já foi emitido.',
  'acompanhar-pedido': 'Joana procura o serviço de referência e recebe orientação para o próximo contato. O pedido permanece em espera.',
  'consultar-disponibilidade': 'Joana procura orientação no Centro POP. Consultar disponibilidade não cria uma solicitação de acolhimento continuado.'
};
const fiction='Bairro, horários, casos e disponibilidades são fictícios. Todos os contatos acontecem dentro do jogo.';
const esc = x => String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const button=(label, event, cls='')=>`<button class="${cls}" data-event="${event}">${label}</button>`;
function updateAudio(){ if(session.soundEnabled && session.screen==='partida' && !document.hidden) audio.play().catch(()=>{}); else audio.pause(); }
function render(){
 const s=session, g=s.game; let html='';
 if(s.screen==='inicio') html=`<div class="eyebrow">Uma história sobre escolhas e cuidado</div><h1>CRAS<br>Simulator</h1><p class="lead">Acompanhe Joana em três dias no bairro e ajude a organizar seus próximos passos.</p><div class="panel dark"><div class="eyebrow">A história de Joana</div><p>Joana está em situação de rua e quer voltar a trabalhar em uma feira. Cada período tem espaço para uma escolha.</p><p class="muted">Uma vaga confirmada pode mudar os planos do dia seguinte.</p></div>${button('Jogar','start:pernoite','primary')}<details ${instructions?'open':''} id="instructions"><summary>Como jogar e testar cenários</summary><p>Escolha uma ação por manhã, tarde e noite. Leia a confirmação antes de decidir. Pausar, consultar o mapa e voltar não consomem o período.</p><p>O CRAS oferece escuta e orientação. O Centro POP atende mesmo sem documento e pode encaminhar pedidos com a concordância de Joana. A abordagem social também pode ajudar.</p><p>Para comparar as respostas da rede ao mesmo pedido no dia 2, escolha um cenário:</p>${Object.entries(SCENARIOS).map(([id,v])=>button('Testar cenário: '+v.label,'start:'+id)).join('')}</details><p class="muted fiction">${fiction}</p>`;
 if(s.screen==='partida') {const day=Math.floor(g.turn/3)+1, per=['Manhã','Tarde','Noite'][g.turn%3]; const sleep=g.overnight?.kind==='fixa'?'Vaga fixa confirmada':g.overnight?.night===day?'Pernoite confirmado para hoje':'Sem vaga confirmada'; const req={'sem-solicitacao':'Sem solicitação','em-analise':'Em análise','em-espera':'Em espera','oferta-fixa':'Oferta de vaga fixa','fixa-aceita':'Vaga fixa aceita'}[g.request.status]; const contact=g.request.origin || (day===3?'Centro POP':null);
 html=`<div class="toolbar"><div><div class="eyebrow">A jornada de Joana</div><h2>Dia ${day} · ${per}</h2></div>${button('Pausar','pause')}</div><div class="panel dark"><div class="eyebrow">Acolhimento</div><div class="status"><strong>Onde dormir hoje</strong>${sleep}<strong>Solicitação de vaga continuada</strong>${req}${contact?`<p class="small">Referência: ${esc(contact)}</p>`:''}</div>${g.pendingOffer?button('Ver resposta da rede','offer','secondary'):''}</div><details><summary>Mapa do bairro</summary><div class="map"><span class="place">🏠 CRAS</span><span class="place">☀ Centro POP</span><span class="place">🤝 Abordagem social</span><span class="place">🧺 Feira</span></div><p class="muted">Os locais e trajetos são fictícios. Toque nas ações para escolher o próximo passo.</p></details><details><summary>Agenda de Joana (${g.journal.length})</summary>${g.journal.length?'<ul>'+g.journal.map(x=>`<li>Dia ${x.day}, ${x.period.toLowerCase()}: ${esc(x.label)}${x.contact?' — '+esc(x.contact):''}${x.nextStep?' · Próximo passo: '+esc(x.nextStep):''}</li>`).join('')+'</ul>':'<p class="muted">Suas escolhas aparecerão aqui.</p>'}</details><div class="eyebrow">Escolha para este período</div><h3>${g.pendingOffer?'A rede respondeu ao pedido':'O que Joana vai fazer?'}</h3><div class="actions">${g.pendingOffer?button('Abrir resposta da rede','offer','secondary'):getActions(g).map(a=>button(esc(a.label),'action:'+a.id)).join('')}</div><p class="muted small">Celular: ${g.batteryCharged?'carregado':'descarregado'} · Cada ação principal ocupa um período.</p>`;
 if(g.pendingOffer && offerOpen){const label=g.pendingOffer.kind==='fixa'?'uma vaga fixa de acolhimento':'um pernoite para esta noite';html+=`<div class="overlay"><section class="dialog" role="dialog" aria-modal="true" aria-labelledby="offer-title"><div class="eyebrow">Resposta da rede</div><h2 id="offer-title">Uma oferta para Joana</h2><p>A equipe informa que há ${label}. Joana decide se deseja aceitar.</p>${g.pendingOffer.kind==='pernoite' && g.request.status==='em-espera'?'<p>O pedido continuado permanece em espera.</p>':''}${getActions(g).map(a=>button(esc(a.label),'action:'+a.id,a.id==='aceitar-oferta'?'primary':'')).join('')}${button('Voltar','close-offer')}</section></div>`;}
 if(s.confirmation){const a=getActions(g).find(x=>x.id===s.confirmation.id); if(a) html+=`<div class="overlay"><section class="dialog" role="dialog" aria-modal="true" aria-labelledby="confirm-title"><div class="eyebrow">Confirmar escolha</div><h2 id="confirm-title">${esc(a.label)}?</h2>${actionText[a.id]?`<p>${esc(actionText[a.id])}</p>`:''}<p>${a.consumesTurn?`Esta escolha ocupa ${per.toLowerCase()} do dia ${day}.`:'Esta decisão não consome o período.'}</p>${button('Confirmar','confirm','primary')}${button('Voltar','back')}</section></div>`;}
 }
 if(s.screen==='pausa') html=`<div class="eyebrow">Jogo pausado</div><h1>Um momento<br>para respirar.</h1><p class="lead">Sua partida continua de onde parou.</p><div class="panel"><h3>Som ambiente</h3><p class="muted">O áudio é opcional e começa desligado.</p>${button(s.soundEnabled?'Som ambiente: ligado':'Som ambiente: desligado','toggle-sound')}</div>${button('Continuar','resume','primary')}${button('Voltar','resume')}`;
 if(s.screen==='resumo'){const sum=getSummary(g), names={fixa:'Vaga fixa',pernoite:'Pernoite','sem-vaga':'Sem vaga confirmada'};html=`<div class="eyebrow">Fim da jornada</div><h1>Os próximos<br>passos de Joana.</h1><p class="lead">Três dias de escolhas, encontros e possibilidades.</p><div class="panel dark"><h2>As três noites</h2>${sum.nights.map((n,i)=>`<div class="night"><span>Noite ${i+1}</span><strong>${names[n]}</strong></div>`).join('')}</div><div class="panel"><h2>O que aconteceu</h2><ul>${sum.completed.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><h3>Próximos passos e pendências</h3><ul>${sum.pending.map(x=>`<li>${esc(x)}</li>`).join('') || '<li>Vaga fixa confirmada durante a partida.</li>'}</ul></div><p class="muted fiction">${fiction}</p>${button('Repetir este cenário','replay','primary')}${button('Escolher outro cenário','home')}</div>`;}
 app.innerHTML=html;
 const dialog=app.querySelector('.overlay:last-of-type .dialog');
 if (dialog) dialog.querySelector('button')?.focus();
 updateAudio();
}
app.addEventListener('click',e=>{const b=e.target.closest('[data-event]');if(!b)return;const [type,arg]=b.dataset.event.split(':'); if(type==='offer'){offerOpen=true;render();return}if(type==='close-offer'){offerOpen=false;render();return} if(type==='start'){instructions=false;offerOpen=false;session=dispatch(session,{type:'start',scenario:arg});}else if(type==='action'){session=dispatch(session,{type:'preview',actionId:arg});}else {session=dispatch(session,{type});if(type==='confirm') offerOpen=!!session.game?.pendingOffer;if(type==='home') instructions=true;} render();});
app.addEventListener('toggle',e=>{if(e.target.id==='instructions')instructions=e.target.open},true);
function back(){if(session.confirmation)session=dispatch(session,{type:'back'});else if(offerOpen)offerOpen=false;else if(session.screen==='pausa')session=dispatch(session,{type:'resume'});else if(session.screen==='partida')session=dispatch(session,{type:'pause'});render()}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){e.preventDefault();back();return}
 if(e.key==='Tab'){
  const dialog=app.querySelector('.overlay:last-of-type .dialog');
  if(!dialog)return;
  const controls=[...dialog.querySelectorAll('button:not([disabled])')];
  if(!controls.length)return;
  const first=controls[0], last=controls[controls.length-1];
  if(e.shiftKey && (document.activeElement===first || !dialog.contains(document.activeElement))){e.preventDefault();last.focus()}
  else if(!e.shiftKey && (document.activeElement===last || !dialog.contains(document.activeElement))){e.preventDefault();first.focus()}
 }
});window.addEventListener('cras-native-back',back);
document.addEventListener('visibilitychange',updateAudio);
history.pushState({game:true},'','#jogo');window.addEventListener('popstate',()=>{back();history.pushState({game:true},'','#jogo')});
render();
