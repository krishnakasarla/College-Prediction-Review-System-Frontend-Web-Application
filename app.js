// Application Data
const collegeData = {
  "colleges": [
    {
      "id": 1,
      "name": "IIT Madras",
      "location": "Chennai, Tamil Nadu",
      "nirf_rank": 1,
      "naac_grade": "A++",
      "type": "Government",
      "stream": "Engineering",
      "specializations": ["Computer Science", "Mechanical", "Electrical", "Civil", "Chemical", "Aerospace"],
      "fees_annual": 200000,
      "cutoff": {"general": 100, "obc": 500, "sc": 1000, "st": 1200},
      "placement_avg": 1800000,
      "logo": "🏛️",
      "description": "Premier engineering institute with world-class research facilities"
    },
    {
      "id": 2,
      "name": "IIT Delhi",
      "location": "New Delhi",
      "nirf_rank": 2,
      "naac_grade": "A++",
      "type": "Government",
      "stream": "Engineering",
      "specializations": ["Computer Science", "Mechanical", "Electrical", "Civil", "Chemical"],
      "fees_annual": 200000,
      "cutoff": {"general": 150, "obc": 600, "sc": 1200, "st": 1400},
      "placement_avg": 1700000,
      "logo": "🏛️",
      "description": "Top engineering college in the capital with excellent faculty"
    },
    {
      "id": 3,
      "name": "IIT Bombay",
      "location": "Mumbai, Maharashtra",
      "nirf_rank": 3,
      "naac_grade": "A++",
      "type": "Government",
      "stream": "Engineering",
      "specializations": ["Computer Science", "Mechanical", "Electrical", "Civil", "Chemical"],
      "fees_annual": 200000,
      "cutoff": {"general": 200, "obc": 700, "sc": 1300, "st": 1500},
      "placement_avg": 1900000,
      "logo": "🏛️",
      "description": "Leading technical institute with strong industry connections"
    },
    {
      "id": 4,
      "name": "AIIMS Delhi",
      "location": "New Delhi",
      "nirf_rank": 1,
      "naac_grade": "A++",
      "type": "Government",
      "stream": "Medical",
      "specializations": ["MBBS", "BDS", "Nursing", "Physiotherapy"],
      "fees_annual": 50000,
      "cutoff": {"general": 50, "obc": 200, "sc": 1000, "st": 1500},
      "placement_avg": 1200000,
      "logo": "🏥",
      "description": "Premier medical institution with excellent clinical training"
    },
    {
      "id": 5,
      "name": "JIPMER Puducherry",
      "location": "Puducherry",
      "nirf_rank": 5,
      "naac_grade": "A+",
      "type": "Government",
      "stream": "Medical",
      "specializations": ["MBBS", "BDS", "Nursing"],
      "fees_annual": 60000,
      "cutoff": {"general": 300, "obc": 800, "sc": 2000, "st": 2500},
      "placement_avg": 1000000,
      "logo": "🏥",
      "description": "Historic medical college with comprehensive healthcare programs"
    },
    {
      "id": 6,
      "name": "Delhi University",
      "location": "New Delhi",
      "nirf_rank": 13,
      "naac_grade": "A+",
      "type": "Government",
      "stream": "Arts",
      "specializations": ["English", "Economics", "Political Science", "History", "Psychology"],
      "fees_annual": 15000,
      "cutoff": {"general": 95, "obc": 92, "sc": 85, "st": 80},
      "placement_avg": 600000,
      "logo": "🎓",
      "description": "Premier university offering diverse undergraduate and postgraduate programs"
    },
    {
      "id": 7,
      "name": "VIT Vellore",
      "location": "Vellore, Tamil Nadu",
      "nirf_rank": 11,
      "naac_grade": "A+",
      "type": "Private",
      "stream": "Engineering",
      "specializations": ["Computer Science", "Electronics", "Mechanical", "Biotechnology"],
      "fees_annual": 400000,
      "cutoff": {"general": 5000, "obc": 6000, "sc": 8000, "st": 9000},
      "placement_avg": 800000,
      "logo": "🏛️",
      "description": "Top private engineering college with modern infrastructure"
    },
    {
      "id": 8,
      "name": "BITS Pilani",
      "location": "Pilani, Rajasthan",
      "nirf_rank": 25,
      "naac_grade": "A",
      "type": "Private",
      "stream": "Engineering",
      "specializations": ["Computer Science", "Electronics", "Chemical", "Mechanical"],
      "fees_annual": 450000,
      "cutoff": {"general": 3000, "obc": 4000, "sc": 6000, "st": 7000},
      "placement_avg": 1200000,
      "logo": "🏛️",
      "description": "Prestigious private institute known for innovation and research"
    },
    {
      "id": 9,
      "name": "Christ University",
      "location": "Bangalore, Karnataka",
      "nirf_rank": 40,
      "naac_grade": "A++",
      "type": "Private",
      "stream": "Commerce",
      "specializations": ["BBA", "BCA", "B.Com", "Economics"],
      "fees_annual": 200000,
      "cutoff": {"general": 85, "obc": 82, "sc": 75, "st": 70},
      "placement_avg": 500000,
      "logo": "🎓",
      "description": "Top-rated university with diverse academic programs"
    },
    {
      "id": 10,
      "name": "NIT Trichy",
      "location": "Tiruchirappalli, Tamil Nadu",
      "nirf_rank": 9,
      "naac_grade": "A++",
      "type": "Government",
      "stream": "Engineering",
      "specializations": ["Computer Science", "Electrical", "Mechanical", "Civil"],
      "fees_annual": 150000,
      "cutoff": {"general": 1000, "obc": 2000, "sc": 4000, "st": 5000},
      "placement_avg": 1100000,
      "logo": "🏛️",
      "description": "Top NIT with excellent academic and research facilities"
    }
  ],
  "courses": [
    {
      "id": 1,
      "name": "Computer Science Engineering",
      "stream": "Engineering",
      "duration": "4 years",
      "eligibility": "10+2 with PCM, JEE Main",
      "career_prospects": ["Software Engineer", "Data Scientist", "Product Manager"],
      "avg_salary": 1200000,
      "top_colleges": ["IIT Madras", "IIT Delhi", "IIT Bombay"]
    },
    {
      "id": 2,
      "name": "MBBS",
      "stream": "Medical",
      "duration": "5.5 years",
      "eligibility": "10+2 with PCB, NEET",
      "career_prospects": ["Doctor", "Surgeon", "Medical Officer"],
      "avg_salary": 1000000,
      "top_colleges": ["AIIMS Delhi", "JIPMER", "KGMU"]
    },
    {
      "id": 3,
      "name": "Bachelor of Business Administration",
      "stream": "Commerce",
      "duration": "3 years",
      "eligibility": "10+2 any stream",
      "career_prospects": ["Manager", "Consultant", "Entrepreneur"],
      "avg_salary": 500000,
      "top_colleges": ["Christ University", "DU", "Symbiosis"]
    }
  ],
  "reviews": [
    {
      "id": 1,
      "college_id": 1,
      "student_name": "Rahul Kumar",
      "rating": 5,
      "review": "Excellent infrastructure and faculty. Great research opportunities.",
      "date": "2024-03-15"
    },
    {
      "id": 2,
      "college_id": 1,
      "student_name": "Priya Sharma",
      "rating": 4,
      "review": "Good academics but campus life could be better.",
      "date": "2024-03-10"
    },
    {
      "id": 3,
      "college_id": 4,
      "student_name": "Dr. Amit Singh",
      "rating": 5,
      "review": "Best medical education in India. Highly recommended.",
      "date": "2024-03-12"
    }
  ],
  "faqs": [
    {
      "question": "How accurate are the college predictions?",
      "answer": "Our predictions are based on historical data and current trends. While we strive for accuracy, actual admissions depend on various factors."
    },
    {
      "question": "Can I update my preferences later?",
      "answer": "Yes, you can update your preferences anytime and get fresh recommendations."
    }
  ]
};

