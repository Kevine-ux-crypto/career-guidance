<template>
  <section class="dashboard-page">
    <!-- Top Navigation Bar -->
    <div class="dashboard-top-nav">
      <div class="nav-left">
        <h1 class="dashboard-title">Career Dashboard</h1>
      </div>
      <div class="nav-right">
        <button class="nav-icon-btn" @click="toggleNotifications" title="Notifications">
          <i class="fas fa-bell"></i>
          <span class="notification-badge">3</span>
        </button>
        <button class="nav-icon-btn" @click="toggleSettings" title="Settings">
          <i class="fas fa-cog"></i>
        </button>
        <button class="logout-button" @click="handleLogout">
          <i class="fas fa-sign-out-alt"></i> Logout
        </button>
      </div>
    </div>

    <!-- Main Dashboard Container -->
    <div class="dashboard-container">
      <!-- Sidebar -->
      <aside class="dashboard-sidebar">
        <div class="profile-section">
          <div class="profile-avatar">{{ getInitials(userName) }}</div>
          <h3>{{ userName }}</h3>
          <p class="profile-email">{{ userEmail }}</p>
        </div>

        <nav class="sidebar-nav">
          <button
            v-for="item in sidebarItems"
            :key="item.id"
            :class="['sidebar-item', { active: activeSection === item.id }]"
            @click="activeSection = item.id"
          >
            <i :class="item.icon"></i>
            <span>{{ item.label }}</span>
          </button>
        </nav>
      </aside>

      <!-- Main Content -->
      <main class="dashboard-main">
        <!-- Welcome Section -->
        <section v-if="activeSection === 'overview'" class="content-section">
          <div class="welcome-card">
            <h2>Welcome back, {{ userName }}! 👋</h2>
            <p>Here's your career journey progress and upcoming milestones.</p>
          </div>

          <!-- Stats Cards -->
          <div class="stats-grid">
            <div class="stat-card">
              <div class="stat-icon" style="background: #dbeafe">
                <i class="fas fa-book" style="color: #0369a1"></i>
              </div>
              <h4>Quizzes Completed</h4>
              <p class="stat-number">{{ stats.quizzesCompleted }}</p>
              <small>{{ stats.quizzesRemaining }} remaining</small>
            </div>

            <div class="stat-card">
              <div class="stat-icon" style="background: #dcfce7">
                <i class="fas fa-briefcase" style="color: #166534"></i>
              </div>
              <h4>Careers Explored</h4>
              <p class="stat-number">{{ stats.careersExplored }}</p>
              <small>Keep discovering</small>
            </div>

            <div class="stat-card">
              <div class="stat-icon" style="background: #fef3c7">
                <i class="fas fa-star" style="color: #ca8a04"></i>
              </div>
              <h4>Learning Progress</h4>
              <p class="stat-number">{{ stats.learningProgress }}%</p>
              <div class="progress-bar">
                <div class="progress-fill" :style="{ width: stats.learningProgress + '%' }"></div>
              </div>
            </div>

            <div class="stat-card">
              <div class="stat-icon" style="background: #f5d4f9">
                <i class="fas fa-lightbulb" style="color: #7c2d12"></i>
              </div>
              <h4>Subjects Learned</h4>
              <p class="stat-number">{{ stats.subjectsLearned }}</p>
              <small>{{ stats.totalSubjects }} subjects available</small>
            </div>
          </div>

          <!-- Quick Actions -->
          <div class="quick-actions-section">
            <h3>Quick Actions</h3>
            <div class="actions-grid">
              <button class="action-btn" @click="navigateTo('/quiz')">
                <i class="fas fa-tasks"></i>
                <span>Take a Quiz</span>
              </button>
              <button class="action-btn" @click="navigateTo('/career-path')">
                <i class="fas fa-road"></i>
                <span>Explore Careers</span>
              </button>
              <button class="action-btn" @click="navigateTo('/subjects')">
                <i class="fas fa-book-open"></i>
                <span>Browse Subjects</span>
              </button>
              <button class="action-btn" @click="activeSection = 'goals'">
                <i class="fas fa-target"></i>
                <span>Set Goals</span>
              </button>
            </div>
          </div>

          <!-- Recent Activity -->
          <div class="recent-activity-section">
            <h3>Recent Activity</h3>
            <div class="activity-list">
              <div v-for="activity in recentActivities" :key="activity.id" class="activity-item">
                <div class="activity-icon" :style="{ background: activity.color }">
                  <i :class="activity.icon"></i>
                </div>
                <div class="activity-details">
                  <h5>{{ activity.title }}</h5>
                  <p>{{ activity.description }}</p>
                  <small>{{ activity.time }}</small>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Goals Section -->
        <section v-if="activeSection === 'goals'" class="content-section">
          <h2>Career Goals</h2>
          <div class="goals-container">
            <div class="goal-card">
              <div class="goal-header">
                <h3>Short-term Goals (0-6 months)</h3>
              </div>
              <ul class="goal-list">
                <li v-for="goal in goals.shortTerm" :key="goal">
                  <input type="checkbox" :checked="completedGoals.has(goal)" />
                  {{ goal }}
                </li>
              </ul>
              <input type="text" placeholder="Add a new goal..." @keyup.enter="addGoal('shortTerm', $event)" class="goal-input" />
            </div>

            <div class="goal-card">
              <div class="goal-header">
                <h3>Long-term Goals (6+ months)</h3>
              </div>
              <ul class="goal-list">
                <li v-for="goal in goals.longTerm" :key="goal">
                  <input type="checkbox" :checked="completedGoals.has(goal)" />
                  {{ goal }}
                </li>
              </ul>
              <input type="text" placeholder="Add a new goal..." @keyup.enter="addGoal('longTerm', $event)" class="goal-input" />
            </div>
          </div>
        </section>

        <!-- Preferences Section -->
        <section v-if="activeSection === 'preferences'" class="content-section">
          <h2>Preferences & Settings</h2>
          <div class="preferences-container">
            <div class="pref-card">
              <h3>Notification Settings</h3>
              <div class="pref-item">
                <label>
                  <input type="checkbox" v-model="preferences.emailNotifications" />
                  <span>Email Notifications</span>
                </label>
              </div>
              <div class="pref-item">
                <label>
                  <input type="checkbox" v-model="preferences.pushNotifications" />
                  <span>Push Notifications</span>
                </label>
              </div>
              <div class="pref-item">
                <label>
                  <input type="checkbox" v-model="preferences.weeklyDigest" />
                  <span>Weekly Digest</span>
                </label>
              </div>
            </div>

            <div class="pref-card">
              <h3>Learning Preferences</h3>
              <div class="pref-item">
                <label>
                  Preferred Learning Style:
                  <select v-model="preferences.learningStyle">
                    <option>Visual</option>
                    <option>Auditory</option>
                    <option>Reading/Writing</option>
                    <option>Kinesthetic</option>
                  </select>
                </label>
              </div>
              <div class="pref-item">
                <label>
                  Daily Goal (hours):
                  <input type="number" v-model.number="preferences.dailyGoal" min="0.5" max="8" step="0.5" />
                </label>
              </div>
            </div>

            <div class="pref-card">
              <h3>Account Settings</h3>
              <div class="pref-item">
                <label>
                  Theme:
                  <select v-model="preferences.theme">
                    <option>Light</option>
                    <option>Dark</option>
                    <option>Auto</option>
                  </select>
                </label>
              </div>
              <button class="danger-btn" @click="confirmChangePassword">Change Password</button>
            </div>

            <button class="save-btn" @click="savePreferences">Save Preferences</button>
          </div>
        </section>

        <!-- Achievements Section -->
        <section v-if="activeSection === 'achievements'" class="content-section">
          <h2>Achievements & Badges</h2>
          <div class="achievements-grid">
            <div v-for="badge in achievements" :key="badge.id" class="badge-card" :class="{ locked: !badge.unlocked }">
              <div class="badge-icon">
                <i :class="badge.icon"></i>
              </div>
              <h4>{{ badge.name }}</h4>
              <p>{{ badge.description }}</p>
              <small v-if="badge.unlockedDate">{{ badge.unlockedDate }}</small>
            </div>
          </div>
        </section>

        <!-- Help & Support Section -->
        <section v-if="activeSection === 'support'" class="content-section">
          <h2>Help & Support</h2>
          <div class="support-container">
            <div class="support-card">
              <h3>Frequently Asked Questions</h3>
              <div v-for="faq in faqs" :key="faq.id" class="faq-item">
                <button @click="faq.open = !faq.open" class="faq-question">
                  <span>{{ faq.question }}</span>
                  <i :class="faq.open ? 'fas fa-chevron-up' : 'fas fa-chevron-down'"></i>
                </button>
                <div v-if="faq.open" class="faq-answer">
                  {{ faq.answer }}
                </div>
              </div>
            </div>

            <div class="support-card">
              <h3>Contact Support</h3>
              <p>Need help? Reach out to our support team.</p>
              <input type="text" placeholder="Your email" class="support-input" />
              <textarea placeholder="Describe your issue..." class="support-textarea"></textarea>
              <button class="submit-btn">Send Message</button>
            </div>
          </div>
        </section>
      </main>
    </div>
  </section>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const userName = ref('Guest')
