// ==========================================
// ScamSense - Interactive Scam Simulator
// ==========================================

// Scenarios data - 8 realistic scam scenarios
const scamScenarios = [
    {
        id: 1,
        title: 'Fake Bank KYC Update',
        sender: 'Bank Security Team',
        message: 'You have received a message saying your bank account will be blocked unless you update your KYC immediately through a provided link. Click here to update now: [SHORT LINK]',
        suspiciousIndicators: [
            'Urgent language about account blocking',
            'Request to update KYC via link',
            'Suspicious shortened link',
            'Pressure to act immediately'
        ],
        options: [
            {
                text: 'Click the link immediately',
                isSafe: false,
                explanation: 'This is dangerous! The link could lead to a fake website designed to steal your banking credentials. Always verify KYC updates through your bank\'s official website or by calling their customer service.',
                safetyTip: 'Always access your bank\'s website directly by typing the URL yourself, never through links in messages.'
            },
            {
                text: 'Share my OTP to verify',
                isSafe: false,
                explanation: 'NEVER share your OTP with anyone! Sharing your One-Time Password gives scammers full access to your account. Banks never ask for OTPs via message or call.',
                safetyTip: 'Memorize that banks will never ask for your OTP, PIN, or password through any communication channel.'
            },
            {
                text: 'Ignore the link and verify through the bank\'s official channel',
                isSafe: true,
                explanation: 'Excellent choice! This is the safest approach. Contact your bank directly through their official website, mobile app, or customer service number to verify if the KYC update is legitimate.',
                safetyTip: 'Save your bank\'s official customer service number in your phone for quick verification.'
            },
            {
                text: 'Forward the message to friends',
                isSafe: false,
                explanation: 'While sharing can raise awareness, the message itself may contain malicious links that could harm your friends\' devices. It\'s better to educate them directly about the risks.',
                safetyTip: 'Share knowledge about scam risks, not the suspicious messages themselves.'
            }
        ]
    },
    {
        id: 2,
        title: 'Fake UPI Payment Request',
        sender: 'UPI Support',
        message: 'Your UPI payment of ₹5,000 is pending. To complete the transaction, click the link and enter your UPI PIN. Your account will be credited immediately.',
        suspiciousIndicators: [
            'Unexpected UPI payment request',
            'Request to enter UPI PIN',
            'Link to complete transaction',
            'Promise of immediate credit'
        ],
        options: [
            {
                text: 'Click the link and enter UPI PIN',
                isSafe: false,
                explanation: 'DANGEROUS! Entering your UPI PIN on an unknown link gives scammers direct access to your bank account. UPI PIN should only be entered in your official UPI app.',
                safetyTip: 'Your UPI PIN is the key to your bank account. Never enter it anywhere except your official UPI app.'
            },
            {
                text: 'Share my OTP to verify the payment',
                isSafe: false,
                explanation: 'Sharing OTP for UPI payment verification is a common scam. Fraudsters use OTPs to authorize unauthorized transactions from your account.',
                safetyTip: 'Never share OTPs. Legitimate UPI transactions never require OTP sharing.'
            },
            {
                text: 'Ignore the link and check your UPI app directly',
                isSafe: true,
                explanation: 'Smart move! Open your official UPI app to check if there\'s a genuine pending transaction. Most fake payment requests are scams.',
                safetyTip: 'Regularly check your UPI app\'s transaction history for any unauthorized activity.'
            },
            {
                text: 'Call the number provided in the message',
                isSafe: false,
                explanation: 'The number connects you to scammers who will pose as bank representatives and trick you into sharing financial information.',
                safetyTip: 'Only call numbers from your bank\'s official website or the back of your debit/credit card.'
            }
        ]
    },
    {
        id: 3,
        title: 'OTP-Sharing Fraud',
        sender: 'Unknown Sender',
        message: 'Congratulations! You have won ₹1,00,000 in a lucky draw. To claim your prize, share the OTP sent to your phone and provide your bank details. Limited time offer!',
        suspiciousIndicators: [
            'Unexpected lottery/winnings notification',
            'Request to share OTP',
            'Request for bank details',
            'Urgency with "limited time offer"',
            'Too good to be true'
        ],
        options: [
            {
                text: 'Share the OTP and provide bank details',
                isSafe: false,
                explanation: 'This is a classic OTP fraud scam! Sharing OTP gives scammers full access to your bank account. Legitimate lotteries never ask for OTPs.',
                safetyTip: 'If you didn\'t enter a lottery, it\'s definitely a scam. Never share OTPs for any prize claim.'
            },
            {
                text: 'Call the number to claim the prize',
                isSafe: false,
                explanation: 'The number will connect you to scammers who will ask for more personal information and money to "process" your winnings.',
                safetyTip: 'Legitimate prize winnings are communicated through official channels without requiring OTP or payment.'
            },
            {
                text: 'Ignore the message and report it as spam',
                isSafe: true,
                explanation: 'Best action! Ignoring and reporting the message prevents scammers from targeting you again and helps platforms improve their filters.',
                safetyTip: 'Report suspicious messages as spam/junk to help protect others from similar scams.'
            },
            {
                text: 'Share the message on social media to get help',
                isSafe: false,
                explanation: 'Sharing the message can expose your phone number and potentially give scammers more information about you.',
                safetyTip: 'Never share screenshots of messages containing your phone number on public platforms.'
            }
        ]
    },
    {
        id: 4,
        title: 'Fake Job Offer',
        sender: 'HR Department',
        message: 'Congratulations! We selected you for the position. To proceed, pay the "verification fee" of ₹2,000 via this link. Your first month salary will be ₹80,000.',
        suspiciousIndicators: [
            'Job offer requiring payment',
            'High salary for entry-level position',
            'Request for verification fee',
            'Pressure to pay immediately',
            'Unsolicited job offer'
        ],
        options: [
            {
                text: 'Pay the verification fee immediately',
                isSafe: false,
                explanation: 'RED FLAG! Legitimate employers never ask candidates to pay fees for verification, training, or equipment. This is a employment scam.',
                safetyTip: 'Real job offers come from established companies with official hiring processes. No legitimate employer asks for money.'
            },
            {
                text: 'Share your bank details for "salary setup"',
                isSafe: false,
                explanation: 'Sharing bank details with unverified parties can lead to unauthorized transactions and identity theft.',
                safetyTip: 'Only share banking information through secure, official HR portals after joining the company.'
            },
            {
                text: 'Research the company and verify the offer',
                isSafe: true,
                explanation: 'Excellent! Verify the company\'s existence, check official reviews, and contact them through official channels to confirm the job offer.',
                safetyTip: 'Check company reviews on Glassdoor, LinkedIn, and official websites before accepting any job offer.'
            },
            {
                text: 'Reply with your personal information',
                isSafe: false,
                explanation: 'Sharing personal information with unknown "employers" can lead to identity theft and further targeting.',
                safetyTip: 'Never share sensitive personal information via unsolicited messages.'
            }
        ]
    },
    {
        id: 5,
        title: 'Lottery-Winning Message',
        sender: 'Lottery Organizer',
        message: '🎉 YOU HAVE WON! 🎉 You have won a car worth ₹10 lakhs in our online lottery. Click the link to claim your prize within 24 hours. Your number was randomly selected!',
        suspiciousIndicators: [
            'Unexpected lottery win notification',
            'Pressure to claim within 24 hours',
            'Request to click a link',
            'Too good to be true prize',
            'Unsolicited participation'
        ],
        options: [
            {
                text: 'Click the link and claim the prize',
                isSafe: false,
                explanation: 'This is a lottery scam! There was no lottery you entered. Clicking the link may install malware or lead to a fake payment page.',
                safetyTip: 'You can\'t win a lottery you didn\'t enter. If it sounds too good to be true, it probably is.'
            },
            {
                text: 'Pay a small processing fee to claim',
                isSafe: false,
                explanation: 'Legitimate lotteries deduct fees from winnings, they don\'t ask winners to pay upfront. Any upfront payment is a scam.',
                safetyTip: 'Real prize winnings have taxes/fees deducted from the payout, not paid by the winner.'
            },
            {
                text: 'Ignore and block the sender',
                isSafe: true,
                explanation: 'Smart! Ignoring prevents scammers from contacting you again. Blocking removes you from their target list.',
                safetyTip: 'Block and report lottery scam messages to help protect the community.'
            },
            {
                text: 'Share the news with family to celebrate',
                isSafe: false,
                explanation: 'Sharing news of a fake win can expose your excitement and potentially lead to further targeting by the same scammers.',
                safetyTip: 'Don\'t celebrate a potential scam. Verify first, then celebrate legitimately.'
            }
        ]
    },
    {
        id: 6,
        title: 'Suspicious Delivery Notification',
        sender: 'Delivery Service',
        message: 'Your package could not be delivered. Reschedule delivery by clicking the link and paying a small re-delivery fee of ₹199. Delivery will be attempted again within 24 hours.',
        suspiciousIndicators: [
            'Unexpected delivery notification',
            'Package you didn\'t order',
            'Link to reschedule delivery',
            'Request for small payment',
            'Urgency with 24-hour deadline'
        ],
        options: [
            {
                text: 'Click the link and pay the re-delivery fee',
                isSafe: false,
                explanation: 'This is a delivery scam! You likely didn\'t order anything. The link may steal your payment information or install malware.',
                safetyTip: 'Only track packages you actually ordered. Contact the delivery service directly through their official website.'
            },
            {
                text: 'Provide your address and phone number via the link',
                isSafe: false,
                explanation: 'Sharing personal information with unverified delivery services can lead to identity theft and further scams.',
                safetyTip: 'Verify delivery status through the official app or website, never through links in messages.'
            },
            {
                text: 'Ignore the message and check your order history',
                isSafe: true,
                explanation: 'Smart! Check if you actually placed an order. Most people don\'t have pending deliveries they didn\'t order.',
                safetyTip: 'Regularly review your order history from legitimate retailers you\'ve used.'
            },
            {
                text: 'Forward the tracking number to friends',
                isSafe: false,
                explanation: 'Forwarding suspicious links or tracking numbers can expose your contacts to potential malware or phishing attempts.',
                safetyTip: 'Only share tracking information from official sources you trust.'
            }
        ]
    },
    {
        id: 7,
        title: 'Fake Customer Support Message',
        sender: 'Support Team',
        message: 'Your account has been flagged for suspicious activity. Call this number immediately to secure your account, or click the link to "verify your identity". Your money is at risk!',
        suspiciousIndicators: [
            'Account security alert',
            'Urgency about money at risk',
            'Request to call a number or click a link',
            'Fear-based messaging',
            'Unsolicited contact about account security'
        ],
        options: [
            {
                text: 'Call the provided number immediately',
                isSafe: false,
                explanation: 'Calling the number connects you to scammers who will pose as support and trick you into sharing credentials or making payments.',
                safetyTip: 'Legitimate support teams contact you through official channels you\'ve previously used. Never call numbers from unsolicited messages.'
            },
            {
                text: 'Click the link to verify identity',
                isSafe: false,
                explanation: 'The link leads to a fake login page designed to steal your credentials. Verifying identity through unsolicited links is dangerous.',
                safetyTip: 'Always access your accounts directly through bookmarked URLs or official apps.'
            },
            {
                text: 'Ignore the message and contact support through official channels',
                isSafe: true,
                explanation: 'Correct! Contact the company through verified channels (official website, app, or number from your statement) to check your account status.',
                safetyTip: 'Save official support numbers in your contacts for quick verification.'
            },
            {
                text: 'Reply with your account details to prove identity',
                isSafe: false,
                explanation: 'Sharing account details with unverified parties gives them access to your accounts and personal information.',
                safetyTip: 'Never share passwords, PINs, or full account details via message or with unsolicited callers.'
            }
        ]
    },
    {
        id: 8,
        title: 'Phishing Email',
        sender: 'Corporate IT Department',
        message: 'Important: Your email quota is exceeded. Click here to upgrade your storage immediately. Failure will result in permanent data loss. Act within 48 hours.',
        suspiciousIndicators: [
            'Urgency about email quota',
            'Threat of data loss',
            'Link to upgrade/storage',
            'Short deadline (48 hours)',
            'Impersonal greeting',
            'Sender address mismatch'
        ],
        options: [
            {
                text: 'Click the link and upgrade storage',
                isSafe: false,
                explanation: 'This phishing email aims to steal your login credentials. The link leads to a fake login page that captures your username and password.',
                safetyTip: 'Check your email storage status through your official email provider\'s website, not through links in emails.'
            },
            {
                text: 'Reply with your current password',
                isSafe: false,
                explanation: 'No legitimate service will ever ask for your password via email. Replying gives scammers direct access to your account.',
                safetyTip: 'Memorize that real companies never ask for passwords through email communication.'
            },
            {
                text: 'Ignore the email and check your email storage directly',
                isSafe: true,
                explanation: 'Best action! Log into your email account directly through your browser or app to check your storage status.',
                safetyTip: 'Regularly manage your email storage through official channels to avoid quota-related phishing attempts.'
            },
            {
                text: 'Forward the email to IT department',
                isSafe: true,
                explanation: 'Good! Forwarding helps your IT team identify and block phishing attempts, protecting the entire organization.',
                safetyTip: 'Report phishing emails to your IT/security team to help protect colleagues.'
            }
        ]
    }
];

