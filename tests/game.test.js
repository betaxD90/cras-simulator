import test from 'node:test';
import assert from 'node:assert/strict';
import {createGame,getActions,chooseAction,getSummary} from '../www/game.js';
import {createSession,dispatch} from '../www/session.js';
const doIt=(s,id)=>chooseAction(s,{turn:s.turn,id});
const has=(s,id)=>getActions(s).some(a=>a.id===id);
function through(s,ids){for(const id of ids){assert.ok(has(s,id),`${id} unavailable at ${s.turn}`);s=doIt(s,id)}return s}
test('rotas presenciais, bateria, CRAS e confirmação duplicada',()=>{for(const id of ['carregar-celular','visitar-cras','visitar-pop','falar-abordagem']){let s=doIt(createGame(),id);assert.ok(has(s,'pedir-pernoite-pop')&&has(s,'pedir-pernoite-abordagem'));assert.equal(has(s,'ligar-156'),id==='carregar-celular');if(id==='visitar-cras')assert.equal(s.journal[0].label,'Orientação sobre Cadastro Único');assert.equal(chooseAction(s,{turn:0,id}),s)}});
test('três cenários preservam história e mudam a terceira manhã',()=>{for(const [scenario,nights] of Object.entries({fixa:['pernoite','fixa','fixa'],pernoite:['pernoite','pernoite','sem-vaga'],espera:['pernoite','sem-vaga','sem-vaga']})){let s=through(createGame(scenario),['visitar-cras','pedir-pernoite-pop','aceitar-oferta','encerrar-noite','fazer-bico','pedir-continuado-pop']);if(s.pendingOffer)s=doIt(s,'aceitar-oferta');s=doIt(s,'encerrar-noite');assert.equal(has(s,'acompanhar-pedido'),scenario!=='fixa');if(scenario!=='fixa'){s=doIt(s,'acompanhar-pedido');assert.equal(s.journal.at(-1).contact,'Centro POP');assert.equal(s.request.status,'em-espera')}else s=doIt(s,'fazer-bico');s=through(s,['preparar-bico','encerrar-noite']);assert.deepEqual(getSummary(s).nights,nights);assert.equal(doIt(s,'encerrar-noite'),s)}});
test('ofertas recusadas e seguir sem aceitar preservam pedido e turno',()=>{for(const decision of ['recusar-oferta','seguir-sem-aceitar']){let s=through(createGame('fixa'),['visitar-pop','seguir','encerrar-noite','encaminhar-documento','pedir-continuado-abordagem',decision]);assert.equal(s.turn,5);assert.equal(s.request.status,'em-espera');assert.equal(s.request.origin,'Abordagem Social');assert.equal(doIt(s,'encerrar-noite').nights[1],'sem-vaga')}});
test('bico mantém consulta à tarde mesmo sem pedido',()=>{let s=through(createGame(),['visitar-pop','seguir','encerrar-noite','seguir','seguir','encerrar-noite','fazer-bico','consultar-disponibilidade']);assert.equal(s.journal.at(-1).contact,'Centro POP');assert.equal(s.request.status,'sem-solicitacao');assert.ok(!has(s,'consultar-disponibilidade'))});
test('sessão preserva turno ao voltar e pausar e repetição limpa',()=>{let s=dispatch(createSession(),{type:'start',scenario:'fixa'});s=dispatch(s,{type:'preview',actionId:'visitar-cras'});s=dispatch(s,{type:'back'});assert.equal(s.game.turn,0);s=dispatch(s,{type:'pause'});s=dispatch(s,{type:'resume'});s=dispatch(s,{type:'preview',actionId:'visitar-cras'});s=dispatch(s,{type:'confirm'});s=dispatch(s,{type:'confirm'});assert.equal(s.game.turn,1);s=dispatch(s,{type:'replay'});assert.equal(s.game.turn,0);assert.deepEqual(s.game.journal,[]);assert.equal(s.game.scenario,'fixa')});

test('orientação do CRAS registra próximo passo na agenda e no resumo',()=>{const s=doIt(createGame(),'visitar-cras'); assert.match(s.journal[0].nextStep,/Centro POP/); assert.match(getSummary(s).completed[0],/Próximo passo: Procurar o Centro POP/)});

test('o pernoite exige pedido e é registrado apenas ao encerrar a noite',()=>{
  for(const scenario of ['fixa','pernoite','espera']){
    let s=through(createGame(scenario),['visitar-pop','pedir-pernoite-abordagem']);
    assert.deepEqual(s.pendingOffer,{kind:'pernoite',night:1});
    assert.equal(has(s,'encerrar-noite'),false);
    s=doIt(s,'aceitar-oferta');
    assert.equal(s.turn,2); assert.deepEqual(s.nights,[]);
    s=doIt(s,'encerrar-noite');
    assert.equal(s.overnight,null); assert.deepEqual(s.nights,['pernoite']);
    const without=through(createGame(scenario),['visitar-pop','seguir','encerrar-noite']);
    assert.deepEqual(without.nights,['sem-vaga']);
  }
});
test('a decisão de buscar retorno compete com a manhã e ocorre apenas uma vez',()=>{
  const morning=through(createGame('espera'),['visitar-cras','seguir','encerrar-noite','seguir','pedir-continuado-abordagem','encerrar-noite']);
  assert.ok(has(morning,'fazer-bico') && has(morning,'acompanhar-pedido'));
  const searched=doIt(morning,'acompanhar-pedido');
  assert.equal(searched.journal.at(-1).contact,'Abordagem Social');
  assert.equal(has(searched,'acompanhar-pedido'),false);
  const worked=doIt(morning,'fazer-bico');
  assert.ok(has(worked,'acompanhar-pedido'));
});
test('fechar oferta preserva a oferta e repetir reinicia a partida',()=>{
  let s=dispatch(createSession(),{type:'start',scenario:'pernoite'});
  for(const id of ['visitar-pop','pedir-pernoite-pop']){
    s=dispatch(s,{type:'preview',actionId:id}); s=dispatch(s,{type:'confirm'});
  }
  const offer=s.game.pendingOffer;
  s=dispatch(s,{type:'back'});
  assert.deepEqual(s.game.pendingOffer,offer); assert.equal(s.game.turn,2);
  s=dispatch(s,{type:'replay'});
  assert.equal(s.game.turn,0); assert.equal(s.game.pendingOffer,null); assert.deepEqual(s.game.nights,[]);
});



