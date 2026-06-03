<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const scrollProgress = ref(0)
const activeFeature = ref(0)

const features = [
  {
    icon: 'fas fa-compass',
    title: 'Career Discovery',
    description: 'Find careers aligned with your interests and skills.',
    color: '#1d9e75'
  },
  {
    icon: 'fas fa-lightbulb',
    title: 'Smart Matching',
    description: 'Our AI-powered algorithm matches you with ideal careers.',
    color: '#2563eb'
  },
  {
    icon: 'fas fa-graduation-cap',
    title: 'Learn & Grow',
    description: 'Discover subjects and skills needed for success.',
    color: '#dc2626'
  },
  {
    icon: 'fas fa-rocket',
    title: 'Launch Your Future',
    description: 'Get actionable insights and career planning tools.',
    color: '#f59e0b'
  }
]

const stats = [
  { icon: 'fas fa-briefcase', label: 'Career Paths', value: '8+', delay: 0 },
  { icon: 'fas fa-list-check', label: 'Career Roles', value: '50+', delay: 100 },
  { icon: 'fas fa-book', label: 'Subjects', value: '40+', delay: 200 },
  { icon: 'fas fa-users', label: 'Students', value: '1000+', delay: 300 }
]

const highlightedCareers = [
  { icon: 'fas fa-laptop-code', name: 'Technology', color: '#1d9e75' },
  { icon: 'fas fa-money-bill-wave', name: 'Finance', color: '#2563eb' },
  { icon: 'fas fa-stethoscope', name: 'Healthcare', color: '#dc2626' },
  { icon: 'fas fa-hammer', name: 'Engineering', color: '#f59e0b' }
]

const navigateTo = (path) => {
  router.push(path)
}

const handleScroll = () => {
  scrollProgress.value = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
  return () => window.removeEventListener('scroll', handleScroll)
})

const getCounterAnimation = (index) => {
  return {
    animation: `countUp 2s ease-out ${index * 0.1}s both`,
    animationDelay: `${stats[index]?.delay || 0}ms`
  }
}
</script>

