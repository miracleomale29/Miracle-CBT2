
"use strict";

// ================= USERS =================
let users = {
    "gift ibrahim": {
    password: "gift",
    image: "gift.png",
    matric:"20HP2030",
    faculty:"Faculty of Basic Medical Sciences",
    department:"Pharmacology",
    programme:"B.Sc. Pharmacology"
  },
  "miracle omale": {
  password: "miracle29",
  image: "miracle.png",
  matric: "27HP1021",
  faculty: "Faculty of Basic Medical Sciences",
  department: "Human Physiology",
  programme: "B.Sc. Human Physiology"
},

"sumaila onuh": {
  password: "sumaila01",
  image: "sumaila.png",
  matric: "27HP1022",
  faculty: "Faculty of Basic Medical Sciences",
  department: "Human Physiology",
  programme: "B.Sc. Human Physiology"
},

"ahmed baba": {
  password: "ahmed2",
  image: "ahmed.png",
  matric: "27HP1023",
  faculty: "Faculty of Basic Medical Sciences",
  department: "Human Physiology",
  programme: "B.Sc. Human Physiology"
},

"friday": {
  password: "friday001",
  image: "friday.png",
  matric: "27HP1024",
  faculty: "Faculty of Basic Medical Sciences",
  department: "Human Physiology",
  programme: "B.Sc. Human Physiology"
}
};
let currentUser = "";
let currentUserData = {};
// Initial welcome popup removed to prevent error on page load before login.
// It will be shown properly inside checkLogin function.

// ================= NAVIGATION =================
function showScreen(id){
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");

  let logo = document.getElementById("mainLogo");

  // ✅ Always show by default
  logo.style.display = "block";
  window.scrollTo(0, 0);
}

function openStudent(){ showScreen("studentPage"); }
function openAdmin(){ showScreen("adminPage"); }
function goHome(){ showScreen("homePage"); }
function goBack(){ showScreen("homePage"); }

// ================= LOGIN =================
const messages = [
  "🔥 Ready to push your limits today? Every question you answer brings you closer to mastery. Stay focused and keep improving!",
  
  "📘 Welcome back! Consistency is your superpower. Take it one question at a time and watch your confidence grow.",
  
  "🚀 Great to see you again! Small progress daily leads to big success. Let’s make today count!",
  
  "💡 Remember: mistakes are part of learning. Stay calm, think smart, and give your best shot!",
  
  "🏆 You’re on a journey to excellence. Stay disciplined, stay sharp, and keep moving forward!",
  "🔥 Ready to push your limits today? Remember, success doesn’t come from what you do once in a while, it comes from what you do consistently. Every question you answer is building your confidence and sharpening your mind. Stay focused, avoid distractions, and give your best effort.",

"📘 Welcome back! This is your opportunity to improve. Don’t rush through questions — understand them. Learning is not about speed, it’s about accuracy and consistency. Even if you make mistakes, learn from them and come back stronger.",

"🚀 You showed up again — that’s how winners are made. Every session you complete is one step closer to your goal. Stay disciplined, stay focused, and treat this like the real exam. Your future depends on what you do today.",

"💡 Don’t just answer questions, understand them. The goal is not to finish fast, but to finish well. Mistakes are part of the journey, so don’t be discouraged. Learn, adjust, and improve with every attempt.",

"🏆 You are on a journey to success. It might not be easy, but it will be worth it. Stay consistent, stay determined, and don’t give up. Every effort you put in today is an investment in your future.",

"📈 Progress is not always visible immediately, but it is always happening. Keep practicing, keep learning, and trust the process. One day, all your effort will pay off and you’ll be glad you didn’t stop.",

"💪 Discipline is more powerful than motivation. There will be days you don’t feel like studying, but those are the days that matter the most. Show up, do the work, and keep moving forward.",

"🎯 Stay focused on your goal. Distractions will always be there, but your success depends on your ability to stay committed. Take each question seriously and give it your full attention.",

"🔥 You didn’t come this far to stop now. Keep pushing, keep practicing, and keep believing in yourself. You are capable of more than you think.",

"📊 Treat every question like it matters — because it does. This is your training ground. The more effort you put in here, the easier the real exam will be.",

"🚀 You are building something great. It may not be perfect yet, but with consistency, it will improve. Keep going, don’t slow down.",

"💡 Success is built on understanding, not memorizing. Take time to think, analyze, and learn properly. That’s what will make the difference in the exam hall.",

"🏆 Great students are not born, they are made through practice and discipline. Keep showing up, keep learning, and keep improving.",

"📘 Every mistake you make is a lesson. Don’t fear mistakes — use them to grow. That’s how you get better.",

"🔥 Focus, discipline, and consistency — these are your tools for success. Use them well, and nothing will stop you.",
"🔥 You’re here again — that already sets you apart. Many people talk about success, but few are willing to do the work. Take this session seriously. Focus on each question, think deeply, and give your best. This is how confidence is built, step by step.",

"📘 Learning is not about rushing, it’s about understanding. Take your time with each question. If you get it wrong, don’t feel bad — feel challenged. That mistake is teaching you something valuable. Improve from it and keep moving forward.",

"🚀 You are getting better whether you notice it or not. Every attempt is shaping your thinking and sharpening your accuracy. Stay consistent. The results you want are closer than you think.",

"💡 Don’t let one difficult question shake your confidence. Stay calm, skip if needed, and come back to it. Smart students don’t panic — they adapt. Keep your mind steady and focused.",

"🏆 Success in exams is not magic. It’s built through repetition, correction, and discipline. Practice daily, review your mistakes, and aim to improve just a little every time.",

"📈 Your progress is like a staircase — step by step. Don’t expect instant perfection. Focus on improvement, not perfection. Keep climbing.",

"💪 There will be days you feel tired or unmotivated. Those are the days that define you. Push through anyway. Discipline will carry you where motivation cannot.",

"🎯 Focus on this moment. Not yesterday, not tomorrow — now. Answer carefully, think clearly, and give your full attention. That’s how top students operate.",

"🔥 You are capable of doing better than your last attempt. Challenge yourself. Don’t settle for average when you can improve.",

"📊 Treat this like the real exam. Sit properly, avoid distractions, and stay serious. The habits you build here will show up in the real test.",

"🚀 Every question is an opportunity — to learn, to improve, and to grow. Don’t waste it. Give it your full effort.",

"💡 Understanding beats cramming. If you understand a concept, you can answer any variation of the question. Focus on deep learning.",

"🏆 Winners don’t quit when it gets hard. They adjust, learn, and keep going. Be that student.",

"📘 Revision is powerful. What you forget today, revise tomorrow. Keep reinforcing your knowledge.",

"🔥 Stay consistent. Even if it’s small progress, it counts. What matters is that you keep moving forward.",

"💪 Don’t compare yourself to others. Focus on your own growth. Are you better than yesterday? That’s what matters.",

"🎯 Accuracy first, speed later. Build your understanding, then work on answering faster.",

"📈 Improvement is a process. Trust it. Stay patient and keep working.",

"🚀 You’re closer than you think. Don’t give up now.",

"💡 Your future self is depending on what you do today. Make it count.",

"😂 Even if this question stress you, no worry — na practice. Next time, you go understand am better.",

"😏 Exam no go easy, but you fit make am look easy with enough practice.",

"🔥 No dulling. Read, practice, improve — repeat.",

"💪 Hard work no dey fail. Keep going.",

"🎯 One correct answer at a time. That’s how big scores are built."
];
// ================= LOGIN (UPDATED) =================
function checkLogin(){
  let name = document.getElementById("studentName").value.trim().toLowerCase();
  let password = document.getElementById("studentPassword").value;

  // Get users from localStorage if available, otherwise use default
  let savedUsers = JSON.parse(localStorage.getItem("cbtUsers")) || users;
  
  // Merge any new default users with saved users
  let mergedUsers = {...users, ...savedUsers};

  if(mergedUsers[name] && mergedUsers[name].password === password){
    let displayName = name.replace(/\b\w/g, l => l.toUpperCase());
    currentUser = displayName;
    currentUserData = mergedUsers[name];
    
    // Save merged users back
    localStorage.setItem("cbtUsers", JSON.stringify(mergedUsers));
    // Update global users
    users = mergedUsers;

    showScreen("dashboardPage");
    document.getElementById("motivationText").innerText = getMotivation();
    document.getElementById("dashboardName").innerText = displayName;
    document.getElementById("popupName").textContent = currentUser;
    document.getElementById("dashboardAvatar").src = users[name].image;

    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    document.getElementById("popupMessage").textContent = randomMessage;

    const popup = document.getElementById("welcomePopup");
    popup.style.display = "flex";
    document.body.classList.add("popup-active");

    setTimeout(function(){
      popup.style.display = "none";
      document.body.classList.remove("popup-active");
    }, 6000);
    document.getElementById("popupAvatar").src = users[name].image;

  } else {
    showErrorPopup();
  }
}


// ================= POPUP =================

function amFromPopup(){

  document.getElementById("startPopup").style.display = "none";
  document.body.classList.remove("popup-active");

  showScreen("examPage");

  // FIX: always use one system
  startSubjectExam(selectedSubject);
}
// ================= PASSWORD =================
function togglePassword(){
  const password = document.getElementById("studentPassword");
  const button = document.getElementById("togglePasswordBtn");
  const icon = document.getElementById("passwordVisibilityIcon");
  const isHidden = password.type === "password";

  password.type = isHidden ? "text" : "password";
  button.setAttribute("aria-label", isHidden ? "Hide password" : "Show password");
  button.setAttribute("aria-pressed", String(isHidden));

  // Lucide-style eye-closed icon when the password is visible;
  // switch to a standard eye icon when the password is hidden.
  icon.innerHTML = isHidden
    ? '<path d="m15 18-.722-3.25"/><path d="M2 8a10.645 10.645 0 0 0 20 0"/><path d="m20 15-1.726-2.05"/><path d="m4 15 1.726-2.05"/><path d="m9 18 .722-3.25"/>'
    : '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>';
}


// ================= MENU =================
function toggleMenu(){
  let menu = document.getElementById("dropdownMenu");
  menu.style.display = menu.style.display === "flex" ? "none" : "flex";
document.addEventListener("click", function(e) {
  const menu = document.getElementById("dropdownMenu");
  const menuBtn = document.querySelector(".menu-icon");

  if (
    menu &&
    !menu.contains(e.target) &&
    !menuBtn.contains(e.target)
  ) {
    menu.style.display = "none";
  }
});
}


function logout(){
  location.reload();
}

// ================= QUESTIONS =================
let currentQuestion = 0;
let userAnswers = [];
let explanationsShown = []; // ✅ NEW
let timer;
let timeLeft = 60;
let answered = false;



// ================= START =================
function startExam(){
  currentQuestion = 0;
  userAnswers = [];
  explanationsShown = [];
  answered = false; // 🔥 ADD THIS

  generateQuestionNumbers();
  showQuestion();
  document.getElementById("candidateId").innerText =
  "CBT-2026-001";
}

// ================= NAV =================
function generateQuestionNumbers(){
  let nav = document.getElementById("questionNav");
  nav.innerHTML = "";

  for(let i=0;i<questions.length;i++){
    let box = document.createElement("div");
    box.innerText = i+1;

    box.onclick = () => {
      currentQuestion = i;
      showQuestion();
    };

    nav.appendChild(box);
  }
}

// ================= SHOW QUESTION =================
function showQuestion(){
  let q = questions[currentQuestion];

  answered = userAnswers[currentQuestion] !== undefined;
document.getElementById("progressText").innerText =   "Progress: " + (currentQuestion + 1) + " / " + questions.length;
  // Question
  document.getElementById("questionText").innerText = q.q;

  // Buttons
  let nextBtn = document.getElementById("nextBtn");
  nextBtn.style.display = "inline-block";

  document.getElementById("backBtn").style.display =
    currentQuestion === 0 ? "none" : "inline-block";

  nextBtn.disabled = currentQuestion === questions.length - 1;
  nextBtn.style.opacity = nextBtn.disabled ? "0.5" : "1";

  // Highlight nav
  highlightNav();

  // Options
  let container = document.getElementById("optionsContainer");
  container.innerHTML = "";

  let labels = ["A", "B", "C", "D"];

q.options.forEach((opt,i)=>{
  let btn = document.createElement("button");

  // 🔥 Add A/B/C/D automatically
  btn.innerText = labels[i] + ". " + opt;

    if(userAnswers[currentQuestion] !== undefined){
      let selected = userAnswers[currentQuestion];
      let correct = q.correct;

      btn.disabled = true;

      if(i === correct){
        btn.style.background = "green";
        btn.style.color = "white";
      }
      else if(i === selected){
        btn.style.background = "red";
        btn.style.color = "white";
      }
    }

    btn.onclick = ()=>checkAnswer(i);
    container.appendChild(btn);
  });

  // ================= TIMER =================
  clearInterval(timer);

  if(!answered){
    timeLeft = 60;
    document.getElementById("time").innerText = timeLeft;

    timer = setInterval(()=>{
      timeLeft--;
      document.getElementById("time").innerText = timeLeft;

      if(timeLeft <= 0){
        clearInterval(timer);
        answered = true;
        showExplanation(false, true);
      }

    },1000);
  }

  // ================= EXPLANATION RESTORE =================
  let exp = document.getElementById("explanation");

  if(explanationsShown[currentQuestion]){
    showExplanation(
      userAnswers[currentQuestion] === q.correct,
      false
    );
  } else {
    exp.style.display = "none";
    exp.innerHTML = "";
  }
}

// ================= ANSWER =================
function checkAnswer(selected){

  if(userAnswers[currentQuestion] !== undefined) return;

  answered = true;
  clearInterval(timer);

  userAnswers[currentQuestion] = selected;
  explanationsShown[currentQuestion] = true;

  let correct = questions[currentQuestion].correct;

  let buttons = document.querySelectorAll("#optionsContainer button");

  buttons.forEach((btn,index)=>{
    btn.disabled = true;

    if(index === correct){
      btn.style.background = "green";
      btn.style.color = "white";
    }
    else if(index === selected){
      btn.style.background = "red";
      btn.style.color = "white";
    }
  });

  highlightNav();

  showExplanation(selected === correct, false);
}

// ================= EXPLANATION =================
function showExplanation(correct, timeout){

  let exp = document.getElementById("explanation");
  let q = questions[currentQuestion];

  exp.style.display = "block";

  if(timeout){
    exp.innerHTML = `
      <div style="color:red;">⏰ Time Up!</div>
      <div><b>Correct Answer:</b> ${q.options[q.correct]}</div>
      <div><b>Explanation:</b><br>${q.explanation}</div>
    `;
  } 
  else if(correct){
    exp.innerHTML = `
      <div style="color:green;">✅ Correct!</div>
      <div><b>Explanation:</b><br>${q.explanation}</div>
    `;
  } 
  else {
    exp.innerHTML = `
      <div style="color:red;">❌ Wrong!</div>
      <div><b>Correct Answer:</b> ${q.options[q.correct]}</div>
      <div><b>Explanation:</b><br>${q.explanation}</div>
    `;
  }
}

// ================= NAV HIGHLIGHT =================
function highlightNav(){
  let boxes = document.querySelectorAll(".question-nav div");

  boxes.forEach((box,index)=>{
    box.style.border = "none";

    if(userAnswers[index] !== undefined){
      box.style.background = "#28a745";
      box.style.color = "white";
    } else {
      box.style.background = "#ccc";
      box.style.color = "black";
    }

    if(index === currentQuestion){
      box.style.border = "2px solid #007bff";
    }
  });
}

// ================= NAVIGATION =================
function nextQuestion(){
  if(currentQuestion < questions.length - 1){
    currentQuestion++;
    showQuestion();
  } else {
    alert("You are on the last question. Click Submit.");
  }
}

function previousQuestion(){
  if(currentQuestion > 0){
    currentQuestion--;
    showQuestion();
  }
}

// ================= RESULT =================
function submitExam(){
  let score = 0;

  for(let i=0;i<questions.length;i++){
    if(userAnswers[i] === questions[i].correct){
      score++;
    }
  }

  let total = questions.length;
let performanceMessage = getPerformanceMessage(score, total, selectedSubject);
 
  saveResult(currentUser, score, total, performanceMessage);

  let percent = getPercentage(score, total);

  // ✅ FIX: define BEFORE using it
  let scoreClass = percent >= 80 ? "score-good" :
                   percent >= 50 ? "score-average" :
                   "score-poor";
document.getElementById("mainLogo").style.display = "block";
   showScreen("resultPage");  document.getElementById("resultPage").innerHTML = `
     <div class="result-box">
 
       <h2>🎉 Exam Completed</h2>
 
       <div class="score-circle ${scoreClass}">
         ${score}/${total}
       </div>
 
       <div class="percentage">
         ${percent}%
       </div>
 
       <p class="result-text">
         ${getRemark(score, total)}
       </p>
 
       <div class="progress-bar">
         <div class="progress-fill" style="width:${percent}%"></div>
       </div>
 
       <div class="breakdown">
         <p>✅ Correct: ${getCorrect()}</p>
         <p>❌ Wrong: ${getWrong()}</p>
         <p>📊 Total: ${total}</p>
       </div>
       <p class="performance-message">
   ${performanceMessage}
 </p>
 
       <div class="result-buttons">
   <button onclick="retakeExam()" class="retake-btn">🔄 Retake</button>
   <button onclick="openPreviousResults()" class="review-btn">📜 Previous Results</button>
   <button onclick="goToDashboard()" class="home-btn">🏠 Home</button>
 </div>
 
     </div>
   `;
 }

// ================= STORAGE =================
function saveResult(name, score, total, message){
  let results = JSON.parse(localStorage.getItem("cbtResults")) || [];

  let now = new Date();

  results.push({
  name,
  subject: selectedSubject,   // ⭐ ADD THIS
  score,
  total,
  message,
  date: now.toLocaleString()
});

  localStorage.setItem("cbtResults", JSON.stringify(results));
}

function loadResults(){
  let results = JSON.parse(localStorage.getItem("cbtResults")) || [];
  let container = document.getElementById("resultsContainer");

  if(results.length === 0){
    container.innerHTML = "No results";
    return;
  }

  let html = "<ul>";
  results.forEach(r=>{
    html += `<li>${r.name} - ${r.score}/${r.total}</li>`;
  });
  html += "</ul>";

  container.innerHTML = html;
}
function getPercentage(score, total){
  return Math.round((score / total) * 100);
}

function getRemark(score, total){
  let percent = getPercentage(score, total);

  if(percent >= 80) return "🔥 Excellent performance!";
  if(percent >= 50) return "👍 Good job, keep improving!";
  return "⚠️ You need more practice.";
}

function getCorrect(){
  let count = 0;
  for(let i=0;i<questions.length;i++){
    if(userAnswers[i] === questions[i].correct){
      count++;
    }
  }
  return count;
}

function getWrong(){
  let count = 0;
  for(let i=0;i<questions.length;i++){
    if(userAnswers[i] !== undefined && userAnswers[i] !== questions[i].correct){
      count++;
    }
  }
  return count;
}
function retakeExam(){

  // Reset everything
  currentQuestion = 0;
  userAnswers = [];
  explanationsShown = [];
  answered = false;

  // 👉 Go back to REAL exam page
  showScreen("examPage");

  // Restart exam properly
  generateQuestionNumbers();
  showQuestion();
  document.getElementById("mainLogo").style.display = "block";
}
function getPreviousResults(){
  let results = JSON.parse(localStorage.getItem("cbtResults")) || [];

  let userResults = results.filter(   r => r.name.toLowerCase() === currentUser.toLowerCase() );

  if(userResults.length === 0){
    return "<p>No previous results</p>";
  }

  let html = "<ul>";

  userResults.slice().reverse().forEach(r => {
    html += `<li>${r.score}/${r.total}</li>`;
  });

  html += "</ul>";

  return html;
}
function openPreviousResults(){

  let results = JSON.parse(localStorage.getItem("cbtResults")) || [];
  let userResults = results.filter(   r => r.name.toLowerCase() === currentUser.toLowerCase() );

  let html = `
  <div class="result-box">

    
    <h2 style="margin:15px 0;">📜 ${currentUser}'s Results</h2>
    <button onclick="backToResultPage()" class="back-btn">⬅ Back</button> 
    <select id="subjectFilter" onchange="filterResults()" style="margin:10px 0; padding:8px; border-radius:8px;">
  <option value="all">All Subjects</option>
  <option value="math">Math</option>
  <option value="english">English</option>
  <option value="biology">Biology</option>
  <option value="chemistry">Chemistry</option>
  <option value="physics">Physics</option>
</select>
`;


  if(userResults.length === 0){
    html += "<p>No previous results</p>";
  } else {

    userResults.slice().reverse().forEach((r, index) => {

      html += `
  <div class="attempt-card" onclick="viewAttempt(${index})">

    <h3>Attempt ${userResults.length - index}</h3>

    <p class="attempt-date">
      Date: ${r.date || "Not recorded"}
    </p>

    <p class="attempt-score">
  Subject: ${(r.subject || "N/A").toUpperCase()}
</p>

<p class="attempt-score">
  Score: ${r.score} / ${r.total}
</p>

  </div>
`;
    });

  }

  html += `
      <button onclick="backToResultPage()" class="back-btn">⬅ Back</button>
    </div>
  `;

  showScreen("resultPage"); document.getElementById("resultPage").innerHTML = html;
  document.getElementById("mainLogo").style.display = "none";
}
function viewAttempt(index){
  let results = JSON.parse(localStorage.getItem("cbtResults")) || [];

  let userResults = results   .filter(r => r.name.toLowerCase() === currentUser.toLowerCase())   .reverse();
  let r = userResults[index];

  if(!r){
    alert("Result not found");
    return;
  }

  let percent = Math.round((r.score / r.total) * 100);

  // 👉 FIRST switch screen
  showScreen("resultPage");

  // 👉 THEN hide main logo (AFTER showScreen)
  document.getElementById("mainLogo").style.display = "none";

  document.getElementById("resultPage").innerHTML = `
    <div class="result-box">

      <!-- HEADER -->
      <div class="result-header">
        <img src="logo.png" class="result-logo">
        <h2>Prince Abubakar Audu University</h2>
        <p>CBT Examination Result</p>
      </div>

      <!-- STUDENT PROFILE -->
      <div class="student-profile">

        <p><b>Full Name:</b> ${currentUser}</p>
        <p><b>Matric No:</b> ${currentUserData.matric}</p>

<p><b>Subject:</b> ${r.subject.toUpperCase()}</p>

        <p><b>Faculty:</b> ${currentUserData.faculty}</p>
        <p><b>Department:</b> ${currentUserData.department}</p>
        <p><b>Programme:</b> ${currentUserData.programme}</p>

        <p><b>Status:</b> <span class="status-active">Active</span></p>

        <hr>

        <p><b>Level:</b> 100 Level</p>
        <p><b>Session:</b> 2025/2026</p>
        <p><b>Semester:</b> First Semester</p>

      </div>

      <!-- SCORE -->
      <div class="score-section">
        <h1>${r.score} / ${r.total}</h1>
        <p>${percent}%</p>
        <p class="grade">${getGrade(percent)}</p>
      </div>

      <!-- TABLE -->
     <div class="result-table">
  <table>
    <tr>
      <th>Correct</th>
      <th>Wrong</th>
      <th>Total</th>
    </tr>
    <tr>
      <td>${r.score}</td>
      <td>${r.total - r.score}</td>
      <td>${r.total}</td>
    </tr>
  </table>
</div>

      <!-- REMARK -->
      <p class="remark">${getRemark(r.score, r.total)}</p>
<p class="performance-message">
  ${r.message || ""}
</p>
      <!-- DATE -->
      <p style="text-align:center; font-size:13px;">
        <b>Date:</b> ${r.date}
      </p>
<button onclick="downloadPDF()" class="pdf-btn no print ">📄 Download PDF</button>

      <!-- BUTTON -->
      <div style="text-align:center; margin-top:15px;">
        <button onclick="openPreviousResults()" class="back-btn no print">
          ⬅ Back to Results
        </button>
       
      </div>

    </div>
  `;
}
function goBackToResult(){
  showScreen("resultPage");
}

function backToResultPage(){

  let results = JSON.parse(localStorage.getItem("cbtResults")) || [];

  let userResults = results.filter(r =>
    r.name.toLowerCase() === currentUser.toLowerCase()
  );

  let last = userResults[userResults.length - 1];

  if(!last){
    alert("No result found");
    return;
  }

  let percent = Math.round((last.score / last.total) * 100);

  showScreen("resultPage");

  document.getElementById("resultPage").innerHTML = `
    <div class="result-box">

      <h2>🎉 Exam Completed</h2>

      <div class="score-circle">
        ${last.score}/${last.total}
      </div>

      <div class="percentage">
        ${percent}%
      </div>

      <p class="result-text">
        ${getRemark(last.score, last.total)}
      </p>

      <div class="progress-bar">
        <div class="progress-fill" style="width:${percent}%"></div>
      </div>

      <div class="breakdown">
        <p>✅ Correct: ${last.score}</p>
        <p>❌ Wrong: ${last.total - last.score}</p>
        <p>📊 Total: ${last.total}</p>
      </div>

      <!-- 🔥 LOCKED MESSAGE -->
      <p class="performance-message">
        ${last.message || ""}
      </p>

      <div class="result-buttons">
        <button onclick="retakeExam()">🔄 Retake</button>
        <button onclick="openPreviousResults()">📜 Previous Results</button>
        <button onclick="goToDashboard()">🏠 Home</button>
      </div>

    </div>
  `;
}

function getGrade(percent){
  if(percent >= 80) return "Grade: A";
  if(percent >= 70) return "Grade: B";
  if(percent >= 50) return "Grade: C";
  if(percent >= 40) return "Grade: D";
  return "Grade: F";
}



function startSubjectExam(subject){

  let all = [];

questions = [];

  if(subject === "math"){
    all = [...mathQuestions];
  }
  else if(subject === "english"){
    all = [...englishQuestions];
  }
  else if(subject === "biology"){
    all = [...biologyQuestions];
  }
  
  else if(subject === "pio102"){
    all = [...pio102Questions];
  }
  
  else if(subject === "chemistry"){
    all = [...chemistryQuestions];
  }
  else if(subject === "physics"){
    all = Array.isArray(window.physicsQuestions) ? [...window.physicsQuestions] : [];
  }
  else if(subject === "daily"){
    // 🔥 MIX ALL SUBJECTS
    all = [
      ...mathQuestions,
      ...englishQuestions,
      ...biologyQuestions,
      ...chemistryQuestions,
      ...pio102Questions,
      ...(Array.isArray(window.physicsQuestions) ? window.physicsQuestions : [])
    ];
  }

  if(!all.length){
    alert(subject === "physics"
      ? "Physics question bank is not included in this project yet. The other General Examination subjects are ready."
      : "No questions are currently available for this subject.");
    return;
  }

  // ✅ Shuffle (Fisher-Yates)
  for(let i = all.length - 1; i > 0; i--){
    let j = Math.floor(Math.random() * (i + 1));
    [all[i], all[j]] = [all[j], all[i]];
  }

  // ✅ Take only 100 questions
  // 👉 Daily = 20 questions
  if(subject === "daily"){
    questions = all.slice(0, 20);
  } else {
    questions = all.slice(0, 100);
  }

  startExam();
}





let currentSubject = "";
let questions = [];
let selectedSubject = "";

function startSubject(subject){

  selectedSubject = subject;
  currentSubject = subject;

  // 👉 Go to exam page FIRST
  showScreen("examPage");

  let popupTitle = document.getElementById("popupTitle");
  let startBtn = document.getElementById("startExamBtn");

  if(subject === "math"){
    popupTitle.innerText = "Welcome to Math CBT Practice";
    startBtn.style.background = "#007bff";
  }

  else if(subject === "english"){
    popupTitle.innerText = "Welcome to English CBT Practice";
    startBtn.style.background = "#28a745";
  }
  else if(subject === "biology"){
    popupTitle.innerText = "Welcome to Biology CBT Practice";
    startBtn.style.background = "#17a2b8";
  }
  else if(subject === "chemistry"){
    popupTitle.innerText = "Welcome to Chemistry CBT Practice";
    startBtn.style.background = "#ffc107";
  }
  else if(subject === "physics"){
    popupTitle.innerText = "Welcome to Physics CBT Practice";
    startBtn.style.background = "#dc3545";
  }

  else if(subject === "pio102"){
    popupTitle.innerText = "Welcome to PIO 102 CBT Practice";
    startBtn.style.background = "#2579f4";
  }

  // 👉 SHOW POPUP
  document.getElementById("startPopup").style.display = "flex";
  document.body.classList.add("popup-active");
}
function closePopup(){
  document.getElementById("startPopup").style.display = "none";
  document.body.classList.remove("popup-active");

  // Go back to dashboard
  showScreen("dashboardPage");
}
function startSelectedExam(){

  document.getElementById("startPopup").style.display = "none";
  document.body.classList.remove("popup-active");

  startSubjectExam(selectedSubject);
  
}
let subjectColor = {
  math: "#007bff",
  english: "#28a745",
  biology: "#17a2b8",
  chemistry: "#ffc107",
  physics: "#dc3545",
  pio102:"#2579f4"
};
function goToDashboard(){
  // Close all menus
  document.querySelectorAll(".dropdown").forEach(d => d.classList.remove("show"));
  
  showScreen("dashboardPage");
  document.getElementById("dashboardName").innerText = currentUser;
  document.getElementById("dashboardAvatar").src = currentUserData.image;
  document.getElementById("mainLogo").style.display = "block";
}

