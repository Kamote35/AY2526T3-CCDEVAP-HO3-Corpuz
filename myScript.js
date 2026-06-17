let num1, num2, operator, correctAnswer;
let score = 0;

const operators = ["+", "-", "*"];

function randomQuestion() {

  num1 = Math.trunc(Math.random() * 11);
  num2 = Math.trunc(Math.random() * 11);

  operator = operators[Math.floor(Math.random() * operators.length)];
  const operation = (operator, a, b) => {
    switch (operator) {
      case "+": return a + b;
      case "-": return a - b;
      case "*": return a * b;
    }
  }
  
  let x = document.getElementById("question");
  x.innerHTML = num1 + " " + operator + " " + num2;

  correctAnswer = operation(operator, num1, num2);
}
randomQuestion();
console.log(num1 + " " + operator + " " + num2 + " = " + correctAnswer);


function checkAnswer() {
  if (parseInt(document.getElementById("answer").value) == parseInt(correctAnswer)) {
  score += 1;
  
    if (score < 5) {
      document.getElementById("score").innerHTML = "Score: " + score;
      document.getElementById("message").innerHTML = "Correct!";
      document.getElementById("message").style.color = "green";
    }
    else {
      document.getElementById("div-success").style.display = "block";
      document.getElementById("div-questions").style.display = "none";
    }
  }
  else {
    document.getElementById("message").innerHTML = "Wrong! Correct answer was " + correctAnswer;
    document.getElementById("message").style.color = "red";
  }
  document.getElementById("answer").value = "";
  randomQuestion();
}

function playAgain() {
  score = 0;
  document.getElementById("score").innerHTML = "Score: " + score;
  document.getElementById("div-success").style.display = "none";
  document.getElementById("div-questions").style.display = "block";
}