// Application State
let currentUser = null;
let currentStep = 1;
let userPreferences = {};
let favoriteColleges = [];

// Specializations mapping
const specializationsByStream = {
  "Engineering": ["Computer Science", "Mechanical", "Electrical", "Civil", "Chemical", "Electronics", "Aerospace", "Biotechnology"],
  "Medical": ["MBBS", "BDS", "Nursing", "Physiotherapy", "Pharmacy"],
  "Commerce": ["BBA", "BCA", "B.Com", "Economics", "Finance", "Marketing"],
  "Arts": ["English", "Economics", "Political Science", "History", "Psychology", "Sociology"],
  "Science": ["Physics", "Chemistry", "Mathematics", "Biology", "Statistics"]
};

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
  initializeApp();
  setupEventListeners();
  loadFeaturedColleges();
  loadTestimonials();
  loadFAQs();
  populateCollegeDropdowns();
});

// Initialize Application
function initializeApp() {
  // Check for existing user session
  const savedUser = JSON.parse(sessionStorage.getItem('currentUser') || 'null');
  if (savedUser) {
    currentUser = savedUser;
    updateAuthUI();
  }

  // Load saved preferences
  const savedPreferences = JSON.parse(sessionStorage.getItem('userPreferences') || '{}');
  userPreferences = savedPreferences;

  // Load favorites
  const savedFavorites = JSON.parse(sessionStorage.getItem('favoriteColleges') || '[]');
  favoriteColleges = savedFavorites;
}

