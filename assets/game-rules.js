(function (root, factory) {
  const rules = factory();
  if (typeof module === 'object' && module.exports) module.exports = rules;
  if (root) root.ClonyRules = rules;
})(typeof globalThis === 'object' ? globalThis : this, function () {
  'use strict';
  function nextOrder(count, previousLast, random = Math.random) {
    const order = Array.from({length: count}, (_, i) => i);
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    if (count > 1 && order[0] === previousLast) [order[0], order[1]] = [order[1], order[0]];
    return order;
  }
  function prepareRound(game, random = Math.random) {
    if (game.orderTurn === game.turn) return;
    game.orderTurn = game.turn;
    game.order = game.nextOrder || nextOrder(game.names.length, game.lastPlayer, random);
    game.nextOrder = Math.floor(game.turn / game.names.length) + 1 < game.rounds
      ? nextOrder(game.names.length, game.order[game.order.length - 1], random) : null;
  }
  function nextPlayer(game) {
    if (game.turn + 1 >= game.names.length * game.rounds) return null;
    const position = game.turn % game.names.length;
    return position + 1 < game.names.length ? game.order[position + 1] : game.nextOrder[0];
  }
  function remainingTime(deadline, now) { return Math.max(0, deadline - now); }
  function defaultPlayers(names, count, makeDefault) {
    return Array.from({length: count}, (_, i) => names[i] || makeDefault(i));
  }
  function dealImposter(count, random = Math.random) {
    return {
      oddPlayer: Math.floor(random() * count),
      mainTopic: Math.floor(random() * 2)
    };
  }
  function skipQuestion(game, player, usedQuestions) {
    if (!game.skipLeft || !game.pool.some(question => !usedQuestions.has(question))) return false;
    game.skipLeft = 0;
    game.scores[player] -= 0.5;
    return true;
  }
  function wheelStage(mode, remaining) {
    return mode === 'eliminate' && remaining === 2 ? 'final-spin' : 'regular';
  }
  return {nextOrder, prepareRound, nextPlayer, remainingTime, defaultPlayers, dealImposter, skipQuestion, wheelStage};
});
