// ==========================================
// ScamSense - Scam Message Analyzer
// ==========================================

// Analysis rules and patterns
const suspiciousPatterns = [
    // Urgent/threatening language
    {
        pattern: /\b(urgent|immediate|asap|immediately|within 24 hours|within 48 hours|act now|limited time)\bi/i,
        category: 'Urgent Language',
        severity: 'high'
    },
    {
        pattern: /\b(your account will be blocked|your account suspended|your money is at risk|legal action|lawsuit|police|court)\b/i,
        category: 'Threatening Language',
        severity: 'high'
    },

    // OTP/PIN requests
    {
        pattern: /\b(otp|one.time.password|pin|security code|sms code)\b/i,
        category: 'OTP/PIN Request',
        severity: 'critical'
    },
    {
        pattern: /\b(password|login credential|account verification)\b/i,
        category: 'Credential Request',
        severity: 'high'
    },

    // Suspicious links
    {
        pattern: /\b(https?://|http://|www\.)[^\s]*(short\.ly|bit\.ly|tinyurl|t\.co|cut\.ly|tiny\.co|lnkd\.in|goo\.gl|ow\.ly|buff\.ly|rebrand\.ly)/i,
        category: 'Suspicious Link',
        severity: 'high'
    },
    {
        pattern: /\b(click here|click the link|tap here|follow this link|visit this link)\bi/i,
        category: 'Link Encouragement',
        severity: 'medium'
    },

    // Prize/lottery claims
    {
        pattern: /\b(you have won|you won|congratulations|prize|lottery|random selection|winner|claim your)\b/i,
        category: 'Prize/Lottery Claim',
        severity: 'high'
    },

    // Money transfer requests
    {
        pattern: /\b(money transfer|wire transfer|bank transfer|send money|payment required|processing fee|verification fee|admin fee)\b/i,
        category: 'Money Request',
        severity: 'high'
    },

    // Job offer scams
    {
        pattern: /\b(job offer|employment|position|salary|hiring|recruitment|career opportunity)\b/i,
        category: 'Job Offer',
        severity: 'medium'
    },
    {
        pattern: /\b(payment required|training fee|equipment fee|starter kit|verification fee)\b/i,
        category: 'Job Scam Fee',
        severity: 'critical'
    },

    // UPI related
    {
        pattern: /\b(UPI|unified.payments|phonepe|google.pay|paytm|bhim)\b/i,
        category: 'UPI Reference',
        severity: 'medium'
    },
    {
        pattern: /\b(UPI PIN|enter your UPI PIN|share your UPI PIN)\b/i,
        category: 'UPI PIN Request',
        severity: 'critical'
    },

    // KYC/bank verification
    {
        pattern: /\b(KYC|know.your.customer|verify your KYC|update KYC|bank verification|account verification)\b/i,
        category: 'KYC/Verification',
        severity: 'high'
    },

    // Social engineering
    {
        pattern: /\b(friend|colleague|family member|authority|government official|bank officer)\b/i,
        category: 'Social Engineering',
        severity: 'medium'
    },

    // Unexpected contact
    {
        pattern: /\b(unexpected|out of the blue|random|you have been selected|you have been chosen)\b/i,
        category: 'Unexpected Contact',
        severity: 'medium'
    }
];

// Safe patterns (to reduce risk score)
const safePatterns = [
    {
        pattern: /\b(official|verified|secure|authentic|genuine|legitimate|trusted)\b/i,
        category: 'Verified Source',
        severity: 'positive'
    },
    {
        pattern: /\b(bank|company|organization|department|team)\b/i,
        category: 'Known Organization',
        severity: 'positive'
    }
];

// Initialize analyzer
function initAnalyzer() {
    const analyzeBtn = document.getElementById('analyzeBtn');
    const clearBtn = document.getElementById('clearBtn');
    const messageInput = document.getElementById('messageInput');
    const analysisResult = document.getElementById('analysisResult');

    if (analyzeBtn) {
        analyzeBtn.addEventListener('click', analyzeMessage);
    }

    if (clearBtn) {
        clearBtn.addEventListener('click', clearAnalyzer);
    }

    // Allow Enter key to analyze (but not submit form)
    if (messageInput) {
        messageInput.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                analyzeMessage();
            }
        });
    }
}

