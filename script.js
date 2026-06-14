class Questions {
    constructor(Q, A1, A2, A3, A4) {
        this.Q  = Q;
        this.A1 = A1;
        this.A2 = A2;
        this.A3 = A3;
        this.A4 = A4;
    }
}

let next              = document.getElementById("next");
let back              = document.getElementById("back");
let quntainer_to_start = document.getElementById("container_to_start");
let quntainer         = document.getElementById("container");
let question          = document.getElementById("question");
let answer1           = document.getElementById("answer1");
let answer2           = document.getElementById("answer2");
let answer3           = document.getElementById("answer3");
let answer4           = document.getElementById("answer4");
let start             = document.getElementById("start");
let check1            = document.getElementById("radioDefault1");
let check2            = document.getElementById("radioDefault2");
let check3            = document.getElementById("radioDefault3");
let check4            = document.getElementById("radioDefault4");
let submit            = document.getElementById("submit");
let timer_count       = document.getElementById("timer_count");
let timer_display     = document.getElementById("timer_display");
let quiz_progress     = document.getElementById("quiz_progress");

let i = 0;
let count = 0;
let interval = null;
let timeLeft = 60; 
let isSubmitted = false; 

let check_box = [check1, check2, check3, check4];

let array_of_question = [
    new Questions("How many days are there in a week?", "5 Days", "6 Days", "7 Days", "8 Days"),
    new Questions("Which of these is a winter month in Egypt?", "July", "August", "January", "September"),
    new Questions("What is the capital city of Egypt?", "Alexandria", "Cairo", "Giza", "Luxor"),
    new Questions("Which color is NOT in the Egyptian flag?", "Red", "Black", "Blue", "White"),
    new Questions("How many seasons are there in a year?", "Two", "Three", "Four", "Five")
];

let correct_answer     = [2, 2, 1, 2, 2];
let answers_of_student = new Array(array_of_question.length).fill(null);

function loadQuestion() {
    question.textContent = array_of_question[i].Q;
    answer1.textContent  = array_of_question[i].A1;
    answer2.textContent  = array_of_question[i].A2;
    answer3.textContent  = array_of_question[i].A3;
    answer4.textContent  = array_of_question[i].A4;

    if(quiz_progress) {
        quiz_progress.textContent = `Question ${i + 1} of ${array_of_question.length}`;
    }

    check_box.forEach((elm, indx) => {
        elm.checked = (answers_of_student[i] === indx);
    });

    back.style.visibility = i === 0 ? "hidden" : "visible";
    next.style.display   = i === array_of_question.length - 1 ? "none" : "inline-block";
    submit.style.display = i === array_of_question.length - 1 ? "inline-block" : "none";
}

function startGlobalTimer() {
    clearInterval(interval);
    timer_count.textContent = timeLeft;
    timer_display.classList.remove("danger");

    interval = setInterval(() => {
        timeLeft--;
        timer_count.textContent = timeLeft;

        if (timeLeft <= 10) {
            timer_display.classList.add("danger");
        }
        
        if (timeLeft <= 0) {
            clearInterval(interval);
            submitExam();
        }
    }, 1000);
}

function submitExam() {

    if (isSubmitted) return; 
    
    isSubmitted = true; 
    clearInterval(interval);
    
    
    count = 0; 
    answers_of_student.forEach((elm, indx) => {
        if (elm === correct_answer[indx]) count++;
    });
    
    let score = (count / array_of_question.length) * 100;
    alert(`Time is up or Exam Submitted!\nYour score: ${score}%`);
    console.log(score);

  
    submit.disabled = true;
    next.disabled = true;
    back.disabled = true;
    check_box.forEach(elm => elm.disabled = true);
}

// ── events ───────────────────────────────────────────────
start.addEventListener("click", () => {
    quntainer.style.display       = "block";
    quntainer_to_start.style.display = "none";
    loadQuestion();
    startGlobalTimer();
});

document.querySelectorAll('.option-item').forEach((item, index) => {
    item.addEventListener('click', () => {

        if (isSubmitted) return;

        let radio = item.querySelector('.form-check-input');
        radio.checked = true;
        answers_of_student[i] = index; 
    });
});

next.addEventListener("click", () => {
    if (i < array_of_question.length - 1) {
        i++;
        loadQuestion(); 
    }
});

back.addEventListener("click", () => {
    if (i > 0) {
        i--;
        loadQuestion(); 
    }
});

submit.addEventListener("click", submitExam);