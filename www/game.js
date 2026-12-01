import { SCENARIOS } from './scenarios.js';
const action = (id, label, consumesTurn = true) => ({ id, label, consumesTurn });
export function createGame(scenario = 'pernoite') {
  return { scenario: SCENARIOS[scenario] ? scenario : 'pernoite', turn: 0, batteryCharged: false, overnight: null, request: { status: 'sem-solicitacao', origin: null }, pendingOffer: null, journal: [], nights: [], consulted: false };
}
export function getActions(s) {
  if (s.turn >= 9) return [];
  if (s.pendingOffer) return [action('aceitar-oferta','Aceitar vaga',false), action('recusar-oferta','Recusar vaga',false), action('seguir-sem-aceitar','Seguir sem aceitar',false)];
  if (s.turn % 3 === 2) return [action('encerrar-noite','Encerrar a noite')];
  if (s.turn === 0) return [action('carregar-celular','Carregar o celular'),action('visitar-cras','Ir ao CRAS'),action('visitar-pop','Ir ao Centro POP'),action('falar-abordagem','Conversar com a abordagem social')];
  if (s.turn === 1) return [action('pedir-pernoite-pop','Pedir pernoite no Centro POP'),action('pedir-pernoite-abordagem','Pedir pernoite à abordagem social'),...(s.batteryCharged ? [action('ligar-156','Ligar para o 156 e conversar com a equipe')] : []),action('visitar-cras','Visitar o CRAS'),action('seguir','Seguir com o dia')];
  if (s.turn === 3) return [action('fazer-bico','Fazer o bico na feira'),action('encaminhar-documento','Buscar apoio para documentação'),action('seguir','Seguir com o dia')];
  if (s.turn === 4) return [action('pedir-continuado-pop','Pedir acolhimento continuado no Centro POP'),action('pedir-continuado-abordagem','Pedir acolhimento continuado à abordagem social'),action('seguir','Seguir com o dia')];
  const search = !s.consulted && s.request.status !== 'fixa-aceita' ? [s.request.status === 'em-espera' ? action('acompanhar-pedido','Buscar retorno do pedido') : action('consultar-disponibilidade','Consultar disponibilidade')] : [];
  return s.turn === 6 ? [action('fazer-bico','Fazer o bico na feira'),action('descansar','Descansar'),action('encaminhar-documento','Buscar apoio para documentação'),...search] : [action('preparar-bico','Preparar o próximo bico'),action('seguir','Seguir com o dia'),...search];
}
export function chooseAction(s, command) {
  const a = getActions(s).find(x => x.id === command.id);
  if (command.turn !== s.turn || !a) return s;
  const n = structuredClone(s); const { id } = command; const day = Math.floor(s.turn / 3) + 1; const period = ['Manhã','Tarde','Noite'][s.turn % 3];
  if (!a.consumesTurn) {
    if (id === 'aceitar-oferta') { n.overnight = n.pendingOffer; if (n.pendingOffer.kind === 'fixa') n.request.status = 'fixa-aceita'; }
    else if (n.pendingOffer.kind === 'fixa') n.request.status = 'em-espera';
    n.pendingOffer = null; return n;
  }
  if (id === 'encerrar-noite') {
    n.nights.push(n.overnight?.kind === 'fixa' ? 'fixa' : n.overnight?.night === day ? 'pernoite' : 'sem-vaga');
    if (n.overnight?.kind === 'pernoite') n.overnight = null;
  } else {
    let label = a.label; let contact;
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
  n.turn++; return n;
}
export function getSummary(s) {
  const pending = [];
  if (s.request.status === 'em-espera') pending.push(`Pedido de acolhimento continuado em espera — ${s.request.origin}.`);
  if (s.request.status === 'sem-solicitacao') pending.push('Não há solicitação de acolhimento continuado.');
  if (!s.journal.some(x => x.label === 'Pedido encaminhado')) pending.push('Documentação: apoio ainda não procurado nesta partida.');
  return { nights:[...s.nights], completed:s.journal.map(x => `Dia ${x.day}, ${x.period.toLowerCase()}: ${x.label}${x.contact ? ` — ${x.contact}` : ''}${x.nextStep ? ` Próximo passo: ${x.nextStep}` : ''}`), pending };
}