const performancePrompts = {

  math: {
    first: [
      "📘 First attempt in Math. Build your foundation step by step.",
      "🚀 Starting Math. Focus on accuracy, not speed.",
      "💡 First try in Math — understand formulas properly."
    ],
    increase: [
      "📈 Improvement in Math! Your calculations are getting better.",
      "🔥 You’re improving in Math — keep practicing consistently.",
      "🎯 Better accuracy in Math. Stay focused.",
      // Funny Math Increase Prompts
"😂 Math don finally agree with you today.",
"😎 You just showed Math who is boss.",
"🔥 Even calculator dey respect you now.",
"😂 See improvement! Math no fit stress you like before again.",
"😏 Math tried to confuse you… you said not today.",
"🤣 Who teach you this Math? Because it’s working!",
"😎 You dey solve Math like say na gist.",
"🔥 Your brain don upgrade — Math is now easier.",
"😂 From ‘what is this?’ to ‘easy!’ — progress clear.",
"😏 Math don calm down because you’re getting serious.",
"🤣 You and Math don start to understand each other now.",
"😎 This one no be luck — na improvement!",
"🔥 Math no get choice again, you must pass am.",
"😂 Small small, you dey turn to Math guru.",
"😏 At this rate, Math go soon fear you completely.",
  "📈 Strong improvement in Math. Your effort is clearly paying off—keep going.",
  "💪 You’re getting better in Math. Stay consistent and aim even higher.",
  "🔥 Great progress in Math. Keep practicing and sharpening your skills.",
  "🎯 Your accuracy is improving. Keep focusing and you’ll reach mastery.",
  "👏 Solid improvement in Math. You’re on the right path.",
  "📊 Your performance is rising. Keep pushing and don’t slow down.",
  "💡 You’re understanding Math better now. Keep building on this progress.",
  "🚀 Step by step, you’re improving. Stay disciplined and keep going.",
  "💯 Your hard work is showing in Math. Maintain this momentum.",
  "📘 Better performance noticed. Keep practicing and aim for excellence.",
  
  "📈 Strong improvement in Math. Your effort is clearly paying off—keep going.",
  "💪 You’re getting better in Math. Stay consistent and aim even higher.",
  "🔥 Great progress in Math. Keep practicing and sharpening your skills.",
  "🎯 Your accuracy is improving. Keep focusing and you’ll reach mastery.",
  "👏 Solid improvement in Math. You’re on the right path.",
  "📊 Your performance is rising. Keep pushing and don’t slow down.",
  "💡 You’re understanding Math better now. Keep building on this progress.",
  "🚀 Step by step, you’re improving. Stay disciplined and keep going.",
  "💯 Your hard work is showing in Math. Maintain this momentum.",
  "📘 Better performance noticed. Keep practicing and aim for excellence.",

  "🔥 Impressive improvement in Math. Keep pushing your limits.",
  "💪 Your consistency is paying off in Math. Stay focused.",
  "📈 You’re making real progress. Keep building on this momentum.",
  "🎯 You’re getting more accurate. Keep refining your approach.",
  "👏 Your dedication is showing in your results. Keep it up.",
  "💡 Concepts are becoming clearer. Keep practicing regularly.",
  "🚀 You’re moving forward in Math. Don’t slow down now.",
  "📊 Your performance is improving steadily. Stay disciplined.",
  "💯 You’re getting closer to mastery. Keep working hard.",
  "📘 You’re understanding better than before. Keep going.",

  "🔥 Big improvement in Math. Stay consistent and aim higher.",
  "💪 You’re gaining confidence in Math. Keep practicing daily.",
  "📈 Your growth is visible. Keep pushing forward.",
  "🎯 You’re solving better now. Keep improving your accuracy.",
  "👏 Strong progress. Keep working and aim for excellence.",
  "💡 You’re thinking more clearly in Math now. Keep it up.",
  "🚀 Your effort is turning into results. Keep going.",
  "📊 You’re improving step by step. Stay focused.",
  "💯 You’re doing better than before. Keep pushing yourself.",
  "📘 Keep practicing consistently. You’re on the right track."


 

    ],
    decrease: [
      "⚠️ Drop in Math performance. Revise your formulas and try again.",
      "📉 Math needs more attention. Don’t rush your calculations.",
      "💡 Go back to basics in Math and rebuild your confidence.",
      
  "⚠️ Your Math score dropped. Take time to review your mistakes and try again.",
  "📉 A decrease in performance. Focus more on understanding, not rushing.",
  "💡 You need more practice in Math. Go back and revise key concepts.",
  "😐 Not your best performance. Stay calm and work on your weak areas.",
  "📘 Your score went down. Review your steps and correct your errors.",
  "💪 Don’t be discouraged. Use this result to improve your understanding.",
  "🔥 This is a setback, not a failure. Keep practicing and come back stronger.",
  "🎯 You need to focus more on accuracy. Avoid rushing through questions.",
  "📊 Your performance dropped. Identify your mistakes and fix them.",
  "💯 You can do better than this. Stay consistent and keep improving.",

  "⚠️ A slight drop in Math. Revise your formulas and try again.",
  "📉 Your performance needs attention. Practice more and stay focused.",
  "💡 Go back to the basics and strengthen your foundation.",
  "😐 You didn’t perform as expected. Improve your approach next time.",
  "📘 Review your mistakes carefully. That’s where improvement starts.",
  "💪 Stay motivated. This is part of the learning process.",
  "🔥 Don’t give up. Every mistake is a step toward improvement.",
  "🎯 Focus on understanding each question properly.",
  "📊 Work on your weak areas and come back stronger.",
  "💯 Keep practicing. You’ll improve with consistency.",

  "⚠️ This result dropped. Take it as a sign to revise more.",
  "📉 Not your best attempt. Practice more and stay disciplined.",
  "💡 Learn from your mistakes and improve your strategy.",
  "😐 You can do better. Stay focused and try again.",
  "📘 Go back and study the topics you missed.",
  "💪 Stay consistent. Improvement takes time.",
  "🔥 Use this as motivation to work harder.",
  "🎯 Don’t rush—focus on solving correctly.",
  "📊 Your performance can improve with more effort.",
  "💯 Keep pushing. Better results are coming.",
  
  "😂 Math don win this round… but next time na your turn.",
  "😅 You try, but Math try pass you today.",
  "🤣 This one no too balance… but we go fix am.",
  "😏 Math just do you strong thing today… no worry.",
  "😂 Calculator sef shock at this result.",
  "😅 Small confusion, big lesson. Next time go better.",
  "🤣 You and Math argue today… Math win small.",
  "😏 This result no sweet, but improvement dey come.",
  "😂 Math just catch you off guard.",
  "😅 No panic, even top students get bad days.",

  "🤣 Brain just take small break during exam.",
  "😂 You see the question, but answer no see you.",
  "😏 Today no be your Math day, simple.",
  "😅 You sabi am, but e no show today.",
  "🤣 Math just use style confuse you.",
  "😂 You almost get am… almost no dey count.",
  "😏 This one na ‘I go do better next time’ result.",
  "😅 You try press answer, but brain say no.",
  "🤣 Question and your brain no meet halfway.",
  "😂 Math just test your patience today.",

  "😏 No worry, comeback dey load.",
  "😂 This result just dey motivate your next win.",
  "🤣 You go soon show Math who is boss.",
  "😅 Today na lesson, tomorrow na victory.",
  "😏 You no fail, you just dey rehearse success.",
  "😂 Math laugh small… next time you go laugh pass.",
  "🤣 No be say you no sabi, na small mix-up.",
  "😅 Reset brain, try again.",
  "😏 Next attempt go loud, just wait.",
  "😂 Improvement dey warm up backstage."


    ],
    same: [
      "📊 Same performance in Math. Push harder for improvement.",
      "😐 No change in Math — you can do better.",
      "🎯 Stable score in Math. Now aim higher.",
 
  "😂 Same score again… looks like you and Math agreed to maintain this level for now. But you can definitely do better next time.",
  "😅 No improvement, no drop… just steady. Good, but this is not where you should stop—push higher.",
  "🤣 You and Math just shared points today. Next time, try collect all the marks for yourself.",
  "😏 Same performance again… you’re playing it safe. Time to step up and break this level.",
  "😂 Nothing changed this time. At least you’re consistent, but now aim for real improvement.",
  "😅 You didn’t go down, and that’s good—but you didn’t go up either. Next attempt should be different.",
  "🤣 Same score again… looks like your brain pressed ‘repeat’. Time to press ‘upgrade’.",
  "😏 You held your position, but this level is getting too comfortable. Move higher.",
  "😂 Same result again… Math is waiting for you to challenge it properly.",
  "😅 You’re stable, but stability is not the goal—progress is.",

  "🤣 You and Math are still on the same level… no fight, no win. Next time, dominate it.",
  "😂 Same score again… you tried, but not enough to break through. Push harder next time.",
  "😏 This result shows consistency, but you need improvement. Don’t stay here too long.",
  "😅 You maintained your score, but you have the ability to do more. Show it next time.",
  "🤣 Same performance again… looks like you’re warming up. Time for real action.",
  "😂 You didn’t fall, but you didn’t rise either. Next attempt should take you higher.",
  "😏 You’re comfortable at this level… but growth happens outside comfort.",
  "😅 Same result again… you’re close to improving, just add more effort.",
  "🤣 Math is still matching your energy. Increase your effort and outscore it.",
  "😂 Same score… different day. Let the next one be a different result.",

  "😏 You’re consistent, but now aim for excellence. This level is just a step, not the destination.",
  "😂 Same performance again… improvement is knocking, just open the door next time.",
  "🤣 You’re holding steady, but steady is not enough. Push beyond this level.",
  "😅 You stayed the same, but you can definitely do better. Focus and improve.",
  "😏 Same result again… time to change your strategy and aim higher.",
  "😂 You maintained your score, but don’t maintain this level for too long.",
  "🤣 This looks like a warm-up performance. The real improvement should come next.",
  "😅 You’re doing okay, but okay is not the goal—better is.",
  "😏 Same score again… next attempt must break this pattern.",
  "😂 You’re stable, but it’s time to level up and show real progress."
   ]
  },

  english: {
    first: [
      "📘 First attempt in English. Take your time to understand passages.",
      "🚀 Starting English. Focus on comprehension.",
      "💡 First try — pay attention to grammar and meaning."
    ],
    increase: [
  "📈 Strong improvement in English. Your understanding is getting clearer—keep practicing and stay consistent.",
  "💪 You’re doing better in English now. Keep reading carefully and building your confidence.",
  "🔥 Great progress in English. Your effort is paying off—don’t slow down.",
  "🎯 Your accuracy is improving. Keep focusing on comprehension and grammar.",
  "👏 Solid improvement in English. You’re on the right path—keep going.",
  "📊 Your performance is rising. Stay disciplined and aim even higher.",
  "💡 You’re understanding passages better now. Keep practicing regularly.",
  "🚀 Step by step, you’re improving in English. Stay consistent and focused.",
  "💯 Your hard work is showing. Keep building on this progress.",
  "📘 Better performance noticed. Keep reading and improving your understanding.",

  "🔥 Impressive improvement in English. Your confidence is growing—keep it up.",
  "💪 You’re making real progress. Stay focused and keep practicing daily.",
  "📈 Your growth is clear. Keep pushing for even better results.",
  "🎯 You’re getting more accurate. Keep refining your approach.",
  "👏 Your effort is showing in your results. Keep going.",
  "💡 Concepts are becoming clearer. Keep improving your comprehension.",
  "🚀 You’re moving forward in English. Don’t stop now.",
  "📊 Your performance is improving steadily. Stay disciplined.",
  "💯 You’re getting better than before. Keep working hard.",
  "📘 You’re understanding more clearly now. Keep practicing consistently.",

  "🔥 This improvement shows your effort is working. Keep pushing forward.",
  "💪 You’re gaining confidence in English. Keep practicing regularly.",
  "📈 Your progress is visible. Stay focused and keep improving.",
  "🎯 You’re solving questions better now. Keep working on accuracy.",
  "👏 Strong improvement. Keep aiming for excellence.",
  "💡 You’re thinking more clearly in English now. Keep it up.",
  "🚀 Your effort is turning into results. Stay consistent.",
  "📊 You’re improving step by step. Keep going.",
  "💯 You’re doing better than before. Maintain this momentum.",
  "📘 Keep practicing like this. You’re on the right track.",
  "💪 Your score dropped, but don’t lose confidence—review your mistakes and come back stronger.",
"📉 Not your best performance, but this shows where to improve. Keep practicing.",
"💡 This result is a learning point—focus on your weak areas and try again.",
"🎯 You can do better than this. Take your time and improve your understanding.",
"📘 A drop like this is part of progress—revise and bounce back stronger.",
"🔥 Don’t be discouraged. Use this result as motivation to improve.",
"💪 You didn’t perform as expected, but you can fix it with practice.",
"📊 This drop shows what needs attention—work on it and improve.",
"🎯 Stay focused. With more effort, your next result will be better.",
"📘 Review your mistakes carefully—that’s where real improvement begins.",

"💡 This result may be lower, but your potential is still high. Keep going.",
"🔥 Every setback is a setup for a comeback. Don’t stop now.",
"💪 Stay consistent. Improvement takes time and effort.",
"📉 Your score dropped, but this is not the end—keep pushing.",
"🎯 Focus on understanding, not rushing. You’ll improve.",
"📘 Go back to your weak topics and strengthen them.",
"💡 Learn from this and adjust your strategy.",
"🔥 You can recover from this—just stay disciplined.",
"💪 Keep practicing. Better results are coming.",
"📊 This is just one attempt—your next one can be better.",

"🎯 Don’t let this result stop you—use it to grow.",
"📘 You’re still learning, and that’s what matters.",
"💡 Take your time, understand your errors, and improve.",
"🔥 This setback is temporary—your progress will continue.",
"💪 Stay motivated. You’re capable of doing better.",
"📉 A drop today doesn’t define your ability.",
"🎯 Keep working—your improvement is coming.",
"📊 Focus on correcting your mistakes step by step.",
"💡 You’re closer to improvement than you think.",
"🔥 Don’t give up—keep pushing forward."

    ],
    same: [
      "📊 Same performance in English. Push for better understanding.",
      "😐 No improvement in English — try harder.",
      "🎯 Stable score. Aim higher next time.",
      "😂 English don finally agree with you—before e dey confuse you, now you dey understand am small small.",
"😎 Grammar don respect you now—you no dey guess again, you dey answer with sense.",
"🤣 That passage wey look like enemy before now dey behave like friend.",
"🔥 English don calm down for your side—your brain don adjust well.",
"😏 You don dey read and actually understand, not just reading to finish.",
"😂 Vocabulary no dey run from you again—you don start to catch them.",
"😅 Before na ‘what is this?’, now na ‘I fit answer am’—progress clear.",
"🤣 English try confuse you, but you no fall—you don wise up.",
"😎 You don upgrade—questions no dey stress you like before again.",
"😂 Even tricky questions dey fear you small now.",
"😏 You don dey see where questions dey go—that’s real improvement.",
"🤣 From slow understanding to sharp answers—your brain don wake up.",
"🔥 English no get power to stress you like before—you don level up.",
"😂 That comprehension wey dey stress you don reduce power now.",
"😎 You dey answer like person wey sabi English well—confidence dey show.",
"🤣 Even when question twist, you still manage land correct.",
"😅 You don move from guessing to understanding—big difference.",
"😂 English don stop to do shakara for your side.",
"😏 At this rate, English go soon become your easiest subject.",
"🔥 You don start to control English small small—no be luck, na growth."
 ],
    decrease: [
      "⚠️ Drop in English performance. Read more carefully.",
      "📉 English needs more attention. Avoid rushing.",
      "💡 Focus on comprehension and grammar.",
"😂 Same score again—English say make una maintain this level for now.",
"😅 You and English just agree draw—no winner, no loser.",
"🤣 Same performance again… looks like your brain press repeat.",
"😏 You understand am, but you no improve am—time to level up.",
"😂 Nothing change—English just dey watch you.",
"😅 You no go up, you no go down… just steady like that.",
"🤣 Same score again—this one na warm-up, not final form.",
"😏 You dey play safe with English—try push am higher.",
"😂 You and that passage still dey on the same level.",
"😅 You try, but you no try pass last time—small upgrade needed.",

"🤣 Same result again—English dey wait for your next move.",
"😂 You maintain your position like say na competition of balance.",
"😏 This level don too comfortable—time to move.",
"😅 You steady, but steady no mean progress.",
"🤣 Same score again—upgrade button dey wait for you.",
"😂 English no stress you, you sef no stress am.",
"😏 You close to improving, just small push needed.",
"😅 Same performance—no wahala, but no celebration too.",
"🤣 This one na ‘almost better’ situation.",
"😂 Next attempt must break this same-score pattern.",

"😏 You hold your ground, but now push forward.",
"😂 Same score again—time to add extra effort.",
"🤣 You dey consistent, but improvement go sweet pass this.",
"😅 You no fall, but you no rise—next time change story.",
"😏 English dey wait make you step up.",
"😂 Same performance—this level na just checkpoint.",
"🤣 You dey warm up, real improvement never land yet.",
"😅 You stable, but aim higher next time.",
"😏 This score don too repeat—break am next round.",
"😂 You fit do better—this one no be your peak.",
"💪 Same score again, but this shows consistency—now focus on improving to the next level.",
"📊 You maintained your performance, which is good. With a little more effort, you can do better.",
"🎯 You’re steady in English, now it’s time to push for higher accuracy.",
"📘 Same result, but your understanding is building. Keep practicing and improve.",
"💡 You’re consistent, and that’s a good sign. Now aim for real progress.",
"🔥 You didn’t drop, and that matters. Next step is improvement.",
"💪 This shows stability in your performance. Keep working to level up.",
"📈 Same score, but you’re getting closer to improvement. Keep going.",
"🎯 You held your level—now challenge yourself to go higher.",
"📘 You’re doing okay, but you can do better. Stay focused and improve.",

"💡 Consistency is good, but growth is better. Push yourself next time.",
"🔥 You’re maintaining your performance—now aim for excellence.",
"💪 Same result, but you have the potential to improve. Keep working.",
"📊 You’re stable, and that’s a strong base. Build on it.",
"🎯 You didn’t fall back, now move forward.",
"📘 Same performance—keep practicing and aim higher.",
"💡 You’re close to improving, just add more effort.",
"🔥 Stay consistent, but don’t stay comfortable.",
"💪 You’re on the right track, now push further.",
"📈 This is a good foundation—now aim for a better result.",

"🎯 You’ve held your position, now aim to grow beyond it.",
"📊 Same score, but improvement is within reach—keep pushing.",
"💡 You’re building consistency—now build improvement.",
"🔥 Keep going, your progress is just one step away.",
"💪 You can do better than this—stay focused and try again.",
"📘 Same result, but your next attempt can be better.",
"🎯 Stay disciplined and push past this level.",
"📈 You’re steady—now take it to the next level.",
"💡 This is not your peak—keep working and improve.",
"🔥 You’re close to progress—don’t stop now."

    ]
  },

  biology: {
    first: [
      "🧬 First attempt in Biology. Focus on understanding concepts.",
      "📘 Starting Biology. Study diagrams carefully.",
      "💡 Learn definitions and processes step by step."
    ],
    increase: [
      "📈 Improvement in Biology! Your concepts are clearer now.",
      "🔥 Better performance in Biology. Keep revising.",
      "🧬 You’re understanding Biology better.",
"🧬 Strong improvement in Biology. Your understanding of concepts is getting clearer—keep going.",
"📈 You’re doing better in Biology now. Keep revising and strengthening your knowledge.",
"🔥 Great progress in Biology. Your effort is paying off—don’t slow down.",
"🎯 Your accuracy is improving. Keep focusing on key concepts and processes.",
"👏 Solid improvement in Biology. You’re on the right track.",
"📊 Your performance is rising. Stay consistent and aim higher.",
"💡 You’re understanding Biology better now. Keep practicing regularly.",
"🚀 Step by step, you’re improving. Stay focused and disciplined.",
"💯 Your hard work is showing in Biology. Keep building on this progress.",
"📘 Better performance noticed. Keep revising and improving.",

"🔥 Impressive improvement in Biology. Your confidence is growing—keep it up.",
"💪 You’re making real progress. Stay consistent and keep practicing.",
"📈 Your growth is clear. Keep pushing for better results.",
"🎯 You’re answering better now. Keep improving your accuracy.",
"👏 Your effort is reflecting in your results. Keep going.",
"💡 Concepts are becoming clearer. Keep revising regularly.",
"🚀 You’re moving forward in Biology. Don’t stop now.",
"📊 Your performance is improving steadily. Stay disciplined.",
"💯 You’re getting better than before. Keep working hard.",
"📘 You’re understanding more clearly now. Keep practicing consistently.",

"🔥 This improvement shows your effort is working. Keep pushing forward.",
"💪 You’re gaining confidence in Biology. Keep revising key topics.",
"📈 Your progress is visible. Stay focused and keep improving.",
"🎯 You’re getting more accurate. Keep working on weak areas.",
"👏 Strong improvement. Keep aiming for excellence.",
"💡 You’re thinking more clearly in Biology now. Keep it up.",
"🚀 Your effort is turning into results. Stay consistent.",
"📊 You’re improving step by step. Keep going.",
"💯 You’re doing better than before. Maintain this momentum.",
"📘 Keep practicing like this. You’re on the right track."
    ],
    decrease: [
      "⚠️ Drop in Biology. Revise key topics.",
      "📉 Biology needs more revision.",
      "💡 Go back to diagrams and explanations.",
"🧬 Your Biology score dropped, but don’t be discouraged—revise your concepts and come back stronger.",
"📉 Not your best performance in Biology. Focus on understanding processes and try again.",
"💡 This drop shows where to improve—go back to your weak topics and study them well.",
"🎯 You can do better than this. Take your time and focus on accuracy.",
"📘 A lower score is part of learning—revise and bounce back stronger.",
"🔥 Don’t give up. Use this result as motivation to improve in Biology.",
"💪 You didn’t perform as expected, but with practice, you’ll get better.",
"📊 This result shows what needs attention—work on it step by step.",
"🎯 Stay focused. Your next Biology attempt can be better.",
"📘 Review diagrams and key concepts—that’s where improvement starts.",

"💡 This result is lower, but your potential is still high. Keep going.",
"🔥 Every setback is a chance to improve. Don’t stop now.",
"💪 Stay consistent. Biology gets easier with proper revision.",
"📉 Your score dropped, but this is not the end—keep practicing.",
"🎯 Focus on understanding, not memorizing alone.",
"📘 Go back and study the topics you missed.",
"💡 Learn from your mistakes and adjust your approach.",
"🔥 You can recover from this—just stay disciplined.",
"💪 Keep revising. Better results are coming.",
"📊 This is just one attempt—your next one can improve.",

"🎯 Don’t let this result stop you—use it to grow.",
"📘 You’re still learning, and that’s what matters.",
"💡 Take your time, understand your errors, and improve.",
"🔥 This setback is temporary—your progress will continue.",
"💪 Stay motivated. You’re capable of doing better.",
"📉 A drop today doesn’t define your ability.",
"🎯 Keep working—your improvement is coming.",
"📊 Focus on correcting your mistakes step by step.",
"💡 You’re closer to improvement than you think.",
"🔥 Don’t give up—keep pushing forward."
    ],
    same: [
      "📊 Same performance in Biology. Push for improvement.",
      "😐 No change — revise more.",
      "🎯 Stay consistent but aim higher.",
"🧬 Same score again in Biology—this shows consistency, now aim to improve further.",
"📊 You maintained your performance in Biology. Good, but push higher next time.",
"💡 You’re steady, but you can do better. Focus on improving your understanding.",
"🎯 Same result again—now challenge yourself to reach a higher level.",
"📘 You’re consistent, and that’s good. Now work towards real progress.",
"💪 You didn’t drop, and that matters. Next step is improvement.",
"🔥 Same performance—don’t stay comfortable, aim higher.",
"📈 You held your level, now build on it and improve.",
"🎯 You’re stable, but stability is not the goal—growth is.",
"📘 Same score again—keep revising and aim for better results.",

"💡 Consistency is showing, but now focus on progress.",
"🔥 You’re maintaining your level, now push for excellence.",
"💪 Same result, but you have the potential to improve.",
"📊 You’re stable—now take the next step forward.",
"🎯 You didn’t fall back, now move ahead.",
"📘 Same performance—keep practicing and aim higher.",
"💡 You’re close to improving, just add more effort.",
"🔥 Stay consistent, but don’t stay comfortable.",
"💪 You’re on the right track—now push further.",
"📈 This is a good base—now aim for a better result.",

"🎯 You’ve held your position, now aim to grow beyond it.",
"📊 Same score, but improvement is within reach—keep going.",
"💡 You’re building consistency—now build improvement.",
"🔥 Keep working—your progress is just one step away.",
"💪 You can do better than this—stay focused and try again.",
"📘 Same result, but your next attempt can be better.",
"🎯 Stay disciplined and push past this level.",
"📈 You’re steady—now take it to the next level.",
"💡 This is not your peak—keep working and improve.",
"🔥 You’re close to progress—don’t stop now."
    ]
  },

  chemistry: {
    first: [
      "⚗️ First attempt in Chemistry. Focus on formulas and reactions.",
      "📘 Starting Chemistry. Understand calculations.",
      "💡 Learn step by step.",
      
    ],
    increase: [
      "📈 Improvement in Chemistry! Keep practicing.",
      "🔥 Better understanding of Chemistry now.",
      "⚗️ You’re getting stronger in Chemistry.",
     "⚗️ Strong improvement in Chemistry. Your understanding of formulas and reactions is getting better—keep going.",
"📈 You’re doing better in Chemistry now. Keep practicing calculations and concepts.",
"🔥 Great progress in Chemistry. Your effort is paying off—don’t slow down.",
"🎯 Your accuracy is improving. Keep focusing on equations and reactions.",
"👏 Solid improvement in Chemistry. You’re on the right track.",
"📊 Your performance is rising. Stay consistent and aim higher.",
"💡 You’re understanding Chemistry better now. Keep revising regularly.",
"🚀 Step by step, you’re improving. Stay focused and disciplined.",
"💯 Your hard work is showing in Chemistry. Keep building on this progress.",
"📘 Better performance noticed. Keep practicing and improving.",

"🔥 Impressive improvement in Chemistry. Your confidence is growing—keep it up.",
"💪 You’re making real progress. Stay consistent and keep practicing.",
"📈 Your growth is clear. Keep pushing for better results.",
"🎯 You’re solving questions better now. Keep improving your accuracy.",
"👏 Your effort is reflecting in your results. Keep going.",
"💡 Concepts are becoming clearer. Keep revising key topics.",
"🚀 You’re moving forward in Chemistry. Don’t stop now.",
"📊 Your performance is improving steadily. Stay disciplined.",
"💯 You’re getting better than before. Keep working hard.",
"📘 You’re understanding more clearly now. Keep practicing consistently.",

"🔥 This improvement shows your effort is working. Keep pushing forward.",
"💪 You’re gaining confidence in Chemistry. Keep revising formulas.",
"📈 Your progress is visible. Stay focused and keep improving.",
"🎯 You’re getting more accurate. Keep working on weak areas.",
"👏 Strong improvement. Keep aiming for excellence.",
"💡 You’re thinking more clearly in Chemistry now. Keep it up.",
"🚀 Your effort is turning into results. Stay consistent.",
"📊 You’re improving step by step. Keep going.",
"💯 You’re doing better than before. Maintain this momentum.",
"📘 Keep practicing like this. You’re on the right track."

    ],
    decrease:[
     "⚗️ Your Chemistry score dropped, but don’t be discouraged—revise your formulas and try again.",
"📉 Not your best performance in Chemistry. Focus more on understanding reactions.",
"💡 This drop shows where to improve—go back to key topics and study them well.",
"🎯 You can do better than this. Take your time and focus on accuracy.",
"📘 A lower score is part of learning—revise and come back stronger.",
"🔥 Don’t give up. Use this result as motivation to improve.",
"💪 You didn’t perform as expected, but with practice, you’ll get better.",
"📊 This result shows what needs attention—work on it step by step.",
"🎯 Stay focused. Your next Chemistry attempt can be better.",
"📘 Review equations and calculations—that’s where improvement starts.",

"💡 This result is lower, but your potential is still high. Keep going.",
"🔥 Every setback is a chance to improve. Don’t stop now.",
"💪 Stay consistent. Chemistry gets easier with practice.",
"📉 Your score dropped, but this is not the end—keep practicing.",
"🎯 Focus on understanding, not memorizing alone.",
"📘 Go back and study the topics you missed.",
"💡 Learn from your mistakes and adjust your approach.",
"🔥 You can recover from this—just stay disciplined.",
"💪 Keep practicing. Better results are coming.",
"📊 This is just one attempt—your next one can improve.",

"🎯 Don’t let this result stop you—use it to grow.",
"📘 You’re still learning, and that’s what matters.",
"💡 Take your time, understand your errors, and improve.",
"🔥 This setback is temporary—your progress will continue.",
"💪 Stay motivated. You’re capable of doing better.",
"📉 A drop today doesn’t define your ability.",
"🎯 Keep working—your improvement is coming.",
"📊 Focus on correcting your mistakes step by step.",
"💡 You’re closer to improvement than you think.",
"🔥 Don’t give up—keep pushing forward.",
     ],
     same:[
      "💪 Your score stayed the same, but this shows consistency. With a little more effort, you can improve.",
"📊 You maintained your performance in Chemistry. Good—now focus on doing even better next time.",
"🎯 Same result again, which means you’re steady. Now aim to push beyond this level.",
"📘 You’re consistent, and that’s a strong foundation. Build on it and improve.",
"💡 Same score, but your understanding is growing. Keep practicing and refining your knowledge.",
"🔥 You didn’t drop, and that matters. Now challenge yourself to increase your score.",
"💪 This stability shows you’re on track. Next step is improvement.",
"📈 You’re holding your level well. Now focus on moving higher.",
"🎯 Same performance, but you’re close to breaking through. Keep pushing.",
"📘 You’re doing okay, but you can do better. Stay focused and improve.",

"💡 Consistency is good, but growth is better. Aim higher next time.",
"🔥 You’re maintaining your level—now work towards excellence.",
"💪 Same result, but you have the potential to improve further.",
"📊 You’re stable, and that’s a good base. Build on it.",
"🎯 You didn’t fall back, now move forward.",
"📘 Same performance—keep practicing and aim higher.",
"💡 You’re close to improving, just add more effort.",
"🔥 Stay consistent, but don’t stay comfortable.",
"💪 You’re on the right track—now push further.",
"📈 This is a good foundation—now aim for a better result.",

"🎯 You’ve held your position, now aim to grow beyond it.",
"📊 Same score, but improvement is within reach—keep going.",
"💡 You’re building consistency—now build improvement.",
"🔥 Keep working—your progress is just one step away.",
"💪 You can do better than this—stay focused and try again.",
"📘 Same result, but your next attempt can be better.",
"🎯 Stay disciplined and push past this level.",
"📈 You’re steady—now take it to the next level.",
"💡 This is not your peak—keep working and improve.",
"🔥 You’re close to progress—don’t stop now."
],
},
  pio102: {
    first: [
      "🧬 First attempt in Physiology. Focus on understanding how body systems work together.",
      "📘 Starting pio 102. Take your time with anatomical terms and concepts.",
      "💡 First try in Physiology — understand processes, not just memorize names.",
      "🚀 Welcome to Physiology. Build your foundation on cell biology and body systems.",
      "🎯 This is your first pio 102 attempt. Focus on accuracy and understanding.",
      "📊 Beginning Physiology practice. Understand the 'why' behind every process.",
      "💪 First step in Human Physiology — stay calm and think systematically.",
      "📘 You’re just starting. Learn the terminology and how systems interconnect."
    ],
    increase: [
      "📈 Strong improvement in Physiology. Your understanding of body systems is getting clearer—keep going.",
      "💪 You’re doing better in pio 102 now. Keep revising and strengthening your concepts.",
      "🔥 Great progress in Physiology. Your effort is paying off—don’t slow down.",
      "🎯 Your accuracy is improving. Keep focusing on cellular processes and system functions.",
      "👏 Solid improvement in Physiology. You’re on the right track.",
      "📊 Your performance is rising. Stay consistent and aim higher.",
      "💡 You’re understanding Physiology better now. Keep practicing regularly.",
      "🚀 Step by step, you’re improving. Stay focused and disciplined.",
      "💯 Your hard work is showing in pio 102. Keep building on this progress.",
      "📘 Better performance noticed. Keep revising and improving.",

      "🔥 Impressive improvement in Physiology. Your confidence is growing—keep it up.",
      "💪 You’re making real progress. Stay consistent and keep practicing.",
      "📈 Your growth is clear. Keep pushing for better results.",
      "🎯 You’re answering better now. Keep improving your accuracy on body systems.",
      "👏 Your effort is reflecting in your results. Keep going.",
      "💡 Concepts are becoming clearer. Keep revising key topics like tissues and organs.",
      "🚀 You’re moving forward in Physiology. Don’t stop now.",
      "📊 Your performance is improving steadily. Stay disciplined.",
      "💯 You’re getting better than before. Keep working hard.",
      "📘 You’re understanding physiological processes more clearly now. Keep practicing consistently.",

      "🔥 This improvement shows your effort is working. Keep pushing forward.",
      "💪 You’re gaining confidence in pio 102. Keep revising cell biology and body systems.",
      "📈 Your progress is visible. Stay focused and keep improving.",
      "🎯 You’re getting more accurate. Keep working on weak areas.",
      "👏 Strong improvement. Keep aiming for excellence.",
      "💡 You’re thinking more clearly in Physiology now. Keep it up.",
      "🚀 Your effort is turning into results. Stay consistent.",
      "📊 You’re improving step by step. Keep going.",
      "💯 You’re doing better than before. Maintain this momentum.",
      "📘 Keep practicing like this. You’re on the right track.",

      "🧬 Physiology don finally agree with you—before e dey confuse you, now you dey understand am small small.",
      "😎 Cell biology don respect you now—you no dey guess again, you dey answer with sense.",
      "🤣 That skeletal system wey look like enemy before now dey behave like friend.",
      "🔥 Physiology don calm down for your side—your brain don adjust well.",
      "😏 You don dey read and actually understand, not just reading to finish.",
      "😂 Anatomical terms no dey run from you again—you don start to catch them.",
      "😅 Before na ‘what is this?’, now na ‘I fit answer am’—progress clear.",
      "🤣 Physiology try confuse you, but you no fall—you don wise up.",
      "😎 You don upgrade—questions no dey stress you like before again.",
      "😂 Even tricky questions on body systems dey fear you small now.",
      
      "😏 You don dey see where questions dey go—that’s real improvement.",
      "🤣 From slow understanding to sharp answers—your brain don wake up.",
      "🔥 Physiology no get power to stress you like before—you don level up.",
      "😂 That cell membrane transport wey dey stress you don reduce power now.",
      "😎 You dey answer like person wey sabi Physiology well—confidence dey show.",
      "🤣 Even when question twist, you still manage land correct.",
      "😅 You don move from guessing to understanding—big difference.",
      "😂 Physiology don stop to do shakara for your side.",
      "😏 At this rate, pio 102 go soon become your easiest course.",
      "🔥 You don start to control Physiology small small—no be luck, na growth."
    ],
    decrease: [
      "⚠️ Your Physiology score dropped, but don’t be discouraged—revise your concepts and come back stronger.",
      "📉 Not your best performance in pio 102. Focus more on understanding body systems and try again.",
      "💡 This drop shows where to improve—go back to your weak topics and study them well.",
      "🎯 You can do better than this. Take your time and focus on accuracy.",
      "📘 A lower score is part of learning—revise and bounce back stronger.",
      "🔥 Don’t give up. Use this result as motivation to improve in Physiology.",
      "💪 You didn’t perform as expected, but with practice, you’ll get better.",
      "📊 This result shows what needs attention—work on it step by step.",
      "🎯 Stay focused. Your next pio 102 attempt can be better.",
      "📘 Review cell biology and body systems—that’s where improvement starts.",

      "💡 This result is lower, but your potential is still high. Keep going.",
      "🔥 Every setback is a chance to improve. Don’t stop now.",
      "💪 Stay consistent. Physiology gets easier with proper revision.",
      "📉 Your score dropped, but this is not the end—keep practicing.",
      "🎯 Focus on understanding, not memorizing alone.",
      "📘 Go back and study the topics you missed.",
      "💡 Learn from your mistakes and adjust your approach.",
      "🔥 You can recover from this—just stay disciplined.",
      "💪 Keep revising. Better results are coming.",
      "📊 This is just one attempt—your next one can improve.",

      "🎯 Don’t let this result stop you—use it to grow.",
      "📘 You’re still learning, and that’s what matters.",
      "💡 Take your time, understand your errors, and improve.",
      "🔥 This setback is temporary—your progress will continue.",
      "💪 Stay motivated. You’re capable of doing better.",
      "📉 A drop today doesn’t define your ability.",
      "🎯 Keep working—your improvement is coming.",
      "📊 Focus on correcting your mistakes step by step.",
      "💡 You’re closer to improvement than you think.",
      "🔥 Don’t give up—keep pushing forward.",

      "😂 Physiology don win this round… but next time na your turn.",
      "😅 You try, but Physiology try pass you today.",
      "🤣 This one no too balance… but we go fix am.",
      "😏 Physiology just do you strong thing today… no worry.",
      "😂 Even microscope sef shock at this result.",
      "😅 Small confusion, big lesson. Next time go better.",
      "🤣 You and Physiology argue today… Physiology win small.",
      "😏 This result no sweet, but improvement dey come.",
      "😂 Physiology just catch you off guard.",
      "😅 No panic, even medical students get bad days.",

      "🤣 Brain just take small break during exam.",
      "😂 You see the question, but answer no see you.",
      "😏 Today no be your Physiology day, simple.",
      "😅 You sabi am, but e no show today.",
      "🤣 Physiology just use style confuse you.",
      "😂 You almost get am… almost no dey count.",
      "😏 This one na ‘I go do better next time’ result.",
      "😅 You try press answer, but brain say no.",
      "🤣 Question and your brain no meet halfway.",
      "😂 Physiology just test your patience today.",

      "😏 No worry, comeback dey load.",
      "😂 This result just dey motivate your next win.",
      "🤣 You go soon show Physiology who is boss.",
      "😅 Today na lesson, tomorrow na victory.",
      "😏 You no fail, you just dey rehearse success.",
      "😂 Physiology laugh small… next time you go laugh pass.",
      "🤣 No be say you no sabi, na small mix-up.",
      "😅 Reset brain, try again.",
      "😏 Next attempt go loud, just wait.",
      "😂 Improvement dey warm up backstage."
    ],
    same: [
      "🧬 Same score again in pio 102—this shows consistency, now aim to improve further.",
      "📊 You maintained your performance in Physiology. Good, but push higher next time.",
      "💡 You’re steady, but you can do better. Focus on improving your understanding.",
      "🎯 Same result again—now challenge yourself to reach a higher level.",
      "📘 You’re consistent, and that’s a strong foundation. Build on it and improve.",
      "💪 You didn’t drop, and that matters. Next step is improvement.",
      "🔥 Same performance—don’t stay comfortable, aim higher.",
      "📈 You held your level, now build on it and improve.",
      "🎯 You’re stable, but stability is not the goal—growth is.",
      "📘 Same score again—keep practicing and aim for better results.",

      "💡 Consistency is showing, but now focus on progress.",
      "🔥 You’re maintaining your level—now work towards excellence.",
      "💪 Same result, but you have the potential to improve.",
      "📊 You’re stable, and that’s a good base. Build on it.",
      "🎯 You didn’t fall back, now move forward.",
      "📘 Same performance—keep practicing and aim higher.",
      "💡 You’re close to improving, just add more effort.",
      "🔥 Stay consistent, but don’t stay comfortable.",
      "💪 You’re on the right track—now push further.",
      "📈 This is a good foundation—now aim for a better result.",

      "🎯 You’ve held your position, now aim to grow beyond it.",
      "📊 Same score, but improvement is within reach—keep going.",
      "💡 You’re building consistency—now build improvement.",
      "🔥 Keep working—your progress is just one step away.",
      "💪 You can do better than this—stay focused and try again.",
      "📘 Same result, but your next attempt can be better.",
      "🎯 Stay disciplined and push past this level.",
      "📈 You’re steady—now take it to the next level.",
      "💡 This is not your peak—keep working and improve.",
      "🔥 You’re close to progress—don’t stop now.",

      "😂 Same score again… looks like you and Physiology agreed to maintain this level for now. But you can definitely do better next time.",
      "😅 No improvement, no drop… just steady. Good, but this is not where you should stop—push higher.",
      "🤣 You and Physiology just shared points today. Next time, try collect all the marks for yourself.",
      "😏 Same performance again… you’re playing it safe. Time to step up and break this level.",
      "😂 Nothing changed this time. At least you’re consistent, but now aim for real improvement.",
      "😅 You didn’t go down, and that’s good—but you didn’t go up either. Next attempt should be different.",
      "🤣 Same score again… looks like your brain pressed ‘repeat’. Time to press ‘upgrade’.",
      "😏 You held your position, but this level is getting too comfortable. Move higher.",
      "😂 Same result again… Physiology is waiting for you to challenge it properly.",
      "😅 You’re stable, but stability is not the goal—progress is.",

      "🤣 You and Physiology are still on the same level… no fight, no win. Next time, dominate it.",
      "😂 Same score again… you tried, but not enough to break through. Push harder next time.",
      "😏 This result shows consistency, but you need improvement. Don’t stay here too long.",
      "😅 You maintained your score, but you have the ability to do more. Show it next time.",
      "🤣 Same performance again… looks like you’re warming up. Time for real action.",
      "😂 You didn’t fall, but you didn’t rise either. Next attempt should take you higher.",
      "😏 You’re comfortable at this level… but growth happens outside comfort.",
      "😅 Same result again… you’re close to improving, just add more effort.",
      "🤣 Physiology is still matching your energy. Increase your effort and outscore it.",
      "😂 Same score… different day. Let the next one be a different result.",

      "😏 You’re consistent, but now aim for excellence. This level is just a step, not the destination.",
      "😂 Same performance again… improvement is knocking, just open the door next time.",
      "🤣 You’re holding steady, but steady is not enough. Push beyond this level.",
      "😅 You stayed the same, but you can definitely do better. Focus and improve.",
      "😏 Same result again… time to change your strategy and aim higher.",
      "😂 You maintained your score, but don’t maintain this level for too long.",
      "🤣 This looks like a warm-up performance. The real improvement should come next.",
      "😅 You’re doing okay, but okay is not the goal—better is.",
      "😏 Same score again… next attempt must break this pattern.",
      "😂 You’re stable, but it’s time to level up and show real progress."
    ]
  },
  
physics:{
 first:["⚡ First attempt in Physics. Focus on understanding the formulas before rushing into calculations.",
"📘 You’re starting Physics now—take it step by step and build your foundation properly.",
"💡 First try in Physics. Don’t rush, understand the concepts and how they apply.",
"🚀 Welcome to Physics. Start strong by focusing on accuracy and understanding.",
"🎯 This is your first Physics attempt. Take your time and think through each question.",
"📊 Beginning Physics practice. Focus more on understanding than speed.",
"💪 First step in Physics—stay calm, think clearly, and give your best effort.",
"📘 You’re just starting. Learn the formulas and how to apply them correctly."
  ],
    increase: [
      "📈 Improvement in Physics! Good progress.",
      "🔥 You’re getting better in Physics.",
      "⚡ Stronger performance — keep going.",
      "⚡ Strong improvement in Physics. Your understanding of formulas is getting better—keep going.",
"📈 You’re doing better in Physics now. Keep practicing calculations and concepts.",
"🔥 Great progress in Physics. Your effort is paying off—don’t slow down.",
"🎯 Your accuracy is improving. Keep focusing on problem-solving.",
"👏 Solid improvement in Physics. You’re on the right track.",
"📊 Your performance is rising. Stay consistent and aim higher.",
"💡 You’re understanding Physics better now. Keep practicing regularly.",
"🚀 Step by step, you’re improving. Stay focused and disciplined.",
"💯 Your hard work is showing in Physics. Keep building on this progress.",
"📘 Better performance noticed. Keep practicing and improving.",

"🔥 Impressive improvement in Physics. Your confidence is growing—keep it up.",
"💪 You’re making real progress. Stay consistent and keep practicing.",
"📈 Your growth is clear. Keep pushing for better results.",
"🎯 You’re solving questions better now. Keep improving your accuracy.",
"👏 Your effort is reflecting in your results. Keep going.",
"💡 Concepts are becoming clearer. Keep revising key topics.",
"🚀 You’re moving forward in Physics. Don’t stop now.",
"📊 Your performance is improving steadily. Stay disciplined.",
"💯 You’re getting better than before. Keep working hard.",
"📘 You’re understanding more clearly now. Keep practicing consistently.",

"🔥 This improvement shows your effort is working. Keep pushing forward.",
"💪 You’re gaining confidence in Physics. Keep revising formulas.",
"📈 Your progress is visible. Stay focused and keep improving.",
"🎯 You’re getting more accurate. Keep working on weak areas.",
"👏 Strong improvement. Keep aiming for excellence.",
"💡 You’re thinking more clearly in Physics now. Keep it up.",
"🚀 Your effort is turning into results. Stay consistent.",
"📊 You’re improving step by step. Keep going.",
"💯 You’re doing better than before. Maintain this momentum.",
"📘 Keep practicing like this. You’re on the right track."

    ],
    decrease: [
      "⚠️ Drop in Physics. Revise formulas.",
      "📉 Physics needs more practice.",
      "💡 Focus on problem-solving.",
      "⚡ Your Physics score dropped, but don’t be discouraged—revise your formulas and try again.",
"📉 Not your best performance in Physics. Focus more on understanding concepts.",
"💡 This drop shows where to improve—go back to key topics and practice them well.",
"🎯 You can do better than this. Take your time and focus on accuracy.",
"📘 A lower score is part of learning—revise and come back stronger.",
"🔥 Don’t give up. Use this result as motivation to improve.",
"💪 You didn’t perform as expected, but with practice, you’ll get better.",
"📊 This result shows what needs attention—work on it step by step.",
"🎯 Stay focused. Your next Physics attempt can be better.",
"📘 Review formulas and calculations—that’s where improvement starts.",

"💡 This result is lower, but your potential is still high. Keep going.",
"🔥 Every setback is a chance to improve. Don’t stop now.",
"💪 Stay consistent. Physics gets easier with practice.",
"📉 Your score dropped, but this is not the end—keep practicing.",
"🎯 Focus on understanding, not just solving quickly.",
"📘 Go back and study the topics you missed.",
"💡 Learn from your mistakes and adjust your approach.",
"🔥 You can recover from this—just stay disciplined.",
"💪 Keep practicing. Better results are coming.",
"📊 This is just one attempt—your next one can improve.",

"🎯 Don’t let this result stop you—use it to grow.",
"📘 You’re still learning, and that’s what matters.",
"💡 Take your time, understand your errors, and improve.",
"🔥 This setback is temporary—your progress will continue.",
"💪 Stay motivated. You’re capable of doing better.",
"📉 A drop today doesn’t define your ability.",
"🎯 Keep working—your improvement is coming.",
"📊 Focus on correcting your mistakes step by step.",
"💡 You’re closer to improvement than you think.",
"🔥 Don’t give up—keep pushing forward."

    ],
    same: [
      "📊 Same performance in Physics.",
      "😐 No change — push harder.",
      "🎯 Stable score. Aim higher.",
      "⚡ Same score again in Physics—this shows consistency, now aim to improve further.",
"📊 You maintained your performance in Physics. Good, but push higher next time.",
"💡 You’re steady, but you can do better. Focus on improving your understanding.",
"🎯 Same result again—now challenge yourself to reach a higher level.",
"📘 You’re consistent, and that’s a strong foundation. Build on it and improve.",
"💪 You didn’t drop, and that matters. Next step is improvement.",
"🔥 Same performance—don’t stay comfortable, aim higher.",
"📈 You held your level, now build on it and improve.",
"🎯 You’re stable, but stability is not the goal—growth is.",
"📘 Same score again—keep practicing and aim for better results.",

"💡 Consistency is showing, but now focus on progress.",
"🔥 You’re maintaining your level—now work towards excellence.",
"💪 Same result, but you have the potential to improve.",
"📊 You’re stable, and that’s a good base. Build on it.",
"🎯 You didn’t fall back, now move forward.",
"📘 Same performance—keep practicing and aim higher.",
"💡 You’re close to improving, just add more effort.",
"🔥 Stay consistent, but don’t stay comfortable.",
"💪 You’re on the right track—now push further.",
"📈 This is a good foundation—now aim for a better result.",

"🎯 You’ve held your position, now aim to grow beyond it.",
"📊 Same score, but improvement is within reach—keep going.",
"💡 You’re building consistency—now build improvement.",
"🔥 Keep working—your progress is just one step away.",
"💪 You can do better than this—stay focused and try again.",
"📘 Same result, but your next attempt can be better.",
"🎯 Stay disciplined and push past this level.",
"📈 You’re steady—now take it to the next level.",
"💡 This is not your peak—keep working and improve.",
"🔥 You’re close to progress—don’t stop now."

    ]
  }

};

