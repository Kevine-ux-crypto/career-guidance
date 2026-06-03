<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const currentQuestion = ref(0)
const answers = ref([])
const showResults = ref(false)

const questions = [
  {
    id: 1,
    question: 'What type of work environment do you prefer?',
    icon: 'fas fa-building',
    options: [
      { text: 'Office/Corporate', value: 'office', icon: 'fas fa-briefcase' },
      { text: 'Outdoor/Field', value: 'outdoor', icon: 'fas fa-tree' },
      { text: 'Remote/Flexible', value: 'remote', icon: 'fas fa-laptop-house' },
      { text: 'Lab/Technical', value: 'lab', icon: 'fas fa-flask' }
    ]
  },
  {
    id: 2,
    question: 'Which skill do you value most?',
    icon: 'fas fa-lightbulb',
    options: [
      { text: 'Problem-solving', value: 'analytical', icon: 'fas fa-brain' },
      { text: 'Communication', value: 'communication', icon: 'fas fa-comments' },
      { text: 'Creativity', value: 'creative', icon: 'fas fa-palette' },
      { text: 'Leadership', value: 'leadership', icon: 'fas fa-crown' }
    ]
  },
  {
    id: 3,
    question: 'How do you feel about working with people?',
    icon: 'fas fa-handshake',
    options: [
      { text: 'Team-oriented', value: 'team', icon: 'fas fa-users' },
      { text: 'Client-facing', value: 'client', icon: 'fas fa-user-tie' },
      { text: 'Independent', value: 'independent', icon: 'fas fa-user' },
      { text: 'Mixed/Flexible', value: 'mixed', icon: 'fas fa-arrows-alt' }
    ]
  },
  {
    id: 4,
    question: 'What interests you most?',
    icon: 'fas fa-compass',
    options: [
      { text: 'Technology', value: 'tech', icon: 'fas fa-laptop-code' },
      { text: 'Health & Wellness', value: 'health', icon: 'fas fa-heart-pulse' },
      { text: 'Business & Economics', value: 'business', icon: 'fas fa-chart-line' },
      { text: 'Environment & Nature', value: 'environment', icon: 'fas fa-leaf' }
    ]
  },
  {
    id: 5,
    question: 'What motivates you in a career?',
    icon: 'fas fa-rocket',
    options: [
      { text: 'High salary', value: 'salary', icon: 'fas fa-money-bill-wave' },
      { text: 'Job security', value: 'security', icon: 'fas fa-lock' },
      { text: 'Personal growth', value: 'growth', icon: 'fas fa-arrow-trend-up' },
      { text: 'Making impact', value: 'impact', icon: 'fas fa-hand-fist' }
    ]
  }
]

const careerMatches = {
  office: { IT: 3, Finance: 4, Business: 4, Education: 2 },
  outdoor: { Engineering: 4, Agriculture: 4, Tourism: 3 },
  remote: { IT: 5, Business: 3, Education: 3 },
  lab: { IT: 4, Engineering: 4, Healthcare: 3 },
  analytical: { IT: 5, Finance: 5, Engineering: 4 },
  communication: { Business: 5, Tourism: 4, Education: 4 },
  creative: { Business: 4, Tourism: 3, Education: 3 },
  leadership: { Business: 5, Finance: 3, Engineering: 3 },
  team: { Finance: 4, Business: 4, Healthcare: 4 },
  client: { Tourism: 5, Business: 4, Healthcare: 3 },
  independent: { IT: 4, Business: 3, Engineering: 3 },
  mixed: { Engineering: 4, Finance: 3, IT: 3 },
  tech: { IT: 5, Engineering: 4 },
  health: { Healthcare: 5, Education: 3 },
  business: { Business: 5, Finance: 4 },
  environment: { Agriculture: 5, Engineering: 3 },
  salary: { Finance: 5, IT: 4, Business: 4 },
  security: { Finance: 4, Engineering: 3, Education: 3 },
  growth: { IT: 5, Business: 4, Engineering: 4 },
  impact: { Healthcare: 5, Education: 4, Agriculture: 3 }
}