// Simulator state
let currentScenarioIndex = 0;
let score = 0;
let selectedAnswers = [];

// Initialize simulator
function initSimulator() {
    renderScenario();
    updateProgress();
}

// Render current scenario
function renderScenario() {
    const scenario = scamScenarios[currentScenarioIndex];
    const card = document.getElementById('scenarioCard');
    const answerOptions = document.getElementById('answerOptions');
    const scenarioResult = document.getElementById('scenarioResult');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    // Clear previous content
    card.innerHTML = '';
    answerOptions.innerHTML = '';
    scenarioResult.innerHTML = '';

    // Add scenario number
    const numberDiv = document.createElement('div');
    numberDiv.className = 'scenario-number';
    numberDiv.textContent = `Scenario ${currentScenarioIndex + 1}`;
    card.appendChild(numberDiv);

    // Add scenario visible class
    card.classList.add('visible');

    // Scenario message
    const messageDiv = document.createElement('div');
    messageDiv.className = 'scenario-message';
    messageDiv.innerHTML `
        <h3>${scenario.title}</h3>
        <div class="scenario-sender">${scenario.sender}</div>
        <p class="scenario-text">${scenario.message}</p>
    `;
    card.appendChild(messageDiv);

    // Answer options
    scenario.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'answer-option';
        optionDiv.innerHTML = `
            <div>
                <input type="radio" name="scenario-option" value="${index}" id="option${index}">
                <label for="option${index}" class="option-text">
                    ${option.text}
                </label>
            </div>
        `;
        optionDiv.addEventListener('click', () => selectOption(option, optionDiv));
        answerOptions.appendChild(optionDiv);
    });

    // Result area
    const resultDiv = document.createElement('div');
    resultDiv.className = 'scenario-result';
    scenarioResult.appendChild(resultDiv);

    // Navigation buttons
    prevBtn.disabled = currentScenarioIndex === 0;
    nextBtn.textContent = currentScenarioIndex === 7 ? 'View Final Score' : 'Next Scenario';
    nextBtn.onclick = () => handleNextScenario();
}

