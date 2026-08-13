let grade = prompt("Enter your grade: 0-100");

grade = Number(grade);

if (grade >= 80){
    console.log("Grade: A - Excellent!");
} else if (grade >= 70){
    console.log("Grade: B - Good!");
} else if (grade >= 50){
    console.log("Grade: C - Pass!");
} else {
    console.log("Grade: F - Fail");
}