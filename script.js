/* ===============================================
   QUIZ PLATFORM - MAIN APPLICATION LOGIC
   =============================================== */

// ===============================================
// STATE MANAGEMENT
// ===============================================
const appState = {
  currentCategory: null,
  currentQuestionIndex: 0,
  userAnswers: [],
  score: 0,
  timerInterval: null,
  timeRemaining: 0,
  quizStartTime: null,
  quizData: null
};

// ===============================================
// DOM ELEMENTS
// ===============================================
const elements = {
  // Screens
  homeScreen: document.getElementById('homeScreen'),
  quizScreen: document.getElementById('quizScreen'),
  resultsScreen: document.getElementById('resultsScreen'),
  
  // Home Screen
  categoriesGrid: document.getElementById('categoriesGrid'),
  logoLink: document.getElementById('logoLink'),
  
  // Quiz Screen
  quizCategoryBadge: document.getElementById('quizCategoryBadge'),
  categoryIconQuiz: document.getElementById('categoryIconQuiz'),
  categoryNameQuiz: document.getElementById('categoryNameQuiz'),
  timerDisplay: document.getElementById('timerDisplay'),
  progressText: document.getElementById('progressText'),
  progressPercentage: document.getElementById('progressPercentage'),
  progressFill: document.getElementById('progressFill'),
  questionNumber: document.getElementById('questionNumber'),
  questionText: document.getElementById('questionText'),
  answersGrid: document.getElementById('answersGrid'),
  prevBtn: document.getElementById('prevBtn'),
  nextBtn: document.getElementById('nextBtn'),
  nextBtnText: document.getElementById('nextBtnText'),
  quitBtn: document.getElementById('quitBtn'),
  
  // Results Screen
  resultsIcon: document.getElementById('resultsIcon'),
  resultsTitle: document.getElementById('resultsTitle'),
  resultsMessage: document.getElementById('resultsMessage'),
  scorePercentage: document.getElementById('scorePercentage'),
  correctCount: document.getElementById('correctCount'),
  incorrectCount: document.getElementById('incorrectCount'),
  totalQuestions: document.getElementById('totalQuestions'),
  questionsReviewList: document.getElementById('questionsReviewList'),
  homeBtn: document.getElementById('homeBtn'),
  retryBtn: document.getElementById('retryBtn'),
  
  // Theme Toggle
  themeToggle: document.getElementById('themeToggle'),
  themeIcon: document.getElementById('themeIcon')
};

// ===============================================
// INITIALIZATION
// ===============================================
function init() {
  // Load theme preference
  loadThemePreference();
  
  // Render category cards
  renderCategories();
  
  // Setup event listeners
  setupEventListeners();
}

// ===============================================
// THEME MANAGEMENT
// ===============================================
function loadThemePreference() {
  const savedTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';
  
  document.documentElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
  updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
  elements.themeIcon.textContent = theme === 'light' ? '🌙' : '☀️';
}

// ===============================================
// CATEGORY RENDERING
// ===============================================
function renderCategories() {
  const categoriesHTML = Object.entries(quizData).map(([key, category]) => {
    return `
      <div class="category-card" 
           data-category="${key}" 
           style="--category-color: ${category.color}">
        <span class="category-icon">${category.icon}</span>
        <h3 class="category-name">${category.name}</h3>
        <div class="category-info">
          <span>📝 ${category.questions.length} Questions</span>
          <span>⏱️ ${category.timePerQuestion}s each</span>
        </div>
      </div>
    `;
  }).join('');
  
  elements.categoriesGrid.innerHTML = categoriesHTML;
  
  // Add click listeners to category cards
  document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', () => {
      const categoryKey = card.dataset.category;
      startQuiz(categoryKey);
    });
  });
}