function getPerformanceMessage(score, total, subject){

  let results = JSON.parse(localStorage.getItem("cbtResults")) || [];

  let userResults = results.filter(r =>
    r.name.toLowerCase() === currentUser.toLowerCase() &&
    r.subject === subject
  );

  let percent = Math.round((score / total) * 100);

  let subjectSet = performancePrompts[subject] || performancePrompts.math;

  // ✅ FIRST ATTEMPT
  if(userResults.length < 2){
    return getRandom(subjectSet.first);
  }

  // ✅ GET PREVIOUS SCORE
  let prev = userResults[userResults.length - 2];
  let prevPercent = Math.round((prev.score / prev.total) * 100);
  
  

  // ✅ INCREASE
  if(percent > prevPercent){
    return getRandom(subjectSet.increase);
  }

  // ✅ DECREASE
  if(percent < prevPercent){
    return getRandom(subjectSet.decrease);
  }

  // ✅ SAME
  return getRandom(subjectSet.same);
}

let lastMessage = "";

function getRandom(arr){
  let filtered = arr.filter(msg => msg !== lastMessage);

  let choice = filtered.length
    ? filtered[Math.floor(Math.random() * filtered.length)]
    : arr[Math.floor(Math.random() * arr.length)];

  lastMessage = choice;
  return choice;
}
function filterResults(){

  let selected = document.getElementById("subjectFilter").value;

  let cards = document.querySelectorAll(".attempt-card");

  cards.forEach(card => {

    let text = card.innerText.toLowerCase();

    if(selected === "all"){
      card.style.display = "block";
    }
    else if(text.includes(selected)){
      card.style.display = "block";
    }
    else{
      card.style.display = "none";
    }

  });
}
function getMotivation(){
  let motivationMessages = [
    "🔥 Stay consistent. Small progress daily = big success.",
    "📘 Don’t stop now — you’re getting better!",
    "🚀 Practice daily and watch yourself improve.",
    "💪 Discipline beats motivation. Keep going!",
    "🎯 Focus today, succeed tomorrow.",
    "🔥 Stay consistent and keep showing up. Success is built from small efforts repeated daily, so don’t underestimate what you’re doing right now.",
"💪 You may not see big results yet, but you are improving. Keep practicing and trust the process—it will pay off.",
"📘 Don’t rush your learning. Take your time to understand each concept, because real knowledge stays longer than quick guesses.",
"🚀 Every time you try, you’re getting better. Even mistakes are helping you grow, so keep pushing forward.",
"🎯 Focus on doing your best, not being perfect. Improvement comes step by step, not all at once.",
"💡 When something feels difficult, that’s a sign you’re learning. Stay calm, think through it, and keep going.",
"🏆 Success is not about luck—it’s about discipline. Keep practicing, stay focused, and results will follow.",
"📊 Treat every question as an opportunity to improve. The more effort you put in now, the easier it becomes later.",
"🔥 You didn’t start this journey to quit halfway. Keep pushing, even when it feels tough.",
"💪 Your future depends on what you do today. Stay disciplined and give your best effort.",

"📘 Learning takes time, so don’t be discouraged. Every step you take is moving you forward.",
"🚀 You’re building your confidence with every attempt. Keep practicing and trust your growth.",
"🎯 Stay focused and avoid distractions. Give each question your full attention.",
"💡 You don’t have to be perfect, just better than yesterday. Keep improving.",
"🏆 Great results come from consistent effort. Keep showing up and doing the work.",
"📊 Even small progress matters. Keep going and don’t give up.",
"🔥 Push yourself a little more each day. That’s how real improvement happens.",
"💪 Stay strong, even when it feels difficult. That’s where growth happens.",
"📘 Practice with purpose—understand what you’re doing, not just what you’re answering.",
"🚀 You’re capable of more than you think. Keep challenging yourself.",

"🎯 Focus on your goal and stay committed. Distractions will always be there, but your success depends on you.",
"💡 Learn from every mistake. That’s how you become better.",
"🏆 Keep working, even on days you don’t feel like it. Discipline matters more than motivation.",
"📊 Improvement is a process, not an event. Stay patient and keep going.",
"🔥 You’re closer to success than you realize. Don’t stop now.",
"💪 Keep believing in yourself. Your effort will pay off.",
"📘 Stay consistent and keep learning. That’s the key to success.",
"🚀 Every question you answer is building your future.",
"🎯 Stay calm, stay focused, and give your best effort.",
"💡 You’re on the right path—just keep moving forward.",
"📘 Exam is coming—start revising early and don’t wait till the last minute. Give yourself enough time to understand each topic properly.",
"💪 Focus on your weak areas now. Strengthening them before the exam will make a big difference.",
"🎯 Don’t just read—practice questions. That’s the best way to prepare for what you’ll face.",
"📊 Create a simple study plan and stick to it. Consistency matters more than long hours.",
"💡 Make sure you understand concepts, not just memorize. That’s what helps you answer any question.",
"🔥 Reduce distractions and give your study time your full attention.",
"📘 Revise regularly so you don’t forget what you’ve already learned.",
"💪 Take short breaks while reading so your brain can stay fresh and focused.",
"🎯 Practice past questions—they will help you understand exam patterns.",
"📊 Track your progress so you know where you need improvement.",

"💡 Don’t panic. Start preparing now and build your confidence gradually.",
"🔥 Study smart, not just hard—focus on important topics.",
"📘 Go over your notes and highlight key points for quick revision.",
"💪 Stay consistent even on days you don’t feel like studying.",
"🎯 Time yourself while practicing to improve your speed.",
"📊 Avoid cramming everything at once—spread your study time.",
"💡 Ask questions when you don’t understand something.",
"🔥 Keep a positive mindset—your preparation will show in your results.",
"📘 Sleep well before exam day so your brain can function properly.",
"💪 Believe in yourself and stay disciplined until the exam.",

"🎯 Prepare like the exam is tomorrow—don’t delay your effort.",
"📊 Review your mistakes and learn from them.",
"💡 Stay organized—know what you’ve covered and what’s left.",
"🔥 Stay calm and focused throughout your preparation.",
"📘 Read actively—don’t just look at the pages, understand them.",
"💪 Practice regularly to build confidence.",
"🎯 Manage your time well during both reading and the exam.",
"📊 Keep pushing, even when it feels difficult.",
"💡 Your effort now will determine your result later.",
"🔥 Stay committed—you’re closer than you think."
  ];

  return motivationMessages[Math.floor(Math.random() * motivationMessages.length)];
}
function startDailyQuiz(){

  selectedSubject = "daily";

  showScreen("examPage");

  document.getElementById("popupTitle").innerText = "Daily Quiz";
  document.getElementById("startExamBtn").style.background = "green";

  document.getElementById("startPopup").style.display = "flex";
  document.body.classList.add("popup-active");
}
function downloadPDF() {
  const element = document.getElementById("result-content");

  html2pdf()
    .set({
      margin: 10,
      filename: "result-slip.pdf",
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: "mm", format: "a4", orientation: "portrait" }
    })
    .from(element)
    .save();
}
// ================= SETTINGS =================
function showSettings() {
  // Hide all menus first - use classList now
  document.querySelectorAll(".dropdown").forEach(d => d.classList.remove("show"));
  
  // Update settings with current user data
  document.getElementById("settingName").textContent = currentUser;
  document.getElementById("settingMatric").textContent = currentUserData.matric || "N/A";
  document.getElementById("settingDept").textContent = currentUserData.department || "N/A";
  
  // Load saved settings
  loadSettings();
  
  showScreen("settingsPage");
}


function loadSettings() {
  let settings = JSON.parse(localStorage.getItem("cbtSettings")) || {};
  document.getElementById("dailyReminder").checked = settings.dailyReminder || false;
  document.getElementById("progressUpdate").checked = settings.progressUpdate || false;
  document.getElementById("darkMode").checked = settings.darkMode || false;
  
  // Apply dark mode immediately if enabled
  if (settings.darkMode) {
    document.body.classList.add("dark-mode");
  } else {
    document.body.classList.remove("dark-mode");
  }
}


function saveSetting(key, value) {
  let settings = JSON.parse(localStorage.getItem("cbtSettings")) || {};
  settings[key] = value;
  localStorage.setItem("cbtSettings", JSON.stringify(settings));
}


// ================= MENU =================
function toggleMenu(){
  // Find the dropdown in the currently active screen
  let activeScreen = document.querySelector('.screen.active');
  if (!activeScreen) return;
  
  let menu = activeScreen.querySelector('.dropdown');
  if (!menu) return;
  
  if (menu.classList.contains("show")) {
    menu.classList.remove("show");
  } else {
    // Close all other menus first
    document.querySelectorAll(".dropdown").forEach(d => d.classList.remove("show"));
    menu.classList.add("show");
  }
}



function showChangePassword() {
  document.getElementById("changePasswordModal").style.display = "flex";
  document.getElementById("passwordError").textContent = "";
  document.getElementById("currentPassword").value = "";
  document.getElementById("newPassword").value = "";
  document.getElementById("confirmPassword").value = "";
  // ❌ REMOVED: localStorage.setItem("cbtUsers", JSON.stringify(users));
}

function closePasswordModal() {
  document.getElementById("changePasswordModal").style.display = "none";
}

function changePassword() {
  let current = document.getElementById("currentPassword").value;
  let newPass = document.getElementById("newPassword").value;
  let confirm = document.getElementById("confirmPassword").value;
  let errorEl = document.getElementById("passwordError");
  
  // Verify current password
  let userKey = currentUser.toLowerCase();
  if (users[userKey].password !== current) {
    errorEl.textContent = "❌ Current password is incorrect";
    errorEl.style.color = "#dc3545";
    return;
  }
  
  if (newPass.length < 4) {
    errorEl.textContent = "❌ Password must be at least 4 characters";
    errorEl.style.color = "#dc3545";
    return;
  }
  
  if (newPass !== confirm) {
    errorEl.textContent = "❌ New passwords do not match";
    errorEl.style.color = "#dc3545";
    return;
  }
  
  // Update password in memory
  users[userKey].password = newPass;
  
  // ✅ FIX: Save updated users to localStorage so it persists after refresh
  localStorage.setItem("cbtUsers", JSON.stringify(users));
  
  errorEl.textContent = "✅ Password changed successfully!";
  errorEl.style.color = "green";
  
  setTimeout(closePasswordModal, 1500);
}


// ================= STUDY MATERIALS =================
function showStudyMaterials() {
  // Close all menus
  document.querySelectorAll(".dropdown").forEach(d => d.classList.remove("show"));
  showScreen("studyMaterialsPage");
}



