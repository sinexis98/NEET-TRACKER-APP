// NEET PG Study Planner Application Logic

// Application Data
const appData = {
  "studyPlan": {
    "months": [
      {
        "month": 1,
        "name": "Foundation Phase 1",
        "subjects": "General Medicine (Complete)",
        "studyHours": {"fullTime": "10-12h", "partTime": "6-8h", "intensive": "8-10h"},
        "mcqDaily": {"beginner": "50-100", "intermediate": "100-150", "working": "80-120"},
        "mockTests": "0-1 (Focus on learning)",
        "milestone": "Complete 1 major subject | 60% MCQ accuracy"
      },
      {
        "month": 2,
        "name": "Foundation Phase 2",
        "subjects": "Surgery + Pathology (Part 1)",
        "studyHours": {"fullTime": "10-12h", "partTime": "6-8h", "intensive": "8-10h"},
        "mcqDaily": {"beginner": "80-130", "intermediate": "130-180", "working": "100-150"},
        "mockTests": "1-2 (Baseline assessment)",
        "milestone": "Complete 2 major subjects | 65% MCQ accuracy"
      },
      {
        "month": 3,
        "name": "Foundation Phase 3",
        "subjects": "Pathology (Complete) + Pharmacology",
        "studyHours": {"fullTime": "11-13h", "partTime": "7-9h", "intensive": "9-11h"},
        "mcqDaily": {"beginner": "100-150", "intermediate": "150-200", "working": "120-170"},
        "mockTests": "2-3 (Pattern recognition)",
        "milestone": "Complete 60% syllabus | 70% MCQ accuracy"
      },
      {
        "month": 4,
        "name": "Foundation Phase 4",
        "subjects": "OBGYN + Microbiology + PSM",
        "studyHours": {"fullTime": "11-13h", "partTime": "7-9h", "intensive": "9-11h"},
        "mcqDaily": {"beginner": "120-180", "intermediate": "180-230", "working": "140-190"},
        "mockTests": "2-4 (Progress tracking)",
        "milestone": "Complete 80% syllabus | 75% MCQ accuracy"
      },
      {
        "month": 5,
        "name": "Integration Phase 1", 
        "subjects": "Major Subjects Revision + Biochemistry",
        "studyHours": {"fullTime": "12-14h", "partTime": "8-10h", "intensive": "10-12h"},
        "mcqDaily": {"beginner": "150-200", "intermediate": "200-250", "working": "170-220"},
        "mockTests": "4-6 (Regular practice)",
        "milestone": "2nd read started | 80% mock accuracy"
      },
      {
        "month": 6,
        "name": "Integration Phase 2",
        "subjects": "All Subjects 2nd Read + Pediatrics", 
        "studyHours": {"fullTime": "12-14h", "partTime": "8-10h", "intensive": "10-12h"},
        "mcqDaily": {"beginner": "180-250", "intermediate": "250-300", "working": "200-250"},
        "mockTests": "4-6 (Consistency building)",
        "milestone": "Full syllabus covered | 85% mock accuracy"
      },
      {
        "month": 7,
        "name": "Consolidation Phase 1",
        "subjects": "High-Yield Topics + Speed Building",
        "studyHours": {"fullTime": "13-15h", "partTime": "9-11h", "intensive": "11-13h"},
        "mcqDaily": {"beginner": "200-300", "intermediate": "300-400", "working": "250-300"},
        "mockTests": "6-8 (Speed optimization)",
        "milestone": "Speed optimized | 87% mock accuracy"
      },
      {
        "month": 8,
        "name": "Consolidation Phase 2",
        "subjects": "Minor Subjects + Advanced Practice",
        "studyHours": {"fullTime": "13-15h", "partTime": "9-11h", "intensive": "11-13h"},
        "mcqDaily": {"beginner": "250-350", "intermediate": "350-450", "working": "300-400"},
        "mockTests": "8-10 (Peak performance)",
        "milestone": "All topics mastered | 90% mock accuracy"
      },
      {
        "month": 9,
        "name": "Final Revision & Exam Prep",
        "subjects": "Final Review + Peak Performance",
        "studyHours": {"fullTime": "14-16h", "partTime": "10-12h", "intensive": "12-14h"},
        "mcqDaily": "300-400 (All levels for exam readiness)",
        "mockTests": "10+ (Final preparation)",
        "milestone": "Exam ready | 92%+ mock accuracy"
      }
    ]
  },
  "subjects": [
    {"name": "General Medicine", "weightage": 16, "days": 20, "priority": "Very High", "mcqPriority": "Daily Heavy"},
    {"name": "Surgery", "weightage": 13, "days": 18, "priority": "Very High", "mcqPriority": "Daily Heavy"},
    {"name": "Pathology", "weightage": 11, "days": 16, "priority": "Very High", "mcqPriority": "Daily Heavy"},
    {"name": "Pharmacology", "weightage": 9, "days": 13, "priority": "High", "mcqPriority": "Daily Moderate"},
    {"name": "OBGYN", "weightage": 9, "days": 13, "priority": "High", "mcqPriority": "Daily Moderate"},
    {"name": "Microbiology", "weightage": 7, "days": 10, "priority": "High", "mcqPriority": "Daily Moderate"},
    {"name": "PSM", "weightage": 7, "days": 10, "priority": "High", "mcqPriority": "Daily Light"},
    {"name": "Anatomy", "weightage": 5, "days": 8, "priority": "Medium", "mcqPriority": "Alternate Days"},
    {"name": "Physiology", "weightage": 5, "days": 8, "priority": "Medium", "mcqPriority": "Alternate Days"},
    {"name": "Biochemistry", "weightage": 5, "days": 7, "priority": "Medium", "mcqPriority": "Alternate Days"},
    {"name": "Pediatrics", "weightage": 5, "days": 7, "priority": "Medium", "mcqPriority": "Alternate Days"},
    {"name": "ENT", "weightage": 3, "days": 5, "priority": "Low", "mcqPriority": "Weekly"},
    {"name": "Ophthalmology", "weightage": 3, "days": 4, "priority": "Low", "mcqPriority": "Weekly"},
    {"name": "Dermatology", "weightage": 3, "days": 4, "priority": "Low", "mcqPriority": "Weekly"},
    {"name": "Orthopedics", "weightage": 3, "days": 4, "priority": "Low", "mcqPriority": "Weekly"},
    {"name": "Anesthesia", "weightage": 3, "days": 4, "priority": "Low", "mcqPriority": "Weekly"},
    {"name": "Radiology", "weightage": 3, "days": 4, "priority": "Low", "mcqPriority": "Weekly"},
    {"name": "Psychiatry", "weightage": 2, "days": 3, "priority": "Very Low", "mcqPriority": "Bi-weekly"},
    {"name": "Forensic Medicine", "weightage": 2, "days": 3, "priority": "Very Low", "mcqPriority": "Bi-weekly"}
  ],
  "userTypes": [
    {
      "type": "Full-Time Student",
      "studyHours": "10-15 hours daily",
      "wakeTime": "6:00 AM",
      "studyBlocks": "Morning: 4h | Afternoon: 4h | Evening: 3h",
      "mcqSessions": "2 sessions: Post-lunch + Evening",
      "challenges": "Maintaining consistency | Avoiding burnout"
    },
    {
      "type": "Working Professional", 
      "studyHours": "6-10 hours daily",
      "wakeTime": "5:30 AM",
      "studyBlocks": "Early Morning: 2h | Evening: 4h | Night: 2h",
      "mcqSessions": "2 sessions: Morning + Night",
      "challenges": "Time management | Work-study balance"
    },
    {
      "type": "Intensive Preparation",
      "studyHours": "12-16 hours daily", 
      "wakeTime": "5:00 AM",
      "studyBlocks": "Morning: 5h | Afternoon: 4h | Evening: 4h",
      "mcqSessions": "3 sessions: Mid-morning + Afternoon + Night",
      "challenges": "Avoiding burnout | Maintaining peak performance"
    },
    {
      "type": "Part-Time Preparation",
      "studyHours": "6-8 hours daily",
      "wakeTime": "6:30 AM", 
      "studyBlocks": "Morning: 3h | Evening: 4h",
      "mcqSessions": "2 sessions: Afternoon + Evening",
      "challenges": "Limited time | Maximizing efficiency"
    }
  ],
  "mockTestProgression": [
    {"month": 1, "tests": "0-1", "targetScore": "N/A - Learning", "percentile": "Learning Phase", "focus": "Concept gaps identification"},
    {"month": 2, "tests": "1-2", "targetScore": "30-50 correct", "percentile": "10-30th", "focus": "Major weakness areas"},
    {"month": 3, "tests": "2-3", "targetScore": "50-70 correct", "percentile": "30-50th", "focus": "Pattern recognition"},
    {"month": 4, "tests": "2-4", "targetScore": "70-90 correct", "percentile": "50-65th", "focus": "Speed and accuracy balance"},
    {"month": 5, "tests": "4-6", "targetScore": "90-110 correct", "percentile": "65-75th", "focus": "Cross-subject integration"},
    {"month": 6, "tests": "4-6", "targetScore": "110-130 correct", "percentile": "75-85th", "focus": "High-yield topic mastery"},
    {"month": 7, "tests": "6-8", "targetScore": "130-150 correct", "percentile": "85-90th", "focus": "Exam strategy optimization"},
    {"month": 8, "tests": "8-10", "targetScore": "150-170 correct", "percentile": "90-95th", "focus": "Peak performance maintenance"},
    {"month": 9, "tests": "10+", "targetScore": "170+ correct", "percentile": "95-99th", "focus": "Confidence and temperament"}
  ]
};

