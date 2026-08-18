const fs = require("fs");

const {
  initialize,
  processRound
} = require("./scorecard");

const { formatRound } = require("./formatter");

const input = JSON.parse(
  fs.readFileSync("./input.json", "utf8")
);

const {
  teams,
  playerOrder,
  rounds
} = input;

initialize(teams);

for (let i = 0; i < rounds.length; i++) {
  const result = processRound(
    teams,
    playerOrder,
    rounds[i],
    i + 1
  );

  console.log(formatRound(result));

  if (result.winner) {
    break;
  }
}