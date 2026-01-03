"use strict";
import { shuffleQuestions } from "./shuffleQuestions.js";
import {TIMER,setTimer} from "./timer.js"



let questions = []
let current = 0;
let correctCount = 0;
let wrongCount = 0;
//#2
setTimer(180)
let timeLeft = TIMER;
let timerId;

document.getElementById("timer").textContent = timeLeft;
//#5
async function loadQuestions()
{
  try{
    const res = await fetch("http://localhost:3000/questions")
    if (!res.ok) throw  new Error("Не вдалося завантажити питання з сервера")
      const data = await res.json()
    questions = data
    shuffleQuestions(questions)
    showQuestion()
    startTimer()
  } catch (err)
  {
    console.error(err)
    alert("Error")
  }
} 
loadQuestions()



function startTimer() {
  timerId = setInterval(() => {
    timeLeft--;
    document.getElementById("timer").textContent = timeLeft;
    if (timeLeft <= 0) {
      clearInterval(timerId);
      endGame();
    }
  }, 1000);
}



function showQuestion() {
  if (current >= questions.length) {
    endGame();
    return;
  }
  const q = questions[current];
  document.getElementById("expr").textContent = `Вираз: ${q.expr}`;
  document.getElementById("answer").value = "";
  document.getElementById("result").textContent = "";
}

function checkAnswer() {
  const user = document.getElementById("answer").value.trim();
  const correct = questions[current].correct;

  if (user === correct) {
    correctCount++;
    document.getElementById("result").textContent = "✅ Правильно!";
  } else {
    wrongCount++;
    document.getElementById(
      "result"
    ).textContent = `❌ Неправильно! Правильна: ${correct}`;
  }

  document.getElementById("correctCount").textContent = correctCount;
  document.getElementById("wrongCount").textContent = wrongCount;

  current++;
  if (current < questions.length) {
    setTimeout(showQuestion, 1200);
  } else {
    endGame();
  }
}
//#3
document.getElementById("btn-main").addEventListener("click",checkAnswer)
document.getElementById("answer").addEventListener("keydown",(e)=>{
  if(e.key === "Enter"){
    checkAnswer()
  }
})

function endGame() {
  clearInterval(timerId);
  document.getElementById("expr").textContent = "Гру завершено!";
  document.getElementById(
    "result"
  ).innerHTML = `🏁 Результат:<br>✅ Правильних: ${correctCount}<br>❌ Помилок: ${wrongCount}`;
  document.querySelector("input").style.display = "none";
  document.querySelector("button").style.display = "none";
}


