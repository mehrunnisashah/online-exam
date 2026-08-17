// ==================== ExamPro - Online Examination System ====================

const examsData = [
    {
        id: 1,
        name: "HTML & CSS Basics",
        subject: "Web Development",
        duration: 10, // minutes
        difficulty: "Easy",
        image: "images/exam1.jpg",
        questions: [
            { q: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyper Transfer Markup Language", "Home Tool Markup Language"], answer: 0 },
            { q: "Which tag is used for the largest heading?", options: ["<heading>", "<h6>", "<h1>", "<head>"], answer: 2 },
            { q: "What does CSS stand for?", options: ["Computer Style Sheets", "Cascading Style Sheets", "Creative Style System", "Colorful Style Sheets"], answer: 1 },
            { q: "Which property changes text color in CSS?", options: ["text-color", "font-color", "color", "text-style"], answer: 2 },
            { q: "Which HTML tag is used to create a hyperlink?", options: ["<link>", "<a>", "<href>", "<url>"], answer: 1 },
            { q: "How do you add a background color in CSS?", options: ["bg-color:", "background-color:", "color-bg:", "bg:"], answer: 1 },
            { q: "Which tag is used for a line break?", options: ["<lb>", "<break>", "<br>", "<newline>"], answer: 2 },
            { q: "What is the correct HTML for adding an image?", options: ["<img href='pic.jpg'>", "<image src='pic.jpg'>", "<img src='pic.jpg'>", "<pic src='pic.jpg'>"], answer: 2 },
            { q: "Which CSS property controls font size?", options: ["text-size", "font-style", "font-size", "text-style"], answer: 2 },
            { q: "How do you select an element with id 'header' in CSS?", options: [".header", "#header", "header", "*header"], answer: 1 }
        ]
    },
    {
        id: 2,
        name: "JavaScript Fundamentals",
        subject: "Programming",
        duration: 12,
        difficulty: "Medium",
        image: "images/exam2.jpg",
        questions: [
            { q: "Which keyword declares a variable in modern JS?", options: ["var", "let", "both let and const", "int"], answer: 2 },
            { q: "What is the output of typeof null?", options: ["null", "undefined", "object", "number"], answer: 2 },
            { q: "Which method adds an element to the end of an array?", options: ["push()", "pop()", "shift()", "unshift()"], answer: 0 },
            { q: "How do you write an arrow function?", options: ["function => {}", "() => {}", "=> function()", "func -> {}"], answer: 1 },
            { q: "What does === check?", options: ["Only value", "Only type", "Value and type", "Reference"], answer: 2 },
            { q: "Which is NOT a JavaScript data type?", options: ["String", "Boolean", "Float", "Symbol"], answer: 2 },
            { q: "How do you convert a string to an integer?", options: ["parseInt()", "toInteger()", "Number.parse()", "str.toInt()"], answer: 0 },
            { q: "What is a closure in JavaScript?", options: ["A locked function", "Function with access to outer scope", "A CSS property", "An error type"], answer: 1 },
            { q: "Which event occurs when a user clicks an element?", options: ["onhover", "onchange", "onclick", "onmouse"], answer: 2 },
            { q: "What does JSON stand for?", options: ["JavaScript Object Notation", "Java Source Open Network", "JavaScript Oriented Notation", "Just Simple Object Notes"], answer: 0 }
        ]
    },
    {
        id: 3,
        name: "General Knowledge Quiz",
        subject: "General Knowledge",
        duration: 8,
        difficulty: "Easy",
        image: "images/exam3.jpg",
        questions: [
            { q: "What is the capital of France?", options: ["London", "Berlin", "Paris", "Madrid"], answer: 2 },
            { q: "How many continents are there?", options: ["5", "6", "7", "8"], answer: 2 },
            { q: "Which planet is known as the Red Planet?", options: ["Venus", "Mars", "Jupiter", "Saturn"], answer: 1 },
            { q: "Who painted the Mona Lisa?", options: ["Van Gogh", "Picasso", "Leonardo da Vinci", "Michelangelo"], answer: 2 },
            { q: "What is the largest ocean on Earth?", options: ["Atlantic", "Indian", "Arctic", "Pacific"], answer: 3 },
            { q: "How many days are in a leap year?", options: ["365", "366", "364", "367"], answer: 1 },
            { q: "What is the chemical symbol for gold?", options: ["Go", "Gd", "Au", "Ag"], answer: 2 },
            { q: "Which is the smallest prime number?", options: ["0", "1", "2", "3"], answer: 2 }
        ]
    },
    {
        id: 4,
        name: "Python Basics",
        subject: "Programming",
        duration: 10,
        difficulty: "Medium",
        image: "images/exam4.jpg",
        questions: [
            { q: "What is the correct file extension for Python?", options: [".pt", ".py", ".pyt", ".python"], answer: 1 },
            { q: "How do you start a comment in Python?", options: ["//", "/*", "#", "--"], answer: 2 },
            { q: "Which keyword is used to define a function?", options: ["func", "def", "function", "define"], answer: 1 },
            { q: "What does len() do?", options: ["Returns length", "Creates a list", "Sorts data", "Deletes item"], answer: 0 },
            { q: "Which is used for loops in Python?", options: ["for and while", "loop", "repeat", "foreach"], answer: 0 },
            { q: "How do you create a list?", options: ["list = {}", "list = []", "list = ()", "list = <>"], answer: 1 },
            { q: "What is the output of 3 ** 2?", options: ["6", "9", "5", "8"], answer: 1 },
            { q: "Which method removes the last item from a list?", options: ["remove()", "pop()", "delete()", "clear()"], answer: 1 },
            { q: "What is used to handle exceptions?", options: ["try/except", "catch/throw", "error/handle", "if/else"], answer: 0 },
            { q: "How do you import a module?", options: ["include math", "import math", "using math", "require math"], answer: 1 }
        ]
    }
];

// State
let currentExam = null;
let currentIndex = 0;
let userAnswers = [];
let timerInterval = null;
let timeLeft = 0;

// DOM Elements
const examGrid = document.getElementById('exam-grid');
const quizSection = document.getElementById('quiz-section');
const resultSection = document.getElementById('result-section');
const homeSection = document.getElementById('home');
const examsSection = document.getElementById('exams');
const aboutSection = document.getElementById('about');
const contactSection = document.getElementById('contact');

// ---------- Render Exam Cards ----------
function renderExams() {
    examGrid.innerHTML = '';
    examsData.forEach(exam => {
        const card = document.createElement('div');
        card.className = 'exam-card';
        card.innerHTML = `
            <img src="${exam.image}" alt="${exam.name}">
            <div class="exam-card-body">
                <h3>${exam.name}</h3>
                <div class="exam-meta">
                    <span>${exam.subject}</span>
                    <span>${exam.questions.length} Questions</span>
                    <span>${exam.duration} min</span>
                    <span class="difficulty ${exam.difficulty.toLowerCase()}">${exam.difficulty}</span>
                </div>
                <button class="btn btn-primary" onclick="startExam(${exam.id})">Start Exam</button>
            </div>
        `;
        examGrid.appendChild(card);
    });
}

// ---------- Start Exam ----------
function startExam(id) {
    currentExam = examsData.find(e => e.id === id);
    if (!currentExam) return;

    currentIndex = 0;
    userAnswers = new Array(currentExam.questions.length).fill(null);
    timeLeft = currentExam.duration * 60;

    // Hide other sections
    [homeSection, examsSection, aboutSection, contactSection, resultSection].forEach(s => s.classList.add('hidden'));
    quizSection.classList.remove('hidden');

    document.getElementById('quiz-title').textContent = currentExam.name;
    document.getElementById('quiz-meta').textContent = `${currentExam.subject} • ${currentExam.questions.length} Questions • ${currentExam.duration} minutes`;

    startTimer();
    renderQuestion();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ---------- Timer ----------
function startTimer() {
    clearInterval(timerInterval);
    updateTimerDisplay();

    timerInterval = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            submitExam();
        }
    }, 1000);
}