// Application State
let appState = {
  currentStep: 1,
  userType: '',
  studyHours: 10,
  prepLevel: '',
  targetRank: '',
  examDate: '',
  currentMonth: new Date().getMonth(),
  currentYear: new Date().getFullYear(),
  timerRunning: false,
  timerSeconds: 0,
  timerInterval: null,
  currentSubjectFilter: 'all'
};

// Utility Functions
function formatTime(seconds) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  
  if (hours > 0) {
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }
  return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

function getRandomInRange(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Simple data persistence (using in-memory storage as fallback)
const dataStore = {};

function saveToStorage(key, data) {
  try {
    if (typeof Storage !== 'undefined') {
      localStorage.setItem(key, JSON.stringify(data));
    } else {
      dataStore[key] = data;
    }
  } catch (e) {
    dataStore[key] = data;
  }
}

function loadFromStorage(key, defaultValue) {
  try {
    if (typeof Storage !== 'undefined') {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : defaultValue;
    } else {
      return dataStore[key] || defaultValue;
    }
  } catch (e) {
    return dataStore[key] || defaultValue;
  }
}

// Onboarding Functions
function initializeOnboarding() {
  console.log('Initializing onboarding...');
  
  const userTypeCards = document.querySelectorAll('.user-type-card');
  const prepLevelBtns = document.querySelectorAll('.prep-level-btn');
  const studyHoursRange = document.getElementById('studyHours');
  const hoursDisplay = document.getElementById('hoursDisplay');
  const nextBtn = document.getElementById('nextBtn');
  const prevBtn = document.getElementById('prevBtn');
  const completeBtn = document.getElementById('completeBtn');

  console.log('Found elements:', { userTypeCards: userTypeCards.length, nextBtn: !!nextBtn });

  // User type selection
  userTypeCards.forEach(card => {
    card.addEventListener('click', (e) => {
      e.preventDefault();
      console.log('User type selected:', card.dataset.type);
      userTypeCards.forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      appState.userType = card.dataset.type;
      updateNavigation();
    });
  });

  // Prep level selection
  prepLevelBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      console.log('Prep level selected:', btn.dataset.level);
      prepLevelBtns.forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      appState.prepLevel = btn.dataset.level;
      updateNavigation();
    });
  });

  // Study hours range - fix the slider interaction
  if (studyHoursRange && hoursDisplay) {
    // Initialize display
    hoursDisplay.textContent = `${appState.studyHours} hours`;
    studyHoursRange.value = appState.studyHours;
    
    // Add multiple event listeners to ensure it works
    ['input', 'change', 'mousemove'].forEach(eventType => {
      studyHoursRange.addEventListener(eventType, (e) => {
        appState.studyHours = parseInt(e.target.value);
        hoursDisplay.textContent = `${appState.studyHours} hours`;
        updateNavigation();
      });
    });
  }

  // Form inputs for step 4
  const targetRankInput = document.getElementById('targetRank');
  const examDateInput = document.getElementById('examDate');
  
  if (targetRankInput) {
    targetRankInput.addEventListener('input', (e) => {
      appState.targetRank = e.target.value;
      updateNavigation();
    });
    targetRankInput.addEventListener('change', (e) => {
      appState.targetRank = e.target.value;
      updateNavigation();
    });
  }
  
  if (examDateInput) {
    examDateInput.addEventListener('input', (e) => {
      appState.examDate = e.target.value;
      updateNavigation();
    });
    examDateInput.addEventListener('change', (e) => {
      appState.examDate = e.target.value;
      updateNavigation();
    });
  }

  // Navigation buttons - fix the event handlers
  if (nextBtn) {
    nextBtn.addEventListener('click', (e) => {
      e.preventDefault();
      console.log('Next button clicked, current step:', appState.currentStep);
      nextStep();
    });
  }
  
  if (prevBtn) {
    prevBtn.addEventListener('click', (e) => {
      e.preventDefault();
      console.log('Previous button clicked');
      prevStep();
    });
  }
  
  if (completeBtn) {
    completeBtn.addEventListener('click', (e) => {
      e.preventDefault();
      console.log('Complete button clicked');
      completeOnboarding();
    });
  }

  // Initialize navigation state
  updateNavigation();
  console.log('Onboarding initialized');
}

