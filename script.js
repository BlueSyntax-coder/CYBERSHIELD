
let currentLanguage = "fr";
const scene = document.getElementById("cyberScene");
const button = document.getElementById("defenseButton");
const statusText = document.getElementById("systemStatus");
const counter = document.getElementById("attackCount");
const dashboardStatus = document.getElementById("dashboardStatus");

let defenseActive = false;
let blockedAttacks = 0;

button.addEventListener("click", function () {

    defenseActive = !defenseActive;

    if (defenseActive) {
    scene.classList.add("active");
    button.textContent = translations[currentLanguage].stop;
statusText.textContent = translations[currentLanguage].active;

    dashboardStatus.textContent = "ACTIVE";
    dashboardStatus.className = "status-active";

} else {
    scene.classList.remove("active");
    button.textContent = translations[currentLanguage].activate;
statusText.textContent = translations[currentLanguage].standby;

    dashboardStatus.textContent = "STANDBY";
    dashboardStatus.className = "status-standby";
}

});

document.querySelectorAll(".virus").forEach(function (virus) {

    virus.addEventListener("animationiteration", function () {

        if (defenseActive) {
            blockedAttacks++;
            const dashboardCounter = document.getElementById("dashboardAttacks");

if (dashboardCounter) {
    dashboardCounter.textContent = blockedAttacks;
}
            counter.textContent = blockedAttacks;
        }

    });

});

// PHISHING DETECTIVE GAME



const emails = [
    {
        sender: "security-alert@fake-login.example",
        subject: "email1Subject",
        message: "email1Message",
        phishing: true,
        explanation: "email1Explanation"
    },
    {
        sender: "newsletter@library.example",
        subject: "email2Subject",
        message: "email2Message",
        phishing: false,
        explanation: "email2Explanation"
    },
    {
        sender: "prize-winner@unknown.example",
        subject: "email3Subject",
        message: "email3Message",
        phishing: true,
        explanation: "email3Explanation"
    }
];



let emailIndex = 0;
let score = 0;
let answered = false;


function showEmail() {
    const email = emails[emailIndex];
    const texts = translations[currentLanguage];

    document.getElementById("sender").textContent = email.sender;
    document.getElementById("subject").textContent = texts[email.subject];
    document.getElementById("emailMessage").textContent = texts[email.message];
    document.getElementById("gameFeedback").textContent = "";
    document.getElementById("gameScore").textContent = score;

    answered = false;
}



function checkPhishing(choice) {
    if (answered) return;

    answered = true;
    const email = emails[emailIndex];
    const feedback = document.getElementById("gameFeedback");
    const texts = translations[currentLanguage];

    if (choice === email.phishing) {
        score++;
        feedback.textContent = texts.correctAnswer + " " + texts[email.explanation];
        feedback.style.background = "#145b3b";
    } else {
        feedback.textContent = texts.wrongAnswer + " " + texts[email.explanation];
        feedback.style.background = "#71343a";
    }

    document.getElementById("gameScore").textContent = score;
}



function nextEmail() {
    const texts = translations[currentLanguage];

    if (!answered) {
        alert(texts.answerFirst);
        return;
    }

    if (emailIndex < emails.length - 1) {
        emailIndex++;
        showEmail();
    } else {
        document.getElementById("gameFeedback").textContent =
            texts.gameFinished + " " + score + " / 3";

        document.querySelector(".phishing-game .next-message").textContent =
            texts.restartGame;

        document.querySelector(".phishing-game .next-message").onclick = function () {
            emailIndex = 0;
            score = 0;
            document.querySelector(".phishing-game .next-message").textContent =
                texts.nextMessage;
            document.querySelector(".phishing-game .next-message").onclick = nextEmail;
            showEmail();
        };
    }
}




/* CYBER QUIZ SYSTEM */


const quizQuestions = [
    {
        question: {
            fr: "Quel est le rôle d'un antivirus ?",
            ar: "ما دور برنامج مكافحة الفيروسات؟",
            en: "What is the role of an antivirus?"
        },
        answers: {
            fr: [
                "Créer des virus",
                "Détecter et supprimer les logiciels malveillants",
                "Augmenter la vitesse d'Internet"
            ],
            ar: [
                "إنشاء الفيروسات",
                "اكتشاف البرامج الضارة وحذفها",
                "زيادة سرعة الإنترنت"
            ],
            en: [
                "Create viruses",
                "Detect and remove malware",
                "Increase Internet speed"
            ]
        },
        correct: 1,
        explanation: {
            fr: "Un antivirus aide à détecter et supprimer les logiciels malveillants.",
            ar: "يساعد برنامج مكافحة الفيروسات على اكتشاف البرامج الضارة وحذفها.",
            en: "An antivirus helps detect and remove malicious software."
        }
    },
    {
        question: {
            fr: "Que signifie Phishing ?",
            ar: "ماذا يعني التصيد الاحتيالي؟",
            en: "What does Phishing mean?"
        },
        answers: {
            fr: [
                "Une technique de fraude pour voler des informations",
                "Un type de clavier",
                "Un logiciel de dessin"
            ],
            ar: [
                "تقنية احتيال لسرقة المعلومات",
                "نوع من لوحات المفاتيح",
                "برنامج للرسم"
            ],
            en: [
                "A fraud technique used to steal information",
                "A type of keyboard",
                "Drawing software"
            ]
        },
        correct: 0,
        explanation: {
            fr: "Le phishing cherche à tromper les utilisateurs pour voler leurs informations.",
            ar: "يهدف التصيد الاحتيالي إلى خداع المستخدمين لسرقة معلوماتهم.",
            en: "Phishing attempts to trick users into revealing their information."
        }
    },
    {
        question: {
            fr: "Quel mot de passe est le plus sécurisé ?",
            ar: "أي كلمة مرور هي الأكثر أمانًا؟",
            en: "Which password is the most secure?"
        },
        answers: {
            fr: ["123456", "maroua123", "T!gR_92#pL8"],
            ar: ["123456", "maroua123", "T!gR_92#pL8"],
            en: ["123456", "maroua123", "T!gR_92#pL8"]
        },
        correct: 2,
        explanation: {
            fr: "Un mot de passe long, unique et varié est plus difficile à deviner.",
            ar: "كلمة المرور الطويلة والفريدة والمتنوعة يصعب تخمينها.",
            en: "A long, unique password with varied characters is harder to guess."
        }
    },
    {
        question: {
            fr: "Quel est le rôle d'un Firewall ?",
            ar: "ما دور جدار الحماية؟",
            en: "What is the role of a Firewall?"
        },
        answers: {
            fr: [
                "Protéger et filtrer le trafic réseau",
                "Nettoyer l'écran",
                "Éteindre l'ordinateur"
            ],
            ar: [
                "حماية حركة مرور الشبكة وتصفيتها",
                "تنظيف الشاشة",
                "إيقاف تشغيل الحاسوب"
            ],
            en: [
                "Protect and filter network traffic",
                "Clean the screen",
                "Turn off the computer"
            ]
        },
        correct: 0,
        explanation: {
            fr: "Le Firewall contrôle les connexions réseau selon des règles de sécurité.",
            ar: "يراقب جدار الحماية اتصالات الشبكة وفق قواعد أمنية.",
            en: "A Firewall controls network connections according to security rules."
        }
    },
    {
        question: {
            fr: "Que faire face à un lien suspect ?",
            ar: "ماذا تفعل عند مواجهة رابط مشبوه؟",
            en: "What should you do when you see a suspicious link?"
        },
        answers: {
            fr: [
                "Cliquer immédiatement",
                "Le partager avec tout le monde",
                "Ne pas cliquer et vérifier son origine"
            ],
            ar: [
                "الضغط عليه فورًا",
                "مشاركته مع الجميع",
                "عدم الضغط عليه والتحقق من مصدره"
            ],
            en: [
                "Click immediately",
                "Share it with everyone",
                "Do not click and verify its source"
            ]
        },
        correct: 2,
        explanation: {
            fr: "Il faut vérifier l'expéditeur et l'adresse du lien avant toute action.",
            ar: "يجب التحقق من المرسل وعنوان الرابط قبل القيام بأي إجراء.",
            en: "You should verify the sender and the link address before taking action."
        }
    }
];


