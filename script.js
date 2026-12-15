// =========================================
// ScamSense - Beginner-Friendly JavaScript
// =========================================

// -----------------------------------------
// 1. Mobile Navigation Functions
// -----------------------------------------
function toggleMenu() {
    const navList = document.querySelector("#navLinks");

    if (navList.className === "nav-links") {
        navList.className = "nav-links show";
    } else {
        navList.className = "nav-links";
    }
}

function closeMenu() {
    const navList = document.querySelector("#navLinks");
    navList.className = "nav-links";
}

// -----------------------------------------
// 2. Scam Simulator Data & Functions (4 Scenarios)
// -----------------------------------------
const simTitles = [
    "Scenario 1: Fake Bank Account Alert (SMS)",
    "Scenario 2: Lottery Prize Winner (WhatsApp)",
    "Scenario 3: UPI Refund Request",
    "Scenario 4: Work-From-Home Job Offer (Email)"
];

const simMessages = [
    "URGENT: Your bank account will be blocked today due to pending KYC. Click here to update your PAN and OTP immediately: http://bank-kyc-help.xyz",
    "Congratulations! Your mobile number has won a Rs. 50,000 cash prize! Pay a small Rs. 499 processing fee to claim your reward now.",
    "Hi, I accidentally sent Rs. 2,000 to your UPI ID. Please approve the collect request I just sent and enter your UPI PIN to return the money.",
    "Hello! You are selected for a part-time data entry job paying Rs. 40,000/month. Pay a Rs. 1,500 registration fee today to receive your laptop and ID card."
];

const simOptions = [
    [
        "Click the link and enter your OTP quickly so the account stays active",
        "Ignore the link and check directly inside your official bank app or branch",
        "Reply to the SMS with your account number and ask for help"
    ],
    [
        "Delete and block the message because genuine lotteries do not ask for fees",
        "Send Rs. 499 immediately so you do not lose the prize",
        "Share your bank passbook photo to prove your identity"
    ],
    [
        "Enter your UPI PIN to approve the collect request",
        "Decline the collect request, because entering a PIN always sends money",
        "Send Rs. 2,000 back before checking your actual bank balance"
    ],
    [
        "Pay the Rs. 1,500 fee using a credit card",
        "Send your Aadhaar and bank details to reserve the job seat",
        "Reject the offer, because real employers do not charge registration fees"
    ]
];

const simCorrectAnswers = [1, 0, 1, 2];

const simExplanations = [
    "Banks never ask for KYC updates, passwords, or OTPs through random SMS links. Always verify inside your official banking app.",
    "You cannot win a lottery you never entered. Asking for an upfront 'processing fee' is a classic advance-fee scam.",
    "A UPI PIN is only required to SEND money, never to receive money. Approving a collect request deducts money from your account.",
    "Legitimate companies never ask candidates to pay a registration or training fee to get hired."
];

let currentScenario = 0;
let simScore = 0;

function loadScenario() {
    const progressEl = document.getElementById("simProgress");
    const scoreEl = document.getElementById("simScoreDisplay");
    const titleEl = document.getElementById("simTitle");
    const messageEl = document.getElementById("simMessage");
    const feedbackEl = document.getElementById("simFeedback");
    const nextBtn = document.getElementById("nextSimBtn");
    const buttons = document.getElementsByClassName("sim-opt-btn");

    progressEl.textContent = "Scenario " + (currentScenario + 1) + " of " + simTitles.length;
    scoreEl.textContent = "Score: " + simScore;
    titleEl.textContent = simTitles[currentScenario];
    messageEl.textContent = simMessages[currentScenario];

    for (let i = 0; i < buttons.length; i++) {
        buttons[i].textContent = simOptions[currentScenario][i];
        buttons[i].disabled = false;
        buttons[i].className = "option-btn sim-opt-btn";
    }

    feedbackEl.className = "feedback-box";
    feedbackEl.textContent = "";
    nextBtn.className = "btn btn-primary hidden";
}

function checkScenario(selectedIndex) {
    const buttons = document.getElementsByClassName("sim-opt-btn");
    const feedbackEl = document.getElementById("simFeedback");
    const scoreEl = document.getElementById("simScoreDisplay");
    const nextBtn = document.getElementById("nextSimBtn");
    const correctIndex = simCorrectAnswers[currentScenario];

    // Disable all buttons after the user chooses an answer
    for (let i = 0; i < buttons.length; i++) {
        buttons[i].disabled = true;
    }

    if (selectedIndex === correctIndex) {
        simScore = simScore + 1;
        buttons[selectedIndex].className = "option-btn sim-opt-btn correct";
        feedbackEl.className = "feedback-box correct";
        feedbackEl.innerHTML = "<strong>Correct!</strong> " + simExplanations[currentScenario];
    } else {
        buttons[selectedIndex].className = "option-btn sim-opt-btn wrong";
        buttons[correctIndex].className = "option-btn sim-opt-btn correct";
        feedbackEl.className = "feedback-box wrong";
        feedbackEl.innerHTML = "<strong>Incorrect.</strong> " + simExplanations[currentScenario];
    }

    scoreEl.textContent = "Score: " + simScore;

    if (currentScenario === simTitles.length - 1) {
        nextBtn.textContent = "View Final Score →";
    } else {
        nextBtn.textContent = "Next Scenario →";
    }
    nextBtn.className = "btn btn-primary";
}