function nextStep() {
  console.log('nextStep called, current step:', appState.currentStep);
  
  if (appState.currentStep < 4) {
    const currentStepEl = document.getElementById(`step${appState.currentStep}`);
    if (currentStepEl) {
      currentStepEl.classList.remove('active');
      console.log('Removed active from step', appState.currentStep);
    }
    
    appState.currentStep++;
    console.log('Moving to step:', appState.currentStep);
    
    const nextStepEl = document.getElementById(`step${appState.currentStep}`);
    if (nextStepEl) {
      nextStepEl.classList.add('active');
      console.log('Added active to step', appState.currentStep);
    }
    
    updateNavigation();
  }
}

function prevStep() {
  console.log('prevStep called, current step:', appState.currentStep);
  
  if (appState.currentStep > 1) {
    const currentStepEl = document.getElementById(`step${appState.currentStep}`);
    if (currentStepEl) {
      currentStepEl.classList.remove('active');
    }
    
    appState.currentStep--;
    
    const prevStepEl = document.getElementById(`step${appState.currentStep}`);
    if (prevStepEl) {
      prevStepEl.classList.add('active');
    }
    
    updateNavigation();
  }
}

function updateNavigation() {
  const nextBtn = document.getElementById('nextBtn');
  const prevBtn = document.getElementById('prevBtn');
  const completeBtn = document.getElementById('completeBtn');

  console.log('updateNavigation called, step:', appState.currentStep, 'state:', appState);

  if (prevBtn) prevBtn.disabled = appState.currentStep === 1;

  let canProceed = false;
  switch (appState.currentStep) {
    case 1:
      canProceed = appState.userType !== '';
      console.log('Step 1 - can proceed:', canProceed, 'userType:', appState.userType);
      break;
    case 2:
      canProceed = appState.studyHours > 0;
      console.log('Step 2 - can proceed:', canProceed, 'studyHours:', appState.studyHours);
      break;
    case 3:
      canProceed = appState.prepLevel !== '';
      console.log('Step 3 - can proceed:', canProceed, 'prepLevel:', appState.prepLevel);
      break;
    case 4:
      // Get current values from form
      const targetRankInput = document.getElementById('targetRank');
      const examDateInput = document.getElementById('examDate');
      if (targetRankInput) appState.targetRank = targetRankInput.value;
      if (examDateInput) appState.examDate = examDateInput.value;
      
      canProceed = appState.targetRank !== '' && appState.examDate !== '';
      console.log('Step 4 - can proceed:', canProceed, 'targetRank:', appState.targetRank, 'examDate:', appState.examDate);
      
      if (nextBtn) nextBtn.classList.add('hidden');
      if (completeBtn) completeBtn.classList.remove('hidden');
      break;
  }

  if (nextBtn) {
    nextBtn.disabled = !canProceed;
    console.log('Next button disabled:', !canProceed);
  }
  if (completeBtn) {
    completeBtn.disabled = !canProceed;
    console.log('Complete button disabled:', !canProceed);
  }
}