// Setup Event Listeners
function setupEventListeners() {
  // Navigation
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetPage = this.getAttribute('data-page');
      if (targetPage) {
        showPage(targetPage);
      }
    });
  });

  // Hero buttons and other page navigation buttons
  const pageButtons = document.querySelectorAll('[data-page]');
  pageButtons.forEach(button => {
    button.addEventListener('click', function(e) {
      if (this.tagName === 'BUTTON') {
        e.preventDefault();
        const targetPage = this.getAttribute('data-page');
        if (targetPage) {
          showPage(targetPage);
        }
      }
    });
  });

  // Footer navigation links
  const footerLinks = document.querySelectorAll('a[data-page]');
  footerLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetPage = this.getAttribute('data-page');
      if (targetPage) {
        showPage(targetPage);
      }
    });
  });

  // Auth buttons
  const loginBtn = document.getElementById('loginBtn');
  const registerBtn = document.getElementById('registerBtn');
  const logoutBtn = document.getElementById('logoutBtn');
  
  if (loginBtn) loginBtn.addEventListener('click', () => showModal('loginModal'));
  if (registerBtn) registerBtn.addEventListener('click', () => showModal('registerModal'));
  if (logoutBtn) logoutBtn.addEventListener('click', logout);

  // Modal close buttons
  document.querySelectorAll('.modal-close').forEach(btn => {
    btn.addEventListener('click', function() {
      const modalId = this.getAttribute('data-modal');
      if (modalId) {
        hideModal(modalId);
      }
    });
  });

  // Close modals when clicking outside
  document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', function(e) {
      if (e.target === this) {
        this.classList.add('hidden');
      }
    });
  });

  // Forms
  setupFormListeners();

  // Stream dropdown change listener - Fix for specialization dropdown
  const streamSelect = document.getElementById('stream');
  if (streamSelect) {
    streamSelect.addEventListener('change', updateSpecializations);
  }

  // Review modal
  const addReviewBtn = document.getElementById('addReviewBtn');
  if (addReviewBtn) {
    addReviewBtn.addEventListener('click', () => {
      if (currentUser) {
        showModal('addReviewModal');
      } else {
        showMessage('Please login to add a review', 'warning');
        showModal('loginModal');
      }
    });
  }

  // Rating input
  setupRatingInput();

  // Search and filters
  setupSearchAndFilters();
}

// Page Navigation
function showPage(pageId) {
  console.log('Navigating to page:', pageId); // Debug log
  
  // Update navigation
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('data-page') === pageId) {
      link.classList.add('active');
    }
  });

  // Update pages
  const pages = document.querySelectorAll('.page');
  pages.forEach(page => {
    page.classList.remove('active');
    if (page.id === pageId) {
      page.classList.add('active');
    }
  });

  // Load page-specific content
  switch(pageId) {
    case 'predictions':
      if (Object.keys(userPreferences).length > 0) {
        loadPredictions();
      } else {
        showMessage('Please complete your preferences first to get predictions', 'warning');
        setTimeout(() => showPage('selection'), 2000);
      }
      break;
    case 'reviews':
      loadReviews();
      break;
    case 'courses':
      loadCourses();
      break;
    case 'selection':
      resetForm();
      // Initialize specializations dropdown after form reset
      setTimeout(() => {
        updateSpecializations();
      }, 100);
      break;
  }
}