const studyMaterials = {
 pio102: [
{
title: "Cell Biology & Body Systems",
type: "content",
icon: "🧬",

content: `

<h2>🧬 Cell (Basic Unit of Life)</h2>

<p>A <b>cell</b> is the smallest unit of life that can carry out all vital activities such as respiration, growth, and reproduction. All living organisms are made up of cells.</p>

<h3>📌 Structure of a Cell</h3>

<ul>
<li><b>Cell Membrane:</b> A thin outer covering that controls what enters and leaves the cell. It is <b>selectively permeable</b>, meaning it allows some substances to pass while blocking others.</li>

<li><b>Cytoplasm:</b> A jelly-like substance inside the cell where most chemical reactions occur. It holds all the organelles in place.</li>

<li><b>Nucleus:</b> The control center of the cell. It contains DNA which controls all activities and determines characteristics of the organism.</li>
</ul>

<h3>⚙️ Cell Organelles and Functions</h3>

<ul>
<li><b>Mitochondria:</b> Known as the powerhouse of the cell. It produces energy (ATP) needed for all activities.</li>

<li><b>Ribosomes:</b> Responsible for protein synthesis. Proteins are needed for growth and repair.</li>

<li><b>Chloroplast (Plant cells only):</b> Contains chlorophyll and carries out photosynthesis (food production using sunlight).</li>

<li><b>Vacuole:</b> Stores water, food, and waste. In plants, it helps maintain firmness.</li>
</ul>

<h3>🌿 Plant vs Animal Cells</h3>

<ul>
<li>Plant cells have <b>cell wall</b> and <b>chloroplast</b>, animal cells do not.</li>
<li>Plant cells can make their own food, animals cannot.</li>
</ul>

<hr>

<h2>🧫 Tissues</h2>

<p>A <b>tissue</b> is a group of similar cells working together to perform a specific function.</p>

<h3>📌 Types of Animal Tissues</h3>

<ul>
<li><b>Epithelial Tissue:</b> Covers and protects body surfaces and lines organs.</li>

<li><b>Connective Tissue:</b> Supports and connects body parts (e.g. bone, blood, fat).</li>

<li><b>Muscle Tissue:</b> Responsible for movement by contraction and relaxation.</li>

<li><b>Nervous Tissue:</b> Transmits impulses and coordinates body activities.</li>
</ul>

<h3>🌿 Plant Tissues</h3>

<ul>
<li><b>Xylem:</b> Transports water and minerals from roots to leaves (upward movement).</li>

<li><b>Phloem:</b> Transports food from leaves to other parts of the plant.</li>
</ul>

<hr>

<h2>🦴 Skeletal System</h2>

<p>The <b>skeletal system</b> is made up of bones and cartilage. It forms the framework of the body.</p>

<h3>📌 Functions of the Skeleton</h3>

<ul>
<li><b>Support:</b> Gives the body shape and keeps it upright.</li>

<li><b>Protection:</b> Protects vital organs (skull protects brain, ribs protect heart and lungs).</li>

<li><b>Movement:</b> Works together with muscles to produce movement.</li>

<li><b>Blood Cell Production:</b> Bone marrow produces red and white blood cells.</li>
</ul>

<h3>📌 Important Parts</h3>

<ul>
<li><b>Skull:</b> Protects the brain.</li>
<li><b>Rib Cage:</b> Protects heart and lungs.</li>
<li><b>Vertebral Column:</b> Supports body and protects spinal cord.</li>
</ul>

<hr>

<h2>🔗 Joints</h2>

<p>A <b>joint</b> is a point where two or more bones meet. Joints allow movement and flexibility.</p>

<h3>📌 Types of Joints</h3>

<ul>
<li><b>Hinge Joint:</b> Allows movement in one direction (e.g. elbow, knee).</li>

<li><b>Ball and Socket Joint:</b> Allows movement in all directions (e.g. shoulder, hip).</li>

<li><b>Pivot Joint:</b> Allows rotational movement (e.g. neck).</li>
</ul>

<h3>📌 Supporting Structures</h3>

<ul>
<li><b>Ligament:</b> Connects bone to bone and stabilizes joints.</li>

<li><b>Tendon:</b> Connects muscle to bone and helps movement.</li>
</ul>

<hr>

<h2>💪 Muscular System</h2>

<p>The <b>muscular system</b> consists of muscles that contract and relax to produce movement.</p>

<h3>📌 Types of Muscles</h3>

<ul>
<li><b>Skeletal Muscle:</b> Voluntary muscles attached to bones. Responsible for body movement.</li>

<li><b>Smooth Muscle:</b> Involuntary muscles found in organs like stomach and intestines.</li>

<li><b>Cardiac Muscle:</b> Found only in the heart. Works continuously without fatigue.</li>
</ul>

<h3>📌 How Muscles Work</h3>

<p>Muscles work in pairs. One muscle contracts while the other relaxes. Muscles can only pull, not push.</p>

<hr>

<h2>🔁 Movement of Substances</h2>

<h3>🌫 Diffusion</h3>
<p>Movement of particles from a region of high concentration to low concentration. No energy is required.</p>

<h3>💧 Osmosis</h3>
<p>Movement of water across a semi-permeable membrane from high water concentration to low water concentration.</p>

<h3>⚡ Active Transport</h3>
<p>Movement of substances from low concentration to high concentration using energy.</p>

<hr>

<h2>🎯 Summary</h2>

<ul>
<li>Cells form tissues</li>
<li>Tissues form organs</li>
<li>Organs form systems</li>
<li>Systems make up the organism</li>
</ul>

<p>This shows how all parts of the body are connected and work together.</p>

`
}, 

  {
    title: "Introduction to Human Physiology(1)",
    type: "content",
    icon: "🧬",
    content: `
      <h2>🧬 Introduction to Human Physiology</h2>

      <p><b>Physiology</b> is the branch of biology that deals with how living organisms function.</p>

      <div style="background:#e3f2fd; padding:15px; border-radius:10px; margin:10px 0;">
        <p><b>Simple Meaning:</b> Physiology means studying how the body works.</p>
        <p>For example, how the heart pumps blood, how the lungs help in breathing, and how the brain controls the whole body.</p>
      </div>

      <h3>📘 Meaning of Key Terms</h3>
      <ul>
        <li><b>Function:</b> the work something does</li>
        <li><b>Organ:</b> a body part that performs a special work</li>
        <li><b>System:</b> a group of organs working together</li>
      </ul>

      <h3>💡 Full Explanation</h3>
      <p>
        Human physiology helps us understand the normal working condition of the human body.
        It explains how different parts of the body carry out their duties.
      </p>

      <p>
        For example:
      </p>
      <ul>
        <li>The <b>heart</b> pumps blood</li>
        <li>The <b>lungs</b> take in oxygen</li>
        <li>The <b>kidneys</b> filter waste</li>
        <li>The <b>brain</b> controls actions</li>
      </ul>

      <h3>📌 Importance</h3>
      <ul>
        <li>Helps in medicine and nursing</li>
        <li>Helps understand diseases</li>
        <li>Helps explain body processes</li>
      </ul>
     

      <h2>⚖️ Homeostasis</h2>

      <p><b>Homeostasis</b> means the ability of the body to maintain a stable internal environment.</p>

      <div style="background:#e8f5e9; padding:15px; border-radius:10px; margin:10px 0;">
        <p><b>Simple Meaning:</b> The body tries to keep everything normal inside, even if outside changes.</p>
      </div>

      <h3>🌡️ Example</h3>
      <ul>
        <li>When the weather is hot → you sweat</li>
        <li>When it is cold → you shiver</li>
      </ul>

      <h3>📘 Hard Terms Explained</h3>
      <ul>
        <li><b>Stable:</b> steady or balanced</li>
        <li><b>Internal:</b> inside the body</li>
        <li><b>Environment:</b> condition around something</li>
      </ul>

      <h3>🔄 Types of Feedback</h3>
      <p><b>Negative Feedback:</b> brings the body back to normal.</p>
      <p>Example: body temperature regulation.</p>

      <p><b>Positive Feedback:</b> increases the action.</p>
      <p>Example: labour contractions during childbirth.</p>

      <h2>❤️ Cardiovascular System</h2>

      <p>This is the system responsible for blood circulation in the body.</p>

      <div style="background:#fff3e0; padding:15px; border-radius:10px;">
        <p><b>Simple Meaning:</b> It moves blood, oxygen, and food round the body.</p>
      </div>

      <h3>🫀 Main Parts</h3>
      <ul>
        <li><b>Heart:</b> pumps blood</li>
        <li><b>Arteries:</b> carry blood away from the heart</li>
        <li><b>Veins:</b> bring blood back to the heart</li>
        <li><b>Capillaries:</b> tiny blood vessels for exchange</li>
      </ul>

      <h3>📘 Meaning of Terms</h3>
      <ul>
        <li><b>Circulation:</b> movement round the body</li>
        <li><b>Oxygen:</b> air needed by cells</li>
        <li><b>Nutrients:</b> food substances needed by the body</li>
      </ul>

      <h3>📌 Functions</h3>
      <ul>
        <li>Supplies oxygen</li>
        <li>Supplies nutrients</li>
        <li>Removes carbon dioxide</li>
        <li>Removes waste products</li>
      </ul>

      <h2>🫁 Respiratory System</h2>

      <p>This system helps in breathing and gas exchange.</p>

      <div style="background:#e1f5fe; padding:15px; border-radius:10px;">
        <p><b>Simple Meaning:</b> It helps the body take in oxygen and remove bad air (carbon dioxide).</p>
      </div>

      <h3>📘 Key Terms</h3>
      <ul>
        <li><b>Inhalation:</b> breathing in</li>
        <li><b>Exhalation:</b> breathing out</li>
        <li><b>Gas exchange:</b> swapping oxygen for carbon dioxide</li>
      </ul>

      <h3>📌 Organs Involved</h3>
      <ul>
        <li>Nose</li>
        <li>Trachea</li>
        <li>Lungs</li>
        <li>Bronchi</li>
      </ul>
    
  

      <h2>🧠 Nervous System</h2>

      <p>The nervous system is the control and communication system of the body.</p>

      <div style="background:#ede7f6; padding:15px; border-radius:10px;">
        <p><b>Simple Meaning:</b> Na the system wey control everything you do — thinking, moving, feeling.</p>
      </div>

      <h3>📌 Main Parts</h3>
      <ul>
        <li><b>Brain:</b> the control center of the body</li>
        <li><b>Spinal Cord:</b> carries messages between brain and body</li>
        <li><b>Nerves:</b> spread messages to all parts of the body</li>
      </ul>

      <h3>📘 Meaning of Terms</h3>
      <ul>
        <li><b>Impulse:</b> message sent through nerves</li>
        <li><b>Stimulus:</b> anything that causes a reaction</li>
        <li><b>Response:</b> the reaction to a stimulus</li>
      </ul>

      <h3>⚡ Functions</h3>
      <ul>
        <li>Controls body activities</li>
        <li>Helps in thinking and memory</li>
        <li>Coordinates movement</li>
        <li>Responds to changes in the environment</li>
      </ul>

      <h2>🦋 Endocrine System</h2>

      <p>This system is responsible for producing hormones in the body.</p>

      <div style="background:#fff8e1; padding:15px; border-radius:10px;">
        <p><b>Simple Meaning:</b> Na system wey send chemical messages through blood to control body activities.</p>
      </div>

      <h3>📘 Key Term</h3>
      <ul>
        <li><b>Hormone:</b> chemical messenger that controls body functions</li>
      </ul>

      <h3>📌 Major Glands</h3>
      <ul>
        <li>Pituitary gland (master gland)</li>
        <li>Thyroid gland</li>
        <li>Adrenal gland</li>
        <li>Pancreas</li>
      </ul>

      <h3>⚙️ Functions</h3>
      <ul>
        <li>Controls growth and development</li>
        <li>Regulates metabolism (how body uses energy)</li>
        <li>Controls stress response</li>
        <li>Maintains body balance (homeostasis)</li>
      </ul>

      <h2>💪 Muscular System</h2>

      <p>The muscular system is responsible for movement of the body.</p>

      <div style="background:#e8f5e9; padding:15px; border-radius:10px;">
        <p><b>Simple Meaning:</b> Na muscles dey help you move your body and organs.</p>
      </div>

      <h3>📌 Types of Muscles</h3>
      <ul>
        <li><b>Skeletal Muscle:</b> you control it (e.g. hand, leg)</li>
        <li><b>Smooth Muscle:</b> works automatically (e.g. stomach)</li>
        <li><b>Cardiac Muscle:</b> found in the heart only</li>
      </ul>

      <h3>📘 Meaning of Terms</h3>
      <ul>
        <li><b>Voluntary:</b> under your control</li>
        <li><b>Involuntary:</b> works without your control</li>
      </ul>

      <h3>⚙️ Functions</h3>
      <ul>
        <li>Movement of the body</li>
        <li>Maintains posture</li>
        <li>Produces heat</li>
      </ul>

      <p><b>Important Note:</b> Muscles can only pull, they cannot push.</p>

      <h2>🦴 Skeletal System</h2>

      <p>The skeletal system is the framework of the body made up of bones.</p>

      <div style="background:#f3e5f5; padding:15px; border-radius:10px;">
        <p><b>Simple Meaning:</b> Na bones dey support your body and give you shape.</p>
      </div>

      <h3>📌 Parts</h3>
      <ul>
        <li><b>Bones:</b> hard structure of the body</li>
        <li><b>Cartilage:</b> soft flexible tissue</li>
        <li><b>Ligaments:</b> connect bone to bone</li>
      </ul>

      <h3>📘 Key Terms</h3>
      <ul>
        <li><b>Support:</b> hold something up</li>
        <li><b>Protection:</b> prevent damage</li>
      </ul>

      <h3>⚙️ Functions</h3>
      <ul>
        <li>Supports the body</li>
        <li>Protects organs (brain, heart)</li>
        <li>Helps in movement</li>
        <li>Produces blood cells</li>
      </ul>

      <h2>🚽 Urinary System</h2>

      <p>This system removes waste products from the body through urine.</p>

      <div style="background:#e1f5fe; padding:15px; border-radius:10px;">
        <p><b>Simple Meaning:</b> Na system wey clean your blood and remove dirty water from your body.</p>
      </div>

      <h3>📌 Main Parts</h3>
      <ul>
        <li><b>Kidneys:</b> filter blood</li>
        <li><b>Ureters:</b> carry urine</li>
        <li><b>Bladder:</b> stores urine</li>
        <li><b>Urethra:</b> removes urine</li>
      </ul>

      <h3>📘 Meaning of Terms</h3>
      <ul>
        <li><b>Excretion:</b> removal of waste</li>
        <li><b>Urine:</b> liquid waste</li>
      </ul>

      <h3>⚙️ Functions</h3>
      <ul>
        <li>Removes waste from blood</li>
        <li>Maintains water balance</li>
        <li>Controls salt level</li>
        <li>Helps regulate blood pressure</li>
      </ul>
    `
  },



// ================= pio 102 STUDY MATERIALS (HUMAN PHYSIOLOGY) =================


  {
    title: "Introduction to Human Physiology(2)",
    type: "content",
    icon: "🧬",
    content: `
      <h2>🧬 Wetin be Physiology?</h2>
      
      <p><b>Physiology</b> na the study of how the human body dey work. E dey look how all the parts of the body dey function together to maintain life.</p>
      
      <h3>📌 Key Definition</h3>
      <div style="background: #e3f2fd; padding: 15px; border-radius: 10px; margin: 10px 0;">
        <p><b>Physiology</b> = The study of how the human body and its parts dey work to maintain life.</p>
      </div>
      
      <h3>🔍 Why Physiology Important?</h3>
      <ul>
        <li>E help us understand how the body dey function normally</li>
        <li>E help doctors know when something dey wrong for the body</li>
        <li>E help us understand how to maintain good health</li>
      </ul>
      
      <h3>💡 Simple Example</h3>
      <p>Just like how you need to understand how engine dey work before you fit repair car, physiology help us understand how the body engine (organs) dey work.</p>

      <h2>🏗️ How the Body dey Organized (From Small to Big)</h2>
      
      <p>The human body get different levels of organization, from the smallest unit to the whole body. Make I break am down for you:</p>
      
      <h3>📊 The 6 Levels of Organization</h3>
      
      <table border="1" cellpadding="8" style="width:100%; border-collapse: collapse;">
        <tr style="background: #007bff; color: white;">
          <th>Level</th>
          <th>Definition (Wetin e mean)</th>
          <th>Example</th>
        </tr>
        <tr>
          <td><b>1. Chemical Level</b></td>
          <td>The simplest level. Atoms and molecules wey dey form the body</td>
          <td>Oxygen (O₂), Carbon, Glucose (sugar), Proteins</td>
        </tr>
        <tr>
          <td><b>2. Cellular Level</b></td>
          <td>The basic unit of life. Cell na the smallest living thing</td>
          <td>Nerve cell, Muscle cell, Blood cell</td>
        </tr>
        <tr>
          <td><b>3. Tissue Level</b></td>
          <td>Group of similar cells wey dey work together</td>
          <td>Muscle tissue, Nerve tissue, Skin tissue</td>
        </tr>
        <tr>
          <td><b>4. Organ Level</b></td>
          <td>Structure made of different tissues wey dey work together</td>
          <td>Heart, Brain, Kidney, Liver</td>
        </tr>
        <tr>
          <td><b>5. System Level</b></td>
          <td>Organs wey dey work together to perform specific function</td>
          <td>Digestive system, Respiratory system, Nervous system</td>
        </tr>
        <tr>
          <td><b>6. Organism Level</b></td>
          <td>The whole body with all systems working together</td>
          <td>The complete human being</td>
        </tr>
      </table>
      
      <h3>📝 Memory Tip</h3>
      <p><b>C</b>hemical → <b>C</b>ell → <b>T</b>issue → <b>O</b>rgan → <b>S</b>ystem → <b>O</b>rganism</p>
      <p><i>"Chemical Cell Take Organ System Organism"</i></p>
      
      <h3>🔍 Types of Tissues (Tissue Level)</h3>
      <ul>
        <li><b>Epithelial Tissue:</b> Tissue wey dey cover body surfaces and line organs (like skin)</li>
        <li><b>Muscle Tissue:</b> Tissue wey dey help with movement</li>
        <li><b>Nervous Tissue:</b> Tissue wey dey carry messages (like wire)</li>
        <li><b>Connective Tissue:</b> Tissue wey dey support and connect parts (like bone, blood, fat)</li>
      </ul>

      <h2>⚖️ Wetin be Homeostasis?</h2>
      
      <p><b>Homeostasis</b> na the ability of the body to maintain stable internal environment despite changes for outside. In simple terms, e mean say the body dey try keep everything balanced.</p>
      
      <h3>📌 Definition Breakdown</h3>
      <div style="background: #e8f5e9; padding: 15px; border-radius: 10px;">
        <p><b>Homeostasis</b> = The ability of the body to maintain a stable internal environment despite changes in the external environment.</p>
      </div>
      
      <h3>🌡️ Normal Body Conditions Wey Homeostasis dey Maintain</h3>
      
      <table border="1" cellpadding="8" style="width:100%; border-collapse: collapse;">
        <tr style="background: #28a745; color: white;">
          <th>Variable (Wetin e dey check)</th>
          <th>Normal Range</th>
        </tr>
        <tr>
          <td>Body Temperature</td>
          <td>~37°C (around 37 degrees)</td>
        </tr>
        <tr>
          <td>Blood Glucose (Sugar)</td>
          <td>70-110 mg/dL</td>
        </tr>
        <tr>
          <td>Blood pH (Acidity/Alkalinity)</td>
          <td>7.35-7.45 (slightly alkaline)</td>
        </tr>
        <tr>
          <td>Blood Pressure</td>
          <td>~120/80 mmHg</td>
        </tr>
        <tr>
          <td>Oxygen Level</td>
          <td>Stable</td>
        </tr>
      </table>
      
      <h3>🔧 Components of Homeostasis Control System</h3>
      <p>Every homeostasis control system get three main parts:</p>
      
      <ol>
        <li><b>Receptor (Sensor):</b> This na the part wey dey detect change for the environment. Example: Temperature receptors for skin wey dey sense when weather too hot or too cold.</li>
        
        <li><b>Control Centre (Brain/Spinal Cord):</b> This na the "brain" of the operation. E dey receive information from the receptor and decide wetin to do. Example: Brain wey dey process the temperature information.</li>
        
        <li><b>Effector:</b> This na the part wey dey carry out the response. Example: Sweat glands and muscles wey dey respond to correct the temperature.</li>
      </ol>
      
      <h3>🔄 Types of Feedback Mechanisms</h3>
      
      <div style="background: #fff3e0; padding: 15px; border-radius: 10px; margin: 10px 0;">
        <h4>1. Negative Feedback (Most Common)</h4>
        <p>This na when the body dey reverse a change to return to normal. E dey work like thermostat for AC.</p>
        <p><b>Example:</b> When body temperature rise → Brain detect am → Sweat glands produce sweat → Body cool down → Temperature return to normal.</p>
      </div>
      
      <div style="background: #ffebee; padding: 15px; border-radius: 10px; margin: 10px 0;">
        <h4>2. Positive Feedback (Less Common)</h4>
        <p>This na when the body dey increase or enhance the change until the event complete.</p>
        <p><b>Examples:</b></p>
        <ul>
          <li>Childbirth contractions</li>
          <li>Blood clotting</li>
        </ul>
      </div>
      
      <h3>🎯 Example of Temperature Regulation (Negative Feedback)</h3>
      <ol>
        <li>When body temperature RISE (e.g., during hot weather)</li>
        <li>Receptors for skin detect the heat</li>
        <li>Brain (control centre) receive the signal</li>
        <li>Brain send message to effectors:</li>
        <ul>
          <li>Sweat glands → Produce sweat to cool body</li>
          <li>Blood vessels → Widen (vasodilation) to release heat</li>
        </ul>
        <li>Body temperature FALL back to normal</li>
        <li>Shivering stop, sweating reduce</li>
      </ol>
      
      <h3>📝 Simple Memory Tip</h3>
      <p><b>Negative feedback</b> = Reverse the change (bring am back to normal)<br>
      <b>Positive feedback</b> = Increase the change (make am continue until e finish)</p>

      <h2>🦴 Wetin be Skeletal System?</h2>
      
      <p>The <b>skeletal system</b> na the framework of the body. E consist of bones, cartilage, ligaments, and joints. Adult human body get 206 bones!</p>
      
      <h3>📌 Main Parts of Skeletal System</h3>
      
      <table border="1" cellpadding="8" style="width:100%; border-collapse: collapse;">
        <tr style="background: #6c757d; color: white;">
          <th>Part</th>
          <th>Description (Wetin e be)</th>
          <th>Function</th>
        </tr>
        <tr>
          <td><b>Bones</b></td>
          <td>Hard structures wey dey form the skeleton</td>
          <td>Provide structure and shape</td>
        </tr>
        <tr>
          <td><b>Cartilage</b></td>
          <td>Smooth, flexible tissue (soft bone)</td>
          <td>Reduce friction between bones, found for nose and ears</td>
        </tr>
        <tr>
          <td><b>Ligaments</b></td>
          <td>Strong bands wey dey connect bone to bone</td>
          <td>Provide joint stability</td>
        </tr>
        <tr>
          <td><b>Joints</b></td>
          <td>Points where two bones meet</td>
          <td>Allow movement</td>
        </tr>
      </table>
      
      <h3>🎯 Functions of the Skeletal System</h3>
      <ol>
        <li><b>Support:</b> E give body shape and posture. Without am, body go be like jelly!</li>
        <li><b>Protection:</b> E protect vital organs:
          <ul>
            <li>Skull → Protect brain</li>
            <li>Rib cage → Protect heart and lungs</li>
            <li>Vertebral column (spine) → Protect spinal cord</li>
          </ul>
        </li>
        <li><b>Movement:</b> E work with muscles to produce movement</li>
        <li><b>Blood Cell Production:</b> Bone marrow dey produce red and white blood cells</li>
        <li><b>Mineral Storage:</b> Bones store calcium and phosphorus</li>
      </ol>
      
      <h3>🦴 Divisions of the Skeleton</h3>
      
      <div style="background: #e3f2fd; padding: 15px; border-radius: 10px; margin: 10px 0;">
        <h4>1. Axial Skeleton (80 bones)</h4>
        <p>This na the central axis of the body. E include:</p>
        <ul>
          <li>Skull (cranium and face bones)</li>
          <li>Vertebral column (spine/backbone)</li>
          <li>Rib cage and sternum (breastbone)</li>
        </ul>
        <p><b>Main function:</b> Protection of brain, spinal cord, heart, and lungs</p>
      </div>
      
      <div style="background: #e8f5e9; padding: 15px; border-radius: 10px; margin: 10px 0;">
        <h4>2. Appendicular Skeleton (126 bones)</h4>
        <p>This na the limbs and their attachments. E include:</p>
        <ul>
          <li>Shoulder girdle (pectoral girdle)</li>
          <li>Arms and hands</li>
          <li>Hip girdle (pelvic girdle)</li>
          <li>Legs and feet</li>
        </ul>
        <p><b>Main function:</b> Movement and manipulation of the environment</p>
      </div>
      
      <h3>🔧 Types of Joints</h3>
      <ul>
        <li><b>Fixed Joints:</b> No movement at all (e.g., skull bones)</li>
        <li><b>Slightly Movable Joints:</b> Limited movement (e.g., joints between vertebrae)</li>
        <li><b>Freely Movable Joints:</b> Wide range of movement (e.g., shoulder, knee, hip)</li>
      </ul>

      <h2>❤️ Wetin be Cardiovascular System?</h2>
      
      <p>The <b>cardiovascular system</b> (also called circulatory system) na the transport system of the body. E dey carry oxygen, nutrients, hormones, and waste products throughout the body. The heart, blood vessels, and blood na the main components.</p>
      
      <h3>📌 Main Components</h3>
      
      <table border="1" cellpadding="8" style="width:100%; border-collapse: collapse;">
        <tr style="background: #dc3545; color: white;">
          <th>Component</th>
          <th>Description</th>
          <th>Function</th>
        </tr>
        <tr>
          <td><b>Heart</b></td>
          <td>Muscular organ wey dey pump blood</td>
          <td>Pump blood throughout the body (~60-100 times per minute)</td>
        </tr>
        <tr>
          <td><b>Arteries</b></td>
          <td>Blood vessels wey dey carry blood AWAY from heart</td>
          <td>Usually carry oxygen-rich blood (except pulmonary artery)</td>
        </tr>
        <tr>
          <td><b>Veins</b></td>
          <td>Blood vessels wey dey carry blood TO the heart</td>
          <td>Usually carry oxygen-poor blood (except pulmonary vein)</td>
        </tr>
        <tr>
          <td><b>Capillaries</b></td>
          <td>Tiny blood vessels wey connect arteries and veins</td>
          <td>Where exchange of gases and nutrients occur</td>
        </tr>
      </table>
      
      <h3>🩸 Components of Blood</h3>
      <p>Blood get four main components:</p>
      <ol>
        <li><b>Red Blood Cells (RBCs/Erythrocytes):</b> 
          <ul>
            <li>Carry oxygen from lungs to body tissues</li>
            <li>Contain hemoglobin (red pigment wey dey bind oxygen)</li>
          </ul>
        </li>
        <li><b>White Blood Cells (WBCs/Leukocytes):</b>
          <ul>
            <li>Fight infection and protect against disease</li>
            <li>Different types: neutrophils, lymphocytes, monocytes, etc.</li>
          </ul>
        </li>
        <li><b>Platelets (Thrombocytes):</b>
          <ul>
            <li>Help blood clot when injury occur</li>
            <li>Prevent excessive bleeding</li>
          </ul>
        </li>
        <li><b>Plasma:</b>
          <ul>
            <li>Liquid part of blood (about 55% of blood volume)</li>
            <li>Carries nutrients, hormones, and waste products</li>
          </ul>
        </li>
      </ol>
      
      <h3>🔄 Types of Circulation</h3>
      
      <div style="background: #e3f2fd; padding: 15px; border-radius: 10px; margin: 10px 0;">
        <h4>1. Pulmonary Circulation (Heart → Lungs → Heart)</h4>
        <ul>
          <li>Heart pump blood to lungs to pick up oxygen</li>
          <li>Blood return to heart with oxygen</li>
        </ul>
      </div>
      
      <div style="background: #e8f5e9; padding: 15px; border-radius: 10px; margin: 10px 0;">
        <h4>2. Systemic Circulation (Heart → Body → Heart)</h4>
        <ul>
          <li>Heart pump blood to the entire body</li>
          <li>Deliver oxygen and nutrients to tissues</li>
          <li>Pick up carbon dioxide and waste</li>
          <li>Return to heart</li>
        </ul>
      </div>
      
      <p><b>Key Point:</b> Humans get <b>double circulation</b> - blood pass through heart TWO times for one complete journey (once for lungs, once for body).</p>
      
      <h3>🎯 Functions of the Cardiovascular System</h3>
      <ol>
        <li>Transport oxygen from lungs to body tissues</li>
        <li>Remove carbon dioxide (waste gas) from tissues to lungs</li>
        <li>Transport nutrients from digestive system to cells</li>
        <li>Transport hormones from endocrine glands to target organs</li>
        <li>Help regulate body temperature</li>
        <li>Protect against infection (through white blood cells)</li>
        <li>Help blood clot when injury occur</li>
      </ol>

      <h2>🫁 Wetin be Respiratory System?</h2>
      
      <p>The <b>respiratory system</b> na the system wey dey responsible for breathing. E dey bring oxygen enter the body and remove carbon dioxide (waste gas). E work closely with the circulatory system.</p>
      
      <h3>📌 Main Parts of Respiratory System</h3>
      
      <table border="1" cellpadding="8" style="width:100%; border-collapse: collapse;">
        <tr style="background: #17a2b8; color: white;">
          <th>Part</th>
          <th>Description</th>
          <th>Function</th>
        </tr>
        <tr>
          <td><b>Nose and Nasal Cavity</b></td>
          <td>The entrance where air enter</td>
          <td>Filter, warm, and moisten air; contain hairs and mucus to trap dust</td>
        </tr>
        <tr>
          <td><b>Pharynx (Throat)</b></td>
          <td>Passageway for air and food</td>
          <td>Common passage for air and food</td>
        </tr>
        <tr>
          <td><b>Larynx (Voice Box)</b></td>
          <td>Contains vocal cords</td>
          <td>Produce sound (voice); prevent food from entering trachea</td>
        </tr>
        <tr>
          <td><b>Trachea (Windpipe)</b></td>
          <td>Tube wey dey carry air to lungs</td>
          <td>Transport air; lined with cilia (tiny hairs) and mucus to trap particles</td>
        </tr>
        <tr>
          <td><b>Bronchi and Bronchioles</b></td>
          <td>Branches of trachea wey dey enter lungs</td>
          <td>Distribute air to different parts of lungs</td>
        </tr>
        <tr>
          <td><b>Lungs</b></td>
          <td>Two spongy organs for gas exchange</td>
          <td>Main organs of respiration; contain alveoli</td>
        </tr>
        <tr>
          <td><b>Alveoli (Air Sacs)</b></td>
          <td>Tiny air sacs for the lungs</td>
          <td>Where oxygen enter blood and carbon dioxide leave blood</td>
        </tr>
        <tr>
          <td><b>Diaphragm</b></td>
          <td>Muscle sheet below lungs</td>
          <td>Helps in breathing (inhalation and exhalation)</td>
        </tr>
      </table>
      
      <h3>🔄 How Breathing Work (Mechanism of Breathing)</h3>
      
      <div style="background: #e8f5e9; padding: 15px; border-radius: 10px; margin: 10px 0;">
        <h4>Inhalation (Breathing In)</h4>
        <ol>
          <li>Diaphragm contract (tighten) and move DOWN</li>
          <li>Rib muscles contract and lift rib cage UP and OUT</li>
          <li>Chest cavity expand (get bigger)</li>
          <li>Air pressure for chest decrease</li>
          <li>Air rush IN from outside to fill the space</li>
        </ol>
      </div>
      
      <div style="background: #ffebee; padding: 15px; border-radius: 10px; margin: 10px 0;">
        <h4>Exhalation (Breathing Out)</h4>
        <ol>
          <li>Diaphragm relax and move UP</li>
          <li>Rib muscles relax and rib cage move DOWN and IN</li>
          <li>Chest cavity shrink (get smaller)</li>
          <li>Air pressure for chest increase</li>
          <li>Air rush OUT to release carbon dioxide</li>
        </ol>
      </div>
      
      <h3>🫁 Gas Exchange for Alveoli</h3>
      <p>This na the most important part of respiration:</p>
      <ul>
        <li><b>Oxygen:</b> Move from alveoli (high concentration) → Blood (low concentration)</li>
        <li><b>Carbon Dioxide:</b> Move from blood (high concentration) → Alveoli (low concentration)</li>
      </ul>
      <p>This exchange happen through <b>diffusion</b> (movement from high to low concentration).</p>
      
      <h3>🎯 Functions of Respiratory System</h3>
      <ol>
        <li>Bring oxygen enter the body for cells to use</li>
        <li>Remove carbon dioxide (waste product) from the body</li>
        <li>Help maintain acid-base balance (pH) for blood</li>
        <li>Help produce sound for speech</li>
        <li>Filter and clean air before e reach lungs</li>
      </ol>
    

      <h2>🧠 Wetin be Nervous System?</h2>
      
      <p>The <b>nervous system</b> na the control and communication system of the body. E dey like the "electrical wiring" wey dey carry messages between the brain and other parts of the body. E dey control all body activities.</p>
      
      <h3>📌 Main Parts of Nervous System</h3>
      
      <table border="1" cellpadding="8" style="width:100%; border-collapse: collapse;">
        <tr style="background: #6f42c1; color: white;">
          <th>Part</th>
          <th>Description</th>
          <th>Function</th>
        </tr>
        <tr>
          <td><b>Brain</b></td>
          <td>Control center of the body; located for skull</td>
          <td>Process information, control body activities, thinking, memory</td>
        </tr>
        <tr>
          <td><b>Spinal Cord</b></td>
          <td>Long bundle of nerves wey dey inside vertebral column</td>
          <td>Connect brain to rest of body; carry messages up and down</td>
        </tr>
        <tr>
          <td><b>Nerves</b></td>
          <td>Bundles of nerve fibers (like electrical wires)</td>
          <td>Carry electrical signals throughout the body</td>
        </tr>
      </table>
      
      <h3>🧠 Divisions of the Nervous System</h3>
      
      <div style="background: #e3f2fd; padding: 15px; border-radius: 10px; margin: 10px 0;">
        <h4>1. Central Nervous System (CNS)</h4>
        <p><b>Components:</b> Brain and Spinal Cord</p>
        <p><b>Function:</b></p>
        <ul>
          <li>Process and interpret information</li>
          <li>Control body activities</li>
          <li>Site of intelligence, memory, and emotions</li>
        </ul>
      </div>
      
      <div style="background: #e8f5e9; padding: 15px; border-radius: 10px; margin: 10px 0;">
        <h4>2. Peripheral Nervous System (PNS)</h4>
        <p><b>Components:</b> All nerves outside the CNS</p>
        <p><b>Function:</b> Carry messages between CNS and rest of body</p>
        <p><b>Subdivisions:</b></p>
        <ul>
          <li><b>Somatic Nervous System:</b> Control voluntary actions (walking, writing) - things you fit control</li>
          <li><b>Autonomic Nervous System:</b> Control involuntary actions (heartbeat, digestion) - things wey dey happen automatically</li>
        </ul>
      </div>
      
      <h3>⚡ Functional Divisions</h3>
      
      <table border="1" cellpadding="8" style="width:100%; border-collapse: collapse;">
        <tr style="background: #ffc107;">
          <th>Division</th>
          <th>What E Control</th>
          <th>Examples</th>
        </tr>
        <tr>
          <td><b>Somatic</b></td>
          <td>Voluntary actions (conscious control)</td>
          <td>Walking, writing, talking</td>
        </tr>
        <tr>
          <td><b>Autonomic - Sympathetic</b></td>
          <td>"Fight or Flight" response (emergency)</td>
          <td>Increase heartbeat, dilate pupils when you dey fear</td>
        </tr>
        <tr>
          <td><b>Autonomic - Parasympathetic</b></td>
          <td>"Rest and Digest" (normal conditions)</td>
          <td>Decrease heartbeat, aid digestion</td>
        </tr>
      </table>
      
      <h3>🎯 Functions of Nervous System</h3>
      <ol>
        <li>Detect stimuli (changes for environment) - like heat, cold, pain, touch</li>
        <li>Process information and make decisions</li>
        <li>Control body movements and responses</li>
        <li>Maintain homeostasis</li>
        <li>Enable thinking, learning, and memory</li>
        <li>Control emotions</li>
      </ol>
      
      <h3>📝 Simple Explanation</h3>
      <p>Think of the nervous system like telephone system:</p>
      <ul>
        <li><b>Brain</b> = Central office wey dey process all calls</li>
        <li><b>Spinal cord</b> = Main telephone line</li>
        <li><b>Nerves</b> = Wires wey dey carry messages to different houses (body parts)</li>
      </ul>

      <h2>🦋 Wetin be Endocrine System?</h2>
      
      <p>The <b>endocrine system</b> na the body's chemical messenger system. E dey use <b>hormones</b> (chemical substances) to control body activities. Unlike nervous system wey dey use electrical signals fast-fast, endocrine system dey use chemical signals wey dey act slowly but their effects dey last longer.</p>
      
      <h3>📌 Key Definition</h3>
      <div style="background: #fff3e0; padding: 15px; border-radius: 10px;">
        <p><b>Hormones</b> = Chemical messengers wey dey travel through blood to target organs to control their activities.</p>
      </div>
      
      <h3>🎯 Difference Between Nervous and Endocrine System</h3>
      <table border="1" cellpadding="8" style="width:100%; border-collapse: collapse;">
        <tr style="background: #fd7e14; color: white;">
          <th>Feature</th>
          <th>Nervous System</th>
          <th>Endocrine System</th>
        </tr>
        <tr>
          <td><b>Signal Type</b></td>
          <td>Electrical (nerve impulses)</td>
          <td>Chemical (hormones)</td>
        </tr>
        <tr>
          <td><b>Speed</b></td>
          <td>Fast (immediate)</td>
          <td>Slow (take time)</td>
        </tr>
        <tr>
          <td><b>Duration</b></td>
          <td>Short-lasting</td>
          <td>Long-lasting effects</td>
        </tr>
        <tr>
          <td><b>Pathway</b></td>
          <td>Nerve fibers (specific paths)</td>
          <td>Bloodstream (go everywhere)</td>
        </tr>
      </table>
      
      <h3>🦋 Major Endocrine Glands and Their Hormones</h3>
      
      <table border="1" cellpadding="8" style="width:100%; border-collapse: collapse;">
        <tr style="background: #e83e8c; color: white;">
          <th>Gland</th>
          <th>Location</th>
          <th>Hormone(s)</th>
          <th>Function</th>
        </tr>
        <tr>
          <td><b>1. Hypothalamus</b></td>
          <td>Below brain</td>
          <td>Various releasing hormones</td>
          <td>Link nervous and endocrine system; control pituitary gland</td>
        </tr>
        <tr>
          <td><b>2. Pituitary Gland</b></td>
          <td>Base of brain (master gland)</td>
          <td>Growth hormone, others</td>
          <td>Control other endocrine glands; regulate growth, reproduction, water balance</td>
        </tr>
        <tr>
          <td><b>3. Thyroid Gland</b></td>
          <td>Neck (front)</td>
          <td>Thyroxine</td>
          <td>Control metabolism (how body use energy)</td>
        </tr>
        <tr>
          <td><b>4. Parathyroid Glands</b></td>
          <td>Behind thyroid</td>
          <td>Parathyroid hormone</td>
          <td>Regulate calcium levels for blood</td>
        </tr>
        <tr>
          <td><b>5. Adrenal Glands</b></td>
          <td>Top of kidneys</td>
          <td>Adrenaline, Cortisol</td>
          <td>Produce stress hormones; "fight or flight" response</td>
        </tr>
        <tr>
          <td><b>6. Pancreas</b></td>
          <td>Behind stomach</td>
          <td>Insulin, Glucagon</td>
          <td>Control blood sugar (glucose) level</td>
        </tr>
        <tr>
          <td><b>7. Pineal Gland</b></td>
          <td>Brain</td>
          <td>Melatonin</td>
          <td>Control sleep cycle (sleep-wake pattern)</td>
        </tr>
        <tr>
          <td><b>8. Gonads</b></td>
          <td>Ovaries (female), Testes (male)</td>
          <td>Estrogen, Progesterone (female); Testosterone (male)</td>
          <td>Control growth, development, and reproduction</td>
        </tr>
      </table>
      
      <h3>🎯 Functions of Endocrine System</h3>
      <ol>
        <li>Control growth and development</li>
        <li>Regulate metabolism (how body use energy)</li>
        <li>Maintain water and salt balance</li>
        <li>Control reproduction</li>
        <li>Help body respond to stress</li>
        <li>Maintain homeostasis</li>
      </ol>
      
      <h3>📝 Simple Memory Tip</h3>
      <p><b>P</b>ituitary <b>T</b>hyroid <b>P</b>arathyroid <b>A</b>drenal <b>P</b>ancreas <b>P</b>ineal <b>G</b>onads</p>
      <p><i>"Please Take Proper Care, People Get Good Health"</i></p>

      <h2>👶 Wetin be Reproductive System?</h2>
      
      <p>The <b>reproductive system</b> na the body system wey dey responsible for producing offspring (children). E allow fertilization to happen and e dey support pregnancy for females. The main function na to ensure continuation of human species.</p>
      
      <h3>📌 Male Reproductive System</h3>
      
      <table border="1" cellpadding="8" style="width:100%; border-collapse: collapse;">
        <tr style="background: #007bff; color: white;">
          <th>Organ</th>
          <th>Description</th>
          <th>Function</th>
        </tr>
        <tr>
          <td><b>Testes (Testicles)</b></td>
          <td>Two oval organs for scrotum (sac outside body)</td>
          <td>Produce sperm cells and testosterone (male hormone)</td>
        </tr>
        <tr>
          <td><b>Scrotum</b></td>
          <td>Skin sac wey dey hold testes</td>
          <td>Keep testes cooler than body temperature (important for sperm production)</td>
        </tr>
        <tr>
          <td><b>Epididymis</b></td>
          <td>Coiled tube wey dey store and mature sperm</td>
          <td>Store and mature sperm</td>
        </tr>
        <tr>
          <td><b>Vas Deferens</b></td>
          <td>Tube wey dey transport sperm</td>
          <td>Carry sperm from epididymis to urethra</td>
        </tr>
        <tr>
          <td><b>Seminal Vesicles</b></td>
          <td>Glands wey dey produce fluid</td>
          <td>Produce fluid wey dey nourish and help sperm move</td>
        </tr>
        <tr>
          <td><b>Prostate Gland</b></td>
          <td>Gland below bladder</td>
          <td>Add fluid to semen wey dey help sperm survive</td>
        </tr>
        <tr>
          <td><b>Penis</b></td>
          <td>Male organ</td>
          <td>Deliver sperm into female reproductive tract; pass urine</td>
        </tr>
      </table>
      
      <h3>📌 Female Reproductive System</h3>
      
      <table border="1" cellpadding="8" style="width:100%; border-collapse: collapse;">
        <tr style="background: #e83e8c; color: white;">
          <th>Organ</th>
          <th>Description</th>
          <th>Function</th>
        </tr>
        <tr>
          <td><b>Ovaries</b></td>
          <td>Two oval organs for pelvic area</td>
          <td>Produce eggs (ova) and female hormones (estrogen, progesterone)</td>
        </tr>
        <tr>
          <td><b>Fallopian Tubes (Oviducts)</b></td>
          <td>Two tubes wey dey connect ovaries to uterus</td>
          <td>Carry egg from ovary to uterus; where fertilization usually happen</td>
        </tr>
        <tr>
          <td><b>Uterus (Womb)</b></td>
          <td>Hollow, muscular organ</td>
          <td>Where fertilized egg grow into baby; protect and nourish developing fetus</td>
        </tr>
        <tr>
          <td><b>Cervix</b></td>
          <td>Narrow opening between uterus and vagina</td>
          <td>Keep uterus closed during pregnancy; open during childbirth</td>
        </tr>
        <tr>
          <td><b>Vagina</b></td>
          <td>Muscular tube</td>
          <td>Birth canal; receive sperm during intercourse; pass menstrual flow</td>
        </tr>
      </table>
      
      <h3>🎯 Main Functions of Reproductive System</h3>
      <ol>
        <li>Produce sex cells (sperm and eggs)</li>
        <li>Produce sex hormones (testosterone and estrogen/progesterone)</li>
        <li>Allow fertilization (sperm meet egg)</li>
        <li>Support development of baby (for female)</li>
        <li>Enable childbirth</li>
      </ol>

      <h2>🛡️ Wetin be Integumentary System?</h2>
      
      <p>The <b>integumentary system</b> na the body system wey include the skin and its associated structures. The skin na the largest organ of the body! E dey form the outer covering wey dey protect the body from the outside environment.</p>
      
      <h3>📌 Main Parts of Integumentary System</h3>
      
      <table border="1" cellpadding="8" style="width:100%; border-collapse: collapse;">
        <tr style="background: #20c997; color: white;">
          <th>Part</th>
          <th>Description</th>
        </tr>
        <tr>
          <td><b>Skin</b></td>
          <td>The main organ; has three layers</td>
        </tr>
        <tr>
          <td><b>Hair</b></td>
          <td>Filamentous structures from skin</td>
        </tr>
        <tr>
          <td><b>Nails</b></td>
          <td>Hard plates wey dey protect fingertips and toes</td>
        </tr>
        <tr>
          <td><b>Sweat Glands</b></td>
          <td>Glands wey dey produce sweat</td>
        </tr>
        <tr>
          <td><b>Sebaceous (Oil) Glands</b></td>
          <td>Glands wey dey produce oil</td>
        </tr>
      </table>
      
      <h3>🧅 Layers of the Skin</h3>
      
      <div style="background: #f8d7da; padding: 15px; border-radius: 10px; margin: 10px 0;">
        <h4>1. Epidermis (Outer Layer)</h4>
        <ul>
          <li>The outermost layer wey you fit see and touch</li>
          <li>Contain melanin (pigment wey dey give skin color)</li>
          <li>No blood vessels for this layer</li>
          <li>Cells for this layer dey constantly shed and replace</li>
        </ul>
      </div>
      
      <div style="background: #fff3cd; padding: 15px; border-radius: 10px; margin: 10px 0;">
        <h4>2. Dermis (Middle Layer)</h4>
        <ul>
          <li>Contain blood vessels, nerves, hair follicles, sweat glands, and oil glands</li>
          <li>Contain collagen and elastin wey dey give skin strength and elasticity</li>
          <li>Where sensation (touch, pain, temperature) dey detected</li>
        </ul>
      </div>
      
      <div style="background: #d1ecf1; padding: 15px; border-radius: 10px; margin: 10px 0;">
        <h4>3. Hypodermis/Subcutaneous Layer (Deep Layer)</h4>
        <ul>
          <li>Made of fat and connective tissue</li>
          <li>Provide insulation (keep body warm)</li>
          <li>Store fat for energy</li>
          <li>Cushion and protect internal organs</li>
        </ul>
      </div>
      
      <h3>🎯 Functions of the Integumentary System</h3>
      <ol>
        <li><b>Protection:</b> Protect against germs, UV light, chemicals, and physical injury</li>
        <li><b>Temperature Regulation:</b> Help body cool down (through sweating) or warm up (through blood vessel constriction)</li>
        <li><b>Sensation:</b> Detect touch, pressure, pain, heat, and cold</li>
        <li><b>Vitamin D Production:</b> Skin produce vitamin D when exposed to sunlight</li>
        <li><b>Excretion:</b> Remove waste products through sweat</li>
      </ol>
      
      <h3>📝 Quick Facts</h3>
      <ul>
        <li>Skin dey cover about 2 square meters for average adult</li>
        <li>Skin contain about 300 million cells</li>
        <li>We shed about 30,000-40,000 skin cells every minute!</li>
        <li>Melanin dey protect skin from harmful UV rays</li>
      </ul>

      <h2>💧 Wetin be Lymphatic System?</h2>
      
      <p>The <b>lymphatic system</b> na the body system wey dey work closely with the circulatory and immune systems. E dey help protect the body from infection, return excess fluid to the blood, and transport fats from the digestive system.</p>
      
      <h3>📌 Main Components of Lymphatic System</h3>
      
      <table border="1" cellpadding="8" style="width:100%; border-collapse: collapse;">
        <tr style="background: #6f42c1; color: white;">
          <th>Component</th>
          <th>Description</th>
          <th>Function</th>
        </tr>
        <tr>
          <td><b>Lymph</b></td>
          <td>Clear fluid wey dey look like blood plasma</td>
          <td>Carry white blood cells; return excess tissue fluid to blood</td>
        </tr>
        <tr>
          <td><b>Lymphatic Vessels</b></td>
          <td>Network of tubes wey dey carry lymph</td>
          <td>Transport lymph throughout the body; similar to blood vessels</td>
        </tr>
        <tr>
          <td><b>Lymph Nodes</b></td>
          <td>Small, bean-shaped structures</td>
          <td>Filter lymph; trap germs, bacteria, and viruses; contain immune cells</td>
        </tr>
        <tr>
          <td><b>Spleen</b></td>
          <td>Organ below the ribs for left side</td>
          <td>Filter blood; store white blood cells; destroy old red blood cells</td>
        </tr>
        <tr>
          <td><b>Thymus Gland</b></td>
          <td>Organ for upper chest</td>
          <td>Help develop immune cells (T-cells) for children; very active for childhood</td>
        </tr>
        <tr>
          <td><b>Tonsils</b></td>
          <td>Lymphatic tissue for throat</td>
          <td>Protect against germs entering through mouth and nose</td>
        </tr>
      </table>
      
      <h3>🔄 How Lymphatic System Work</h3>
      <ol>
        <li>Blood capillaries dey leak fluid into tissues (this na normal)</li>
        <li>Some of this fluid return to blood, but some remain for tissues</li>
        <li>Lymphatic capillaries collect this excess fluid (now called <b>lymph</b>)</li>
        <li>Lymph travel through lymphatic vessels</li>
        <li>Pass through lymph nodes wey dey filter am and remove germs</li>
        <li>Finally, lymph return to bloodstream through large veins near heart</li>
      </ol>
      
      <h3>🎯 Functions of Lymphatic System</h3>
      <ol>
        <li><b>Return Excess Fluid:</b> Collect tissue fluid wey no return to blood capillaries and return am to blood</li>
        <li><b>Fight Infection:</b> Contain and transport white blood cells wey dey fight germs</li>
        <li><b>Absorb Fats:</b> Special lymphatic vessels (lacteals) for small intestine absorb fats from digested food</li>
        <li><b>Produce and Store Immune Cells:</b> Help body defend against disease</li>
      </ol>
      
      <h3>📝 Why Homeostasis Important?</h3>
      <p>Homeostasis dey important because:</p>
      <ul>
        <li>E keep the body internal environment stable</li>
        <li>E allow cells to function properly</li>
        <li>Without homeostasis, body cells no go fit survive</li>
        <li>E help the body respond to changes for environment</li>
      </ul>
      
      <h3>🔍 Organs Involved for Homeostasis</h3>
      <table border="1" cellpadding="8" style="width:100%; border-collapse: collapse;">
        <tr style="background: #17a2b8;">
          <th>Organ</th>
          <th>What E Regulate</th>
        </tr>
        <tr>
          <td>Brain</td>
          <td>Temperature, control centre</td>
        </tr>
        <tr>
          <td>Skin</td>
          <td>Temperature (sweating, blood vessel changes)</td>
        </tr>
        <tr>
          <td>Kidneys</td>
          <td>Water and salt balance</td>
        </tr>
        <tr>
          <td>Lungs</td>
          <td>Oxygen and CO₂ balance</td>
        </tr>
        <tr>
          <td>Liver</td>
          <td>Blood glucose level</td>
        </tr>
      </table>
    
      <h2>💪 Wetin be Muscular System?</h2>
      
      <p>The <b>muscular system</b> na the body system wey dey responsible for movement. E dey work closely with the skeletal system to allow the body move. Muscles dey contract (shorten) and relax to produce movement.</p>
      
      <h3>🎯 Functions of the Muscular System</h3>
      <ol>
        <li><b>Movement:</b> Allow body to move (walking, running, lifting)</li>
        <li><b>Posture:</b> Keep body upright and maintain position</li>
        <li><b>Heart Function:</b> Heart muscle dey pump blood throughout the body</li>
        <li><b>Control:</b> Control various body openings (like eye, mouth)</li>
        <li><b>Support:</b> Support organs and hold them in place</li>
        <li><b>Blood Circulation:</b> Help pump blood through blood vessels</li>
      </ol>
      
      <h3>🔧 How Muscles Work</h3>
      <p>Muscles dey work in <b>pairs</b>:</p>
      <ul>
        <li>When one muscle <b>contract</b> (tighten), the opposite muscle <b>relax</b></li>
        <li>Muscles can only <b>PULL</b>, dem no fit PUSH</li>
        <li>Example: Biceps and Triceps for arm</li>
      </ul>
      
      <div style="background: #e3f2fd; padding: 15px; border-radius: 10px; margin: 10px 0;">
        <h4>Example: Bending the Arm</h4>
        <ul>
          <li>To bend arm (flex): <b>Biceps contract</b>, Triceps relax</li>
          <li>To straighten arm (extend): <b>Triceps contract</b>, Biceps relax</li>
        </ul>
      </div>
      
      <h3>🦴 Types of Muscles</h3>
      
      <table border="1" cellpadding="8" style="width:100%; border-collapse: collapse;">
        <tr style="background: #dc3545; color: white;">
          <th>Type</th>
          <th>Description</th>
          <th>Location</th>
          <th>Control</th>
        </tr>
        <tr>
          <td><b>1. Skeletal Muscle</b></td>
          <td>Attached to bones; striated (striped) appearance</td>
          <td>Attached to skeleton (arms, legs, face)</td>
          <td>Voluntary (you fit control am)</td>
        </tr>
        <tr>
          <td><b>2. Smooth Muscle</b></td>
          <td>No striations; spindle-shaped</td>
          <td>Internal organs (stomach, intestines, blood vessels)</td>
          <td>Involuntary (automatic)</td>
        </tr>
        <tr>
          <td><b>3. Cardiac Muscle</b></td>
          <td>Striated; branched fibers; only for heart</td>
          <td>Heart only</td>
          <td>Involuntary (automatic, never tire)</td>
        </tr>
      </table>
      
      <h3>📌 Characteristics of Each Muscle Type</h3>
      
      <div style="background: #d4edda; padding: 15px; border-radius: 10px; margin: 10px 0;">
        <h4>Skeletal Muscle</h4>
        <ul>
          <li>Responsible for voluntary movements</li>
          <li>Attached to bones by tendons</li>
          <li>Work in pairs (antagonistic pairs)</li>
          <li>Can tire and need rest</li>
          <li>Examples: Biceps, triceps, quadriceps</li>
        </ul>
      </div>
      
      <div style="background: #fff3cd; padding: 15px; border-radius: 10px; margin: 10px 0;">
        <h4>Smooth Muscle</h4>
        <ul>
          <li>Found for walls of hollow organs</li>
          <li>Responsible for involuntary movements</li>
          <li>Slow, sustained contractions</li>
          <li>Examples: Muscles for digestive tract, blood vessels, bladder</li>
        </ul>
      </div>
      
      <div style="background: #f8d7da; padding: 15px; border-radius: 10px; margin: 10px 0;">
        <h4>Cardiac Muscle</h4>
        <ul>
          <li>Found ONLY for the heart</li>
          <li>Work continuously without rest or fatigue</li>
          <li>Automatic rhythm (don't need nervous system to tell am to beat)</li>
          <li>Special feature: Can generate own electrical impulses</li>
        </ul>
      </div>


      <h2>🚽 Wetin be Urinary System?</h2>
      
      <p>The <b>urinary system</b> (also called renal system or excretory system) na the body system wey dey responsible for removing waste products from the blood and maintaining water and electrolyte balance. The kidneys na the main organs of this system.</p>
      
      <h3>📌 Main Parts of Urinary System</h3>
      
      <table border="1" cellpadding="8" style="width:100%; border-collapse: collapse;">
        <tr style="background: #6c757d; color: white;">
          <th>Part</th>
          <th>Description</th>
          <th>Function</th>
        </tr>
        <tr>
          <td><b>Kidneys</b></td>
          <td>Two bean-shaped organs for back, below ribs</td>
          <td>Filter blood; remove waste; produce urine; regulate blood pressure</td>
        </tr>
        <tr>
          <td><b>Ureters</b></td>
          <td>Two tubes wey dey connect kidneys to bladder</td>
          <td>Carry urine from kidneys to bladder</td>
        </tr>
        <tr>
          <td><b>Urinary Bladder</b></td>
          <td>Hollow, muscular organ for pelvis</td>
          <td>Store urine until e ready to be excreted</td>
        </tr>
        <tr>
          <td><b>Urethra</b></td>
          <td>Tube wey dey carry urine from bladder to outside</td>
          <td>Passage for urine to exit the body</td>
        </tr>
      </table>
      
      <h3>🎯 Functions of the Urinary System</h3>
      <ol>
        <li><b>Excretion of Waste:</b> Remove urea, creatinine, and other waste products from blood</li>
        <li><b>Maintain Water Balance:</b> Regulate amount of water for body</li>
        <li><b>Maintain Electrolyte Balance:</b> Keep proper levels of sodium, potassium, calcium, etc.</li>
        <li><b>Regulate Blood Pressure:</b> Control blood volume and pressure</li>
        <li><b>Regulate Blood pH:</b> Keep blood at proper acidity/alkalinity</li>
        <li><b>Produce Hormones:</b> Make erythropoietin (stimulate RBC production) and calcitriol</li>
      </ol>
      
      <h3>🔄 How Kidneys Work (Basic)</h3>
      <ol>
        <li>Blood enter kidney through renal artery</li>
        <li>Kidneys filter blood and remove waste products</li>
        <li>Clean blood return to body through renal vein</li>
        <li>Waste products and excess water form urine</li>
        <li>Urine travel through ureters to bladder</li>
        <li>Bladder store urine until person ready to release am</li>
        <li>Urine exit body through urethra</li>
      </ol>
      
      <h3>💧 Why Kidneys Important?</h3>
      <p>Kidneys dey very important because:</p>
      <ul>
        <li>Dem filter about 120-150 liters of blood every day</li>
        <li>Dem produce about 1-2 liters of urine daily</li>
        <li>Without kidneys, waste products go build up for blood and poison the body</li>
        <li>Dem help regulate almost everything for the blood</li>
      </ul>
      
      <h3>📝 Simple Explanation</h3>
      <p>Think of kidneys like water treatment plant:</p>
      <ul>
        <li><b>Blood</b> = Dirty water wey enter the plant</li>
        <li><b>Kidneys</b> = The filtration plant wey dey clean the water</li>
        <li><b>Urine</b> = Waste water wey dem remove</li>
        <li><b>Clean blood</b> = Treated water wey return to the system</li>
      </ul>
    `
  }
], 





  math: [
    { 
      title: "Algebra Formulas", 
      type: "content",
      icon: "📄",
      content: `
        <h2>Algebra Formulas</h2>
        <h3>Basic Algebraic Identities</h3>
        <ul>
          <li><b>(a + b)² = a² + 2ab + b²</b></li>
          <li><b>(a - b)² = a² - 2ab + b²</b></li>
          <li><b>a² - b² = (a + b)(a - b)</b></li>
          <li><b>(a + b)³ = a³ + 3a²b + 3ab² + b³</b></li>
        </ul>
        <h3>Quadratic Formula</h3>
        <p>For equation <b>ax² + bx + c = 0</b>:</p>
        <p style="font-size: 18px; background: #f0f0f0; padding: 10px; border-radius: 8px; text-align: center;">
          <b>x = (-b ± √(b² - 4ac)) / 2a</b>
        </p>
        <h3>Exponent Rules</h3>
        <ul>
          <li>a^m × a^n = a^(m+n)</li>
          <li>a^m ÷ a^n = a^(m-n)</li>
          <li>(a^m)^n = a^(mn)</li>
          <li>a^0 = 1</li>
        </ul>
      `
    },
    { 
      title: "Calculus Quick Guide", 
      type: "content",
      icon: "📄",
      content: `
        <h2>Calculus Quick Guide</h2>
        <h3>Derivatives (Differentiation)</h3>
        <table border="1" cellpadding="8" style="width:100%; border-collapse: collapse;">
          <tr style="background: #007bff; color: white;">
            <th>Function</th>
            <th>Derivative</th>
          </tr>
          <tr><td>x^n</td><td>nx^(n-1)</td></tr>
          <tr><td>sin(x)</td><td>cos(x)</td></tr>
          <tr><td>cos(x)</td><td>-sin(x)</td></tr>
          <tr><td>e^x</td><td>e^x</td></tr>
          <tr><td>ln(x)</td><td>1/x</td></tr>
        </table>
        <h3>Integration Basics</h3>
        <p>∫ x^n dx = x^(n+1)/(n+1) + C (for n ≠ -1)</p>
        <p>∫ 1/x dx = ln|x| + C</p>
        <p>∫ e^x dx = e^x + C</p>
        <h3>Applications</h3>
        <ul>
          <li><b>Velocity:</b> v = ds/dt</li>
          <li><b>Acceleration:</b> a = dv/dt = d²s/dt²</li>
          <li><b>Area under curve:</b> ∫[a to b] f(x) dx</li>
        </ul>
      `
    },
    { 
      title: "Trigonometry Tables", 
      type: "content",
      icon: "📐",
      content: `
        <h2>Trigonometry Values</h2>
        <h3>Common Angle Values</h3>
        <table border="1" cellpadding="8" style="width:100%; border-collapse: collapse; text-align: center;">
          <tr style="background: #28a745; color: white;">
            <th>Angle</th>
            <th>0°</th>
            <th>30°</th>
            <th>45°</th>
            <th>60°</th>
            <th>90°</th>
          </tr>
          <tr>
            <td><b>sin</b></td>
            <td>0</td>
            <td>1/2</td>
            <td>√2/2</td>
            <td>√3/2</td>
            <td>1</td>
          </tr>
          <tr>
            <td><b>cos</b></td>
            <td>1</td>
            <td>√3/2</td>
            <td>√2/2</td>
            <td>1/2</td>
            <td>0</td>
          </tr>
          <tr>
            <td><b>tan</b></td>
            <td>0</td>
            <td>√3/3</td>
            <td>1</td>
            <td>√3</td>
            <td>∞</td>
          </tr>
        </table>
        <h3>Trigonometric Identities</h3>
        <ul>
          <li>sin²θ + cos²θ = 1</li>
          <li>1 + tan²θ = sec²θ</li>
          <li>1 + cot²θ = csc²θ</li>
          <li>sin(2θ) = 2sinθcosθ</li>
          <li>cos(2θ) = cos²θ - sin²θ</li>
        </ul>
      `
    },
    { 
      title: "Geometry Theorems", 
      type: "content",
      icon: "📐",
      content: `
        <h2>Important Geometry Theorems</h2>
        <h3>🔺 Triangle Theorems</h3>
        <div style="background: #e3f2fd; padding: 15px; border-radius: 10px; margin: 10px 0;">
          <h4>Pythagoras Theorem</h4>
          <p>In a right-angled triangle: <b>a² + b² = c²</b></p>
          <p>where c is the hypotenuse</p>
        </div>
        <div style="background: #e8f5e9; padding: 15px; border-radius: 10px; margin: 10px 0;">
          <h4>Angle Sum Property</h4>
          <p>Sum of all angles in a triangle = <b>180°</b></p>
        </div>
        <h3>📐 Circle Theorems</h3>
        <ul>
          <li>Angle at center = 2 × Angle at circumference</li>
          <li>Angle in a semicircle = 90°</li>
          <li>Angles in the same segment are equal</li>
          <li>Tangent is perpendicular to radius at point of contact</li>
        </ul>
        <h3>📏 Area Formulas</h3>
        <ul>
          <li>Triangle: ½ × base × height</li>
          <li>Circle: πr²</li>
          <li>Rectangle: length × width</li>
          <li>Trapezium: ½(a + b) × h</li>
        </ul>
      `
    }
  ],
  english: [
    { 
      title: "Grammar Rules Summary", 
      type: "content",
      icon: "📖",
      content: `
        <h2>Essential Grammar Rules</h2>
        <h3>📝 Parts of Speech</h3>
        <table border="1" cellpadding="8" style="width:100%; border-collapse: collapse;">
          <tr style="background: #28a745; color: white;">
            <th>Part</th>
            <th>Function</th>
            <th>Example</th>
          </tr>
          <tr><td><b>Noun</b></td><td>Naming word</td><td>book, John, happiness</td></tr>
          <tr><td><b>Verb</b></td><td>Action word</td><td>run, think, is</td></tr>
          <tr><td><b>Adjective</b></td><td>Describes noun</td><td>beautiful, tall, happy</td></tr>
          <tr><td><b>Adverb</b></td><td>Describes verb</td><td>quickly, very, well</td></tr>
          <tr><td><b>Pronoun</b></td><td>Replaces noun</td><td>he, she, it, they</td></tr>
        </table>
        <h3>✅ Subject-Verb Agreement</h3>
        <ul>
          <li>Singular subject → Singular verb: <i>She walks to school</i></li>
          <li>Plural subject → Plural verb: <i>They walk to school</i></li>
          <li>"Each," "everyone," "nobody" → Singular verb</li>
        </ul>
        <h3>🎯 Common Mistakes</h3>
        <div style="background: #ffebee; padding: 10px; border-radius: 8px;">
          <p>❌ <b>Wrong:</b> He don't like apples</p>
          <p>✅ <b>Right:</b> He doesn't like apples</p>
        </div>
      `
    },
    { 
      title: "Essay Writing Tips", 
      type: "content",
      icon: "✍️",
      content: `
        <h2>Essay Writing Guide</h2>
        <h3>📋 Essay Structure</h3>
        <div style="background: #e3f2fd; padding: 15px; border-radius: 10px; margin: 10px 0;">
          <h4>1. Introduction (10%)</h4>
          <p>• Hook the reader</p>
          <p>• State your thesis/main argument</p>
          <p>• Preview main points</p>
        </div>
        <div style="background: #e8f5e9; padding: 15px; border-radius: 10px; margin: 10px 0;">
          <h4>2. Body Paragraphs (80%)</h4>
          <p>• Topic sentence</p>
          <p>• Evidence/Examples</p>
          <p>• Analysis</p>
          <p>• Transition to next point</p>
        </div>
        <div style="background: #fff3e0; padding: 15px; border-radius: 10px; margin: 10px 0;">
          <h4>3. Conclusion (10%)</h4>
          <p>• Restate thesis</p>
          <p>• Summarize main points</p>
          <p>• Final thought/Call to action</p>
        </div>
        <h3>💡 Writing Tips</h3>
        <ul>
          <li>Use transition words: however, furthermore, therefore</li>
          <li>Vary sentence length</li>
          <li>Proofread for errors</li>
          <li>Stay on topic</li>
        </ul>
      `
    },
    { 
      title: "Comprehension Strategies", 
      type: "content",
      icon: "📚",
      content: `
        <h2>Reading Comprehension Strategies</h2>
        <h3>🔍 SQ3R Method</h3>
        <ol>
          <li><b>S</b>urvey - Skim the passage</li>
          <li><b>Q</b>uestion - Ask what it's about</li>
          <li><b>R</b>ead - Read carefully</li>
          <li><b>R</b>ecite - Summarize in your words</li>
          <li><b>R</b>eview - Check your understanding</li>
        </ol>
        <h3>⚡ Quick Tips</h3>
        <div style="background: #e8f5e9; padding: 15px; border-radius: 10px;">
          <p>✓ Read questions BEFORE reading passage</p>
          <p>✓ Underline key information</p>
          <p>✓ Look for topic sentences</p>
          <p>✓ Identify the main idea</p>
          <p>✓ Watch for context clues</p>
        </div>
        <h3>🎯 Question Types</h3>
        <ul>
          <li><b>Literal:</b> Direct facts from text</li>
          <li><b>Inferential:</b> Read between the lines</li>
          <li><b>Evaluative:</b> Your judgment + text evidence</li>
        </ul>
      `
    }
  ],
  biology: [
    { 
      title: "Cell Structure", 
      type: "content",
      icon: "🧬",
      content: `
        <h2>Cell Structure & Function</h2>
        <h3>🔬 Animal Cell vs Plant Cell</h3>
        <table border="1" cellpadding="8" style="width:100%; border-collapse: collapse;">
          <tr style="background: #17a2b8; color: white;">
            <th>Feature</th>
            <th>Animal Cell</th>
            <th>Plant Cell</th>
          </tr>
          <tr>
            <td>Cell Wall</td>
            <td>❌ Absent</td>
            <td>✅ Present (Cellulose)</td>
          </tr>
          <tr>
            <td>Chloroplast</td>
            <td>❌ Absent</td>
            <td>✅ Present</td>
          </tr>
          <tr>
            <td>Vacuole</td>
            <td>Small or none</td>
            <td>Large central vacuole</td>
          </tr>
          <tr>
            <td>Shape</td>
            <td>Irregular</td>
            <td>Fixed/Regular</td>
          </tr>
        </table>
        <h3>⚙️ Cell Organelles</h3>
        <ul>
          <li><b>Nucleus:</b> Control center, contains DNA</li>
          <li><b>Mitochondria:</b> Power house, produces ATP</li>
          <li><b>Ribosomes:</b> Protein synthesis</li>
          <li><b>Endoplasmic Reticulum:</b> Transport system</li>
          <li><b>Golgi Body:</b> Packaging & distribution</li>
        </ul>
      `
    },
    { 
      title: "Photosynthesis Process", 
      type: "content",
      icon: "🌿",
      content: `
        <h2>Photosynthesis</h2>
        <h3>📋 Summary Equation</h3>
        <div style="background: #e8f5e9; padding: 15px; border-radius: 10px; text-align: center; font-size: 16px;">
          <b>6CO₂ + 6H₂O + Light Energy → C₆H₁₂O₆ + 6O₂</b>
        </div>
        <p style="text-align: center;">Carbon dioxide + Water → Glucose + Oxygen</p>
        
        <h3>☀️ Light-Dependent Stage (Thylakoid)</h3>
        <ul>
          <li>Occurs in grana</li>
          <li>Requires sunlight</li>
          <li>Produces ATP and NADPH</li>
          <li>Water is split (photolysis)</li>
          <li>Oxygen released as byproduct</li>
        </ul>
        
        <h3>🌙 Light-Independent Stage (Stroma)</h3>
        <ul>
          <li>Calvin Cycle</li>
          <li>CO₂ fixation</li>
          <li>Glucose formation</li>
          <li>Does not require light directly</li>
        </ul>
        
        <h3>💡 Factors Affecting Rate</h3>
        <p>• Light intensity • CO₂ concentration • Temperature • Water availability</p>
      `
    },
    { 
      title: "Human Digestive System", 
      type: "content",
      icon: "🍽️",
      content: `
        <h2>Human Digestive System</h2>
        <h3>🔀 Digestive Tract (Alimentary Canal)</h3>
        <ol>
          <li><b>Mouth:</b> Mechanical digestion (chewing), chemical digestion (salivary amylase)</li>
          <li><b>Esophagus:</b> Peristalsis moves food to stomach</li>
          <li><b>Stomach:</b> Gastric juices (pepsin, HCl), churning</li>
          <li><b>Small Intestine:</b> Main absorption site, enzymes from pancreas</li>
          <li><b>Large Intestine:</b> Water absorption, feces formation</li>
          <li><b>Anus:</b> Egestion</li>
        </ol>
        
        <h3>🎯 Accessory Organs</h3>
        <ul>
          <li><b>Liver:</b> Produces bile (emulsifies fats)</li>
          <li><b>Gall Bladder:</b> Stores bile</li>
          <li><b>Pancreas:</b> Produces digestive enzymes</li>
        </ul>
        
        <h3>📊 Enzymes Table</h3>
        <table border="1" cellpadding="8" style="width:100%; border-collapse: collapse;">
          <tr style="background: #17a2b8; color: white;">
            <th>Enzyme</th>
            <th>Source</th>
            <th>Substrate</th>
            <th>Product</th>
          </tr>
          <tr>
            <td>Amylase</td>
            <td>Salivary glands</td>
            <td>Starch</td>
            <td>Maltose</td>
          </tr>
          <tr>
            <td>Pepsin</td>
            <td>Stomach</td>
            <td>Protein</td>
            <td>Peptides</td>
          </tr>
          <tr>
            <td>Lipase</td>
            <td>Pancreas</td>
            <td>Fats</td>
            <td>Fatty acids + Glycerol</td>
          </tr>
        </table>
      `
    }
  ],
  chemistry: [
    { 
      
    title: "Organic Chemistry Fundamentals",
    type: "content",
    icon: "🧪",
    content: `
    <h2>Organic Chemistry Essentials</h2>
    <p>Organic chemistry is the study of carbon compounds, their structure, properties, and reactions. Carbon's unique ability to form stable covalent bonds with itself and other elements creates an immense variety of compounds.</p>
    
    <h3>📊 Classification of Organic Compounds</h3>
    <p>Organic compounds are broadly classified based on their carbon skeleton structure:</p>
    <ul>
        <li><b>Acyclic (Open-chain) Compounds:</b> Carbon atoms arranged in straight or branched chains
            <ul>
                <li><b>Saturated:</b> Alkanes (C-C single bonds only) - General formula: C<sub>n</sub>H<sub>2n+2</sub></li>
                <li><b>Unsaturated:</b> Alkenes (C=C double bonds) - C<sub>n</sub>H<sub>2n</sub>, Alkynes (C≡C triple bonds) - C<sub>n</sub>H<sub>2n-2</sub></li>
            </ul>
        </li>
        <li><b>Cyclic (Ring) Compounds:</b> Carbon atoms joined to form rings
            <ul>
                <li><b>Carbocyclic:</b> Rings contain only carbon atoms (alicyclic and aromatic)</li>
                <li><b>Heterocyclic:</b> Rings contain carbon + other elements (O, N, S)</li>
            </ul>
        </li>
    </ul>

    <h3>🔬 Functional Groups & Homologous Series</h3>
    <p>A <b>functional group</b> is an atom or group of atoms that determines the chemical properties of a compound. Compounds with the same functional group form a <b>homologous series</b>.</p>
    
    <table border="1" cellpadding="8" style="border-collapse: collapse; width: 100%;">
        <tr style="background: #f0f0f0;">
            <th>Compound Family</th>
            <th>Functional Group</th>
            <th>General Formula</th>
            <th>Suffix/Prefix</th>
        </tr>
        <tr>
            <td>Alkane</td>
            <td>C-C single bonds</td>
            <td>C<sub>n</sub>H<sub>2n+2</sub></td>
            <td>-ane</td>
        </tr>
        <tr>
            <td>Alkene</td>
            <td>C=C double bond</td>
            <td>C<sub>n</sub>H<sub>2n</sub></td>
            <td>-ene</td>
        </tr>
        <tr>
            <td>Alkyne</td>
            <td>C≡C triple bond</td>
            <td>C<sub>n</sub>H<sub>2n-2</sub></td>
            <td>-yne</td>
        </tr>
        <tr>
            <td>Alcohol (Alkanol)</td>
            <td>-OH (hydroxyl)</td>
            <td>C<sub>n</sub>H<sub>2n+1</sub>OH</td>
            <td>-ol / hydroxy-</td>
        </tr>
        <tr>
            <td>Aldehyde (Alkanal)</td>
            <td>-CHO</td>
            <td>C<sub>n</sub>H<sub>2n+1</sub>CHO</td>
            <td>-al / oxo-</td>
        </tr>
        <tr>
            <td>Ketone</td>
            <td>C=O (carbonyl)</td>
            <td>RCOR'</td>
            <td>-one / oxo-</td>
        </tr>
        <tr>
            <td>Carboxylic Acid</td>
            <td>-COOH</td>
            <td>C<sub>n</sub>H<sub>2n+1</sub>COOH</td>
            <td>-oic acid / carboxy-</td>
        </tr>
        <tr>
            <td>Amine</td>
            <td>-NH<sub>2</sub></td>
            <td>C<sub>n</sub>H<sub>2n+1</sub>NH<sub>2</sub></td>
            <td>-amine / amino-</td>
        </tr>
        <tr>
            <td>Ether</td>
            <td>-OR</td>
            <td>R-O-R'</td>
            <td>alkoxy-</td>
        </tr>
        <tr>
            <td>Ester</td>
            <td>-COOR</td>
            <td>RCOOR'</td>
            <td>-oate / alkoxycarbonyl</td>
        </tr>
        <tr>
            <td>Amide</td>
            <td>-CONH<sub>2</sub></td>
            <td>C<sub>n</sub>H<sub>2n+1</sub>CONH<sub>2</sub></td>
            <td>-amide / carboxamido-</td>
        </tr>
        <tr>
            <td>Nitrile</td>
            <td>-CN</td>
            <td>RCN</td>
            <td>-nitrile / cyano-</td>
        </tr>
    </table>

    <h3>📝 IUPAC Nomenclature Rules</h3>
    <p>The International Union of Pure and Applied Chemistry (IUPAC) system provides systematic naming:</p>
    
    <h4>Root Words (Carbon Chain Length)</h4>
    <ul>
        <li>1C = meth-, 2C = eth-, 3C = prop-, 4C = but-, 5C = pent-</li>
        <li>6C = hex-, 7C = hept-, 8C = oct-, 9C = non-, 10C = dec-</li>
        <li>11C = undec-, 12C = dodec-, 20C = eicos-, 21C = heneicos-</li>
    </ul>

    <h4>Priority Order for Functional Groups (Highest to Lowest)</h4>
    <ol>
        <li><b>Carboxylic acid</b> (-COOH) - suffix: -oic acid</li>
        <li><b>Sulfonic acid</b> (-SO<sub>3</sub>H) - suffix: -sulfonic acid</li>
        <li><b>Acid anhydride</b> (-(CO)<sub>2</sub>O) - suffix: -oic anhydride</li>
        <li><b>Ester</b> (-COOR) - suffix: -oate / prefix: alkoxycarbonyl</li>
        <li><b>Acid halide</b> (-COX) - suffix: -oyl chloride</li>
        <li><b>Amide</b> (-CONH<sub>2</sub>) - suffix: -amide</li>
        <li><b>Nitrile</b> (-CN) - suffix: -nitrile / prefix: cyano</li>
        <li><b>Aldehyde</b> (-CHO) - suffix: -al / prefix: oxo-, formyl</li>
        <li><b>Ketone</b> (C=O) - suffix: -one / prefix: oxo-, keto-</li>
        <li><b>Alcohol</b> (-OH) - suffix: -ol / prefix: hydroxy-</li>
        <li><b>Thiol</b> (-SH) - suffix: -thiol / prefix: mercapto-</li>
        <li><b>Amine</b> (-NH<sub>2</sub>) - suffix: -amine / prefix: amino-</li>
        <li><b>Alkene</b> (C=C) - suffix: -ene</li>
        <li><b>Alkyne</b> (C≡C) - suffix: -yne</li>
        <li><b>Halogens, Nitro, Ether</b> - always prefixes (halo-, nitro-, alkoxy-)</li>
    </ol>

    <h3>✏️ Naming Alkanes - Step by Step</h3>
    <ol>
        <li><b>Find the longest continuous carbon chain</b> - this determines the root name</li>
        <li><b>Number the chain</b> from the end nearest to substituents (lowest locant rule)</li>
        <li><b>Identify and name substituents</b> - alkyl groups (methyl, ethyl, propyl, etc.)</li>
        <li><b>Use prefixes</b> for multiple identical groups: di-, tri-, tetra-, penta-</li>
        <li><b>Assemble the name:</b> position numbers + substituent names (alphabetical) + root + -ane</li>
    </ol>
    <p><b>Example:</b> CH<sub>3</sub>-CH(CH<sub>3</sub>)-CH<sub>2</sub>-CH<sub>2</sub>-CH(CH<sub>3</sub>)-CH<sub>3</sub> = <b>2,5-dimethylhexane</b></p>

    <h3>🔄 Naming Alkenes and Alkynes</h3>
    <ul>
        <li>Select the <b>longest chain containing the multiple bond</b></li>
        <li>Number from the end that gives the <b>lowest number to the multiple bond</b></li>
        <li>Indicate position of double/triple bond with the number of the <b>first carbon</b> of the bond</li>
        <li>For multiple double bonds: use -diene, -triene (e.g., 1,3-butadiene)</li>
        <li>When both double and triple bonds exist, the double bond gets the lower number if equidistant</li>
    </ul>

    <h3>🧬 Naming Haloalkanes</h3>
    <p>Halogen substituents (F, Cl, Br, I) are named as:</p>
    <ul>
        <li>Fluoro-, Chloro-, Bromo-, Iodo-</li>
        <li>Treated alphabetically with other substituents (bromo before chloro before fluoro)</li>
        <li><b>Example:</b> CH<sub>3</sub>-CHCl-CH<sub>2</sub>-CH<sub>3</sub> = <b>2-chlorobutane</b></li>
    </ul>

    <h3>🅱️ Naming Substituted Benzene (Aromatic Compounds)</h3>
    <p>Aromatic compounds contain at least one benzene ring with conjugated double bonds.</p>
    
    <h4>Monosubstituted Benzene</h4>
    <ul>
        <li>All 6 positions are equivalent - no numbering needed</li>
        <li>Common names accepted by IUPAC:
            <ul>
                <li>C<sub>6</sub>H<sub>5</sub>-OH = <b>phenol</b> (not hydroxybenzene)</li>
                <li>C<sub>6</sub>H<sub>5</sub>-NH<sub>2</sub> = <b>aniline</b></li>
                <li>C<sub>6</sub>H<sub>5</sub>-CH<sub>3</sub> = <b>toluene</b></li>
                <li>C<sub>6</sub>H<sub>5</sub>-COOH = <b>benzoic acid</b></li>
                <li>C<sub>6</sub>H<sub>5</sub>-CHO = <b>benzaldehyde</b></li>
            </ul>
        </li>
    </ul>

    <h4>Disubstituted Benzene</h4>
    <p>Relative positions can be indicated by:</p>
    <ul>
        <li><b>ortho- (o-)</b> = 1,2-positions (adjacent)</li>
        <li><b>meta- (m-)</b> = 1,3-positions (separated by one carbon)</li>
        <li><b>para- (p-)</b> = 1,4-positions (opposite)</li>
    </ul>

    <h3>⚗️ Purification Techniques for Organic Compounds</h3>
    <table border="1" cellpadding="8" style="border-collapse: collapse; width: 100%;">
        <tr style="background: #f0f0f0;">
            <th>Technique</th>
            <th>Principle</th>
            <th>Application</th>
        </tr>
        <tr>
            <td><b>Crystallization</b></td>
            <td>Difference in solubility at different temperatures</td>
            <td>Purification of solid organic compounds</td>
        </tr>
        <tr>
            <td><b>Sublimation</b></td>
            <td>Solid → Gas → Solid transition</td>
            <td>Compounds that sublime (e.g., naphthalene, camphor)</td>
        </tr>
        <tr>
            <td><b>Distillation</b></td>
            <td>Difference in boiling points</td>
            <td>Liquids with significant boiling point difference (>25°C)</td>
        </tr>
        <tr>
            <td><b>Fractional Distillation</b></td>
            <td>Repeated vaporization-condensation cycles</td>
            <td>Mixtures with close boiling points (petroleum refining)</td>
        </tr>
        <tr>
            <td><b>Steam Distillation</b></td>
            <td>Immiscible liquids, vapor pressure sum equals atmospheric pressure</td>
            <td>Heat-sensitive compounds, essential oils</td>
        </tr>
        <tr>
            <td><b>Vacuum Distillation</b></td>
            <td>Reduced pressure lowers boiling point</td>
            <td>High boiling point or thermally unstable compounds</td>
        </tr>
        <tr>
            <td><b>Chromatography</b></td>
            <td>Differential partitioning between stationary and mobile phases</td>
            <td>Complex mixtures, quantitative analysis</td>
        </tr>
        <tr>
            <td><b>Differential Extraction</b></td>
            <td>Differential solubility in immiscible solvents</td>
            <td>Separation based on acid/base properties</td>
        </tr>
    </table>

    <h3>🧊 Crystallization Process Steps</h3>
    <ol>
        <li><b>Selection of Solvent:</b> 
            <ul>
                <li>Substance should dissolve readily on heating</li>
                <li>Should crystallize out on cooling</li>
                <li>Should NOT react chemically with the substance</li>
                <li>Should either not dissolve impurities OR impurities should be much more soluble</li>
            </ul>
        </li>
        <li><b>Preparation of Solution:</b> Dissolve impure substance in minimum hot solvent</li>
        <li><b>Filtration:</b> Filter hot saturated solution to remove insoluble impurities (use fluted filter paper for rapid filtration)</li>
        <li><b>Crystallization:</b> Allow filtrate to cool slowly for large, pure crystals</li>
        <li><b>Isolation & Drying:</b> Filter crystals, wash with small amount of cold solvent, dry</li>
    </ol>

    <h3>📚 Key Characteristics of Organic Compounds</h3>
    <ul>
        <li><b>Covalent nature:</b> Bonds formed by sharing of electrons</li>
        <li><b>Physical state:</b> Usually gases, liquids, or low-melting solids</li>
        <li><b>Solubility:</b> Generally insoluble in water, soluble in organic solvents (ether, alcohol, benzene)</li>
        <li><b>Reactivity:</b> Slow reactions due to covalent bonds and molecular nature</li>
        <li><b>Flammability:</b> Most are combustible</li>
        <li><b>Thermal stability:</b> Often thermally unstable, decompose on heating</li>
        <li><b>Isomerism:</b> Extensive structural and stereoisomerism possible</li>
    </ul>

    <h3>💡 Quick Reference: Common Alkyl Groups</h3>
    <ul>
        <li><b>Methyl:</b> -CH<sub>3</sub></li>
        <li><b>Ethyl:</b> -CH<sub>2</sub>CH<sub>3</sub></li>
        <li><b>Propyl:</b> -CH<sub>2</sub>CH<sub>2</sub>CH<sub>3</sub> (n-propyl)</li>
        <li><b>Isopropyl:</b> -CH(CH<sub>3</sub>)<sub>2</sub></li>
        <li><b>Butyl:</b> -CH<sub>2</sub>CH<sub>2</sub>CH<sub>2</sub>CH<sub>3</sub> (n-butyl)</li>
        <li><b>sec-Butyl:</b> -CH(CH<sub>3</sub>)CH<sub>2</sub>CH<sub>3</sub></li>
        <li><b>tert-Butyl:</b> -C(CH<sub>3</sub>)<sub>3</sub></li>
    </ul>
    
    `
},

    { 
      title: "Chemical Bonding", 
      type: "content",
      icon: "🔗",
      content: `
        <h2>Types of Chemical Bonding</h2>
        
        <h3>⚡ Ionic Bonding</h3>
        <div style="background: #e3f2fd; padding: 15px; border-radius: 10px;">
          <p><b>Between:</b> Metal + Non-metal</p>
          <p><b>Formation:</b> Transfer of electrons</p>
          <p><b>Result:</b> Cation (+) and Anion (-)</p>
          <p><b>Example:</b> NaCl (Sodium Chloride)</p>
          <p><b>Properties:</b> High melting point, conducts when molten/dissolved</p>
        </div>
        
        <h3>🤝 Covalent Bonding</h3>
        <div style="background: #e8f5e9; padding: 15px; border-radius: 10px; margin-top: 10px;">
          <p><b>Between:</b> Non-metal + Non-metal</p>
          <p><b>Formation:</b> Sharing of electrons</p>
          <p><b>Types:</b></p>
          <ul>
            <li>Single bond (H-H)</li>
            <li>Double bond (O=O)</li>
            <li>Triple bond (N≡N)</li>
          </ul>
          <p><b>Example:</b> H₂O, CO₂, CH₄</p>
        </div>
        
        <h3>🧲 Metallic Bonding</h3>
        <div style="background: #fff3e0; padding: 15px; border-radius: 10px; margin-top: 10px;">
          <p><b>Between:</b> Metal atoms</p>
          <p><b>Formation:</b> Sea of delocalized electrons</p>
          <p><b>Properties:</b> Conducts electricity, malleable, ductile, shiny</p>
        </div>
      `
    },
    { 
      title: "Acids, Bases & Salts", 
      type: "content",
      icon: "🧪",
      content: `
        <h2>Acids, Bases and Salts</h2>
        
        <h3>🍋 Acids</h3>
        <p><b>Definition:</b> Substances that donate H⁺ ions in water</p>
        <p><b>pH:</b> Less than 7</p>
        <p><b>Properties:</b></p>
        <ul>
          <li>Sour taste</li>
          <li>Turn blue litmus red</li>
          <li>React with metals to produce H₂ gas</li>
          <li>React with carbonates to produce CO₂</li>
        </ul>
        <p><b>Examples:</b> HCl, H₂SO₄, HNO₃, Citric acid, Acetic acid</p>
        
        <h3>🧼 Bases & Alkalis</h3>
        <p><b>Definition:</b> Substances that accept H⁺ or donate OH⁻</p>
        <p><b>pH:</b> Greater than 7</p>
        <p><b>Properties:</b></p>
        <ul>
          <li>Bitter taste</li>
          <li>Slippery feel</li>
          <li>Turn red litmus blue</li>
        </ul>
        <p><b>Examples:</b> NaOH, KOH, Ca(OH)₂, NH₃ (ammonia)</p>
        
        <h3>⚗️ Neutralization</h3>
        <div style="background: #e8f5e9; padding: 15px; border-radius: 10px; text-align: center;">
          <b>Acid + Base → Salt + Water</b>
          <p>Example: HCl + NaOH → NaCl + H₂O</p>
        </div>
      `
    }
  ],
  physics: [
    { 
      title: "Mechanics Formulas", 
      type: "content",
      icon: "⚙️",
      content: `
        <h2>Mechanics - Key Formulas</h2>
        
        <h3>🚗 Motion</h3>
        <table border="1" cellpadding="8" style="width:100%; border-collapse: collapse;">
          <tr style="background: #dc3545; color: white;">
            <th>Quantity</th>
            <th>Formula</th>
            <th>Units</th>
          </tr>
          <tr>
            <td>Velocity</td>
            <td>v = d/t</td>
            <td>m/s</td>
          </tr>
          <tr>
            <td>Acceleration</td>
            <td>a = (v-u)/t</td>
            <td>m/s²</td>
          </tr>
          <tr>
            <td>Force</td>
            <td>F = ma</td>
            <td>N (Newton)</td>
          </tr>
          <tr>
            <td>Weight</td>
            <td>W = mg</td>
            <td>N</td>
          </tr>
          <tr>
            <td>Momentum</td>
            <td>p = mv</td>
            <td>kg·m/s</td>
          </tr>
        </table>
        
        <h3>📐 Equations of Motion</h3>
        <div style="background: #ffebee; padding: 15px; border-radius: 10px;">
          <p><b>v = u + at</b></p>
          <p><b>s = ut + ½at²</b></p>
          <p><b>v² = u² + 2as</b></p>
          <p><b>s = ½(u+v)t</b></p>
        </div>
        
        <h3>⚡ Energy</h3>
        <ul>
          <li><b>Kinetic Energy:</b> KE = ½mv²</li>
          <li><b>Potential Energy:</b> PE = mgh</li>
          <li><b>Work Done:</b> W = F × d</li>
          <li><b>Power:</b> P = W/t = E/t</li>
        </ul>
      `
    },
    { 
      title: "Electricity & Circuits", 
      type: "content",
      icon: "⚡",
      content: `
        <h2>Electricity Fundamentals</h2>
        
        <h3>🔌 Ohm's Law</h3>
        <div style="background: #fff3e0; padding: 20px; border-radius: 10px; text-align: center; font-size: 20px;">
          <b>V = I × R</b>
          <p style="font-size: 14px;">Voltage = Current × Resistance</p>
        </div>
        
        <h3>⚡ Electrical Quantities</h3>
        <table border="1" cellpadding="8" style="width:100%; border-collapse: collapse;">
          <tr style="background: #ffc107;">
            <th>Quantity</th>
            <th>Symbol</th>
            <th>Unit</th>
            <th>Formula</th>
          </tr>
          <tr>
            <td>Current</td>
            <td>I</td>
            <td>Ampere (A)</td>
            <td>I = Q/t</td>
          </tr>
          <tr>
            <td>Voltage</td>
            <td>V</td>
            <td>Volt (V)</td>
            <td>V = W/Q</td>
          </tr>
          <tr>
            <td>Resistance</td>
            <td>R</td>
            <td>Ohm (Ω)</td>
            <td>R = V/I</td>
          </tr>
          <tr>
            <td>Power</td>
            <td>P</td>
            <td>Watt (W)</td>
            <td>P = VI = I²R</td>
          </tr>
        </table>
        
        <h3>🔋 Series vs Parallel</h3>
        <div style="display: flex; gap: 10px;">
          <div style="flex: 1; background: #e3f2fd; padding: 10px; border-radius: 8px;">
            <h4>Series Circuit</h4>
                     <p>• Same voltage across branches</p>
                <p>• I<sub>total</sub> = I₁ + I₂ + I₃</p>
                <p>• 1/R<sub>total</sub> = 1/R₁ + 1/R₂ + 1/R₃</p>
            </div>
        </div>
    `,
},
{
    title: "Waves & Optics",
    type: "content",
    icon: "🌊",
    content: `
        <h2>Waves and Light</h2>

        <h3>🌊 Wave Properties</h3>
        <table border="1" cellpadding="8" style="width:100%; border-collapse: collapse;">
            <tr style="background: #17a2b8; color: white;">
                <th>Property</th>
                <th>Symbol</th>
                <th>Unit</th>
                <th>Description</th>
            </tr>
            <tr>
                <td>Wavelength</td>
                <td>λ (lambda)</td>
                <td>meter (m)</td>
                <td>Distance between crests</td>
            </tr>
            <tr>
                <td>Frequency</td>
                <td>f</td>
                <td>Hertz (Hz)</td>
                <td>Waves per second</td>
            </tr>
            <tr>
                <td>Amplitude</td>
                <td>A</td>
                <td>meter (m)</td>
                <td>Maximum displacement</td>
            </tr>
            <tr>
                <td>Velocity</td>
                <td>v</td>
                <td>m/s</td>
                <td>Speed of wave</td>
            </tr>
        </table>

        <h3>⚡ Wave Equation</h3>
        <div style="background: #e3f2fd; padding: 15px; border-radius: 10px; text-align: center; font-size: 18px;">
            <b>v = f × λ</b>
            <p style="font-size: 14px;">Velocity = Frequency × Wavelength</p>
        </div>

        <h3>👁️ Light & Optics</h3>
        <ul>
            <li><b>Reflection:</b> Angle of incidence = Angle of reflection</li>
            <li><b>Refraction:</b> Bending of light when changing medium</li>
            <li><b>Snell's Law:</b> n₁sinθ₁ = n₂sinθ₂</li>
            <li><b>Refractive index:</b> n = c/v</li>
        </ul>

        <h3>🔍 Lens Formula</h3>
        <div style="background: #e8f5e9; padding: 15px; border-radius: 10px; text-align: center;">
            <b>1/f = 1/u + 1/v</b>
            <p>f = focal length, u = object distance, v = image distance</p>
        </div>
    `
}
]

  ,bch201: [
    {
      title: "COMPLETE BIOCHEMISTRY: CHAPTERS ONE–FIVE",
      type: "notes",
      icon: "🧪",
      content: `
        <div class="bch-complete-material">
          <div class="bch-material-intro">
            <p><strong>BCH 201: BIOCHEMISTRY</strong></p>
            <p>Complete lecture material — Chapters One to Five and Final Revision.</p>
          </div>
          <h2>BIOLOGICAL MEMBRANES</h2>
        <h2>CHAPTER ONE: PROTEINS</h2>
        <h3>1.1 INTRODUCTION TO PROTEINS</h3>
        <p>The word protein is derived from the Greek word Proteios, meaning primary or of first importance.</p>
        <p>Proteins are among the most important biological molecules found in living organisms. They are essential for the growth, development, maintenance and proper functioning of the body.</p>
        <p>Proteins are large organic molecules made up of smaller units called amino acids. These amino acids are joined together by special chemical bonds called peptide bonds to form long chains known as polypeptides.</p>
        <p>Proteins are one of the major classes of biomolecules found in living organisms.</p>
        <p>The four major classes of biomolecules include:</p>
        <ol><li>Proteins.</li><li>Lipids.</li><li>Carbohydrates.</li><li>Nucleic acids.</li></ol>
        <p>Proteins are involved in almost every biological process in the human body.</p>
        <p>Examples of proteins include:</p>
        <ul><li>Haemoglobin.</li><li>Collagen.</li><li>Insulin.</li><li>Keratin.</li><li>Antibodies.</li><li>Actin and myosin.</li></ul>
        <h3>1.2 DEFINITION OF PROTEINS</h3>
        <p>Proteins are large organic molecules composed of one or more polypeptide chains of amino acids linked together by peptide bonds.</p>
        <p>A polypeptide is a long chain of amino acids joined together through peptide bonds.</p>
        <p>Amino acids serve as the basic building blocks or structural units of proteins.</p>
        <p>Understanding the relationship:</p>
        <ul><li>Amino acids are the building blocks.</li><li>Peptide bonds join the amino acids.</li><li>Polypeptides are chains of joined amino acids.</li><li>Proteins are formed when polypeptide chains fold into specific three-dimensional structures.</li></ul>
        <h3>1.3 CHARACTERISTICS OF PROTEINS</h3>
        <p>The major characteristics of proteins include:</p>
        <ol>
          <li>Proteins are organic compounds containing carbon, hydrogen, oxygen and nitrogen. Some also contain sulphur and other elements.</li>
          <li>They are made up of amino acids.</li>
          <li>Amino acids are connected through peptide bonds.</li>
          <li>Proteins have specific three-dimensional structures.</li>
          <li>Their structures determine their biological functions.</li>
          <li>Proteins can be denatured by extreme temperatures, changes in pH and certain chemicals.</li>
          <li>Proteins are essential for growth and tissue repair.</li>
          <li>Some proteins function as enzymes, hormones, antibodies and transport molecules.</li>
        </ol>
        <h3>1.4 FUNCTIONS OF PROTEINS</h3>
        <p>Proteins perform several important functions in the human body.</p>
        <h4>1. Structural function</h4>
        <p>Proteins provide strength, support and structure to different parts of the body.</p>
        <p>Examples:</p><ul><li>Collagen provides strength to connective tissues, bones and skin.</li><li>Keratin is found in hair, nails and the outer layer of the skin.</li></ul>
        <h4>2. Enzymatic function</h4>
        <p>Some proteins function as enzymes.</p>
        <p>Enzymes are biological catalysts that speed up chemical reactions in the body without being used up in the reaction.</p>
        <p>Examples:</p><ul><li>Amylase helps break down starch.</li><li>Pepsin helps digest proteins in the stomach.</li><li>Lipase helps break down fats.</li></ul>
        <h4>3. Hormonal function</h4>
        <p>Some proteins act as hormones or signalling molecules.</p>
        <p>Hormones are chemical messengers that help coordinate activities in the body.</p>
        <p>Example:</p><p>Insulin is a protein hormone produced by the pancreas. It helps regulate blood glucose levels by promoting glucose uptake and storage.</p>
        <h4>4. Transportation function</h4>
        <p>Some proteins transport substances from one part of the body to another.</p>
        <p>Example:</p><p>Haemoglobin is a protein found in red blood cells. It transports oxygen from the lungs to different tissues of the body.</p>
        <h4>5. Contractile function</h4>
        <p>Certain proteins help in body movement and muscle contraction.</p>
        <p>Examples:</p><ul><li>Actin.</li><li>Myosin.</li></ul>
        <p>These proteins work together to produce muscle contraction and movement.</p>
        <h4>6. Storage function</h4>
        <p>Some proteins store important substances for future use.</p>
        <p>Examples:</p><ul><li>Ferritin stores iron in the body.</li><li>Casein serves as a major storage protein in milk.</li></ul>
        <h4>7. Protective function</h4>
        <p>Proteins help protect the body against harmful substances and foreign organisms.</p>
        <p>Example:</p><p>Antibodies are proteins produced by the immune system to recognise and help defend the body against foreign substances such as bacteria and viruses.</p>
        <h4>8. Energy source</h4>
        <p>Proteins can provide energy when carbohydrates and fats are insufficient.</p>
        <p>One gram of protein provides approximately 4 kilocalories of energy.</p>
        <p>However, the body's primary energy sources are generally carbohydrates and fats.</p>
        <hr class="bch-chapter-divider">
<h2>CHAPTER TWO: AMINO ACIDS</h2>
        <h3>2.1 INTRODUCTION TO AMINO ACIDS</h3>
        <p>Amino acids are organic compounds that serve as the basic building blocks of proteins.</p>
        <p>They are important biological molecules because they combine to form proteins, which perform numerous functions in living organisms.</p>
        <p>Amino acids contain two important functional groups:</p>
        <ol><li>Amino group (—NH₂).</li><li>Carboxyl group (—COOH).</li></ol>
        <p>They also contain a central carbon atom called the alpha carbon and a variable side chain known as the R group.</p>
        <p>The R group determines the chemical properties and characteristics of each amino acid.</p>
        <h3>2.2 GENERAL STRUCTURE OF AN AMINO ACID</h3>
        <p>A typical amino acid consists of four groups attached to a central alpha carbon:</p>
        <ol><li>Amino group (—NH₂).</li><li>Carboxyl group (—COOH).</li><li>Hydrogen atom (—H).</li><li>Variable side chain (R group).</li></ol>
        <p>General structural representation:</p>
        <p><b>H₂N — CH(R) — COOH</b></p>
        <p>Where:</p>
        <ul><li>NH₂ represents the amino group.</li><li>COOH represents the carboxyl group.</li><li>H represents the hydrogen atom.</li><li>R represents the variable side chain.</li><li>C represents the central alpha carbon.</li></ul>
        <p>The R group differs from one amino acid to another.</p>
        <p>This difference is responsible for the different chemical and physical properties of amino acids.</p>
        <h3>2.3 CATEGORIES OF AMINO ACIDS</h3>
        <p>Amino acids can be classified into different categories based on their structure, nutritional requirements and metabolic functions.</p>
        <p>The major classifications include:</p>
        <ol><li>Standard and non-standard amino acids.</li><li>Essential and non-essential amino acids.</li><li>Glucogenic and ketogenic amino acids.</li><li>Classification based on the properties of their side chains.</li></ol>
        <h4>A. STANDARD AMINO ACIDS</h4>
        <p>Standard amino acids are the 20 commonly recognised amino acids encoded by the standard genetic code and used during protein synthesis.</p>
        <p>They are the major amino acids responsible for building proteins in living organisms.</p>
        <p>Examples include:</p><ul><li>Alanine.</li><li>Glycine.</li><li>Valine.</li><li>Leucine.</li><li>Lysine.</li><li>Methionine.</li><li>Phenylalanine.</li><li>Tryptophan.</li></ul>
        <h4>B. NON-STANDARD AMINO ACIDS</h4>
        <p>Non-standard amino acids are amino acids that are not included among the usual 20 standard amino acids.</p>
        <p>Some occur naturally in specialised biological structures, while others are produced through chemical modifications of standard amino acids.</p>
        <p>Examples include:</p><ul><li>Hydroxyproline.</li><li>Hydroxylysine.</li></ul>
        <p>Hydroxyproline and hydroxylysine are particularly important in collagen structure.</p>
        <h3>2.4 CLASSIFICATION BASED ON NUTRITIONAL REQUIREMENTS</h3>
        <p>Amino acids are classified into:</p>
        <ol><li>Essential amino acids.</li><li>Non-essential amino acids.</li><li>Conditionally essential amino acids.</li></ol>
        <h4>1. ESSENTIAL AMINO ACIDS</h4>
        <p>Essential amino acids are amino acids that the human body cannot synthesise in sufficient quantities.</p>
        <p>Therefore, they must be obtained from the diet.</p>
        <p>The nine essential amino acids are:</p>
        <ol><li>Histidine.</li><li>Isoleucine.</li><li>Leucine.</li><li>Lysine.</li><li>Methionine.</li><li>Phenylalanine.</li><li>Threonine.</li><li>Tryptophan.</li><li>Valine.</li></ol>
        <p>Food sources include:</p><ul><li>Eggs.</li><li>Fish.</li><li>Meat.</li><li>Milk.</li><li>Beans.</li><li>Soybeans.</li><li>Groundnuts.</li></ul>
        <p>These amino acids are important for growth, tissue repair, protein synthesis and normal body functioning.</p>
        <h4>2. NON-ESSENTIAL AMINO ACIDS</h4>
        <p>Non-essential amino acids are amino acids that the body can normally synthesise in sufficient quantities.</p>
        <p>Therefore, they do not necessarily need to be obtained directly from food.</p>
        <p>Examples include:</p><ul><li>Alanine.</li><li>Asparagine.</li><li>Aspartic acid.</li><li>Glutamic acid.</li><li>Serine.</li></ul>
        <p>Although they are called non-essential, they are still very important for normal body functioning.</p>
        <h4>3. CONDITIONALLY ESSENTIAL AMINO ACIDS</h4>
        <p>Conditionally essential amino acids are amino acids that the body can normally produce but may not synthesise in sufficient amounts during certain conditions.</p>
        <p>These conditions include:</p><ul><li>Severe illness.</li><li>Injury.</li><li>Stress.</li><li>Rapid growth.</li><li>Premature birth.</li></ul>
        <p>Examples include:</p><ul><li>Arginine.</li><li>Cysteine.</li><li>Glutamine.</li><li>Glycine.</li><li>Proline.</li><li>Tyrosine.</li></ul>
        <h3>2.5 CLASSIFICATION BASED ON METABOLIC FUNCTIONS</h3>
        <p>Amino acids can also be classified according to the products formed when they are broken down in the body.</p>
        <p>The two major groups are:</p>
        <h4>1. GLUCOGENIC AMINO ACIDS</h4>
        <p>Glucogenic amino acids are amino acids that can be broken down into substances that enter the glucose-producing pathway.</p>
        <p>This process is called gluconeogenesis.</p>
        <p>Gluconeogenesis is the production of glucose from non-carbohydrate sources.</p>
        <p>It becomes particularly important during fasting or when carbohydrate intake is low.</p>
        <h4>2. KETOGENIC AMINO ACIDS</h4>
        <p>Ketogenic amino acids are amino acids that are broken down into acetyl-CoA or acetoacetate-related products.</p>
        <p>These products can be used to form ketone bodies or contribute to fat synthesis.</p>
        <p>Ketone bodies can serve as alternative energy sources when glucose availability is limited.</p>
        <p><b>Important distinction:</b></p>
        <ul><li>Glucogenic amino acids can contribute to glucose production.</li><li>Ketogenic amino acids contribute to ketone-body production.</li><li>Some amino acids are both glucogenic and ketogenic.</li></ul>
        <p>Leucine and lysine are exclusively ketogenic amino acids.</p>
        <h3>2.6 CLASSIFICATION OF AMINO ACIDS BASED ON THEIR SIDE CHAINS</h3>
        <p>Amino acids can be classified according to the chemical properties of their R groups.</p>
        <p>The major groups are:</p>
        <h4>1. NON-POLAR AMINO ACIDS</h4>
        <p>Non-polar amino acids have hydrophobic side chains.</p><p>Hydrophobic means water-repelling or water-avoiding.</p><p>These amino acids do not interact strongly with water.</p>
        <p>Examples:</p><ul><li>Glycine.</li><li>Alanine.</li><li>Valine.</li><li>Leucine.</li><li>Isoleucine.</li><li>Methionine.</li><li>Proline.</li></ul>
        <h4>2. POLAR AMINO ACIDS</h4>
        <p>Polar amino acids contain side chains that can interact with water through hydrogen bonding.</p><p>They are generally hydrophilic.</p><p>Hydrophilic means water-attracting.</p>
        <p>Examples:</p><ul><li>Serine.</li><li>Threonine.</li><li>Cysteine.</li><li>Asparagine.</li><li>Glutamine.</li></ul>
        <h4>3. ACIDIC AMINO ACIDS</h4>
        <p>Acidic amino acids contain additional carboxyl groups in their side chains.</p><p>They usually carry a negative charge at physiological pH.</p>
        <p>Examples:</p><ul><li>Aspartic acid.</li><li>Glutamic acid.</li></ul>
        <h4>4. BASIC AMINO ACIDS</h4>
        <p>Basic amino acids contain side chains that can accept protons.</p><p>They are generally positively charged at physiological pH.</p>
        <p>Examples:</p><ul><li>Lysine.</li><li>Arginine.</li><li>Histidine.</li></ul>
        <h4>5. AROMATIC AMINO ACIDS</h4>
        <p>Aromatic amino acids contain aromatic ring structures in their side chains.</p>
        <p>Examples:</p><ul><li>Phenylalanine.</li><li>Tyrosine.</li><li>Tryptophan.</li></ul>
        <h3>2.7 THE 20 STANDARD AMINO ACIDS AND THEIR SYMBOLS</h3>
        <p>Each standard amino acid has a three-letter abbreviation and a one-letter abbreviation.</p>
        <div class="study-table-wrap"><table><thead><tr><th>S/N</th><th>Amino acid</th><th>Three-letter symbol</th><th>One-letter symbol</th></tr></thead><tbody>
          <tr><td>1</td><td>Alanine</td><td>Ala</td><td>A</td></tr><tr><td>2</td><td>Arginine</td><td>Arg</td><td>R</td></tr><tr><td>3</td><td>Asparagine</td><td>Asn</td><td>N</td></tr><tr><td>4</td><td>Aspartic acid</td><td>Asp</td><td>D</td></tr><tr><td>5</td><td>Cysteine</td><td>Cys</td><td>C</td></tr><tr><td>6</td><td>Glutamic acid</td><td>Glu</td><td>E</td></tr><tr><td>7</td><td>Glutamine</td><td>Gln</td><td>Q</td></tr><tr><td>8</td><td>Glycine</td><td>Gly</td><td>G</td></tr><tr><td>9</td><td>Histidine</td><td>His</td><td>H</td></tr><tr><td>10</td><td>Isoleucine</td><td>Ile</td><td>I</td></tr><tr><td>11</td><td>Leucine</td><td>Leu</td><td>L</td></tr><tr><td>12</td><td>Lysine</td><td>Lys</td><td>K</td></tr><tr><td>13</td><td>Methionine</td><td>Met</td><td>M</td></tr><tr><td>14</td><td>Phenylalanine</td><td>Phe</td><td>F</td></tr><tr><td>15</td><td>Proline</td><td>Pro</td><td>P</td></tr><tr><td>16</td><td>Serine</td><td>Ser</td><td>S</td></tr><tr><td>17</td><td>Threonine</td><td>Thr</td><td>T</td></tr><tr><td>18</td><td>Tryptophan</td><td>Trp</td><td>W</td></tr><tr><td>19</td><td>Tyrosine</td><td>Tyr</td><td>Y</td></tr><tr><td>20</td><td>Valine</td><td>Val</td><td>V</td></tr>
        </tbody></table></div>
        <h3>2.8 STEREOISOMERISM OF AMINO ACIDS</h3>
        <p>Stereoisomerism is the phenomenon in which molecules have the same molecular formula and connectivity but differ in the three-dimensional arrangement of their atoms.</p>
        <p>Most amino acids exhibit stereoisomerism because they possess an asymmetric or chiral carbon atom.</p>
        <p>A chiral carbon is a carbon atom attached to four different groups.</p>
        <p>Glycine is the only standard amino acid that does not have a chiral alpha carbon.</p>
        <p>This is because its R group is hydrogen, meaning that the alpha carbon is attached to two hydrogen atoms.</p>
        <p>Most amino acids occur in the L-form in human proteins.</p>
        <p><b>Important examination point:</b></p>
        <ul><li>19 of the 20 standard amino acids have a chiral alpha carbon.</li><li>Glycine is the exception.</li><li>Threonine and isoleucine each have an additional chiral centre in their side chains.</li></ul>
        <h3>2.9 ZWITTERION</h3>
        <p>A zwitterion is a molecule that carries both a positive and a negative electrical charge but may have an overall net charge of zero.</p>
        <p>Amino acids commonly exist in this form at physiological pH.</p>
        <p>The amino group accepts a proton and becomes positively charged (—NH₃⁺), while the carboxyl group loses a proton and becomes negatively charged (—COO⁻).</p>
        <p>This property is important in understanding the behaviour of amino acids in biological systems.</p>
        <h3>2.10 PEPTIDE BOND</h3>
        <p>A peptide bond is a covalent chemical bond formed between the carboxyl group of one amino acid and the amino group of another amino acid.</p>
        <p>The formation of a peptide bond involves the removal of a water molecule.</p>
        <p>This reaction is called a condensation reaction or dehydration synthesis.</p>
        <p>Peptide bonds are responsible for joining amino acids together to form peptides and polypeptides.</p>
        <p>Types of amino-acid chains:</p>
        <ul><li>Dipeptide: two amino acids joined together.</li><li>Tripeptide: three amino acids joined together.</li><li>Polypeptide: a long chain of amino acids joined together.</li></ul>
        <hr class="bch-chapter-divider">
<h2>BCH 201: BIOCHEMISTRY</h2><h2>CHAPTER THREE: LIPIDS</h2>
        <h3>3.1 INTRODUCTION TO LIPIDS</h3>
        <p>Lipids are a diverse group of organic compounds that are generally insoluble in water but soluble in non-polar organic solvents.</p>
        <p>They are important biological molecules found in all living organisms. They play essential roles in energy storage, cell membrane formation, protection of internal organs and regulation of various body processes.</p>
        <p>Lipids are composed mainly of carbon, hydrogen and oxygen. Some lipids also contain other elements such as phosphorus, nitrogen and sulphur.</p>
        <p>Unlike proteins and carbohydrates, lipids do not have one common repeating monomer unit.</p>
        <p>Examples of lipids include:</p><ul><li>Fats.</li><li>Oils.</li><li>Waxes.</li><li>Phospholipids.</li><li>Glycolipids.</li><li>Cholesterol.</li><li>Steroids.</li></ul>
        <h4>Understanding lipids:</h4><p>When you eat foods such as groundnuts, palm oil, butter, fish and avocado, you obtain different types of lipids.</p><p>These lipids can be used by the body for energy production, insulation, membrane formation and other biological activities.</p>
        <h3>3.2 GENERAL CHARACTERISTICS OF LIPIDS</h3><p>Lipids possess several important characteristics.</p>
        <h4>1. Insolubility in water</h4><p>Most lipids are insoluble in water because they contain large non-polar hydrocarbon regions.</p><p>This means they do not mix easily with water.</p><p>Example: When vegetable oil is poured into water, the oil forms a separate layer.</p>
        <h4>2. Solubility in organic solvents</h4><p>Lipids dissolve in non-polar organic solvents such as:</p><ul><li>Chloroform.</li><li>Ether.</li><li>Benzene.</li></ul>
        <h4>3. High carbon and hydrogen content</h4><p>Lipids contain a high proportion of carbon and hydrogen atoms, which contributes to their ability to store large amounts of energy.</p>
        <h4>4. Presence of fatty acids</h4><p>Many lipids contain fatty acids as important structural components.</p><p>However, not all lipids contain fatty acids. For example, cholesterol is a lipid that does not contain fatty acids as part of its basic structure.</p>
        <h4>5. High energy content</h4><p>Lipids are important energy-storage molecules.</p><p>One gram of fat provides approximately 9 kilocalories (kcal) of energy.</p><p>This is more than twice the energy supplied by one gram of carbohydrates or proteins.</p>
        <h4>6. Amphipathic nature</h4><p>Some lipids are amphipathic. Amphipathic molecules contain two different regions:</p><ul><li>Hydrophilic region: attracts or interacts with water.</li><li>Hydrophobic region: repels or avoids water.</li></ul><p>Phospholipids are good examples of amphipathic molecules.</p>
        <h4>7. Structural and metabolic functions</h4><p>Lipids perform several functions, including:</p><ul><li>Formation of biological membranes.</li><li>Energy storage.</li><li>Hormone production.</li><li>Protection of internal organs.</li><li>Thermal insulation.</li></ul>
        <h3>3.3 CLASSIFICATION OF LIPIDS</h3><p>Lipids are commonly classified into three major groups:</p><ol><li>Simple lipids.</li><li>Complex lipids.</li><li>Derived lipids.</li></ol>
        <h4>A. SIMPLE LIPIDS</h4><p>Simple lipids are substances formed by the combination of fatty acids with alcohols.</p><p>They are mainly esters of fatty acids and alcohols.</p>
        <h4>1. Triacylglycerols (Triglycerides)</h4><p>Triacylglycerols are lipids formed when one molecule of glycerol combines with three molecules of fatty acids.</p><p>They are the major storage form of fat in animals and are also found in plant oils.</p><p>Examples:</p><ul><li>Animal fats.</li><li>Vegetable oils.</li><li>Butter.</li><li>Palm oil.</li></ul>
        <h4>2. Waxes</h4><p>Waxes are simple lipids formed by the combination of long-chain fatty acids with long-chain alcohols.</p><p>They perform protective and waterproofing functions.</p><p>Examples:</p><ul><li>Beeswax.</li><li>Plant leaf wax.</li><li>Earwax.</li></ul>
        <h4>B. COMPLEX (COMPOUND) LIPIDS</h4><p>Complex lipids are lipids that contain fatty acids and alcohol together with additional chemical groups.</p><p>These additional groups may include phosphate, carbohydrates or proteins.</p>
        <h4>1. Phospholipids</h4><p>Phospholipids are complex lipids containing phosphate groups.</p><p>They are major structural components of biological membranes.</p>
        <h4>2. Glycolipids</h4><p>Glycolipids are lipids that contain carbohydrate groups.</p><p>They are important in cell recognition, communication and membrane structure.</p>
        <h4>3. Lipoproteins</h4><p>Lipoproteins are complexes made up of lipids and proteins.</p><p>They help transport lipids, such as cholesterol and triglycerides, through the bloodstream.</p><p>Examples:</p><ul><li>HDL (High-Density Lipoprotein).</li><li>LDL (Low-Density Lipoprotein).</li><li>VLDL (Very-Low-Density Lipoprotein).</li></ul>
        <h4>C. DERIVED LIPIDS</h4><p>Derived lipids are substances obtained from the breakdown or modification of simple and complex lipids.</p><p>Examples include:</p><ol><li>Fatty acids.</li><li>Glycerol.</li><li>Steroids.</li><li>Fat-soluble vitamins.</li><li>Eicosanoids.</li></ol><p>The fat-soluble vitamins include:</p><ul><li>Vitamin A.</li><li>Vitamin D.</li><li>Vitamin E.</li><li>Vitamin K.</li></ul><p>These vitamins are absorbed along with dietary fats.</p>
        <h3>3.4 TRIACYLGLYCEROLS (TRIGLYCERIDES)</h3><p>Triacylglycerols, commonly called triglycerides, are the major storage forms of fats in animals and plants.</p><p>They are formed from one molecule of glycerol and three molecules of fatty acids.</p>
        <h4>Structure of triacylglycerols</h4><p>Glycerol is a three-carbon alcohol containing three hydroxyl (—OH) groups.</p><p>Each hydroxyl group can react with the carboxyl group of a fatty acid to form an ester bond.</p><p><b>1 Glycerol + 3 Fatty acids → 1 Triacylglycerol + 3 Water molecules</b></p><p>This reaction is called esterification.</p><p>The resulting molecule contains:</p><ul><li>One glycerol backbone.</li><li>Three fatty-acid chains.</li><li>Three ester bonds.</li></ul>
        <h4>Functions of triacylglycerols</h4><ol><li><b>Energy storage:</b> Triacylglycerols serve as the major long-term energy reserves in the body. They are stored mainly in adipose tissue.</li><li><b>Thermal insulation:</b> Fat stored beneath the skin helps reduce heat loss and maintains normal body temperature.</li><li><b>Mechanical protection:</b> Fat surrounds and cushions delicate internal organs such as the kidneys. This helps protect them against physical injury.</li><li><b>Metabolic water production:</b> When stored fats are broken down and oxidised, water is produced as a metabolic by-product.</li><li><b>Energy supply:</b> During fasting, prolonged exercise or periods of low food intake, stored triglycerides can be broken down to release fatty acids for energy production.</li></ol>
        <h3>3.5 PHOSPHOLIPIDS</h3><p>Phospholipids are complex lipids containing phosphate groups.</p><p>They are major structural components of biological membranes.</p><p>They are particularly important because they form the basic lipid bilayer of cell membranes.</p>
        <h4>Structure of phospholipids</h4><p>A typical glycerophospholipid contains:</p><ol><li>A glycerol backbone.</li><li>Two fatty-acid chains.</li><li>A phosphate group.</li><li>A polar alcohol-containing head group.</li></ol><p>The head group may contain substances such as:</p><ul><li>Choline.</li><li>Ethanolamine.</li><li>Serine.</li><li>Inositol.</li></ul>
        <h4>Amphipathic nature of phospholipids</h4><p>Phospholipids are amphipathic molecules because they contain both hydrophilic and hydrophobic regions.</p><p><b>Hydrophilic head:</b> The phosphate-containing head interacts with water.</p><p><b>Hydrophobic tails:</b> The fatty-acid tails avoid water.</p><p>This special arrangement allows phospholipids to form bilayers in aqueous environments.</p>
        <h4>Functions of phospholipids</h4><ol><li><b>Formation of biological membranes:</b> Phospholipids form the basic structural framework of cell membranes.</li><li><b>Regulation of membrane permeability:</b> They help control the movement of substances across biological membranes.</li><li><b>Cell signalling:</b> Some phospholipids participate in cell signalling by serving as precursors of signalling molecules.</li><li><b>Membrane protein anchoring:</b> They provide a lipid environment that supports the organisation and functioning of membrane proteins.</li><li><b>Lipoprotein structure:</b> Phospholipids contribute to the outer surface of lipoproteins, allowing lipids to be transported in blood.</li></ol>
        <hr class="bch-chapter-divider">
<h2>CHAPTER FOUR: FATTY ACIDS</h2>
        <h3>4.1 DEFINITION OF FATTY ACIDS</h3><p>Fatty acids are organic compounds consisting of a long hydrocarbon chain with a terminal carboxyl group (—COOH).</p><p>They are important building blocks of many lipids and serve as major sources of energy in living organisms.</p><p>General structure:</p><p><b>CH₃—(CH₂)n—COOH</b></p><p>Where:</p><ul><li>CH₃ represents the methyl group.</li><li>CH₂ represents the repeating methylene groups.</li><li>COOH represents the carboxyl group.</li><li>n represents the number of repeating CH₂ groups.</li></ul><p>Fatty acids differ in their chain lengths and the number of carbon-carbon double bonds they contain.</p>
        <h3>4.2 CLASSIFICATION OF FATTY ACIDS</h3><p>Fatty acids are classified into two major groups:</p><ol><li>Saturated fatty acids.</li><li>Unsaturated fatty acids.</li></ol>
        <h4>1. SATURATED FATTY ACIDS</h4><p>Saturated fatty acids are fatty acids that contain no carbon-carbon double bonds in their hydrocarbon chains.</p><p>All carbon atoms are connected through single covalent bonds.</p><p>They are called saturated because their carbon atoms carry the maximum possible number of hydrogen atoms.</p><p>Examples include:</p><ul><li>Butyric acid.</li><li>Caproic acid.</li><li>Caprylic acid.</li><li>Capric acid.</li><li>Lauric acid.</li><li>Myristic acid.</li><li>Palmitic acid.</li><li>Stearic acid.</li><li>Arachidic acid.</li><li>Behenic acid.</li><li>Lignoceric acid.</li></ul>
        <h4>2. UNSATURATED FATTY ACIDS</h4><p>Unsaturated fatty acids are fatty acids that contain one or more carbon-carbon double bonds in their hydrocarbon chains.</p><p>They are classified into two groups:</p><p><b>A. Monounsaturated fatty acids</b></p><p>These contain only one carbon-carbon double bond.</p><p>Examples:</p><ul><li>Oleic acid.</li><li>Palmitoleic acid.</li></ul><p><b>B. Polyunsaturated fatty acids</b></p><p>These contain two or more carbon-carbon double bonds.</p><p>Examples:</p><ul><li>Linoleic acid.</li><li>Alpha-linolenic acid.</li><li>Arachidonic acid.</li></ul>
        <h3>4.3 EXAMPLES OF SATURATED FATTY ACIDS</h3><div class="study-table-wrap"><table><thead><tr><th>S/N</th><th>Fatty acid</th><th>Number of carbon atoms</th><th>Chemical formula</th></tr></thead><tbody><tr><td>1</td><td>Butyric acid</td><td>4</td><td>C₄H₈O₂</td></tr><tr><td>2</td><td>Caproic acid</td><td>6</td><td>C₆H₁₂O₂</td></tr><tr><td>3</td><td>Caprylic acid</td><td>8</td><td>C₈H₁₆O₂</td></tr><tr><td>4</td><td>Capric acid</td><td>10</td><td>C₁₀H₂₀O₂</td></tr><tr><td>5</td><td>Lauric acid</td><td>12</td><td>C₁₂H₂₄O₂</td></tr><tr><td>6</td><td>Myristic acid</td><td>14</td><td>C₁₄H₂₈O₂</td></tr><tr><td>7</td><td>Palmitic acid</td><td>16</td><td>C₁₆H₃₂O₂</td></tr><tr><td>8</td><td>Stearic acid</td><td>18</td><td>C₁₈H₃₆O₂</td></tr><tr><td>9</td><td>Arachidic acid</td><td>20</td><td>C₂₀H₄₀O₂</td></tr><tr><td>10</td><td>Behenic acid</td><td>22</td><td>C₂₂H₄₄O₂</td></tr><tr><td>11</td><td>Lignoceric acid</td><td>24</td><td>C₂₄H₄₈O₂</td></tr></tbody></table></div>
        <h3>4.4 EXAMPLES OF UNSATURATED FATTY ACIDS</h3><div class="study-table-wrap"><table><thead><tr><th>S/N</th><th>Fatty acid</th><th>Number of carbon atoms</th><th>Number of double bonds</th></tr></thead><tbody><tr><td>1</td><td>Palmitoleic acid</td><td>16</td><td>1</td></tr><tr><td>2</td><td>Oleic acid</td><td>18</td><td>1</td></tr><tr><td>3</td><td>Linoleic acid</td><td>18</td><td>2</td></tr><tr><td>4</td><td>Alpha-linolenic acid</td><td>18</td><td>3</td></tr><tr><td>5</td><td>Arachidonic acid</td><td>20</td><td>4</td></tr></tbody></table></div>
        <h3>4.5 FUNCTIONS OF FATTY ACIDS</h3><p>Fatty acids perform several important functions in the body.</p><ol><li><b>Energy production:</b> Fatty acids are broken down through a process called beta-oxidation to produce energy.</li><li><b>Cell membrane formation:</b> Fatty acids are important components of phospholipids, which form biological membranes.</li><li><b>Absorption of fat-soluble vitamins:</b> Dietary fats help the body absorb vitamins A, D, E and K.</li><li><b>Growth and development:</b> Essential fatty acids are important for normal growth, brain development and proper body functioning.</li><li><b>Production of signalling molecules:</b> Some fatty acids serve as precursors for signalling substances called eicosanoids. These substances participate in inflammation, blood clotting and other physiological processes.</li><li><b>Protection of internal organs:</b> Fat stored around organs provides cushioning and protection.</li></ol>
        <h3>4.6 ESSENTIAL FATTY ACIDS</h3><p>Essential fatty acids are fatty acids that the human body cannot synthesise in sufficient quantities.</p><p>Therefore, they must be obtained through food.</p><p>The two major essential fatty acids are:</p><ol><li>Linoleic acid (Omega-6).</li><li>Alpha-linolenic acid (Omega-3).</li></ol><p>Sources include:</p><ul><li>Fish.</li><li>Nuts.</li><li>Seeds.</li><li>Soybean oil.</li><li>Sunflower oil.</li><li>Flaxseed.</li></ul><p>They are important for normal growth, brain development, cell membrane structure and the production of signalling molecules.</p>
        <h3>4.7 CIS AND TRANS FATTY ACIDS</h3><p>Unsaturated fatty acids can exist in different geometric arrangements, mainly cis and trans configurations.</p>
        <h4>CIS FATTY ACIDS</h4><p>Cis fatty acids are fatty acids in which the hydrogen atoms attached to the double-bonded carbon atoms are located on the same side of the double bond.</p><p>This arrangement produces a bend or kink in the fatty-acid chain.</p><p>Characteristics:</p><ul><li>They have a bent structure.</li><li>They cannot pack closely together.</li><li>They generally have lower melting points.</li><li>They are common in natural vegetable oils.</li></ul><p>Example: Oleic acid.</p>
        <h4>TRANS FATTY ACIDS</h4><p>Trans fatty acids are fatty acids in which the hydrogen atoms attached to the double-bonded carbon atoms are located on opposite sides of the double bond.</p><p>This arrangement produces a straighter structure.</p><p>Characteristics:</p><ul><li>They have a relatively straight structure.</li><li>They can pack more closely together.</li><li>They generally have higher melting points than their cis counterparts.</li><li>They may occur during partial hydrogenation of vegetable oils.</li></ul><p>High intake of industrial trans fats is associated with an increased risk of cardiovascular diseases.</p>
        <h3>4.8 IMPORTANCE OF FATTY ACIDS</h3><p>Fatty acids are important because they:</p><ol><li>Provide energy to the body.</li><li>Support the formation of cell membranes.</li><li>Help in the absorption of fat-soluble vitamins.</li><li>Support normal growth and development.</li><li>Contribute to hormone-related and signalling processes.</li><li>Help maintain normal cellular functions.</li></ol>
        <hr class="bch-chapter-divider">
<h2>CHAPTER FIVE: BIOLOGICAL MEMBRANES</h2>
        <h3>5.1 INTRODUCTION TO BIOLOGICAL MEMBRANES</h3><p>Biological membranes are thin, flexible structures that surround cells and separate their internal contents from the external environment.</p><p>They are also found around many organelles within cells.</p><p>The plasma membrane is the membrane that surrounds the entire cell.</p><p>Biological membranes are essential because they regulate the movement of substances into and out of cells.</p><p>They also participate in cell communication, recognition, protection and energy production.</p>
        <h3>5.2 CHEMICAL COMPOSITION OF BIOLOGICAL MEMBRANES</h3><p>Biological membranes are mainly composed of three major classes of substances:</p><ol><li>Lipids.</li><li>Proteins.</li><li>Carbohydrates.</li></ol>
        <h4>1. LIPIDS</h4><p>Lipids form the basic structural framework of biological membranes.</p><p>The major membrane lipids include:</p><ul><li>Phospholipids.</li><li>Cholesterol.</li><li>Glycolipids.</li></ul><p><b>Phospholipids:</b> Form the lipid bilayer and provide the basic membrane structure.</p><p><b>Cholesterol:</b> Helps regulate membrane fluidity and stability.</p><p><b>Glycolipids:</b> Participate in cell recognition and communication.</p>
        <h4>2. PROTEINS</h4><p>Proteins are important components of biological membranes.</p><p>They are embedded within or attached to the lipid bilayer.</p><p>They perform several functions, including:</p><ul><li>Transportation of substances.</li><li>Cell signalling.</li><li>Enzymatic activities.</li><li>Cell recognition.</li><li>Cell adhesion.</li></ul><p>Membrane proteins are classified into two major groups.</p><p><b>A. Integral membrane proteins</b></p><p>These proteins are embedded within the lipid bilayer.</p><p>Some integral proteins extend across the entire membrane.</p><p>They are important in transportation, signalling and receptor activities.</p><p><b>B. Peripheral membrane proteins</b></p><p>These proteins are attached loosely to the inner or outer surface of the membrane.</p><p>They help in cell signalling, structural support and other cellular activities.</p>
        <h4>3. CARBOHYDRATES</h4><p>Carbohydrates are present on the outer surface of many plasma membranes.</p><p>They are usually attached to proteins or lipids.</p><p>When carbohydrates combine with proteins, they form glycoproteins.</p><p>When carbohydrates combine with lipids, they form glycolipids.</p><p>Functions include:</p><ul><li>Cell recognition.</li><li>Cell communication.</li><li>Cell adhesion.</li><li>Protection of the cell surface.</li></ul>
        <h3>5.3 FLUID MOSAIC MODEL OF BIOLOGICAL MEMBRANES</h3><p>The fluid mosaic model explains the structural organisation of biological membranes.</p><p>It describes the membrane as a flexible phospholipid bilayer containing proteins that are embedded within or attached to the lipid layer.</p><p>The model was proposed by S. J. Singer and G. L. Nicolson in 1972.</p><p><b>Meaning of fluid:</b> The membrane is described as fluid because many of its lipid molecules and some proteins can move sideways within the membrane. This movement gives the membrane flexibility.</p><p><b>Meaning of mosaic:</b> The membrane is described as mosaic because it contains different types of proteins, lipids and carbohydrates arranged together.</p><p>Main features of the fluid mosaic model:</p><ol><li>The membrane consists of a phospholipid bilayer.</li><li>The hydrophilic heads face the watery environments inside and outside the cell.</li><li>The hydrophobic tails face inward, away from water.</li><li>Proteins are embedded within or attached to the phospholipid bilayer.</li><li>Cholesterol helps regulate membrane fluidity in animal cells.</li><li>Carbohydrates are present on the outer surface of many cell membranes.</li><li>The membrane is flexible and selectively permeable.</li></ol>
        <h3>5.4 FUNCTIONS OF BIOLOGICAL MEMBRANES</h3><ol><li><b>Protection:</b> The plasma membrane protects the internal contents of the cell from the external environment. It helps maintain the integrity of the cell.</li><li><b>Selective permeability:</b> Biological membranes control the movement of substances into and out of cells. This means some substances can pass through easily, while others require specialised transport proteins.</li><li><b>Transportation:</b> Membrane proteins help transport substances such as glucose, ions and amino acids across membranes.</li><li><b>Cell communication:</b> Membrane receptors detect chemical signals such as hormones and transmit information into the cell.</li><li><b>Cell recognition:</b> Membrane carbohydrates help cells recognise and identify one another. This is important in immune responses and tissue organisation.</li><li><b>Cell adhesion:</b> Membrane proteins help cells attach to neighbouring cells and surrounding structures.</li><li><b>Energy production:</b> Specialised biological membranes contain proteins involved in energy production. For example, the inner mitochondrial membrane contains components of the electron transport chain, which plays an important role in ATP production.</li><li><b>Enzymatic activities:</b> Some membrane proteins function as enzymes and help catalyse biochemical reactions.</li></ol>
        <h3>5.5 TRANSPORT ACROSS BIOLOGICAL MEMBRANES</h3><p>The cell membrane controls the movement of substances between the intracellular and extracellular environments.</p><p>There are three major categories of membrane transport:</p><ol><li>Passive transport.</li><li>Active transport.</li><li>Vesicular transport.</li></ol>
        <h4>A. PASSIVE TRANSPORT</h4><p>Passive transport is the movement of substances across a biological membrane without the direct use of cellular energy (ATP).</p><p>Substances move down their concentration or electrochemical gradients.</p>
        <h4>1. Simple diffusion</h4><p>Simple diffusion is the movement of molecules from a region of higher concentration to a region of lower concentration directly through the membrane.</p><p>It does not require energy or transport proteins.</p><p>Examples:</p><ul><li>Oxygen.</li><li>Carbon dioxide.</li></ul>
        <h4>2. Facilitated diffusion</h4><p>Facilitated diffusion is the movement of substances across a membrane through specialised transport proteins without the use of ATP.</p><p>It occurs when substances cannot easily pass through the lipid bilayer.</p><p>Examples:</p><ul><li>Glucose movement through GLUT transporters.</li><li>Movement of ions through ion channels.</li></ul>
        <h4>3. Osmosis</h4><p>Osmosis is the movement of water across a selectively permeable membrane from a region of higher water potential to a region of lower water potential.</p><p>In simpler terms, water moves towards the side with the higher concentration of dissolved substances.</p><p>Osmosis is important in maintaining cell volume and water balance.</p>
        <h4>B. ACTIVE TRANSPORT</h4><p>Active transport is the movement of substances across a biological membrane against their concentration or electrochemical gradient.</p><p>It requires energy.</p><p>This means substances may move from a region of lower concentration to a region of higher concentration.</p><p><b>Example: Sodium-Potassium Pump</b></p><p>The sodium-potassium pump is a membrane protein that uses ATP to transport:</p><ul><li>Three sodium ions (Na⁺) out of the cell.</li><li>Two potassium ions (K⁺) into the cell.</li></ul><p>This process helps maintain the electrical and chemical gradients necessary for normal nerve and muscle function.</p><p>There are two major types of active transport:</p><ol><li>Primary active transport: uses energy directly, commonly from ATP.</li><li>Secondary active transport: uses energy stored in an ion gradient established by primary active transport.</li></ol>
        <h4>C. VESICULAR TRANSPORT</h4><p>Vesicular transport involves the movement of materials into or out of cells through membrane-bound vesicles.</p><p><b>1. Endocytosis</b></p><p>Endocytosis is the process by which a cell takes substances into its interior by enclosing them in a portion of the plasma membrane to form a vesicle.</p><p><b>2. Exocytosis</b></p><p>Exocytosis is the process by which materials are released from a cell when intracellular vesicles fuse with the plasma membrane.</p><p>Examples include the release of hormones and neurotransmitters.</p>
        <h3>5.6 FACTORS AFFECTING MEMBRANE FLUIDITY</h3><p>Membrane fluidity refers to the ability of lipids and proteins within the membrane to move.</p><p>Several factors influence membrane fluidity.</p><ol><li><b>Temperature:</b> An increase in temperature generally increases membrane fluidity because lipid molecules move more rapidly. A decrease in temperature reduces membrane fluidity.</li><li><b>Fatty-acid saturation:</b> Membranes containing more cis-unsaturated fatty acids are generally more fluid. This is because the bends in their fatty-acid chains prevent tight packing.</li><li><b>Fatty-acid chain length:</b> Shorter fatty-acid chains generally increase membrane fluidity. Longer fatty-acid chains tend to interact more strongly and reduce fluidity.</li><li><b>Cholesterol:</b> Cholesterol helps regulate membrane fluidity. At high temperatures, it restricts excessive movement of phospholipids. At low temperatures, it prevents phospholipids from packing too closely together. Therefore, cholesterol acts as a fluidity buffer.</li></ol>
        <hr class="bch-chapter-divider">
<h2>FINAL REVISION: IMPORTANT BIOCHEMISTRY FACTS</h2>
        <ol><li>Proteins are made up of amino acids.</li><li>Peptide bonds join amino acids together.</li><li>The R group determines the properties of an amino acid.</li><li>Glycine is the only standard amino acid without a chiral alpha carbon.</li><li>There are 20 standard amino acids.</li><li>Nine amino acids are essential in humans.</li><li>Leucine and lysine are exclusively ketogenic.</li><li>Lipids are generally insoluble in water.</li><li>One gram of fat provides approximately 9 kcal of energy.</li><li>Triacylglycerols contain one glycerol molecule and three fatty acids.</li><li>Phospholipids contain a phosphate group.</li><li>Phospholipids are amphipathic.</li><li>Saturated fatty acids contain no carbon-carbon double bonds.</li><li>Unsaturated fatty acids contain one or more carbon-carbon double bonds.</li><li>Linoleic acid is an omega-6 essential fatty acid.</li><li>Alpha-linolenic acid is an omega-3 essential fatty acid.</li><li>The plasma membrane is selectively permeable.</li><li>The fluid mosaic model was proposed by Singer and Nicolson in 1972.</li><li>Passive transport does not require direct ATP expenditure.</li><li>Active transport requires energy.</li><li>The sodium-potassium pump moves three sodium ions out and two potassium ions into the cell.</li></ol>
        </div>
      `
    }
  ]
};