let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;

const questionText = document.getElementById("questionText");
const answerButtons = document.getElementById("answerButtons");
const quizFeedback = document.getElementById("quizFeedback");
const nextQuestion = document.getElementById("nextQuestion");

function displayQuestion() {
    const q = quizQuestions[quizIndex];
    const texts = translations[currentLanguage];

    const questionNumber = document.getElementById("questionNumber");
    const quizPoints = document.getElementById("quizPoints");
    const progressBar = document.getElementById("progressBar");
    const questionText = document.getElementById("questionText");
    const answerButtons = document.getElementById("answerButtons");
    const quizFeedback = document.getElementById("quizFeedback");
    const nextQuestion = document.getElementById("nextQuestion");

    questionNumber.textContent =
        `${texts.questionLabel} ${quizIndex + 1} / ${quizQuestions.length}`;

    quizPoints.textContent = `${texts.scoreLabel} ${quizScore}`;

    progressBar.style.width =
        `${((quizIndex + 1) / quizQuestions.length) * 100}%`;

    questionText.textContent = q.question[currentLanguage];
    quizFeedback.textContent = "";
    answerButtons.innerHTML = "";

    quizAnswered = false;
    nextQuestion.disabled = true;
    nextQuestion.textContent = texts.nextQuestionLabel;

    q.answers[currentLanguage].forEach((answer, index) => {
        const btn = document.createElement("button");

        btn.className = "answer-option";
        btn.textContent = answer;

        btn.addEventListener("click", () => selectAnswer(index));

        answerButtons.appendChild(btn);
    });
}

function selectAnswer(selected) {
    if (quizAnswered) return;

    quizAnswered = true;

    const q = quizQuestions[quizIndex];
    const texts = translations[currentLanguage];

    const answerButtons = document.getElementById("answerButtons");
    const quizFeedback = document.getElementById("quizFeedback");
    const nextQuestion = document.getElementById("nextQuestion");
    const quizPoints = document.getElementById("quizPoints");

    const buttons = answerButtons.querySelectorAll("button");

    buttons.forEach((btn, index) => {
        btn.disabled = true;

        if (index === q.correct) {
            btn.classList.add("correct");
        }
    });

    if (selected === q.correct) {
        quizScore++;
        quizFeedback.textContent =
            texts.correctAnswer + " " + q.explanation[currentLanguage];
    } else {
        buttons[selected].classList.add("wrong");
        quizFeedback.textContent =
            texts.wrongAnswer + " " + q.explanation[currentLanguage];
    }

    quizPoints.textContent = `${texts.scoreLabel} ${quizScore}`;

    nextQuestion.disabled = false;
}

function finishQuiz() {
    const texts = translations[currentLanguage];

    document.querySelector(".quiz-box").innerHTML = `
        <div class="quiz-result">
            <h2>${texts.quizFinished}</h2>
            <strong>${quizScore} / ${quizQuestions.length}</strong>
            <p>${quizScore >= 4
                ? texts.quizExcellent
                : texts.quizKeepLearning
            }</p>
            <button class="next-message" id="restartQuiz">
                ${texts.restartQuizLabel}
            </button>
        </div>
    `;

    document.getElementById("restartQuiz").addEventListener("click", () => {
        quizIndex = 0;
        quizScore = 0;

        document.querySelector(".quiz-box").innerHTML = `
            <div class="quiz-progress">
                <span id="questionNumber"></span>
                <span id="quizPoints"></span>
            </div>
            <div class="progress-track">
                <div id="progressBar"></div>
            </div>
            <h3 id="questionText"></h3>
            <div id="answerButtons" class="answer-buttons"></div>
            <p id="quizFeedback"></p>
            <button id="nextQuestion" class="next-message" disabled>
                ${texts.nextQuestionLabel}
            </button>
        `;

        setupQuiz();
    });
}

function setupQuiz() {
    const nextQuestion = document.getElementById("nextQuestion");

    displayQuestion();

    nextQuestion.addEventListener("click", () => {
        if (!quizAnswered) return;

        if (quizIndex < quizQuestions.length - 1) {
            quizIndex++;
            displayQuestion();
        } else {
            finishQuiz();
        }
    });
}


/* FIREWALL SIMULATION */


const connections = [
    {
        name: {
            fr: "Connexion HTTPS sécurisée",
            ar: "اتصال HTTPS آمن",
            en: "Secure HTTPS connection"
        },
        port: "443",
        safe: true,
        explanation: {
            fr: "HTTPS utilise un chiffrement pour protéger les échanges. Dans cette simulation, cette connexion est autorisée.",
            ar: "يستخدم HTTPS التشفير لحماية البيانات المتبادلة. في هذه المحاكاة، يُسمح بهذا الاتصال.",
            en: "HTTPS uses encryption to protect data exchanges. In this simulation, this connection is allowed."
        }
    },
    {
        name: {
            fr: "Connexion inconnue et suspecte",
            ar: "اتصال مجهول ومشبوه",
            en: "Unknown and suspicious connection"
        },
        port: "Inconnu",
        safe: false,
        explanation: {
            fr: "Une connexion inconnue doit être vérifiée avant toute autorisation.",
            ar: "يجب التحقق من أي اتصال مجهول قبل السماح به.",
            en: "An unknown connection must be checked before it is allowed."
        }
    },
    {
        name: {
            fr: "Connexion FTP non chiffrée",
            ar: "اتصال FTP غير مشفّر",
            en: "Unencrypted FTP connection"
        },
        port: "21",
        safe: false,
        explanation: {
            fr: "FTP classique ne chiffre pas les échanges. Il faut éviter de l'autoriser sans protection adaptée.",
            ar: "بروتوكول FTP التقليدي لا يشفّر البيانات المتبادلة. يجب تجنب السماح به دون حماية مناسبة.",
            en: "Traditional FTP does not encrypt data exchanges. Avoid allowing it without suitable protection."
        }
    },
    {
        name: {
            fr: "Connexion HTTPS vers un service connu",
            ar: "اتصال HTTPS بخدمة معروفة",
            en: "HTTPS connection to a known service"
        },
        port: "443",
        safe: true,
        explanation: {
            fr: "Cette connexion vers un service connu est autorisée dans notre scénario pédagogique.",
            ar: "يُسمح بهذا الاتصال بخدمة معروفة في سيناريو التدريب الخاص بنا.",
            en: "This connection to a known service is allowed in our learning scenario."
        }
    }
];