<template>
  <div class="home">
    <!-- Scroll Progress Bar -->
    <div class="scroll-progress" :style="{ width: scrollProgress + '%' }"></div>

    <!-- Hero Section -->
    <section class="hero">
      <div class="hero-content">
        <div class="hero-badge">
          <i class="fas fa-star"></i>
          <span>Empowering Rwanda's Youth</span>
        </div>
        <h1 class="hero-title">
          <span class="gradient-text">Your Future</span> Starts Today
        </h1>
        <p class="hero-subtitle">
          Discover your ideal career path with Rwanda's leading career guidance platform. 
          Take our intelligent quiz, explore opportunities, and plan your success.
        </p>
        <div class="hero-buttons">
          <button class="btn btn-primary" @click="navigateTo('/quiz')">
            <i class="fas fa-play-circle"></i>
            Start Career Quiz
          </button>
          <button class="btn btn-secondary" @click="navigateTo('/career-path')">
            <i class="fas fa-arrow-right"></i>
            Explore Careers
          </button>
        </div>
      </div>
      <div class="hero-visual">
        <div class="animated-bg">
          <div class="blob blob-1"></div>
          <div class="blob blob-2"></div>
          <div class="blob blob-3"></div>
          <div class="floating-card card-1">
            <i class="fas fa-briefcase"></i>
          </div>
          <div class="floating-card card-2">
            <i class="fas fa-chart-line"></i>
          </div>
          <div class="floating-card card-3">
            <i class="fas fa-book"></i>
          </div>
        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="stats">
      <div class="stat-card" v-for="(stat, index) in stats" :key="index">
        <div class="stat-icon">
          <i :class="stat.icon"></i>
        </div>
        <div class="stat-value" :style="getCounterAnimation(index)">
          {{ stat.value }}
        </div>
        <div class="stat-label">{{ stat.label }}</div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="features">
      <div class="section-header">
        <h2>Why Choose CareerPath?</h2>
        <p>Everything you need to succeed</p>
      </div>

      <div class="features-grid">
        <div 
          v-for="(feature, index) in features" 
          :key="index"
          class="feature-card"
          :class="{ active: activeFeature === index }"
          @mouseenter="activeFeature = index"
        >
          <div class="feature-icon" :style="{ backgroundColor: feature.color + '20', color: feature.color }">
            <i :class="feature.icon"></i>
          </div>
          <h3>{{ feature.title }}</h3>
          <p>{{ feature.description }}</p>
          <div class="feature-line" :style="{ backgroundColor: feature.color }"></div>
        </div>
      </div>
    </section>

    <!-- Highlighted Careers -->
    <section class="highlighted-careers">
      <div class="section-header">
        <h2>Top Career Opportunities</h2>
        <p>High-demand sectors in Rwanda</p>
      </div>

      <div class="careers-showcase">
        <div v-for="(career, index) in highlightedCareers" :key="index" class="career-showcase-card">
          <div class="showcase-icon" :style="{ backgroundColor: career.color }">
            <i :class="career.icon"></i>
          </div>
          <h4>{{ career.name }}</h4>
          <button class="explore-btn" @click="navigateTo('/career-path')">
            Explore <i class="fas fa-arrow-right"></i>
          </button>
        </div>
      </div>
    </section>

    <!-- Process Section -->
    <section class="process">
      <div class="section-header">
        <h2>How It Works</h2>
        <p>4 Simple Steps to Your Dream Career</p>
      </div>

      <div class="process-timeline">
        <div class="timeline-item">
          <div class="timeline-number" style="background: linear-gradient(135deg, #1d9e75, #0d3b2e);">
            <i class="fas fa-search"></i>
          </div>
          <div class="timeline-content">
            <h4>Discover</h4>
            <p>Explore diverse career paths and opportunities in Rwanda</p>
          </div>
        </div>

        <div class="timeline-connector">
          <i class="fas fa-arrow-down"></i>
        </div>

        <div class="timeline-item">
          <div class="timeline-number" style="background: linear-gradient(135deg, #2563eb, #1e40af);">
            <i class="fas fa-tasks"></i>
          </div>
          <div class="timeline-content">
            <h4>Assess</h4>
            <p>Take our intelligent quiz to identify your perfect career match</p>
          </div>
        </div>

        <div class="timeline-connector">
          <i class="fas fa-arrow-down"></i>
        </div>

        <div class="timeline-item">
          <div class="timeline-number" style="background: linear-gradient(135deg, #dc2626, #b91c1c);">
            <i class="fas fa-book"></i>
          </div>
          <div class="timeline-content">
            <h4>Learn</h4>
            <p>Discover required subjects and skills for your career</p>
          </div>
        </div>

        <div class="timeline-connector">
          <i class="fas fa-arrow-down"></i>
        </div>

        <div class="timeline-item">
          <div class="timeline-number" style="background: linear-gradient(135deg, #f59e0b, #d97706);">
            <i class="fas fa-rocket"></i>
          </div>
          <div class="timeline-content">
            <h4>Launch</h4>
            <p>Plan your journey and start building your successful career</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section">
      <div class="cta-content">
        <h2>Ready to Transform Your Future?</h2>
        <p>Join thousands of Rwandan students discovering their career paths</p>
        <button class="btn btn-large" @click="navigateTo('/quiz')">
          <i class="fas fa-star"></i>
          Start Your Journey Now
        </button>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home {
  width: 100%;
}