function nextScenario() {
    currentScenario = currentScenario + 1;

    if (currentScenario < simTitles.length) {
        loadScenario();
    } else {
        const simBox = document.getElementById("simBox");
        const simResult = document.getElementById("simResult");
        const finalScoreEl = document.getElementById("simFinalScore");
        const finalRemarkEl = document.getElementById("simFinalRemark");

        simBox.className = "hidden";
        simResult.className = "result-screen";
        finalScoreEl.textContent = "Final Score: " + simScore + " / " + simTitles.length;

        if (simScore === 4) {
            finalRemarkEl.textContent = "Excellent! You spotted every scam safely.";
        } else if (simScore >= 2) {
            finalRemarkEl.textContent = "Good effort! Review the explanations to sharpen your awareness.";
        } else {
            finalRemarkEl.textContent = "Keep practicing! Read the Safety Tips section below to learn the red flags.";
        }
    }
}

function restartSimulator() {
    currentScenario = 0;
    simScore = 0;

    document.getElementById("simBox").className = "";
    document.getElementById("simResult").className = "result-screen hidden";
    loadScenario();
}

// -----------------------------------------
// 3. Message Checker Functions
// -----------------------------------------
function analyzeMessage() {
    const inputBox = document.getElementById("messageInput");
    const resultBox = document.getElementById("checkerResult");
    const message = inputBox.value.trim();

    if (message === "") {
        resultBox.className = "checker-result warning";
        resultBox.innerHTML =
            "<h4>No Message Entered</h4>" +
            "<p>Please paste or type a message in the box above before clicking Analyze.</p>";
        return;
    }

    const lowerMessage = message.toLowerCase();
    const suspiciousWords = ["otp", "pin", "urgent", "won", "prize", "click here", "password", "blocked"];
    let foundWords = "";
    let matchCount = 0;

    // Check each keyword using basic includes()
    for (let i = 0; i < suspiciousWords.length; i++) {
        if (lowerMessage.includes(suspiciousWords[i])) {
            if (matchCount === 0) {
                foundWords = suspiciousWords[i];
            } else {
                foundWords = foundWords + ", " + suspiciousWords[i];
            }
            matchCount = matchCount + 1;
        }
    }

    if (matchCount === 0) {
        resultBox.className = "checker-result safe";
        resultBox.innerHTML =
            "<h4>No Common Scam Keywords Detected</h4>" +
            "<p>None of the checked trigger words were found. Still, always verify unknown senders because real scams can use different wording.</p>";
    } else if (matchCount <= 2) {
        resultBox.className = "checker-result warning";
        resultBox.innerHTML =
            "<h4>Medium Warning: " + matchCount + " Suspicious Indicator(s) Found</h4>" +
            "<p><strong>Detected words:</strong> " + foundWords + "</p>" +
            "<p>Stay cautious! Do not share sensitive details or open links until you verify the sender officially.</p>";
    } else {
        resultBox.className = "checker-result danger";
        resultBox.innerHTML =
            "<h4>High Warning: " + matchCount + " Suspicious Indicators Found</h4>" +
            "<p><strong>Detected words:</strong> " + foundWords + "</p>" +
            "<p>This message shows multiple common scam signs. Avoid clicking links, replying, or sharing OTPs and PINs.</p>";
    }
}

function clearMessage() {
    const inputBox = document.getElementById("messageInput");
    const resultBox = document.getElementById("checkerResult");

    inputBox.value = "";
    resultBox.className = "checker-result hidden";
    resultBox.innerHTML = "";
}

// -----------------------------------------
// 4. Cyber Safety Quiz Data & Functions (5 Questions)
// -----------------------------------------
const quizQuestions = [
    "1. Which of the following should you NEVER share with anyone, even if they claim to be bank staff?",
    "2. What happens when you scan a UPI QR code and enter your PIN?",
    "3. A message says 'URGENT: Your account is blocked, click here now.' What tactic is the scammer using?",
    "4. Which of these is a major red flag in a job offer email?",
    "5. How can you stay safest when shopping on an unfamiliar website offering huge discounts?"
];