let connectionIndex = 0;
let firewallAnswered = false;

let firewallScore = 0;
let firewallAnsweredCount = 0;
let firewallAnsweredConnections = new Set();

function updateFirewallStats() {
    document.getElementById("firewallScore").textContent =
        firewallScore;

    document.getElementById("firewallAnswered").textContent =
        `${firewallAnsweredCount} / ${connections.length}`;
}


function displayConnection() {
    const connection = connections[connectionIndex];
    const texts = translations[currentLanguage];

    document.getElementById("connectionType").textContent =
        connection.name[currentLanguage];

    document.getElementById("connectionPort").textContent =
        texts.labPort + " : " + connection.port;

    document.getElementById("firewallResult").textContent = "";

    firewallAnswered = false;
}




function checkFirewall(allow) {
    if (firewallAnswered) return;

    firewallAnswered = true;

    const connection = connections[connectionIndex];
    const result = document.getElementById("firewallResult");
    const texts = translations[currentLanguage];

    // Check whether this connection was answered before
    const isFirstAnswer =
        !firewallAnsweredConnections.has(connectionIndex);

    if (isFirstAnswer) {
        firewallAnsweredConnections.add(connectionIndex);
        firewallAnsweredCount++;
    }

    if (allow === connection.safe) {
        if (isFirstAnswer) {
            firewallScore++;
        }

        result.textContent =
            texts.labCorrect + " " + connection.explanation[currentLanguage];

        result.style.background = "#145b3b";
    } else {
        result.textContent =
            texts.labWrong + " " + connection.explanation[currentLanguage];

        result.style.background = "#71343a";
    }

    updateFirewallStats();
    if (firewallAnsweredCount === connections.length) {
    const nextButton = document.getElementById("nextConnectionButton");
    nextButton.textContent = translations[currentLanguage].labRestart;
    nextButton.setAttribute("data-translate", "labRestart");
}
}





function nextConnection() {
    const nextButton = document.getElementById("nextConnectionButton");
    const texts = translations[currentLanguage];

    if (!firewallAnswered) {
        alert(texts.labChooseAction);
        return;
    }

    // Restart after all connections are answered
    if (firewallAnsweredCount === connections.length) {
        connectionIndex = 0;
        firewallScore = 0;
        firewallAnsweredCount = 0;
        firewallAnsweredConnections.clear();

        nextButton.textContent = texts.labNext;
        nextButton.setAttribute("data-translate", "labNext");

        displayConnection();
        updateFirewallStats();
        return;
    }

    // Move to the next unanswered connection
    connectionIndex = (connectionIndex + 1) % connections.length;

    while (firewallAnsweredConnections.has(connectionIndex)) {
        connectionIndex = (connectionIndex + 1) % connections.length;
    }

    displayConnection();

    if (firewallAnsweredCount === connections.length - 1) {
        nextButton.textContent = texts.labRestart;
        nextButton.setAttribute("data-translate", "labRestart");
    }
}




function showThreat(id) {
    const details = document.getElementById(id);

    details.classList.toggle("show");
}

function showThreat(id) {
    const details = document.getElementById(id);
    details.classList.toggle("show");
}


const challengeQuestions = [
    {
        question: {
            fr: "Vous utilisez le mot de passe 123456. Que devez-vous faire ?",
            ar: "تستخدم كلمة المرور 123456. ماذا يجب أن تفعل؟",
            en: "You use the password 123456. What should you do?"
        },
        options: {
            fr: [
                "Garder le même mot de passe",
                "Créer un mot de passe fort et unique",
                "Partager le mot de passe"
            ],
            ar: [
                "الاحتفاظ بكلمة المرور نفسها",
                "إنشاء كلمة مرور قوية وفريدة",
                "مشاركة كلمة المرور"
            ],
            en: [
                "Keep the same password",
                "Create a strong and unique password",
                "Share the password"
            ]
        },
        correct: 1,
        explanation: {
            fr: "Bonne réponse ! Un mot de passe long et unique protège mieux vos comptes.",
            ar: "إجابة صحيحة! كلمة المرور الطويلة والفريدة تحمي حساباتك بشكل أفضل.",
            en: "Correct! A long and unique password better protects your accounts."
        }
    },
    {
        question: {
            fr: "Vous recevez un email inconnu avec un lien urgent. Que faites-vous ?",
            ar: "تلقيت بريدًا إلكترونيًا مجهولًا يحتوي على رابط عاجل. ماذا تفعل؟",
            en: "You receive an unknown email with an urgent link. What do you do?"
        },
        options: {
            fr: [
                "Cliquer immédiatement",
                "Envoyer vos informations",
                "Vérifier l'expéditeur et le lien"
            ],
            ar: [
                "النقر فورًا على الرابط",
                "إرسال معلوماتك",
                "التحقق من المرسل والرابط"
            ],
            en: [
                "Click immediately",
                "Send your information",
                "Check the sender and the link"
            ]
        },
        correct: 2,
        explanation: {
            fr: "Exact ! Il faut vérifier les liens et l'expéditeur avant de cliquer.",
            ar: "صحيح! يجب التحقق من الروابط والمرسل قبل النقر عليها.",
            en: "Exactly! Always check links and the sender before clicking."
        }
    },
    {
        question: {
            fr: "Comment renforcer la sécurité de votre compte ?",
            ar: "كيف يمكنك تعزيز أمان حسابك؟",
            en: "How can you strengthen your account security?"
        },
        options: {
            fr: [
                "Activer la double authentification",
                "Désactiver la protection",
                "Utiliser un mot de passe simple"
            ],
            ar: [
                "تفعيل المصادقة الثنائية",
                "تعطيل الحماية",
                "استخدام كلمة مرور بسيطة"
            ],
            en: [
                "Enable two-factor authentication",
                "Disable protection",
                "Use a simple password"
            ]
        },
        correct: 0,
        explanation: {
            fr: "Bravo ! La double authentification ajoute une deuxième vérification.",
            ar: "أحسنت! المصادقة الثنائية تضيف خطوة تحقق ثانية.",
            en: "Well done! Two-factor authentication adds a second verification step."
        }
    },
    {
        question: {
            fr: "Windows propose une mise à jour de sécurité. Que faites-vous ?",
            ar: "يقترح Windows تحديثًا أمنيًا. ماذا تفعل؟",
            en: "Windows offers a security update. What do you do?"
        },
        options: {
            fr: [
                "L'ignorer définitivement",
                "La télécharger depuis Windows Update",
                "Supprimer l'antivirus"
            ],
            ar: [
                "تجاهله نهائيًا",
                "تنزيله من Windows Update",
                "حذف برنامج مكافحة الفيروسات"
            ],
            en: [
                "Ignore it permanently",
                "Download it through Windows Update",
                "Remove the antivirus"
            ]
        },
        correct: 1,
        explanation: {
            fr: "Correct ! Les mises à jour corrigent des failles de sécurité.",
            ar: "صحيح! تعمل التحديثات على إصلاح الثغرات الأمنية.",
            en: "Correct! Updates fix security vulnerabilities."
        }
    }
];