// ===============================================
// QUIZ FLOW MANAGEMENT
// ===============================================
function startQuiz(categoryKey) {
  // Initialize quiz state
  appState.currentCategory = categoryKey;
  appState.currentQuestionIndex = 0;
  appState.userAnswers = [];
  appState.score = 0;
  appState.quizData = quizData[categoryKey];
  appState.quizStartTime = Date.now();
  
  // Update UI
  const category = quizData[categoryKey];
  elements.categoryIconQuiz.textContent = category.icon;
  elements.categoryNameQuiz.textContent = category.name;
  elements.quizCategoryBadge.style.background = `linear-gradient(135deg, ${category.color}, ${adjustColor(category.color, -20)})`;
  
  // Show quiz screen
  showScreen('quiz');
  
  // Load first question
  loadQuestion();
}

function loadQuestion() {
  const question = appState.quizData.questions[appState.currentQuestionIndex];
  const questionNum = appState.currentQuestionIndex + 1;
  const totalQuestions = appState.quizData.questions.length;
  
  // Update question display
  elements.questionNumber.textContent = `Question ${questionNum}`;
  elements.questionText.textContent = question.question;
  
  // Update progress
  const progressPercent = (questionNum / totalQuestions) * 100;
  elements.progressText.textContent = `Question ${questionNum} of ${totalQuestions}`;
  elements.progressPercentage.textContent = `${Math.round(progressPercent)}%`;
  elements.progressFill.style.width = `${progressPercent}%`;
  
  // Render answer options
  renderAnswers(question);
  
  // Update navigation buttons
  elements.prevBtn.disabled = appState.currentQuestionIndex === 0;
  
  if (appState.currentQuestionIndex === totalQuestions - 1) {
    elements.nextBtnText.textContent = 'Submit Quiz';
  } else {
    elements.nextBtnText.textContent = 'Next →';
  }
  
  // Start timer
  startTimer();
  
  // Add animation to question card
  elements.questionCard.classList.remove('slide-in');
  void elements.questionCard.offsetWidth; // Trigger reflow
  elements.questionCard.classList.add('slide-in');
}

function renderAnswers(question) {
  const selectedAnswer = appState.userAnswers[appState.currentQuestionIndex];
  
  const answersHTML = question.options.map((option, index) => {
    const isSelected = selectedAnswer === index;
    return `
      <label class="answer-option ${isSelected ? 'selected' : ''}" data-index="${index}">
        <input type="radio" 
               name="answer" 
               value="${index}" 
               ${isSelected ? 'checked' : ''}>
        <span class="answer-text">${option}</span>
      </label>
    `;
  }).join('');
  
  elements.answersGrid.innerHTML = answersHTML;
  
  // Add click listeners to answer options
  document.querySelectorAll('.answer-option').forEach(option => {
    option.addEventListener('click', () => {
      selectAnswer(parseInt(option.dataset.index));
    });
  });
}

function selectAnswer(answerIndex) {
  // Save answer
  appState.userAnswers[appState.currentQuestionIndex] = answerIndex;
  
  // Update UI
  document.querySelectorAll('.answer-option').forEach(option => {
    option.classList.remove('selected');
  });
  
  const selectedOption = document.querySelector(`.answer-option[data-index="${answerIndex}"]`);
  if (selectedOption) {
    selectedOption.classList.add('selected');
  }
}

function nextQuestion() {
  const totalQuestions = appState.quizData.questions.length;
  
  // Check if answer is selected
  if (appState.userAnswers[appState.currentQuestionIndex] === undefined) {
    alert('Please select an answer before proceeding.');
    return;
  }
  
  // Stop timer
  stopTimer();
  
  // Check if this is the last question
  if (appState.currentQuestionIndex === totalQuestions - 1) {
    // Quiz completed
    calculateResults();
    showResults();
  } else {
    // Move to next question
    appState.currentQuestionIndex++;
    loadQuestion();
  }
}

function previousQuestion() {
  if (appState.currentQuestionIndex > 0) {
    stopTimer();
    appState.currentQuestionIndex--;
    loadQuestion();
  }
}

function quitQuiz() {
  if (confirm('Are you sure you want to quit? Your progress will be lost.')) {
    stopTimer();
    resetQuiz();
    showScreen('home');
  }
}

function resetQuiz() {
  appState.currentCategory = null;
  appState.currentQuestionIndex = 0;
  appState.userAnswers = [];
  appState.score = 0;
  appState.quizData = null;
}

