// NEET PG Study Planner - Enhanced Version with Fixed 5-Step Onboarding

// Application Data
const appData = {
  "studyPlan": {
    "months": [
      {
        "month": 1,
        "name": "Foundation Phase 1",
        "subjects": "General Medicine (Complete)",
        "studyHours": {"fullTime": "10-12h", "partTime": "6-8h", "intensive": "12-14h", "working": "6-8h"},
        "mcqDaily": {"beginner": "50-100", "intermediate": "100-150", "working": "80-120"},
        "mockTests": "0-1 (Focus on learning)",
        "milestone": "Complete 1 major subject | 60% MCQ accuracy"
      },
      {
        "month": 2,
        "name": "Foundation Phase 2", 
        "subjects": "Surgery + Pathology (Part 1)",
        "studyHours": {"fullTime": "10-12h", "partTime": "6-8h", "intensive": "12-14h", "working": "6-8h"},
        "mcqDaily": {"beginner": "80-130", "intermediate": "130-180", "working": "100-150"},
        "mockTests": "1-2 (Baseline assessment)",
        "milestone": "Complete 2 major subjects | 65% MCQ accuracy"
      },
      {
        "month": 3,
        "name": "Foundation Phase 3",
        "subjects": "Pathology (Complete) + Pharmacology",
        "studyHours": {"fullTime": "11-13h", "partTime": "7-9h", "intensive": "13-15h", "working": "7-9h"},
        "mcqDaily": {"beginner": "100-150", "intermediate": "150-200", "working": "120-170"},
        "mockTests": "2-3 (Pattern recognition)",
        "milestone": "Complete 60% syllabus | 70% MCQ accuracy"
      }
    ]
  },
  "subjects": [
    {"name": "General Medicine", "weightage": 16, "totalHours": 160, "priority": "Very High", "phase": 1},
    {"name": "Surgery", "weightage": 13, "totalHours": 144, "priority": "Very High", "phase": 2},
    {"name": "Pathology", "weightage": 11, "totalHours": 128, "priority": "Very High", "phase": 2},
    {"name": "Pharmacology", "weightage": 9, "totalHours": 104, "priority": "High", "phase": 3},
    {"name": "OBGYN", "weightage": 9, "totalHours": 104, "priority": "High", "phase": 4},
    {"name": "Microbiology", "weightage": 7, "totalHours": 80, "priority": "High", "phase": 4},
    {"name": "PSM", "weightage": 7, "totalHours": 80, "priority": "High", "phase": 4},
    {"name": "Anatomy", "weightage": 5, "totalHours": 64, "priority": "Medium", "phase": 5},
    {"name": "Physiology", "weightage": 5, "totalHours": 64, "priority": "Medium", "phase": 5},
    {"name": "Biochemistry", "weightage": 5, "totalHours": 56, "priority": "Medium", "phase": 5},
    {"name": "Pediatrics", "weightage": 5, "totalHours": 56, "priority": "Medium", "phase": 6},
    {"name": "ENT", "weightage": 3, "totalHours": 40, "priority": "Low", "phase": 7},
    {"name": "Ophthalmology", "weightage": 3, "totalHours": 32, "priority": "Low", "phase": 7},
    {"name": "Dermatology", "weightage": 3, "totalHours": 32, "priority": "Low", "phase": 7},
    {"name": "Orthopedics", "weightage": 3, "totalHours": 32, "priority": "Low", "phase": 8},
    {"name": "Anesthesia", "weightage": 3, "totalHours": 32, "priority": "Low", "phase": 8},
    {"name": "Radiology", "weightage": 3, "totalHours": 32, "priority": "Low", "phase": 8},
    {"name": "Psychiatry", "weightage": 2, "totalHours": 24, "priority": "Very Low", "phase": 8},
    {"name": "Forensic Medicine", "weightage": 2, "totalHours": 24, "priority": "Very Low", "phase": 8}
  ]
};

// Enhanced User Data Structure
let userData = {
  profile: null,
  studyStreak: 0,
  totalStudyHours: 0,
  totalMCQsCompleted: 0,
  overallMCQAccuracy: 0,
  mockTestsTaken: 0,
  currentMonth: 1,
  subjectProgress: {},
  studySessions: [],
  mcqSessions: [],
  mockTests: [],
  lastStudyDate: null,
  preferences: {
    theme: "light",
    notifications: true,
    startDate: null,
    targetRank: null,
    examDate: null,
    motivation: null,
    planDuration: 9,
    studyStyle: "balanced",
    notificationPrefs: {
      study: true,
      mcq: true,
      mock: false,
      progress: true
    },
    subjectPriority: [],
    onboardingComplete: false,
    userType: null,
    studyHours: 10
  }
};

// Application State
let appState = {
  currentStep: 1,
  maxSteps: 5,
  userType: '',
  studyHours: 10,
  targetRank: '',
  examDate: '',
  motivation: '',
  planDuration: 9,
  studyStyle: 'balanced',
  notificationPrefs: {
    study: true,
    mcq: true,
    mock: false,
    progress: true
  },
  subjectPriority: ['General Medicine', 'Surgery', 'Pathology', 'Pharmacology', 'OBGYN'],
  currentMonth: new Date().getMonth(),
  currentYear: new Date().getFullYear(),
  currentSubjectFilter: 'all',
  activeSessionTimer: null,
  activeSessionStart: null,
  activeSessionSubject: null,
  draggedElement: null
};

// Data Storage Functions
function saveToStorage(key, data) {
  try {
    const dataString = JSON.stringify(data);
    console.log(`Saving to storage: ${key}`, data);
    window.appStorage = window.appStorage || {};
    window.appStorage[key] = dataString;
    return true;
  } catch (e) {
    console.warn('Error saving to storage:', e);
    return false;
  }
}

function loadFromStorage(key, defaultValue = {}) {
  try {
    window.appStorage = window.appStorage || {};
    const data = window.appStorage[key];
    const result = data ? JSON.parse(data) : defaultValue;
    console.log(`Loading from storage: ${key}`, result);
    return result;
  } catch (e) {
    console.warn('Error loading from storage:', e);
    return defaultValue;
  }
}

// Initialize today's date for form inputs
function setTodayDate() {
  const today = new Date().toISOString().split('T')[0];
  const mcqDate = document.getElementById('mcqDate');
  const mockDate = document.getElementById('mockDate');
  const manualDate = document.getElementById('manualDate');
  
  if (mcqDate) mcqDate.value = today;
  if (mockDate) mockDate.value = today;
  if (manualDate) manualDate.value = today;
}