function completeOnboarding() {
  console.log('completeOnboarding called');
  
  // Final validation
  const targetRankInput = document.getElementById('targetRank');
  const examDateInput = document.getElementById('examDate');
  
  if (targetRankInput) appState.targetRank = targetRankInput.value;
  if (examDateInput) appState.examDate = examDateInput.value;
  
  if (!appState.userType || !appState.prepLevel || !appState.targetRank || !appState.examDate) {
    alert('Please complete all fields before proceeding.');
    return;
  }
  
  // Save user preferences
  const userData = {
    userType: appState.userType,
    studyHours: appState.studyHours,
    prepLevel: appState.prepLevel,
    targetRank: appState.targetRank,
    examDate: appState.examDate,
    onboardingComplete: true
  };
  
  console.log('Saving user data:', userData);
  saveToStorage('neetPgUserData', userData);
  
  // Hide onboarding and show main app
  const onboarding = document.getElementById('onboarding');
  const mainApp = document.getElementById('mainApp');
  
  if (onboarding) {
    onboarding.classList.add('hidden');
    console.log('Onboarding hidden');
  }
  if (mainApp) {
    mainApp.classList.remove('hidden');
    console.log('Main app shown');
  }
  
  // Initialize main app
  setTimeout(() => {
    initializeMainApp();
  }, 100);
}

// Main App Functions
function initializeMainApp() {
  console.log('Initializing main app...');
  
  setupNavigation();
  setupThemeToggle();
  setupSettings();
  setupTimer();
  renderMonthlyPlan();
  renderSubjects();
  renderAnalytics();
  initializeCalendar();
  setupMCQPractice();
  
  // Load saved data
  const savedData = loadFromStorage('neetPgUserData', {});
  if (Object.keys(savedData).length > 0) {
    appState = { ...appState, ...savedData };
  }
  
  console.log('Main app initialized');
}

function setupNavigation() {
  const navItems = document.querySelectorAll('.nav-item');
  const contentSections = document.querySelectorAll('.content-section');

  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const targetSection = item.dataset.section;
      console.log('Navigation clicked:', targetSection);
      
      // Update active nav item
      navItems.forEach(nav => nav.classList.remove('active'));
      item.classList.add('active');
      
      // Update active content section
      contentSections.forEach(section => section.classList.remove('active'));
      const targetEl = document.getElementById(targetSection);
      if (targetEl) {
        targetEl.classList.add('active');
        console.log('Switched to section:', targetSection);
      }
    });
  });
}