// Modal Management
function showModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('hidden');
  }
}

function hideModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('hidden');
  }
}

// Authentication
function setupFormListeners() {
  // Login Form
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const email = document.getElementById('loginEmail').value;
      const password = document.getElementById('loginPassword').value;
      
      if (email && password) {
        currentUser = {
          name: email.split('@')[0].charAt(0).toUpperCase() + email.split('@')[0].slice(1),
          email: email
        };
        sessionStorage.setItem('currentUser', JSON.stringify(currentUser));
        updateAuthUI();
        hideModal('loginModal');
        showMessage('Successfully logged in!', 'success');
        this.reset();
      }
    });
  }

  // Register Form
  const registerForm = document.getElementById('registerForm');
  if (registerForm) {
    registerForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const name = document.getElementById('regName').value;
      const email = document.getElementById('regEmail').value;
      const mobile = document.getElementById('regMobile').value;
      const password = document.getElementById('regPassword').value;
      
      if (name && email && mobile && password) {
        currentUser = { name, email, mobile };
        sessionStorage.setItem('currentUser', JSON.stringify(currentUser));
        updateAuthUI();
        hideModal('registerModal');
        showMessage('Successfully registered and logged in!', 'success');
        this.reset();
      }
    });
  }

  // Preferences Form
  const preferencesForm = document.getElementById('preferencesForm');
  if (preferencesForm) {
    preferencesForm.addEventListener('submit', function(e) {
      e.preventDefault();
      if (validateCurrentStep()) {
        savePreferences();
        showPage('predictions');
      }
    });
  }

  // Contact Form
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      showMessage('Thank you for your message! We will get back to you soon.', 'success');
      this.reset();
    });
  }

  // Add Review Form
  const addReviewForm = document.getElementById('addReviewForm');
  if (addReviewForm) {
    addReviewForm.addEventListener('submit', function(e) {
      e.preventDefault();
      addReview();
      this.reset();
      hideModal('addReviewModal');
    });
  }
}

function updateAuthUI() {
  const loginBtn = document.getElementById('loginBtn');
  const registerBtn = document.getElementById('registerBtn');
  const userMenu = document.getElementById('userMenu');
  const userName = document.getElementById('userName');

  if (currentUser) {
    if (loginBtn) loginBtn.classList.add('hidden');
    if (registerBtn) registerBtn.classList.add('hidden');
    if (userMenu) userMenu.classList.remove('hidden');
    if (userName) userName.textContent = currentUser.name;
  } else {
    if (loginBtn) loginBtn.classList.remove('hidden');
    if (registerBtn) registerBtn.classList.remove('hidden');
    if (userMenu) userMenu.classList.add('hidden');
  }
}

function logout() {
  currentUser = null;
  sessionStorage.removeItem('currentUser');
  sessionStorage.removeItem('userPreferences');
  sessionStorage.removeItem('favoriteColleges');
  userPreferences = {};
  favoriteColleges = [];
  updateAuthUI();
  showMessage('Successfully logged out!', 'success');
  showPage('home');
}

// Multi-step Form
function resetForm() {
  currentStep = 1;
  updateFormStep();
}

function nextStep() {
  if (validateCurrentStep()) {
    currentStep++;
    updateFormStep();
  }
}

function prevStep() {
  currentStep--;
  updateFormStep();
}

function updateFormStep() {
  // Update progress
  const progressFill = document.getElementById('progressFill');
  const currentStepSpan = document.getElementById('currentStep');
  
  if (progressFill) {
    progressFill.style.width = `${(currentStep / 4) * 100}%`;
  }
  if (currentStepSpan) {
    currentStepSpan.textContent = currentStep;
  }

  // Show/hide steps
  document.querySelectorAll('.form-step').forEach((step, index) => {
    if (index + 1 === currentStep) {
      step.classList.add('active');
    } else {
      step.classList.remove('active');
    }
  });
}

function validateCurrentStep() {
  const currentStepElement = document.getElementById(`step${currentStep}`);
  if (!currentStepElement) return false;
  
  const requiredFields = currentStepElement.querySelectorAll('[required]');
  
  for (let field of requiredFields) {
    if (!field.value.trim()) {
      showMessage('Please fill all required fields', 'error');
      field.focus();
      return false;
    }
  }
  return true;
}