const selectAnswer = (value) => {
  answers.value[currentQuestion.value] = value
}

const nextQuestion = () => {
  if (currentQuestion.value < questions.length - 1) {
    currentQuestion.value++
  }
}

const prevQuestion = () => {
  if (currentQuestion.value > 0) {
    currentQuestion.value--
  }
}

const submitQuiz = () => {
  showResults.value = true
}

const calculateResults = computed(() => {
  if (!showResults.value) return null

  const scores = {
    IT: 0,
    Finance: 0,
    Healthcare: 0,
    Engineering: 0,
    Education: 0,
    Business: 0,
    Agriculture: 0,
    Tourism: 0
  }

  answers.value.forEach((answer, index) => {
    const matches = careerMatches[answer] || {}
    Object.keys(matches).forEach(career => {
      scores[career] = (scores[career] || 0) + matches[career]
    })
  })

  const sorted = Object.entries(scores)
    .map(([career, score]) => ({
      career,
      score,
      percentage: Math.round((score / 25) * 100)
    }))
    .sort((a, b) => b.score - a.score)

  return sorted
})

const topMatch = computed(() => {
  return calculateResults.value?.[0] || null
})

const careerDescriptions = {
  IT: 'Technology & Software Development',
  Finance: 'Finance & Banking',
  Healthcare: 'Healthcare & Wellness',
  Engineering: 'Engineering & Construction',
  Education: 'Education',
  Business: 'Business & Management',
  Agriculture: 'Agriculture & Agribusiness',
  Tourism: 'Tourism & Hospitality'
}

const careerIcons = {
  IT: 'fas fa-laptop-code',
  Finance: 'fas fa-money-bill-wave',
  Healthcare: 'fas fa-stethoscope',
  Engineering: 'fas fa-hammer',
  Education: 'fas fa-graduation-cap',
  Business: 'fas fa-chart-line',
  Agriculture: 'fas fa-leaf',
  Tourism: 'fas fa-plane'
}

const careerColors = {
  IT: '#1d9e75',
  Finance: '#2563eb',
  Healthcare: '#dc2626',
  Engineering: '#f59e0b',
  Education: '#6366f1',
  Business: '#10b981',
  Agriculture: '#a16207',
  Tourism: '#7c3aed'
}

const retakeQuiz = () => {
  currentQuestion.value = 0
  answers.value = []
  showResults.value = false
}

const viewCareerPath = () => {
  router.push('/career-path')
}

const progressPercentage = computed(() => {
  return ((currentQuestion.value + 1) / questions.length) * 100
})
</script>