// Analyze message for scam indicators
function analyzeMessage() {
    const messageInput = document.getElementById('messageInput');
    const text = messageInput ? messageInput.value.trim() : '';

    if (!text) {
        showToast('Please enter a message to analyze', 'warning');
        return;
    }

    const results = analyzeText(text);
    displayResults(results);
}

// Core analysis function
function analyzeText(text) {
    const results = {
        riskLevel: 'Low',
        score: 0,
        indicators: [],
        totalPatternsChecked: 0,
        positivePatterns: 0
    };

    const textLower = text.toLowerCase();
    let totalScore = 0;
    let detectedIndicators = [];
    let positiveMatches = 0;

    // Check each suspicious pattern
    suspiciousPatterns.forEach(patternObj => {
        const matches = textLower.match(patternObj.pattern);
        if (matches) {
            results.totalPatternsChecked++;
            const matchCount = matches ? matches.length : 0;
            totalScore += patternObj.severity === 'critical' ? 15 : patternObj.severity === 'high' ? 10 : 5;
            totalScore += matchCount * (patternObj.severity === 'critical' ? 15 : patternObj.severity === 'high' ? 10 : 5);

            detectedIndicators.push({
                category: patternObj.category,
                severity: patternObj.severity,
                matchedText: findMatchedText(text, patternObj.pattern),
                explanation: getIndicatorExplanation(patternObj.category)
            });
        }
    });

    // Check safe patterns (reduce score)
    safePatterns.forEach(patternObj => {
        const matches = textLower.match(patternObj.pattern);
        if (matches) {
            results.totalPatternsChecked++;
            positiveMatches++;
            totalScore = Math.max(0, totalScore - 5); // Reduce score for safe patterns
        }
    });

    // Determine risk level
    let riskLevel = 'Low';
    if (totalScore >= 30) {
        riskLevel = 'High';
    } else if (totalScore >= 15) {
        riskLevel = 'Medium';
    }

    results.riskLevel = riskLevel;
    results.score = Math.min(100, totalScore);
    results.indicators = detectedIndicators;
    results.positivePatternCount = positiveMatches;

    return results;
}

// Find matched text snippet
function findMatchedText(text, pattern) {
    const match = text.match(pattern);
    if (match) {
        // Return context around the match
        const index = match.index;
        const start = Math.max(0, index - 30);
        const end = Math.min(text.length, index + match[0].length + 30);
        return '...' + text.substring(start, end) + '...';
    }
    return 'Unknown indicator';
}

// Get explanation for indicator category
function getIndicatorExplanation(category) {
    const explanations = {
        'Urgent Language': 'Urgent language is often used in scams to pressure victims into making quick decisions without thinking carefully.',
        'Threatening Language': 'Threats of account blocking, legal action, or financial loss are common tactics to create fear and force compliance.',
        'OTP/PIN Request': 'Legitimate organizations will never ask for OTPs or PINs via message. Sharing these gives scammers full account access.',
        'Credential Request': 'Requests for passwords or login credentials are always suspicious. Banks and services never ask for these via message.',
        'Suspicious Link': 'Links in unexpected messages may lead to fake websites designed to steal your information or install malware.',
        'Link Encouragement': 'Phrases encouraging you to click links should always be verified through official channels.',
        'Prize/Lottery Claim': 'Unexpected lottery wins you didn\'t enter are almost always scams. Legitimate lotteries require participation.',
        'Money Request': 'Requests for money transfers, fees, or payments via message are common scam tactics.',
        'Job Offer': 'Job offers requiring payment or sharing sensitive information are employment scams.',
        'UPI PIN Request': 'Never share your UPI PIN. Official UPI apps never ask you to share it via message or call.',
        'KYC/Verification': 'Banks communicate KYC updates through official channels, not via random links or messages.',
        'Social Engineering': 'Using familiar relationships or authority figures is a common manipulation tactic in scams.',
        'Unexpected Contact': 'Messages you didn\'t expect, especially about money or accounts, should be treated with caution.'
    };
    return explanations[category] || 'Suspicious indicator detected';
}