/* Scroll Progress Bar */
.scroll-progress {
  position: fixed;
  top: 0;
  left: 0;
  height: 4px;
  background: linear-gradient(90deg, #1d9e75, #2563eb, #dc2626);
  z-index: 999;
  transition: width 0.1s ease;
}

/* Hero Section */
.hero {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
  padding: 4rem 0;
  margin-bottom: 4rem;
  min-height: 600px;
}

.hero-content {
  color: #0d3b2e;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: linear-gradient(135deg, rgba(29, 158, 117, 0.1), rgba(13, 59, 46, 0.05));
  border: 1px solid rgba(29, 158, 117, 0.3);
  padding: 0.7rem 1.2rem;
  border-radius: 50px;
  color: #1d9e75;
  font-size: 0.9rem;
  font-weight: 600;
  margin-bottom: 1.5rem;
  animation: slideDown 0.8s ease-out;
}

.hero-badge i {
  animation: twinkle 2s ease-in-out infinite;
}

@keyframes twinkle {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

.hero-title {
  font-size: 3.5rem;
  font-weight: 800;
  margin-bottom: 1.5rem;
  line-height: 1.1;
  animation: slideDown 0.8s ease-out 0.1s both;
}

.gradient-text {
  background: linear-gradient(135deg, #1d9e75 0%, #0d3b2e 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hero-subtitle {
  font-size: 1.2rem;
  color: #64748b;
  margin-bottom: 2.5rem;
  line-height: 1.8;
  animation: slideDown 0.8s ease-out 0.2s both;
}

.hero-buttons {
  display: flex;
  gap: 1.5rem;
  animation: slideDown 0.8s ease-out 0.3s both;
}

.btn {
  padding: 1rem 2rem;
  border: none;
  border-radius: 10px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.7rem;
}

.btn-primary {
  background: linear-gradient(135deg, #1d9e75 0%, #0d3b2e 100%);
  color: white;
  box-shadow: 0 10px 30px rgba(29, 158, 117, 0.3);
}

.btn-primary:hover {
  transform: translateY(-3px);
  box-shadow: 0 15px 40px rgba(29, 158, 117, 0.4);
}

.btn-secondary {
  background: white;
  color: #1d9e75;
  border: 2px solid #1d9e75;
}

.btn-secondary:hover {
  background: #f0f9f7;
  transform: translateY(-3px);
}

.btn-large {
  padding: 1.5rem 3rem;
  font-size: 1.1rem;
  background: linear-gradient(135deg, #1d9e75 0%, #0d3b2e 100%);
  color: white;
  box-shadow: 0 15px 40px rgba(29, 158, 117, 0.3);
}

.btn-large:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 50px rgba(29, 158, 117, 0.4);
}

/* Hero Visual */
.hero-visual {
  position: relative;
  height: 500px;
}

.animated-bg {
  position: relative;
  width: 100%;
  height: 100%;
}

.blob {
  position: absolute;
  border-radius: 50%;
  opacity: 0.08;
  mix-blend-mode: multiply;
}

.blob-1 {
  width: 300px;
  height: 300px;
  background: #1d9e75;
  top: 0;
  right: 0;
  animation: blob-animation 8s ease-in-out infinite;
}

.blob-2 {
  width: 200px;
  height: 200px;
  background: #0d3b2e;
  bottom: 50px;
  left: -50px;
  animation: blob-animation 10s ease-in-out infinite;
}

.blob-3 {
  width: 250px;
  height: 250px;
  background: #2563eb;
  bottom: 100px;
  right: 100px;
  animation: blob-animation 12s ease-in-out infinite;
}

@keyframes blob-animation {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(30px, -50px) scale(1.1); }
  66% { transform: translate(-20px, 20px) scale(0.9); }
}

.floating-card {
  position: absolute;
  width: 60px;
  height: 60px;
  background: white;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.8rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

.card-1 {
  top: 50px;
  right: 100px;
  color: #1d9e75;
  animation: float 4s ease-in-out infinite;
}

.card-2 {
  bottom: 100px;
  right: 50px;
  color: #2563eb;
  animation: float 5s ease-in-out infinite 0.5s;
}

.card-3 {
  top: 200px;
  right: 200px;
  color: #dc2626;
  animation: float 6s ease-in-out infinite 1s;
}

@keyframes float {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-30px) rotate(10deg); }
}

/* Stats Section */
.stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
  margin-bottom: 5rem;
}

.stat-card {
  background: white;
  padding: 2rem;
  border-radius: 12px;
  text-align: center;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
  border-top: 4px solid #1d9e75;
  transition: all 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.12);
}

.stat-icon {
  font-size: 2.5rem;
  color: #1d9e75;
  margin-bottom: 1rem;
}

.stat-value {
  font-size: 2.5rem;
  font-weight: 800;
  color: #0d3b2e;
  margin-bottom: 0.5rem;
}

.stat-label {
  color: #64748b;
  font-size: 0.95rem;
  font-weight: 500;
}

/* Features Section */
.features {
  padding: 4rem 0;
  margin-bottom: 5rem;
}

.section-header {
  text-align: center;
  margin-bottom: 3rem;
}

.section-header h2 {
  font-size: 2.5rem;
  color: #0d3b2e;
  margin-bottom: 0.5rem;
}

.section-header p {
  font-size: 1.1rem;
  color: #64748b;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 2rem;
}

.feature-card {
  background: white;
  padding: 2rem;
  border-radius: 12px;
  text-align: center;
  transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
  cursor: pointer;
  border-top: 3px solid transparent;
}

.feature-card:hover {
  transform: translateY(-10px) scale(1.02);
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.12);
}

.feature-card.active {
  border-top-color: #1d9e75;
}

.feature-icon {
  width: 70px;
  height: 70px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.8rem;
  margin: 0 auto 1.5rem;
  transition: all 0.3s ease;
}

.feature-card:hover .feature-icon {
  transform: scale(1.1) rotate(5deg);
}

.feature-card h3 {
  color: #0d3b2e;
  margin-bottom: 0.8rem;
  font-size: 1.2rem;
}

.feature-card p {
  color: #64748b;
  line-height: 1.6;
  margin-bottom: 1rem;
  font-size: 0.95rem;
}