function updateSpecializations() {
  const streamSelect = document.getElementById('stream');
  const specializationSelect = document.getElementById('specialization');
  
  if (!streamSelect || !specializationSelect) return;
  
  const selectedStream = streamSelect.value;
  
  // Clear existing options
  specializationSelect.innerHTML = '<option value="">Select Specialization</option>';
  
  if (selectedStream && specializationsByStream[selectedStream]) {
    specializationsByStream[selectedStream].forEach(spec => {
      const option = document.createElement('option');
      option.value = spec;
      option.textContent = spec;
      specializationSelect.appendChild(option);
    });
    
    // If there's a saved preference, restore it
    if (userPreferences.specialization && 
        specializationsByStream[selectedStream].includes(userPreferences.specialization)) {
      specializationSelect.value = userPreferences.specialization;
    }
  }
}

function savePreferences() {
  userPreferences = {
    rank: document.getElementById('rank')?.value || '',
    percentile: document.getElementById('percentile')?.value || '',
    category: document.getElementById('category')?.value || '',
    stream: document.getElementById('stream')?.value || '',
    specialization: document.getElementById('specialization')?.value || '',
    state: document.getElementById('state')?.value || '',
    budget: document.getElementById('budget')?.value || '',
    collegeType: document.getElementById('collegeType')?.value || '',
    fullName: document.getElementById('fullName')?.value || '',
    email: document.getElementById('email')?.value || '',
    mobile: document.getElementById('mobile')?.value || ''
  };
  
  sessionStorage.setItem('userPreferences', JSON.stringify(userPreferences));
  showMessage('Preferences saved! Generating recommendations...', 'success');
}

// College Predictions
function loadPredictions() {
  const resultsContainer = document.getElementById('predictionsResults');
  if (!resultsContainer) return;
  
  const filteredColleges = getFilteredColleges();
  resultsContainer.innerHTML = '';
  
  if (filteredColleges.length === 0) {
    resultsContainer.innerHTML = '<p class="text-center">No colleges match your criteria. Try adjusting your preferences.</p>';
    return;
  }
  
  filteredColleges.forEach(college => {
    const collegeCard = createCollegeCard(college, true);
    resultsContainer.appendChild(collegeCard);
  });
}

function getFilteredColleges() {
  let filtered = collegeData.colleges.filter(college => {
    // Stream filter
    if (userPreferences.stream && college.stream !== userPreferences.stream) {
      return false;
    }
    
    // Specialization filter
    if (userPreferences.specialization && 
        !college.specializations.includes(userPreferences.specialization)) {
      return false;
    }
    
    // State filter
    if (userPreferences.state && userPreferences.state !== 'Any' &&
        !college.location.includes(userPreferences.state)) {
      return false;
    }
    
    // Budget filter
    if (userPreferences.budget && 
        college.fees_annual > parseInt(userPreferences.budget)) {
      return false;
    }
    
    // College type filter
    if (userPreferences.collegeType && userPreferences.collegeType !== 'Any' &&
        college.type !== userPreferences.collegeType) {
      return false;
    }
    
    return true;
  });
  
  // Sort by NIRF rank
  return filtered.sort((a, b) => a.nirf_rank - b.nirf_rank);
}