const quizOptions = [
    [
        "Your bank's public customer care phone number",
        "Your OTP and ATM/UPI PIN",
        "Your first name",
        "The name of your city"
    ],
    [
        "You receive cashback automatically",
        "Your phone verifies your identity for free",
        "Money is sent out of your bank account",
        "Your bank balance increases"
    ],
    [
        "Creating false urgency and panic so you act without thinking",
        "Offering a secure password update",
        "Helping you save mobile data",
        "Giving you official banking support"
    ],
    [
        "They schedule a normal video or in-person interview",
        "They have an official company website",
        "They ask you to pay a 'registration' or 'training' fee upfront",
        "They ask for your updated resume"
    ],
    [
        "Pay immediately using a direct UPI transfer to a personal number",
        "Verify the website URL, reviews, and stick to trusted platforms",
        "Share your card PIN to unlock an extra discount",
        "Download an unknown APK file sent on WhatsApp"
    ]
];

const quizCorrectAnswers = [1, 2, 0, 2, 1];

let currentQuiz = 0;
let quizScore = 0;

function loadQuizQuestion() {
    const progressEl = document.getElementById("quizProgress");
    const scoreEl = document.getElementById("quizScoreDisplay");
    const questionEl = document.getElementById("quizQuestion");
    const feedbackEl = document.getElementById("quizFeedback");
    const nextBtn = document.getElementById("nextQuizBtn");
    const buttons = document.getElementsByClassName("quiz-opt-btn");

    progressEl.textContent = "Question " + (currentQuiz + 1) + " of " + quizQuestions.length;
    scoreEl.textContent = "Score: " + quizScore;
    questionEl.textContent = quizQuestions[currentQuiz];

    for (let i = 0; i < buttons.length; i++) {
        buttons[i].textContent = quizOptions[currentQuiz][i];
        buttons[i].disabled = false;
        buttons[i].className = "option-btn quiz-opt-btn";
    }

    feedbackEl.className = "feedback-box";
    feedbackEl.textContent = "";
    nextBtn.className = "btn btn-primary hidden";
}

function checkQuizAnswer(selectedIndex) {
    const buttons = document.getElementsByClassName("quiz-opt-btn");
    const feedbackEl = document.getElementById("quizFeedback");
    const scoreEl = document.getElementById("quizScoreDisplay");
    const nextBtn = document.getElementById("nextQuizBtn");
    const correctIndex = quizCorrectAnswers[currentQuiz];

    // Disable all 4 buttons after one option is selected
    for (let i = 0; i < buttons.length; i++) {
        buttons[i].disabled = true;
    }

    if (selectedIndex === correctIndex) {
        quizScore = quizScore + 1;
        buttons[selectedIndex].className = "option-btn quiz-opt-btn correct";
        feedbackEl.className = "feedback-box correct";
        feedbackEl.textContent = "Correct! Great cyber awareness.";
    } else {
        buttons[selectedIndex].className = "option-btn quiz-opt-btn wrong";
        buttons[correctIndex].className = "option-btn quiz-opt-btn correct";
        feedbackEl.className = "feedback-box wrong";
        feedbackEl.textContent = "Incorrect. The correct answer is highlighted in green.";
    }

    scoreEl.textContent = "Score: " + quizScore;

    if (currentQuiz === quizQuestions.length - 1) {
        nextBtn.textContent = "See Quiz Result →";
    } else {
        nextBtn.textContent = "Next Question →";
    }
    nextBtn.className = "btn btn-primary";
}

function nextQuizQuestion() {
    currentQuiz = currentQuiz + 1;

    if (currentQuiz < quizQuestions.length) {
        loadQuizQuestion();
    } else {
        const quizBox = document.getElementById("quizBox");
        const quizResult = document.getElementById("quizResult");
        const finalScoreEl = document.getElementById("quizFinalScore");
        const finalRemarkEl = document.getElementById("quizFinalRemark");

        quizBox.className = "hidden";
        quizResult.className = "result-screen";
        finalScoreEl.textContent = "Your Score: " + quizScore + " / " + quizQuestions.length;

        if (quizScore === 5) {
            finalRemarkEl.textContent = "Outstanding! You have strong digital scam awareness.";
        } else if (quizScore >= 3) {
            finalRemarkEl.textContent = "Well done! You know most of the key safety rules.";
        } else {
            finalRemarkEl.textContent = "Good start! Review the Safety Tips section and try the quiz again.";
        }
    }
}

function restartQuiz() {
    currentQuiz = 0;
    quizScore = 0;

    document.getElementById("quizBox").className = "";
    document.getElementById("quizResult").className = "result-screen hidden";
    loadQuizQuestion();
}

// -----------------------------------------
// 5. Initial Page Setup
// -----------------------------------------
loadScenario();
loadQuizQuestion();
