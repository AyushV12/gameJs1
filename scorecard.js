const { getScore, getBonus } = require("./scoring");

const WINNING_SCORE = 60;

const state = {
  playerScores: {},
  teamScores: {},
  bonusScores: {}
};


function initialize(teams) {

  for (let i = 0; i < teams.length; i++) {
    const team = teams[i];

    state.teamScores[team.name] = 0;
    state.bonusScores[team.name] = 0;

    for (let j = 0; j < team.players.length; j++) {
      const player = team.players[j];

      state.playerScores[player] = 0;
    }
  }
}


function processRound(teams, playerOrder, round, roundNumber) {

  const roundPlayers = {};

  for (let i = 0; i < playerOrder.length; i++) {

    const player = playerOrder[i];
    const circle = round[i];

    state.playerScores[player] =
      state.playerScores[player] + getScore(circle, roundNumber);

    roundPlayers[player] = circle;
  }

  updateBonuses(teams, roundPlayers);
  updateTeamScores(teams);

  return getResult(roundNumber, teams);
}


function updateBonuses(teams, roundPlayers) {

  for (let i = 0; i < teams.length; i++) {

    const team = teams[i];

    const player1 = team.players[0];
    const player2 = team.players[1];

    const bonus = getBonus(
      roundPlayers[player1],
      roundPlayers[player2]
    );

    state.bonusScores[team.name] =
      state.bonusScores[team.name] + bonus;
  }
}


function updateTeamScores(teams) {

  for (let i = 0; i < teams.length; i++) {

    const team = teams[i];

    let score = 0;

    for (let j = 0; j < team.players.length; j++) {

      const player = team.players[j];

      score = score + state.playerScores[player];
    }

    state.teamScores[team.name] =
      score + state.bonusScores[team.name];
  }
}


function getWinner(teams) {

  let winner = null;

  for (let i = 0; i < teams.length; i++) {

    const team = teams[i];
    const score = state.teamScores[team.name];

    if (score >= WINNING_SCORE) {

      if (
        winner === null ||
        score > state.teamScores[winner.name]
      ) {
        winner = team;
      }
    }
  }

  return winner;
}


function getResult(roundNumber, teams) {

  const winner = getWinner(teams);

  return {
    roundNumber: roundNumber,
    teamScores: state.teamScores,
    playerScores: state.playerScores,
    bonusScores: state.bonusScores,
    winner: winner ? winner.name : null
  };
}


module.exports = {
  state,
  initialize,
  processRound,
  getWinner,
  getResult
};