// College Card Creation
function createCollegeCard(college, showActions = false) {
  const div = document.createElement('div');
  div.className = 'college-card';
  
  const isFavorite = favoriteColleges.includes(college.id);
  const cutoff = userPreferences.category ? 
    college.cutoff[userPreferences.category] || 'N/A' : 'N/A';
  
  div.innerHTML = `
    <div class="college-header">
      <div class="college-logo">${college.logo}</div>
      <div class="college-info">
        <h4>${college.name}</h4>
        <p>${college.location}</p>
      </div>
    </div>
    <div class="college-details">
      <div class="detail-row">
        <span class="detail-label">NIRF Rank:</span>
        <span class="detail-value">#${college.nirf_rank}</span>
      </div>
      <div class="detail-row">
        <span class="detail-label">NAAC Grade:</span>
        <span class="detail-value">${college.naac_grade}</span>
      </div>
      <div class="detail-row">
        <span class="detail-label">Type:</span>
        <span class="detail-value">${college.type}</span>
      </div>
      <div class="detail-row">
        <span class="detail-label">Annual Fees:</span>
        <span class="detail-value">₹${college.fees_annual.toLocaleString()}</span>
      </div>
      <div class="detail-row">
        <span class="detail-label">Avg. Placement:</span>
        <span class="detail-value">₹${college.placement_avg.toLocaleString()}</span>
      </div>
      <div class="detail-row">
        <span class="detail-label">Cutoff (${userPreferences.category || 'General'}):</span>
        <span class="detail-value">${cutoff}</span>
      </div>
    </div>
    <p>${college.description}</p>
    ${showActions ? `
    <div class="college-actions">
      <button class="btn btn--outline btn--sm" onclick="toggleFavorite(${college.id})">
        ${isFavorite ? '❤️ Saved' : '🤍 Save'}
      </button>
      <button class="btn btn--secondary btn--sm" onclick="viewCollegeReviews(${college.id})">
        Reviews
      </button>
    </div>
    ` : ''}
  `;
  
  return div;
}

function toggleFavorite(collegeId) {
  if (!currentUser) {
    showMessage('Please login to save favorites', 'warning');
    return;
  }
  
  if (favoriteColleges.includes(collegeId)) {
    favoriteColleges = favoriteColleges.filter(id => id !== collegeId);
    showMessage('Removed from favorites', 'success');
  } else {
    favoriteColleges.push(collegeId);
    showMessage('Added to favorites', 'success');
  }
  
  sessionStorage.setItem('favoriteColleges', JSON.stringify(favoriteColleges));
  loadPredictions(); // Refresh the display
}

// Reviews System
function loadReviews() {
  const reviewsList = document.getElementById('reviewsList');
  const collegeFilter = document.getElementById('collegeFilter');
  
  if (!reviewsList) return;
  
  const collegeFilterValue = collegeFilter ? collegeFilter.value : '';
  let filteredReviews = collegeData.reviews;
  
  if (collegeFilterValue) {
    filteredReviews = collegeData.reviews.filter(review => 
      review.college_id === parseInt(collegeFilterValue)
    );
  }
  
  reviewsList.innerHTML = '';
  
  filteredReviews.forEach(review => {
    const college = collegeData.colleges.find(c => c.id === review.college_id);
    if (college) {
      const reviewCard = createReviewCard(review, college);
      reviewsList.appendChild(reviewCard);
    }
  });
}

function createReviewCard(review, college) {
  const div = document.createElement('div');
  div.className = 'review-card';
  
  div.innerHTML = `
    <div class="review-header">
      <span class="review-college">${college.name}</span>
      <span class="review-date">${formatDate(review.date)}</span>
    </div>
    <div class="review-rating">
      <span class="stars">${'★'.repeat(review.rating)}${'☆'.repeat(5-review.rating)}</span>
    </div>
    <div class="review-text">${review.review}</div>
    <div class="review-author">- ${review.student_name}</div>
  `;
  
  return div;
}

function setupRatingInput() {
  const stars = document.querySelectorAll('.rating-input .star');
  const ratingInput = document.getElementById('reviewRating');
  
  if (!ratingInput) return;
  
  stars.forEach(star => {
    star.addEventListener('click', function() {
      const rating = parseInt(this.getAttribute('data-rating'));
      ratingInput.value = rating;
      
      stars.forEach((s, index) => {
        if (index < rating) {
          s.classList.add('active');
        } else {
          s.classList.remove('active');
        }
      });
    });
    
    star.addEventListener('mouseover', function() {
      const rating = parseInt(this.getAttribute('data-rating'));
      stars.forEach((s, index) => {
        if (index < rating) {
          s.style.color = 'var(--color-warning)';
        } else {
          s.style.color = 'var(--color-border)';
        }
      });
    });
  });
  
  const ratingContainer = document.querySelector('.rating-input');
  if (ratingContainer) {
    ratingContainer.addEventListener('mouseleave', function() {
      const currentRating = parseInt(ratingInput.value) || 0;
      stars.forEach((s, index) => {
        if (index < currentRating) {
          s.style.color = 'var(--color-warning)';
        } else {
          s.style.color = 'var(--color-border)';
        }
      });
    });
  }
}