// Enhanced Onboarding Functions
function initializeOnboarding() {
  console.log('🚀 Initializing enhanced 5-step onboarding...');
  
  // Reset onboarding state
  appState.currentStep = 1;
  appState.userType = '';
  appState.studyHours = 10;
  appState.targetRank = '';
  appState.examDate = '';
  appState.motivation = '';
  
  // Initialize event listeners
  setupUserTypeSelection();
  setupStudyHoursSlider();
  setupGoalsForm();
  setupCustomizationForm();
  setupNavigationButtons();
  setupStepIndicators();
  setupDragAndDrop();
  
  // Update initial state
  updateStepIndicators();
  updateProgressDots();
  updateNavigationButtons();
  updateHoursDisplay();
  
  // Set minimum exam date to tomorrow
  const examDateInput = document.getElementById('examDate');
  if (examDateInput) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    examDateInput.min = tomorrow.toISOString().split('T')[0];
  }
  
  console.log('✅ Enhanced onboarding initialized successfully');
}

function setupStepIndicators() {
  const stepIndicators = document.querySelectorAll('.step-indicator');
  
  stepIndicators.forEach((indicator, index) => {
    indicator.addEventListener('click', function(e) {
      e.preventDefault();
      const targetStep = index + 1;
      
      // Only allow clicking on completed steps or current step
      if (targetStep <= appState.currentStep) {
        goToStep(targetStep);
      }
    });
    
    // Add keyboard support
    indicator.setAttribute('tabindex', '0');
    indicator.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        indicator.click();
      }
    });
  });
}

function goToStep(targetStep) {
  if (targetStep < 1 || targetStep > appState.maxSteps) return;
  
  console.log(`Moving from step ${appState.currentStep} to step ${targetStep}`);
  
  // Hide current step
  const currentStepEl = document.getElementById(`step${appState.currentStep}`);
  if (currentStepEl) {
    currentStepEl.classList.remove('active');
  }
  
  // Update state
  appState.currentStep = targetStep;
  
  // Show target step with a small delay to ensure smooth transition
  setTimeout(() => {
    const targetStepEl = document.getElementById(`step${appState.currentStep}`);
    if (targetStepEl) {
      targetStepEl.classList.add('active');
    }
  }, 50);
  
  // Update UI
  updateStepIndicators();
  updateProgressDots();
  updateNavigationButtons();
  
  // Update summary if on final step
  if (appState.currentStep === 5) {
    updateSummary();
  }
  
  console.log(`Successfully moved to step ${appState.currentStep}`);
}

function setupUserTypeSelection() {
  const userTypeCards = document.querySelectorAll('.user-type-card');
  
  userTypeCards.forEach(card => {
    card.addEventListener('click', function(e) {
      e.preventDefault();
      
      console.log('Profile card clicked:', card.dataset.type);
      
      // Remove previous selection from all cards
      userTypeCards.forEach(c => {
        c.classList.remove('selected');
        c.style.borderColor = '';
        c.style.backgroundColor = '';
        c.style.transform = '';
        c.style.boxShadow = '';
      });
      
      // Add selection to clicked card
      card.classList.add('selected');
      appState.userType = card.dataset.type;
      
      // Update hours based on profile
      updateHoursForProfile(card.dataset.type);
      
      console.log('User type selected:', appState.userType);
      updateNavigationButtons();
    });
    
    // Add keyboard support
    card.setAttribute('tabindex', '0');
    card.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        card.click();
      }
    });
  });
}

function updateHoursForProfile(profileType) {
  const hoursMap = {
    'full-time': 12,
    'working': 8,
    'intensive': 14,
    'part-time': 6
  };
  
  const suggestedHours = hoursMap[profileType] || 10;
  appState.studyHours = suggestedHours;
  
  const slider = document.getElementById('studyHours');
  if (slider) {
    slider.value = suggestedHours;
    updateHoursDisplay();
  }
}

function setupStudyHoursSlider() {
  const slider = document.getElementById('studyHours');
  const display = document.getElementById('hoursDisplay');
  const recommendation = document.getElementById('hoursRecommendation');
  
  if (!slider || !display) return;
  
  const updateDisplay = () => {
    const hours = parseInt(slider.value);
    appState.studyHours = hours;
    display.textContent = hours;
    
    // Update recommendation based on hours
    if (recommendation) {
      let text = '';
      if (hours <= 6) {
        text = 'Light study schedule - Good for busy professionals';
      } else if (hours <= 10) {
        text = 'Balanced approach - Perfect for consistent progress';
      } else if (hours <= 14) {
        text = 'Intensive preparation - Excellent for dedicated students';
      } else {
        text = 'Maximum dedication - Only if you can sustain this pace';
      }
      recommendation.textContent = text;
    }
    
    updateNavigationButtons();
  };
  
  slider.addEventListener('input', updateDisplay);
  slider.addEventListener('change', updateDisplay);
  
  // Initialize display
  updateDisplay();
}

function setupGoalsForm() {
  const rankInput = document.getElementById('targetRank');
  const dateInput = document.getElementById('examDate');
  const motivationInput = document.getElementById('motivation');
  
  if (rankInput) {
    rankInput.addEventListener('input', function(e) {
      let value = e.target.value.trim();
      appState.targetRank = value;
      console.log('Target rank updated:', value);
      
      // Clear any previous custom validity
      e.target.setCustomValidity('');
      
      // Validate rank input
      if (value && (isNaN(value) || parseInt(value) < 1 || parseInt(value) > 100000)) {
        e.target.setCustomValidity('Please enter a rank between 1 and 100,000');
      }
      
      updateNavigationButtons();
    });
    
    rankInput.addEventListener('blur', function(e) {
      if (e.target.value && !isNaN(e.target.value)) {
        const rank = parseInt(e.target.value);
        if (rank >= 1 && rank <= 100000) {
          e.target.value = rank; // Format the number
          appState.targetRank = rank.toString();
        }
      }
    });
  }
  
  if (dateInput) {
    dateInput.addEventListener('change', function(e) {
      appState.examDate = e.target.value;
      console.log('Exam date updated:', e.target.value);
      
      // Clear any previous custom validity
      e.target.setCustomValidity('');
      
      // Simple validation - just check if date is provided
      if (!e.target.value) {
        e.target.setCustomValidity('Please select an exam date');
      } else {
        // Check if it's a future date
        const selectedDate = new Date(e.target.value);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        selectedDate.setHours(0, 0, 0, 0);
        
        if (selectedDate <= today) {
          e.target.setCustomValidity('Exam date must be in the future');
        }
      }
      
      updateNavigationButtons();
    });
    
    // Also handle input event for real-time validation
    dateInput.addEventListener('input', function(e) {
      appState.examDate = e.target.value;
      console.log('Exam date input:', e.target.value);
      updateNavigationButtons();
    });
  }
  
  if (motivationInput) {
    motivationInput.addEventListener('input', function(e) {
      appState.motivation = e.target.value.trim();
      // Motivation is optional, so always update buttons
      updateNavigationButtons();
    });
  }
}

