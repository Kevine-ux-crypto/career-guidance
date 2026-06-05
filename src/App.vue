<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()
const mobileMenuOpen = ref(false)
const theme = ref('light')

const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value
}

const navigateTo = (path) => {
  router.push(path)
  mobileMenuOpen.value = false
}

const toggleTheme = () => {
  theme.value = theme.value === 'light' ? 'dark' : 'light'
}

const initializeTheme = () => {
  try {
    const savedTheme = localStorage.getItem('careerTheme')
    if (savedTheme) {
      theme.value = savedTheme
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      theme.value = prefersDark ? 'dark' : 'light'
    }
  } catch {
    theme.value = 'light'
  }
  applyTheme()
}

const applyTheme = () => {
  document.documentElement.setAttribute('data-theme', theme.value)
}

watch(theme, (newTheme) => {
  try {
    localStorage.setItem('careerTheme', newTheme)
    applyTheme()
  } catch {
    console.error('Failed to save theme preference')
  }
})

onMounted(() => {
  initializeTheme()
})

const navLinks = [
  { path: '/', label: 'Home', icon: 'fas fa-home' },
  { path: '/career-path', label: 'Careers', icon: 'fas fa-briefcase' },
  { path: '/quiz', label: 'Quiz', icon: 'fas fa-tasks' },
  { path: '/subjects', label: 'Subjects', icon: 'fas fa-book' },
  { path: '/login', label: 'Login', icon: 'fas fa-sign-in-alt' },
  { path: '/register', label: 'Register', icon: 'fas fa-user-plus' },
  { path: '/dashboard', label: 'Dashboard', icon: 'fas fa-tachometer-alt' }
]
</script>

<template>
  <div id="app" class="app-container">
    <!-- Navigation Bar -->
    <nav class="navbar">
      <div class="nav-container">
        <div class="logo">
          <router-link to="/">
            <i class="fas fa-compass"></i>
            <span class="logo-text">CareerPath</span>
          </router-link>
        </div>
        
        <button class="mobile-menu-btn" @click="toggleMobileMenu">
          <i :class="mobileMenuOpen ? 'fas fa-times' : 'fas fa-bars'"></i>
        </button>
        
        <ul class="nav-links" :class="{ open: mobileMenuOpen }">
          <li v-for="link in navLinks" :key="link.path">
            <router-link 
              :to="link.path"
              :class="{ active: route.path === link.path }"
              @click="navigateTo(link.path)"
            >
              <i :class="link.icon"></i>
              <span>{{ link.label }}</span>
            </router-link>
          </li>
        </ul>

        <button class="theme-toggle-btn" @click="toggleTheme" :title="`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`">
          <i :class="theme === 'light' ? 'fas fa-moon' : 'fas fa-sun'"></i>
        </button>
      </div>
    </nav>

    <!-- Main Content -->
    <main class="main-content">
      <router-view v-slot="{ Component }">
        <transition name="fade-slide" mode="out-in">
          <component :is="Component" :key="route.path" />
        </transition>
      </router-view>
    </main>

    <!-- Footer -->
    <footer class="footer">
      <div class="footer-content">
        <div class="footer-section">
          <h4><i class="fas fa-heart"></i> About Us</h4>
          <p>Empowering Rwanda's youth to discover their ideal career paths.</p>
        </div>
        <div class="footer-section">
          <h4><i class="fas fa-link"></i> Quick Links</h4>
          <ul>
            <li><router-link to="/">Home</router-link></li>
            <li><router-link to="/career-path">Careers</router-link></li>
            <li><router-link to="/quiz">Quiz</router-link></li>
            <li><router-link to="/subjects">Subjects</router-link></li>
          </ul>
        </div>
        <div class="footer-section">
          <h4><i class="fas fa-globe"></i> Contact</h4>
          <p>Email: info@careerpath.rw</p>
          <p>Phone: +250 788 000 000</p>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; 2024 CareerPath Rwanda. All rights reserved.</p>
      </div>
    </footer>
  </div>
</template>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.app-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  position: relative;
}

.app-container::before {
  content: '';
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320"><path fill="rgba(255,255,255,0.1)" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,144C960,149,1056,139,1152,128C1248,117,1344,107,1392,101.3L1440,96L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"></path></svg>') repeat-x;
  background-size: auto 60px;
  animation: wave 15s linear infinite;
  z-index: 0;
  pointer-events: none;
}