// ===============================================
// TIMER MANAGEMENT
// ===============================================
function startTimer() {
  // Stop any existing timer
  stopTimer();
  
  // Set initial time
  appState.timeRemaining = appState.quizData.timePerQuestion;
  updateTimerDisplay();
  
  // Start countdown
  appState.timerInterval = setInterval(() => {
    appState.timeRemaining--;
    updateTimerDisplay();
    
    // Check if time is running out
    if (appState.timeRemaining <= 5) {
      elements.timerDisplay.classList.add('warning');
    }
    
    // Check if time is up
    if (appState.timeRemaining <= 0) {
      stopTimer();
      handleTimeUp();
    }
  }, 1000);
}

function stopTimer() {
  if (appState.timerInterval) {
    clearInterval(appState.timerInterval);
    appState.timerInterval = null;
  }
  elements.timerDisplay.classList.remove('warning');
}

function updateTimerDisplay() {
  const minutes = Math.floor(appState.timeRemaining / 60);
  const seconds = appState.timeRemaining % 60;
  elements.timerDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function handleTimeUp() {
  alert('Time is up for this question!');
  
  // If no answer selected, record as unanswered
  if (appState.userAnswers[appState.currentQuestionIndex] === undefined) {
    appState.userAnswers[appState.currentQuestionIndex] = -1; // -1 indicates no answer
  }
  
  // Move to next question or finish quiz
  if (appState.currentQuestionIndex === appState.quizData.questions.length - 1) {
    calculateResults();
    showResults();
  } else {
    appState.currentQuestionIndex++;
    loadQuestion();
  }
}

// ===============================================
// RESULTS CALCULATION
// ===============================================
function calculateResults() {
  let correctAnswers = 0;
  let incorrectAnswers = 0;
  
  appState.quizData.questions.forEach((question, index) => {
    const userAnswer = appState.userAnswers[index];
    if (userAnswer === question.correctAnswer) {
      correctAnswers++;
    } else {
      incorrectAnswers++;
    }
  });
  
  appState.score = correctAnswers;
  
  return {
    correct: correctAnswers,
    incorrect: incorrectAnswers,
    total: appState.quizData.questions.length,
    percentage: Math.round((correctAnswers / appState.quizData.questions.length) * 100)
  };
}

function renderQuestionReview() {
  const reviewHTML = appState.quizData.questions.map((question, index) => {
    const userAnswer = appState.userAnswers[index];
    const isCorrect = userAnswer === question.correctAnswer;
    const userAnswerText = userAnswer >= 0 && userAnswer < question.options.length 
      ? question.options[userAnswer] 
      : 'No answer';
    const correctAnswerText = question.options[question.correctAnswer];
    
    return `
      <div class="review-item ${isCorrect ? 'correct' : 'incorrect'}">
        <div class="review-item-header">
          <span class="review-question-number">Question ${index + 1}</span>
          <span class="review-status ${isCorrect ? 'correct' : 'incorrect'}">
            <span class="review-answer-icon">${isCorrect ? '✓' : '✗'}</span>
            ${isCorrect ? 'Correct' : 'Incorrect'}
          </span>
        </div>
        
        <div class="review-question-text">${question.question}</div>
        
        <div class="review-answers">
          <div class="review-answer-row user-answer ${isCorrect ? '' : 'wrong'}">
            <span class="review-answer-label">
              <span class="review-answer-icon">${isCorrect ? '✓' : '✗'}</span>
              Your Answer:
            </span>
            <span class="review-answer-text">${userAnswerText}</span>
          </div>
          
          ${!isCorrect ? `
            <div class="review-answer-row correct-answer">
              <span class="review-answer-label">
                <span class="review-answer-icon">✓</span>
                Correct Answer:
              </span>
              <span class="review-answer-text">${correctAnswerText}</span>
            </div>
          ` : ''}
        </div>
      </div>
    `;
  }).join('');
  
  elements.questionsReviewList.innerHTML = reviewHTML;
}

function showResults() {
  const results = calculateResults();
  
  // Stop timer if still running
  stopTimer();
  
  // Update results display
  elements.scorePercentage.textContent = `${results.percentage}%`;
  elements.correctCount.textContent = results.correct;
  elements.incorrectCount.textContent = results.incorrect;
  elements.totalQuestions.textContent = results.total;
  
  // Customize message based on score
  if (results.percentage >= 90) {
    elements.resultsIcon.textContent = '🏆';
    elements.resultsTitle.textContent = 'Outstanding!';
    elements.resultsMessage.textContent = 'You are a true QuizMaster!';
  } else if (results.percentage >= 70) {
    elements.resultsIcon.textContent = '🎉';
    elements.resultsTitle.textContent = 'Great Job!';
    elements.resultsMessage.textContent = 'You have excellent knowledge!';
  } else if (results.percentage >= 50) {
    elements.resultsIcon.textContent = '👍';
    elements.resultsTitle.textContent = 'Good Effort!';
    elements.resultsMessage.textContent = 'Keep practicing to improve!';
  } else {
    elements.resultsIcon.textContent = '📚';
    elements.resultsTitle.textContent = 'Nice Try!';
    elements.resultsMessage.textContent = 'Study more and try again!';
  }
  
  // Render question review
  renderQuestionReview();
  
  // Show results screen
  showScreen('results');
}

function retryQuiz() {
  if (appState.currentCategory) {
    startQuiz(appState.currentCategory);
  }
}

// ===============================================
// SCREEN NAVIGATION
// ===============================================
function showScreen(screenName) {
  // Hide all screens
  elements.homeScreen.classList.add('hidden');
  elements.quizScreen.classList.add('hidden');
  elements.resultsScreen.classList.add('hidden');
  
  // Show selected screen
  switch(screenName) {
    case 'home':
      elements.homeScreen.classList.remove('hidden');
      break;
    case 'quiz':
      elements.quizScreen.classList.remove('hidden');
      break;
    case 'results':
      elements.resultsScreen.classList.remove('hidden');
      break;
  }
  
  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===============================================
// EVENT LISTENERS
// ===============================================
function setupEventListeners() {
  // Logo click - go to home
  elements.logoLink.addEventListener('click', (e) => {
    e.preventDefault();
    if (!elements.homeScreen.classList.contains('hidden')) {
      return; // Already on home
    }
    
    if (!elements.quizScreen.classList.contains('hidden')) {
      if (confirm('Are you sure you want to quit? Your progress will be lost.')) {
        stopTimer();
        resetQuiz();
        showScreen('home');
      }
    } else {
      resetQuiz();
      showScreen('home');
    }
  });
  
  // Theme toggle
  elements.themeToggle.addEventListener('click', toggleTheme);
  
  // Quiz navigation buttons
  elements.prevBtn.addEventListener('click', previousQuestion);
  elements.nextBtn.addEventListener('click', nextQuestion);
  elements.quitBtn.addEventListener('click', quitQuiz);
  
  // Results buttons
  elements.homeBtn.addEventListener('click', () => {
    resetQuiz();
    showScreen('home');
  });
  
  elements.retryBtn.addEventListener('click', retryQuiz);
  
  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    // Only handle shortcuts on quiz screen
    if (!elements.quizScreen.classList.contains('hidden')) {
      if (e.key === 'ArrowLeft' && !elements.prevBtn.disabled) {
        previousQuestion();
      } else if (e.key === 'ArrowRight') {
        nextQuestion();
      } else if (e.key >= '1' && e.key <= '4') {
        const answerIndex = parseInt(e.key) - 1;
        const question = appState.quizData.questions[appState.currentQuestionIndex];
        if (answerIndex < question.options.length) {
          selectAnswer(answerIndex);
        }
      }
    }
  });
}

// ===============================================
// UTILITY FUNCTIONS
// ===============================================
function adjustColor(color, amount) {
  // Simple color adjustment helper
  return color + '20'; // Add transparency as fallback
}

// ===============================================
// START APPLICATION
// ===============================================
// Wait for DOM to be fully loaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