function setupThemeToggle() {
  const themeToggle = document.getElementById('themeToggle');
  if (!themeToggle) return;
  
  const currentTheme = loadFromStorage('neetPgTheme', 'light');
  
  if (currentTheme === 'dark') {
    document.documentElement.setAttribute('data-color-scheme', 'dark');
    themeToggle.textContent = '☀️';
  }
  
  themeToggle.addEventListener('click', (e) => {
    e.preventDefault();
    const isDark = document.documentElement.getAttribute('data-color-scheme') === 'dark';
    const newTheme = isDark ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-color-scheme', newTheme);
    themeToggle.textContent = newTheme === 'dark' ? '☀️' : '🌙';
    saveToStorage('neetPgTheme', newTheme);
    console.log('Theme switched to:', newTheme);
  });
}

function setupSettings() {
  const settingsBtn = document.getElementById('settingsBtn');
  
  if (settingsBtn) {
    settingsBtn.addEventListener('click', (e) => {
      e.preventDefault();
      console.log('Settings button clicked');
      showModal('settingsModal');
      populateSettingsForm();
    });
  }
}

function showModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('hidden');
    modal.classList.add('active');
    console.log('Modal shown:', modalId);
  }
}

function hideModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('active');
    setTimeout(() => {
      modal.classList.add('hidden');
    }, 300);
    console.log('Modal hidden:', modalId);
  }
}

function closeSettings() {
  hideModal('settingsModal');
}

function populateSettingsForm() {
  const dailyHours = document.getElementById('dailyHours');
  const dailyHoursDisplay = document.getElementById('dailyHoursDisplay');
  const userTypeSelect = document.getElementById('userTypeSelect');
  const targetRankSettings = document.getElementById('targetRankSettings');
  const examDateSettings = document.getElementById('examDateSettings');
  
  if (dailyHours) {
    dailyHours.value = appState.studyHours;
    if (dailyHoursDisplay) dailyHoursDisplay.textContent = `${appState.studyHours} hours`;
  }
  if (userTypeSelect) userTypeSelect.value = appState.userType;
  if (targetRankSettings) targetRankSettings.value = appState.targetRank;
  if (examDateSettings) examDateSettings.value = appState.examDate;
  
  // Add event listener for hours range
  if (dailyHours && dailyHoursDisplay) {
    ['input', 'change'].forEach(eventType => {
      dailyHours.addEventListener(eventType, (e) => {
        const hours = parseInt(e.target.value);
        dailyHoursDisplay.textContent = `${hours} hours`;
      });
    });
  }
}

function saveSettings() {
  const dailyHours = document.getElementById('dailyHours');
  const userTypeSelect = document.getElementById('userTypeSelect');
  const targetRankSettings = document.getElementById('targetRankSettings');
  const examDateSettings = document.getElementById('examDateSettings');
  
  if (dailyHours) appState.studyHours = parseInt(dailyHours.value);
  if (userTypeSelect) appState.userType = userTypeSelect.value;
  if (targetRankSettings) appState.targetRank = targetRankSettings.value;
  if (examDateSettings) appState.examDate = examDateSettings.value;
  
  saveToStorage('neetPgUserData', appState);
  closeSettings();
  
  // Refresh relevant displays
  renderMonthlyPlan();
  console.log('Settings saved');
}

function resetToDefaults() {
  appState = {
    ...appState,
    userType: 'full-time',
    studyHours: 10,
    prepLevel: 'beginner',
    targetRank: '1000',
    examDate: ''
  };
  
  populateSettingsForm();
  saveToStorage('neetPgUserData', appState);
  console.log('Settings reset to defaults');
}

// Study Planner Functions
function renderMonthlyPlan() {
  const monthsGrid = document.getElementById('monthsGrid');
  if (!monthsGrid) return;
  
  monthsGrid.innerHTML = '';
  
  appData.studyPlan.months.forEach((month, index) => {
    const monthCard = createMonthCard(month, index + 1);
    monthsGrid.appendChild(monthCard);
  });
}

