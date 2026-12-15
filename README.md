# ScamSense — Think Before You Click

An interactive, browser-based digital scam detection and cybersecurity awareness simulator built with vanilla HTML5, CSS3, and JavaScript.

ScamSense helps learners spot common online frauds—such as phishing links, UPI collect traps, fake delivery notices, and advance-fee job scams—through hands-on case investigations, decision-making scenarios, and instant feedback.

---

## Features

### 1. Scam Investigation Room (Cyber Detective Mode)
Step through **5 simulated case files** across SMS, email, and marketplace chat channels:
- **Case 01:** Fake Delivery Message (SMS Alert)
- **Case 02:** Fake Job Offer (Email Offer)
- **Case 03:** UPI Payment Scam (Marketplace Chat + UPI)
- **Case 04:** Fake Bank Security Alert (Security Email)
- **Case 05:** Official Library Return Reminder (College Portal Email)

Each case follows a 4-step workflow:
1. **Case Briefing** — Review the context, sender metadata, and simulated message exhibit.
2. **Evidence Inspection** — Inspect 4 interactive clue cards per case (inspecting all 4 clues awards a **+10 bonus**).
3. **Investigator Decision** — Classify the case as **Genuine**, **Suspicious**, or **Definitely a Scam** (**+20 pts** for a correct classification).
4. **Investigation Report** — Read why the situation is dangerous or safe, what to do in real life, and a full evidence breakdown.

At the end of all 5 cases, earn an Investigator Rank (out of **150 points**):
- **0–59 pts:** Cyber Rookie
- **60–109 pts:** Scam Detective
- **110–150 pts:** Cyber Expert

### 2. Interactive Scam Simulator
Practice responding safely to **4 realistic scam scenarios** (fake bank KYC alert, WhatsApp lottery prize, UPI refund collect request, and paid work-from-home job offer) with immediate explanations for every choice.

### 3. Suspicious Message Checker
Paste any SMS, WhatsApp text, or email to scan for common scam indicator words (`otp`, `pin`, `urgent`, `won`, `prize`, `click here`, `password`, `blocked`) and receive a low, medium, or high warning summary.

> **Educational Notice:** The Message Checker is a basic client-side keyword scanner built for learning purposes—it is not an AI model or a standalone security tool.

### 4. Cyber IQ Challenge
Test your understanding with **5 case-based multiple-choice questions** connected to the Investigation Room lessons and earn a Cyber IQ rating (*Cyber Beginner*, *Cyber Aware*, or *Cyber Expert*).

### 5. Digital Safety Tips
A quick-reference guide covering 6 everyday threat categories:
- Phishing Scams
- UPI Fraud
- OTP Fraud
- Fake Job Offers
- QR Code Scams
- Online Shopping Scams

---

## Project Structure

```text
ScamSense/
├── index.html   # Page layout and all interactive sections
├── style.css    # Responsive dark cybersecurity theme & component styles
├── script.js    # Investigation Room, Simulator, Message Checker, and Quiz logic
├── LICENSE      # MIT License
└── README.md    # Project documentation
```

---

## Tech Stack

- **HTML5** — Semantic structure and accessible interactive controls
- **CSS3** — Custom properties, CSS Grid/Flexbox, responsive layout, and Google Fonts (`Inter` & `Space Grotesk`)
- **JavaScript (Vanilla)** — Beginner-friendly DOM manipulation and state management with zero external dependencies or build steps

---

## Getting Started

No installation, package manager, or build tool is required.

1. Clone the repository:
   ```bash
   git clone https://github.com/santhosh2312-sketch/ScamSense.git
   ```
2. Open the project folder and launch `index.html` directly in any modern web browser (or serve it with a local static server such as VS Code Live Server).

---

## Disclaimer

All sender names, phone numbers, and `.example` URLs in ScamSense are fictional and created strictly for educational awareness.

---

## License

This project is licensed under the [MIT License](LICENSE).