const userEmail = ref('')
const activeSection = ref('overview')
const showSettings = ref(false)
const showNotifications = ref(false)

const stats = ref({
  quizzesCompleted: 3,
  quizzesRemaining: 2,
  careersExplored: 8,
  learningProgress: 65,
  subjectsLearned: 5,
  totalSubjects: 12
})

const goals = ref({
  shortTerm: [
    'Complete all career quizzes',
    'Research 5 different career paths',
    'Identify core skills and strengths'
  ],
  longTerm: [
    'Choose a primary career direction',
    'Plan educational pathway',
    'Create a 5-year career plan'
  ]
})

const completedGoals = ref(new Set())

const preferences = ref({
  emailNotifications: true,
  pushNotifications: false,
  weeklyDigest: true,
  learningStyle: 'Visual',
  dailyGoal: 2,
  theme: 'Light'
})

const recentActivities = ref([
  {
    id: 1,
    title: 'Quiz Completed',
    description: 'You completed "Career Interest Quiz"',
    time: '2 days ago',
    icon: 'fas fa-check-circle',
    color: '#dcfce7'
  },
  {
    id: 2,
    title: 'Subjects Explored',
    description: 'You reviewed 3 new subjects',
    time: '1 week ago',
    icon: 'fas fa-book',
    color: '#dbeafe'
  },
  {
    id: 3,
    title: 'Badge Earned',
    description: 'You earned the "Quick Learner" badge',
    time: '2 weeks ago',
    icon: 'fas fa-star',
    color: '#fef3c7'
  }
])

