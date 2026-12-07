// ==========================================
// ScamSense - Spot the Scam Challenge
// ==========================================

// Challenge data - 6 rounds with one legitimate and one suspicious message
const challengeData = [
    {
        round: 1,
        legitMessage: 'Your Amazon order #112-4567890 has been shipped! Track your package here: amazon-tracking-link.com',
        scamMessage: 'Your Amazon package is on hold. Pay ₹500 re-delivery fee or it will be returned. Click here: bit.ly/amazon-hold',
        correctAnswer: 'scam',
        explanation: 'The scam message asks for a payment fee and uses a suspicious short link. Legitimate Amazon shipments don\'t require payment for delivery.',
        suspiciousWords: ['₹500 re-delivery fee', 'bit.ly/amazon-hold'],
        highlightedLinks: ['bit.ly/amazon-hold']
    },
    {
        round: 2,
        legitMessage: 'Your Uber ride is confirmed. Driver Rajesh is approaching. Share your ETA with friends: uber.com/ride123',
        scamMessage: 'Your Uber account suspended. Pay ₹200 reactivation fee or lose your wallet balance. Update now: paytm.com/update',
        correctAnswer: 'scam',
        explanation: 'The scam message demands a fee to restore account access and uses a fake payment link. Uber never suspends accounts asking for immediate payment.',
        suspiciousWords: ['₹200 reactivation fee', 'paytm.com/update'],
        highlightedLinks: ['paytm.com/update']
    },
    {
        round: 3,
        legitMessage: 'Your Flipkart order delivered. Rate your shopping experience: flipkart.com/review',
        scamMessage: 'You have won a Flipkart voucher worth ₹5000! Claim now: flipkart-gift-link.xyz/claim',
        correctAnswer: 'scam',
        explanation: 'The scam message claims a prize you didn\'t enter and uses a suspicious domain. Flipkart doesn\'t give random vouchers via SMS.',
        suspiciousWords: ['₹5000 voucher', 'flipkart-gift-link.xyz/claim'],
        highlightedLinks: ['flipkart-gift-link.xyz/claim']
    },
    {
        round: 4,
        legitMessage: 'Your Instagram password reset link: instagram.com/reset-password?token=abc123',
        scamMessage: 'Instagram: Your account will be deleted unless you verify now: instagram-security-alert.xyz/verify',
        correctAnswer: 'scam',
        explanation: 'The scam message creates urgency about account deletion and uses a fake Instagram domain. Always verify through the official Instagram app.',
        suspiciousWords: ['Instagram-security-alert.xyz/verify'],
        highlightedLinks: ['Instagram-security-alert.xyz/verify']
    },
    {
        round: 5,
        legitMessage: 'Your PayTM transaction completed successfully. ₹200 sent to PhonePe',
        scamMessage: 'PayTM KYC expired. Update KYC immediately or your wallet will be deactivated. Update now: paytm-kyc-update.xyz',
        correctAnswer: 'scam',
        explanation: 'The scam message uses KYC expiry as a threat and points to a fake PayTM site. Real KYC updates come through the official app.',
        suspiciousWords: ['KYC expired', 'paytm-kyc-update.xyz'],
        highlightedLinks: ['paytm-kyc-update.xyz']
    },
    {
        round: 6,
        legitMessage: 'Your Netflix subscription is active. Continue watching: netflix.com/watch',
        scamMessage: 'Netflix: Your payment failed. Update payment method immediately or account will be cancelled: netflix-update-payment.xyz',
        correctAnswer: 'scam',
        explanation: 'The scam message creates payment urgency with a fake Netflix domain. Netflix always sends payment updates through the official app/website.',
        suspiciousWords: ['Update payment method', 'netflix-update-payment.xyz'],
        highlightedLinks: ['netflix-update-payment.xyz']
    }
];

// Challenge state
let currentRound = 0;
let score = 0;

// Initialize challenge
function initChallenge() {
    renderChallenge();
    updateRoundCounter();
}

// Render current challenge
function renderChallenge() {
    const roundData = challengeData[currentRound];
    const legitCard = document.getElementById('legitMessage');
    const scamCard = document.getElementById('scamMessage');
    const challengeOptions = document.getElementById('challengeOptions');
    const challengeResult = document.getElementById('challengeResult');

    // Clear previous content
    legitCard.innerHTML = '';
    scamCard.innerHTML = '';
    challengeOptions.innerHTML = '';
    challengeResult.innerHTML = '';

    // Render legitimate message
    legitCard.className = 'message-card legit-card';
    legitCard.innerHTML = `
        <div class="message-header">
            <span class="sender">Legitimate Message</span>
        </div>
        <div class="message-body">
            ${roundData.legitMessage}
        </div>
    `;

    // Render scam message
    scamCard.className = 'message-card scam-card';
    scamCard.innerHTML = `
        <div class="message-header">
            <span class="sender">Scam Message</span>
        </div>
        <div class="message-body">
            ${roundData.scamMessage}
        </div>
    `;

    // Highlight suspicious words in scam message
    highlightSuspiciousWords(scamCard, roundData);

    // Answer options
    roundData.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'answer-option-challenge';
        optionDiv.innerHTML = `
            <input type="radio" name="challenge-option" value="${index}" id="challengeOption${index}">
            <label for="challengeOption${index}" class="option-text">
                ${option}
            </label>
        `;
        optionDiv.addEventListener('click', () => selectChallengeOption(index));
        challengeOptions.appendChild(optionDiv);
    });

    // Result area
    const resultDiv = document.createElement('div');
    resultDiv.className = 'challenge-result';
    challengeResult.appendChild(resultDiv);
}

