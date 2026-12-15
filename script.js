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
// 2. Scam Investigation Room Data & Functions
// -----------------------------------------
const caseTitles = [
    "Case 1 – Fake Delivery Message",
    "Case 2 – Fake Job Offer",
    "Case 3 – UPI Payment Scam",
    "Case 4 – Fake Bank Security Alert",
    "Case 5 – Official Library Return Reminder"
];

const caseChannels = [
    "Channel: SMS Alert",
    "Channel: Email Offer",
    "Channel: Marketplace Chat + UPI",
    "Channel: Security Email",
    "Channel: College Portal Email"
];

const caseBriefings = [
    "A student receives an SMS claiming a parcel cannot be delivered unless a small redelivery fee is paid through a web link.",
    "A job seeker receives an email promising a high-paying remote job with no interview, asking for an advance fee and ID documents.",
    "A seller on a classifieds site receives a UPI request from a buyer claiming they must enter their UPI PIN to receive payment.",
    "A customer receives an urgent alert warning that their bank account will be blocked in 30 minutes unless they verify details online.",
    "A college student receives an email reminder about returning a library book before the due date."
];

const caseSenders = [
    "From: +91-90000-11204 (Unknown Number)",
    "From: Aarav Mehta <careers@brightwork-hiring.example>",
    "From: Rohan Verma • +91-90000-33819",
    "From: Alert-Desk <security@northstarbank-verify.example>",
    "From: Central Library <notices@horizoncollege.example>"
];

const caseExhibits = [
    "SwiftBox Notice: Parcel #SB-4829 cannot be delivered due to an incomplete address. Pay Rs. 25 within 2 hours at http://swiftbox-pay.example/track or your parcel will be returned.",
    "Congratulations! You are selected for Remote Data Analyst (Salary: Rs. 55,000/month, No Interview). Pay a Rs. 1,200 refundable registration fee and reply with your Aadhaar number and bank passbook photo.",
    "Hi! I want to buy your study desk for Rs. 4,500. I just sent a UPI payment request to your app. Please tap Approve and enter your UPI PIN right now to receive Rs. 4,500 in your account.",
    "SECURITY WARNING: Unusual login detected on your NorthStar Bank account. Your account will be permanently blocked in 30 minutes unless you verify your password and OTP at http://northstar-secure-login.example.",
    "Hello Priya (Roll No. 24CS019), your borrowed book 'Computer Networks' is due in 2 days. No fee is required. Please return it at the library counter or renew it by logging into your regular student portal directly."
];

const caseClueTitles = [
    ["Unknown Sender", "Suspicious Link", "Urgent Deadline", "Small Fee Trap"],
    ["Unrealistic Salary", "Registration Fee", "Unverified Domain", "Sensitive ID Request"],
    ["UPI Collect Request", "UPI PIN Demand", "Rushed Pressure", "Unverified Stranger"],
    ["Lookalike Domain", "Account Block Threat", "Password & OTP Ask", "Generic Greeting"],
    ["Verified Sender Domain", "Personal Details", "No External Link", "Zero Money or OTP Ask"]
];

const caseClueDetails = [
    [
        "The SMS comes from a random 10-digit mobile number (+91-90000-11204) instead of an official courier sender ID.",
        "The link uses plain HTTP and an unfamiliar domain (swiftbox-pay.example) instead of the courier's real tracking site.",
        "A 2-hour threat is used to create panic so the victim pays without double-checking.",
        "Asking for a tiny Rs. 25 fee is a common trick to steal card details or UPI credentials on a fake checkout page."
    ],
    [
        "Offering Rs. 55,000/month with zero interview is unrealistic bait designed to excite job seekers.",
        "Genuine employers never ask candidates to pay a registration, kit, or training fee to get hired.",
        "The sender uses an unverified domain (brightwork-hiring.example) instead of a real, verifiable company website.",
        "Asking for an Aadhaar number and bank passbook copy over email exposes the victim to identity theft."
    ],
    [
        "The buyer sent a UPI 'Collect/Pay' request instead of sending money directly.",
        "A UPI PIN is ONLY needed to send money out of your account—it is never required to receive money.",
        "Pushing you to 'tap Approve right now' stops you from reading the app's warning that money will be debited.",
        "An unknown marketplace buyer insisting on a collect request instead of standard payment is a classic scam pattern."
    ],
    [
        "The domain northstarbank-verify.example and login URL northstar-secure-login.example are lookalike phishing addresses.",
        "Warning of permanent blocking in 30 minutes uses fear and urgency to force hasty mistakes.",
        "Legitimate banks never ask for your password or OTP through an email or SMS link.",
        "There is no customer name or account reference—mass phishing emails use generic greetings."
    ],
    [
        "The email comes from notices@horizoncollege.example, matching the institution's official domain.",
        "It addresses the recipient by exact name (Priya) and roll number (24CS019) with the specific book title.",
        "Instead of pushing an unfamiliar clickable link, it asks the student to visit their regular portal directly.",
        "It clearly states no fee is required and never asks for an OTP, password, or UPI PIN."
    ]
];