function downloadMaterial(subject, index) {
  openStudyContent(subject, index);
}

// ================= TOGGLE PASSWORD VISIBILITY IN MODAL =================
function toggleModalPassword(inputId, iconElement) {
  let input = document.getElementById(inputId);
  
  if (input.type === "password") {
    input.type = "text";
    iconElement.textContent = "🙈"; // Hidden/closed eye when showing
  } else {
    input.type = "password";
    iconElement.textContent = "👁️"; // Open eye when hidden
  }
}
function toggleDarkMode(enabled) {
  saveSetting("darkMode", enabled);
  if (enabled) {
    document.body.classList.add("dark-mode");
  } else {
    document.body.classList.remove("dark-mode");
  }
}

// Inline, offline-ready SVG icons inspired by Lucide. No CDN or network needed.
function studySvgIcon(name, extraClass = '') {
  const common = 'xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
  const paths = {
    dna: '<path d="M2 15c6.5 0 6.5-6 13-6 2.7 0 4.8 1 7 3M2 9c6.5 0 6.5 6 13 6 2.7 0 4.8-1 7-3M7 6l10 12M17 6 7 18"/>',
    atom: '<circle cx="12" cy="12" r="1"/><path d="M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5Z"/><path d="M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5Z"/>',
    flask: '<path d="M9 3h6M10 3v7l-5.2 8.1A2 2 0 0 0 6.5 21h11a2 2 0 0 0 1.7-2.9L14 10V3M8 15h8"/>',
    droplets: '<path d="M12 3.0S6 10 6 14a6 6 0 0 0 12 0c0-4-6-11-6-11Z"/><path d="M19 4s-2 2.3-2 4a2 2 0 0 0 4 0c0-1.7-2-4-2-4Z"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',
    microscope: '<path d="m6 18 6-6M8 4l6 6M10 2l6 6-3 3-6-6 3-3ZM5 21h14M15 14a5 5 0 0 0 5 5M4 18a4 4 0 0 0 4 4h2"/>',
    network: '<circle cx="12" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="19" r="2"/><path d="m11 7-5 10m7-10 5 10M7 19h10"/>',
    flame: '<path d="M8.5 14.5C6 11 9 7 12 3c.5 4 5 5 5 10a5 5 0 0 1-10 0c0-.5.1-1 .5-1.5Z"/><path d="M11 17a2 2 0 0 0 4 0c0-1.2-1-2-2-3-.3 1.2-2 1.8-2 3Z"/>',
    shield: '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>',
    bone: '<path d="M7 7a2.5 2.5 0 1 1-3.5-3.5A2.5 2.5 0 0 1 7 7l10 10a2.5 2.5 0 1 1 3.5 3.5A2.5 2.5 0 0 1 17 17L7 7Z"/>',
    zap: '<path d="m13 2-3 8h7l-6 12 1-9H5l8-11Z"/>',
    heart: '<path d="M20.8 8.7c0 5.2-8.8 11-8.8 11s-8.8-5.8-8.8-11A4.7 4.7 0 0 1 12 6.2a4.7 4.7 0 0 1 8.8 2.5Z"/>',
    brain: '<path d="M12 18V5a3 3 0 0 0-5.8-1A3.5 3.5 0 0 0 4 10a3.5 3.5 0 0 0 2 6.5A3 3 0 0 0 12 18Zm0-13a3 3 0 0 1 5.8-1A3.5 3.5 0 0 1 20 10a3.5 3.5 0 0 1-2 6.5A3 3 0 0 1 12 18"/>',
    laptop: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M2 21h20M8 17l-1 4m9-4 1 4"/>',
    lightbulb: '<path d="M9 18h6m-5 4h4m-2-20a7 7 0 0 0-4 12.7c.8.6 1 1.3 1 2.3h6c0-1 .2-1.7 1-2.3A7 7 0 0 0 12 2Z"/>'
  };
  return `<svg class="study-svg-icon ${extraClass}" ${common}>${paths[name] || paths.flask}</svg>`;
}

