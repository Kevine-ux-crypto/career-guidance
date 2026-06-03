<script setup>
import { ref } from 'vue'

const selectedCareer = ref(null)
const expandedSubjects = ref({})

const careerSubjects = [
  {
    id: 1,
    name: 'Information Technology (IT)',
    icon: 'fas fa-laptop-code',
    color: '#1d9e75',
    description: 'Master software development, data analysis, and cybersecurity',
    coreSubjects: [
      { name: 'Mathematics', difficulty: 'Advanced', icon: 'fas fa-square-root-alt', description: 'Calculus, Linear Algebra, Discrete Math' },
      { name: 'Physics', difficulty: 'High', icon: 'fas fa-atom', description: 'Electronics, Circuits, Programming Logic' },
      { name: 'Computer Science', difficulty: 'Advanced', icon: 'fas fa-laptop-code', description: 'Programming Languages, Algorithms, Data Structures' },
      { name: 'Chemistry', difficulty: 'Medium', icon: 'fas fa-flask', description: 'Basic understanding for hardware components' }
    ],
    requiredSkills: ['Programming', 'Problem-solving', 'Logical thinking', 'Attention to detail', 'Communication'],
    softSkills: ['Critical thinking', 'Teamwork', 'Time management', 'Adaptability'],
    careerRoles: ['Software Developer', 'Data Analyst', 'Network Administrator', 'IT Consultant'],
    courseSuggestions: [
      'Python Programming',
      'Web Development (HTML, CSS, JavaScript)',
      'Database Management',
      'Cloud Computing',
      'Cybersecurity Fundamentals'
    ]
  },
  {
    id: 2,
    name: 'Finance & Banking',
    icon: 'fas fa-money-bill-wave',
    color: '#2563eb',
    description: 'Excel in financial analysis, investment management, and banking',
    coreSubjects: [
      { name: 'Mathematics', difficulty: 'Advanced', icon: 'fas fa-calculator', description: 'Statistics, Calculus, Financial Mathematics' },
      { name: 'Economics', difficulty: 'Advanced', icon: 'fas fa-chart-line', description: 'Microeconomics, Macroeconomics, Behavioral Economics' },
      { name: 'Accounting', difficulty: 'High', icon: 'fas fa-book-open', description: 'Financial Accounting, Management Accounting, Auditing' },
      { name: 'Business Studies', difficulty: 'Medium', icon: 'fas fa-briefcase', description: 'Business Management, Entrepreneurship, Marketing' }
    ],
    requiredSkills: ['Numerical analysis', 'Attention to detail', 'Communication', 'Analytical thinking', 'Ethical reasoning'],
    softSkills: ['Integrity', 'Leadership', 'Problem-solving', 'Client service'],
    careerRoles: ['Financial Analyst', 'Investment Manager', 'Accountant', 'Banking Officer'],
    courseSuggestions: [
      'Financial Accounting',
      'Investment Management',
      'Risk Management',
      'Advanced Excel & Data Analysis',
      'Banking & Financial Services'
    ]
  },
  {
    id: 3,
    name: 'Healthcare & Wellness',
    icon: 'fas fa-stethoscope',
    color: '#dc2626',
    description: 'Dedicate yourself to health, medicine, and public wellness',
    coreSubjects: [
      { name: 'Biology', difficulty: 'Advanced', icon: 'fas fa-dna', description: 'Human Anatomy, Physiology, Biochemistry' },
      { name: 'Chemistry', difficulty: 'Advanced', icon: 'fas fa-flask', description: 'Organic Chemistry, Inorganic Chemistry, Pharmacology' },
      { name: 'Health Sciences', difficulty: 'High', icon: 'fas fa-heart-pulse', description: 'Public Health, Healthcare Administration, Epidemiology' },
      { name: 'Mathematics', difficulty: 'Medium', icon: 'fas fa-square-root-alt', description: 'Statistics for medical research' }
    ],
    requiredSkills: ['Compassion', 'Precision', 'Communication', 'Problem-solving', 'Continuous learning'],
    softSkills: ['Empathy', 'Stress management', 'Teamwork', 'Patient care'],
    careerRoles: ['Doctor', 'Nurse', 'Pharmacist', 'Public Health Officer'],
    courseSuggestions: [
      'Human Anatomy & Physiology',
      'Medical Pharmacology',
      'Clinical Skills',
      'Public Health Management',
      'Medical Ethics & Law'
    ]
  },
  {
    id: 4,
    name: 'Engineering & Construction',
    icon: 'fas fa-hammer',
    color: '#f59e0b',
    description: 'Build and innovate through engineering excellence',
    coreSubjects: [
      { name: 'Mathematics', difficulty: 'Advanced', icon: 'fas fa-square-root-alt', description: 'Calculus, Differential Equations, Linear Algebra' },
      { name: 'Physics', difficulty: 'Advanced', icon: 'fas fa-atom', description: 'Mechanics, Thermodynamics, Electromagnetics' },
      { name: 'Engineering Science', difficulty: 'Advanced', icon: 'fas fa-gears', description: 'Statics, Dynamics, Strength of Materials' },
      { name: 'Chemistry', difficulty: 'Medium', icon: 'fas fa-flask', description: 'Materials science, Polymer chemistry' }
    ],
    requiredSkills: ['Technical knowledge', 'Problem-solving', 'Design thinking', 'CAD proficiency', 'Leadership'],
    softSkills: ['Project management', 'Communication', 'Safety awareness', 'Teamwork'],
    careerRoles: ['Civil Engineer', 'Mechanical Engineer', 'Electrical Engineer', 'Project Manager'],
    courseSuggestions: [
      'Engineering Mathematics',
      'CAD & 3D Modeling',
      'Structural Analysis',
      'Project Management',
      'Building Information Modeling (BIM)'
    ]
  },
  {
    id: 5,
    name: 'Education',
    icon: 'fas fa-graduation-cap',
    color: '#6366f1',
    description: 'Shape minds and build Rwanda\'s human capital',
    coreSubjects: [
      { name: 'Subject-specific Knowledge', difficulty: 'High', icon: 'fas fa-book', description: 'Deep expertise in your teaching subject' },
      { name: 'Education Studies', difficulty: 'Medium', icon: 'fas fa-chalkboard-user', description: 'Pedagogy, Curriculum Design, Educational Psychology' },
      { name: 'Psychology', difficulty: 'Medium', icon: 'fas fa-brain', description: 'Child Development, Learning Theories, Behavioral Management' },
      { name: 'Communication Studies', difficulty: 'Medium', icon: 'fas fa-comments', description: 'Public Speaking, Writing, Presentation Skills' }
    ],
    requiredSkills: ['Communication', 'Patience', 'Leadership', 'Creativity', 'Adaptability'],
    softSkills: ['Empathy', 'Mentoring', 'Time management', 'Continuous learning'],
    careerRoles: ['Teacher', 'Curriculum Developer', 'Educational Administrator', 'School Principal'],
    courseSuggestions: [
      'Teaching Methodology',
      'Curriculum Development',
      'Educational Leadership',
      'Digital Learning Tools',
      'Assessment & Evaluation'
    ]
  },
  {
    id: 6,
    name: 'Business & Management',
    icon: 'fas fa-chart-line',
    color: '#10b981',
    description: 'Drive economic growth and entrepreneurial innovation',
    coreSubjects: [
      { name: 'Business Studies', difficulty: 'High', icon: 'fas fa-briefcase', description: 'Business Management, Entrepreneurship, Strategic Planning' },
      { name: 'Economics', difficulty: 'High', icon: 'fas fa-chart-bar', description: 'Microeconomics, Macroeconomics, Business Economics' },
      { name: 'Accounting', difficulty: 'Medium', icon: 'fas fa-calculator', description: 'Financial Accounting, Managerial Accounting' },
      { name: 'Marketing', difficulty: 'Medium', icon: 'fas fa-megaphone', description: 'Marketing Strategy, Consumer Behavior, Digital Marketing' }
    ],
    requiredSkills: ['Leadership', 'Strategic thinking', 'Communication', 'Financial acumen', 'Decision-making'],
    softSkills: ['Entrepreneurship', 'Negotiation', 'Adaptability', 'Emotional intelligence'],
    careerRoles: ['Business Manager', 'Entrepreneur', 'Marketing Manager', 'HR Manager'],
    courseSuggestions: [
      'Business Strategy',
      'Entrepreneurship & Startup Development',
      'Digital Marketing',
      'Financial Management',
      'Organizational Behavior'
    ]
  },
  {
    id: 7,
    name: 'Agriculture & Agribusiness',
    icon: 'fas fa-leaf',
    color: '#a16207',
    description: 'Modernize and sustain Rwanda\'s agricultural sector',
    coreSubjects: [
      { name: 'Biology', difficulty: 'High', icon: 'fas fa-dna', description: 'Plant Biology, Soil Science, Crop Management' },
      { name: 'Chemistry', difficulty: 'Medium', icon: 'fas fa-flask', description: 'Soil Chemistry, Fertilizers, Pesticides' },
      { name: 'Agricultural Science', difficulty: 'Advanced', icon: 'fas fa-wheat', description: 'Crop Production, Livestock Management, Agronomy' },
      { name: 'Business Studies', difficulty: 'Medium', icon: 'fas fa-briefcase', description: 'Agribusiness, Marketing, Supply Chain' }
    ],
    requiredSkills: ['Technical knowledge', 'Business acumen', 'Sustainability focus', 'Problem-solving', 'Field expertise'],
    softSkills: ['Environmental awareness', 'Innovation', 'Teamwork', 'Resilience'],
    careerRoles: ['Agronomist', 'Agricultural Engineer', 'Agribusiness Manager', 'Food Scientist'],
    courseSuggestions: [
      'Crop Production & Management',
      'Soil Science & Fertility',
      'Agricultural Technology',
      'Agribusiness Management',
      'Sustainable Agriculture'
    ]
  },
  {
    id: 8,
    name: 'Tourism & Hospitality',
    icon: 'fas fa-plane',
    color: '#7c3aed',
    description: 'Showcase Rwanda to the world through hospitality excellence',
    coreSubjects: [
      { name: 'Hospitality Management', difficulty: 'Medium', icon: 'fas fa-hotel', description: 'Hotel Operations, Guest Services, Facility Management' },
      { name: 'Tourism Studies', difficulty: 'Medium', icon: 'fas fa-map', description: 'Destination Management, Cultural Tourism, Sustainable Tourism' },
      { name: 'Business Studies', difficulty: 'Medium', icon: 'fas fa-briefcase', description: 'Operations Management, Financial Management' },
      { name: 'Languages', difficulty: 'Medium', icon: 'fas fa-language', description: 'English, French, and other international languages' }
    ],
    requiredSkills: ['Customer service', 'Communication', 'Attention to detail', 'Problem-solving', 'Cultural awareness'],
    softSkills: ['Hospitality', 'Flexibility', 'Teamwork', 'Conflict resolution'],
    careerRoles: ['Hotel Manager', 'Tourism Guide', 'Event Coordinator', 'Chef'],
    courseSuggestions: [
      'Hospitality & Hotel Management',
      'Tourism Destination Management',
      'Culinary Skills & Nutrition',
      'Event Planning & Coordination',
      'Language & Cultural Studies'
    ]
  }
]

