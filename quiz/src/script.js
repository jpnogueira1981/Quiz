// Quiz do Milhão
// Desenvolvido por João Paulo
// GitHub: jpnogueira1981

const quizData = [
    {
        question: " Qual dos seguintes tipos de dados é usado para armazenar um valor booleano, ou seja, 'verdadeiro' ou 'falso'?",
        a: "Integer",
        b: "String",
        c: "Boolean",
        d: "Float",
        correct: "c"
    },
    {
        question: " A qual categoria de linguagem de programação JavaScript pertence, principalmente quando executada em um navegador?",
        a: "Linguagem de script do lado do servidor (server-side)",
        b: "Linguagem de consulta de banco de dados",
        c: "Linguagem de marcação",
        d: "Linguagem de script do lado do cliente (client-side)",
        correct: "d"
    },
    {
        question: " Em JavaScript, qual é a principal diferença entre `let` e `const` para declarar variáveis?",
        a: "`let` é para strings e `const` é para números",
        b: "`const` cria variáveis globais e `let` cria variáveis locais",
        c: "`const` permite reatribuição e `let` não",
        d: "`let` permite reatribuição e `const` não",
        correct: "d"
    },
    {
        question: " Qual linguagem de marcação é usada para estruturar o conteúdo de uma página web, como títulos, parágrafos e links?",
        a: "HTML",
        b: "JavaScript",
        c: "SQL",
        d: "CSS",
        correct: "a"
    },
    {
        question: "O que o comando `git clone` faz no controle de versão Git?",
        a: "Cria um novo arquivo no repositório local",
        b: "Copia um repositório remoto para a sua máquina local",
        c: "Deleta um repositório",
        d: "Envia as alterações para o repositório remoto",
        correct: "b"
    }
];

const quizContainer = document.getElementById('quiz');
const questionElement = document.getElementById('question');
const answerListElement = document.getElementById('answer-list');
const submitBtn = document.getElementById('submit-btn');
const nextBtn = document.getElementById('next-btn');
const resultsContainer = document.getElementById('results');
const scoreText = document.getElementById('score-text');
const gabaritoList = document.getElementById('gabarito-list');
const restartBtn = document.getElementById('restart-btn');

let currentQuestionIndex = 0;
let score = 0;
let answered = false;

function showQuestion() {
    answered = false;
    const currentQuestion = quizData[currentQuestionIndex];
    questionElement.textContent = `Pergunta ${currentQuestionIndex + 1}: ${currentQuestion.question}`;
    answerListElement.innerHTML = '';
    submitBtn.classList.remove('hidden');
    nextBtn.classList.add('hidden');

    const options = ['a', 'b', 'c', 'd'];
    options.forEach(optionKey => {
        const li = document.createElement('li');
        li.textContent = `${optionKey.toUpperCase()}) ${currentQuestion[optionKey]}`;
        li.dataset.option = optionKey;
        li.addEventListener('click', () => selectAnswer(li));
        answerListElement.appendChild(li);
    });
}

function selectAnswer(li) {
    if (answered) return;
    const allOptions = answerListElement.querySelectorAll('li');
    allOptions.forEach(item => item.classList.remove('selected'));
    li.classList.add('selected');
}

function checkAnswer() {
    if (answered) return;
    const selectedLi = answerListElement.querySelector('li.selected');
    
    if (!selectedLi) {
        alert('Por favor, selecione uma resposta.');
        return;
    }

    answered = true;
    const allOptions = answerListElement.querySelectorAll('li');
    const selectedAnswerKey = selectedLi.dataset.option;
    const currentQuestion = quizData[currentQuestionIndex];

    if (selectedAnswerKey === currentQuestion.correct) {
        score++;
        selectedLi.classList.add('correct');
    } else {
        selectedLi.classList.add('incorrect');
        allOptions.forEach(li => {
            if (li.dataset.option === currentQuestion.correct) {
                li.classList.add('correct');
            }
        });
    }

    allOptions.forEach(li => li.style.pointerEvents = 'none');
    submitBtn.classList.add('hidden');
    nextBtn.classList.remove('hidden');
}

function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizData.length) {
        showQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    quizContainer.classList.add('hidden');
    resultsContainer.classList.remove('hidden');
    scoreText.textContent = `Você acertou ${score} de ${quizData.length} perguntas.`;
    
    gabaritoList.innerHTML = '';
    quizData.forEach((q, index) => {
        const correctText = q[q.correct];
        const li = document.createElement('li');
        li.textContent = `Pergunta ${index + 1}: ${q.question} - Resposta Correta: ${q.correct.toUpperCase()}) ${correctText}`;
        gabaritoList.appendChild(li);
    });
}

function restartQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    resultsContainer.classList.add('hidden');
    quizContainer.classList.remove('hidden');
    showQuestion();
}

submitBtn.addEventListener('click', checkAnswer);
nextBtn.addEventListener('click', nextQuestion);
restartBtn.addEventListener('click', restartQuiz);

showQuestion();