function createMonthCard(month, monthNumber) {
  const card = document.createElement('div');
  card.className = 'month-card';
  
  const userTypeKey = appState.userType === 'full-time' ? 'fullTime' : 
                     appState.userType === 'part-time' ? 'partTime' : 
                     appState.userType === 'intensive' ? 'intensive' : 'fullTime';
  
  const prepLevelKey = appState.userType === 'working' ? 'working' : appState.prepLevel;
  
  card.innerHTML = `
    <div class="month-header">
      <div class="month-number">${monthNumber}</div>
      <div class="month-name">${month.name}</div>
    </div>
    <div class="month-subjects">${month.subjects}</div>
    <div class="month-details">
      <div><strong>Study Hours:</strong> ${month.studyHours[userTypeKey] || '10-12h'}</div>
      <div><strong>Daily MCQs:</strong> ${typeof month.mcqDaily === 'string' ? month.mcqDaily : month.mcqDaily[prepLevelKey] || '100-150'}</div>
      <div><strong>Mock Tests:</strong> ${month.mockTests}</div>
    </div>
    <div class="month-milestone">${month.milestone}</div>
  `;
  
  return card;
}

// Calendar Functions
function initializeCalendar() {
  const monthlyViewBtn = document.getElementById('monthlyViewBtn');
  const calendarViewBtn = document.getElementById('calendarViewBtn');
  const prevMonthBtn = document.getElementById('prevMonth');
  const nextMonthBtn = document.getElementById('nextMonth');
  
  if (monthlyViewBtn) {
    monthlyViewBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const monthlyView = document.getElementById('monthlyView');
      const calendarView = document.getElementById('calendarView');
      
      if (monthlyView) monthlyView.classList.remove('hidden');
      if (calendarView) calendarView.classList.add('hidden');
      
      monthlyViewBtn.classList.add('btn--primary');
      monthlyViewBtn.classList.remove('btn--outline');
      if (calendarViewBtn) {
        calendarViewBtn.classList.add('btn--outline');
        calendarViewBtn.classList.remove('btn--primary');
      }
    });
  }
  
  if (calendarViewBtn) {
    calendarViewBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const monthlyView = document.getElementById('monthlyView');
      const calendarView = document.getElementById('calendarView');
      
      if (monthlyView) monthlyView.classList.add('hidden');
      if (calendarView) calendarView.classList.remove('hidden');
      
      calendarViewBtn.classList.add('btn--primary');
      calendarViewBtn.classList.remove('btn--outline');
      if (monthlyViewBtn) {
        monthlyViewBtn.classList.add('btn--outline');
        monthlyViewBtn.classList.remove('btn--primary');
      }
      renderCalendar();
    });
  }
  
  if (prevMonthBtn) {
    prevMonthBtn.addEventListener('click', (e) => {
      e.preventDefault();
      appState.currentMonth--;
      if (appState.currentMonth < 0) {
        appState.currentMonth = 11;
        appState.currentYear--;
      }
      renderCalendar();
    });
  }
  
  if (nextMonthBtn) {
    nextMonthBtn.addEventListener('click', (e) => {
      e.preventDefault();
      appState.currentMonth++;
      if (appState.currentMonth > 11) {
        appState.currentMonth = 0;
        appState.currentYear++;
      }
      renderCalendar();
    });
  }
}

function renderCalendar() {
  const currentMonthElement = document.getElementById('currentMonth');
  const calendarGrid = document.getElementById('calendarGrid');
  
  if (!currentMonthElement || !calendarGrid) return;
  
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  
  currentMonthElement.textContent = `${monthNames[appState.currentMonth]} ${appState.currentYear}`;
  
  calendarGrid.innerHTML = '';
  
  // Add day headers
  dayNames.forEach(day => {
    const dayHeader = document.createElement('div');
    dayHeader.className = 'calendar-day-header';
    dayHeader.textContent = day;
    dayHeader.style.fontWeight = 'var(--font-weight-semibold)';
    dayHeader.style.color = 'var(--color-text-secondary)';
    dayHeader.style.textAlign = 'center';
    dayHeader.style.padding = 'var(--space-8)';
    calendarGrid.appendChild(dayHeader);
  });
  
  const firstDay = new Date(appState.currentYear, appState.currentMonth, 1);
  const lastDay = new Date(appState.currentYear, appState.currentMonth + 1, 0);
  const today = new Date();
  
  // Add empty cells for days before the first day of the month
  for (let i = 0; i < firstDay.getDay(); i++) {
    const emptyDay = document.createElement('div');
    emptyDay.className = 'calendar-day';
    calendarGrid.appendChild(emptyDay);
  }
  
  // Add days of the month
  for (let day = 1; day <= lastDay.getDate(); day++) {
    const dayElement = document.createElement('div');
    dayElement.className = 'calendar-day';
    dayElement.textContent = day;
    
    const currentDate = new Date(appState.currentYear, appState.currentMonth, day);
    
    if (currentDate.toDateString() === today.toDateString()) {
      dayElement.classList.add('today');
    }
    
    // Add study sessions (simulated)
    if (Math.random() > 0.3) {
      dayElement.classList.add('has-session');
    }
    
    calendarGrid.appendChild(dayElement);
  }
}

