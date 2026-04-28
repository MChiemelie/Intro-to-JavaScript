function calculateGrade(score) {
  if (score >= 90 && score <= 100) {
    console.log("Grade A+");
  } else if (score >= 80 && score < 90) {
    console.log("Grade A");
  } else if (score >= 70 && score < 80) {
    console.log("Grade B");
  } else if (score >= 60 && score < 70) {
    console.log("Grade C");
  } else if (score >= 50 && score < 60) {
    console.log("Grade D");
  } else if (score >= 40 && score < 50) {
    console.log("Grade E");
  } else if (score >= 0 && score < 40) {
    console.log("Grade F");
  } else if (score < 0) {
    console.log("Grade cannot be less than 0!");
  } else if (score > 100) {
    console.log("Grade cannot be greater than 100!");
  } else {
    console.log("Invalid!");
  }
}

calculateGrade(43); // Provide the actual score to determine the grade
