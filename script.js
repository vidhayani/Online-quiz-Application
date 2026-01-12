document.getElementById("user").innerText =
  "Hello " + localStorage.getItem("username");

/* ================= TIMER ================= */
let time = 600;
const timerEl = document.getElementById("timer");

const timer = setInterval(() => {
  timerEl.innerText = `Time Left: ${time}s`;
  time--;
  if (time < 0) submitQuiz();
}, 1000);

/* ================= QUESTIONS ================= */
const data = {
  english: [
    {q:"Plural of child?",o:["Childs","Children","Childes","Childrens"],a:1},
    {q:"Past tense of go?",o:["Goed","Gone","Went","Going"],a:2},
    {q:"Which is a noun?",o:["Run","Happy","Book","Quickly"],a:2},
    {q:"Correct article?",o:["An apple","A apple","Apple","The apple"],a:0},
    {q:"Which is an adjective?",o:["Beauty","Beautiful","Beautify","Beautified"],a:1},
    {q:"Opposite of hot?",o:["Warm","Cold","Heat","Fire"],a:1},
    {q:"Which is a pronoun?",o:["She","Run","Fast","Book"],a:0},
    {q:"Correct spelling?",o:["Recieve","Receive","Receeve","Receve"],a:1},
    {q:"Which is a conjunction?",o:["And","Blue","Run","Happy"],a:0},
    {q:"Adverb?",o:["Slow","Slowly","Slowness","Slower"],a:1},
    {q:"Article?",o:["The","Run","He","Fast"],a:0},
    {q:"Plural of mouse?",o:["Mouses","Mice","Mousees","Mices"],a:1},
    {q:"Question word?",o:["Then","Which","Them","That"],a:1},
    {q:"Verb?",o:["Play","Player","Played","Playing"],a:0},
    {q:"Sentence ends with?",o:["Comma","Colon","Full stop","Hyphen"],a:2}
  ],

  maths: [
    {q:"5 + 5 = ?",o:["8","9","10","11"],a:2},
    {q:"12 × 2 = ?",o:["24","22","20","26"],a:0},
    {q:"Square of 6?",o:["12","18","36","30"],a:2},
    {q:"15 − 5 = ?",o:["5","8","10","15"],a:2},
    {q:"20 ÷ 4 = ?",o:["4","5","6","8"],a:1},
    {q:"Prime number?",o:["9","6","7","8"],a:2},
    {q:"Value of π?",o:["3.14","2.14","4.14","1.14"],a:0},
    {q:"Even number?",o:["7","9","11","12"],a:3},
    {q:"100 − 40 = ?",o:["50","60","70","80"],a:1},
    {q:"9 × 9 = ?",o:["81","72","90","99"],a:0},
    {q:"Half of 20?",o:["5","10","15","20"],a:1},
    {q:"Roman X = ?",o:["5","10","50","100"],a:1},
    {q:"Smallest prime?",o:["1","2","3","5"],a:1},
    {q:"10² = ?",o:["20","50","100","10"],a:2},
    {q:"Greater number?",o:["0.2","0.5","0.3","0.1"],a:1}
  ],

  social: [
    {q:"Capital of India?",o:["Mumbai","Delhi","Chennai","Kolkata"],a:1},
    {q:"Independence year?",o:["1945","1946","1947","1948"],a:2},
    {q:"National animal?",o:["Lion","Elephant","Tiger","Horse"],a:2},
    {q:"Father of the Nation?",o:["Nehru","Gandhi","Bose","Patel"],a:1},
    {q:"Largest ocean?",o:["Atlantic","Indian","Pacific","Arctic"],a:2},
    {q:"National bird?",o:["Crow","Sparrow","Peacock","Eagle"],a:2},
    {q:"Currency of India?",o:["Dollar","Euro","Rupee","Yen"],a:2},
    {q:"Capital of Telangana?",o:["Warangal","Hyderabad","Nizamabad","Karimnagar"],a:1},
    {q:"Largest continent?",o:["Africa","Europe","Asia","Australia"],a:2},
    {q:"River Ganga ends in?",o:["Arab Sea","Bay of Bengal","Indian Ocean","Red Sea"],a:1},
    {q:"First PM of India?",o:["Gandhi","Nehru","Patel","Bose"],a:1},
    {q:"National flower?",o:["Rose","Lotus","Lily","Sunflower"],a:1},
    {q:"Republic Day?",o:["15 Aug","26 Jan","2 Oct","1 May"],a:1},
    {q:"Planet Earth position?",o:["2nd","3rd","4th","5th"],a:1},
    {q:"National anthem writer?",o:["Tagore","Premchand","Nehru","Gandhi"],a:0}
  ]
};

const subject = localStorage.getItem("subject");
const questions = data[subject];

let index = 0;
let answers = [];

function load() {
  const q = questions[index];
  document.getElementById("question").innerText = q.q;

  const options = document.getElementById("options");
  options.innerHTML = "";

  q.o.forEach((text, i) => {
    const label = document.createElement("label");
    label.className = "option";
    label.innerHTML = `
      <input type="radio" name="opt" ${answers[index]===i?"checked":""}>
      <span>${text}</span>
    `;
    label.onclick = () => answers[index] = i;
    options.appendChild(label);
  });
}

function next(){ if(index < 14){ index++; load(); } }
function prev(){ if(index > 0){ index--; load(); } }

function submitQuiz() {
  clearInterval(timer);
  let score = 0;
  questions.forEach((q,i)=>{ if(answers[i]===q.a) score++; });
  localStorage.setItem("score", score);
  localStorage.setItem("total", 15);
  window.location.href = "result.html";
}

load();