function setupCustomizationForm() {
  // Plan Duration
  const durationInputs = document.querySelectorAll('input[name="planDuration"]');
  durationInputs.forEach(input => {
    input.addEventListener('change', function() {
      appState.planDuration = parseInt(this.value);
      console.log('Plan duration selected:', appState.planDuration);
    });
  });
  
  // Study Style
  const styleInputs = document.querySelectorAll('input[name="studyStyle"]');
  styleInputs.forEach(input => {
    input.addEventListener('change', function() {
      appState.studyStyle = this.value;
      console.log('Study style selected:', appState.studyStyle);
    });
  });
  
  // Notification Preferences
  const notificationCheckboxes = [
    { id: 'notifyStudy', key: 'study' },
    { id: 'notifyMCQ', key: 'mcq' },
    { id: 'notifyMock', key: 'mock' },
    { id: 'notifyProgress', key: 'progress' }
  ];
  
  notificationCheckboxes.forEach(({ id, key }) => {
    const checkbox = document.getElementById(id);
    if (checkbox) {
      checkbox.addEventListener('change', function() {
        appState.notificationPrefs[key] = this.checked;
        console.log('Notification preferences updated:', appState.notificationPrefs);
      });
    }
  });
}

function setupDragAndDrop() {
  const priorityList = document.getElementById('priorityList');
  if (!priorityList) return;
  
  const items = priorityList.querySelectorAll('.priority-item');
  
  items.forEach(item => {
    item.addEventListener('dragstart', handleDragStart);
    item.addEventListener('dragenter', handleDragEnter);
    item.addEventListener('dragover', handleDragOver);
    item.addEventListener('dragleave', handleDragLeave);
    item.addEventListener('drop', handleDrop);
    item.addEventListener('dragend', handleDragEnd);
  });
}

function handleDragStart(e) {
  appState.draggedElement = this;
  this.classList.add('dragging');
  e.dataTransfer.effectAllowed = 'move';
  e.dataTransfer.setData('text/html', this.outerHTML);
}

function handleDragEnter(e) {
  e.preventDefault();
  this.classList.add('drag-over');
}

function handleDragOver(e) {
  e.preventDefault();
  e.dataTransfer.dropEffect = 'move';
  return false;
}

function handleDragLeave(e) {
  this.classList.remove('drag-over');
}

function handleDrop(e) {
  e.preventDefault();
  this.classList.remove('drag-over');
  
  if (appState.draggedElement !== this) {
    const priorityList = document.getElementById('priorityList');
    const allItems = Array.from(priorityList.querySelectorAll('.priority-item'));
    const draggedIndex = allItems.indexOf(appState.draggedElement);
    const targetIndex = allItems.indexOf(this);
    
    if (draggedIndex < targetIndex) {
      priorityList.insertBefore(appState.draggedElement, this.nextSibling);
    } else {
      priorityList.insertBefore(appState.draggedElement, this);
    }
    
    // Update subject priority array
    updateSubjectPriority();
  }
  
  return false;
}

function handleDragEnd(e) {
  this.classList.remove('dragging');
  
  // Clean up drag over classes
  const items = document.querySelectorAll('.priority-item');
  items.forEach(item => item.classList.remove('drag-over'));
  
  appState.draggedElement = null;
}

function updateSubjectPriority() {
  const priorityList = document.getElementById('priorityList');
  if (!priorityList) return;
  
  const items = priorityList.querySelectorAll('.priority-item');
  appState.subjectPriority = Array.from(items).map(item => item.dataset.subject);
  console.log('Updated subject priority:', appState.subjectPriority);
}

function setupNavigationButtons() {
  const nextBtn = document.getElementById('nextBtn');
  const prevBtn = document.getElementById('prevBtn');
  const completeBtn = document.getElementById('completeBtn');
  
  if (nextBtn) {
    nextBtn.addEventListener('click', function(e) {
      e.preventDefault();
      console.log('Next button clicked, current step:', appState.currentStep);
      nextStep();
    });
  }
  
  if (prevBtn) {
    prevBtn.addEventListener('click', function(e) {
      e.preventDefault();
      console.log('Previous button clicked, current step:', appState.currentStep);
      prevStep();
    });
  }
  
  if (completeBtn) {
    completeBtn.addEventListener('click', function(e) {
      e.preventDefault();
      console.log('Complete button clicked');
      completeOnboarding();
    });
  }
}

function updateStepIndicators() {
  const indicators = document.querySelectorAll('.step-indicator');
  
  indicators.forEach((indicator, index) => {
    const stepNumber = index + 1;
    indicator.classList.remove('active', 'completed');
    
    if (stepNumber < appState.currentStep) {
      indicator.classList.add('completed');
    } else if (stepNumber === appState.currentStep) {
      indicator.classList.add('active');
    }
  });
}

function updateProgressDots() {
  const dots = document.querySelectorAll('.progress-dot');
  
  dots.forEach((dot, index) => {
    dot.classList.remove('active');
    if (index === appState.currentStep - 1) {
      dot.classList.add('active');
    }
  });
}

function updateNavigationButtons() {
  const nextBtn = document.getElementById('nextBtn');
  const prevBtn = document.getElementById('prevBtn');
  const completeBtn = document.getElementById('completeBtn');
  
  // Update previous button
  if (prevBtn) {
    prevBtn.disabled = appState.currentStep === 1;
  }
  
  // Check if current step is valid
  const canProceed = validateCurrentStep();
  console.log(`Step ${appState.currentStep} validation result:`, canProceed, {
    userType: appState.userType,
    studyHours: appState.studyHours,
    targetRank: appState.targetRank,
    examDate: appState.examDate
  });
  
  // Update button visibility and state
  if (appState.currentStep < appState.maxSteps) {
    if (nextBtn) {
      nextBtn.style.display = 'flex';
      nextBtn.disabled = !canProceed;
    }
    if (completeBtn) {
      completeBtn.style.display = 'none';
    }
  } else {
    if (nextBtn) {
      nextBtn.style.display = 'none';
    }
    if (completeBtn) {
      completeBtn.style.display = 'flex';
      completeBtn.disabled = !canProceed;
    }
    
    // Update summary on final step
    if (appState.currentStep === 5) {
      updateSummary();
    }
  }
}

