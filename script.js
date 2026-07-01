// Step 1 — Create Competitors

let amina = {
  name: "Amina",
  books: ["HTML", "CSS"],
  totalPages: [200, 340],
  pagesRead: [141, 70],
};
let ali = {
  name: "Ali",
  books: ["Javascript", "React"],
  totalPages: [250, 150],
  pagesRead: [200, 100],
};
let zahra = {
  name: "Zahra",
  books: ["Math", "Dari"],
  totalPages: [220, 256],
  pagesRead: [200, 200],
};
let rana = {
  name: "Rana",
  books: ["Biology", "Physic"],
  totalPages: [290, 402],
  pagesRead: [90, 299],
};

let competitors = [amina, ali, zahra, rana];

for (let i = 0; i < competitors.length; i++) {
  console.log(
    `Competitors: ${competitors[i].name}, Books that read: ${competitors[i].books.join(", ")}`,
  );
}

//Step 2 — Required Functions

function calculateProgress(pagesRead, totalPages) {
  let progress = (pagesRead / totalPages) * 100;
  return Math.round(progress);
}

function calculateTotalPagesRead(pagesReadArray) {
  let total = 0;
  for (let i = 0; i < pagesReadArray.length; i++) {
    total += pagesReadArray[i];
  }
  return total;
}

function calculateCompletionRate(pagesReadArray, totalPagesArray) {
  let sumProgress = 0;
  for (let i = 0; i < pagesReadArray.length; i++) {
    sumProgress += calculateProgress(pagesReadArray[i], totalPagesArray[i]);
  }
  let average = sumProgress / pagesReadArray.length;
  return Math.round(average);
}

function awardPoints(totalPages, completionRate) {
  return totalPages + completionRate * 2;
}

console.log(calculateProgress(200, 241));
console.log(calculateTotalPagesRead([57, 150]));
console.log(calculateCompletionRate([200, 50], [45, 231]));
console.log(awardPoints(90, 200));

//Step 3 — Loop Through Competitors

for (let i = 0; i < competitors.length; i++) {
  let person = competitors[i];
  let totalRead = calculateTotalPagesRead(person.pagesRead);
  let completionRate = calculateCompletionRate(
    person.pagesRead,
    person.totalPages,
  );
  let score = awardPoints(totalRead, completionRate);

  let title;
  if (totalRead >= 400) {
    title = "Reading star";
  } else if (totalRead >= 250) {
    title = "Dedicated Reader";
  } else {
    title = "Rising Reader";
  }
  console.log(
    `${person.name}, ${totalRead} pages read, ${completionRate}% average completion, Final Score: ${score} (${title})`,
  );
}

//Step 4 — Leaderboard & Winner

let allScores = [];
let allNames = [];

for (let i = 0; i < competitors.length; i++) {
  let person = competitors[i];
  let totalRead = calculateTotalPagesRead(person.pagesRead);
  let completionRate = calculateCompletionRate(
    person.pagesRead,
    person.totalPages,
  );
  let score = awardPoints(totalRead, completionRate);
  allScores.push(score);
  allNames.push(person.name);
}

let highestScore = allScores[0];
for (let i = 1; i < allScores.length; i++) {
  if (allScores[i] > highestScore) {
    highestScore = allScores[i];
  }
}

let winnerIndex = allScores.indexOf(highestScore);
let winnerName = allNames[winnerIndex];

console.log(`🏆 Champion: ${winnerName} with ${highestScore} points!`);
