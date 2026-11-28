// GAMMA WEBSITE

// WHATSAPP
const PHONE = "996773440040";

// ЖРТНЫН ДАТАСЫ
// Өзүңөрдүн экзамен күнүн киргизгиле.
const JRT_DATE = "2027-05-20";


// HEADER
const header = document.getElementById("header");
const burger = document.getElementById("burger");
const mobile = document.getElementById("mobile");

window.addEventListener("scroll", () => {
  header.classList.toggle(
    "header-solid",
    window.scrollY > 40
  );

  document.getElementById("toTop")
    .classList.toggle("visible", window.scrollY > 450);
});


// MOBILE MENU
burger.addEventListener("click", () => {
  mobile.classList.toggle("hidden");
});

document.querySelectorAll(".mobile-menu a").forEach(link => {
  link.addEventListener("click", () => {
    mobile.classList.add("hidden");
  });
});


// ЖОГОРУ КАЙТУУ
document.getElementById("toTop").addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});


// ANIMATION
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in");
    }
  });
});

document.querySelectorAll(".reveal").forEach(element => {
  observer.observe(element);
});


// DARK MODE
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    themeToggle.textContent = "☀";
  } else {
    themeToggle.textContent = "☾";
  }
});


document.getElementById("langToggle").addEventListener("click", () => {

  currentLanguage = currentLanguage === "ru" ? "ky" : "ru";

  document.getElementById("langToggle").textContent =
    currentLanguage === "ru" ? "КЫР" : "РУС";

  document.documentElement.lang = currentLanguage;

  document.querySelectorAll(
    ".desktop-menu a, .header-buttons .yellow-btn, .hero .eyebrow, .hero h1, .section-title h2, .mobile-menu a"
  ).forEach(element => {

    if (currentLanguage === "ky") {

      const original = element.dataset.original ||
        element.textContent.trim();

      element.dataset.original = original;

      if (translations[original]) {
        element.textContent = translations[original];
      }

    } else {

      if (element.dataset.original) {
        element.textContent = element.dataset.original;
      }

    }

  });

});


// WHATSAPP ONLINE FORM
document.getElementById("signupForm").addEventListener("submit", function(e) {

  e.preventDefault();

  const name = this.elements.name.value.trim();
  const phone = this.elements.phone.value.trim();
  const grade = this.elements.grade.value.trim();
  const program = this.elements.program.value;

  if (!name || !phone || !grade || !program) {
    alert("Бардык талааларды толтуруңуз!");
    return;
  }

  const message =
`Здразствуйте!Хочу записаться на учебный центр GAMMA т.

Имя: ${name}
Телефон: ${phone}
Класс / возраст: ${grade}
Программа: ${program}

Можете обьяснить подробнее`;

  const url =
    "https://wa.me/" + PHONE +
    "?text=" + encodeURIComponent(message);

  window.open(url, "_blank");

});


// ЖРТ ТАЙМЕРИ
function updateCountdown() {

  const countdown = document.getElementById("countdown");

  const examDate = new Date(JRT_DATE + "T00:00:00");

  const today = new Date();

  const difference = examDate - today;

  const days = Math.ceil(
    difference / (1000 * 60 * 60 * 24)
  );

  if (days > 0) {
    countdown.textContent = days + " күн калды";
  } else if (days === 0) {
    countdown.textContent = "Бүгүн ЖРТ!";
  } else {
    countdown.textContent = "ЖРТ күнү өттү";
  }

}

updateCountdown();


// 10 СУРООЛУК МИНИ ЖРТ ТЕСТИ

