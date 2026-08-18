function formatSection(title, scores) {
  let output = `${title}\n`;
  output += "-".repeat(20) + "\n";

  Object.entries(scores).forEach(([name, score]) => {
    output += `${name}: ${score}\n`;
  });

  return output;
}

function formatRound(result) {
  let output = `Round ${result.roundNumber}\n\n`;

  output += formatSection(
    "Team Scores",
    result.teamScores
  );

  output += "\n";

  output += formatSection(
    "Individual Scores",
    result.playerScores
  );

  output += "\n";

  output += formatSection(
    "Bonus Points",
    result.bonusScores
  );

  if (result.winner) {
    output += `\nGame over. ${result.winner} won!!!\n`;
  }

  return output;
}

module.exports = {
  formatRound
};