const sidebarItems = ref([
  { id: 'overview', label: 'Overview', icon: 'fas fa-chart-line' },
  { id: 'goals', label: 'Goals', icon: 'fas fa-bullseye' },
  { id: 'achievements', label: 'Achievements', icon: 'fas fa-trophy' },
  { id: 'preferences', label: 'Preferences', icon: 'fas fa-sliders-h' },
  { id: 'support', label: 'Help & Support', icon: 'fas fa-question-circle' }
])

const achievements = ref([
  { id: 1, name: 'Quick Start', description: 'Complete your first quiz', icon: 'fas fa-rocket', unlocked: true, unlockedDate: 'May 15, 2024' },
  { id: 2, name: 'Explorer', description: 'Explore 10 different careers', icon: 'fas fa-compass', unlocked: true, unlockedDate: 'May 22, 2024' },
  { id: 3, name: 'Scholar', description: 'Complete 5 quizzes', icon: 'fas fa-book', unlocked: false },
  { id: 4, name: 'Expert', description: 'Master 10 subjects', icon: 'fas fa-graduation-cap', unlocked: false },
  { id: 5, name: 'Dedicated', description: '30-day streak', icon: 'fas fa-fire', unlocked: false },
  { id: 6, name: 'Visionary', description: 'Set a 5-year plan', icon: 'fas fa-lightbulb', unlocked: false }
])

