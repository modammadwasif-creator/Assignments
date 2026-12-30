
let dayNumber = 3;

switch (dayNumber) {
  case 1:
    console.log("Monday");
    break;
  case 2:
    console.log("Tuesday");
    break;
  case 3:
    console.log("Wednesday");
    break;
  case 4:
    console.log("Thursday");
    break;
  case 5:
    console.log("Friday");
    break;
  case 6:
    console.log("Saturday");
    break;
  case 7:
    console.log("Sunday");
    break;
  default:
    console.log("Invalid number! 1 se 7 tak likhein.");
}






let monthNumber = 12;

switch (monthNumber) {
  case 1:
    console.log("January");
    break;
  case 2:
    console.log("February");
    break;
  case 3:
    console.log("March");
    break;
  case 4:
    console.log("April");
    break;
  case 5:
    console.log("May");
    break;
  case 6:
    console.log("June");
    break;
  case 7:
    console.log("July");
    break;
  case 8:
    console.log("August");
    break;
  case 9:
    console.log("September");
    break;
  case 10:
    console.log("October");
    break;
  case 11:
    console.log("November");
    break;
  case 12:
    console.log("December");
    break;
  default:
    console.log("Invalid number! 1 se 12 tak likhein.");
}






let num1 = 20;
let num2 = 5;
let operator = "/";

switch (operator) {
  case "+":
    console.log("Result: " + (num1 + num2));
    break;
  case "-":
    console.log("Result: " + (num1 - num2));
    break;
  case "*":
    console.log("Result: " + (num1 * num2));
    break;
  case "/":
    if (num2 === 0) {
      console.log("Zero se divide nahi kar sakte.");
    } else {
      console.log("Result: " + (num1 / num2));
    }
    break;
  default:
    console.log("Invalid operator!");
}






let number = 4;

switch (number) {
  case 1:
    console.log("One");
    break;
  case 2:
    console.log("Two");
    break;
  case 3:
    console.log("Three");
    break;
  case 4:
    console.log("Four");
    break;
  case 5:
    console.log("Five");
    break;
  default:
    console.log("Invalid number! 1 se 5 tak likhein.");
}






let grade = "B";

switch (grade) {
  case "A":
    console.log("Excellent!");
    break;
  case "B":
    console.log("Very Good!");
    break;
  case "C":
    console.log("Good, lekin aur mehnat karein.");
    break;
  case "D":
    console.log("Improvement ki zaroorat hai.");
    break;
  default:
    console.log("Invalid grade!");
}







let color = "red";

switch (color) {
  case "red":
    console.log("Stop!");
    break;
  case "yellow":
    console.log("Get ready / Slow down.");
    break;
  case "green":
    console.log("Go!");
    break;
  default:
    console.log("Invalid color!");
}