const questions = [

  {
    question: "12 × 8 канча болот?",
    answers: ["86", "96", "108", "104"],
    correct: 1
  },

  {
    question: "200дүн 15% канча?",
    answers: ["15", "20", "30", "35"],
    correct: 2
  },

  {
    question: "3, 6, 9, 12, ... кийинки сан?",
    answers: ["13", "14", "15", "18"],
    correct: 2
  },

  {
    question: "x + 7 = 15 болсо, x канча?",
    answers: ["7", "8", "9", "22"],
    correct: 1
  },

  {
    question: "1/2 + 1/4 канча?",
    answers: ["1/4", "2/6", "3/4", "1"],
    correct: 2
  },

  {
    question: "Кыргызстандын борбору кайсы шаар?",
    answers: ["Ош", "Манас", "Бишкек", "Талас"],
    correct: 2
  },

  {
    question: "«Китеп» сөзү кайсы сөз түркүмү?",
    answers: ["Зат атооч", "Сын атооч", "Этиш", "Тактооч"],
    correct: 0
  },

  {
    question: "5² канча?",
    answers: ["10", "15", "20", "25"],
    correct: 3
  },

  {
    question: "Бир саатта канча мүнөт бар?",
    answers: ["15", "30", "60", "100"],
    correct: 2
  },

  {
    question: "1000 метр канча километр?",
    answers: ["0.1", "1", "10", "100"],
    correct: 1
  }

];

let questionIndex = 0;
let score = 0;
let selectedAnswer = null;

const questionElement =
  document.getElementById("quizQuestion");

const answersElement =
  document.getElementById("quizAnswers");

const startButton =
  document.getElementById("quizStart");

const nextButton =
  document.getElementById("quizNext");

const resultElement =
  document.getElementById("quizResult");


// ТЕСТТИ БАШТОО
startButton.addEventListener("click", () => {

  questionIndex = 0;
  score = 0;

  startButton.classList.add("hidden");
  resultElement.textContent = "";

  showQuestion();

});


// СУРООНУ КӨРСӨТҮҮ
function showQuestion() {

  selectedAnswer = null;

  const question = questions[questionIndex];

  questionElement.textContent =
    (questionIndex + 1) + "/10. " + question.question;

  answersElement.innerHTML = "";

  nextButton.classList.add("hidden");

  question.answers.forEach((answer, index) => {

    const button = document.createElement("button");

    button.className = "quiz-option";

    button.textContent = answer;

    button.type = "button";

    button.addEventListener("click", () => {

      selectedAnswer = index;

      document.querySelectorAll(".quiz-option")
        .forEach(btn => btn.classList.remove("selected"));

      button.classList.add("selected");

      nextButton.classList.remove("hidden");

    });

    answersElement.appendChild(button);

  });

}


// КИЙИНКИ СУРОО
nextButton.addEventListener("click", () => {

  if (selectedAnswer === null) {
    return;
  }

  if (
    selectedAnswer === questions[questionIndex].correct
  ) {
    score++;
  }

  questionIndex++;

  if (questionIndex < questions.length) {

    showQuestion();

  } else {

    finishQuiz();

  }

});


// ТЕСТТИН ЖЫЙЫНТЫГЫ
function finishQuiz() {

  questionElement.textContent =
    "Тест аяктады!";

  answersElement.innerHTML = "";

  nextButton.classList.add("hidden");

  resultElement.innerHTML =
    "Сиздин жыйынтыгыңыз: " +
    score + " / 10";

  startButton.textContent = "Кайра тапшыруу";

  startButton.classList.remove("hidden");

  const enrollButton = document.createElement("a");

  enrollButton.className = "yellow-btn";

  enrollButton.style.marginTop = "20px";

  enrollButton.style.display = "inline-block";

  enrollButton.textContent = "Курска жазылуу";

  const message =
    "Саламатсызбы! Мини ЖРТ тестин тапшырдым. " +
    "Жыйынтыгым: " + score + "/10. " +
    "Курска жазылгым келет.";

  enrollButton.href =
    "https://wa.me/" + PHONE +
    "?text=" + encodeURIComponent(message);

  enrollButton.target = "_blank";

  resultElement.appendChild(
    document.createElement("br")
  );

  resultElement.appendChild(enrollButton);

}