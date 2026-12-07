// ==========================================
// ScamSense - Scam Awareness Library
// ==========================================

// Library data - 8 common scam types with detailed information
const libraryData = [
    {
        id: 1,
        title: 'Phishing Scams',
        icon: 'fas fa-fish',
        color: '#00d4aa',
        description: 'Phishing scams involve fraudulent emails, messages, or websites designed to trick you into revealing personal information such as passwords, credit card numbers, or social security numbers.',
        howItWorks: 'Scammers send messages that appear to come from legitimate organizations like banks, government agencies, or well-known companies. These messages often create a sense of urgency, claiming there\'s a problem with your account or you need to verify your identity immediately. The message contains a link to a fake website that looks identical to the real one, where victims unknowingly enter their credentials.',
        warningSigns: [
            'Unexpected messages asking for personal information',
            'Generic greetings like "Dear Customer" instead of your name',
            'Suspicious sender email addresses or phone numbers',
            'Links that don\'t match the official organization\'s website',
            'Urgent threats like "your account will be closed"',
            'Poor spelling and grammar'
        ],
        howToAvoid: [
            'Always verify the sender\'s identity through official channels',
            'Hover over links to see the actual URL before clicking',
            'Never enter passwords or financial information via email links',
            'Use bookmarked URLs or type website addresses directly',
            'Enable two-factor authentication on important accounts'
        ],
        whatToDoIfVictim: [
            'Change passwords for affected accounts immediately',
            'Contact the real organization to report the incident',
            'Monitor your bank statements for unauthorized activity',
            'Report the phishing attempt to the organization being impersonated',
            'Consider placing a fraud alert on your credit reports'
        ]
    },
    {
        id: 2,
        title: 'UPI Scams',
        icon: 'fas fa-qrcode',
        color: '#00bcd4',
        description: 'UPI (Unified Payments Interface) scams exploit the popular Indian digital payment system to steal money or personal information through various fraudulent methods.',
        howItWorks: 'Scammers trick victims into sharing their UPI PIN, scanning malicious QR codes, or authorizing unauthorized transactions. Common methods include fake payment requests, QR code scanning for "money receiving," and impersonation of customer service representatives.',
        warningSigns: [
            'Requests to scan QR codes for receiving money',
            'Unknown people asking for your UPI PIN',
            'Unexpected payment requests from unknown numbers',
            'Messages claiming your UPI account will be deactivated',
            'People posing as bank representatives asking for transaction authorization'
        ],
        howToAvoid: [
            'Never share your UPI PIN with anyone',
            'Only scan QR codes from trusted sources for payments you initiated',
            'Verify UPI transactions through your official bank app',
            'Be cautious of unknown callers claiming to be from your bank',
            'Double-check recipient UPI IDs before authorizing transactions'
        ],
        whatToDoIfVictim: [
            'Immediately revoke UPI authorization for suspicious transactions',
            'Contact your bank to block the UPI ID',
            'File a complaint through the UPI platform',
            'Change your UPI PIN',
            'Report to the National Cyber Crime Reporting Portal'
        ]
    },
    {
        id: 3,
        title: 'OTP Frauds',
        icon: 'fas fa-key',
        color: '#e91e63',
        description: 'OTP (One-Time Password) frauds trick victims into sharing the OTP sent to their phone, giving scammers unauthorized access to their bank accounts and digital wallets.',
        howItWorks: 'Scammers pose as bank representatives, customer service agents, or government officials and claim there\'s an issue with the victim\'s account. They pressure the victim into sharing the OTP "for verification." Once shared, the scammer uses the OTP to authorize transactions or change account settings.',
        warningSigns: [
            'Unsolicited calls or messages about OTPs',
            'Pressure to share OTP "for verification"',
            'Claims of suspicious activity on your account',
            'Requests to share OTP with "technical support"',
            'Messages about winnings or prizes requiring OTP verification'
        ],
        howToAvoid: [
            'Never share your OTP with anyone, under any circumstances',
            'Banks and legitimate services never ask for OTPs via call or message',
            'Ignore unexpected OTP notifications',
            'If you receive an OTP you didn\'t request, it may indicate someone is trying to access your account'
        ],
        whatToDoIfVictim: [
            'Change your bank password and UPI PIN immediately',
            'Contact your bank to report unauthorized transactions',
            'Block the phone number that sent the OTP request',
            'File a police complaint for cyber fraud',
            'Monitor all your financial accounts closely'
        ]
    },
    {
        id: 4,
        title: 'Fake Job Scams',
        icon: 'fas fa-briefcase',
        color: '#9b59b6',
        description: 'Fake job scams target job seekers with fraudulent employment offers designed to extract money or personal information under the guise of job processing, training, or equipment fees.',
        howItWorks: 'Scammers post fake job listings on job boards or contact victims directly via LinkedIn, email, or phone. They promise high salaries for minimal work and require victims to pay "verification fees," "training fees," or "equipment costs." Some may also ask for banking information for "direct deposit setup."',
        warningSigns: [
            'Job offers requiring payment of any fee',
            'High pay for minimal experience or qualifications',
            'Poorly written job descriptions with grammatical errors',
            'Requests for banking information before an interview',
            'Interviews conducted exclusively via text or email',
            'Pressure to accept the offer immediately'
        ],
        howToAvoid: [
            'Research companies thoroughly before applying',
            'Never pay fees for job applications or training',
            'Be wary of job offers received unsolicited',
            'Verify job postings through company official websites',
            'Legitimate employers never ask for money from candidates'
        ],
        whatToDoIfVictim: [
            'Stop all communication with the scammer immediately',
            'Contact your bank if you shared financial information',
            'File a complaint with the platform where you found the job listing',
            'Report to the cybercrime helpline',
            'Change passwords for any accounts where you shared information'
        ]
    },
    {
        id: 5,
        title: 'Lottery Scams',
        icon: 'fas fa-ticket-alt',
        color: '#ff9800',
        description: 'Lottery scams claim you\'ve won a large prize in a lottery or contest you never entered, requiring you to pay fees or share personal information to claim your winnings.',
        howItWorks: 'Victims receive messages (email, SMS, social media) claiming they\'ve won a lottery, sweepstakes, or prize draw. Since the victim doesn\'t recall entering, the message seems surprising. To "claim" the prize, victims are asked to pay "processing fees," "taxes," or "transfer charges." Some scams also request bank details or OTPs for "verification."',
        warningSigns: [
            'You don\'t recall entering any lottery or contest',
            'Messages from unknown senders claiming big winnings',
            'Requests for upfront payments to release prizes',
            'Pressure to claim within a limited time',
            'Requests for bank details or OTPs',
            'Email addresses or phone numbers from free services'
        ],
        howToAvoid: [
            'Remember: if you didn\'t enter, you can\'t win',
            'Legitimate lotteries never ask winners to pay fees',
            'Never share personal or financial information for prize claims',
            'Verify lottery claims through official lottery websites',
            'Be skeptical of unexpected windfalls'
        ],
        whatToDoIfVictim: [
            'Stop all communication with the scammers immediately',
            'Do not pay any additional fees',
            'Report to the cybercrime portal (cybercrime.gov.in)',
            'Contact your bank if financial information was shared',
            'Change passwords for affected accounts'
        ]
    },
    {
        id: 6,
        title: 'QR Code Scams',
        icon: 'fas fa-mobile-screen-button',
        color: '#607d8b',
        description: 'QR code scams use malicious codes to steal personal information, install malware, or initiate unauthorized financial transactions when victims scan them.',
        howItWorks: 'Scammers place fake QR codes over legitimate ones in public places, send them via message, or create codes that look like they\'re from trusted organizations. When scanned, these codes can redirect to fake websites, download malware, or initiate payment requests. Some codes prompt victims to "scan to receive money" which actually authorizes outgoing transactions.',
        warningSigns: [
            'QR codes in unexpected places or on unsolicited messages',
            'Codes that prompt you to "scan to receive money"',
            'Codes without clear source/organization identification',
            'Codes that redirect to unfamiliar websites',
            'Codes asking for permission to access contacts or location'
        ],
        howToAvoid: [
            'Only scan QR codes from trusted sources',
            'Verify the destination after scanning before taking any action',
            'Be cautious of codes that ask for permissions or payments',
            'Use a QR scanner that shows the URL before opening',
            'Avoid scanning codes from strangers or unsolicited messages'
        ],
        whatToDoIfVictim: [
            'Disconnect from the internet if you scanned a suspicious code',
            'Run a malware scan on your device',
            'Change passwords for important accounts',
            'Contact your bank if financial information may be compromised',
            'Report the incident to the cybercrime helpline'
        ]
    },
    {
        id: 7,
        title: 'Online Shopping Scams',
        icon: 'fas fa-shopping-basket',
        color: '#ffc107',
        description: 'Online shopping scams target consumers looking for deals, delivering counterfeit goods, stealing payment information, or never delivering purchased items at all.',
        howItWorks: 'Scammers create fake e-commerce websites or social media profiles offering popular items at unusually low prices. After payment is made via UPI, credit card, or cash on delivery, victims receive either counterfeit items, inferior quality products, or nothing at all. The website may disappear or provide excuses for non-delivery.',
        warningSigns: [
            'Prices significantly lower than market rate',
            'Newly created websites with no customer reviews',
            'Only payment via UPI or direct bank transfer (no buyer protection)',
            'Poor website design and numerous grammatical errors',
            'Requests for advance payment before shipping',
            'No contact information or only email contact'
        ],
        howToAvoid: [
            'Shop from established, reputable e-commerce platforms',
            'Check customer reviews and ratings before purchasing',
            'Use payment methods with buyer protection (credit cards)',
            'Be wary of deals that seem too good to be true',
            'Verify website legitimacy through independent reviews'
        ],
        whatToDoIfVictim: [
            'Contact your bank or payment provider to dispute the charge',
            'File a complaint with the platform where you shopped',
            'Report to the cybercrime helpline',
            'Change passwords for accounts using same credentials',
            'Monitor your statements for unauthorized charges'
        ]
    },
    {
        id: 8,
        title: 'Social Media Scams',
        icon: 'fas fa-users',
        color: '#795548',
        description: 'Social media scams exploit platforms like Facebook, Instagram, WhatsApp, and Twitter to spread fraud, steal personal information, or trick users into sending money.',
        howItWorks: 'Scammers create fake profiles, hack existing accounts, or use compromised accounts to send messages with scam links, fake giveaways, romance scams, or investment fraud. Common tactics include "too good to be true" offers, impersonation of friends in distress, and fake verification requests.',
        warningSigns: [
            'Messages from "friends" with urgent requests for money',
            'Giveaways requiring you to share or pay to enter',
            'Friend requests from people you already know',
            'Messages with spelling errors or generic greetings',
            'Requests to click links for "verification" or "prizes"',
            'Accounts with few posts but many followers'
        ],
        howToAvoid: [
            'Verify requests for money from friends through other contact methods',
            'Be skeptical of giveaways requiring action or payment',
            'Check friend request authenticity through known contacts',
            'Enable two-factor authentication on social media accounts',
            'Think before clicking links in social media messages'
        ],
        whatToDoIfVictim: [
            'Report the fake profile or compromised account to the platform',
            'Inform friends that your account may have been hacked',
            'Change passwords for all accounts using the same credentials',
            'Enable two-factor authentication immediately',
            'Report to the cybercrime helpline if money was lost'
        ]
    }
];