<template>
  <div class="quiz-container">
    <!-- Header -->
    <div class="quiz-header">
      <h1><i class="fas fa-tasks"></i> Career Assessment Quiz</h1>
      <p>Discover your ideal career based on your preferences and values</p>
    </div>

    <!-- Progress Bar -->
    <div class="progress-wrapper" v-if="!showResults">
      <div class="progress-bar-container">
        <div class="progress-bar" :style="{ width: progressPercentage + '%' }"></div>
      </div>
      <div class="progress-info">
        <span>Question {{ currentQuestion + 1 }} of {{ questions.length }}</span>
      </div>
    </div>

    <div v-if="!showResults" class="quiz-content">
      <!-- Question -->
      <div class="question-wrapper">
        <div class="question-icon" :style="{ color: '#1d9e75' }">
          <i :class="questions[currentQuestion].icon"></i>
        </div>
        <h2 class="question-text">{{ questions[currentQuestion].question }}</h2>
      </div>

      <!-- Options -->
      <div class="options-grid">
        <button
          v-for="(option, index) in questions[currentQuestion].options"
          :key="index"
          class="option-button"
          :class="{ selected: answers[currentQuestion] === option.value }"
          @click="selectAnswer(option.value)"
        >
          <div class="option-icon">
            <i :class="option.icon"></i>
          </div>
          <span class="option-text">{{ option.text }}</span>
          <span v-if="answers[currentQuestion] === option.value" class="checkmark">
            <i class="fas fa-check"></i>
          </span>
        </button>
      </div>

      <!-- Navigation -->
      <div class="quiz-navigation">
        <button
          class="nav-button prev-button"
          @click="prevQuestion"
          :disabled="currentQuestion === 0"
        >
          <i class="fas fa-chevron-left"></i> Previous
        </button>

        <div class="step-indicators">
          <span
            v-for="i in questions.length"
            :key="i"
            class="step-dot"
            :class="{ active: currentQuestion === i - 1, completed: i - 1 < currentQuestion }"
          ></span>
        </div>

        <button
          v-if="currentQuestion < questions.length - 1"
          class="nav-button next-button"
          @click="nextQuestion"
          :disabled="answers[currentQuestion] === undefined"
        >
          Next <i class="fas fa-chevron-right"></i>
        </button>

        <button
          v-else
          class="nav-button submit-button"
          @click="submitQuiz"
          :disabled="answers[currentQuestion] === undefined"
        >
          <i class="fas fa-check-circle"></i> Submit Quiz
        </button>
      </div>
    </div>

    <!-- Results Section -->
    <div v-if="showResults && calculateResults" class="results-section">
      <!-- Top Match Card -->
      <div v-if="topMatch" class="top-match-card" :style="{ borderColor: careerColors[topMatch.career] }">
        <div class="match-header">
          <h2>Your Top Career Match</h2>
          <div class="match-percentage" :style="{ backgroundColor: careerColors[topMatch.career] + '20', color: careerColors[topMatch.career] }">
            <span class="percentage-number">{{ topMatch.percentage }}%</span>
            <span class="percentage-label">Match</span>
          </div>
        </div>

        <div class="top-career-info">
          <div class="career-icon" :style="{ backgroundColor: careerColors[topMatch.career] + '20', color: careerColors[topMatch.career] }">
            <i :class="careerIcons[topMatch.career]"></i>
          </div>
          <div class="career-text">
            <h3>{{ topMatch.career }}</h3>
            <p>{{ careerDescriptions[topMatch.career] }}</p>
          </div>
        </div>

        <div class="match-score-bar">
          <div class="score-fill" :style="{ width: topMatch.percentage + '%', backgroundColor: careerColors[topMatch.career] }"></div>
        </div>

        <p class="match-message">
          <i class="fas fa-lightbulb"></i>
          Based on your responses, {{ topMatch.career }} aligns perfectly with your preferences and values. This career offers growth opportunities and matches your skills!
        </p>
      </div>

      <!-- All Matches Chart -->
      <div class="all-matches-section">
        <h3><i class="fas fa-chart-bar"></i> All Career Matches</h3>
        <div class="matches-list">
          <div
            v-for="(result, index) in calculateResults"
            :key="result.career"
            class="match-item"
            :style="{ animationDelay: (index * 0.1) + 's' }"
          >
            <div class="match-rank">
              <span v-if="index === 0" class="rank-badge gold"><i class="fas fa-medal"></i> #1</span>
              <span v-else-if="index === 1" class="rank-badge silver"><i class="fas fa-medal"></i> #{{ index + 1 }}</span>
              <span v-else-if="index === 2" class="rank-badge bronze"><i class="fas fa-medal"></i> #{{ index + 1 }}</span>
              <span v-else class="rank-number">{{ index + 1 }}</span>
            </div>

            <div class="match-career-info">
              <div class="match-icon" :style="{ color: careerColors[result.career] }">
                <i :class="careerIcons[result.career]"></i>
              </div>
              <div class="match-career-text">
                <h4>{{ result.career }}</h4>
                <p>{{ careerDescriptions[result.career] }}</p>
              </div>
            </div>

            <div class="match-score">
              <div class="score-bar-container">
                <div class="score-bar" :style="{ width: result.percentage + '%', backgroundColor: careerColors[result.career] }"></div>
              </div>
              <span class="score-percentage">{{ result.percentage }}%</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Analytics Breakdown -->
      <div class="analytics-section">
        <h3><i class="fas fa-chart-pie"></i> Your Assessment Breakdown</h3>
        <div class="analytics-grid">
          <div class="analytics-card">
            <div class="analytics-icon" style="background: linear-gradient(135deg, #1d9e75, #0d3b2e); color: white;">
              <i class="fas fa-check-circle"></i>
            </div>
            <h4>Completed</h4>
            <p class="analytics-value">{{ questions.length }}/{{ questions.length }} Questions</p>
          </div>

          <div class="analytics-card">
            <div class="analytics-icon" style="background: linear-gradient(135deg, #2563eb, #1e40af); color: white;">
              <i class="fas fa-star"></i>
            </div>
            <h4>Top Match</h4>
            <p class="analytics-value">{{ topMatch.career }}</p>
          </div>

          <div class="analytics-card">
            <div class="analytics-icon" style="background: linear-gradient(135deg, #dc2626, #b91c1c); color: white;">
              <i class="fas fa-fire"></i>
            </div>
            <h4>Match Strength</h4>
            <p class="analytics-value">{{ topMatch.percentage }}% Strong</p>
          </div>

          <div class="analytics-card">
            <div class="analytics-icon" style="background: linear-gradient(135deg, #f59e0b, #d97706); color: white;">
              <i class="fas fa-bullseye"></i>
            </div>
            <h4>Career Options</h4>
            <p class="analytics-value">{{ calculateResults.length }} Paths</p>
          </div>
        </div>
      </div>

      <!-- Next Steps -->
      <div class="next-steps-section">
        <h3><i class="fas fa-road"></i> Next Steps</h3>
        <div class="steps-grid">
          <div class="step-card">
            <div class="step-number">1</div>
            <h4>Explore Careers</h4>
            <p>Dive deeper into your top matches and discover the specific roles available</p>
            <button class="step-action-btn" @click="viewCareerPath">
              <i class="fas fa-arrow-right"></i> Explore {{ topMatch.career }}
            </button>
          </div>

          <div class="step-card">
            <div class="step-number">2</div>
            <h4>Learn Skills</h4>
            <p>Discover the subjects and skills required for your ideal career</p>
            <button class="step-action-btn" @click="$router.push('/subjects')">
              <i class="fas fa-arrow-right"></i> View Skills
            </button>
          </div>

          <div class="step-card">
            <div class="step-number">3</div>
            <h4>Create Plan</h4>
            <p>Build your personal career development roadmap with actionable steps</p>
            <button class="step-action-btn">
              <i class="fas fa-arrow-right"></i> Create Plan
            </button>
          </div>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="results-actions">
        <button class="action-button secondary-btn" @click="retakeQuiz">
          <i class="fas fa-redo"></i> Retake Quiz
        </button>
        <button class="action-button primary-btn" @click="viewCareerPath">
          <i class="fas fa-briefcase"></i> Explore Career Paths
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.quiz-container {
  width: 100%;
  max-width: 900px;
  margin: 0 auto;
  padding: 2rem;
}

