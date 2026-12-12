const $ = (id) => document.getElementById(id);

const notes = [
  "Your presence makes ordinary moments feel a little more special. ♡",
  "You deserve the kind of happiness that sneaks up on you and stays.",
  "Never forget how much good you bring into the world. ✿",
  "Your smile deserves its own little celebration today.",
  "Here's a reminder: you are appreciated, exactly as you are. 💗",
  "May life return all the kindness you share with others."
];

$("startButton").addEventListener("click", () => {
  $("letter").scrollIntoView({ behavior: "smooth" });
  toast("A little note is waiting for you ♡");
});

$("noteButton").addEventListener("click", () => {
  const current = $("noteOutput").textContent;
  let next = notes[Math.floor(Math.random() * notes.length)];
  if (notes.length > 1 && next === current) next = notes[(notes.indexOf(next) + 1) % notes.length];
  $("noteOutput").textContent = next;
  $("noteOutput").animate([{ transform: "scale(.96)", opacity: .5 }, { transform: "scale(1)", opacity: 1 }], { duration: 350, easing: "ease-out" });
});

const questions = [
  { q: "What's today's most important mission?", a: ["Mst birthday plan", "Ya Mujhse btte krna", "All of the above, obviously"], reply: "Correct answer: ALL OF THE ABOVE. 🎂" },
  { q: "Pick your birthday-day superpower:", a: ["Full-time masti", "A pause button for happy moments", "A pocket full of sparkles"], reply: "Excellent choice. Your superpower is officially activated. ✨" },
  { q: "What should this new year bring you?", a: ["New adventures", "Lots of laughter", "Every lovely thing you deserve"], reply: "A perfect wish. May every bit of it find you. ♡" }
];
let questionIndex = 0;
function renderQuestion() {
  const item = questions[questionIndex];
  $("questionNumber").textContent = questionIndex + 1;
  $("questionText").textContent = item.q;
  $("quizFeedback").textContent = "";
  $("nextQuestion").classList.add("hidden");
  $("answerButtons").innerHTML = "";
  item.a.forEach(answer => {
    const button = document.createElement("button");
    button.className = "answer";
    button.textContent = answer;
    button.addEventListener("click", () => {
      [...$("answerButtons").children].forEach(b => { b.disabled = true; b.classList.remove("selected"); });
      button.classList.add("selected");
      $("quizFeedback").textContent = item.reply;
      $("nextQuestion").textContent = questionIndex === questions.length - 1 ? "See the final surprise ♡" : "Next little question →";
      $("nextQuestion").classList.remove("hidden");
    });
    $("answerButtons").appendChild(button);
  });
}
$("nextQuestion").addEventListener("click", () => {
  if (questionIndex < questions.length - 1) {
    questionIndex++;
    renderQuestion();
  } else {
    $("surprise").scrollIntoView({ behavior: "smooth" });
  }
});
renderQuestion();

$("giftButton").addEventListener("click", () => {
  $("giftButton").classList.add("hidden");
  $("giftIcon").textContent = "🎀";
  $("finalMessage").classList.remove("hidden");
  burstHearts();
});

function toast(message) {
  const el = $("toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
}

function burstHearts() {
  const symbols = ["♡", "♥", "✿", "✨", "🎀"];
  for (let i = 0; i < 24; i++) {
    const bit = document.createElement("span");
    bit.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    bit.style.position = "fixed";
    bit.style.left = (10 + Math.random() * 80) + "vw";
    bit.style.top = (35 + Math.random() * 30) + "vh";
    bit.style.zIndex = "20";
    bit.style.pointerEvents = "none";
    bit.style.color = "#d46f99";
    bit.style.fontSize = (14 + Math.random() * 22) + "px";
    bit.animate([
      { transform: "translateY(0) scale(.5) rotate(0deg)", opacity: 1 },
      { transform: `translateY(${-100 - Math.random() * 240}px) scale(1.3) rotate(${Math.random() * 100 - 50}deg)`, opacity: 0 }
    ], { duration: 1200 + Math.random() * 900, easing: "ease-out" }).onfinish = () => bit.remove();
    document.body.appendChild(bit);
  }
}

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: .12 });
document.querySelectorAll(".reveal").forEach(el => {
  el.style.opacity = "0";
  el.style.transform = "translateY(18px)";
  el.style.transition = "opacity .7s ease, transform .7s ease";
  revealObserver.observe(el);
});
const revealStyle = document.createElement("style");
revealStyle.textContent = ".reveal.visible{opacity:1!important;transform:translateY(0)!important}";
document.head.appendChild(revealStyle);
