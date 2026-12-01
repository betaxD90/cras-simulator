import { SCENARIOS } from './scenarios.js';
const action = (id, label, consumesTurn = true) => ({ id, label, consumesTurn });
export function createGame(scenario = 'pernoite') {
  return { scenario: SCENARIOS[scenario] ? scenario : 'pernoite', turn: 0, batteryCharged: false, overnight: null, request: { status: 'sem-solicitacao', origin: null }, pendingOffer: null, journal: [], nights: [], consulted: false, money: 10, pressure: 0, ties: 0, crimeJobs: 0, marketVisits: 0, supportVisits: 0, police: 0, hungerDays: 0, medicine: 0, clothing: 0, spending: { food: 0, medicine: 0, clothing: 0 }, networkReputation: 50, crimeReputation: 0, mood: 70, dirty: false, policeStops: 0, encounter: null, socialTalkDone: false, socialTalkPending: false, cooldownOffer: false, cooldownDay: 0, crimeToday: false };
}
function coreActions(s) {
  if (s.turn >= 30) return [];
  if (s.encounter === 'police') return [action('policia-explicar','Dar uma desculpa',false), action('policia-contestar','Contestar a abordagem',false)];
  if (s.encounter === 'social') return [action('vou-pensar','Vou pensar',false)];
  if (s.encounter === 'cooldown') return [action('aceitar-espera','Aceitar ficar de molho hoje',false), action('recusar-espera','Recusar e decidir por conta própria',false)];
  if (s.pendingOffer) return [action('aceitar-oferta','Aceitar vaga',false), action('recusar-oferta','Recusar vaga',false), action('seguir-sem-aceitar','Seguir sem aceitar',false)];
  if (s.turn % 3 === 2) return [action('encerrar-noite','Encerrar a noite')];
  if (s.turn === 0) return [action('carregar-celular','Carregar o celular'),action('visitar-cras','Ir ao CRAS'),action('visitar-pop','Ir ao Centro POP'),action('falar-abordagem','Conversar com a abordagem social')];
  if (s.turn === 1) return [action('pedir-pernoite-pop','Pedir pernoite no Centro POP'),action('pedir-pernoite-abordagem','Pedir pernoite à abordagem social'),...(s.batteryCharged ? [action('ligar-156','Ligar para o 156 e conversar com a equipe')] : []),action('visitar-cras','Visitar o CRAS'),action('seguir','Seguir com o dia')];
  if (s.turn === 3) return [action('fazer-bico','Fazer o bico na feira'),action('encaminhar-documento','Buscar apoio para documentação'),action('seguir','Seguir com o dia')];
  if (s.turn === 4) return [action('pedir-continuado-pop','Pedir acolhimento continuado no Centro POP'),action('pedir-continuado-abordagem','Pedir acolhimento continuado à abordagem social'),action('seguir','Seguir com o dia')];
  if (s.turn >= 9) {
    const day = Math.floor(s.turn / 3) + 1;
    const choices = s.turn % 3 === 0
      ? [action('buscar-trabalho','Procurar trabalho na feira'), action('buscar-apoio','Procurar apoio na rede'), action('descansar','Descansar')]
      : [action('bico-incerto','Esperar resposta de um bico'), action('resolver-pendencia','Resolver uma pendência'), action('seguir','Seguir com o dia')];
    return choices;
  }
  const search = !s.consulted && s.request.status !== 'fixa-aceita' ? [s.request.status === 'em-espera' ? action('acompanhar-pedido','Buscar retorno do pedido') : action('consultar-disponibilidade','Consultar disponibilidade')] : [];
  return s.turn === 6 ? [action('fazer-bico','Fazer o bico na feira'),action('descansar','Descansar'),action('encaminhar-documento','Buscar apoio para documentação'),...search] : [action('preparar-bico','Preparar o próximo bico'),action('seguir','Seguir com o dia'),...search];
}
export function crimeOffer(s) {
  const day = Math.floor(s.turn / 3) + 1;
  const role = s.crimeJobs === 0 ? 'campana' : s.crimeJobs < 3 ? 'vendedora' : 'transporte de substâncias';
  return { role, pay: 50 + (day - 2) * 15 + (s.crimeJobs === 0 ? 0 : s.crimeJobs < 3 ? 30 : 70) };
}
export function getActions(s) {
  let choices = coreActions(s);
  if (s.turn >= 30 || s.pendingOffer || s.encounter || s.turn % 3 === 2) return choices;
  const day = Math.floor(s.turn / 3) + 1;
  if (s.cooldownDay === day) choices = choices.filter(a => !['buscar-trabalho','fazer-bico','bico-incerto'].includes(a.id));
  if (day >= 3 && s.turn % 3 === 1 && s.overnight?.kind !== 'fixa') choices.push(action('pedir-pernoite-novo','Pedir pernoite para hoje'));
  if (s.dirty) choices.push(action('cuidar-aparencia','Lavar-se e cuidar das roupas',false));
  if (day >= 2 && s.turn % 3 === 1 && s.cooldownDay !== day) {
    const offer = crimeOffer(s);
    choices.unshift(action('aceitar-convite', `Aceitar: ${offer.role} por R$ ${offer.pay}`), action('recusar-convite','Recusar proposta de Nando'));
  }
  if (s.money >= 18) choices.push(action('comprar-remedio','Comprar remédio — R$ 18',false));
  if (s.money >= 25) choices.push(action('comprar-roupa','Comprar roupas — R$ 25',false));
  return choices;
}
export function chooseAction(s, command) {
  const a = getActions(s).find(x => x.id === command.id);
  if (command.turn !== s.turn || !a) return s;
  const n = structuredClone(s); const { id } = command; if (['fazer-bico','buscar-trabalho'].includes(id)) n.marketVisits++; if (['visitar-cras','buscar-apoio'].includes(id)) n.supportVisits++; const day = Math.floor(s.turn / 3) + 1; const period = ['Manhã','Tarde','Noite'][s.turn % 3];
  if (!a.consumesTurn) {
    if (id === 'policia-explicar' || id === 'policia-contestar') {
      n.police = Math.min(100, n.police + (id === 'policia-contestar' ? 15 : 0)); n.policeStops++;
      n.journal.push({day, period, label: id === 'policia-explicar' ? 'Abordagem policial: deu uma desculpa; a suspeita permaneceu' : 'Abordagem policial: contestou; a suspeita aumentou'});
      n.encounter = n.socialTalkPending ? 'social' : (n.police > 70 ? 'cooldown' : null); n.cooldownOffer = n.encounter === 'social' && n.police > 70; return n;
    }
    if (id === 'vou-pensar') { n.socialTalkDone = true; n.socialTalkPending = false; n.journal.push({day, period, label:'A assistente social ofereceu escuta para sair do crime; Joana disse que vai pensar'}); n.encounter = n.cooldownOffer && n.police > 70 ? 'cooldown' : null; n.cooldownOffer = false; return n; }
    if (id === 'aceitar-espera' || id === 'recusar-espera') { n.cooldownDay = id === 'aceitar-espera' ? day + (n.turn % 3 === 2 ? 1 : 0) : 0; n.encounter = null; n.journal.push({day, period, label:id === 'aceitar-espera' ? 'Aceitou o pedido de Nando para ficar de molho, sem crime e sem bicos no próximo dia de escolhas' : 'Recusou ficar de molho; decidirá os próximos passos'}); return n; }
    if (id === 'cuidar-aparencia') { n.dirty = false; n.networkReputation = Math.min(100,n.networkReputation + 5); n.journal.push({day, period, label:'Lavou-se e cuidou das roupas'}); return n; }
    if (id === 'comprar-remedio' || id === 'comprar-roupa') {
      const medicine = id === 'comprar-remedio', price = medicine ? 18 : 25;
      n.money -= price; n[medicine ? 'medicine' : 'clothing']++; if (!medicine) n.dirty = false; n.spending[medicine ? 'medicine' : 'clothing'] += price;
      n.journal.push({day, period, label: medicine ? 'Comprou remédio por R$ 18' : 'Comprou roupas por R$ 25'});
      return n;
    }
    if (id === 'aceitar-oferta') { n.overnight = n.pendingOffer; if (n.pendingOffer.kind === 'fixa') n.request.status = 'fixa-aceita'; }
    else if (n.pendingOffer.kind === 'fixa') n.request.status = 'em-espera';
    n.pendingOffer = null; return n;
  }
  if (id === 'encerrar-noite') {
    if (n.money >= 15) { n.money -= 15; n.spending.food += 15; n.mood = Math.min(100,n.mood + 5); n.journal.push({day, period, label:'Comprou alimentação por R$ 15'}); }
    else { n.hungerDays++; n.mood = Math.max(0,n.mood - 20); n.journal.push({day, period, label:'Não conseguiu comprar alimentação suficiente'}); }
    n.nights.push(n.overnight?.kind === 'fixa' ? 'fixa' : n.overnight?.night === day ? 'pernoite' : 'sem-vaga');
    if (n.nights.at(-1) === 'sem-vaga') n.dirty = true;
    if (!n.crimeToday) n.police = Math.max(0,n.police - 20);
    n.crimeToday = false;
    if (n.overnight?.kind === 'pernoite') n.overnight = null;
  } else {
    let label = a.label; let contact;
    if (id === 'buscar-trabalho' || id === 'fazer-bico') { const sabotaged = n.crimeJobs > 0 && day % 2 === 0; const pay = sabotaged ? 5 : 20; n.money += pay; n.networkReputation = Math.min(100,n.networkReputation + (n.dirty ? 4 : 10)); label = sabotaged ? 'Nando atrapalhou o bico na feira: Joana recebeu apenas R$ 5' : 'Trabalhou na feira: recebeu R$ 20'; }
    if (id === 'buscar-apoio') { n.ties++; label = 'Buscou apoio: combinou um retorno com a equipe'; }
    if (id === 'bico-incerto') { label = 'Esperou pelo bico, mas a vaga já havia sido preenchida'; }
    if (id === 'aceitar-convite') { const offer = crimeOffer(s); n.money += offer.pay; n.crimeJobs++; n.crimeToday = true; n.police = Math.min(100,n.police + 40); n.crimeReputation = Math.min(100,n.crimeReputation + 20); n.networkReputation = Math.max(0,n.networkReputation - 10); n.pressure += n.crimeJobs > 1 ? 2 : 1; label = `Aceitou atuar como ${offer.role}: recebeu R$ ${offer.pay}; a atenção policial aumentou`; }
    if (id === 'pedir-pernoite-novo') {
      const difficulty = (n.mood < 40 ? 1 : 0) + (n.dirty ? 1 : 0);
      if (difficulty === 2) label = 'A equipe não conseguiu encaminhar pernoite hoje; o desânimo e as barreiras no atendimento dificultaram o contato';
      else { n.pendingOffer = {kind:'pernoite',night:day}; label = 'A equipe encaminhou um pedido de pernoite para hoje'; }
    }
    if (id === 'recusar-convite') { if (n.crimeJobs) n.pressure++; label = n.crimeJobs ? 'Recusou nova proposta; Nando cobrou a ajuda anterior' : 'Recusou a proposta de Nando'; }
    if (id === 'visitar-cras') label = 'Orientação sobre Cadastro Único';
    if (id === 'encaminhar-documento') label = 'Pedido encaminhado';
    if (id === 'carregar-celular') n.batteryCharged = true;
    if (id === 'acompanhar-pedido' || id === 'consultar-disponibilidade') { label = 'Recebeu orientação para o próximo contato'; contact = n.request.origin || 'Centro POP'; n.consulted = true; }
    n.journal.push({ day, period, label, ...(contact ? { contact } : {}), ...(id === 'visitar-cras' ? { nextStep: 'Procurar o Centro POP para atendimento e orientações.' } : {}) });
    if (['pedir-pernoite-pop','pedir-pernoite-abordagem','ligar-156'].includes(id)) n.pendingOffer = { kind:'pernoite', night:1 };
    if (id.startsWith('pedir-continuado-')) {
      n.request = { status:'em-espera', origin:id.endsWith('pop') ? 'Centro POP' : 'Abordagem Social' };
      if (n.scenario !== 'espera') { n.pendingOffer = { kind:n.scenario, night:2 }; if (n.scenario === 'fixa') n.request.status = 'oferta-fixa'; }
    }
  }
  n.turn++;
  if (id === 'aceitar-convite' && n.turn < 30) {
    if (n.police >= 80 && !n.socialTalkDone) n.socialTalkPending = true;
    if (n.police > 70) n.encounter = 'police';
    else if (n.socialTalkPending) n.encounter = 'social';
  }
  return n;
}
export function getSummary(s) {
  const pending = [];
  if (s.request.status === 'em-espera') pending.push(`Pedido de acolhimento continuado em espera — ${s.request.origin}.`);
  if (s.request.status === 'sem-solicitacao') pending.push('Não há solicitação de acolhimento continuado.');
  if (!s.journal.some(x => x.label === 'Pedido encaminhado')) pending.push('Documentação: apoio ainda não procurado nesta partida.');
  return { money:s.money, networkReputation:s.networkReputation, crimeReputation:s.crimeReputation, mood:s.mood, dirty:s.dirty, policeStops:s.policeStops, police:s.police, hungerDays:s.hungerDays, medicine:s.medicine, clothing:s.clothing, spending:{...s.spending}, pressure:s.pressure, crimeJobs:s.crimeJobs, ties:s.ties, nights:[...s.nights], completed:s.journal.map(x => `Dia ${x.day}, ${x.period.toLowerCase()}: ${x.label}${x.contact ? ` — ${x.contact}` : ''}${x.nextStep ? ` Próximo passo: ${x.nextStep}` : ''}`), pending };
}