// 0 = Genuine, 1 = Suspicious, 2 = Definitely a Scam
const caseCorrectTypes = [2, 2, 2, 2, 0];
const caseTypeNames = ["Genuine", "Suspicious", "Definitely a Scam"];

const caseRiskSummaries = [
    "This is dangerous because clicking the fake delivery link and paying Rs. 25 can expose your card number, CVV, or UPI credentials to scammers.",
    "This is dangerous because paying an upfront fee loses your money immediately, and sharing Aadhaar or bank copies can lead to identity theft.",
    "This is dangerous because approving a UPI collect request with your PIN instantly transfers Rs. 4,500 out of your bank account to the scammer.",
    "This is dangerous because entering your password and OTP on a phishing page gives attackers full access to take over your bank account.",
    "This notice is safe and genuine: it uses an official sender domain, includes accurate personal context, avoids clickable trap links, and asks for no money or secrets."
];

const caseRealLifeActions = [
    "Do not click payment links in unexpected delivery texts. Always check your order status inside the official shopping or courier app.",
    "Reject any job offer that asks for money before hiring. Verify openings only on the official company career page.",
    "Decline unknown UPI collect requests immediately. Remember: receiving money never requires entering your UPI PIN.",
    "Close the alert and open your bank's official app or call the number on the back of your bank card. Never share passwords or OTPs.",
    "Verify the due date by opening your regular college portal yourself, and return or renew the book on time."
];

let currentCase = 0;
let investigatorScore = 0;
let correctDecisions = 0;
let totalCluesInspected = 0;
let caseCluesCount = 0;
let inspectedClues = [false, false, false, false];

function updateCaseFileStrip() {
    const pills = document.getElementsByClassName("case-pill-item");

    for (let i = 0; i < pills.length; i++) {
        if (i < currentCase) {
            pills[i].className = "case-file-pill case-pill-item done";
            pills[i].textContent = "Case 0" + (i + 1) + " ✓";
        } else if (i === currentCase) {
            pills[i].className = "case-file-pill case-pill-item active";
            pills[i].textContent = "Case 0" + (i + 1) + " (Active)";
        } else {
            pills[i].className = "case-file-pill case-pill-item";
            pills[i].textContent = "Case 0" + (i + 1);
        }
    }
}