function validateCurrentStep() {
  let isValid = false;
  
  switch (appState.currentStep) {
    case 1:
      isValid = appState.userType !== '' && appState.userType !== null && appState.userType !== undefined;
      console.log('Step 1 validation - userType:', appState.userType, 'isValid:', isValid);
      break;
    case 2:
      isValid = appState.studyHours > 0;
      console.log('Step 2 validation - studyHours:', appState.studyHours, 'isValid:', isValid);
      break;
    case 3:
      // Get fresh values from inputs and validate
      const rankInput = document.getElementById('targetRank');
      const dateInput = document.getElementById('examDate');
      
      if (rankInput) {
        appState.targetRank = rankInput.value.trim();
      }
      if (dateInput) {
        appState.examDate = dateInput.value;
      }
      
      // Validate rank
      const rankValid = appState.targetRank !== '' && 
                       !isNaN(appState.targetRank) && 
                       parseInt(appState.targetRank) >= 1 && 
                       parseInt(appState.targetRank) <= 100000;
      
      // Validate date
      const dateValid = appState.examDate !== '' && appState.examDate !== null;
      
      // Additional date validation - check if it's in the future
      let futureDateValid = true;
      if (dateValid && appState.examDate) {
        try {
          const selectedDate = new Date(appState.examDate);
          const today = new Date();
          today.setHours(0, 0, 0, 0);
          selectedDate.setHours(0, 0, 0, 0);
          futureDateValid = selectedDate > today;
        } catch (e) {
          futureDateValid = false;
        }
      }
      
      isValid = rankValid && dateValid && futureDateValid;
      
      console.log('Step 3 validation - rank:', appState.targetRank, 'rankValid:', rankValid, 
                  'date:', appState.examDate, 'dateValid:', dateValid, 'futureDateValid:', futureDateValid, 
                  'overall isValid:', isValid);
      break;
    case 4:
      // Customization step is always valid (all options have defaults)
      isValid = true;
      console.log('Step 4 validation - always valid');
      break;
    case 5:
      // Summary step is always valid if we reached it
      isValid = true;
      console.log('Step 5 validation - always valid');
      break;
    default:
      isValid = false;
      console.log('Unknown step validation');
  }
  
  return isValid;
}

function nextStep() {
  if (appState.currentStep >= appState.maxSteps) {
    console.log('Already at max step:', appState.maxSteps);
    return;
  }
  
  const isValid = validateCurrentStep();
  console.log(`Attempting to move from step ${appState.currentStep} to ${appState.currentStep + 1}, valid:`, isValid);
  
  if (!isValid) {
    showValidationError();
    return;
  }
  
  goToStep(appState.currentStep + 1);
}

function prevStep() {
  if (appState.currentStep <= 1) {
    console.log('Already at first step');
    return;
  }
  
  goToStep(appState.currentStep - 1);
}

function showValidationError() {
  let message = '';
  switch (appState.currentStep) {
    case 1:
      message = 'Please select your study profile to continue.';
      break;
    case 2:
      message = 'Please set your daily study hours.';
      break;
    case 3:
      if (!appState.targetRank || appState.targetRank === '') {
        message = 'Please enter your target rank.';
      } else if (isNaN(appState.targetRank) || parseInt(appState.targetRank) < 1 || parseInt(appState.targetRank) > 100000) {
        message = 'Target rank must be between 1 and 100,000.';
      } else if (!appState.examDate || appState.examDate === '') {
        message = 'Please select your exam date.';
      } else {
        try {
          const selectedDate = new Date(appState.examDate);
          const today = new Date();
          today.setHours(0, 0, 0, 0);
          selectedDate.setHours(0, 0, 0, 0);
          if (selectedDate <= today) {
            message = 'Please select a future date for your exam.';
          }
        } catch (e) {
          message = 'Please select a valid exam date.';
        }
      }
      break;
    default:
      message = 'Please complete all required fields.';
  }
  showMessage(message, 'error');
}

function updateSummary() {
  const profileNames = {
    'full-time': 'Full-Time Student',
    'working': 'Working Professional',
    'intensive': 'Intensive Preparation',
    'part-time': 'Part-Time Preparation'
  };
  
  const styleNames = {
    'balanced': 'Balanced (Theory + MCQs)',
    'mcq-focused': 'MCQ-Focused',
    'theory-heavy': 'Theory-Heavy'
  };
  
  document.getElementById('summaryProfile').textContent = profileNames[appState.userType] || 'Not Selected';
  document.getElementById('summaryHours').textContent = `${appState.studyHours} hours/day`;
  document.getElementById('summaryDuration').textContent = `${appState.planDuration} months`;
  document.getElementById('summaryRank').textContent = appState.targetRank || 'Not Set';
  document.getElementById('summaryStyle').textContent = styleNames[appState.studyStyle] || 'Balanced';
  
  if (appState.examDate) {
    try {
      const examDate = new Date(appState.examDate);
      const options = { year: 'numeric', month: 'long', day: 'numeric' };
      document.getElementById('summaryDate').textContent = examDate.toLocaleDateString('en-US', options);
    } catch (e) {
      document.getElementById('summaryDate').textContent = appState.examDate;
    }
  } else {
    document.getElementById('summaryDate').textContent = 'Not Set';
  }
}

function updateHoursDisplay() {
  const display = document.getElementById('hoursDisplay');
  if (display) {
    display.textContent = appState.studyHours;
  }
}

function completeOnboarding() {
  if (!validateCurrentStep()) {
    showValidationError();
    return;
  }
  
  console.log('🎉 Completing onboarding with data:', {
    userType: appState.userType,
    studyHours: appState.studyHours,
    targetRank: appState.targetRank,
    examDate: appState.examDate,
    motivation: appState.motivation,
    planDuration: appState.planDuration,
    studyStyle: appState.studyStyle,
    notificationPrefs: appState.notificationPrefs,
    subjectPriority: appState.subjectPriority
  });
  
  // Save user preferences
  userData.preferences = {
    ...userData.preferences,
    userType: appState.userType,
    studyHours: appState.studyHours,
    targetRank: appState.targetRank,
    examDate: appState.examDate,
    motivation: appState.motivation,
    planDuration: appState.planDuration,
    studyStyle: appState.studyStyle,
    notificationPrefs: appState.notificationPrefs,
    subjectPriority: appState.subjectPriority,
    startDate: new Date().toISOString(),
    onboardingComplete: true
  };
  
  // Initialize empty subject progress
  appData.subjects.forEach(subject => {
    userData.subjectProgress[subject.name] = {
      progress: 0,
      hoursStudied: 0,
      mcqsCompleted: 0,
      accuracy: 0,
      status: 'Not Started'
    };
  });
  
  // Save to storage
  const saved = saveToStorage('neetPgUserData', userData);
  
  if (saved) {
    showMessage('🎉 Setup completed successfully! Launching your personalized study dashboard...', 'success');
    setTimeout(() => {
      transitionToMainApp();
    }, 1500);
  } else {
    showMessage('⚠️ Setup completed but data could not be saved. Your progress will be temporary.', 'warning');
    setTimeout(() => {
      transitionToMainApp();
    }, 2000);
  }
}

function transitionToMainApp() {
  const onboarding = document.getElementById('onboarding');
  const mainApp = document.getElementById('mainApp');
  
  console.log('🔄 Transitioning to main app...');
  
  if (onboarding) {
    onboarding.style.transition = 'opacity 0.5s ease-out';
    onboarding.style.opacity = '0';
    
    setTimeout(() => {
      onboarding.classList.add('hidden');
    }, 500);
  }
  
  if (mainApp) {
    setTimeout(() => {
      mainApp.classList.remove('hidden');
      mainApp.style.opacity = '0';
      mainApp.style.transition = 'opacity 0.5s ease-in';
      
      setTimeout(() => {
        mainApp.style.opacity = '1';
        initializeMainApp();
      }, 100);
    }, 500);
  }
}

