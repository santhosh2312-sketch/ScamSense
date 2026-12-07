// ==========================================
// ScamSense - Emergency Safety Guide
// ==========================================

// Guide data - 6 emergency scenarios with guidance
const guideData = [
    {
        id: 1,
        title: 'Accidentally Clicked a Suspicious Link',
        icon: 'fas fa-link',
        color: '#00d4aa',
        category: 'Immediate Actions',
        urgency: 'High',
        guidance: 'If you accidentally clicked a suspicious link:',
        steps: [
            '1. Immediately disconnect your device from the internet (turn off Wi-Fi and mobile data)',
            '2. Do NOT enter any passwords or personal information on the opened page',
            '3. Close the browser tab or exit the app immediately',
            '4. Run a full antivirus/antimalware scan on your device',
            '5. Change passwords for important accounts (banking, email, social media) from a different, secure device if possible',
            '6. Monitor your bank accounts and statements for any unauthorized activity over the next few days'
        ],
        whatToAvoid: [
            'Do not continue browsing the site after clicking',
            'Do not enter any information on the page',
            'Do not ignore the click hoping it will go away'
        ]
    },
    {
        id: 2,
        title: 'Shared an OTP',
        icon: 'fas fa-key',
        color: '#e91e63',
        category: 'Immediate Actions',
        urgency: 'Critical',
        guidance: 'If you shared an OTP with someone:',
        steps: [
            '1. Immediately contact your bank or financial institution',
            '2. Request to block your card(s) and freeze your UPI/Paytm accounts',
            '3. Change your UPI PIN and internet banking password immediately',
            '4. File a police complaint through the National Cyber Crime Reporting Portal (cybercrime.gov.in or call 1930)',
            '5. Monitor all your financial accounts closely for the next 48 hours',
            '6. Inform your bank about the exact time and nature of the shared OTP'
        ],
        whatToAvoid: [
            'Do not share the OTP with anyone else',
            'Do not assume it\'s harmless just because nothing happened immediately',
            'Do not delay contacting your bank'
        ]
    },
    {
        id: 3,
        title: 'Shared Banking Information',
        icon: 'fas fa-university',
        color: '#ff5252',
        category: 'Immediate Actions',
        urgency: 'Critical',
        guidance: 'If you shared banking information (account number, IFSC, etc.):',
        steps: [
            '1. Immediately contact your bank\'s customer service',
            '2. Request to freeze your account temporarily',
            '3. Change your internet banking and mobile banking passwords',
            '4. File a complaint at the nearest police station or via cybercrime.gov.in',
            '5. Review all recent transactions and flag any as unauthorized',
            '6. Consider changing your account number if the bank offers this option'
        ],
        whatToAvoid: [
            'Do not assume your money is safe just because you only shared "basic" information',
            'Do not wait to see if anything happens before acting'
        ]
    },
    {
        id: 4,
        title: 'Made a Fraudulent UPI Payment',
        icon: 'fas fa-wallet',
        color: '#ff9800',
        category: 'Immediate Actions',
        urgency: 'High',
        guidance: 'If you made a fraudulent UPI payment:',
        steps: [
            '1. Immediately contact your bank and request to reverse the transaction',
            '2. File a dispute through your UPI app (Paytm, PhonePe, Google Pay, etc.)',
            '3. Report the incident to the National Cyber Crime Reporting Portal (1930 or cybercrime.gov.in)',
            '4. Provide the UPI transaction ID, date, amount, and recipient details to the police',
            '5. Change your UPI PIN immediately',
            '6. Monitor your account for any additional unauthorized transactions'
        ],
        whatToAvoid: [
            'Do not assume the money will come back on its own',
            'Do not ignore the transaction hoping it was a mistake',
            'Do not continue using the same UPI PIN on potentially compromised devices'
        ]
    },
    {
        id: 5,
        title: 'Lost Money Through Online Fraud',
        icon: 'fas fa-money-bill-wave',
        color: '#f44336',
        category: 'Reporting & Recovery',
        urgency: 'High',
        guidance: 'If you\'ve lost money through online fraud:',
        steps: [
            '1. Immediately call the National Cyber Crime Helpline: 1930 (available 24/7)',
            '2. Visit cybercrime.gov.in to file an online complaint',
            '3. Provide all details: amount lost, date of fraud, method (UPI, card, wallet), recipient details, chat logs, screenshots',
            '4. File a First Information Report (FIR) at your nearest police station',
            '5. Contact your bank to block cards, freeze accounts, and dispute charges',
            '6. Change all passwords for accounts using similar credentials',
            '7. Keep records of all communications, complaints, and reference numbers'
        ],
        whatToAvoid: [
            'Do not delete any evidence (screenshots, messages, emails)',
            'Do not wait - report as soon as possible (early reporting increases recovery chances)',
            'Do not pay "recovery agents" who claim they can get your money back'
        ]
    },
    {
        id: 6,
        title: 'Received Suspicious Calls or Messages',
        icon: 'fas fa-phone',
        color: '#9e9e9e',
        category: 'Prevention',
        urgency: 'Medium',
        guidance: 'If you receive suspicious calls or messages:',
        steps: [
            '1. Do not engage with the caller or respond to the message',
            '2. Do not provide any personal information, OTPs, or banking details',
            '3. Hang up immediately if the call asks for money, OTP, or remote access to your device',
            '4. Block the phone number immediately',
            '5. Report the number to the Telecom Regulatory Authority of India (TRAI) for spam',
            '6. Save the number and message content if you want to file a complaint later'
        ],
        whatToAvoid: [
            'Do not waste time arguing with scammers',
            'Do not follow instructions from unknown callers',
            'Do not call back numbers from suspicious messages'
        ]
    }
];