function loadCase() {
    caseCluesCount = 0;
    inspectedClues = [false, false, false, false];

    document.getElementById("caseCounter").textContent = "Case " + (currentCase + 1) + " of " + caseTitles.length;
    document.getElementById("caseStepLabel").textContent = "Step 1: Case Briefing";
    document.getElementById("caseCluesBadge").textContent = "Clues Inspected: 0 / 4";
    document.getElementById("invScoreDisplay").textContent = "Score: " + investigatorScore + " pts";

    document.getElementById("caseNumberTag").textContent = "CASE FILE #0" + (currentCase + 1);
    document.getElementById("caseChannelTag").textContent = caseChannels[currentCase];
    document.getElementById("caseTitle").textContent = caseTitles[currentCase];
    document.getElementById("caseBriefingText").textContent = caseBriefings[currentCase];
    document.getElementById("caseSender").textContent = caseSenders[currentCase];
    document.getElementById("caseExhibitContent").textContent = caseExhibits[currentCase];

    document.getElementById("briefingActions").className = "briefing-actions";
    document.getElementById("evidencePanel").className = "investigation-stage hidden";
    document.getElementById("decisionPanel").className = "investigation-stage hidden";
    document.getElementById("reportPanel").className = "report-panel hidden";
    document.getElementById("clueWarning").className = "clue-warning hidden";
    document.getElementById("proceedDecisionRow").className = "action-row";

    // Reset all 4 evidence clue cards
    for (let i = 0; i < 4; i++) {
        document.getElementById("clueCard" + i).className = "evidence-card clue-card-btn";
        document.getElementById("clueTitle" + i).textContent = "Clue " + (i + 1) + ": " + caseClueTitles[currentCase][i];
        document.getElementById("clueStatus" + i).textContent = "Click to Inspect";
        document.getElementById("clueDetail" + i).textContent = "Click this card to analyze this piece of evidence.";
    }

    // Reset the 3 decision buttons
    const decisionBtns = document.getElementsByClassName("decision-btn");
    for (let j = 0; j < decisionBtns.length; j++) {
        decisionBtns[j].disabled = false;
        decisionBtns[j].className = "decision-btn";
    }

    updateCaseFileStrip();
}

function startInvestigation() {
    document.getElementById("briefingActions").className = "briefing-actions hidden";
    document.getElementById("evidencePanel").className = "investigation-stage";
    document.getElementById("caseStepLabel").textContent = "Step 2: Evidence Inspection";
}

function inspectClue(clueIndex) {
    if (inspectedClues[clueIndex] === false) {
        inspectedClues[clueIndex] = true;
        caseCluesCount = caseCluesCount + 1;
        totalCluesInspected = totalCluesInspected + 1;

        document.getElementById("clueCard" + clueIndex).className = "evidence-card clue-card-btn inspected";
        document.getElementById("clueStatus" + clueIndex).textContent = "Inspected ✓";
        document.getElementById("clueDetail" + clueIndex).textContent = caseClueDetails[currentCase][clueIndex];
        document.getElementById("caseCluesBadge").textContent = "Clues Inspected: " + caseCluesCount + " / 4";
        document.getElementById("clueWarning").className = "clue-warning hidden";
    }
}

function showDecisionStage() {
    const warningEl = document.getElementById("clueWarning");

    if (caseCluesCount === 0) {
        warningEl.textContent = "Inspect at least 1 evidence clue above before classifying this case.";
        warningEl.className = "clue-warning";
        return;
    }

    warningEl.className = "clue-warning hidden";
    document.getElementById("proceedDecisionRow").className = "action-row hidden";
    document.getElementById("decisionPanel").className = "investigation-stage";
    document.getElementById("caseStepLabel").textContent = "Step 3: Investigator Decision";
}

function submitDecision(chosenType) {
    const decisionBtns = document.getElementsByClassName("decision-btn");
    const correctType = caseCorrectTypes[currentCase];
    const verdictBanner = document.getElementById("reportVerdictBanner");
    const cluesList = document.getElementById("reportCluesList");
    const nextBtn = document.getElementById("nextCaseBtn");

    for (let i = 0; i < decisionBtns.length; i++) {
        decisionBtns[i].disabled = true;
    }

    let casePoints = 0;
    let bonusPoints = 0;

    if (caseCluesCount === 4) {
        bonusPoints = 10;
    }

    if (chosenType === correctType) {
        casePoints = 20 + bonusPoints;
        correctDecisions = correctDecisions + 1;
        decisionBtns[chosenType].className = "decision-btn correct";
        verdictBanner.className = "report-verdict correct";
        verdictBanner.innerHTML =
            "<strong>Correct Classification!</strong> The case is <strong>" + caseTypeNames[correctType] + "</strong>. " +
            "You earned <strong>+" + casePoints + " pts</strong> (20 for decision + " + bonusPoints + " evidence bonus).";
    } else {
        casePoints = bonusPoints;
        decisionBtns[chosenType].className = "decision-btn wrong";
        decisionBtns[correctType].className = "decision-btn correct";
        verdictBanner.className = "report-verdict wrong";
        verdictBanner.innerHTML =
            "<strong>Incorrect Classification.</strong> You chose <strong>" + caseTypeNames[chosenType] + "</strong>, " +
            "but the correct classification is <strong>" + caseTypeNames[correctType] + "</strong>. " +
            "Evidence bonus earned: <strong>+" + bonusPoints + " pts</strong>.";
    }

    investigatorScore = investigatorScore + casePoints;
    document.getElementById("invScoreDisplay").textContent = "Score: " + investigatorScore + " pts";
    document.getElementById("caseStepLabel").textContent = "Step 4: Investigation Report";

    document.getElementById("reportRiskText").textContent = caseRiskSummaries[currentCase];
    document.getElementById("reportActionText").textContent = caseRealLifeActions[currentCase];

    let cluesHtml = "";
    for (let k = 0; k < 4; k++) {
        cluesHtml = cluesHtml +
            "<li><strong>" + caseClueTitles[currentCase][k] + ":</strong> " +
            caseClueDetails[currentCase][k] + "</li>";
    }
    cluesList.innerHTML = cluesHtml;

    if (currentCase === caseTitles.length - 1) {
        nextBtn.textContent = "View Final Investigator Rank →";
    } else {
        nextBtn.textContent = "Next Case →";
    }

    document.getElementById("reportPanel").className = "report-panel";
}