let challengeIndex = 0;
let challengePoints = 0;
let challengeAnswered = false;
let challengeLastSelected = null;


function displayChallenge() {
    const q = challengeQuestions[challengeIndex];
    const lang = currentLanguage;

    challengeAnswered = false;

    document.getElementById("challengeQuestion").textContent =
        q.question[lang];

    document.getElementById("challengeProgress").textContent =
        `Question ${challengeIndex + 1} / ${challengeQuestions.length}`;

    document.getElementById("challengePoints").textContent =
        `Score : ${challengePoints}`;

    document.getElementById("challengeFeedback").textContent = "";
    document.getElementById("challengeNext").style.display = "none";
    document.getElementById("challengeOptions").style.display = "flex";

    const optionsBox = document.getElementById("challengeOptions");
    optionsBox.innerHTML = "";

    q.options[lang].forEach((option, index) => {
        const btn = document.createElement("button");
        btn.textContent = option;
        btn.onclick = () => answerChallenge(index);
        optionsBox.appendChild(btn);
    });
}


function answerChallenge(selected) {
    if (challengeAnswered) return;

    challengeAnswered = true;
    challengeLastSelected = selected;

    const q = challengeQuestions[challengeIndex];
    const lang = currentLanguage;

    const messages = {
        fr: {
            correct: "✓ Bonne réponse ! ",
            wrong: "✗ Mauvaise réponse. ",
            score: "Score : "
        },
        ar: {
            correct: "✓ إجابة صحيحة! ",
            wrong: "✗ إجابة خاطئة. ",
            score: "النقاط: "
        },
        en: {
            correct: "✓ Correct answer! ",
            wrong: "✗ Wrong answer. ",
            score: "Score: "
        }
    };

    const buttons = document.querySelectorAll("#challengeOptions button");
    const feedback = document.getElementById("challengeFeedback");

    buttons.forEach((btn, index) => {
        btn.disabled = true;

        if (index === q.correct) {
            btn.style.border = "2px solid #00e676";
        }
    });

    if (selected === q.correct) {
        challengePoints++;
        feedback.textContent = messages[lang].correct + q.explanation[lang];
        feedback.style.color = "#00e676";
    } else {
        buttons[selected].style.border = "2px solid #ff5252";
        feedback.textContent = messages[lang].wrong + q.explanation[lang];
        feedback.style.color = "#ff5252";
    }

    document.getElementById("challengePoints").textContent =
        messages[lang].score + challengePoints;

    const nextBtn = document.getElementById("challengeNext");

    nextBtn.textContent =
        challengeIndex === challengeQuestions.length - 1
            ? (lang === "ar" ? "عرض نتيجتي" : lang === "en" ? "See my result" : "Voir mon résultat")
            : (lang === "ar" ? "السؤال التالي" : lang === "en" ? "Next question" : "Question suivante");

    nextBtn.style.display = "inline-block";
}



function nextChallenge() {
    if (!challengeAnswered) return;

    const lang = currentLanguage;

    const messages = {
        fr: {
            finished: "Terminé",
            score: "Votre score : "
        },
        ar: {
            finished: "انتهى التحدي",
            score: "نتيجتك: "
        },
        en: {
            finished: "Completed",
            score: "Your score: "
        }
    };

    if (challengeIndex < challengeQuestions.length - 1) {
        challengeIndex++;
        displayChallenge();
    } else {
        document.getElementById("challengeOptions").style.display = "none";
        document.getElementById("challengeNext").style.display = "none";
        document.getElementById("challengeQuestion").style.display = "none";
        document.getElementById("challengeFeedback").style.display = "none";

        document.getElementById("challengeProgress").textContent =
            messages[lang].finished;

        document.getElementById("challengeResult").style.display = "block";

        document.getElementById("challengeScore").textContent =
            messages[lang].score + challengePoints + " / " + challengeQuestions.length;
    }
}


