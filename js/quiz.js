// ==========================================
// ScamSense - Cyber Safety Quiz
// ==========================================

// Quiz data - 10 questions covering various cybersecurity topics
const quizData = [
    {
        question: 'What is phishing?',
        options: [
            { text: 'A type of fishing sport', isCorrect: false },
            { text: 'A scam where attackers send fraudulent messages to steal personal information', isCorrect: true },
            { text: 'A legitimate email from your bank', isCorrect: false },
            { text: 'A type of computer virus', isCorrect: false }
        ]
    },
    {
        question: 'What should you do if you receive an unexpected OTP?',
        options: [
            { text: 'Share it with the caller to verify your identity', isCorrect: false },
            { text: 'Ignore it and contact your bank through official channels', isCorrect: true },
            { text: 'Post it on social media for help', isCorrect: false },
            { text: 'Enter it on the website shown in the message', isCorrect: false }
        ]
    },
    {
        question: 'Which of the following is a safe UPI practice?',
        options: [
            { text: 'Sharing your UPI PIN with customer service', isCorrect: false },
            { text: 'Entering your UPI PIN only in your official UPI app', isCorrect: true },
            { text: 'Sharing your UPI PIN with friends for convenience', isCorrect: false },
            { text: 'Writing your UPI PIN on your phone', isCorrect: false }
        ]
    },
    {
        question: 'What is a common warning sign of a job scam?',
        options: [
            { text: 'The company offers a very high salary for entry-level work', isCorrect: true },
            { text: 'The job requires no interview process', isCorrect: false },
            { text: 'The employer sends a formal contract via email', isCorrect: false },
            { text: 'The job posting is on a reputable job site', isCorrect: false }
        ]
    },
    {
        question: 'What should you do if you receive a suspicious delivery notification?',
        options: [
            { text: 'Click the link and pay the re-delivery fee', isCorrect: false },
            { text: 'Ignore the message and check your order history', isCorrect: true },
            { text: 'Provide your address and phone number via the link', isCorrect: false },
            { text: 'Forward the message to all your contacts', isCorrect: false }
        ]
    },
    {
        question: 'Which of these URLs is most likely suspicious?',
        options: [
            { text: 'https://bank-name.com/secure-login', isCorrect: false },
            { text: 'https://bit.ly/2xyz123', isCorrect: true },
            { text: 'https://official-bank.com/security', isCorrect: false },
            { text: 'https://www.bank-name.in/security', isCorrect: false }
        ]
    },
    {
        question: 'What is social engineering?',
        options: [
            { text: 'Engineering social media platforms', isCorrect: false },
            { text: 'Manipulating people into giving up confidential information', isCorrect: true },
            { text: 'Creating fake social media profiles', isCorrect: false },
            { text: 'Hacking into social media accounts', isCorrect: false }
        ]
    },
    {
        question: 'How can you identify a suspicious email?',
        options: [
            { text: 'Check for urgent language about account suspension', isCorrect: true },
            { text: 'Look for personalized greetings from your bank', isCorrect: false },
            { text: 'Verify the sender\'s email address matches the organization', isCorrect: true },
            { text: 'Both A and C', isCorrect: true }
        ]
    },
    {
        question: 'What should you do if you accidentally click a suspicious link?',
        options: [
            { text: ' immediately enter your passwords to "secure" your account', isCorrect: false },
            { text: 'Disconnect from the internet and run a security scan', isCorrect: true },
            { text: 'Share the link with friends to see if it\'s safe', isCorrect: false },
            { text: 'Ignore it and continue using your device normally', isCorrect: false }
        ]
    },
    {
        question: 'Where should you report cybercrime in India?',
        options: [
            { text: 'Call 1800-11-2222', isCorrect: false },
            { text: 'Visit cybercrime.gov.in or call 1930', isCorrect: true },
            { text: 'Email the Prime Minister\'s office', isCorrect: false },
            { text: 'Post about it on social media', isCorrect: false }
        ]
    }
];

// Quiz state
let currentQuestion = 0;
let score = 0;