function iconNameFromEmoji(emoji) {
  return ({'🧬':'dna','⚛️':'atom','🧪':'flask','🫒':'droplets','📚':'layers','🔬':'microscope','🧫':'network','🧱':'shield','🦴':'bone','⚡':'zap','🫀':'heart','🧠':'brain','💻':'laptop','💡':'lightbulb'})[emoji] || 'flask';
}

function openSubjectMaterials(subject) {
  document.querySelectorAll(".dropdown").forEach(d => d.classList.remove("show"));
  const materials = studyMaterials[subject] || [];
  const courseInfo = {
    ana203: ["ANA 203", "Anatomy II", "🦴"],
    pio203: ["PIO 203", "Excitable Tissues (Nerve & Muscle)", "⚡"],
    pio211: ["PIO 211", "Special Physiology I", "🫀"],
    pio201: ["PIO 201", "General Physiology II", "🧠"],
    bch201: ["BCH 201", "Biochemistry I", "🧪"],
    com201: ["COM 201", "Computer Science", "💻"],
    ent211: ["ENT 211", "Entrepreneurship", "💡"]
  };
  const info = courseInfo[subject] || [subject.toUpperCase(), "Study Materials", "📚"];
  document.getElementById("subjectMaterialTitle").innerHTML = `<span class="detail-course-icon">${studySvgIcon(iconNameFromEmoji(info[2]))}</span><span><small>STUDY MATERIALS</small><strong>${info[0]} — ${info[1]}</strong></span>`;
  const list = document.getElementById("materialsList");
  if (!materials.length) {
    list.innerHTML = `<div class="coming-soon-panel"><span>📚</span><h3>Study materials coming soon</h3><p>Lecture notes and revision resources for ${info[0]} will appear here when they are added.</p></div>`;
  } else {
    list.innerHTML = materials.map((mat, index) => `
      <div class="material-item enhanced topic-row" data-topic="${String(mat.title).toLowerCase().replace(/\"/g, '&quot;')}" onclick="openStudyContent('${subject}', ${index})">
        <span class="topic-number">${String(index + 1).padStart(2, '0')}</span>
        <div class="material-icon-large">${studySvgIcon(iconNameFromEmoji(mat.icon || '🧪'))}</div>
        <div class="material-info"><h4>${mat.title}</h4><span class="file-type">📖 Lecture note <b>·</b> ${mat.type === 'content' ? 'Reading' : 'Resource'}</span></div>
        <span class="topic-open">Read <b>→</b></span>
      </div>`).join('');
  }
  const search = document.getElementById('topicSearch');
  if (search) search.value = '';
  showScreen("subjectMaterialsPage");
}