const faqs = ref([
  {
    id: 1,
    question: 'How do I get started with career planning?',
    answer: 'Start by taking the Career Interest Quiz to identify your strengths. Then explore different career paths and subjects that match your interests.',
    open: false
  },
  {
    id: 2,
    question: 'Can I change my preferences later?',
    answer: 'Yes! You can update your preferences anytime in the Preferences section. Your changes will be saved automatically.',
    open: false
  },
  {
    id: 3,
    question: 'How are badges earned?',
    answer: 'Badges are earned by completing milestones and achievements. Keep engaging with the platform to unlock more badges!',
    open: false
  },
  {
    id: 4,
    question: 'Is my data secure?',
    answer: 'Yes, we use industry-standard encryption to protect your personal information and learning data.',
    open: false
  }
])

const loadUser = () => {
  let storedUser = null
  try {
    storedUser = JSON.parse(localStorage.getItem('careerAuthUser') || 'null')
  } catch {
    storedUser = null
  }

  if (!storedUser || !storedUser.email) {
    router.push('/login')
    return
  }

  userName.value = storedUser.name || 'Guest'
  userEmail.value = storedUser.email

  // Load saved preferences if they exist
  try {
    const savedPrefs = JSON.parse(localStorage.getItem('careerPreferences') || '{}')
    if (Object.keys(savedPrefs).length > 0) {
      preferences.value = { ...preferences.value, ...savedPrefs }
    }
  } catch {
    // Use default preferences
  }
}

const getInitials = (name) => {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

const navigateTo = (path) => {
  router.push(path)
}

const toggleSettings = () => {
  activeSection.value = 'preferences'
}

const toggleNotifications = () => {
  showNotifications.value = !showNotifications.value
}

const addGoal = (type, event) => {
  const input = event.target
  const goalText = input.value.trim()

  if (goalText) {
    goals.value[type].push(goalText)
    input.value = ''
  }
}

const savePreferences = () => {
  localStorage.setItem('careerPreferences', JSON.stringify(preferences.value))
  alert('Preferences saved successfully!')
}

const confirmChangePassword = () => {
  const newPassword = prompt('Enter your new password:')
  if (newPassword && newPassword.length >= 6) {
    alert('Password changed successfully!')
  } else if (newPassword) {
    alert('Password must be at least 6 characters.')
  }
}

const handleLogout = () => {
  localStorage.removeItem('careerAuthUser')
  router.push('/login')
}

onMounted(() => {
  loadUser()
})
</script>

<style scoped>
.dashboard-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);
  padding: 0;
  margin: 0;
}

/* Top Navigation */
.dashboard-top-nav {
  background: linear-gradient(135deg, #0f766e 0%, #14b8a6 100%);
  color: white;
  padding: 1.25rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 4px 12px rgba(15, 118, 110, 0.15);
  position: sticky;
  top: 0;
  z-index: 50;
}

.nav-left h1 {
  margin: 0;
  font-size: 1.75rem;
  font-weight: 700;
}

.nav-right {
  display: flex;
  gap: 1rem;
  align-items: center;
}

.nav-icon-btn {
  background: rgba(255, 255, 255, 0.2);
  border: none;
  color: white;
  width: 44px;
  height: 44px;
  border-radius: 10px;
  cursor: pointer;
  font-size: 1.2rem;
  transition: all 0.3s ease;
  position: relative;
}

.nav-icon-btn:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: translateY(-2px);
}

.notification-badge {
  position: absolute;
  top: -4px;
  right: -4px;
  background: #ef4444;
  color: white;
  border-radius: 50%;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.7rem;
  font-weight: 700;
}