// Main App Initialization
function initializeMainApp() {
  console.log('🏠 Initializing main app...');
  
  setupNavigation();
  setupThemeToggle();
  setupSettings();
  setupMCQForms();
  setupMockTestForms();
  setupSessionControls();
  renderMonthlyPlan();
  renderSubjects();
  initializeCalendar();
  updateDashboard();
  setTodayDate();
  
  console.log('✅ Main app initialized successfully');
}

function setupNavigation() {
  const navItems = document.querySelectorAll('.nav-item');
  const contentSections = document.querySelectorAll('.content-section');

  navItems.forEach(item => {
    item.addEventListener('click', function(e) {
      e.preventDefault();
      const targetSection = item.dataset.section;
      
      navItems.forEach(nav => nav.classList.remove('active'));
      item.classList.add('active');
      
      contentSections.forEach(section => section.classList.remove('active'));
      const targetEl = document.getElementById(targetSection);
      if (targetEl) {
        targetEl.classList.add('active');
      }
      
      // Update displays when switching sections
      if (targetSection === 'mcq') {
        updateMCQStats();
        renderMCQHistory();
        updateWeakAreas();
      } else if (targetSection === 'mocks') {
        updateMockStats();
        renderMockHistory();
        renderMockChart();
      } else if (targetSection === 'dashboard') {
        updateDashboard();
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
  
  themeToggle.addEventListener('click', function(e) {
    e.preventDefault();
    const isDark = document.documentElement.getAttribute('data-color-scheme') === 'dark';
    const newTheme = isDark ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-color-scheme', newTheme);
    themeToggle.textContent = newTheme === 'dark' ? '☀️' : '🌙';
    saveToStorage('neetPgTheme', newTheme);
  });
}

function setupSettings() {
  const settingsBtn = document.getElementById('settingsBtn');
  
  if (settingsBtn) {
    settingsBtn.addEventListener('click', function(e) {
      e.preventDefault();
      showModal('settingsModal');
      populateSettingsForm();
    });
  }
}

// MCQ Functions
function setupMCQForms() {
  const mcqForm = document.getElementById('mcqForm');
  if (mcqForm) {
    mcqForm.addEventListener('submit', function(e) {
      e.preventDefault();
      submitMCQSession();
    });
  }
}

function submitMCQSession() {
  const subject = document.getElementById('mcqSubject').value;
  const totalQuestions = parseInt(document.getElementById('mcqTotal').value);
  const correctAnswers = parseInt(document.getElementById('mcqCorrect').value);
  const date = document.getElementById('mcqDate').value;
  
  if (!subject || !totalQuestions || correctAnswers === '' || !date) {
    showMessage('Please fill in all required fields.', 'error');
    return;
  }
  
  if (correctAnswers > totalQuestions) {
    showMessage('Correct answers cannot exceed total questions.', 'error');
    return;
  }
  
  const accuracy = Math.round((correctAnswers / totalQuestions) * 100);
  
  const mcqSession = {
    id: Date.now(),
    subject,
    totalQuestions,
    correctAnswers,
    accuracy,
    date,
    timestamp: new Date().toISOString()
  };
  
  userData.mcqSessions.push(mcqSession);
  userData.totalMCQsCompleted += totalQuestions;
  
  // Update subject progress
  if (!userData.subjectProgress[subject]) {
    userData.subjectProgress[subject] = {
      progress: 0,
      hoursStudied: 0,
      mcqsCompleted: 0,
      accuracy: 0,
      status: 'Not Started'
    };
  }
  
  const subjectProgress = userData.subjectProgress[subject];
  const prevMCQs = subjectProgress.mcqsCompleted || 0;
  const prevAccuracy = subjectProgress.accuracy || 0;
  
  subjectProgress.mcqsCompleted += totalQuestions;
  subjectProgress.accuracy = prevMCQs > 0 ? 
    Math.round(((prevAccuracy * prevMCQs) + (accuracy * totalQuestions)) / (prevMCQs + totalQuestions)) :
    accuracy;
  subjectProgress.status = 'In Progress';
  
  // Calculate overall accuracy
  const totalCorrect = userData.mcqSessions.reduce((sum, session) => sum + session.correctAnswers, 0);
  userData.overallMCQAccuracy = Math.round((totalCorrect / userData.totalMCQsCompleted) * 100);
  
  // Update study streak
  updateStudyStreak(date);
  
  saveToStorage('neetPgUserData', userData);
  
  // Clear form
  document.getElementById('mcqForm').reset();
  setTodayDate();
  
  showMessage(`✅ MCQ session logged successfully! You scored ${accuracy}% in ${subject}.`, 'success');
  updateMCQStats();
  renderMCQHistory();
  updateWeakAreas();
  updateDashboard();
}

function updateMCQStats() {
  const totalQuestions = userData.totalMCQsCompleted || 0;
  const overallAccuracy = userData.overallMCQAccuracy || 0;
  const sessions = userData.mcqSessions.length || 0;
  
  // Calculate daily average
  const uniqueDates = new Set(userData.mcqSessions.map(s => s.date));
  const avgDaily = uniqueDates.size > 0 ? Math.round(totalQuestions / uniqueDates.size) : 0;
  
  document.getElementById('mcqTotalQuestions').textContent = totalQuestions;
  document.getElementById('mcqOverallAccuracy').textContent = `${overallAccuracy}%`;
  document.getElementById('mcqSessions').textContent = sessions;
  document.getElementById('mcqAvgDaily').textContent = avgDaily;
}

function renderMCQHistory() {
  const historyContainer = document.getElementById('mcqHistory');
  if (!historyContainer) return;
  
  if (userData.mcqSessions.length === 0) {
    historyContainer.innerHTML = '<p>No MCQ sessions recorded yet. Start practicing to see your history!</p>';
    return;
  }
  
  const sortedSessions = userData.mcqSessions
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
    .slice(0, 10); // Show last 10 sessions
  
  historyContainer.innerHTML = sortedSessions.map(session => {
    const accuracyClass = session.accuracy >= 80 ? 'accuracy-good' : 
                         session.accuracy >= 60 ? 'accuracy-average' : 'accuracy-poor';
    
    return `
      <div class="mcq-session-item">
        <div class="mcq-session-details">
          <div class="mcq-session-subject">${session.subject}</div>
          <div class="mcq-session-stats">
            ${session.correctAnswers}/${session.totalQuestions} questions • ${new Date(session.date).toLocaleDateString()}
          </div>
        </div>
        <div class="mcq-session-accuracy ${accuracyClass}">
          ${session.accuracy}%
        </div>
      </div>
    `;
  }).join('');
}

function updateWeakAreas() {
  const weakAreasContainer = document.getElementById('weakAreas');
  if (!weakAreasContainer) return;
  
  if (userData.mcqSessions.length === 0) {
    weakAreasContainer.innerHTML = '<p>Complete MCQ sessions to identify weak areas</p>';
    return;
  }
  
  // Calculate subject-wise accuracy
  const subjectStats = {};
  userData.mcqSessions.forEach(session => {
    if (!subjectStats[session.subject]) {
      subjectStats[session.subject] = { total: 0, correct: 0 };
    }
    subjectStats[session.subject].total += session.totalQuestions;
    subjectStats[session.subject].correct += session.correctAnswers;
  });
  
  // Find weak areas (accuracy < 70%)
  const weakAreas = Object.entries(subjectStats)
    .map(([subject, stats]) => ({
      subject,
      accuracy: Math.round((stats.correct / stats.total) * 100)
    }))
    .filter(item => item.accuracy < 70)
    .sort((a, b) => a.accuracy - b.accuracy)
    .slice(0, 5);
  
  if (weakAreas.length === 0) {
    weakAreasContainer.innerHTML = '<p>Great job! No weak areas identified. Keep practicing!</p>';
    return;
  }
  
  weakAreasContainer.innerHTML = weakAreas.map(area => `
    <div class="weak-area-item">
      <span>${area.subject}</span>
      <span>${area.accuracy}%</span>
    </div>
  `).join('');
}

// Mock Test Functions
function setupMockTestForms() {
  const mockForm = document.getElementById('mockForm');
  if (mockForm) {
    mockForm.addEventListener('submit', function(e) {
      e.preventDefault();
      submitMockTest();
    });
  }
}

function submitMockTest() {
  const testName = document.getElementById('mockName').value.trim();
  const totalQuestions = parseInt(document.getElementById('mockTotal').value);
  const correctAnswers = parseInt(document.getElementById('mockCorrect').value);
  const percentile = parseFloat(document.getElementById('mockPercentile').value) || null;
  const rank = parseInt(document.getElementById('mockRank').value) || null;
  const date = document.getElementById('mockDate').value;
  
  if (!testName || !totalQuestions || correctAnswers === '' || !date) {
    showMessage('Please fill in all required fields.', 'error');
    return;
  }
  
  if (correctAnswers > totalQuestions) {
    showMessage('Correct answers cannot exceed total questions.', 'error');
    return;
  }
  
  const score = Math.round((correctAnswers / totalQuestions) * 100);
  
  const mockTest = {
    id: Date.now(),
    testName,
    totalQuestions,
    correctAnswers,
    score,
    percentile,
    rank,
    date,
    timestamp: new Date().toISOString()
  };
  
  userData.mockTests.push(mockTest);
  userData.mockTestsTaken++;
  
  // Update study streak
  updateStudyStreak(date);
  
  saveToStorage('neetPgUserData', userData);
  
  // Clear form
  document.getElementById('mockForm').reset();
  document.getElementById('mockTotal').value = '200'; // Reset to default
  setTodayDate();
  
  showMessage(`🎉 Mock test logged successfully! You scored ${score}% in ${testName}.`, 'success');
  updateMockStats();
  renderMockHistory();
  renderMockChart();
  updateDashboard();
}

function updateMockStats() {
  const testsTaken = userData.mockTests.length || 0;
  const avgScore = testsTaken > 0 ? 
    Math.round(userData.mockTests.reduce((sum, test) => sum + test.score, 0) / testsTaken) : 0;
  const bestScore = testsTaken > 0 ? 
    Math.max(...userData.mockTests.map(test => test.score)) : 0;
  const bestPercentile = testsTaken > 0 ? 
    Math.max(...userData.mockTests.map(test => test.percentile || 0)) : 0;
  
  document.getElementById('mockTestsTaken').textContent = testsTaken;
  document.getElementById('mockAvgScore').textContent = `${avgScore}%`;
  document.getElementById('mockBestScore').textContent = `${bestScore}%`;
  document.getElementById('mockBestPercentile').textContent = bestPercentile || '-';
}

function renderMockHistory() {
  const historyContainer = document.getElementById('mockHistory');
  if (!historyContainer) return;
  
  if (userData.mockTests.length === 0) {
    historyContainer.innerHTML = '<p>No mock tests recorded yet. Take your first mock test and log it here!</p>';
    return;
  }
  
  const sortedTests = userData.mockTests
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  
  historyContainer.innerHTML = sortedTests.map(test => `
    <div class="mock-test-item">
      <div class="mock-test-details">
        <div class="mock-test-name">${test.testName}</div>
        <div class="mock-test-stats">
          <span>${test.correctAnswers}/${test.totalQuestions}</span>
          <span>Date: ${new Date(test.date).toLocaleDateString()}</span>
          ${test.percentile ? `<span>Percentile: ${test.percentile}</span>` : ''}
          ${test.rank ? `<span>Rank: ${test.rank}</span>` : ''}
        </div>
      </div>
      <div class="mock-test-score">
        <div class="mock-score-value">${test.score}%</div>
        <div class="mock-score-label">Score</div>
      </div>
    </div>
  `).join('');
}

function renderMockChart() {
  const canvas = document.getElementById('mockChart');
  if (!canvas || userData.mockTests.length === 0) return;
  
  // Destroy existing chart if it exists
  if (window.mockChartInstance) {
    window.mockChartInstance.destroy();
  }
  
  const ctx = canvas.getContext('2d');
  const sortedTests = userData.mockTests.sort((a, b) => new Date(a.date) - new Date(b.date));
  
  window.mockChartInstance = new Chart(ctx, {
    type: 'line',
    data: {
      labels: sortedTests.map(test => new Date(test.date).toLocaleDateString()),
      datasets: [{
        label: 'Score %',
        data: sortedTests.map(test => test.score),
        borderColor: '#1FB8CD',
        backgroundColor: 'rgba(31, 184, 205, 0.1)',
        tension: 0.4,
        fill: true
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: {
          beginAtZero: true,
          max: 100
        }
      }
    }
  });
}

// Session Control Functions
function setupSessionControls() {
  // Manual time entry
  const manualTimeForm = document.getElementById('manualTimeForm');
  if (manualTimeForm) {
    manualTimeForm.addEventListener('submit', function(e) {
      e.preventDefault();
      submitManualSession();
    });
  }
}

// Study Session Functions
function startStudySession() {
  const subject = document.getElementById('sessionSubject').value;
  if (!subject) {
    showMessage('Please select a subject first.', 'error');
    return;
  }
  
  appState.activeSessionSubject = subject;
  appState.activeSessionStart = new Date();
  
  // Update UI
  document.getElementById('startSessionBtn').classList.add('hidden');
  document.getElementById('stopSessionBtn').classList.remove('hidden');
  document.getElementById('activeSession').classList.remove('hidden');
  document.getElementById('activeSubject').textContent = subject;
  
  // Start timer
  appState.activeSessionTimer = setInterval(updateSessionTimer, 1000);
  updateSessionTimer();
  
  showMessage(`📚 Study session started for ${subject}!`, 'success');
}

function stopStudySession() {
  if (!appState.activeSessionStart || !appState.activeSessionSubject) return;
  
  const endTime = new Date();
  const duration = Math.floor((endTime - appState.activeSessionStart) / 1000 / 60); // in minutes
  
  if (duration < 1) {
    showMessage('Session must be at least 1 minute to be logged.', 'error');
    resetSession();
    return;
  }
  
  // Log the session
  const session = {
    id: Date.now(),
    subject: appState.activeSessionSubject,
    duration,
    date: new Date().toISOString().split('T')[0],
    timestamp: new Date().toISOString()
  };
  
  userData.studySessions.push(session);
  userData.totalStudyHours += duration / 60;
  
  // Update subject progress
  if (!userData.subjectProgress[session.subject]) {
    userData.subjectProgress[session.subject] = {
      progress: 0,
      hoursStudied: 0,
      mcqsCompleted: 0,
      accuracy: 0,
      status: 'Not Started'
    };
  }
  
  userData.subjectProgress[session.subject].hoursStudied += duration / 60;
  userData.subjectProgress[session.subject].status = 'In Progress';
  
  // Update study streak
  updateStudyStreak(session.date);
  
  saveToStorage('neetPgUserData', userData);
  
  showMessage(`✅ Study session completed! You studied ${session.subject} for ${duration} minutes.`, 'success');
  
  resetSession();
  updateDashboard();
}

function resetSession() {
  if (appState.activeSessionTimer) {
    clearInterval(appState.activeSessionTimer);
    appState.activeSessionTimer = null;
  }
  
  appState.activeSessionStart = null;
  appState.activeSessionSubject = null;
  
  // Update UI
  document.getElementById('startSessionBtn').classList.remove('hidden');
  document.getElementById('stopSessionBtn').classList.add('hidden');
  document.getElementById('activeSession').classList.add('hidden');
  document.getElementById('sessionSubject').selectedIndex = 0;
}

function updateSessionTimer() {
  if (!appState.activeSessionStart) return;
  
  const elapsed = new Date() - appState.activeSessionStart;
  const minutes = Math.floor(elapsed / 1000 / 60);
  const seconds = Math.floor((elapsed / 1000) % 60);
  
  const timerDisplay = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  document.getElementById('sessionTimer').textContent = timerDisplay;
}

function submitManualSession() {
  const subject = document.getElementById('manualSubject').value;
  const duration = parseInt(document.getElementById('manualMinutes').value);
  const date = document.getElementById('manualDate').value;
  
  if (!subject || !duration || !date) {
    showMessage('Please fill in all fields.', 'error');
    return;
  }
  
  const session = {
    id: Date.now(),
    subject,
    duration,
    date,
    timestamp: new Date().toISOString(),
    manual: true
  };
  
  userData.studySessions.push(session);
  userData.totalStudyHours += duration / 60;
  
  // Update subject progress
  if (!userData.subjectProgress[subject]) {
    userData.subjectProgress[subject] = {
      progress: 0,
      hoursStudied: 0,
      mcqsCompleted: 0,
      accuracy: 0,
      status: 'Not Started'
    };
  }
  
  userData.subjectProgress[subject].hoursStudied += duration / 60;
  userData.subjectProgress[subject].status = 'In Progress';
  
  // Update study streak
  updateStudyStreak(date);
  
  saveToStorage('neetPgUserData', userData);
  
  // Clear form and close modal
  document.getElementById('manualTimeForm').reset();
  setTodayDate();
  closeManualTimeModal();
  
  showMessage(`✅ Manual session logged! You studied ${subject} for ${duration} minutes.`, 'success');
  updateDashboard();
}

function updateStudyStreak(studyDate) {
  const today = new Date().toISOString().split('T')[0];
  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
  
  // Get all unique study dates from sessions, MCQs, and mock tests
  const allDates = new Set([
    ...userData.studySessions.map(s => s.date),
    ...userData.mcqSessions.map(s => s.date),
    ...userData.mockTests.map(s => s.date),
    studyDate
  ]);
  
  const sortedDates = Array.from(allDates).sort().reverse();
  
  // Calculate streak from today backwards
  let streak = 0;
  let currentDate = today;
  
  for (const date of sortedDates) {
    if (date === currentDate) {
      streak++;
      const prevDate = new Date(new Date(currentDate) - 86400000).toISOString().split('T')[0];
      currentDate = prevDate;
    } else if (date === yesterday && currentDate === today && !sortedDates.includes(today)) {
      // If no activity today but activity yesterday, start from yesterday
      if (date === yesterday) {
        streak++;
        currentDate = new Date(new Date(yesterday) - 86400000).toISOString().split('T')[0];
      }
    } else {
      break;
    }
  }
  
  userData.studyStreak = streak;
  userData.lastStudyDate = studyDate;
}

function updateDashboard() {
  // Calculate today's stats
  const today = new Date().toISOString().split('T')[0];
  
  const todayStudyMinutes = userData.studySessions
    .filter(s => s.date === today)
    .reduce((sum, s) => sum + s.duration, 0);
  
  const todayMCQs = userData.mcqSessions
    .filter(s => s.date === today)
    .reduce((sum, s) => sum + s.totalQuestions, 0);
  
  const todaySessions = userData.studySessions.filter(s => s.date === today).length;
  
  // Update today's progress
  document.getElementById('todayStudyTime').textContent = `${todayStudyMinutes} mins`;
  document.getElementById('todayMCQs').textContent = todayMCQs;
  document.getElementById('todaySessions').textContent = todaySessions;
  
  // Update overall stats
  document.getElementById('studyStreak').textContent = userData.studyStreak || 0;
  document.getElementById('overallAccuracy').textContent = `${userData.overallMCQAccuracy || 0}%`;
  document.getElementById('totalHours').textContent = Math.round(userData.totalStudyHours || 0);
  document.getElementById('totalMCQs').textContent = userData.totalMCQsCompleted || 0;
}

// Quick Action Functions
function startQuickSession() {
  showModal('manualTimeModal');
}

function quickMCQEntry() {
  // Switch to MCQ section
  const mcqNav = document.querySelector('[data-section="mcq"]');
  if (mcqNav) {
    mcqNav.click();
  }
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
  
  const userTypeKey = (userData.preferences?.userType === 'full-time') ? 'fullTime' : 
                     (userData.preferences?.userType === 'part-time') ? 'partTime' : 
                     (userData.preferences?.userType === 'intensive') ? 'intensive' : 
                     (userData.preferences?.userType === 'working') ? 'working' : 'fullTime';
  
  const prepLevelKey = (userData.preferences?.userType === 'working') ? 'working' : 'beginner';
  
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
    <div class="month-milestone">🎯 ${month.milestone}</div>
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
    monthlyViewBtn.addEventListener('click', function(e) {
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
    calendarViewBtn.addEventListener('click', function(e) {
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
    prevMonthBtn.addEventListener('click', function(e) {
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
    nextMonthBtn.addEventListener('click', function(e) {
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
  
  // Get all activity dates
  const activityDates = new Set([
    ...userData.studySessions.map(s => s.date),
    ...userData.mcqSessions.map(s => s.date),
    ...userData.mockTests.map(s => s.date)
  ]);
  
  // Add days of the month
  for (let day = 1; day <= lastDay.getDate(); day++) {
    const dayElement = document.createElement('div');
    dayElement.className = 'calendar-day';
    dayElement.textContent = day;
    
    const currentDate = new Date(appState.currentYear, appState.currentMonth, day);
    const dateString = currentDate.toISOString().split('T')[0];
    
    if (currentDate.toDateString() === today.toDateString()) {
      dayElement.classList.add('today');
    }
    
    if (activityDates.has(dateString)) {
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
    btn.addEventListener('click', function(e) {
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
  
  // Get actual progress from user data
  const subjectData = userData.subjectProgress[subject.name] || {
    progress: 0,
    hoursStudied: 0,
    mcqsCompleted: 0,
    accuracy: 0,
    status: 'Not Started'
  };
  
  card.innerHTML = `
    <div class="subject-header">
      <h4 class="subject-name">${subject.name}</h4>
      <span class="priority-badge ${priorityClass}">${subject.priority}</span>
    </div>
    <div class="subject-stats">
      <div><strong>Weightage:</strong> ${subject.weightage}%</div>
      <div><strong>Total Hours:</strong> ${subject.totalHours}h</div>
      <div><strong>MCQs Done:</strong> ${subjectData.mcqsCompleted}</div>
      <div><strong>Accuracy:</strong> ${subjectData.accuracy}%</div>
    </div>
    <div class="subject-progress">
      <span>Hours Studied: ${Math.round(subjectData.hoursStudied * 10) / 10}h | Status: ${subjectData.status}</span>
      <div class="progress-bar">
        <div class="progress-fill" style="width: ${Math.min((subjectData.hoursStudied / subject.totalHours) * 100, 100)}%"></div>
      </div>
    </div>
  `;
  
  return card;
}

// Utility Functions
function showModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('hidden');
    modal.classList.add('active');
  }
}

function hideModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('active');
    setTimeout(() => {
      modal.classList.add('hidden');
    }, 300);
  }
}

function showMessage(message, type = 'success') {
  // Create or update message element
  let messageEl = document.getElementById('appMessage');
  if (!messageEl) {
    messageEl = document.createElement('div');
    messageEl.id = 'appMessage';
    messageEl.style.cssText = `
      position: fixed;
      top: 80px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 3000;
      max-width: 500px;
      padding: 12px 16px;
      border-radius: 8px;
      font-size: 14px;
      font-weight: 500;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      transition: all 0.3s ease;
    `;
    document.body.appendChild(messageEl);
  }
  
  messageEl.textContent = message;
  messageEl.className = `${type}-message`;
  
  // Auto hide after 4 seconds
  setTimeout(() => {
    if (messageEl.parentNode) {
      messageEl.parentNode.removeChild(messageEl);
    }
  }, 4000);
}

function populateSettingsForm() {
  const dailyHours = document.getElementById('dailyHours');
  const dailyHoursDisplay = document.getElementById('dailyHoursDisplay');
  const userTypeSelect = document.getElementById('userTypeSelect');
  const targetRankSettings = document.getElementById('targetRankSettings');
  const examDateSettings = document.getElementById('examDateSettings');
  
  if (dailyHours) {
    dailyHours.value = userData.preferences?.studyHours || 10;
    if (dailyHoursDisplay) dailyHoursDisplay.textContent = `${userData.preferences?.studyHours || 10} hours`;
  }
  if (userTypeSelect) userTypeSelect.value = userData.preferences?.userType || 'full-time';
  if (targetRankSettings) targetRankSettings.value = userData.preferences?.targetRank || '';
  if (examDateSettings) examDateSettings.value = userData.preferences?.examDate || '';
  
  // Add event listener for hours range
  if (dailyHours && dailyHoursDisplay) {
    ['input', 'change'].forEach(eventType => {
      dailyHours.addEventListener(eventType, function(e) {
        const hours = parseInt(e.target.value);
        dailyHoursDisplay.textContent = `${hours} hours`;
      });
    });
  }
}

// Global Functions for HTML
function closeSettings() {
  hideModal('settingsModal');
}

function saveSettings() {
  const dailyHours = document.getElementById('dailyHours');
  const userTypeSelect = document.getElementById('userTypeSelect');
  const targetRankSettings = document.getElementById('targetRankSettings');
  const examDateSettings = document.getElementById('examDateSettings');
  
  if (dailyHours) userData.preferences.studyHours = parseInt(dailyHours.value);
  if (userTypeSelect) userData.preferences.userType = userTypeSelect.value;
  if (targetRankSettings) userData.preferences.targetRank = targetRankSettings.value;
  if (examDateSettings) userData.preferences.examDate = examDateSettings.value;
  
  saveToStorage('neetPgUserData', userData);
  closeSettings();
  
  renderMonthlyPlan();
  showMessage('Settings saved successfully!', 'success');
}

function resetToDefaults() {
  userData.preferences = {
    ...userData.preferences,
    userType: 'full-time',
    studyHours: 10,
    targetRank: '1000',
    examDate: ''
  };
  
  populateSettingsForm();
  saveToStorage('neetPgUserData', userData);
  showMessage('Settings reset to defaults!', 'success');
}

function closeManualTimeModal() {
  hideModal('manualTimeModal');
}

// Application Initialization
document.addEventListener('DOMContentLoaded', function() {
  console.log('🎯 NEET PG Study Planner - Enhanced Version Starting...');
  
  // Load saved user data
  const savedData = loadFromStorage('neetPgUserData', {});
  
  if (savedData.preferences?.onboardingComplete) {
    // User has completed onboarding, show main app
    console.log('✅ User has completed onboarding, loading main app...');
    const onboarding = document.getElementById('onboarding');
    const mainApp = document.getElementById('mainApp');
    
    if (onboarding) onboarding.classList.add('hidden');
    if (mainApp) mainApp.classList.remove('hidden');
    
    // Merge saved data
    userData = { ...userData, ...savedData };
    
    setTimeout(() => {
      initializeMainApp();
    }, 100);
  } else {
    // Show onboarding
    console.log('🔄 Starting enhanced 5-step onboarding flow...');
    initializeOnboarding();
  }
  
  console.log('🎉 Application initialized successfully');
});

// Make functions available globally for HTML onclick handlers
window.startQuickSession = startQuickSession;
window.quickMCQEntry = quickMCQEntry;
window.startStudySession = startStudySession;
window.stopStudySession = stopStudySession;
window.closeSettings = closeSettings;
window.saveSettings = saveSettings;
window.resetToDefaults = resetToDefaults;
window.closeManualTimeModal = closeManualTimeModal;