test('crime aumenta reputação e suspeita; bico melhora a relação com a rede',()=>{
  let s=createGame(); s.turn=4;
  assert.match(getActions(s)[0].label,/campana por R\$ 50/);
  s=doIt(s,'aceitar-convite'); assert.equal(s.police,40); assert.equal(s.networkReputation,40); assert.equal(s.crimeReputation,20);
  s.turn=9; const money=s.money; s=doIt(s,'buscar-trabalho');
  assert.equal(s.money,money+5); assert.equal(s.networkReputation,50); assert.match(s.journal.at(-1).label,/atrapalhou/);
});

test('enquadro acima de 70, conversa aos 80 e espera com queda diária',()=>{
  let s=createGame(); s.turn=4; s=doIt(s,'aceitar-convite');
  s.turn=7; s=doIt(s,'aceitar-convite'); assert.equal(s.police,80); assert.equal(s.encounter,'police');
  s=doIt(s,'policia-contestar'); assert.equal(s.police,95); assert.equal(s.encounter,'social');
  s=doIt(s,'vou-pensar'); assert.equal(s.encounter,'cooldown'); assert.ok(s.socialTalkDone);
  s=doIt(s,'aceitar-espera'); assert.equal(s.cooldownDay,4);
  s=doIt(s,'encerrar-noite');
  assert.equal(has(s,'buscar-trabalho'),false); assert.equal(has(s,'aceitar-convite'),false);
  s=doIt(s,'buscar-apoio'); s=doIt(s,'seguir'); s=doIt(s,'encerrar-noite'); assert.equal(s.police,75);
});

test('fome e noite na rua afetam ânimo e aparência; cuidado reverte roupas sujas',()=>{
  let s=createGame(); s.money=0; s.turn=2; s=doIt(s,'encerrar-noite');
  assert.equal(s.mood,50); assert.equal(s.dirty,true);
  s=doIt(s,'cuidar-aparencia'); assert.equal(s.dirty,false); assert.equal(s.networkReputation,55);
  s.dirty=true; s.mood=20; s.turn=7; s=doIt(s,'pedir-pernoite-novo'); assert.equal(s.pendingOffer,null);
});

test('alimentação, remédio e roupas são pagos e falta de comida fica registrada',()=>{
  let s=createGame(); s.money=70; s.turn=3;
  s=doIt(s,'comprar-remedio'); s=doIt(s,'comprar-roupa');
  assert.equal(s.turn,3); assert.equal(s.money,27);
  s.turn=5; s=doIt(s,'encerrar-noite'); assert.equal(s.money,12);
  s.turn=8; s=doIt(s,'encerrar-noite'); assert.equal(s.hungerDays,1);
  assert.deepEqual(s.spending,{food:15,medicine:18,clothing:25});
  assert.equal(has(s,'comprar-remedio'),false);
});

test('partida chega ao resumo após dez noites',()=>{
  let session=dispatch(createSession(),{type:'start',scenario:'espera'});
  while(session.screen==='partida'){
    const g=session.game;
    const id=g.encounter==='police'?'policia-explicar':g.encounter==='social'?'vou-pensar':g.encounter==='cooldown'?'recusar-espera':g.pendingOffer?'recusar-oferta':g.turn%3===2?'encerrar-noite':(Math.floor(g.turn/3)>=1 && g.turn%3===1)?'aceitar-convite':getActions(g)[0].id;
    session=dispatch(session,{type:'preview',actionId:id}); session=dispatch(session,{type:'confirm'});
  }
  assert.equal(session.game.turn,30); assert.equal(session.game.nights.length,10);
  assert.equal(session.game.crimeJobs,9); assert.equal(getActions(session.game).length,0);
});

test('memórias dos encontros mudam somente em ações confirmadas e reiniciam',()=>{
  let session=dispatch(createSession(),{type:'start',scenario:'pernoite'});
  session=dispatch(session,{type:'preview',actionId:'visitar-cras'});
  session=dispatch(session,{type:'back'}); assert.equal(session.game.supportVisits,0);
  session=dispatch(session,{type:'preview',actionId:'visitar-cras'}); session=dispatch(session,{type:'confirm'});
  assert.equal(session.game.supportVisits,1); assert.equal(session.game.turn,1);
  let game=createGame(); game.turn=3; game=doIt(game,'fazer-bico'); assert.equal(game.marketVisits,1);
  assert.equal(chooseAction(game,{turn:3,id:'fazer-bico'}),game);
  session=dispatch(session,{type:'replay'}); assert.equal(session.game.supportVisits,0); assert.equal(session.game.marketVisits,0);
});