// Highlight suspicious words in the scam message
function highlightSuspiciousWords(card, roundData) {
    const messageBody = card.querySelector('.message-body');
    if (!messageBody) return;

    let highlightedText = roundData.scamMessage;

    roundData.highlightedLinks.forEach(link => {
        const escapedLink = link.replace(/[.*+?^${}()|]/g, '\\$&');
        const regex = new RegExp(escapedLink, 'gi');
        highlightedText = highlightedText.replace(regex, `<span class="highlighted-link">${link}</span>`);
    });

    roundData.suspiciousWords.forEach(word => {
        const escapedWord = word.replace(/[.*+?^${}()|]/g, '\\$&');
        const regex = new RegExp(escapedWord, 'gi');
        highlightedText = highlightedText.replace(regex, `<span class="highlighted-word">${word}</span>`);
    });

    messageBody.innerHTML = highlightedText;
}

// Select challenge option
function selectChallengeOption(selectedIndex) {
    const roundData = challengeData[currentRound];
    const options = document.querySelectorAll('.answer-option-challenge');
    const challengeResult = document.getElementById('challengeResult');

    // Remove selected class from all options
    options.forEach(el => el.classList.remove('selected'));

    // Add selected class to chosen option
    if (options[selectedIndex]) {
        options[selectedIndex].classList.add('selected');
    }

    // Show result
    showChallengeResult(selectedIndex, roundData.correctAnswer);
    challengeResult.innerHTML = '';
}

// Show challenge result
function showChallengeResult(selectedIndex, correctAnswer) {
    const challengeResult = document.getElementById('challengeResult');
    const isCorrect = selectedIndex === correctAnswer;

    const resultHTML = `
        <div class="result-${isCorrect ? 'safe' : 'unsafe'}">
            <i class="fas ${isCorrect ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
            <span>${isCorrect ? 'Correct!' : 'Wrong Answer'} - The ${isCorrect ? '' : 'suspicious'} message was the ${isCorrect ? 'scam' : 'legitimate'} one</span>
        </div>
        <p><strong>Explanation:</strong> ${roundDataExplanation(currentRound)}</p>
    `;

    challengeResult.innerHTML = resultHTML;

    // Update score
    if (isCorrect) {
        score++;
    }
}

// Get explanation for current round
function roundDataExplanation(roundIndex) {
    return challengeData[roundIndex].explanation;
}

// Update round counter
function updateRoundCounter() {
    const currentRoundEl = document.getElementById('currentRound');
    const totalRoundsEl = document.getElementById('totalRounds');

    if (currentRoundEl && totalRoundsEl) {
        currentRoundEl.textContent = currentRound + 1;
    }
}

// Next round or show final score
function nextRound() {
    if (currentRound >= challengeData.length - 1) {
        showFinalScore();
        return;
    }

    currentRound++;
    renderChallenge();
    updateRoundCounter();
    document.getElementById('challengeResult').innerHTML = '';
}

// Show final score
function showFinalScore() {
    const messagesGrid = document.querySelector('.messages-grid');
    const challengeResult = document.getElementById('challengeResult');
    const navButtons = document.getElementById('challengeResult'); // Reuse or create new

    // Hide challenge content
    messagesGrid.style.display = 'none';

    // Calculate score percentage
    const percentage = (score / challengeData.length) * 100;

    const finalHTML = `
        <div class="final-score">
            <i class="fas fa-trophy" style="color: var(--accent-blue); font-size: 4rem; margin-bottom: 20px;"></i>
            <h2>Challenge Complete!</h2>
            <p>You scored <strong>${score}/${challengeData.length}</strong> (${percentage}%)</p>
            <div class="score-details">
                ${percentage >= 80 ? '<p>Excellent! You can spot scams effectively!</p>' : ''}
                ${percentage >= 50 && percentage < 80 ? '<p>Good job! You have solid scam detection skills.</p>' : ''}
                ${percentage < 50 ? '<p>Keep practicing! Review the warning signs and try again.</p>' : ''}
            </div>
            <button class="btn btn-primary" onclick="restartChallenge()" style="width: 100%; padding: 15px; font-size: 1rem;">
                Try Again
            </button>
        </div>
    `;

    challengeResult.innerHTML = finalHTML;
}

// Restart challenge
function restartChallenge() {
    currentRound = 0;
    score = 0;
    document.querySelector('.messages-grid').style.display = 'grid';
    initChallenge();
}

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', initChallenge);