// Subjects Functions
function renderSubjects() {
  const subjectsGrid = document.getElementById('subjectsGrid');
  const filterBtns = document.querySelectorAll('.filter-btn');
  
  if (!subjectsGrid) return;
  
  filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      appState.currentSubjectFilter = btn.dataset.filter;
      renderFilteredSubjects();
    });
  });
  
  renderFilteredSubjects();
}

function renderFilteredSubjects() {
  const subjectsGrid = document.getElementById('subjectsGrid');
  if (!subjectsGrid) return;
  
  subjectsGrid.innerHTML = '';
  
  let filteredSubjects = appData.subjects;
  
  if (appState.currentSubjectFilter !== 'all') {
    const filterMap = {
      'very-high': 'Very High',
      'high': 'High',
      'medium': 'Medium',
      'low': 'Low'
    };
    filteredSubjects = appData.subjects.filter(subject => 
      subject.priority === filterMap[appState.currentSubjectFilter]
    );
  }
  
  filteredSubjects.forEach(subject => {
    const subjectCard = createSubjectCard(subject);
    subjectsGrid.appendChild(subjectCard);
  });
}

function createSubjectCard(subject) {
  const card = document.createElement('div');
  card.className = 'subject-card';
  
  const priorityClass = `priority-${subject.priority.toLowerCase().replace(' ', '-')}`;
  const progress = getRandomInRange(30, 90); // Simulated progress
  
  card.innerHTML = `
    <div class="subject-header">
      <h4 class="subject-name">${subject.name}</h4>
      <span class="priority-badge ${priorityClass}">${subject.priority}</span>
    </div>
    <div class="subject-stats">
      <div>
        <strong>Weightage:</strong> ${subject.weightage}%
      </div>
      <div>
        <strong>Study Days:</strong> ${subject.days}
      </div>
      <div>
        <strong>MCQ Priority:</strong> ${subject.mcqPriority}
      </div>
    </div>
    <div class="subject-progress">
      <span>Progress: ${progress}%</span>
      <div class="progress-bar">
        <div class="progress-fill" style="width: ${progress}%"></div>
      </div>
    </div>
  `;
  
  return card;
}

// Timer Functions
function setupTimer() {
  const startButtons = document.querySelectorAll('.schedule-item .btn--primary');
  
  startButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const scheduleItem = e.target.closest('.schedule-item');
      const subjectEl = scheduleItem ? scheduleItem.querySelector('.subject') : null;
      const subject = subjectEl ? subjectEl.textContent : 'Study Session';
      console.log('Starting timer for:', subject);
      startStudyTimer(subject);
    });
  });
  
  // Timer controls
  const startPauseBtn = document.getElementById('startPauseBtn');
  const resetBtn = document.getElementById('resetBtn');
  const completeSessionBtn = document.getElementById('completeSessionBtn');
  
  if (startPauseBtn) {
    startPauseBtn.addEventListener('click', (e) => {
      e.preventDefault();
      toggleTimer();
    });
  }
  if (resetBtn) {
    resetBtn.addEventListener('click', (e) => {
      e.preventDefault();
      resetTimer();
    });
  }
  if (completeSessionBtn) {
    completeSessionBtn.addEventListener('click', (e) => {
      e.preventDefault();
      completeSession();
    });
  }
}

function startStudyTimer(subject) {
  const timerSubject = document.getElementById('timerSubject');
  if (timerSubject) timerSubject.textContent = `${subject} - Study Session`;
  showModal('timerModal');
  resetTimer();
}

function toggleTimer() {
  const startPauseBtn = document.getElementById('startPauseBtn');
  
  if (appState.timerRunning) {
    clearInterval(appState.timerInterval);
    appState.timerRunning = false;
    if (startPauseBtn) startPauseBtn.textContent = 'Resume';
    console.log('Timer paused');
  } else {
    appState.timerInterval = setInterval(() => {
      appState.timerSeconds++;
      updateTimerDisplay();
    }, 1000);
    appState.timerRunning = true;
    if (startPauseBtn) startPauseBtn.textContent = 'Pause';
    console.log('Timer started');
  }
}

function resetTimer() {
  clearInterval(appState.timerInterval);
  appState.timerRunning = false;
  appState.timerSeconds = 0;
  updateTimerDisplay();
  const startPauseBtn = document.getElementById('startPauseBtn');
  if (startPauseBtn) startPauseBtn.textContent = 'Start';
  console.log('Timer reset');
}

function updateTimerDisplay() {
  const timerText = document.getElementById('timerText');
  if (timerText) timerText.textContent = formatTime(appState.timerSeconds);
}

function completeSession() {
  const sessionMinutes = Math.floor(appState.timerSeconds / 60);
  alert(`Great job! You studied for ${sessionMinutes} minutes. Keep up the excellent work!`);
  closeTimer();
}

