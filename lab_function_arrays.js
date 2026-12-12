const grades = [10, 8, 12, 7, 9, 11];

console.log("Усі оцінки студента:");
for (let i = 0; i < grades.length; i++) {
  console.log(`Оцінка ${i + 1}: ${grades[i]}`);
}
console.log("Загальна кількість оцінок:", grades.length);

function calculateAverage(grades) {
  let sum = 0;

  for (let i = 0; i < grades.length; i++) {
    sum += grades[i];
  }

  return sum / grades.length;
}

function findMaxGrade(grades) {
  let maxGrade = grades[0];

  for (let i = 1; i < grades.length; i++) {
    if (grades[i] > maxGrade) {
      maxGrade = grades[i];
    }
  }

  return maxGrade;
}

function countHighGrades(grades) {
  let count = 0;

  for (let i = 0; i < grades.length; i++) {
    if (grades[i] >= 10) {
      count++;
    }
  }

  return count;
}

function showResults(grades) {
  const average = calculateAverage(grades);
  const maxGrade = findMaxGrade(grades);
  const highGradesCount = countHighGrades(grades);

  console.log("===== АНАЛІЗ ОЦІНОК =====");
  console.log("Оцінки студента:", grades.join(", "));
  console.log("Кількість оцінок:", grades.length);
  console.log("Середній бал:", average);
  console.log("Найвища оцінка:", maxGrade);
  console.log("Кількість високих оцінок:", highGradesCount);
  console.log("=========================");
}

showResults(grades);