// Initialize guide
function initGuide() {
    renderGuideCards();
}

// Render guide cards
function renderGuideCards() {
    const guideGrid = document.querySelector('.guide-grid');
    if (!guideGrid) return;

    guideGrid.innerHTML = '';

    guideData.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'guide-card';
        card.innerHTML = `
            <div class="icon" style="background: linear-gradient(135deg, ${item.color}, darker(${item.color})); color: var(--bg-primary);">
                <i class="${item.icon}"></i>
            </div>
            <h3>${item.title}</h3>
            <p><strong>Urgency:</strong> ${item.urgency}</p>
        `;

        card.addEventListener('click', () => openGuideDetails(index));
        guideGrid.appendChild(card);
    });
}

// Open guide details
function openGuideDetails(index) {
    const item = guideData[index];
    const guideGrid = document.querySelector('.guide-grid');
    if (!guideGrid) return;

    guideGrid.innerHTML = `
        <div class="guide-card expanded" style="grid-column: 1 / -1;">
            <div class="icon" style="background: linear-gradient(135deg, ${item.color}, darker(${item.color})); color: var(--bg-primary);">
                <i class="${item.icon}"></i>
            </div>
            <h3>${item.title}</h3>
            <p><strong>Category:</strong> ${item.category}</p>
            <p><strong>Urgency Level:</strong> <span style="color: ${getUrgencyColor(item.urgency)};">${item.urgency}</span></p>

            <h4>Immediate Guidance</h4>
            <ol>
                ${item.steps.map(step => `<li>${step}</li>`).join('')}
            </ol>

            <div class="what-to-avoid">
                <h4>What to Avoid</h4>
                <ul>
                    ${item.whatToAvoid.map(item => `<li>${item}</li>`).join('')}
                </ul>
            </div>

            <button class="btn btn-secondary" onclick="closeGuideDetails()" style="width: 100%; margin-top: 20px;">Close Guide</button>
        </div>
    `;
}

// Close guide details
function closeGuideDetails() {
    const guideGrid = document.querySelector('.guide-grid');
    if (guideGrid) {
        renderGuideCards();
    }
}

// Get urgency color
function getUrgencyColor(urgency) {
    const colors = {
        'Critical': '#e91e63',
        'High': '#ff5252',
        'Medium': '#ff9800',
        'Low': '#9e9e9e'
    };
    return colors[urgency] || '#9e9e9e';
}

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', initGuide);