// Initialize library
function initLibrary() {
    renderLibraryCards();
}

// Render library cards
function renderLibraryCards() {
    const libraryGrid = document.querySelector('.library-grid');
    if (!libraryGrid) return;

    libraryGrid.innerHTML = '';

    libraryData.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'library-card';
        card.innerHTML = `
            <div class="icon">
                <i class="${item.icon}"></i>
            </div>
            <h3>${item.title}</h3>
        `;

        card.addEventListener('click', () => openLibraryDetails(index));
        libraryGrid.appendChild(card);
    });
}

// Open library details
function openLibraryDetails(index) {
    const item = libraryData[index];
    const libraryGrid = document.querySelector('.library-grid');
    if (!libraryGrid) return;

    libraryGrid.innerHTML = `
        <div class="library-card expanded" style="grid-column: 1 / -1;">
            <div class="icon" style="background: linear-gradient(135deg, ${item.color}, darker(${item.color})); color: var(--bg-primary);">
                <i class="${item.icon}"></i>
            </div>
            <h3>${item.title}</h3>
            <p>${item.description}</p>

            <h4>How It Works</h4>
            <p>${item.howItWorks}</p>

            <h4>Warning Signs</h4>
            <ul>
                ${item.warningSigns.map(sign => `<li>⚠️ ${sign}</li>`).join('')}
            </ul>

            <h4>How to Avoid It</h4>
            <ul>
                ${item.howToAvoid.map(tip => `<li>✅ ${tip}</li>`).join('')}
            </ul>

            <h4>What to Do If You Become a Victim</h4>
            <ul>
                ${item.whatToDoIfVictim.map(tip => `<li>🛡️ ${tip}</li>`).join('')}
            </ul>

            <button class="btn btn-secondary" onclick="closeLibraryDetails()" style="width: 100%; margin-top: 20px;">Close</button>
        </div>
    `;
}

// Close library details
function closeLibraryDetails() {
    const libraryGrid = document.querySelector('.library-grid');
    if (libraryGrid) {
        renderLibraryCards();
    }
}

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', initLibrary);