function nextCase() {
    currentCase = currentCase + 1;

    if (currentCase < caseTitles.length) {
        loadCase();
    } else {
        document.getElementById("investigationBoard").className = "hidden";
        document.getElementById("investigationSummary").className = "summary-screen";

        document.getElementById("sumCases").textContent = caseTitles.length + " / " + caseTitles.length;
        document.getElementById("sumCorrect").textContent = correctDecisions + " / " + caseTitles.length;
        document.getElementById("sumPoints").textContent = investigatorScore + " / 150";
        document.getElementById("sumClues").textContent = totalCluesInspected + " / 20";

        const rankBadge = document.getElementById("finalRankBadge");
        const rankDesc = document.getElementById("finalRankDesc");

        if (investigatorScore >= 110) {
            rankBadge.textContent = "Cyber Expert";
            rankDesc.textContent = "Outstanding detective work! You inspected the clues thoroughly and accurately separated real notices from scams.";
        } else if (investigatorScore >= 60) {
            rankBadge.textContent = "Scam Detective";
            rankDesc.textContent = "Solid investigation skills! You spotted key fraud clues—inspecting every clue and double-checking domains will take you to Cyber Expert.";
        } else {
            rankBadge.textContent = "Cyber Rookie";
            rankDesc.textContent = "Good start! Review the investigation reports and try inspecting all four clues in each case to build sharper instincts.";
        }
    }
}

function restartInvestigation() {
    currentCase = 0;
    investigatorScore = 0;
    correctDecisions = 0;
    totalCluesInspected = 0;

    document.getElementById("investigationBoard").className = "";
    document.getElementById("investigationSummary").className = "summary-screen hidden";
    loadCase();
}

// -----------------------------------------
// 3. Scam Simulator Data & Functions (4 Scenarios)
// -----------------------------------------
const simTitles = [
    "Scenario 1: Fake Bank Account Alert (SMS)",
    "Scenario 2: Lottery Prize Winner (WhatsApp)",
    "Scenario 3: UPI Refund Request",
    "Scenario 4: Work-From-Home Job Offer (Email)"
];