// Display results
function displayResults(results) {
    const riskBadge = document.getElementById('riskBadge');
    const analysisTitle = document.getElementById('analysisTitle');
    const indicatorsList = document.getElementById('indicatorsList');
    const safetyRecs = document.getElementById('safetyRecs');

    if (!riskBadge || !analysisTitle || !indicatorsList || !safetyRecs) return;

    // Set risk badge
    riskBadge.className = `risk-badge risk-${results.riskLevel.toLowerCase()}`;
    riskBadge.innerHTML = `
        <i class="fas ${results.riskLevel === 'High' ? 'fa-exclamation-triangle' : results.riskLevel === 'Medium' ? 'fa-warning' : 'fa-check-circle'}"></i>
        <span>${results.riskLevel} Risk Level</span>
    `;

    // Set analysis title
    analysisTitle.textContent = `Analysis Results - ${results.riskLevel} Risk`;

    // Display indicators
    indicatorsList.innerHTML = '';
    if (results.indicators.length === 0) {
        indicatorsList.innerHTML = '<p style="color: var(--success);">No suspicious indicators detected. However, this does not guarantee the message is safe.</p>';
    } else {
        results.indicators.forEach((indicator, index) => {
            const li = document.createElement('div');
            li.className = 'indicator-item';
            li.innerHTML = `
                <i class="fas ${indicator.severity === 'critical' ? 'fa-exclamation-triangle' : indicator.severity === 'high' ? 'fa-exclamation-circle' : 'fa-exclamation'}"></i>
                <span>${indicator.category}</span>
                <span>${indicator.explanation}</span>
            `;
            indicatorsList.appendChild(li);
        });
    }

    // Display safety recommendations
    safetyRecs.innerHTML = '';
    const recs = getSafetyRecommendations(results);
    recs.forEach(rec => {
        const p = document.createElement('p');
        p.textContent = rec;
        safetyRecs.appendChild(p);
    });

    // Show result section
    const analysisResult = document.getElementById('analysisResult');
    if (analysisResult) {
        analysisResult.classList.remove('hidden');
    }
}

// Get safety recommendations based on results
function getSafetyRecommendations(results) {
    const recs = [];

    if (results.riskLevel === 'High') {
        recs.push('⚠️ This message has multiple high-risk indicators. Do not click any links, share any OTPs, or provide any personal information.');
        recs.push('🔒 Block the sender and report the message as spam/junk.');
        recs.push('📞 Contact the claimed organization directly through official channels to verify.');
    }

    if (results.riskLevel === 'Medium') {
        recs.push('⚠️ This message contains some suspicious indicators. Exercise caution and verify through official channels.');
        recs.push('🔍 Avoid clicking any links or sharing personal information in response.');
    }

    if (results.riskLevel === 'Low') {
        recs.push('✅ No major scam indicators detected, but remain cautious.');
        recs.push('💡 Remember: absence of warning signs does not guarantee safety. Always verify unexpected messages.');
    }

    // Specific recommendations based on detected indicators
    if (results.indicators.some(i => i.category === 'OTP/PIN Request')) {
        recs.push('🔐 Never share OTPs or PINs with anyone, even if they claim to be from your bank or a government agency.');
    }

    if (results.indicators.some(i => i.category === 'Suspicious Link')) {
        recs.push('🔗 Do not click links in unexpected messages. Hover over links to preview the actual URL first.');
    }

    if (results.indicators.some(i => i.category === 'Money Request')) {
        recs.push('💸 Never send money or share banking details in response to unexpected messages.');
    }

    if (results.indicators.some(i => i.category === 'Prize/Lottery Claim')) {
        recs.push('🏆 Remember: if you didn\'t enter a lottery, you didn\'t win. Any prize claim you didn\'t enter is a scam.');
    }

    recs.push('📱 If you suspect you\'ve been scammed, contact your bank immediately and report to the cybercrime helpline: 1930 (India) or visit cybercrime.gov.in');

    return recs;
}

// Clear analyzer
function clearAnalyzer() {
    const messageInput = document.getElementById('messageInput');
    const analysisResult = document.getElementById('analysisResult');

    if (messageInput) {
        messageInput.value = '';
    }

    if (analysisResult) {
        analysisResult.classList.add('hidden');
    }
}

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', initAnalyzer);