// Select option
function selectOption(option, optionElement) {
    // Remove selected class from all options
    document.querySelectorAll('.answer-option').forEach(el => {
        el.classList.remove('selected');
    });

    // Add selected class to clicked option
    optionElement.classList.add('selected');

    // Store the selection
    const optionIndex = parseInt(optionElement.querySelector('input').value);
    selectedAnswers[currentScenarioIndex] = {
        optionIndex,
        isSafe: scamScenarios[currentScenarioIndex].options[optionIndex].isSafe
    };

    // Show result
    showScenarioResult();
}

// Show scenario result
function showScenarioResult() {
    const scenario = scamScenarios[currentScenarioIndex];
    const selected = selectedAnswers[currentScenarioIndex];
    const resultDiv = document.getElementById('scenarioResult');

    if (!selected) return;

    // Clear previous result
    resultDiv.innerHTML = '';

    // Determine if safe or unsafe
    const isCorrect = selected.isSafe;
    const resultClass = isCorrect ? 'result-safe' : 'result-unsafe';
    const resultText = isCorrect ? 'Safe Choice' : 'Unsafe Choice';
    const optionText = scenario.options[selected.optionIndex].text;

    const resultHTML = `
        <div class="result-${isCorrect ? 'safe' : 'unsafe'} ${resultClass}">
            <i class="fas ${isCorrect ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
            <span>${resultText}</span>
        </div>
        <p><strong>You chose:</strong> ${optionText}</p>
        <p><strong>Why ${isCorrect ? 'this is safe' : 'this is unsafe'}:</strong></p>
        <p>${scenario.options[selected.optionIndex].explanation}</p>
        ${scenario.safetyTip ? `<div class="safety-tip"><strong>Safety Tip:</strong> ${scenario.safetyTip}</div>` : ''}
    `;

    resultDiv.innerHTML = resultHTML;
}

