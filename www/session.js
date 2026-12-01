import { createGame, chooseAction, getActions } from './game.js';
export const createSession = () => ({ screen:'inicio', game:null, confirmation:null, soundEnabled:false });
export function dispatch(s, e) {
  if (e.type === 'start') return {...s, screen:'partida', game:createGame(e.scenario), confirmation:null};
  if (e.type === 'home') return {...s, screen:'inicio', game:null, confirmation:null};
  if (e.type === 'replay' && s.game) return {...s, screen:'partida', game:createGame(s.game.scenario), confirmation:null};
  if (e.type === 'toggle-sound') return {...s, soundEnabled:!s.soundEnabled};
  if (e.type === 'pause' && s.screen === 'partida') return {...s, screen:'pausa', confirmation:null};
  if (e.type === 'resume' && s.screen === 'pausa') return {...s, screen:'partida'};
  if (e.type === 'back') return s.screen === 'pausa' ? {...s, screen:'partida'} : {...s, confirmation:null};
  if (e.type === 'preview' && s.screen === 'partida' && getActions(s.game).some(a => a.id === e.actionId)) return {...s, confirmation:{turn:s.game.turn,id:e.actionId}};
  if (e.type === 'confirm' && s.screen === 'partida' && s.confirmation) { const game=chooseAction(s.game,s.confirmation); return {...s, game, confirmation:null, screen:game.turn === 30 ? 'resumo' : 'partida'}; }
  return s;
}
