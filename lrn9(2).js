const averageGrade = 85;

switch (true) {
  case averageGrade < 0 || averageGrade > 100 || Number.isNaN(averageGrade):
    console.log("Некоректна оцінка");
    break;
  case averageGrade < 60:
    console.log("Незадовільно");
    break;
  case averageGrade <= 70:
    console.log("Задовільно");
    break;
  case averageGrade <= 80:
    console.log("Добре");
    break;
  case averageGrade <= 90:
    console.log("Дуже добре");
    break;
  default:
    console.log("Відмінно");
    break;
}