const getDifficultyColor = (difficulty) => {
  const colors = {
    'Easy': '#10b981',
    'Medium': '#f59e0b',
    'High': '#dc2626',
    'Advanced': '#7c3aed'
  }
  return colors[difficulty] || '#64748b'
}

const toggleSubjectExpand = (subjectName) => {
  expandedSubjects.value[subjectName] = !expandedSubjects.value[subjectName]
}

const selectCareer = (career) => {
  selectedCareer.value = selectedCareer.value?.id === career.id ? null : career
}
</script>

<template>
  <div class="subjects-container">
    <!-- Header -->
    <div class="page-header">
      <h1><i class="fas fa-book"></i> Skills & Subjects Guide</h1>
      <p>Discover the knowledge and skills required for each career path</p>
    </div>

    <!-- Career Selector -->
    <div class="career-selector">
      <div class="selector-header">
        <h2><i class="fas fa-briefcase"></i> Choose a Career Path</h2>
        <p>Select a career to view its required subjects and skills</p>
      </div>

      <div class="career-tabs">
        <button
          v-for="career in careerSubjects"
          :key="career.id"
          class="career-tab"
          :class="{ active: selectedCareer?.id === career.id }"
          @click="selectCareer(career)"
          :style="{ borderBottomColor: selectedCareer?.id === career.id ? career.color : 'transparent' }"
        >
          <i :class="career.icon"></i>
          <span class="tab-text">{{ career.name }}</span>
        </button>
      </div>
    </div>

    <!-- Career Detail View -->
    <div v-if="selectedCareer" class="career-detail">
      <!-- Career Header -->
      <div class="detail-header" :style="{ backgroundColor: selectedCareer.color + '10', borderLeftColor: selectedCareer.color }">
        <div class="header-icon" :style="{ backgroundColor: selectedCareer.color + '20', color: selectedCareer.color }">
          <i :class="selectedCareer.icon" style="font-size: 2.5rem;"></i>
        </div>
        <div class="header-content">
          <h2>{{ selectedCareer.name }}</h2>
          <p>{{ selectedCareer.description }}</p>
        </div>
      </div>

      <!-- Content Grid -->
      <div class="detail-content">
        <!-- Core Subjects -->
        <div class="section core-subjects-section">
          <h3><i class="fas fa-book-open"></i> Core Subjects</h3>
          <p class="section-description">Master these fundamental subjects to excel in this career</p>

          <div class="subjects-list">
            <div
              v-for="subject in selectedCareer.coreSubjects"
              :key="subject.name"
              class="subject-card"
              :class="{ expanded: expandedSubjects[subject.name] }"
            >
              <div class="subject-header" @click="toggleSubjectExpand(subject.name)">
                <div class="subject-left">
                  <div class="subject-icon" :style="{ color: getDifficultyColor(subject.difficulty) }">
                    <i :class="subject.icon"></i>
                  </div>
                  <div class="subject-info">
                    <h4>{{ subject.name }}</h4>
                    <p>{{ subject.description }}</p>
                  </div>
                </div>

                <div class="subject-right">
                  <span
                    class="difficulty-badge"
                    :style="{ backgroundColor: getDifficultyColor(subject.difficulty) + '20', color: getDifficultyColor(subject.difficulty) }"
                  >
                    {{ subject.difficulty }}
                  </span>
                  <span class="expand-arrow" :class="{ rotated: expandedSubjects[subject.name] }">
                    <i class="fas fa-chevron-down"></i>
                  </span>
                </div>
              </div>

              <div v-if="expandedSubjects[subject.name]" class="subject-details">
                <div class="difficulty-bar">
                  <div
                    class="difficulty-fill"
                    :style="{
                      width: subject.difficulty === 'Easy' ? '25%' : subject.difficulty === 'Medium' ? '50%' : subject.difficulty === 'High' ? '75%' : '100%',
                      backgroundColor: getDifficultyColor(subject.difficulty)
                    }"
                  ></div>
                </div>
                <p class="detail-text">{{ subject.description }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Required Skills -->
        <div class="section required-skills-section">
          <h3><i class="fas fa-star"></i> Required Skills</h3>
          <p class="section-description">Develop these technical and professional skills</p>

          <div class="skills-grid">
            <div v-for="skill in selectedCareer.requiredSkills" :key="skill" class="skill-item">
              <div class="skill-icon">
                <i class="fas fa-check-circle"></i>
              </div>
              <span>{{ skill }}</span>
            </div>
          </div>
        </div>

        <!-- Soft Skills -->
        <div class="section soft-skills-section">
          <h3><i class="fas fa-heart"></i> Soft Skills & Traits</h3>
          <p class="section-description">Personal qualities that drive success</p>

          <div class="skills-grid">
            <div v-for="skill in selectedCareer.softSkills" :key="skill" class="skill-item soft">
              <div class="skill-icon">
                <i class="fas fa-sparkles"></i>
              </div>
              <span>{{ skill }}</span>
            </div>
          </div>
        </div>

        <!-- Career Roles -->
        <div class="section career-roles-section">
          <h3><i class="fas fa-briefcase"></i> Career Roles & Positions</h3>
          <p class="section-description">Potential job titles in this field</p>

          <div class="roles-grid">
            <div v-for="role in selectedCareer.careerRoles" :key="role" class="role-card">
              <i class="fas fa-arrow-right"></i>
              <span>{{ role }}</span>
            </div>
          </div>
        </div>

        <!-- Course Suggestions -->
        <div class="section courses-section">
          <h3><i class="fas fa-graduation-cap"></i> Recommended Courses</h3>
          <p class="section-description">Professional courses to accelerate your career</p>

          <div class="courses-list">
            <div v-for="(course, index) in selectedCareer.courseSuggestions" :key="course" class="course-item">
              <div class="course-number">{{ index + 1 }}</div>
              <div class="course-content">
                <h4>{{ course }}</h4>
              </div>
              <div class="course-duration">
                <i class="fas fa-clock"></i>
                <span>6-12 weeks</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Action Section -->
      <div class="action-section">
        <button class="action-btn primary-action">
          <i class="fas fa-bookmark"></i> Save Learning Path
        </button>
        <button class="action-btn secondary-action" @click="$router.push('/quiz')">
          <i class="fas fa-arrow-left"></i> Take Assessment
        </button>
      </div>
    </div>

    <!-- No Career Selected -->
    <div v-else class="no-selection">
      <div class="no-selection-icon">
        <i class="fas fa-hand-point-up"></i>
      </div>
      <h3>Select a Career Path</h3>
      <p>Choose a career from the tabs above to view required subjects and skills</p>
    </div>
  </div>
</template>

<style scoped>
.subjects-container {
  width: 100%;
}

/* Header */
.page-header {
  text-align: center;
  margin-bottom: 3rem;
}

.page-header h1 {
  color: #0d3b2e;
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.8rem;
}

.page-header h1 i {
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

.page-header p {
  color: #64748b;
  font-size: 1.1rem;
}

/* Career Selector */
.career-selector {
  background: white;
  border-radius: 16px;
  padding: 2rem;
  margin-bottom: 3rem;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
}

.selector-header {
  margin-bottom: 2rem;
}

.selector-header h2 {
  color: #0d3b2e;
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
  gap: 0.8rem;
}

.selector-header p {
  color: #64748b;
  margin: 0;
}

.career-tabs {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 1rem;
}

.career-tab {
  padding: 1rem;
  background: #f7faf9;
  border: 2px solid transparent;
  border-bottom: 4px solid transparent;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.6rem;
  color: #64748b;
  font-weight: 500;
}

.career-tab:hover {
  background: white;
  transform: translateY(-2px);
}

.career-tab.active {
  background: white;
  color: #0d3b2e;
  border-top-color: transparent;
}

.career-tab i {
  font-size: 1.5rem;
}

.tab-text {
  font-size: 0.9rem;
  line-height: 1.3;
}

/* Career Detail */
.career-detail {
  animation: slideUp 0.5s ease;
}

@keyframes slideUp {
  from { transform: translateY(20px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

.detail-header {
  background: white;
  border-radius: 16px;
  padding: 2rem;
  margin-bottom: 2rem;
  display: flex;
  gap: 2rem;
  align-items: center;
  border-left: 8px solid;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
}

.header-icon {
  width: 120px;
  height: 120px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.header-content h2 {
  color: #0d3b2e;
  margin: 0 0 0.5rem 0;
  font-size: 2rem;
}

.header-content p {
  color: #64748b;
  margin: 0;
  font-size: 1.05rem;
  line-height: 1.5;
}

/* Detail Content */
.detail-content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
}

.section {
  background: white;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
}

.section h3 {
  color: #0d3b2e;
  margin: 0 0 0.5rem 0;
  font-size: 1.3rem;
  display: flex;
  align-items: center;
  gap: 0.8rem;
}

.section h3 i {
  color: #1d9e75;
}

.section-description {
  color: #64748b;
  margin: 0 0 1.5rem 0;
  font-size: 0.9rem;
}

/* Core Subjects */
.core-subjects-section {
  grid-column: 1 / -1;
}

.subjects-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.subject-card {
  border: 2px solid #e2e8f0;
  border-radius: 10px;
  overflow: hidden;
  transition: all 0.3s ease;
}

.subject-card:hover {
  border-color: #1d9e75;
  box-shadow: 0 4px 12px rgba(29, 158, 117, 0.1);
}

.subject-header {
  padding: 1.2rem;
  background: #f7faf9;
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
  transition: all 0.3s ease;
  gap: 1rem;
}

.subject-card:hover .subject-header {
  background: #f0fdf8;
}

.subject-left {
  display: flex;
  gap: 1.2rem;
  align-items: flex-start;
  flex: 1;
  min-width: 0;
}

.subject-icon {
  font-size: 1.5rem;
  flex-shrink: 0;
  transition: all 0.3s ease;
}

.subject-header:hover .subject-icon {
  transform: scale(1.15);
}

.subject-info h4 {
  color: #0d3b2e;
  margin: 0 0 0.3rem 0;
  font-size: 1.05rem;
}

.subject-info p {
  color: #64748b;
  margin: 0;
  font-size: 0.85rem;
  line-height: 1.4;
}

.subject-right {
  display: flex;
  gap: 0.8rem;
  align-items: center;
  flex-shrink: 0;
}

.difficulty-badge {
  padding: 0.4rem 0.8rem;
  border-radius: 6px;
  font-size: 0.8rem;
  font-weight: 600;
}

.expand-arrow {
  display: inline-block;
  transition: transform 0.3s ease;
  color: #64748b;
}

.expand-arrow.rotated {
  transform: rotate(180deg);
}

.subject-details {
  padding: 1.2rem;
  background: white;
  border-top: 1px solid #e2e8f0;
  animation: slideDown 0.3s ease;
}

@keyframes slideDown {
  from { opacity: 0; max-height: 0; }
  to { opacity: 1; max-height: 500px; }
}

.difficulty-bar {
  height: 6px;
  background: #e2e8f0;
  border-radius: 10px;
  overflow: hidden;
  margin-bottom: 0.8rem;
}

.difficulty-fill {
  height: 100%;
  transition: width 0.6s ease;
}

.detail-text {
  color: #475569;
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.5;
}

/* Skills Grid */
.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1rem;
}

.skill-item {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  padding: 1rem;
  background: #f7faf9;
  border-radius: 10px;
  transition: all 0.3s ease;
}

.skill-item:hover {
  background: #f0fdf8;
  transform: translateY(-2px);
}

.skill-item.soft {
  background: #fef3f2;
}

.skill-item.soft:hover {
  background: #fee2e2;
}

.skill-icon {
  font-size: 1.2rem;
  color: #1d9e75;
  flex-shrink: 0;
}

.skill-item.soft .skill-icon {
  color: #dc2626;
}

.skill-item span {
  color: #0d3b2e;
  font-size: 0.9rem;
  font-weight: 500;
}

/* Roles Grid */
.roles-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
}

.role-card {
  padding: 1.2rem;
  background: linear-gradient(135deg, #f7faf9, #f0fdf8);
  border-left: 4px solid #1d9e75;
  border-radius: 8px;
  display: flex;
  align-items: center;
  gap: 0.8rem;
  transition: all 0.3s ease;
}

.role-card:hover {
  background: linear-gradient(135deg, #f0fdf8, #e0fbf2);
  transform: translateX(4px);
  box-shadow: 0 4px 12px rgba(29, 158, 117, 0.1);
}

.role-card i {
  color: #1d9e75;
  font-size: 1rem;
}

.role-card span {
  color: #0d3b2e;
  font-weight: 500;
}

/* Courses List -->
.courses-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.course-item {
  display: grid;
  grid-template-columns: 50px 1fr auto;
  gap: 1.5rem;
  align-items: center;
  padding: 1.2rem;
  background: #f7faf9;
  border-radius: 10px;
  border-left: 4px solid;
  transition: all 0.3s ease;
  border-left-color: #1d9e75;
}

.course-item:hover {
  background: white;
  transform: translateX(4px);
  box-shadow: 0 4px 12px rgba(29, 158, 117, 0.1);
}

.course-number {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: linear-gradient(135deg, #1d9e75, #0d3b2e);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 1.1rem;
}

.course-content h4 {
  color: #0d3b2e;
  margin: 0;
  font-size: 1rem;
}

.course-duration {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #64748b;
  white-space: nowrap;
  font-size: 0.9rem;
}

.course-duration i {
  color: #1d9e75;
}

/* Action Section -->
.action-section {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
  margin-bottom: 3rem;
}

.action-btn {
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

.primary-action {
  background: linear-gradient(135deg, #1d9e75, #0d3b2e);
  color: white;
}

.primary-action:hover {
  transform: scale(1.05);
  box-shadow: 0 10px 30px rgba(29, 158, 117, 0.3);
}

.secondary-action {
  background: #f0f9f7;
  color: #1d9e75;
  border: 2px solid #1d9e75;
}

.secondary-action:hover {
  background: #1d9e75;
  color: white;
}

/* No Selection */
.no-selection {
  text-align: center;
  padding: 4rem 2rem;
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
}

.no-selection-icon {
  font-size: 4rem;
  color: #d1e8df;
  margin-bottom: 1rem;
}

.no-selection h3 {
  color: #0d3b2e;
  margin-bottom: 0.5rem;
}

.no-selection p {
  color: #64748b;
  margin: 0;
}

/* Responsive */
@media (max-width: 1200px) {
  .detail-content {
    grid-template-columns: 1fr;
  }

  .core-subjects-section {
    grid-column: 1;
  }
}

@media (max-width: 768px) {
  .page-header h1 {
    font-size: 1.8rem;
  }

  .career-tabs {
    grid-template-columns: repeat(2, 1fr);
  }

  .detail-header {
    flex-direction: column;
    text-align: center;
  }

  .header-content h2 {
    font-size: 1.5rem;
  }

  .skills-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .roles-grid {
    grid-template-columns: 1fr;
  }

  .action-section {
    flex-direction: column;
  }

  .action-btn {
    width: 100%;
  }

  .section {
    padding: 1.5rem;
  }

  .subject-left {
    gap: 0.8rem;
  }
}

@media (max-width: 500px) {
  .career-tabs {
    grid-template-columns: 1fr;
  }

  .skills-grid {
    grid-template-columns: 1fr;
  }

  .course-item {
    grid-template-columns: 40px 1fr;
  }

  .course-duration {
    grid-column: 1 / -1;
    padding-left: 50px;
  }
}
</style>