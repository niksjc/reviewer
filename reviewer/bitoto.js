const questions = [

  {
    question: "Which definition best describes a 'system' in Systems Engineering?",
    answers: [
      { text: "An integrated set of interoperable elements or entities with specified and bounded capabilities", correct: true },
      { text: "A random collection of parts", correct: false },
      { text: "A single standalone component", correct: false },
      { text: "A process with no inputs", correct: false },
    ]
  },
  {
    question: "What does 'integration of elements' in a system mean?",
    answers: [
      { text: "Components work independently", correct: false },
      { text: "Components interact coherently to produce system behavior", correct: true },
      { text: "Components are isolated", correct: false },
      { text: "Components are only aesthetic", correct: false },
    ]
  },
  {
    question: "What are 'emergent properties'?",
    answers: [
      { text: "Properties of individual components only", correct: false },
      { text: "Higher-level behaviors that arise from interactions among components", correct: true },
      { text: "Boundaries of a system", correct: false },
      { text: "Inputs provided to a system", correct: false },
    ]
  },
  {
    question: "What does 'mission orientation' mean for a system?",
    answers: [
      { text: "A system exists without any purpose", correct: false },
      { text: "A system exists to fulfill specific performance-based objectives", correct: true },
      { text: "A system has no outputs", correct: false },
      { text: "A system always fails", correct: false },
    ]
  },
  {
    question: "Which term describes 'components or building blocks of the system'?",
    answers: [
      { text: "Attributes", correct: false },
      { text: "Entities", correct: true },
      { text: "Feedback", correct: false },
      { text: "Controls", correct: false },
    ]
  },
  {
    question: "Which of the following is an example of an 'input' to a system?",
    answers: [
      { text: "Energy or data provided to the system", correct: true },
      { text: "The system boundary", correct: false },
      { text: "The emergent property", correct: false },
      { text: "Verification activity", correct: false },
    ]
  },
  {
    question: "What is a system 'interface'?",
    answers: [
      { text: "The interconnection and interaction between subsystems (inputs/outputs)", correct: true },
      { text: "A system’s emergent property", correct: false },
      { text: "A type of closed system", correct: false },
      { text: "A manufacturing method", correct: false },
    ]
  },
  {
    question: "Which pair contrasts natural and human-made systems?",
    answers: [
      { text: "Natural systems: intentionally created; Human-made: occur without human design", correct: false },
      { text: "Natural systems: occur without human design; Human-made: intentionally created", correct: true },
      { text: "Both are always closed systems", correct: false },
      { text: "Both are the same thing", correct: false },
    ]
  },
  {
    question: "Which describes an 'open system' vs 'closed system'?",
    answers: [
      { text: "Open: exchanges matter/energy/info with environment; Closed: relatively isolated", correct: true },
      { text: "Open: isolated; Closed: exchanges with environment", correct: false },
      { text: "Both always exchange matter", correct: false },
      { text: "Open systems do not accept inputs", correct: false },
    ]
  },
  {
    question: "What is 'systems thinking' primarily used for?",
    answers: [
      { text: "Viewing problems within the context of the overall system", correct: true },
      { text: "Designing only hardware", correct: false },
      { text: "Ignoring relationships among components", correct: false },
      { text: "Replacing analysis with guesswork", correct: false },
    ]
  },

  // LESSON 2 — SYSTEM DESIGN
  {
    question: "Which component is typically considered the 'client/frontend'?",
    answers: [
      { text: "Part of the system users interact with directly (e.g., browser or app)", correct: true },
      { text: "The database server", correct: false },
      { text: "The networking layer hardware only", correct: false },
      { text: "A manufacturing machine", correct: false },
    ]
  },
  {
    question: "What is the role of the 'server/backend'?",
    answers: [
      { text: "Handles core functionality of the system (business logic, processing)", correct: true },
      { text: "Only displays UI", correct: false },
      { text: "Stores the system boundary", correct: false },
      { text: "Is always an open system", correct: false },
    ]
  },
  {
    question: "What is High-Level Design (HLD)?",
    answers: [
      { text: "A blueprint of overall system architecture and major component interactions", correct: true },
      { text: "Detailed internal code-level design", correct: false },
      { text: "A manufacturing workflow", correct: false },
      { text: "Only a testing plan", correct: false },
    ]
  },
  {
    question: "What is Low-Level Design (LLD)?",
    answers: [
      { text: "Detailed description of how each component is implemented internally", correct: true },
      { text: "A marketing document", correct: false },
      { text: "Same as HLD", correct: false },
      { text: "An emergent property", correct: false },
    ]
  },
  {
    question: "Which design requirement addresses 'ability to handle increased load'?",
    answers: [
      { text: "Scalability", correct: true },
      { text: "Security", correct: false },
      { text: "Usability", correct: false },
      { text: "Maintainability", correct: false },
    ]
  },
  {
    question: "What does 'interoperability' ensure?",
    answers: [
      { text: "That the system works seamlessly with other systems and components", correct: true },
      { text: "That the system is visually pleasing", correct: false },
      { text: "That the system never changes", correct: false },
      { text: "That the system has no interfaces", correct: false },
    ]
  },
  {
    question: "Which factor is primarily concerned with protecting data and preventing unauthorized access?",
    answers: [
      { text: "Security", correct: true },
      { text: "Scalability", correct: false },
      { text: "Usability", correct: false },
      { text: "Performance", correct: false },
    ]
  },
  {
    question: "What is 'Design for Assembly' (DFA)?",
    answers: [
      { text: "Designing products so they are easy to assemble, reducing assembly cost", correct: true },
      { text: "Designing for faster prototyping", correct: false },
      { text: "A testing technique", correct: false },
      { text: "A data flow diagram type", correct: false },
    ]
  },
  {
    question: "Which design approach focuses on making products easier to maintain and repair?",
    answers: [
      { text: "Design for Serviceability", correct: true },
      { text: "Design for Manufacturing", correct: false },
      { text: "Design for Cost", correct: false },
      { text: "Design for Aesthetics", correct: false },
    ]
  },

  // LESSON 3 — ENGINEERING PROCESS
  {
    question: "What is typically the second step after 'Define the problem' in the engineering process?",
    answers: [
      { text: "Conduct research", correct: true },
      { text: "Implement the solution immediately", correct: false },
      { text: "Ignore constraints", correct: false },
      { text: "Delete the problem", correct: false },
    ]
  },
  {
    question: "Why do engineers make assumptions during design?",
    answers: [
      { text: "To simplify the design process and reduce complexity", correct: true },
      { text: "To avoid doing any analysis", correct: false },
      { text: "To increase cost purposely", correct: false },
      { text: "To always guarantee success", correct: false },
    ]
  },
  {
    question: "What does 'Design for Cost' (DFC) prioritize?",
    answers: [
      { text: "Designing products that are cost-effective to improve competitiveness", correct: true },
      { text: "Removing all safety features", correct: false },
      { text: "Only making designs prettier", correct: false },
      { text: "Guaranteeing zero defects", correct: false },
    ]
  },
  {
    question: "What is the main purpose of FMEA?",
    answers: [
      { text: "To identify and mitigate potential failure modes and their effects", correct: true },
      { text: "To delay testing", correct: false },
      { text: "To reduce the number of engineers", correct: false },
      { text: "To design marketing materials", correct: false },
    ]
  },
  {
    question: "Which of these is part of implementing and testing a solution?",
    answers: [
      { text: "Prototyping and testing the chosen solution", correct: true },
      { text: "Skipping validation", correct: false },
      { text: "Ignoring constraints", correct: false },
      { text: "Deleting feedback loops", correct: false },
    ]
  },

  // LESSON 4 — SYSTEM ANALYSIS & DESIGN EVALUATION
  {
    question: "What is the first step in system analysis?",
    answers: [
      { text: "Identify the system", correct: true },
      { text: "Implement changes immediately", correct: false },
      { text: "Model the system without data", correct: false },
      { text: "Skip stakeholder input", correct: false },
    ]
  },
  {
    question: "Which analysis type focuses on how system components function and interact?",
    answers: [
      { text: "Functional analysis", correct: true },
      { text: "Financial analysis", correct: false },
      { text: "Marketing analysis", correct: false },
      { text: "Physical analysis only", correct: false },
    ]
  },
  {
    question: "What does Data Flow Analysis examine?",
    answers: [
      { text: "The flow of data within a system to find bottlenecks and optimize processing", correct: true },
      { text: "Only the hardware design", correct: false },
      { text: "The system’s aesthetic", correct: false },
      { text: "Only human resources", correct: false },
    ]
  },
  {
    question: "What are feedback loops used for in systems?",
    answers: [
      { text: "Providing information to adjust operations", correct: true },
      { text: "Isolating the system from changes", correct: false },
      { text: "Increasing system boundaries", correct: false },
      { text: "Eliminating inputs", correct: false },
    ]
  },
  {
    question: "Which of the following is NOT normally part of design evaluation?",
    answers: [
      { text: "Verification and validation", correct: false },
      { text: "Modeling and simulation", correct: false },
      { text: "Prototyping and testing", correct: false },
      { text: "Deleting requirements without review", correct: true },
    ]
  },
  {
    question: "What is a purpose of modeling and simulation in evaluation?",
    answers: [
      { text: "To predict and analyze system behavior before full implementation", correct: true },
      { text: "To avoid testing entirely", correct: false },
      { text: "To reduce documentation", correct: false },
      { text: "To increase manufacturing cost", correct: false },
    ]
  },
  {
    question: "What is the difference between verification and validation?",
    answers: [
      { text: "Verification checks if the system meets design specs; validation checks if it meets user needs", correct: true },
      { text: "They are identical tasks", correct: false },
      { text: "Verification is only about aesthetics", correct: false },
      { text: "Validation removes functionality", correct: false },
    ]
  },
  {
    question: "Which step follows proposing solutions in the systems engineering process?",
    answers: [
      { text: "Select the best solution", correct: true },
      { text: "Ignore testing", correct: false },
      { text: "Expand constraints without review", correct: false },
      { text: "Delete the requirement", correct: false },
    ]
  },
  {
    question: "What does 'structured analysis' typically do?",
    answers: [
      { text: "Break down a system into smaller, manageable parts for design and evaluation", correct: true },
      { text: "Combine all functions into one", correct: false },
      { text: "Ignore data flow", correct: false },
      { text: "Only focus on marketing", correct: false },
    ]
  },
  {
    question: "Which activity is a typical output of system analysis?",
    answers: [
      { text: "Proposing changes and improvements to the system", correct: true },
      { text: "Reducing stakeholder input", correct: false },
      { text: "Removing the testing phase", correct: false },
      { text: "Designing packaging only", correct: false },
    ]
  },
  {
    question: "Why are design reviews important?",
    answers: [
      { text: "They provide structured feedback and detect issues early", correct: true },
      { text: "They delay development for no reason", correct: false },
      { text: "They replace prototyping", correct: false },
      { text: "They eliminate verification", correct: false },
    ]
  },
  {
    question: "Which of these best describes a 'dynamic system'?",
    answers: [
      { text: "A system that evolves and adapts over time", correct: true },
      { text: "A system that never changes", correct: false },
      { text: "A conceptual model only", correct: false },
      { text: "A system with no outputs", correct: false },
    ]
  },
  {
    question: "What is meant by 'probability of success' in a system context?",
    answers: [
      { text: "Outcomes are not guaranteed but probabilistic due to uncertainty", correct: true },
      { text: "All systems succeed with certainty", correct: false },
      { text: "Systems never work", correct: false },
      { text: "Success is irrelevant", correct: false },
    ]
  }
];

// (Your existing quiz UI code can follow — it already computes passing score using questions.length)

const questionElement = document.getElementById("question");
const passingScore = Math.ceil(questions.length * 0.6);
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz(){
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

function showQuestion(){
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if(answer.correct){
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer);
    });
}

function resetState(){
    nextButton.style.display = "none";
    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e){
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if(isCorrect){
        selectedBtn.classList.add("correct");
        score++;
    }else{
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(button =>{
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    nextButton.style.display = "block";
}

function showScore(){
    resetState();
    const passingScore = Math.ceil(questions.length * 0.6);
    const resultMessage = score >= passingScore ? 
        `🎉 Congratulations! You passed with ${score} out of ${questions.length}!` : 
        `❌ Sorry, you failed. You scored ${score} out of ${questions.length}.`;
    questionElement.innerHTML = resultMessage;
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
}

function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    }else{
        showScore();
    }
}

nextButton.addEventListener("click", ()=>{
    if(currentQuestionIndex < questions.length){
        handleNextButton();
    }else{
        startQuiz();
    }
});

startQuiz();
