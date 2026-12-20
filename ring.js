/*This program is about creating a ring that consists of personal information about the apprentice */
const apprenticeName = "Dimitri";
const birthYear = 1995;
let isStudent = true;
let rank = "Apprentice";
let numberOfCompletedQuests = 1;
/*Now I'm adding a new variable, named "currentYear", that calculates the age of the apprentice */
const currentYear = 2026;
const ageOfApprentice = currentYear - birthYear;
let ringDescription = `Name :  ${apprenticeName};
Birth year: ${birthYear};
Status: ${isStudent};
Rank: ${rank};
Number of completed quests: ${numberOfCompletedQuests};
Current year: ${currentYear};
Age: ${ageOfApprentice};`;

console.log(ringDescription);
console.log(
  typeof apprenticeName,
  typeof birthYear,
  typeof isStudent,
  typeof rank,
  typeof numberOfCompletedQuests,
);
/*Changing two variables : rank and numberOfCompletedQuests to look at the changing results*/
rank = "Master";
numberOfCompletedQuests = 2;
ringDescription = `Name :  ${apprenticeName};
Birth year: ${birthYear};
Status: ${isStudent};
Rank: ${rank};
Number of completed quests: ${numberOfCompletedQuests};
Current year: ${currentYear};
Age: ${ageOfApprentice};`;
console.log(ringDescription);