@keyframes wave {
  0% { background-position: 0 0; }
  100% { background-position: 1440px 0; }
}

/* Navigation */
.navbar {
  background: linear-gradient(135deg, #0d3b2e 0%, #1d9e75 100%);
  padding: 1rem 0;
  box-shadow: 0 10px 40px rgba(13, 59, 46, 0.2);
  position: sticky;
  top: 0;
  z-index: 100;
}

.nav-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  font-size: 1.5rem;
  font-weight: 700;
}

.logo a {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  text-decoration: none;
  color: white;
  transition: all 0.3s ease;
  letter-spacing: -0.5px;
}

.logo a:hover {
  transform: translateY(-2px);
}

.logo i {
  font-size: 1.8rem;
  animation: rotate 4s linear infinite;
}

@keyframes rotate {
  0%, 100% { transform: rotate(0deg); }
  50% { transform: rotate(180deg); }
}

.logo-text {
  background: linear-gradient(135deg, #ffffff, #9fe1cb);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.nav-links {
  display: flex;
  list-style: none;
  gap: 0.5rem;
  margin: 0;
}

.nav-links li a {
  color: white;
  text-decoration: none;
  font-weight: 500;
  transition: all 0.3s ease;
  padding: 0.6rem 1.2rem;
  border-radius: 6px;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  position: relative;
}

.nav-links li a::before {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 2px;
  background: white;
  transition: width 0.3s ease;
}

.nav-links li a:hover::before,
.nav-links li a.active::before {
  width: 100%;
}

.nav-links li a:hover,
.nav-links li a.active {
  background-color: rgba(255, 255, 255, 0.15);
}

.mobile-menu-btn {
  display: none;
  background: none;
  border: none;
  color: white;
  font-size: 1.5rem;
  cursor: pointer;
  transition: all 0.3s ease;
}

.mobile-menu-btn:hover {
  transform: scale(1.1);
}

/* Main Content */
.main-content {
  flex: 1;
  max-width: 1400px;
  width: 100%;
  margin: 0 auto;
  padding: 3rem 2rem;
  position: relative;
  z-index: 1;
}

/* Footer */
.footer {
  background: linear-gradient(135deg, #0d3b2e 0%, #1a5f48 100%);
  color: white;
  padding: 3rem 2rem 1rem;
  margin-top: 4rem;
  position: relative;
  overflow: hidden;
}

.footer::before {
  content: '';
  position: absolute;
  top: -2px;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, transparent, #1d9e75, transparent);
}

.footer-content {
  max-width: 1400px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 3rem;
  margin-bottom: 2rem;
}

.footer-section h4 {
  font-size: 1.1rem;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.footer-section p {
  color: rgba(255, 255, 255, 0.9);
  line-height: 1.8;
  margin-bottom: 0.5rem;
}

.footer-section ul {
  list-style: none;
}

.footer-section ul li {
  margin-bottom: 0.5rem;
}

.footer-section ul li a {
  color: rgba(255, 255, 255, 0.8);
  text-decoration: none;
  transition: all 0.3s ease;
}

.footer-section ul li a:hover {
  color: #9fe1cb;
  padding-left: 0.5rem;
}

.footer-bottom {
  text-align: center;
  padding-top: 2rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.7);
}

/* Page Transitions */
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: all 0.5s ease;
}

.fade-slide-enter-from {
  opacity: 0;
  transform: translateY(20px);
}

.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}

/* Responsive */
@media (max-width: 768px) {
  .mobile-menu-btn {
    display: block;
  }

  .nav-links {
    position: absolute;
    top: 60px;
    left: 0;
    right: 0;
    flex-direction: column;
    background: linear-gradient(135deg, #0d3b2e 0%, #1d9e75 100%);
    display: none;
    gap: 0;
    padding: 1rem 0;
  }

  .nav-links.open {
    display: flex;
  }

  .nav-links li a {
    padding: 1rem 2rem;
    border-radius: 0;
  }

  .nav-links li a::before {
    left: 0;
    width: 0;
    height: 100%;
    bottom: auto;
  }

  .nav-links li a:hover::before,
  .nav-links li a.active::before {
    width: 4px;
  }

  .nav-container {
    padding: 0 1rem;
  }

  .main-content {
    padding: 2rem 1rem;
  }

  .footer-content {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
}
</style>