function addReview() {
  const collegeSelect = document.getElementById('reviewCollege');
  const ratingInput = document.getElementById('reviewRating');
  const reviewTextarea = document.getElementById('reviewText');
  const anonymousCheckbox = document.getElementById('reviewAnonymous');
  
  if (!collegeSelect || !ratingInput || !reviewTextarea || !currentUser) return;
  
  const collegeId = parseInt(collegeSelect.value);
  const rating = parseInt(ratingInput.value);
  const reviewText = reviewTextarea.value;
  const isAnonymous = anonymousCheckbox ? anonymousCheckbox.checked : false;
  
  if (!collegeId || !rating || !reviewText) {
    showMessage('Please fill all fields', 'error');
    return;
  }
  
  const newReview = {
    id: collegeData.reviews.length + 1,
    college_id: collegeId,
    student_name: isAnonymous ? 'Anonymous' : currentUser.name,
    rating: rating,
    review: reviewText,
    date: new Date().toISOString().split('T')[0]
  };
  
  collegeData.reviews.push(newReview);
  showMessage('Review added successfully!', 'success');
  loadReviews();
  
  // Reset rating stars
  const stars = document.querySelectorAll('.rating-input .star');
  stars.forEach(star => star.classList.remove('active'));
  ratingInput.value = '';
}

function viewCollegeReviews(collegeId) {
  const collegeFilter = document.getElementById('collegeFilter');
  if (collegeFilter) {
    collegeFilter.value = collegeId;
  }
  showPage('reviews');
}

// Course Recommendations
function loadCourses() {
  const coursesGrid = document.getElementById('coursesGrid');
  if (!coursesGrid) return;
  
  coursesGrid.innerHTML = '';
  
  let filteredCourses = collegeData.courses;
  if (userPreferences.stream) {
    filteredCourses = collegeData.courses.filter(course => 
      course.stream === userPreferences.stream
    );
  }
  
  filteredCourses.forEach(course => {
    const courseCard = createCourseCard(course);
    coursesGrid.appendChild(courseCard);
  });
}

function createCourseCard(course) {
  const div = document.createElement('div');
  div.className = 'course-card';
  
  div.innerHTML = `
    <h4>${course.name}</h4>
    <div class="course-details">
      <div class="detail-row">
        <span class="detail-label">Duration:</span>
        <span class="detail-value">${course.duration}</span>
      </div>
      <div class="detail-row">
        <span class="detail-label">Eligibility:</span>
        <span class="detail-value">${course.eligibility}</span>
      </div>
      <div class="detail-row">
        <span class="detail-label">Avg. Salary:</span>
        <span class="detail-value">₹${course.avg_salary.toLocaleString()}</span>
      </div>
    </div>
    <div class="course-prospects">
      <h5>Career Prospects:</h5>
      <div class="prospects-list">
        ${course.career_prospects.map(prospect => 
          `<span class="prospect-tag">${prospect}</span>`
        ).join('')}
      </div>
    </div>
    <div class="detail-row">
      <span class="detail-label">Top Colleges:</span>
      <span class="detail-value">${course.top_colleges.join(', ')}</span>
    </div>
  `;
  
  return div;
}

// Search and Filter
function setupSearchAndFilters() {
  const searchInput = document.getElementById('searchCollege');
  const sortSelect = document.getElementById('sortBy');
  const collegeFilterSelect = document.getElementById('collegeFilter');
  
  if (searchInput) {
    searchInput.addEventListener('input', function() {
      filterAndSortColleges();
    });
  }
  
  if (sortSelect) {
    sortSelect.addEventListener('change', function() {
      filterAndSortColleges();
    });
  }
  
  if (collegeFilterSelect) {
    collegeFilterSelect.addEventListener('change', function() {
      loadReviews();
    });
  }
}