/* Header */
.quiz-header {
  text-align: center;
  margin-bottom: 3rem;
}

.quiz-header h1 {
  color: #0d3b2e;
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.8rem;
}

.quiz-header h1 i {
  animation: bounce 2s infinite;
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

.quiz-header p {
  color: #64748b;
  font-size: 1.1rem;
}

/* Progress Bar */
.progress-wrapper {
  margin-bottom: 3rem;
}

.progress-bar-container {
  height: 8px;
  background: #e2e8f0;
  border-radius: 10px;
  overflow: hidden;
}

.progress-bar {
  height: 100%;
  background: linear-gradient(90deg, #1d9e75, #0d3b2e);
  transition: width 0.4s ease;
}

.progress-info {
  text-align: center;
  color: #64748b;
  margin-top: 1rem;
  font-weight: 500;
}

/* Quiz Content */
.quiz-content {
  background: white;
  border-radius: 16px;
  padding: 3rem;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
}

.question-wrapper {
  text-align: center;
  margin-bottom: 3rem;
}

.question-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
  display: block;
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-15px); }
}

.question-text {
  color: #0d3b2e;
  font-size: 1.8rem;
  line-height: 1.4;
  margin: 0;
}

/* Options Grid */
.options-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 1.5rem;
  margin-bottom: 3rem;
}