.logout-button {
  background: rgba(255, 255, 255, 0.3);
  color: white;
  border: none;
  padding: 0.6rem 1.2rem;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.logout-button:hover {
  background: rgba(255, 255, 255, 0.4);
  transform: translateY(-2px);
}

/* Main Dashboard Layout */
.dashboard-container {
  display: grid;
  grid-template-columns: 280px 1fr;
  min-height: calc(100vh - 80px);
  gap: 2rem;
  padding: 2rem;
  max-width: 2000px;
  margin: 0 auto;
}

/* Sidebar */
.dashboard-sidebar {
  background: white;
  border-radius: 20px;
  padding: 1.5rem;
  height: fit-content;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  position: sticky;
  top: 100px;
}

.profile-section {
  text-align: center;
  padding-bottom: 1.5rem;
  border-bottom: 2px solid #e5e7eb;
  margin-bottom: 1.5rem;
}

.profile-avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: linear-gradient(135deg, #0f766e 0%, #14b8a6 100%);
  color: white;
  font-size: 2rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1rem;
}

.profile-section h3 {
  margin: 0.5rem 0;
  color: #1f2937;
  font-size: 1.1rem;
}

.profile-email {
  color: #6b7280;
  font-size: 0.9rem;
  margin: 0;
}

.sidebar-nav {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.sidebar-item {
  background: transparent;
  border: 2px solid transparent;
  padding: 0.875rem 1rem;
  border-radius: 12px;
  color: #4b5563;
  font-size: 0.95rem;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-weight: 500;
  text-align: left;
}

.sidebar-item i {
  width: 20px;
}

.sidebar-item:hover {
  background: #f3f4f6;
  border-color: #14b8a6;
}

.sidebar-item.active {
  background: linear-gradient(135deg, #d5f7ef 0%, #ccfbf1 100%);
  border-color: #14b8a6;
  color: #0f766e;
  font-weight: 700;
}

/* Main Content */
.dashboard-main {
  background: white;
  border-radius: 20px;
  padding: 2rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
}

.content-section {
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Welcome Card */
.welcome-card {
  background: linear-gradient(135deg, #0f766e 0%, #14b8a6 100%);
  color: white;
  padding: 2rem;
  border-radius: 16px;
  margin-bottom: 2rem;
}

.welcome-card h2 {
  margin: 0 0 0.5rem 0;
  font-size: 1.75rem;
}

.welcome-card p {
  margin: 0;
  opacity: 0.95;
}

/* Stats Grid */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.stat-card {
  background: linear-gradient(135deg, #f8fafc 0%, #f0f9ff 100%);
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  padding: 1.5rem;
  transition: all 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.1);
  border-color: #14b8a6;
}

.stat-icon {
  width: 56px;
  height: 56px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.75rem;
  margin-bottom: 1rem;
}

.stat-card h4 {
  margin: 0.5rem 0;
  color: #1f2937;
  font-size: 0.95rem;
}

.stat-number {
  font-size: 2.5rem;
  font-weight: 700;
  color: #0f766e;
  margin: 0.75rem 0;
}

.stat-card small {
  color: #6b7280;
  font-size: 0.85rem;
}

.progress-bar {
  width: 100%;
  height: 6px;
  background: #e5e7eb;
  border-radius: 3px;
  overflow: hidden;
  margin-top: 0.75rem;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #0f766e 0%, #14b8a6 100%);
  transition: width 0.3s ease;
}

/* Quick Actions */
.quick-actions-section {
  margin-bottom: 2rem;
}

.quick-actions-section h3 {
  color: #1f2937;
  margin-bottom: 1rem;
  font-size: 1.1rem;
}

.actions-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 1rem;
}

.action-btn {
  background: white;
  border: 2px solid #e5e7eb;
  padding: 1.25rem;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  font-weight: 600;
  color: #0f766e;
}

.action-btn i {
  font-size: 1.75rem;
}

.action-btn:hover {
  background: linear-gradient(135deg, #d5f7ef 0%, #ccfbf1 100%);
  border-color: #14b8a6;
  transform: translateY(-4px);
  box-shadow: 0 8px 16px rgba(15, 118, 110, 0.15);
}

/* Recent Activity */
.recent-activity-section {
  margin-bottom: 2rem;
}

.recent-activity-section h3 {
  color: #1f2937;
  margin-bottom: 1rem;
  font-size: 1.1rem;
}

.activity-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.activity-item {
  display: flex;
  gap: 1rem;
  padding: 1rem;
  background: #f8fafc;
  border-radius: 12px;
  transition: all 0.3s ease;
}

.activity-item:hover {
  background: #f0f9ff;
}

.activity-icon {
  width: 48px;
  height: 48px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.25rem;
  flex-shrink: 0;
}

.activity-details h5 {
  margin: 0 0 0.25rem 0;
  color: #1f2937;
}

.activity-details p {
  margin: 0 0 0.5rem 0;
  color: #4b5563;
  font-size: 0.95rem;
}

.activity-details small {
  color: #9ca3af;
  font-size: 0.85rem;
}

/* Goals Section */
.goals-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 1.5rem;
}

.goal-card {
  background: linear-gradient(135deg, #f8fafc 0%, #f0f9ff 100%);
  border: 2px solid #e5e7eb;
  border-radius: 16px;
  padding: 1.5rem;
}

.goal-header {
  margin-bottom: 1rem;
  padding-bottom: 1rem;
  border-bottom: 2px solid #e5e7eb;
}

.goal-card h3 {
  margin: 0;
  color: #0f766e;
  font-size: 1.1rem;
}

.goal-list {
  list-style: none;
  padding: 0;
  margin: 0 0 1rem 0;
}

.goal-list li {
  padding: 0.75rem 0;
  color: #1f2937;
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.goal-list input[type='checkbox'] {
  cursor: pointer;
  width: 20px;
  height: 20px;
}

.goal-input {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  font-size: 0.95rem;
}

.goal-input:focus {
  outline: none;
  border-color: #14b8a6;
  box-shadow: 0 0 0 3px rgba(20, 184, 166, 0.1);
}

/* Preferences Section */
.preferences-container {
  display: grid;
  gap: 1.5rem;
}

.pref-card {
  background: linear-gradient(135deg, #f8fafc 0%, #f0f9ff 100%);
  border: 2px solid #e5e7eb;
  border-radius: 16px;
  padding: 1.5rem;
}

.pref-card h3 {
  margin: 0 0 1rem 0;
  color: #0f766e;
}

.pref-item {
  margin-bottom: 1.25rem;
  display: flex;
  align-items: center;
}

.pref-item label {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  color: #1f2937;
  cursor: pointer;
  font-weight: 500;
}

.pref-item input[type='checkbox'],
.pref-item input[type='number'],
.pref-item select {
  padding: 0.5rem;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  font-size: 0.95rem;
}

.pref-item select {
  flex: 1;
}

.save-btn,
.danger-btn,
.submit-btn {
  padding: 0.875rem 1.5rem;
  border: none;
  border-radius: 10px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 0.95rem;
}

.save-btn {
  background: linear-gradient(135deg, #0f766e 0%, #14b8a6 100%);
  color: white;
  width: 100%;
}

.save-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 16px rgba(15, 118, 110, 0.3);
}

.danger-btn {
  background: #fee2e2;
  color: #991b1b;
  margin-top: 1rem;
}

.danger-btn:hover {
  background: #fecaca;
}

/* Achievements Section */
.achievements-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 1.5rem;
}

.badge-card {
  background: linear-gradient(135deg, #f8fafc 0%, #f0f9ff 100%);
  border: 2px solid #e5e7eb;
  border-radius: 16px;
  padding: 1.5rem;
  text-align: center;
  transition: all 0.3s ease;
}

.badge-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.1);
}

.badge-card.locked {
  opacity: 0.6;
}

.badge-icon {
  font-size: 3rem;
  margin-bottom: 0.75rem;
  color: #0f766e;
}

.badge-card h4 {
  margin: 0.5rem 0;
  color: #1f2937;
}

.badge-card p {
  margin: 0.5rem 0;
  color: #6b7280;
  font-size: 0.9rem;
}

.badge-card small {
  color: #9ca3af;
  font-size: 0.85rem;
}

/* Support Section */
.support-container {
  display: grid;
  gap: 1.5rem;
}

.support-card {
  background: linear-gradient(135deg, #f8fafc 0%, #f0f9ff 100%);
  border: 2px solid #e5e7eb;
  border-radius: 16px;
  padding: 1.5rem;
}

.support-card h3 {
  margin: 0 0 1rem 0;
  color: #0f766e;
}

.faq-item {
  margin-bottom: 1rem;
}

.faq-question {
  width: 100%;
  background: white;
  border: 1px solid #e5e7eb;
  padding: 1rem;
  border-radius: 10px;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #1f2937;
  font-weight: 600;
  transition: all 0.3s ease;
}

.faq-question:hover {
  background: #f9fafb;
  border-color: #14b8a6;
}

.faq-answer {
  padding: 1rem;
  background: white;
  border: 1px solid #e5e7eb;
  border-top: none;
  border-radius: 0 0 10px 10px;
  color: #4b5563;
  line-height: 1.6;
}

.support-input,
.support-textarea {
  width: 100%;
  padding: 0.875rem;
  border: 1px solid #cbd5e1;
  border-radius: 10px;
  font-size: 0.95rem;
  margin-bottom: 1rem;
  font-family: inherit;
}

.support-textarea {
  resize: vertical;
  min-height: 120px;
}

.support-input:focus,
.support-textarea:focus {
  outline: none;
  border-color: #14b8a6;
  box-shadow: 0 0 0 3px rgba(20, 184, 166, 0.1);
}

.submit-btn {
  background: linear-gradient(135deg, #0f766e 0%, #14b8a6 100%);
  color: white;
  width: 100%;
}

.submit-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 16px rgba(15, 118, 110, 0.3);
}

/* Responsive Design */
@media (max-width: 1024px) {
  .dashboard-container {
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  .dashboard-sidebar {
    position: relative;
    top: 0;
    display: grid;
    grid-template-columns: auto 1fr auto;
    align-items: center;
    gap: 1.5rem;
  }

  .profile-section {
    padding-bottom: 0;
    border-bottom: none;
    margin-bottom: 0;
  }

  .sidebar-nav {
    grid-column: 3;
    flex-direction: row;
    flex-wrap: wrap;
  }
}

@media (max-width: 768px) {
  .dashboard-top-nav {
    flex-direction: column;
    gap: 1rem;
    padding: 1rem;
  }

  .dashboard-main {
    padding: 1.5rem;
  }

  .stats-grid {
    grid-template-columns: 1fr;
  }

  .actions-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .goals-container {
    grid-template-columns: 1fr;
  }

  .achievements-grid {
    grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  }

  .dashboard-sidebar {
    grid-template-columns: 1fr;
    display: flex;
    flex-direction: column;
  }

  .sidebar-nav {
    flex-direction: row;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .sidebar-item {
    flex: 1;
    min-width: 140px;
  }
}

@media (max-width: 480px) {
  .dashboard-page {
    padding: 0;
  }

  .dashboard-top-nav {
    flex-direction: column;
    gap: 0.75rem;
  }

  .nav-left h1 {
    font-size: 1.4rem;
  }

  .dashboard-container {
    padding: 1rem;
  }

  .dashboard-sidebar,
  .dashboard-main {
    border-radius: 12px;
  }

  .actions-grid {
    grid-template-columns: 1fr;
  }

  .achievements-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .sidebar-item {
    padding: 0.75rem;
    font-size: 0.85rem;
  }

  .welcome-card {
    padding: 1.5rem;
  }

  .welcome-card h2 {
    font-size: 1.3rem;
  }
}
</style>
