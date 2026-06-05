const params = new URLSearchParams(location.search);
const type = params.get("type") || "itpassport";

const quizInfo = {
  itpassport:{
    title:"ITパスポートクイズ",
    desc:"IT基礎・経営・セキュリティ対策"
  },
  takken:{
    title:"宅建クイズ",
    desc:"宅建業法・権利関係・法令上の制限・税その他"
  },
  fp3:{
    title:"FP3級クイズ",
    desc:"ライフプラン・保険・金融・税金・不動産・相続"
  },
  boki3:{
    title:"簿記3級クイズ",
    desc:"仕訳・勘定科目・決算・財務諸表"
  },
  gyousei:{
    title:"行政書士クイズ",
    desc:"憲法・民法・行政法・商法・基礎知識"
  },
  fe:{
    title:"基本情報技術者クイズ",
    desc:"アルゴリズム・ネットワーク・DB・セキュリティ"
  }
};

const allQuestions =
  window.quizData?.[type] || window.quizData.itpassport;

const info = quizInfo[type] || quizInfo.itpassport;

document.title = info.title;

document.getElementById("pageTitle").textContent = info.title;
document.getElementById("pageDesc").textContent = info.desc;

const quizList = document.getElementById("quizList");

quizList.innerHTML = Object.keys(quizInfo).map(key => `
  <a href="?type=${key}" class="${key === type ? "active" : ""}">
    ${quizInfo[key].title}
  </a>
`).join("");

function shuffle(array){
  return [...array].sort(() => Math.random() - 0.5);
}

let questions = shuffle(allQuestions).slice(0,50);
let current = 0;
let score = 0;
let answered = false;

function showQuestion(){
  if(current >= questions.length){
    finishQuiz();
    return;
  }

  answered = false;
  const q = questions[current];

  document.getElementById("counter").textContent =
    `${current + 1} / ${questions.length}`;

  document.getElementById("score").textContent =
    `スコア: ${score}`;

  document.getElementById("question").textContent = q.q;
  document.getElementById("result").textContent = "";

  document.getElementById("progressBar").style.width =
    `${(current / questions.length) * 100}%`;

  document.getElementById("choices").innerHTML =
    shuffle(q.c).map(choice => `
      <button type="button" data-choice="${choice}">
        ${choice}
      </button>
    `).join("");

  document.querySelectorAll("#choices button").forEach(btn=>{
    btn.addEventListener("click",()=>{
      checkAnswer(btn, btn.dataset.choice);
    });
  });
}

function checkAnswer(button, choice){
  if(answered) return;
  answered = true;

  const q = questions[current];
  const buttons = document.querySelectorAll("#choices button");

  buttons.forEach(btn=>{
    btn.disabled = true;

    if(btn.dataset.choice === q.a){
      btn.classList.add("correct");
    }
  });

  if(choice === q.a){
    score++;
    button.classList.add("correct");
    document.getElementById("result").textContent = "正解！";
  }else{
    button.classList.add("wrong");
    document.getElementById("result").textContent =
      `不正解！ 正解は「${q.a}」`;
  }

  document.getElementById("score").textContent =
    `スコア: ${score}`;

  setTimeout(()=>{
    current++;
    showQuestion();
  },1200);
}

function finishQuiz(){
  document.getElementById("counter").textContent = "終了";
  document.getElementById("question").textContent = "結果発表";
  document.getElementById("progressBar").style.width = "100%";

  document.getElementById("choices").innerHTML = `
    <div class="finish">
      <p>${questions.length}問中 ${score}問正解！</p>
      <button onclick="location.reload()">もう一度遊ぶ</button>
    </div>
  `;

  document.getElementById("result").textContent = "";
}

showQuestion();