const loginBtn = document.getElementById("loginBtn");
const examDiv = document.getElementById("exam");
const loginCard = document.getElementById("loginCard");
const studentNameSpan = document.getElementById("studentName");
const questionsGrid = document.getElementById("questionsGrid");
const submitBtn = document.getElementById("submitBtn");
const resultDiv = document.getElementById("result");

// Sample Question Bank (only 5 shown, extend to 100)
const questions = [
  {q:"What does CPU stand for?", options:["Central Process Unit","Central Processing Unit","Computer Personal Unit","Control Processing Unit"], correct:1},
  {q:"Which device is used to display output?", options:["Keyboard","Monitor","Mouse","Scanner"], correct:1},
  {q:"Which key is used to delete text?", options:["Ctrl","Shift","Delete","Alt"], correct:2},
  {q:"Which language is understood by the computer?", options:["Binary","English","Python","C"], correct:0},
  {q:"What is the brain of the computer?", options:["Monitor","CPU","Keyboard","Mouse"], correct:1}
];

// Repeat to simulate 100 questions
while (questions.length < 10) {
  questions.push(...questions.slice(0,5));
}
// Render questions
function renderQuestions() {
  questionsGrid.innerHTML = "";
  questions.forEach((qObj, idx) => {
    const card = document.createElement("div");
    card.className = "qcard";

    const qno = document.createElement("div");
    qno.className = "qno";
    qno.textContent = "Q"+(idx+1);

    const qtxt = document.createElement("div");
    qtxt.className = "qtxt";
    qtxt.textContent = qObj.q;

    const optsDiv = document.createElement("div");
    optsDiv.className = "opts";