// Initialize quiz
function initQuiz() {
    renderQuestion();
    updateQuizProgress();
}

// Render current question
function renderQuestion() {
    const questionData = quizData[currentQuestion];
    const quizQuestion = document.getElementById('quizQuestion');
    const quizOptions = document.getElementById('quizOptions');
    const quizProgress = document.getElementById('quizProgress');
    const progressFill = document.querySelector('.quiz-progress .progress-fill');

    if (!quizQuestion || !quizOptions) return;

    // Clear previous options
    quizOptions.innerHTML = '';

    // Render question
    quizQuestion.textContent = questionData.question;

    // Render options
    questionData.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'quiz-option';
        optionDiv.innerHTML = `
            <input type="radio" name="quiz-option" value="${index}" id="quizOption${index}">
            <label for="quizOption${index}" class="option-text">
                ${option.text}
            </label>
        `;
        optionDiv.addEventListener('click', () => selectOption(index));
        quizOptions.appendChild(optionDiv);
    });

    // Update progress
    if (progressFill) {
        const progress = ((currentQuestion + 1) / quizData.length) * 100;
        progressFill.style.width = `${progress}%`;
    }

    updateQuizProgressText();
}

// Select answer option
function selectOption(selectedIndex) {
    const questionData = quizData[currentQuestion];
    const options = document.querySelectorAll('.quiz-option');

    // Remove selected class from all options
    options.forEach(el => el.classList.remove('selected'));

    // Add selected class to chosen option
    if (options[selectedIndex]) {
        options[selectedIndex].classList.add('selected');

        // Mark correct/incorrect
        if (selectedIndex === questionData.options.findIndex(o => o.isCorrect)) {
            options[selectedIndex].classList.add('correct');
        } else {
            options[selectedIndex].classList.add('incorrect');
        }

        // Update score
        if (selectedIndex === questionData.options.findIndex(o => o.isCorrect)) {
            score++;
        }
    }

    // Move to next question after a short delay
    setTimeout(() => {
        nextQuestion();
    }, 1500);
}

// Move to next question
function nextQuestion() {
    currentQuestion++;

    if (currentQuestion >= quizData.length) {
        showQuizResults();
    } else {
        renderQuestion();
    }
}

// Update progress text
function updateQuizProgressText() {
    const progressText = document.getElementById('quizProgressText');
    if (progressText) {
        progressText.textContent = `Question ${currentQuestion + 1}/${quizData.length}`;
    }
}

// Show quiz results
function showQuizResults() {
    const quizCard = document.querySelector('.quiz-card');
    const quizOptions = document.getElementById('quizOptions');
    const navQuiz = document.getElementById('navQuiz');
    const quizProgress = document.getElementById('quizProgress');

    if (!quizCard || !quizOptions || !navQuiz) return;

    // Hide quiz content
    quizCard.innerHTML = '';
    quizOptions.innerHTML = '';
    quizProgress.innerHTML = '';

    const percentage = (score / quizData.length) * 100;

    const resultsHTML = `
        <div class="final-score">
            <i class="fas fa-trophy" style="color: var(--accent-blue); font-size: 3rem; margin-bottom: 20px;"></i>
            <h2>Quiz Complete!</h2>
            <p>You scored <strong>${score}/${quizData.length}</strong> (${percentage}%)</p>
            <div class="score-details">
                ${percentage >= 80 ? '<p>Excellent! You have strong cybersecurity knowledge.</p>' : ''}
                ${percentage >= 50 && percentage < 80 ? '<p>Good job! You understand online safety basics.</p>' : ''}
                ${percentage < 50 ? '<p>Keep learning! Review cybersecurity fundamentals and try again.</p>' : ''}
            </div>
            <button class="btn btn-primary" onclick="restartQuiz()" style="width: 100%; padding: 15px; font-size: 1rem;">
                Retake Quiz
            </button>
        </div>
    `;

    quizCard.innerHTML = resultsHTML;
    navQuiz.innerHTML = '';
}

// Restart quiz
function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    renderQuestion();
    updateQuizProgress();
}

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', initQuiz);