function restartChallenge() {
    challengeIndex = 0;
    challengePoints = 0;
    challengeAnswered = false;

    document.getElementById("challengeQuestion").style.display = "block";
    document.getElementById("challengeFeedback").style.display = "block";
    document.getElementById("challengeResult").style.display = "none";

    displayChallenge();
}
displayChallenge();
const translations = {
    fr: {
        accueil: "Accueil",
        menaces: "Menaces",
        protection: "Protection",
        quiz: "Quiz",
        monitor: "CYBERSHIELD MONITOR",
        online: "● SYSTEM ONLINE",
        status: "Protection Status",
        attacks: "Blocked Attacks",
        modules: "Security Modules",
        simulation: "Simulation Status",
        welcome: "BIENVENUE DANS LE MONDE CYBER",
heroTitle: "Protégez votre monde",
heroDigital: "numérique",
heroDescription: "Découvrez les dangers du réseau informatique et apprenez à protéger vos données personnelles.",
startNow: "Commencer maintenant →",
defenseTitle: "CYBER DEFENSE SYSTEM",
protected: "PROTECTED",
blockedLabel: "Attacks blocked",
activate: "ACTIVATE DEFENSE",
stop: "STOP DEFENSE",
standby: "SYSTEM: STANDBY",
active: "SYSTEM: ACTIVE - PROTECTING",
statusActive: "ACTIVE",
statusStandby: "STANDBY",
threatsTitle: "Les menaces informatiques",
threatsSubtitle: "Découvrez les risques qui peuvent menacer votre sécurité",
virusTitle: "Virus informatique",
virusDesc: "Un programme malveillant qui peut endommager votre ordinateur",
learnMore: "En savoir plus",
virusWhat: "Qu'est-ce qu'un virus ?",
virusExplanation: "Un virus informatique est un logiciel malveillant qui peut infecter les fichiers et perturber le fonctionnement d'un ordinateur.",
dangers: "Les dangers :",
virusDanger1: "Supprimer ou modifier des fichiers.",
virusDanger2: "Ralentir l'ordinateur.",
virusDanger3: "Voler certaines informations.",
protectionTitle: "Protection :",
virusProtection: "Utiliser un antivirus et éviter les fichiers inconnus.",
phishingWhat: "Qu'est-ce que le phishing ?",
phishingExplanation: "Le phishing est une technique de fraude qui utilise de faux messages ou sites web pour tromper les utilisateurs.",
phishingSigns: "Les signes :",
phishingSign1: "Un message urgent ou suspect.",
phishingSign2: "Un lien inconnu.",
phishingSign3: "Une demande de mot de passe.",
phishingProtection: "Vérifier l'expéditeur et ne jamais partager ses mots de passe.",
hackingWhat: "Qu'est-ce que le piratage ?",
hackingExplanation: "Le piratage informatique désigne l'accès à un système sans autorisation, souvent dans le but de consulter, modifier ou voler des données.",
hackingRisks: "Les risques :",
hackingRisk1: "Vol de données personnelles.",
hackingRisk2: "Accès aux comptes privés.",
hackingRisk3: "Perte ou modification des fichiers.",
hackingProtection: "Utiliser des mots de passe forts et activer la double authentification.",
adviceTitle: "Conseils de sécurité",
adviceSubtitle: "Protégez vos appareils et vos informations personnelles.",
advice1Title: "1. Utiliser un mot de passe fort",
advice1Desc: "Un mot de passe fort protège vos comptes contre les tentatives de piratage.",
recommendations: "Nos recommandations :",
passwordTip1: "Utilisez au moins 12 caractères.",
passwordTip2: "Mélangez majuscules, minuscules, chiffres et symboles.",
passwordTip3: "Évitez votre nom et votre date de naissance.",
passwordTip4: "Ne réutilisez pas le même mot de passe.",
exampleTitle: "Exemple :",
passwordExample: "Préférez une phrase secrète longue et unique plutôt que 123456.",
advice2Title: "2. Activer la double authentification",
advice2Desc: "La 2FA ajoute une deuxième vérification pour sécuriser votre compte.",
howItWorks: "Comment ça marche ?",
twoFATip1: "Entrez votre mot de passe.",
twoFATip2: "Recevez un code de vérification ou utilisez une application.",
twoFATip3: "Confirmez votre identité.",
whyUseIt: "Pourquoi l'utiliser ?",
twoFAReason: "Même si quelqu'un découvre votre mot de passe, il aura plus de difficulté à accéder à votre compte.",
advice3Title: "3. Éviter les liens suspects",
advice3Desc: "Certains liens peuvent conduire vers de faux sites créés pour voler vos informations.",
dangerSigns: "Les signes de danger :",
linkSign1: "Un message qui demande une action urgente.",
linkSign2: "Une adresse web étrange ou mal orthographiée.",
linkSign3: "Une demande de mot de passe ou de données bancaires.",
linkSign4: "Un expéditeur inconnu.",
whatToDo: "Que faire ?",
linkAction: "Ne cliquez pas. Vérifiez l'adresse du site et contactez l'organisme par un moyen officiel.",
advice4Desc: "Les mises à jour corrigent les failles de sécurité et améliorent le fonctionnement de l'ordinateur.",
phishingTitle: "Phishing",
phishingDesc: "Une technique utilisée pour voler vos informations personnelles.",
hackingTitle: "Piratage informatique",
hackingDesc: "Un accès non autorisé à un système informatique.",
advice4Title: "4. Mettre à jour le système",
bestPractices: "Les bonnes pratiques :",
updateTip1: "Activez les mises à jour automatiques.",
updateTip2: "Mettez à jour Windows et vos logiciels.",
updateTip3: "Utilisez un antivirus à jour.",
updateTip4: "Téléchargez les programmes depuis des sources fiables.",
rememberTitle: "À retenir :",
updateWarning: "Un système non mis à jour peut être plus vulnérable aux nouvelles menaces.",
gameLabel: "JEU CYBER INTERACTIF",
phishingIntro: "Saurez-vous reconnaître un message frauduleux ?",
newMessage: "📩 Nouveau message",
simulation: "Simulation",
fromLabel: "De :",
subjectLabel: "Objet :",
gameQuestion: "Quel est votre choix ?",
fraudulentButton: "⚠️ Message frauduleux",
legitimateButton: "✅ Message légitime",
nextMessage: "Message suivant →",
scoreLabel: "Score :",
email1Subject: "Votre compte sera bloqué !",
email1Message: "Cliquez immédiatement sur ce lien suspect pour éviter la fermeture de votre compte.",
email1Explanation: "Adresse suspecte et message qui cherche à vous faire peur pour vous pousser à agir rapidement.",

email2Subject: "Votre nouveau livre est disponible",
email2Message: "Bonjour ! Votre livre réservé est disponible à la bibliothèque. Consultez votre espace habituel.",
email2Explanation: "Cette simulation présente un message informatif sans demande de mot de passe ni lien suspect.",

email3Subject: "Félicitations ! Vous avez gagné !",
email3Message: "Vous avez gagné un cadeau incroyable. Envoyez votre mot de passe pour recevoir votre prix.",
email3Explanation: "Un service légitime ne doit jamais demander votre mot de passe pour vous remettre un cadeau.",
correctAnswer: "✅ Bonne réponse !",
wrongAnswer: "❌ Mauvaise réponse.",
answerFirst: "Répondez d'abord à la question !",
gameFinished: "🏆 Jeu terminé ! Votre score final :",
restartGame: "Recommencer le jeu ↻",
questionLabel: "Question",
quizFinished: "🏆 QUIZ TERMINÉ !",
quizExcellent: "Excellent ! Vous maîtrisez les bases de la cybersécurité.",
quizKeepLearning: "Continuez à apprendre pour améliorer votre score !",
restartQuizLabel: "Recommencer ↻",
nextQuestionLabel: "Question suivante →",
quizDescription: "Testez vos connaissances en cybersécurité !",
quizLabel: "TESTEZ VOS CONNAISSANCES EN CYBERSÉCURITÉ",
quizTitle: "🧠 CYBER QUIZ",
phishingTitle: "🎣 Phishing Detective",
labLabel: "INTERACTIVE NETWORK SIMULATION",
labTitle: "🧪 SECURITY LAB",
labDescription: "Testez le fonctionnement d'un pare-feu (Firewall).",
labComputer: "Ordinateur",
labNetwork: "Réseau",
labNewConnection: "Nouvelle connexion détectée",
labAllow: "Autoriser",
labBlock: "Bloquer",
labNext: "Connexion suivante →",
labPort: "Port",
labCorrect: "✅ Bonne décision !",
labWrong: "❌ Mauvaise décision.",
labChooseAction: "Choisissez d'abord une action !",
labRestart: "Recommencer ↻",
labScore: "Score",
labAnswered: "Questions répondues",
challengeTitle: "CYBER SECURITY CHALLENGE",
challengeDescription: "Testez vos connaissances en cybersécurité !",
challengeMission: "MISSION : PROTÉGER LE SYSTÈME",
challengeResult: "MISSION TERMINÉE !",
challengeRestart: "Recommencer"
    },

    ar: {
        accueil: "الرئيسية",
        menaces: "التهديدات",
        protection: "الحماية",
        quiz: "اختبار",
        monitor: "مراقبة سايبر شيلد",
        online: "● النظام يعمل",
        status: "حالة الحماية",
        attacks: "الهجمات المحظورة",
        modules: "وحدات الأمن",
        simulation: "حالة المحاكاة",
        welcome: "مرحباً بكم في العالم الرقمي",
heroTitle: "احمِ عالمك",
heroDigital: "الرقمي",
heroDescription: "اكتشف مخاطر الشبكات المعلوماتية وتعلم كيفية حماية بياناتك الشخصية.",
startNow: "ابدأ الآن →",
defenseTitle: "نظام الدفاع السيبراني",
protected: "محمي",
blockedLabel: "الهجمات المحظورة",
activate: "تفعيل الدفاع",
stop: "إيقاف الدفاع",
standby: "النظام: في وضع الاستعداد",
active: "النظام نشط - يقوم بالحماية",
statusActive: "نشط",
statusStandby: "متوقف",
threatsTitle: "التهديدات المعلوماتية",
threatsSubtitle: "اكتشف المخاطر التي قد تهدد أمنك",
virusTitle: "الفيروس المعلوماتي",
virusDesc: "برنامج ضار يمكن أن يتسبب في إتلاف حاسوبك",
learnMore: "اكتشف المزيد",
virusWhat: "ما هو الفيروس؟",
virusExplanation: "الفيروس المعلوماتي برنامج ضار يمكنه إصابة الملفات والتأثير على عمل الحاسوب.",
dangers: "المخاطر:",
virusDanger1: "حذف الملفات أو تعديلها.",
virusDanger2: "إبطاء الحاسوب.",
virusDanger3: "سرقة بعض المعلومات.",
protectionTitle: "الحماية:",
virusProtection: "استخدام مضاد الفيروسات وتجنب الملفات مجهولة المصدر.",
phishingWhat: "ما هو التصيد الاحتيالي؟",
phishingExplanation: "التصيد الاحتيالي أسلوب احتيال يستخدم رسائل أو مواقع ويب مزيفة لخداع المستخدمين.",
phishingSigns: "علامات التصيد:",
phishingSign1: "رسالة مستعجلة أو مشبوهة.",
phishingSign2: "رابط غير معروف.",
phishingSign3: "طلب كلمة المرور.",
phishingProtection: "تحقق من هوية المرسل ولا تشارك كلمات المرور أبداً.",
hackingWhat: "ما هو الاختراق المعلوماتي؟",
hackingExplanation: "الاختراق المعلوماتي هو الدخول إلى نظام دون إذن، غالباً بهدف الاطلاع على البيانات أو تعديلها أو سرقتها.",
hackingRisks: "المخاطر:",
hackingRisk1: "سرقة البيانات الشخصية.",
hackingRisk2: "الوصول إلى الحسابات الخاصة.",
hackingRisk3: "فقدان الملفات أو تعديلها.",
hackingProtection: "استخدم كلمات مرور قوية وفعّلي المصادقة الثنائية.",
adviceTitle: "نصائح أمنية",
adviceSubtitle: "احمي أجهزتك ومعلوماتك الشخصية.",
advice1Title: "1. استخدم كلمة مرور قوية",
advice1Desc: "كلمة المرور القوية تحمي حساباتك من محاولات الاختراق.",
recommendations: "توصياتنا:",
passwordTip1: "استخدم 12 حرفاً على الأقل.",
passwordTip2: "امزج بين الأحرف الكبيرة والصغيرة والأرقام والرموز.",
passwordTip3: "تجنب استخدام اسمك وتاريخ ميلادك.",
passwordTip4: "لا تستخدم كلمة المرور نفسها في عدة حسابات.",
exampleTitle: "مثال:",
passwordExample: "اختار عبارة سرية طويلة وفريدة بدلاً من 123456.",
advice2Title: "2. تفعيل المصادقة الثنائية",
advice2Desc: "تضيف المصادقة الثنائية خطوة تحقق ثانية لحماية حسابك.",
howItWorks: "كيف تعمل؟",
twoFATip1: "أدخل كلمة المرور.",
twoFATip2: "استقبل رمز التحقق أو استخدم تطبيقاً.",
twoFATip3: "أكّد هويتك.",
whyUseIt: "لماذا نستخدمها؟",
twoFAReason: "حتى لو اكتشف شخص ما كلمة مرورك، فسيكون من الصعب عليه الوصول إلى حسابك.",
advice3Title: "3. تجنّب الروابط المشبوهة",
advice3Desc: "قد تقود بعض الروابط إلى مواقع مزيفة أُنشئت لسرقة معلوماتك.",
dangerSigns: "علامات الخطر:",
linkSign1: "رسالة تطلب اتخاذ إجراء عاجل.",
linkSign2: "عنوان موقع غريب أو مكتوب بطريقة خاطئة.",
linkSign3: "طلب كلمة مرور أو بيانات مصرفية.",
linkSign4: "مرسل غير معروف.",
whatToDo: "ماذا تفعل؟",
linkAction: "لا تضغط على الرابط. تحققي من عنوان الموقع وتواصلي مع الجهة عبر وسيلة رسمية.",
advice4Desc: "تعمل التحديثات على إصلاح الثغرات الأمنية وتحسين أداء الحاسوب.",
phishingTitle: "التصيد الاحتيالي",
phishingDesc: "تقنية تُستخدم لسرقة معلوماتك الشخصية.",
hackingTitle: "الاختراق المعلوماتي",
hackingDesc: "دخول غير مصرح به إلى نظام معلوماتي.",
advice4Title: "4. تحديث النظام",
bestPractices: "الممارسات الجيدة:",
updateTip1: "فعّل التحديثات التلقائية.",
updateTip2: "حدّث نظام Windows وبرامجك.",
updateTip3: "استخدم مضاد فيروسات محدّثاً.",
updateTip4: "حمّل البرامج من مصادر موثوقة.",
rememberTitle: "تذكر:",
updateWarning: "قد يكون النظام غير المحدّث أكثر عرضة للتهديدات الجديدة.",
gameLabel: "لعبة تفاعلية في الأمن السيبراني",
phishingIntro: "هل تستطيع التعرّف على رسالة احتيالية؟",
newMessage: "📩 رسالة جديدة",
simulation: "محاكاة",
fromLabel: "من:",
subjectLabel: "الموضوع:",
gameQuestion: "ما اختيارك؟",
fraudulentButton: "⚠️ رسالة احتيالية",
legitimateButton: "✅ رسالة موثوقة",
nextMessage: "الرسالة التالية ←",
scoreLabel: "النتيجة:",
email1Subject: "سيتم إغلاق حسابك!",
email1Message: "اضغط فورًا على هذا الرابط المشبوه لتجنب إغلاق حسابك.",
email1Explanation: "عنوان مشبوه ورسالة تحاول إخافتك ودفعك إلى التصرف بسرعة.",

email2Subject: "كتابك الجديد متاح",
email2Message: "مرحبًا! كتابك المحجوز متاح الآن في المكتبة. يمكنك الاطلاع عليه من حسابك المعتاد.",
email2Explanation: "هذه المحاكاة تعرض رسالة إعلامية لا تطلب كلمة المرور ولا تحتوي على رابط مشبوه.",

email3Subject: "تهانينا! لقد فزت!",
email3Message: "لقد فزت بهدية رائعة. أرسل كلمة مرورك للحصول على جائزتك.",
email3Explanation: "الخدمة الموثوقة لا تطلب منك أبدًا كلمة المرور لتسليمك هدية.",
correctAnswer: "✅ إجابة صحيحة!",
wrongAnswer: "❌ إجابة خاطئة.",
answerFirst: "أجب عن السؤال أولاً!",
gameFinished: "🏆 انتهت اللعبة! نتيجتك النهائية:",
restartGame: "إعادة اللعبة ↻",
questionLabel: "السؤال",
quizFinished: "🏆 انتهى الاختبار!",
quizExcellent: "ممتاز! أنت تتقk أساسيات الأمن السيبراني.",
quizKeepLearning: "واصل التعلم لتحسين نتيجتك!",
restartQuizLabel: "إعادة الاختبار ↻",
nextQuestionLabel: "السؤال التالي ←",
quizDescription: "اختبر معلوماتك في الأمن السيبراني!",
quizLabel: "اختبر معلوماتك في الأمن السيبراني",
quizTitle: "🧠 اختبار الأمن السيبراني",
phishingTitle: "🎣 محقق التصيد الاحتيالي",
labLabel: "محاكاة تفاعلية للشبكة",
labTitle: "🧪 مختبر الأمن السيبراني",
labDescription: "اختبر طريقة عمل جدار الحماية (Firewall).",
labComputer: "الحاسوب",
labNetwork: "الشبكة",
labNewConnection: "تم اكتشاف اتصال جديد",
labAllow: "السماح",
labBlock: "الحظر",
labNext: "الاتصال التالي ←",
labPort: "المنفذ",
labCorrect: "✅ قرار صحيح!",
labWrong: "❌ قرار خاطئ.",
labChooseAction: "اختر إجراءً أولاً!",
labRestart: "إعادة الأسئلة ↻",
labScore: "النقاط",
labAnswered: "الأسئلة المجابة",
challengeTitle: "تحدي الأمن السيبراني",
challengeDescription: "اختبر معلوماتك في الأمن السيبراني!",
challengeMission: "المهمة: حماية النظام",
challengeResult: "اكتملت المهمة!",
challengeRestart: "إعادة المحاولة"
    },

    en: {
        accueil: "Home",
        menaces: "Threats",
        protection: "Protection",
        quiz: "Quiz",
        monitor: "CYBERSHIELD MONITOR",
        online: "● SYSTEM ONLINE",
        status: "Protection Status",
        attacks: "Blocked Attacks",
        modules: "Security Modules",
        simulation: "Simulation Status",
        welcome: "WELCOME TO THE CYBER WORLD",
heroTitle: "Protect your",
heroDigital: "digital world",
heroDescription: "Discover the dangers of computer networks and learn how to protect your personal data.",
startNow: "Get Started →",
defenseTitle: "CYBER DEFENSE SYSTEM",
protected: "PROTECTED",
blockedLabel: "Attacks blocked",
activate: "ACTIVATE DEFENSE",
stop: "STOP DEFENSE",
standby: "SYSTEM: STANDBY",
active: "SYSTEM: ACTIVE - PROTECTING",
statusActive: "ACTIVE",
statusStandby: "STANDBY",
threatsTitle: "Cyber Threats",
threatsSubtitle: "Discover the risks that can threaten your security",
virusTitle: "Computer Virus",
virusDesc: "Malicious software that can damage your computer",
learnMore: "Learn more",
virusWhat: "What is a virus?",
virusExplanation: "A computer virus is malicious software that can infect files and disrupt a computer's operation.",
dangers: "The dangers:",
virusDanger1: "Delete or modify files.",
virusDanger2: "Slow down the computer.",
virusDanger3: "Steal some information.",
protectionTitle: "Protection:",
virusProtection: "Use antivirus software and avoid unknown files.",
phishingWhat: "What is phishing?",
phishingExplanation: "Phishing is a fraud technique that uses fake messages or websites to deceive users.",
phishingSigns: "Warning signs:",
phishingSign1: "An urgent or suspicious message.",
phishingSign2: "An unknown link.",
phishingSign3: "A request for your password.",
phishingProtection: "Check the sender and never share your passwords.",
hackingWhat: "What is hacking?",
hackingExplanation: "Hacking means accessing a system without permission, often to view, modify, or steal data.",
hackingRisks: "The risks:",
hackingRisk1: "Theft of personal data.",
hackingRisk2: "Access to private accounts.",
hackingRisk3: "Loss or modification of files.",
hackingProtection: "Use strong passwords and enable two-factor authentication.",
adviceTitle: "Security Tips",
adviceSubtitle: "Protect your devices and personal information.",
advice1Title: "1. Use a Strong Password",
advice1Desc: "A strong password protects your accounts against hacking attempts.",
recommendations: "Our Recommendations:",
passwordTip1: "Use at least 12 characters.",
passwordTip2: "Mix uppercase and lowercase letters, numbers, and symbols.",
passwordTip3: "Avoid using your name and date of birth.",
passwordTip4: "Never reuse the same password.",
exampleTitle: "Example:",
passwordExample: "Choose a long and unique passphrase instead of 123456.",
advice2Title: "2. Enable Two-Factor Authentication",
advice2Desc: "2FA adds a second verification step to secure your account.",
howItWorks: "How does it work?",
twoFATip1: "Enter your password.",
twoFATip2: "Receive a verification code or use an app.",
twoFATip3: "Confirm your identity.",
whyUseIt: "Why use it?",
twoFAReason: "Even if someone discovers your password, it will be harder for them to access your account.",
advice3Title: "3. Avoid Suspicious Links",
advice3Desc: "Some links may lead to fake websites created to steal your information.",
dangerSigns: "Warning signs:",
linkSign1: "A message asking you to take urgent action.",
linkSign2: "An unusual or misspelled web address.",
linkSign3: "A request for your password or banking details.",
linkSign4: "An unknown sender.",
whatToDo: "What should you do?",
linkAction: "Do not click. Check the website address and contact the organization through an official channel.",
advice4Desc: "Updates fix security vulnerabilities and improve computer performance.",
phishingTitle: "Phishing",
phishingDesc: "A technique used to steal your personal information.",
hackingTitle: "Computer Hacking",
hackingDesc: "Unauthorized access to a computer system.",
advice4Title: "4. Update the System",
bestPractices: "Best practices:",
updateTip1: "Enable automatic updates.",
updateTip2: "Keep Windows and your software up to date.",
updateTip3: "Use an up-to-date antivirus.",
updateTip4: "Download programs from trusted sources.",
rememberTitle: "Remember:",
updateWarning: "An outdated system may be more vulnerable to new threats.",
gameLabel: "INTERACTIVE CYBER GAME",
phishingIntro: "Can you recognize a fraudulent message?",
newMessage: "📩 New message",
simulation: "Simulation",
fromLabel: "From:",
subjectLabel: "Subject:",
gameQuestion: "What is your choice?",
fraudulentButton: "⚠️ Fraudulent message",
legitimateButton: "✅ Legitimate message",
nextMessage: "Next message →",
scoreLabel: "Score:",
email1Subject: "Your account will be blocked!",
email1Message: "Click this suspicious link immediately to avoid having your account closed.",
email1Explanation: "A suspicious address and a message designed to scare you into acting quickly.",

email2Subject: "Your new book is available",
email2Message: "Hello! Your reserved book is available at the library. Check your usual account.",
email2Explanation: "This simulation shows an informative message that does not request a password or contain a suspicious link.",

email3Subject: "Congratulations! You won!",
email3Message: "You have won an amazing gift. Send your password to receive your prize.",
email3Explanation: "A legitimate service should never ask for your password to give you a gift.",
correctAnswer: "✅ Correct answer!",
wrongAnswer: "❌ Wrong answer.",
answerFirst: "Answer the question first!",
gameFinished: "🏆 Game over! Your final score:",
restartGame: "Restart the game ↻",
questionLabel: "Question",
quizFinished: "🏆 QUIZ COMPLETED!",
quizExcellent: "Excellent! You understand the basics of cybersecurity.",
quizKeepLearning: "Keep learning to improve your score!",
restartQuizLabel: "Restart ↻",
nextQuestionLabel: "Next question →",
quizDescription: "Test your cybersecurity knowledge!",
quizLabel: "TEST YOUR CYBER KNOWLEDGE",
quizTitle: "🧠 CYBER QUIZ",
phishingTitle: "🎣 Phishing Detective",
labLabel: "INTERACTIVE NETWORK SIMULATION",
labTitle: "🧪 SECURITY LAB",
labDescription: "Test how a firewall works.",
labComputer: "Computer",
labNetwork: "Network",
labNewConnection: "New connection detected",
labAllow: "Allow",
labBlock: "Block",
labNext: "Next connection →",
labPort: "Port",
labCorrect: "✅ Good decision!",
labWrong: "❌ Wrong decision.",
labChooseAction: "Choose an action first!",
labRestart: "Restart questions ↻",
labScore: "Score",
labAnswered: "Questions Answered",
challengeTitle: "CYBER SECURITY CHALLENGE",
challengeDescription: "Test your cybersecurity knowledge!",
challengeMission: "MISSION: PROTECT THE SYSTEM",
challengeResult: "MISSION COMPLETED!",
challengeRestart: "Restart"
    }
};
function changeLanguage(lang) {
    currentLanguage = lang;

    const texts = translations[lang];

    document.querySelectorAll("[data-translate]").forEach(element => {
        const key = element.getAttribute("data-translate");

        if (texts[key]) {
            element.textContent = texts[key];
        }
    });

    document.documentElement.lang = lang;

    if (lang === "ar") {
        document.body.dir = "rtl";
    } else {
        document.body.dir = "ltr";
    }

    button.textContent = defenseActive
        ? translations[lang].stop
        : translations[lang].activate;

    statusText.textContent = defenseActive
        ? translations[lang].active
        : translations[lang].standby;

    dashboardStatus.textContent = defenseActive
        ? translations[lang].statusActive
        : translations[lang].statusStandby;

    // Update the current phishing email
    const email = emails[emailIndex];

    document.getElementById("sender").textContent = email.sender;
    document.getElementById("subject").textContent = texts[email.subject];
    document.getElementById("emailMessage").textContent = texts[email.message];
    document.getElementById("gameScore").textContent = score;

    // Update Cyber Quiz language
if (document.getElementById("questionText")) {
    const q = quizQuestions[quizIndex];
    const texts = translations[lang];

    document.getElementById("questionNumber").textContent =
        `${texts.questionLabel} ${quizIndex + 1} / ${quizQuestions.length}`;

    document.getElementById("quizPoints").textContent =
        `${texts.scoreLabel} ${quizScore}`;

    document.getElementById("questionText").textContent =
        q.question[lang];

    const buttons = document.querySelectorAll("#answerButtons button");

    buttons.forEach((btn, index) => {
        btn.textContent = q.answers[lang][index];
    });

    document.getElementById("nextQuestion").textContent =
        texts.nextQuestionLabel;
}

    // Update Security Lab language
if (document.getElementById("connectionType")) {
    const connection = connections[connectionIndex];

    document.getElementById("connectionType").textContent =
        connection.name[lang];

    document.getElementById("connectionPort").textContent =
        texts.labPort + " : " + connection.port;
        }

// Update Cyber Security Challenge language
if (document.getElementById("challengeQuestion")) {
    const q = challengeQuestions[challengeIndex];
    const messages = {
        fr: {
            question: "Question",
            score: "Score : ",
            correct: "✓ Bonne réponse ! ",
            wrong: "✗ Mauvaise réponse. ",
            next: "Question suivante",
            result: "Voir mon résultat",
            finished: "Terminé",
            finalScore: "Votre score : "
        },
        ar: {
            question: "السؤال",
            score: "النقاط: ",
            correct: "✓ إجابة صحيحة! ",
            wrong: "✗ إجابة خاطئة. ",
            next: "السؤال التالي",
            result: "عرض نتيجتي",
            finished: "انتهى التحدي",
            finalScore: "نتيجتك: "
        },
        en: {
            question: "Question",
            score: "Score: ",
            correct: "✓ Correct answer! ",
            wrong: "✗ Wrong answer. ",
            next: "Next question",
            result: "See my result",
            finished: "Completed",
            finalScore: "Your score: "
        }
    };

    const m = messages[lang];

    document.getElementById("challengeProgress").textContent =
        m.question + " " + (challengeIndex + 1) + " / " + challengeQuestions.length;

    document.getElementById("challengePoints").textContent =
        m.score + challengePoints;

    document.getElementById("challengeQuestion").textContent =
        q.question[lang];

    const optionsBox = document.getElementById("challengeOptions");
    optionsBox.innerHTML = "";

    q.options[lang].forEach((option, index) => {
        const btn = document.createElement("button");
        btn.textContent = option;
        btn.disabled = challengeAnswered;

        if (challengeAnswered && index === q.correct) {
            btn.style.border = "2px solid #00e676";
        }

        if (challengeAnswered && index === challengeLastSelected && index !== q.correct) {
            btn.style.border = "2px solid #ff5252";
        }

        btn.onclick = () => answerChallenge(index);
        optionsBox.appendChild(btn);
    });

    if (challengeAnswered) {
        document.getElementById("challengeFeedback").textContent =
            (challengeLastSelected === q.correct ? m.correct : m.wrong) + q.explanation[lang];

        document.getElementById("challengeNext").textContent =
            challengeIndex === challengeQuestions.length - 1 ? m.result : m.next;
    }

    if (document.getElementById("challengeResult").style.display === "block") {
        document.getElementById("challengeProgress").textContent = m.finished;
        document.getElementById("challengeScore").textContent =
            m.finalScore + challengePoints + " / " + challengeQuestions.length;
    }
}

}

showEmail();
setupQuiz();
displayConnection();
updateFirewallStats();
console.log("Challenge is working");