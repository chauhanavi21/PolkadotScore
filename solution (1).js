function computePolkadotScore(art) {
  const lines = art.split("\n");
  let lipsStart = -1;
  let lipsEnd = -1;
  const BANNED = new Set(["'", ",", "-"]);

  for (const line of lines) {
    const slashIdx = line.indexOf("/\\");
    if (slashIdx === -1) continue;
    lipsStart = slashIdx;
    let lastParen = -1;
    for (let x = lipsStart; x < line.length; x++) {
      if (line[x] === ")") lastParen = x;
    }
    lipsEnd = lastParen;
    break;
  }
  let numPupilChars = 0;
  for (const line of lines) {
    const count = [...line].filter((c) => c === "•").length;
    if (count === 2) {
      numPupilChars = count;
      break;
    }
  }
  let dotsInside = 0;
  let dotsOutside = 0;

  for (const line of lines) {
    for (let x = 0; x < line.length; x++) {
      if (line[x] !== "O") continue;
      if (x >= lipsStart && x <= lipsEnd) {
        dotsInside++;
      } else {
        dotsOutside++;
      }
    }
  }

  return dotsOutside + dotsInside * numPupilChars;
}

const fs = require("fs");
const art = fs.readFileSync("angelica.txt", "utf8");
console.log("Score:", computePolkadotScore(art));