function updateTimerDisplay() {
    const mins = Math.floor(timeLeft / 60);
    const secs = timeLeft % 60;
    const el = document.getElementById('timer');
    el.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    if (timeLeft <= 60) el.classList.add('danger');
    else el.classList.remove('danger');
}

// Escape HTML so tags like <a>, <h1> show as text
function escapeHtml(text) {
    return String(text)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

// ---------- Render Question ----------
function renderQuestion() {
    const q = currentExam.questions[currentIndex];
    const total = currentExam.questions.length;
    const letters = ['A', 'B', 'C', 'D'];

    document.getElementById('progress-text').textContent = `Question ${currentIndex + 1} of ${total}`;
    document.getElementById('progress-fill').style.width = `${((currentIndex + 1) / total) * 100}%`;

    const card = document.getElementById('question-card');
    card.innerHTML = `
        <h3>${currentIndex + 1}. ${escapeHtml(q.q)}</h3>
        <div class="options">
            ${q.options.map((opt, i) => `
                <label class="option ${userAnswers[currentIndex] === i ? 'selected' : ''}" onclick="selectAnswer(${i})">
                    <input type="radio" name="answer" value="${i}" ${userAnswers[currentIndex] === i ? 'checked' : ''}>
                    <span class="letter">${letters[i]}</span>
                    <span class="text">${escapeHtml(opt)}</span>
                </label>
            `).join('')}
        </div>
    `;

    // Nav buttons
    document.getElementById('prev-btn').style.visibility = currentIndex === 0 ? 'hidden' : 'visible';
    const nextBtn = document.getElementById('next-btn');
    const submitBtn = document.getElementById('submit-btn');

    if (currentIndex === total - 1) {
        nextBtn.classList.add('hidden');
        submitBtn.classList.remove('hidden');
    } else {
        nextBtn.classList.remove('hidden');
        submitBtn.classList.add('hidden');
    }
}

function selectAnswer(index) {
    userAnswers[currentIndex] = index;
    renderQuestion();
}

// ---------- Navigation ----------
document.getElementById('prev-btn').addEventListener('click', () => {
    if (currentIndex > 0) {
        currentIndex--;
        renderQuestion();
    }
});

document.getElementById('next-btn').addEventListener('click', () => {
    if (currentIndex < currentExam.questions.length - 1) {
        currentIndex++;
        renderQuestion();
    }
});

document.getElementById('submit-btn').addEventListener('click', () => {
    if (confirm('Are you sure you want to submit the exam?')) {
        submitExam();
    }
});

// ---------- Submit & Result ----------
function submitExam() {
    clearInterval(timerInterval);

    let correct = 0;
    const review = [];

    currentExam.questions.forEach((q, i) => {
        const isCorrect = userAnswers[i] === q.answer;
        if (isCorrect) correct++;
        review.push({
            question: q.q,
            userAnswer: userAnswers[i] !== null ? q.options[userAnswers[i]] : 'Not Answered',
            correctAnswer: q.options[q.answer],
            isCorrect
        });
    });

    const total = currentExam.questions.length;
    const wrong = total - correct;
    const percent = Math.round((correct / total) * 100);

    // Show result
    quizSection.classList.add('hidden');
    resultSection.classList.remove('hidden');

    document.getElementById('score-percent').textContent = percent + '%';
    document.getElementById('score-correct').textContent = correct;
    document.getElementById('score-wrong').textContent = wrong;
    document.getElementById('score-total').textContent = total;

    // Circle gradient
    const circle = document.querySelector('.score-circle');
    circle.style.background = `conic-gradient(var(--primary) ${percent}%, var(--border) ${percent}%)`;

    // Icon & title
    const icon = document.getElementById('result-icon');
    const title = document.getElementById('result-title');
    if (percent >= 80) { icon.textContent = '🏆'; title.textContent = 'Excellent Work!'; }
    else if (percent >= 50) { icon.textContent = '👍'; title.textContent = 'Good Job!'; }
    else { icon.textContent = '📚'; title.textContent = 'Keep Practicing!'; }

    // Review
    const reviewEl = document.getElementById('answer-review');
    reviewEl.innerHTML = review.map((r, i) => `
        <div class="review-item">
            <div class="q">${i + 1}. ${escapeHtml(r.question)}</div>
            <div class="ans">
                Your answer: <span class="${r.isCorrect ? 'correct' : 'wrong'}">${escapeHtml(r.userAnswer)}</span>
                ${!r.isCorrect ? ` | Correct: <span class="correct">${escapeHtml(r.correctAnswer)}</span>` : ''}
            </div>
        </div>
    `).join('');

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ---------- Retake / Back ----------
document.getElementById('retake-btn').addEventListener('click', () => {
    if (currentExam) startExam(currentExam.id);
});

document.getElementById('back-exams-btn').addEventListener('click', () => {
    resultSection.classList.add('hidden');
    [homeSection, examsSection, aboutSection, contactSection].forEach(s => s.classList.remove('hidden'));
    window.scrollTo({ top: 0 });
});

// ---------- Navbar ----------
const navbar = document.getElementById('navbar');
const menuBtn = document.getElementById('menu-btn');
const navLinks = document.getElementById('nav-links');

window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
});

menuBtn.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Init
renderExams();