function filterStudyTopics(value) {
  const query = (value || '').toLowerCase().trim();
  document.querySelectorAll('#materialsList .topic-row').forEach(row => {
    row.style.display = row.dataset.topic.includes(query) ? 'flex' : 'none';
  });
}

function openStudyContent(subject, index) {
  let mat = studyMaterials[subject][index];
  
  // Create study view page dynamically
  let studyViewHtml = `
    <div id="studyViewPage" class="screen">
      <div class="menu-icon" onclick="toggleMenu()">☰</div>
      
      <div class="dropdown">
        <button onclick="goToDashboard()">🏠 Dashboard</button>
        <button onclick="showSettings()">⚙️ Settings</button>
        <button onclick="showStudyMaterials()">📚 Study Materials</button>
        <button onclick="logout()">🚪 Logout</button>
      </div>
      
      <div class="study-view-container">
        <div class="study-header">
          <button onclick="backToSubjectMaterials('${subject}')" class="back-btn-small">← Back</button>
          <h2>${mat.icon} ${mat.title}</h2>
        </div>
        
        <div class="study-content">
          ${mat.content}
        </div>
        
        <div class="study-footer">
          <button onclick="backToSubjectMaterials('${subject}')" class="back-btn">← Back to ${subject.charAt(0).toUpperCase() + subject.slice(1)} Materials</button>
        </div>
      </div>
    </div>
  `;
  
  // Remove existing study view if any
  let existingView = document.getElementById("studyViewPage");
  if (existingView) {
    existingView.remove();
  }
  
  // Add to body
  document.body.insertAdjacentHTML('beforeend', studyViewHtml);
  
  // Show the study view
  showScreen("studyViewPage");
}
function backToSubjectMaterials(subject) {
  // Remove study view
  let studyView = document.getElementById("studyViewPage");
  if (studyView) {
    studyView.remove();
  }
  
  // Reopen subject materials
  openSubjectMaterials(subject);
}
// ================= ENHANCED STUDY MATERIALS TOPIC SYSTEM =================