function filterAndSortColleges() {
  const searchInput = document.getElementById('searchCollege');
  const sortSelect = document.getElementById('sortBy');
  
  if (!searchInput || !sortSelect) return;
  
  const searchTerm = searchInput.value.toLowerCase();
  const sortBy = sortSelect.value;
  
  let colleges = getFilteredColleges();
  
  // Apply search filter
  if (searchTerm) {
    colleges = colleges.filter(college => 
      college.name.toLowerCase().includes(searchTerm) ||
      college.location.toLowerCase().includes(searchTerm)
    );
  }
  
  // Apply sorting
  colleges.sort((a, b) => {
    switch(sortBy) {
      case 'fees_annual':
        return a.fees_annual - b.fees_annual;
      case 'placement_avg':
        return b.placement_avg - a.placement_avg;
      default:
        return a.nirf_rank - b.nirf_rank;
    }
  });
  
  // Render results
  const resultsContainer = document.getElementById('predictionsResults');
  if (resultsContainer) {
    resultsContainer.innerHTML = '';
    colleges.forEach(college => {
      const collegeCard = createCollegeCard(college, true);
      resultsContainer.appendChild(collegeCard);
    });
  }
}

// Utility Functions
function showMessage(message, type = 'info') {
  // Remove existing messages
  const existingMessages = document.querySelectorAll('.message');
  existingMessages.forEach(msg => msg.remove());
  
  const messageDiv = document.createElement('div');
  messageDiv.className = `message message--${type}`;
  messageDiv.textContent = message;
  
  // Insert at the beginning of main content
  const mainContent = document.getElementById('mainContent');
  if (mainContent) {
    mainContent.insertBefore(messageDiv, mainContent.firstChild);
  }
  
  // Auto remove after 5 seconds
  setTimeout(() => {
    if (messageDiv.parentNode) {
      messageDiv.parentNode.removeChild(messageDiv);
    }
  }, 5000);
}

function formatDate(dateString) {
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(dateString).toLocaleDateString(undefined, options);
}

// Load Featured Content
function loadFeaturedColleges() {
  const container = document.getElementById('featuredColleges');
  if (!container) return;
  
  const topColleges = collegeData.colleges
    .sort((a, b) => a.nirf_rank - b.nirf_rank)
    .slice(0, 6);
  
  container.innerHTML = '';
  topColleges.forEach(college => {
    const card = createCollegeCard(college);
    container.appendChild(card);
  });
}

function loadTestimonials() {
  const container = document.getElementById('testimonials');
  if (!container) return;
  
  const testimonials = [
    {
      text: "College Selector helped me find the perfect engineering college. The predictions were spot on!",
      author: "Ankit Sharma, IIT Delhi"
    },
    {
      text: "The review system gave me real insights into college life. Highly recommend this platform.",
      author: "Priya Patel, AIIMS Delhi"
    },
    {
      text: "Found my dream college through their recommendations. The process was so smooth and informative.",
      author: "Rohit Kumar, NIT Trichy"
    }
  ];
  
  container.innerHTML = '';
  testimonials.forEach(testimonial => {
    const div = document.createElement('div');
    div.className = 'testimonial-card';
    div.innerHTML = `
      <p class="testimonial-text">"${testimonial.text}"</p>
      <div class="testimonial-author">${testimonial.author}</div>
    `;
    container.appendChild(div);
  });
}

function loadFAQs() {
  const container = document.getElementById('faqList');
  if (!container) return;
  
  container.innerHTML = '';
  collegeData.faqs.forEach(faq => {
    const div = document.createElement('div');
    div.className = 'faq-item';
    div.innerHTML = `
      <div class="faq-question">${faq.question}</div>
      <p class="faq-answer">${faq.answer}</p>
    `;
    container.appendChild(div);
  });
}

function populateCollegeDropdowns() {
  const reviewCollegeSelect = document.getElementById('reviewCollege');
  const collegeFilterSelect = document.getElementById('collegeFilter');
  
  if (reviewCollegeSelect) {
    collegeData.colleges.forEach(college => {
      const option = document.createElement('option');
      option.value = college.id;
      option.textContent = college.name;
      reviewCollegeSelect.appendChild(option);
    });
  }
  
  if (collegeFilterSelect) {
    collegeData.colleges.forEach(college => {
      const option = document.createElement('option');
      option.value = college.id;
      option.textContent = college.name;
      collegeFilterSelect.appendChild(option);
    });
  }
}

// Make functions globally available
window.nextStep = nextStep;
window.prevStep = prevStep;
window.updateSpecializations = updateSpecializations;
window.toggleFavorite = toggleFavorite;
window.viewCollegeReviews = viewCollegeReviews;