// Handle next scenario
function handleNextScenario() {
    // Check if all scenarios completed
    if (currentScenarioIndex >= scamScenarios.length - 1) {
        showFinalScore();
        return;
    }

    currentScenarioIndex++;
    renderScenario();
    updateProgress();
}

// Show final score
function showFinalScore() {
    const card = document.getElementById('scenarioCard');
    const answerOptions = document.getElementById('answerOptions');
    const scenarioResult = document.getElementById('scenarioResult');
    const navButtons = document.getElementById('navButtons');

    // Hide scenario content
    card.style.display = 'none';
    answerOptions.innerHTML = '';
    scenarioResult.innerHTML = '';

    // Calculate score
    let correctCount = 0;
    selectedAnswers.forEach((answer, index) => {
        if (answer && answer.isSafe === scamScenarios[index].options[answer.optionIndex].isSafe) {
            correctCount++;
        }
    });

    const finalHTML = `
        <div class="final-score">
            <i class="fas fa-trophy" style="color: var(--accent-blue); font-size: 4rem; margin-bottom: 20px;"></i>
            <h2>Simulation Complete!</h2>
            <p>You answered <strong>${correctCount}/8</strong> scenarios correctly.</p>
            <div class="score-details">
                ${correctCount === 8 ? '<p>Perfect! You have excellent scam detection skills!</p>' : ''}
                ${correctCount >= 5 ? '<p>Good job! You understand common scam patterns.</p>' : '<p>Keep learning! Review the warning signs and try again.</p>'}
                ${correctCount < 3 ? '<p>Consider learning more about digital scam awareness.</p>' : ''}
            </div>
            <button class="btn btn-primary" onclick="restartSimulator()" style="width: 100%; padding: 15px; font-size: 1rem;">
                Try Again
            </button>
        </div>
    `;

    scenarioResult.innerHTML = finalHTML;
    navButtons.innerHTML = '';
}

// Restart simulator
function restartSimulator() {
    currentScenarioIndex = 0;
    score = 0;
    selectedAnswers = [];
    document.getElementById('scenarioCard').style.display = 'block';
    document.getElementById('scenarioCard').classList.remove('visible');
    initSimulator();
}

// Update progress bar
function updateProgress() {
    const progress = ((currentScenarioIndex + 1) / scamScenarios.length) * 100;
    const progressFill = document.querySelector('.progress-fill');
    const progressText = document.getElementById('progressText');

    if (progressFill && progressText) {
        progressFill.style.width = `${progress}%`;
        progressText.textContent = `${currentScenarioIndex + 1}/${scamScenarios.length} Scenarios Completed`;
    }
}

// Initialize when DOM loads
document.addEventListener('DOMContentLoaded', initSimulator);