// Topic categories for better organization
const topicCategories = {
 pio102: {
  basic: [0, 1],        // Cell, Tissues
  intermediate: [2, 3], // Skeletal System, Joints
  advanced: []      // Muscular System, Transport
},
  math: {
    basic: [0, 3],      // Algebra, Geometry
    intermediate: [1],  // Calculus
    advanced: [2]       // Trigonometry
  },
  english: {
    basic: [0],         // Grammar
    intermediate: [2],   // Comprehension
    advanced: [1]       // Essay Writing
  },
  biology: {
    basic: [0],         // Cell Structure
    intermediate: [2],  // Digestive System
    advanced: [1]      // Photosynthesis
  },
  chemistry: {
    basic: [1],         // Bonding
    intermediate: [2], // Acids/Bases
    advanced: [0]      // Periodic Table
  },
  physics: {
    basic: [1],         // Electricity
    intermediate: [0], // Mechanics
    advanced: [2]      // Waves
  }
};

// Track reading progress
let studyProgress = JSON.parse(localStorage.getItem("studyProgress")) || {};
let recentlyViewed = JSON.parse(localStorage.getItem("recentlyViewed")) || [];
let favorites = JSON.parse(localStorage.getItem("studyFavorites")) || [];

// ================= OPEN SUBJECT WITH ENHANCED UI =================
// Inline, offline-ready SVG icons inspired by Lucide. No CDN or network needed.
function studySvgIcon(name, extraClass = '') {
  const common = 'xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
  const paths = {
    dna: '<path d="M2 15c6.5 0 6.5-6 13-6 2.7 0 4.8 1 7 3M2 9c6.5 0 6.5 6 13 6 2.7 0 4.8-1 7-3M7 6l10 12M17 6 7 18"/>',
    atom: '<circle cx="12" cy="12" r="1"/><path d="M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5Z"/><path d="M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5Z"/>',
    flask: '<path d="M9 3h6M10 3v7l-5.2 8.1A2 2 0 0 0 6.5 21h11a2 2 0 0 0 1.7-2.9L14 10V3M8 15h8"/>',
    droplets: '<path d="M12 3.0S6 10 6 14a6 6 0 0 0 12 0c0-4-6-11-6-11Z"/><path d="M19 4s-2 2.3-2 4a2 2 0 0 0 4 0c0-1.7-2-4-2-4Z"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',
    microscope: '<path d="m6 18 6-6M8 4l6 6M10 2l6 6-3 3-6-6 3-3ZM5 21h14M15 14a5 5 0 0 0 5 5M4 18a4 4 0 0 0 4 4h2"/>',
    network: '<circle cx="12" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="19" r="2"/><path d="m11 7-5 10m7-10 5 10M7 19h10"/>',
    flame: '<path d="M8.5 14.5C6 11 9 7 12 3c.5 4 5 5 5 10a5 5 0 0 1-10 0c0-.5.1-1 .5-1.5Z"/><path d="M11 17a2 2 0 0 0 4 0c0-1.2-1-2-2-3-.3 1.2-2 1.8-2 3Z"/>',
    shield: '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>',
    bone: '<path d="M7 7a2.5 2.5 0 1 1-3.5-3.5A2.5 2.5 0 0 1 7 7l10 10a2.5 2.5 0 1 1 3.5 3.5A2.5 2.5 0 0 1 17 17L7 7Z"/>',
    zap: '<path d="m13 2-3 8h7l-6 12 1-9H5l8-11Z"/>',
    heart: '<path d="M20.8 8.7c0 5.2-8.8 11-8.8 11s-8.8-5.8-8.8-11A4.7 4.7 0 0 1 12 6.2a4.7 4.7 0 0 1 8.8 2.5Z"/>',
    brain: '<path d="M12 18V5a3 3 0 0 0-5.8-1A3.5 3.5 0 0 0 4 10a3.5 3.5 0 0 0 2 6.5A3 3 0 0 0 12 18Zm0-13a3 3 0 0 1 5.8-1A3.5 3.5 0 0 1 20 10a3.5 3.5 0 0 1-2 6.5A3 3 0 0 1 12 18"/>',
    laptop: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M2 21h20M8 17l-1 4m9-4 1 4"/>',
    lightbulb: '<path d="M9 18h6m-5 4h4m-2-20a7 7 0 0 0-4 12.7c.8.6 1 1.3 1 2.3h6c0-1 .2-1.7 1-2.3A7 7 0 0 0 12 2Z"/>'
  };
  return `<svg class="study-svg-icon ${extraClass}" ${common}>${paths[name] || paths.flask}</svg>`;
}

function iconNameFromEmoji(emoji) {
  return ({'🧬':'dna','⚛️':'atom','🧪':'flask','🫒':'droplets','📚':'layers','🔬':'microscope','🧫':'network','🧱':'shield','🦴':'bone','⚡':'zap','🫀':'heart','🧠':'brain','💻':'laptop','💡':'lightbulb'})[emoji] || 'flask';
}

function openSubjectMaterials(subject) {
  // Close all menus
  document.querySelectorAll(".dropdown").forEach(d => d.classList.remove("show"));
  
  let materials = studyMaterials[subject] || [];
  let titles = {
    ana203: "🦴 ANA 203 — Anatomy II",
    pio203: "⚡ PIO 203 — Excitable Tissues (Nerve & Muscle)",
    pio211: "🫀 PIO 211 — Special Physiology I",
    pio201: "🧠 PIO 201 — General Physiology II",
    bch201: "🧪 BCH 201 — Biochemistry I",
    com201: "💻 COM 201 — Computer Science",
    ent211: "💡 ENT 211 — Entrepreneurship",
    pio102: "🧬 Physiology",
    math: "📐 Mathematics", english: "📖 English Language",
    biology: "🧬 Biology", chemistry: "⚗️ Chemistry", physics: "⚡ Physics"
  };

  // Update header
  document.getElementById("subjectMaterialTitle").innerHTML = `
    <span style="font-size: 14px; color: #666; display: block; margin-bottom: 5px;">Study Materials</span>
    ${titles[subject]}
  `;
  
  // Build enhanced materials list
  let html = buildMaterialsHTML(subject, materials);
  
  document.getElementById("materialsList").innerHTML = html;
  
  // Add search only when this course already has materials to search.
  if (materials.length) addSearchFunctionality(subject, materials);
  
  showScreen("subjectMaterialsPage");
  
  // Animate items in
  animateItemsIn();
}

// ================= BUILD ENHANCED HTML =================
function buildMaterialsHTML(subject, materials) {
  let categories = topicCategories[subject] || { basic: [], intermediate: [], advanced: [] };
  let html = '';

  // New course cards are ready for their lecture notes and resources.
  if (!materials.length) {
    return `
      <div class="course-empty-state">
        <div class="empty-state-icon">📚</div>
        <h3>Course library ready</h3>
        <p>Study materials for <strong>${subject.toUpperCase()}</strong> have not been added yet.</p>
        <p>Upload your lecture notes, PDF slides or handouts to start building this course library.</p>
      </div>
    `;
  }
  
  // Search bar
  html += `
    <div class="search-container" style="margin-bottom: 20px;">
      <input type="text" id="topicSearch" placeholder="🔍 Search topics..." 
        style="width: 100%; padding: 12px 15px; border: 2px solid #ddd; border-radius: 25px; font-size: 14px;">
    </div>
  `;
  
  // Recently viewed section
  if (recentlyViewed.length > 0) {
    let recentForSubject = recentlyViewed.filter(r => r.subject === subject).slice(0, 3);
    if (recentForSubject.length > 0) {
      html += `<div class="category-section"><h4 style="color: #007bff; margin: 15px 0 10px 0;">🕐 Recently Viewed</h4>`;
      recentForSubject.forEach(item => {
        let mat = materials[item.index];
        if (mat) {
          html += createMaterialCard(subject, item.index, mat, 'recent');
        }
      });
      html += `</div>`;
    }
  }
  
  // Favorites section
  let favsForSubject = favorites.filter(f => f.subject === subject);
  if (favsForSubject.length > 0) {
    html += `<div class="category-section"><h4 style="color: #e91e63; margin: 15px 0 10px 0;">❤️ Favorites</h4>`;
    favsForSubject.forEach(item => {
      let mat = materials[item.index];
      if (mat) {
        html += createMaterialCard(subject, item.index, mat, 'favorite');
      }
    });
    html += `</div>`;
  }
  
  // Basic topics
  if (categories.basic.length > 0) {
    html += `<div class="category-section" data-category="basic"><h4 style="color: #28a745; margin: 15px 0 10px 0;">📗 Basic Topics</h4>`;
    categories.basic.forEach(idx => {
      if (materials[idx]) {
        html += createMaterialCard(subject, idx, materials[idx], 'basic');
      }
    });
    html += `</div>`;
  }
  
  // Intermediate topics
  if (categories.intermediate.length > 0) {
    html += `<div class="category-section" data-category="intermediate"><h4 style="color: #ffc107; margin: 15px 0 10px 0;">📙 Intermediate Topics</h4>`;
    categories.intermediate.forEach(idx => {
      if (materials[idx]) {
        html += createMaterialCard(subject, idx, materials[idx], 'intermediate');
      }
    });
    html += `</div>`;
  }
  
  // Advanced topics
  if (categories.advanced.length > 0) {
    html += `<div class="category-section" data-category="advanced"><h4 style="color: #dc3545; margin: 15px 0 10px 0;">📕 Advanced Topics</h4>`;
    categories.advanced.forEach(idx => {
      if (materials[idx]) {
        html += createMaterialCard(subject, idx, materials[idx], 'advanced');
      }
    });
    html += `</div>`;
  }
  
  return html;
}

// ================= CREATE MATERIAL CARD =================
function createMaterialCard(subject, index, material, category) {
  let isRead = studyProgress[`${subject}_${index}`] ? '✓' : '';
  let isFav = favorites.some(f => f.subject === subject && f.index === index);
  let progress = studyProgress[`${subject}_${index}`] || 0;
  
  return `
    <div class="material-item enhanced" onclick="openStudyContent('${subject}', ${index})" data-subject="${subject}" data-index="${index}" 
         data-title="${material.title.toLowerCase()}" data-category="${category}"
         style="animation: slideIn 0.3s ease;">
      
      <div class="material-icon-large">${material.icon}</div>
      
      <div class="material-info" style="flex: 1;">
        <div style="display: flex; align-items: center; gap: 8px;">
          <h4 style="margin: 0;">${material.title}</h4>
          ${isRead ? '<span style="color: #28a745; font-size: 12px;">✓ Read</span>' : ''}
        </div>
        <span class="file-type" style="font-size: 12px; color: #888;">
          ${category === 'recent' ? '🕐 Recently viewed' : 
            category === 'favorite' ? '❤️ Favorite' : 
            category === 'basic' ? '📗 Basic' :
            category === 'intermediate' ? '📙 Intermediate' : '📕 Advanced'}
        </span>
        
        ${progress > 0 ? `
          <div style="margin-top: 5px; background: #e9ecef; border-radius: 10px; height: 4px; width: 100px;">
            <div style="background: #007bff; height: 100%; width: ${progress}%; border-radius: 10px;"></div>
          </div>
        ` : ''}
      </div>
      
      <div style="display: flex; gap: 10px; align-items: center;">
        <span class="favorite-btn" onclick="event.stopPropagation(); toggleFavorite('${subject}', ${index})" 
              style="cursor: pointer; font-size: 20px; ${isFav ? 'color: #e91e63;' : 'opacity: 0.3;'}">
          ${isFav ? '❤️' : '🤍'}
        </span>
        <span class="view-icon" style="font-size: 20px;">👁️</span>
      </div>
    </div>
  `;
}

// ================= SEARCH FUNCTIONALITY =================
function addSearchFunctionality(subject, materials) {
  let searchInput = document.getElementById("topicSearch");
  if (!searchInput) return;
  
  searchInput.addEventListener("input", function(e) {
    let query = e.target.value.toLowerCase();
    let items = document.querySelectorAll(".material-item");
    let categories = document.querySelectorAll(".category-section");
    
    items.forEach(item => {
      let title = item.getAttribute("data-title");
      if (title.includes(query)) {
        item.style.display = "flex";
      } else {
        item.style.display = "none";
      }
    });
    
    // Hide empty categories
    categories.forEach(cat => {
      let visibleItems = cat.querySelectorAll('.material-item[style*="display: flex"], .material-item:not([style*="display: none"])');
      cat.style.display = visibleItems.length > 0 ? "block" : "none";
    });
  });
}

// ================= TOGGLE FAVORITE =================
function toggleFavorite(subject, index) {
  let key = { subject, index };
  let existingIndex = favorites.findIndex(f => f.subject === subject && f.index === index);
  
  if (existingIndex > -1) {
    favorites.splice(existingIndex, 1);
  } else {
    favorites.push(key);
  }
  
  localStorage.setItem("studyFavorites", JSON.stringify(favorites));
  
  // Refresh the view
  openSubjectMaterials(subject);
}

// ================= ENHANCED OPEN STUDY CONTENT =================
function openStudyContent(subject, index) {
  let mat = studyMaterials[subject][index];
  if (!mat) return;
  
  // Add to recently viewed
  addToRecentlyViewed(subject, index);
  
  // Mark as in-progress
  studyProgress[`${subject}_${index}`] = 50;
  localStorage.setItem("studyProgress", JSON.stringify(studyProgress));
  
  // Create or update study view
  createStudyViewPage(subject, index, mat);
  
  // Show screen
  showScreen("studyViewPage");
  
  // Mark as read after delay
  setTimeout(() => {
    studyProgress[`${subject}_${index}`] = 100;
    localStorage.setItem("studyProgress", JSON.stringify(studyProgress));
  }, 30000); // Mark as fully read after 30 seconds
}

// ================= CREATE STUDY VIEW PAGE =================
function createStudyViewPage(subject, index, material) {
  // Remove existing study view if any
  let existingView = document.getElementById("studyViewPage");
  if (existingView) {
    const oldScrollController = document.getElementById('studyScrollController');
    if (oldScrollController && oldScrollController._cleanupScrollController) oldScrollController._cleanupScrollController();
    existingView.remove();
  }
  
  // Get navigation info
  let totalMaterials = studyMaterials[subject].length;
  let prevIndex = index > 0 ? index - 1 : null;
  let nextIndex = index < totalMaterials - 1 ? index + 1 : null;
  
  let studyViewHtml = `
    <div id="studyViewPage" class="screen">
      <div class="menu-icon" onclick="toggleMenu()">☰</div>
      
      <div class="dropdown">
        <button onclick="goToDashboard()">🏠 Dashboard</button>
        <button onclick="showSettings()">⚙️ Settings</button>
        <button onclick="showStudyMaterials()">📚 Study Materials</button>
        <button onclick="logout()">🚪 Logout</button>
      </div>
      
      <div class="study-view-container">
        <!-- Breadcrumb Navigation -->
        <div class="breadcrumb" style="margin-bottom: 15px; font-size: 13px; color: #666;">
          <span style="cursor: pointer; color: #007bff;" onclick="backToSubjectMaterials('${subject}')">📚 ${subject.charAt(0).toUpperCase() + subject.slice(1)}</span>
          <span style="margin: 0 8px;">›</span>
          <span>${material.title}</span>
        </div>
        
        <div class="study-header">
          <div class="study-header-top">
            <button onclick="backToSubjectMaterials('${subject}')" class="study-back-button">← Back to topics</button>
            <span class="study-topic-count">TOPIC ${index + 1} / ${totalMaterials}</span>
          </div>
          <div class="study-title-row">
            <span class="study-title-icon">${material.icon}</span>
            <div>
              <p class="study-eyebrow">MIRACLE CBT · STUDY SPACE</p>
              <h2>${material.title}</h2>
              <p class="study-subtitle">Read, understand, and master this topic at your own pace.</p>
            </div>
          </div>
          <div class="study-progress-track"><span id="studyProgressBar"></span></div>
        </div>

        <div class="study-tools">
          <span>Reading tools</span>
          <div>
            <button type="button" onclick="changeStudyTextSize(-1)" aria-label="Decrease text size">A−</button>
            <button type="button" onclick="changeStudyTextSize(1)" aria-label="Increase text size">A+</button>
          </div>
        </div>

        <div class="study-content" id="studyContentArea">
          ${material.content}
        </div>

        <!-- Navigation Footer -->
        <div class="study-footer" style="display: flex; justify-content: space-between; align-items: center; margin-top: 20px; flex-wrap: wrap; gap: 10px;">
          ${prevIndex !== null ? `
            <button onclick="openStudyContent('${subject}', ${prevIndex})" class="back-btn-small" 
              style="background: #6c757d; margin: 0;">
              ← Previous
            </button>
          ` : '<div></div>'}
          
          ${nextIndex !== null ? `
            <button onclick="openStudyContent('${subject}', ${nextIndex})" class="back-btn-small" 
              style="background: #007bff; color: white; margin: 0;">
              Next →
            </button>
          ` : '<div></div>'}
        </div>
      </div>
    </div>
  `;
  
  document.body.insertAdjacentHTML('beforeend', studyViewHtml);

  // Add a draggable right-edge scroll controller for the study page.
  addStudyScrollController();
  
  // Add scroll progress tracking
  addScrollTracking(subject, index);
}

// ================= TINY DRAGGABLE STUDY SCROLL HANDLE =================
// The handle controls ONLY the lecture text area, never the topic banner/page.
function addStudyScrollController() {
  const studyView = document.getElementById('studyViewPage');
  const contentArea = document.getElementById('studyContentArea');
  if (!studyView || !contentArea) return;

  const old = document.getElementById('studyScrollController');
  if (old) {
    if (old._cleanupScrollController) old._cleanupScrollController();
    old.remove();
  }

  const controller = document.createElement('div');
  controller.id = 'studyScrollController';
  controller.className = 'study-scroll-controller';
  controller.setAttribute('role', 'group');
  controller.setAttribute('aria-label', 'Drag the small blue handle to scroll through lecture text');
  controller.innerHTML = '<div class="study-scroll-rail" id="studyScrollRail" aria-hidden="true"></div><div class="study-scroll-thumb" id="studyScrollThumb" role="slider" tabindex="0" aria-label="Drag to move quickly through lecture text" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"></div>';
  studyView.appendChild(controller);

  const thumb = controller.querySelector('#studyScrollThumb');
  const rail = controller.querySelector('#studyScrollRail');
  let dragging = false;

  // Collapse the large topic banner as soon as the student starts reading.
  // It expands again when the lecture text returns to the very top.
  const syncCompactHeader = () => {
    studyView.classList.toggle('reader-header-collapsed', contentArea.scrollTop > 8);
  };

  const metrics = () => {
    const maxScroll = Math.max(0, contentArea.scrollHeight - contentArea.clientHeight);
    const travel = Math.max(1, controller.clientHeight - thumb.offsetHeight);
    return { maxScroll, travel };
  };

  const update = () => {
    if (!controller.isConnected) return;
    // Keep the invisible hit area aligned exactly with the lecture text viewport.
    const rect = contentArea.getBoundingClientRect();
    controller.style.top = `${Math.max(0, rect.top)}px`;
    controller.style.height = `${Math.max(0, rect.height)}px`;
    const { maxScroll, travel } = metrics();
    const ratio = maxScroll ? Math.max(0, Math.min(1, contentArea.scrollTop / maxScroll)) : 0;
    thumb.style.top = `${ratio * travel}px`;
    thumb.setAttribute('aria-valuenow', String(Math.round(ratio * 100)));
    controller.classList.toggle('is-scrollable', maxScroll > 0);
    controller.style.visibility = rect.height > 0 ? 'visible' : 'hidden';
  };

  const moveTo = (clientY) => {
    const rect = controller.getBoundingClientRect();
    const { maxScroll, travel } = metrics();
    if (!maxScroll) return;
    const localY = clientY - rect.top - thumb.offsetHeight / 2;
    const offset = Math.max(0, Math.min(travel, localY));
    contentArea.scrollTop = (offset / travel) * maxScroll;
  };

  rail.addEventListener('pointerdown', (event) => {
    if (event.target === thumb) return;
    event.preventDefault();
    moveTo(event.clientY);
  });
  thumb.addEventListener('pointerdown', (event) => {
    event.preventDefault();
    dragging = true;
    thumb.setPointerCapture(event.pointerId);
    controller.classList.add('is-dragging');
  });
  thumb.addEventListener('pointermove', (event) => {
    if (dragging) moveTo(event.clientY);
  });
  const stop = () => {
    dragging = false;
    controller.classList.remove('is-dragging');
  };
  thumb.addEventListener('pointerup', stop);
  thumb.addEventListener('pointercancel', stop);
  thumb.addEventListener('lostpointercapture', stop);
  thumb.addEventListener('keydown', (event) => {
    if (!['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const step = event.key.startsWith('Page') ? contentArea.clientHeight * 0.8 : 80;
    if (event.key === 'Home') contentArea.scrollTop = 0;
    else if (event.key === 'End') contentArea.scrollTop = contentArea.scrollHeight;
    else contentArea.scrollTop += event.key === 'ArrowUp' || event.key === 'PageUp' ? -step : step;
  });

  contentArea.addEventListener('scroll', update, { passive: true });
  contentArea.addEventListener('scroll', syncCompactHeader, { passive: true });
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update, { passive: true });
  if (window.ResizeObserver) {
    const ro = new ResizeObserver(update);
    ro.observe(contentArea);
    controller._resizeObserver = ro;
  }
  controller._cleanupScrollController = () => {
    contentArea.removeEventListener('scroll', update);
    contentArea.removeEventListener('scroll', syncCompactHeader);
    window.removeEventListener('scroll', update);
    window.removeEventListener('resize', update);
    if (controller._resizeObserver) controller._resizeObserver.disconnect();
  };
  syncCompactHeader();
  update();
}

// ================= ADD SCROLL TRACKING =================
function addScrollTracking(subject, index) {
  const contentArea = document.getElementById("studyContentArea");
  if (!contentArea) return;
  const updateProgress = () => {
    const maxScroll = contentArea.scrollHeight - contentArea.clientHeight;
    const percent = maxScroll > 0 ? Math.min(100, Math.round((contentArea.scrollTop / maxScroll) * 100)) : 100;
    const bar = document.getElementById("studyProgressBar");
    if (bar) bar.style.width = percent + "%";
    if (percent > 80) {
      studyProgress[`${subject}_${index}`] = 100;
      localStorage.setItem("studyProgress", JSON.stringify(studyProgress));
    }
  };
  contentArea.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();
}

function changeStudyTextSize(direction) {
  const area = document.getElementById("studyContentArea");
  if (!area) return;
  const current = parseFloat(getComputedStyle(area).fontSize) || 18;
  area.style.fontSize = Math.max(15, Math.min(24, current + direction)) + "px";
}

// ================= ADD TO RECENTLY VIEWED =================
function addToRecentlyViewed(subject, index) {
  // Remove if already exists
  recentlyViewed = recentlyViewed.filter(r => !(r.subject === subject && r.index === index));
  
  // Add to beginning
  recentlyViewed.unshift({ subject, index, timestamp: new Date().toISOString() });
  
  // Keep only last 20
  recentlyViewed = recentlyViewed.slice(0, 20);
  
  localStorage.setItem("recentlyViewed", JSON.stringify(recentlyViewed));
}

// ================= ANIMATE ITEMS IN =================
function animateItemsIn() {
  let items = document.querySelectorAll(".material-item");
  items.forEach((item, i) => {
    item.style.opacity = "0";
    item.style.transform = "translateY(20px)";
    setTimeout(() => {
      item.style.transition = "all 0.3s ease";
      item.style.opacity = "1";
      item.style.transform = "translateY(0)";
    }, i * 50);
  });
}

// ================= IMPROVED BACK FUNCTION =================
function backToSubjectMaterials(subject) {
  // Remove study view with animation
  let studyView = document.getElementById("studyViewPage");
  if (studyView) {
    const scrollController = document.getElementById('studyScrollController');
    if (scrollController && scrollController._cleanupScrollController) scrollController._cleanupScrollController();
    studyView.style.transition = "opacity 0.3s ease";
    studyView.style.opacity = "0";
    setTimeout(() => {
      studyView.remove();
      openSubjectMaterials(subject);
    }, 300);
  } else {
    openSubjectMaterials(subject);
  }
}

// Add CSS animation keyframes and enhanced styles
(function addEnhancedStyles() {
  let style = document.createElement("style");
  style.textContent = `
    @keyframes slideIn {
      from { opacity: 0; transform: translateX(-20px); }
      to { opacity: 1; transform: translateX(0); }
    }
    
    .material-item.enhanced {
      transition: all 0.3s ease;
      border-left: 4px solid transparent;
      cursor: pointer;
    }
    
    .material-item.enhanced:hover {
      transform: translateX(5px);
      box-shadow: 0 4px 15px rgba(0,0,0,0.1);
    }
    
    .material-item.enhanced[data-category="basic"] { border-left-color: #28a745; }
    .material-item.enhanced[data-category="intermediate"] { border-left-color: #ffc107; }
    .material-item.enhanced[data-category="advanced"] { border-left-color: #dc3545; }
    .material-item.enhanced[data-category="recent"] { border-left-color: #007bff; }
    .material-item.enhanced[data-category="favorite"] { border-left-color: #e91e63; }
    
    .favorite-btn {
      transition: all 0.2s ease;
    }
    
    .favorite-btn:hover {
      transform: scale(1.2);
    }
    
    .study-content {
      max-height: 60vh;
      overflow-y: auto;
      padding-right: 10px;
    }
    
    .study-content::-webkit-scrollbar {
      width: 8px;
    }
    
    .study-content::-webkit-scrollbar-thumb {
      background: #007bff;
      border-radius: 4px;
    }
    
    .category-section {
      margin-bottom: 20px;
    }
    
    .search-container input:focus {
      outline: none;
      border-color: #007bff;
      box-shadow: 0 0 5px rgba(0,123,255,0.3);
    }
    
    .breadcrumb span:first-child:hover {
      text-decoration: underline;
    }
  `;
  document.head.appendChild(style);
})();
// ================= QUICK ACCESS MENU FUNCTIONS =================
let currentQuickView = null; // 'recent', 'favorites', or null

function showRecentViewed() {
  const recentSection = document.getElementById('recentViewedSection');
  const favoritesSection = document.getElementById('favoritesSection');
  const menuButtons = document.querySelectorAll('.quick-access-menu button');
  
  // Toggle off if already showing
  if (currentQuickView === 'recent') {
    recentSection.style.display = 'none';
    menuButtons[0].classList.remove('active');
    currentQuickView = null;
    return;
  }
  
  // Hide favorites if showing
  favoritesSection.style.display = 'none';
  menuButtons[1].classList.remove('active');
  
  // Show recent section
  recentSection.style.display = 'block';
  menuButtons[0].classList.add('active');
  currentQuickView = 'recent';
  
  // Populate recent viewed list
  populateRecentViewed();
}

function showFavorites() {
  const recentSection = document.getElementById('recentViewedSection');
  const favoritesSection = document.getElementById('favoritesSection');
  const menuButtons = document.querySelectorAll('.quick-access-menu button');
  
  // Toggle off if already showing
  if (currentQuickView === 'favorites') {
    favoritesSection.style.display = 'none';
    menuButtons[1].classList.remove('active');
    currentQuickView = null;
    return;
  }
  
  // Hide recent if showing
  recentSection.style.display = 'none';
  menuButtons[0].classList.remove('active');
  
  // Show favorites section
  favoritesSection.style.display = 'block';
  menuButtons[1].classList.add('active');
  currentQuickView = 'favorites';
  
  // Populate favorites list
  populateFavorites();
}

function populateRecentViewed() {
  const recentList = document.getElementById('recentViewedList');
  const currentSubject = getCurrentSubject();
  
  if (!recentlyViewed || recentlyViewed.length === 0) {
    recentList.innerHTML = '<p style="text-align: center; color: #888; padding: 20px;">No recently viewed topics</p>';
    return;
  }
  
  let recentForSubject = recentlyViewed.filter(r => r.subject === currentSubject);
  
  if (recentForSubject.length === 0) {
    recentList.innerHTML = '<p style="text-align: center; color: #888; padding: 20px;">No recently viewed topics for this subject</p>';
    return;
  }
  
  let html = '';
  recentForSubject.slice(0, 5).forEach(item => {
    let mat = studyMaterials[item.subject] ? studyMaterials[item.subject][item.index] : null;
    if (mat) {
      html += createQuickAccessCard(item.subject, item.index, mat, 'recent');
    }
  });
  
  recentList.innerHTML = html;
}

function populateFavorites() {
  const favoritesList = document.getElementById('favoritesList');
  const currentSubject = getCurrentSubject();
  
  if (!favorites || favorites.length === 0) {
    favoritesList.innerHTML = '<p style="text-align: center; color: #888; padding: 20px;">No favorites yet</p>';
    return;
  }
  
  let favsForSubject = favorites.filter(f => f.subject === currentSubject);
  
  if (favsForSubject.length === 0) {
    favoritesList.innerHTML = '<p style="text-align: center; color: #888; padding: 20px;">No favorites for this subject</p>';
    return;
  }
  
  let html = '';
  favsForSubject.forEach(item => {
    let mat = studyMaterials[item.subject] ? studyMaterials[item.subject][item.index] : null;
    if (mat) {
      html += createQuickAccessCard(item.subject, item.index, mat, 'favorite');
    }
  });
  
  favoritesList.innerHTML = html;
}

function createQuickAccessCard(subject, index, material, type) {
  let isRead = studyProgress[`${subject}_${index}`] === 100;
  
  return `
    <div class="material-item enhanced" onclick="openStudyContent('${subject}', ${index})" 
         style="animation: slideIn 0.3s ease; margin-bottom: 8px;">
      <div class="material-icon-large">${material.icon}</div>
      <div class="material-info" style="flex: 1;">
        <div style="display: flex; align-items: center; gap: 8px;">
          <h4 style="margin: 0; font-size: 14px;">${material.title}</h4>
          ${isRead ? '<span style="color: #28a745; font-size: 11px;">✓ Read</span>' : ''}
        </div>
        <span class="file-type" style="font-size: 11px; color: #888;">
          ${type === 'recent' ? '🕐 Recently viewed' : '❤️ Favorite'}
        </span>
      </div>
      <span class="view-icon" style="font-size: 16px;">👁️</span>
    </div>
  `;
}

function getCurrentSubject() {
  const title = document.getElementById('subjectMaterialTitle');
  if (title) {
    const text = title.textContent.toLowerCase();
    if (text.includes('math')) return 'math';
    if (text.includes('english')) return 'english';
    if (text.includes('biology')) return 'biology';
    if (text.includes('chemistry')) return 'chemistry';
    if (text.includes('physics')) return 'physics';
    if (text.includes('physiology') || text.includes('pio102')) return 'pio102';
  }
  return 'math';
}

// Also update the buildMaterialsHTML function to remove inline recent/favorites
function buildMaterialsHTML(subject, materials) {
  let html = '';
  
  // Optional search bar
  html += `
    <div class="search-container" style="margin-bottom: 12px;">
      <input type="text" id="topicSearch" placeholder="🔍 Search topics..." 
        style="width: 100%; padding: 10px 15px; border: 2px solid #ddd; border-radius: 25px; font-size: 14px;">
    </div>
  `;
  
  // Show all topics in one clean list (no categories)
  materials.forEach((mat, index) => {
    html += createMaterialCard(subject, index, mat, 'default');
  });
  
  return html;
}

// Show error popup
function showErrorPopup() {
  document.getElementById('errorPopup').classList.add('show');
  document.body.style.overflow = 'hidden';
}

// Close error popup
function closeErrorPopup() {
  document.getElementById('errorPopup').classList.remove('show');
  document.body.style.overflow = '';
}

// Close on backdrop click
document.getElementById('errorPopup').addEventListener('click', function(e) {
  if (e.target === this) closeErrorPopup();
});

// Close on Escape key
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') closeErrorPopup();
});
