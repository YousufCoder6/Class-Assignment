// q1:
var age = 22;
if (age >= 18) {
  console.log("You are eligible");
} else {
  console.log("You are not eligible");
}

// q2: 
var fullName = "muhammad yousuf";
console.log(fullName.toUpperCase());
console.log(fullName.length);
if (fullName.includes("yousuf")) {
  console.log("yousuf word is available");
} else {
  console.log("yousuf word is not available");
}

// q3:
var num = 7;
if (num === 0) {
  console.log("Zero");
} else if (num > 0) {
  console.log("Positive");
} else {
  console.log("Negative");
}

if (num % 2 === 0) {
  console.log("Even");
} else {
  console.log("Odd");
}

// q4: 
for (var i = 1; i <= 10; i++) {
  if (i % 2 !== 0) {
    continue;
  }
  console.log(i);
}

// q5: 
var students = ["Ali", "Ahmed", "Sara", "Usman"];
students.push("muhammad ahmad owais ghazi");
students.shift();
console.log(students.length);
console.log(students);

// q6:
function calculateGrade(marks) {
  if (marks >= 80) {
    return "A Grade";
  } else if (marks >= 70) {
    return "B Grade";
  } else if (marks >= 60) {
    return "C Grade";
  } else if (marks >= 50) {
    return "D Grade";
  } else {
    return "Fail";
  }
}
console.log(calculateGrade(85));
console.log(calculateGrade(74));
console.log(calculateGrade(48));

// q7:
var scores = [10, 25, 30, 45, 50, 65, 70];
var total = 0;
for (var j = 0; j < scores.length; j++) {
  if (scores[j] > 30) {
    console.log(scores[j]);
  }
  total += scores[j];
}
var average = total / scores.length;
console.log(total);
console.log(average);

// q8:
var lang = "javascript";
var vowels = 0;
for (var k = 0; k < lang.length; k++) {
  var ch = lang[k].toLowerCase();
  console.log(lang[k]);
  if (ch === "a" || ch === "e" || ch === "i" || ch === "o" || ch === "u") {
    vowels++;
  }
}
console.log(vowels);

// q9:
var nums = [12, 45, 7, 89, 34, 2, 56];
var largest = nums[0];
var smallest = nums[0];
for (var m = 1; m < nums.length; m++) {
  if (nums[m] > largest) {
    largest = nums[m];
  }
  if (nums[m] < smallest) {
    smallest = nums[m];
  }
}
console.log(largest);
console.log(smallest);