function closeTimer() {
  resetTimer();
  hideModal('timerModal');
}

// MCQ Practice Functions
function setupMCQPractice() {
  const practiceBtns = document.querySelectorAll('.practice-btn');
  
  practiceBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const subject = btn.dataset.subject;
      startMCQPractice(subject);
    });
  });
}

function startMCQPractice(subject) {
  alert(`Starting ${subject} MCQ practice! This would navigate to the practice interface.`);
}

// Analytics Functions
function renderAnalytics() {
  setTimeout(() => {
    try {
      // Study Hours Chart
      const studyHoursCtx = document.getElementById('studyHoursChart');
      if (studyHoursCtx && typeof Chart !== 'undefined') {
        new Chart(studyHoursCtx.getContext('2d'), {
          type: 'line',
          data: {
            labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6', 'Week 7'],
            datasets: [{
              label: 'Study Hours',
              data: [45, 52, 48, 61, 58, 67, 72],
              borderColor: '#1FB8CD',
              backgroundColor: 'rgba(31, 184, 205, 0.1)',
              tension: 0.4,
              fill: true
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                display: false
              }
            },
            scales: {
              y: {
                beginAtZero: true,
                title: {
                  display: true,
                  text: 'Hours'
                }
              }
            }
          }
        });
      }

      // Subject Performance Chart
      const subjectPerformanceCtx = document.getElementById('subjectPerformanceChart');
      if (subjectPerformanceCtx && typeof Chart !== 'undefined') {
        new Chart(subjectPerformanceCtx.getContext('2d'), {
          type: 'radar',
          data: {
            labels: ['Medicine', 'Surgery', 'Pathology', 'Pharmacology', 'OBGYN', 'Microbiology'],
            datasets: [{
              label: 'Performance %',
              data: [85, 78, 82, 75, 88, 79],
              borderColor: '#1FB8CD',
              backgroundColor: 'rgba(31, 184, 205, 0.2)',
              pointBackgroundColor: '#1FB8CD',
              pointBorderColor: '#fff',
              pointHoverBackgroundColor: '#fff',
              pointHoverBorderColor: '#1FB8CD'
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                display: false
              }
            },
            scales: {
              r: {
                beginAtZero: true,
                max: 100
              }
            }
          }
        });
      }

      // Mock Test Progress Chart
      const mockTestCtx = document.getElementById('mockTestChart');
      if (mockTestCtx && typeof Chart !== 'undefined') {
        new Chart(mockTestCtx.getContext('2d'), {
          type: 'bar',
          data: {
            labels: ['Test 1', 'Test 2', 'Test 3', 'Test 4', 'Test 5', 'Test 6', 'Test 7'],
            datasets: [{
              label: 'Score',
              data: [45, 52, 58, 67, 72, 78, 82],
              backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545', '#D2BA4C']
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                display: false
              }
            },
            scales: {
              y: {
                beginAtZero: true,
                max: 100,
                title: {
                  display: true,
                  text: 'Score %'
                }
              }
            }
          }
        });
      }

      // MCQ Accuracy Chart
      const accuracyCtx = document.getElementById('accuracyChart');
      if (accuracyCtx && typeof Chart !== 'undefined') {
        new Chart(accuracyCtx.getContext('2d'), {
          type: 'line',
          data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
              label: 'Accuracy %',
              data: [75, 78, 82, 79, 85, 88, 84],
              borderColor: '#1FB8CD',
              backgroundColor: 'rgba(31, 184, 205, 0.1)',
              tension: 0.4,
              fill: true
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                display: false
              }
            },
            scales: {
              y: {
                beginAtZero: true,
                max: 100,
                title: {
                  display: true,
                  text: 'Accuracy %'
                }
              }
            }
          }
        });
      }
    } catch (e) {
      console.log('Chart rendering error:', e);
    }
  }, 500);
}

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
  console.log('DOM Content Loaded');
  
  // Check if user has completed onboarding
  const savedData = loadFromStorage('neetPgUserData', {});
  console.log('Saved data:', savedData);
  
  if (savedData.onboardingComplete && savedData.userType) {
    // User has completed onboarding, show main app
    console.log('User has completed onboarding, showing main app');
    const onboarding = document.getElementById('onboarding');
    const mainApp = document.getElementById('mainApp');
    
    if (onboarding) onboarding.classList.add('hidden');
    if (mainApp) mainApp.classList.remove('hidden');
    
    appState = { ...appState, ...savedData };
    setTimeout(() => {
      initializeMainApp();
    }, 100);
  } else {
    // Show onboarding
    console.log('Showing onboarding');
    initializeOnboarding();
  }
});

// Global functions for HTML onclick handlers
window.closeTimer = closeTimer;
window.closeSettings = closeSettings;
window.saveSettings = saveSettings;
window.resetToDefaults = resetToDefaults;