.feature-line {
  height: 3px;
  width: 40px;
  margin: 1rem auto;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.feature-card:hover .feature-line {
  opacity: 1;
}

/* Highlighted Careers */
.highlighted-careers {
  padding: 4rem 0;
  margin-bottom: 5rem;
}

.careers-showcase {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 2rem;
}

.career-showcase-card {
  background: white;
  padding: 2.5rem 1.5rem;
  border-radius: 12px;
  text-align: center;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  overflow: hidden;
  position: relative;
}

.career-showcase-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, transparent, #1d9e75, transparent);
  transform: translateX(-100%);
  transition: transform 0.3s ease;
}

.career-showcase-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.12);
}

.career-showcase-card:hover::before {
  transform: translateX(100%);
}

.showcase-icon {
  width: 80px;
  height: 80px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  color: white;
  margin: 0 auto 1.5rem;
  transition: all 0.3s ease;
}

.career-showcase-card:hover .showcase-icon {
  transform: rotate(10deg) scale(1.1);
}

.career-showcase-card h4 {
  color: #0d3b2e;
  margin-bottom: 1.5rem;
  font-size: 1.2rem;
}

.explore-btn {
  background: white;
  color: #1d9e75;
  border: 2px solid #1d9e75;
  padding: 0.7rem 1.5rem;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
}

.explore-btn:hover {
  background: #1d9e75;
  color: white;
  transform: translateX(5px);
}

/* Process Section */
.process {
  padding: 4rem 0;
  margin-bottom: 5rem;
}

.process-timeline {
  max-width: 600px;
  margin: 0 auto;
  position: relative;
}

.process-timeline::before {
  content: '';
  position: absolute;
  left: 50%;
  top: 0;
  bottom: 0;
  width: 2px;
  background: linear-gradient(180deg, #1d9e75, #2563eb, #dc2626, #f59e0b);
  transform: translateX(-1px);
}

.timeline-item {
  display: grid;
  grid-template-columns: 60px 1fr;
  gap: 2rem;
  margin-bottom: 3rem;
  opacity: 0;
  animation: fadeInUp 0.6s ease-out both;
}

.timeline-item:nth-child(1) { animation-delay: 0s; }
.timeline-item:nth-child(3) { animation-delay: 0.2s; }
.timeline-item:nth-child(5) { animation-delay: 0.4s; }
.timeline-item:nth-child(7) { animation-delay: 0.6s; }

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.timeline-number {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.5rem;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  flex-shrink: 0;
}

.timeline-content h4 {
  color: #0d3b2e;
  margin-bottom: 0.5rem;
  font-size: 1.1rem;
}

.timeline-content p {
  color: #64748b;
  line-height: 1.6;
}

.timeline-connector {
  text-align: center;
  color: #d1e8df;
  font-size: 0.8rem;
  margin-bottom: 1rem;
}

/* CTA Section */
.cta-section {
  background: linear-gradient(135deg, #0d3b2e 0%, #1d9e75 100%);
  padding: 4rem 2rem;
  border-radius: 16px;
  text-align: center;
  color: white;
  margin-bottom: 2rem;
  position: relative;
  overflow: hidden;
}

.cta-section::before {
  content: '';
  position: absolute;
  top: -50%;
  right: -10%;
  width: 400px;
  height: 400px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 50%;
  animation: cta-float 8s ease-in-out infinite;
}

@keyframes cta-float {
  0%, 100% { transform: translate(0, 0); }
  50% { transform: translate(30px, 30px); }
}

.cta-content {
  position: relative;
  z-index: 2;
}

.cta-section h2 {
  font-size: 2rem;
  margin-bottom: 1rem;
}

.cta-section p {
  font-size: 1.1rem;
  margin-bottom: 2rem;
  opacity: 0.95;
}

/* Animations */
@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes countUp {
  from {
    opacity: 0;
    transform: scale(0.5);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

/* Responsive */
@media (max-width: 1024px) {
  .hero {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .hero-visual {
    height: 400px;
  }

  .process-timeline::before {
    display: none;
  }

  .timeline-item {
    grid-template-columns: 1fr;
  }

  .timeline-number {
    margin: 0 auto;
  }
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 2.2rem;
  }

  .hero-buttons {
    flex-direction: column;
  }

  .section-header h2 {
    font-size: 1.8rem;
  }

  .stats {
    grid-template-columns: repeat(2, 1fr);
  }

  .features-grid,
  .careers-showcase {
    grid-template-columns: 1fr;
  }

  .cta-section h2 {
    font-size: 1.5rem;
  }
}
</style>