.option-button {
  background: #f7faf9;
  border: 2px solid #e2e8f0;
  border-radius: 12px;
  padding: 1.5rem 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.8rem;
  position: relative;
  font-weight: 500;
  color: #475569;
}

.option-button:hover {
  border-color: #1d9e75;
  background: #f0fdf8;
  transform: translateY(-4px);
}

.option-button.selected {
  border-color: #1d9e75;
  background: linear-gradient(135deg, #1d9e75, #0d3b2e);
  color: white;
}

.option-icon {
  font-size: 1.8rem;
  transition: all 0.3s ease;
}

.option-button.selected .option-icon {
  animation: popIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}

@keyframes popIn {
  0% { transform: scale(1); }
  50% { transform: scale(1.2); }
  100% { transform: scale(1); }
}

.option-text {
  font-size: 0.95rem;
  text-align: center;
}

.checkmark {
  position: absolute;
  top: 0.5rem;
  right: 0.5rem;
  background: white;
  color: #1d9e75;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.9rem;
  font-weight: bold;
}

.option-button.selected .checkmark {
  background: rgba(255, 255, 255, 0.2);
  color: white;
}

/* Navigation -->
.quiz-navigation {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-top: 2rem;
  padding-top: 2rem;
  border-top: 2px solid #e2e8f0;
}

.nav-button {
  padding: 0.8rem 1.8rem;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.95rem;
}

.prev-button,
.next-button {
  background: #f0f9f7;
  color: #1d9e75;
  border: 2px solid #1d9e75;
}

.prev-button:hover:not(:disabled),
.next-button:hover:not(:disabled) {
  background: #1d9e75;
  color: white;
  transform: translateX(-2px);
}

.next-button:hover:not(:disabled) {
  transform: translateX(2px);
}

.submit-button {
  background: linear-gradient(135deg, #1d9e75, #0d3b2e);
  color: white;
  border: none;
  flex: 1;
}

.submit-button:hover:not(:disabled) {
  transform: scale(1.05);
  box-shadow: 0 8px 20px rgba(29, 158, 117, 0.3);
}

.nav-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.step-indicators {
  display: flex;
  gap: 0.5rem;
}

.step-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #e2e8f0;
  transition: all 0.3s ease;
  cursor: pointer;
}

.step-dot.active {
  background: #1d9e75;
  width: 32px;
  border-radius: 6px;
  box-shadow: 0 0 0 4px rgba(29, 158, 117, 0.2);
}

.step-dot.completed {
  background: #10b981;
}

/* Results Section */
.results-section {
  animation: fadeIn 0.5s ease;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* Top Match Card */
.top-match-card {
  background: white;
  border-radius: 16px;
  padding: 3rem;
  border-left: 8px solid;
  margin-bottom: 3rem;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  animation: slideUp 0.5s ease;
}

@keyframes slideUp {
  from { transform: translateY(20px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

.match-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  gap: 1rem;
}

.match-header h2 {
  color: #0d3b2e;
  margin: 0;
  font-size: 1.8rem;
}

.match-percentage {
  padding: 1rem 2rem;
  border-radius: 12px;
  text-align: center;
  min-width: 140px;
}

.percentage-number {
  display: block;
  font-size: 2.5rem;
  font-weight: 800;
}

.percentage-label {
  display: block;
  font-size: 0.9rem;
  opacity: 0.8;
}

.top-career-info {
  display: flex;
  gap: 2rem;
  align-items: center;
  margin-bottom: 2rem;
}

.career-icon {
  width: 100px;
  height: 100px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  flex-shrink: 0;
}

.career-text h3 {
  color: #0d3b2e;
  margin: 0 0 0.5rem 0;
  font-size: 1.6rem;
}

.career-text p {
  color: #64748b;
  margin: 0;
  font-size: 1.05rem;
}

.match-score-bar {
  height: 12px;
  background: #e2e8f0;
  border-radius: 10px;
  overflow: hidden;
  margin-bottom: 1.5rem;
}

.score-fill {
  height: 100%;
  transition: width 1s ease;
}

.match-message {
  background: #f0fdf8;
  padding: 1.5rem;
  border-radius: 10px;
  color: #0d3b2e;
  border-left: 4px solid #1d9e75;
  margin: 0;
  display: flex;
  align-items: flex-start;
  gap: 1rem;
}

.match-message i {
  color: #1d9e75;
  font-size: 1.5rem;
  flex-shrink: 0;
}

/* All Matches Section */
.all-matches-section {
  background: white;
  border-radius: 16px;
  padding: 2rem;
  margin-bottom: 3rem;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
}

.all-matches-section h3,
.analytics-section h3,
.next-steps-section h3 {
  color: #0d3b2e;
  margin: 0 0 2rem 0;
  font-size: 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.8rem;
}

.matches-list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.match-item {
  display: grid;
  grid-template-columns: 60px 1fr auto;
  gap: 1.5rem;
  align-items: center;
  padding: 1.5rem;
  background: #f7faf9;
  border-radius: 12px;
  transition: all 0.3s ease;
  animation: slideInLeft 0.5s ease forwards;
  opacity: 0;
}

@keyframes slideInLeft {
  from { transform: translateX(-20px); opacity: 0; }
  to { transform: translateX(0); opacity: 1; }
}

.match-item:hover {
  background: white;
  transform: translateX(8px);
}

.match-rank {
  text-align: center;
}

.rank-badge {
  width: 50px;
  height: 50px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
  color: white;
  font-size: 1.2rem;
}

.rank-badge.gold {
  background: linear-gradient(135deg, #fbbf24, #f59e0b);
  box-shadow: 0 4px 15px rgba(245, 158, 11, 0.3);
}

.rank-badge.silver {
  background: linear-gradient(135deg, #e5e7eb, #d1d5db);
  box-shadow: 0 4px 15px rgba(209, 213, 219, 0.3);
  color: #6b7280;
}

.rank-badge.bronze {
  background: linear-gradient(135deg, #d97706, #b45309);
  box-shadow: 0 4px 15px rgba(217, 119, 6, 0.3);
}

.rank-number {
  display: inline-block;
  width: 50px;
  height: 50px;
  border-radius: 8px;
  background: #e2e8f0;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #475569;
  font-weight: 600;
}

.match-career-info {
  display: flex;
  gap: 1rem;
  align-items: center;
}

.match-icon {
  font-size: 2.5rem;
  flex-shrink: 0;
}

.match-career-text h4 {
  color: #0d3b2e;
  margin: 0 0 0.3rem 0;
  font-size: 1.1rem;
}

.match-career-text p {
  color: #64748b;
  margin: 0;
  font-size: 0.9rem;
}

.match-score {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.score-bar-container {
  width: 200px;
  height: 8px;
  background: #e2e8f0;
  border-radius: 10px;
  overflow: hidden;
}

.score-bar {
  height: 100%;
  transition: width 1s ease;
}

.score-percentage {
  min-width: 45px;
  text-align: right;
  font-weight: 700;
  color: #0d3b2e;
}

/* Analytics Section */
.analytics-section {
  background: white;
  border-radius: 16px;
  padding: 2rem;
  margin-bottom: 3rem;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
}

.analytics-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
}

.analytics-card {
  background: #f7faf9;
  padding: 1.5rem;
  border-radius: 12px;
  text-align: center;
  transition: all 0.3s ease;
  border-top: 4px solid transparent;
}

.analytics-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
}

.analytics-icon {
  width: 60px;
  height: 60px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.8rem;
  margin: 0 auto 1rem;
}

.analytics-card h4 {
  color: #0d3b2e;
  margin: 0 0 0.5rem 0;
}

.analytics-value {
  color: #1d9e75;
  font-size: 1.3rem;
  font-weight: 700;
  margin: 0;
}

/* Next Steps Section */
.next-steps-section {
  background: white;
  border-radius: 16px;
  padding: 2rem;
  margin-bottom: 3rem;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
}

.steps-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
}

.step-card {
  background: linear-gradient(135deg, #f7faf9, #f0fdf8);
  padding: 2rem;
  border-radius: 12px;
  position: relative;
  border-left: 4px solid #1d9e75;
  transition: all 0.3s ease;
}

.step-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 20px rgba(29, 158, 117, 0.2);
}

.step-number {
  position: absolute;
  top: -15px;
  left: 20px;
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, #1d9e75, #0d3b2e);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
  font-size: 1.3rem;
}

.step-card h4 {
  color: #0d3b2e;
  margin: 1.5rem 0 0.8rem 0;
}

.step-card p {
  color: #64748b;
  margin: 0 0 1.5rem 0;
  line-height: 1.5;
  font-size: 0.95rem;
}

.step-action-btn {
  width: 100%;
  padding: 0.8rem;
  background: white;
  border: 2px solid #1d9e75;
  color: #1d9e75;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.step-action-btn:hover {
  background: #1d9e75;
  color: white;
}

/* Results Actions -->
.results-actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-top: 3rem;
  flex-wrap: wrap;
}

.action-button {
  padding: 1rem 2.5rem;
  border: none;
  border-radius: 10px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.8rem;
  font-size: 1rem;
}

.primary-btn {
  background: linear-gradient(135deg, #1d9e75, #0d3b2e);
  color: white;
}

.primary-btn:hover {
  transform: scale(1.05);
  box-shadow: 0 10px 30px rgba(29, 158, 117, 0.3);
}

.secondary-btn {
  background: #f0f9f7;
  color: #1d9e75;
  border: 2px solid #1d9e75;
}

.secondary-btn:hover {
  background: #1d9e75;
  color: white;
}

/* Responsive */
@media (max-width: 768px) {
  .quiz-container {
    padding: 1rem;
  }

  .quiz-header h1 {
    font-size: 1.8rem;
  }

  .quiz-content {
    padding: 2rem 1.5rem;
  }

  .options-grid {
    grid-template-columns: 1fr;
  }

  .quiz-navigation {
    flex-direction: column;
    gap: 1rem;
  }

  .nav-button {
    width: 100%;
  }

  .step-indicators {
    width: 100%;
    justify-content: center;
  }

  .match-header {
    flex-direction: column;
    text-align: center;
  }

  .top-career-info {
    flex-direction: column;
    text-align: center;
  }

  .match-item {
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  .match-score {
    flex-direction: column;
    width: 100%;
  }

  .score-bar-container {
    width: 100%;
  }

  .analytics-grid {
    grid-template-columns: 1fr;
  }

  .steps-grid {
    grid-template-columns: 1fr;
  }

  .results-actions {
    flex-direction: column;
  }

  .action-button {
    width: 100%;
  }
}
</style>