const BASE_SCORES = {
  A: 5,
  B: 4,
  C: 3,
  D: 2,
  E: 1,
  F: 0
};

const SYNCHRONICITY_BONUS = 2;

function getScore(circle, roundNumber) {
  if (!BASE_SCORES.hasOwnProperty(circle)) {
    throw new Error(`Invalid circle: ${circle}`);
  }

  if (circle === "F") {
    return 0;
  }

  return BASE_SCORES[circle] + roundNumber - 1;
}

function getBonus(firstCircle, secondCircle) {
  return firstCircle === secondCircle
    ? SYNCHRONICITY_BONUS
    : 0;
}

module.exports = {
  getScore,
  getBonus
};