const simMessages = [
    "URGENT: Your bank account will be blocked today due to pending KYC. Click here to update your PAN and OTP immediately: http://bank-kyc-help.example",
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
// 4. Message Checker Functions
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
// 5. Cyber IQ Challenge (Connected to Investigation Room)
// -----------------------------------------
const quizQuestions = [
    "1. An SMS warns that your parcel is held at a warehouse and asks for a Rs. 25 fee via an unfamiliar HTTP link within 2 hours. What is the safest action?",
    "2. Why is an unverified job email asking for a 'refundable registration fee' and Aadhaar copy before an interview considered risky?",
    "3. A buyer insists you approve a UPI collect request and enter your UPI PIN so you can receive Rs. 4,500. What actually happens if you enter your PIN?",
    "4. An email threatens that your bank account will be permanently blocked in 30 minutes unless you enter your password and OTP on a link. Which red flags appear here?",
    "5. If an unknown caller claims to be from customer support and asks for an OTP sent to your phone, what should you do?"
];

const quizOptions = [
    [
        "Pay the Rs. 25 quickly so the parcel is not returned",
        "Ignore the link and track your parcel inside the official shopping or courier app",
        "Reply to the unknown mobile number with your home address",
        "Enter your debit card CVV to confirm your identity"
    ],
    [
        "Real employers only collect hiring fees on weekends",
        "Legitimate employers do not charge applicants to get hired, and sharing ID copies risks identity theft",
        "Sending an Aadhaar copy early makes background checks faster and safer",
        "All remote jobs require an upfront security deposit"
    ],
    [
        "Your bank verifies your account and deposits Rs. 4,500",
        "The buyer's payment app sends you a reward bonus",
        "Money is deducted from your own bank account, because a UPI PIN only approves outgoing payments",
        "Nothing happens until you scan a QR code"
    ],
    [
        "Polite greeting and verified official domain",
        "False urgency/threats, a lookalike link, and asking for secret password/OTP credentials",
        "Helpful password tips and branch office timings",
        "Automatic bank balance protection"
    ],
    [
        "Read out the OTP if the caller sounds polite and professional",
        "Share only the first three digits of the OTP to verify",
        "Refuse and disconnect immediately, because banks and genuine support teams never ask for OTPs",
        "Forward the SMS to your friend to check if it is real"
    ]
];

const quizCorrectAnswers = [1, 1, 2, 1, 2];

const quizExplanations = [
    "Fake delivery scams use small fees and short deadlines to lure victims onto phishing pages. Always verify parcels inside the official app.",
    "Just like Case 2 showed, real companies never charge registration fees, and sharing Aadhaar or bank copies invites identity theft.",
    "As learned in Case 3, entering a UPI PIN always sends money out—you never enter a PIN to receive money.",
    "As seen in Case 4, attackers combine panic-inducing deadlines, lookalike domains, and requests for OTPs/passwords to steal accounts.",
    "An OTP authorizes transactions or logins on your account. Never share an OTP with anyone over phone, SMS, or chat."
];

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

    for (let i = 0; i < buttons.length; i++) {
        buttons[i].disabled = true;
    }

    if (selectedIndex === correctIndex) {
        quizScore = quizScore + 1;
        buttons[selectedIndex].className = "option-btn quiz-opt-btn correct";
        feedbackEl.className = "feedback-box correct";
        feedbackEl.innerHTML = "<strong>Correct!</strong> " + quizExplanations[currentQuiz];
    } else {
        buttons[selectedIndex].className = "option-btn quiz-opt-btn wrong";
        buttons[correctIndex].className = "option-btn quiz-opt-btn correct";
        feedbackEl.className = "feedback-box wrong";
        feedbackEl.innerHTML = "<strong>Incorrect.</strong> " + quizExplanations[currentQuiz];
    }

    scoreEl.textContent = "Score: " + quizScore;

    if (currentQuiz === quizQuestions.length - 1) {
        nextBtn.textContent = "See Cyber IQ Result →";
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
        const levelBadge = document.getElementById("quizLevelBadge");
        const finalScoreEl = document.getElementById("quizFinalScore");
        const finalRemarkEl = document.getElementById("quizFinalRemark");

        quizBox.className = "hidden";
        quizResult.className = "result-screen";
        finalScoreEl.textContent = "Your Score: " + quizScore + " / " + quizQuestions.length;

        if (quizScore === 5) {
            levelBadge.textContent = "Cyber Expert";
            finalRemarkEl.textContent = "Perfect score! You mastered every lesson from the Scam Investigation Room.";
        } else if (quizScore >= 3) {
            levelBadge.textContent = "Cyber Aware";
            finalRemarkEl.textContent = "Well done! You understood most investigation lessons. Review the missed clues and try again for 5/5.";
        } else {
            levelBadge.textContent = "Cyber Beginner";
            finalRemarkEl.textContent = "Keep learning! Revisit the Scam Investigation Room cases and Safety Tips, then retake the challenge.";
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
// 6. Initial Page Setup
// -----------------------------------------
loadCase();
loadScenario();
loadQuizQuestion();
