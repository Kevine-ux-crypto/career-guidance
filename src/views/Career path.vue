<script setup>
import { ref, computed } from 'vue'

const selectedCareer = ref(null)
const searchQuery = ref('')
const sortBy = ref('demand')
const filterDemand = ref('all')

const careerPaths = [
  {
    id: 1,
    name: 'Information Technology (IT)',
    icon: 'fas fa-laptop-code',
    color: '#1d9e75',
    demand: 'High',
    description: 'High-demand sector in Rwanda\'s digital transformation.',
    salary: 'RWF 800,000 - 3,500,000+',
    growth: '+15%',
    roles: ['Software Developer', 'Data Analyst', 'Network Administrator', 'Cybersecurity Specialist', 'Web Developer'],
    skills: ['Programming', 'Problem-solving', 'Attention to detail'],
    outlook: 'Growing at 15% annually',
    jobCount: 450
  },
  {
    id: 2,
    name: 'Finance & Banking',
    icon: 'fas fa-money-bill-wave',
    color: '#2563eb',
    demand: 'High',
    description: 'Essential sector supporting Rwanda\'s economic growth.',
    salary: 'RWF 600,000 - 2,500,000+',
    growth: '+8%',
    roles: ['Financial Analyst', 'Investment Manager', 'Accountant', 'Banking Officer', 'Auditor'],
    skills: ['Analytical thinking', 'Attention to detail', 'Communication'],
    outlook: 'Steady growth expected',
    jobCount: 320
  },
  {
    id: 3,
    name: 'Healthcare & Wellness',
    icon: 'fas fa-stethoscope',
    color: '#dc2626',
    demand: 'High',
    description: 'Critical sector providing essential services to communities.',
    salary: 'RWF 500,000 - 3,000,000+',
    growth: '+12%',
    roles: ['Nurse', 'Doctor', 'Pharmacist', 'Public Health Officer', 'Medical Technician'],
    skills: ['Compassion', 'Precision', 'Communication', 'Problem-solving'],
    outlook: 'Increasing need for professionals',
    jobCount: 380
  },
  {
    id: 4,
    name: 'Engineering & Construction',
    icon: 'fas fa-hammer',
    color: '#f59e0b',
    demand: 'High',
    description: 'Driving Rwanda\'s infrastructure development.',
    salary: 'RWF 700,000 - 3,000,000+',
    growth: '+10%',
    roles: ['Civil Engineer', 'Mechanical Engineer', 'Electrical Engineer', 'Project Manager', 'Architect'],
    skills: ['Technical knowledge', 'Problem-solving', 'Leadership'],
    outlook: 'Strong growth in construction sector',
    jobCount: 290
  },
  {
    id: 5,
    name: 'Education',
    icon: 'fas fa-graduation-cap',
    color: '#6366f1',
    demand: 'Medium-High',
    description: 'Building Rwanda\'s human capital through quality education.',
    salary: 'RWF 400,000 - 2,000,000+',
    growth: '+5%',
    roles: ['Teacher', 'Curriculum Developer', 'Educational Administrator', 'School Principal', 'Lecturer'],
    skills: ['Communication', 'Patience', 'Leadership', 'Subject expertise'],
    outlook: 'Consistent demand for qualified educators',
    jobCount: 210
  },
  {
    id: 6,
    name: 'Business & Management',
    icon: 'fas fa-chart-line',
    color: '#10b981',
    demand: 'High',
    description: 'Supporting economic development and business growth.',
    salary: 'RWF 600,000 - 4,000,000+',
    growth: '+13%',
    roles: ['Business Manager', 'Entrepreneur', 'Marketing Manager', 'HR Manager', 'Operations Manager'],
    skills: ['Leadership', 'Strategic thinking', 'Communication'],
    outlook: 'Growing with entrepreneurship boom',
    jobCount: 410
  },
  {
    id: 7,
    name: 'Agriculture & Agribusiness',
    icon: 'fas fa-leaf',
    color: '#a16207',
    demand: 'Medium-High',
    description: 'Modernizing Rwanda\'s agricultural sector.',
    salary: 'RWF 500,000 - 2,500,000+',
    growth: '+9%',
    roles: ['Agronomist', 'Agricultural Engineer', 'Agribusiness Manager', 'Food Scientist', 'Farm Supervisor'],
    skills: ['Technical knowledge', 'Business acumen', 'Sustainability focus'],
    outlook: 'Modernization creating opportunities',
    jobCount: 250
  },
  {
    id: 8,
    name: 'Tourism & Hospitality',
    icon: 'fas fa-plane',
    color: '#7c3aed',
    demand: 'Growing',
    description: 'Rwanda\'s emerging tourism sector with international appeal.',
    salary: 'RWF 400,000 - 2,500,000+',
    growth: '+18%',
    roles: ['Hotel Manager', 'Tourism Guide', 'Event Coordinator', 'Chef', 'Hospitality Officer'],
    skills: ['Customer service', 'Communication', 'Attention to detail'],
    outlook: 'Rapid growth potential',
    jobCount: 340
  }
]

const demandOrder = { 'High': 0, 'Medium-High': 1, 'Growing': 2 }

const filteredAndSortedCareers = computed(() => {
  let result = [...careerPaths]

  // Filter by search
  if (searchQuery.value) {
    result = result.filter(career =>
      career.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      career.description.toLowerCase().includes(searchQuery.value.toLowerCase())
    )
  }

  // Filter by demand
  if (filterDemand.value !== 'all') {
    result = result.filter(career => career.demand === filterDemand.value)
  }

  // Sort
  result.sort((a, b) => {
    switch (sortBy.value) {
      case 'salary':
        return parseInt(b.salary.split(' - ')[0]) - parseInt(a.salary.split(' - ')[0])
      case 'growth':
        return parseInt(b.growth) - parseInt(a.growth)
      case 'jobs':
        return b.jobCount - a.jobCount
      case 'demand':
      default:
        return demandOrder[a.demand] - demandOrder[b.demand]
    }
  })

  return result
})

const selectCareer = (career) => {
  selectedCareer.value = selectedCareer.value?.id === career.id ? null : career
}

const getDemandColor = (demand) => {
  const colors = {
    'High': '#dc2626',
    'Medium-High': '#f59e0b',
    'Growing': '#10b981'
  }
  return colors[demand] || '#64748b'
}
</script>

<template>
  <div class="career-paths">
    <div class="page-header">
      <h1><i class="fas fa-briefcase"></i> Career Paths Explorer</h1>
      <p>Discover high-demand career opportunities in Rwanda</p>
    </div>

    <!-- Filters & Search -->
    <div class="filters-section">
      <div class="search-box">
        <i class="fas fa-search"></i>
        <input 
          v-model="searchQuery" 
          type="text" 
          placeholder="Search careers..."
        >
      </div>

      <div class="filter-controls">
        <div class="filter-group">
          <label><i class="fas fa-filter"></i> Demand Level:</label>
          <select v-model="filterDemand">
            <option value="all">All Levels</option>
            <option value="High">High Demand</option>
            <option value="Medium-High">Medium-High</option>
            <option value="Growing">Growing</option>
          </select>
        </div>

        <div class="filter-group">
          <label><i class="fas fa-sort"></i> Sort By:</label>
          <select v-model="sortBy">
            <option value="demand">Demand Level</option>
            <option value="salary">Salary Range</option>
            <option value="growth">Growth Rate</option>
            <option value="jobs">Job Openings</option>
          </select>
        </div>
      </div>

      <div class="results-count">
        <i class="fas fa-info-circle"></i>
        <span>{{ filteredAndSortedCareers.length }} career{{ filteredAndSortedCareers.length !== 1 ? 's' : '' }} found</span>
      </div>
    </div>

    <!-- Careers Grid -->
    <div class="careers-grid">
      <div 
        v-for="career in filteredAndSortedCareers"
        :key="career.id"
        class="career-card"
        :class="{ expanded: selectedCareer?.id === career.id }"
        @click="selectCareer(career)"
      >
        <div class="card-header" :style="{ borderTopColor: career.color }">
          <div class="card-icon" :style="{ backgroundColor: career.color + '20', color: career.color }">
            <i :class="career.icon"></i>
          </div>
          <div class="card-title-section">
            <h3>{{ career.name }}</h3>
            <div class="demand-badges">
              <span class="demand-badge" :style="{ backgroundColor: getDemandColor(career.demand) + '20', color: getDemandColor(career.demand) }">
                {{ career.demand }}
              </span>
              <span class="growth-badge">
                <i class="fas fa-arrow-up"></i> {{ career.growth }}
              </span>
            </div>
          </div>
        </div>

        <p class="card-description">{{ career.description }}</p>

        <div class="card-quick-stats">
          <div class="quick-stat">
            <i class="fas fa-briefcase"></i>
            <span>{{ career.jobCount }} jobs</span>
          </div>
          <div class="quick-stat">
            <i class="fas fa-dollar-sign"></i>
            <span>{{ career.salary.split(' - ')[0] }}</span>
          </div>
        </div>

        <div v-if="selectedCareer?.id === career.id" class="card-details">
          <div class="detail-section">
            <h4><i class="fas fa-tasks"></i> Career Roles</h4>
            <ul>
              <li v-for="role in career.roles" :key="role">
                <i class="fas fa-check-circle"></i> {{ role }}
              </li>
            </ul>
          </div>

          <div class="detail-section">
            <h4><i class="fas fa-star"></i> Key Skills</h4>
            <div class="skills-list">
              <span v-for="skill in career.skills" :key="skill" class="skill-tag" :style="{ borderColor: career.color, color: career.color }">
                {{ skill }}
              </span>
            </div>
          </div>

          <div class="detail-section">
            <h4><i class="fas fa-chart-bar"></i> Market Outlook</h4>
            <p>{{ career.outlook }}</p>
          </div>

          <div class="detail-section">
            <h4><i class="fas fa-money-bill"></i> Full Salary Range</h4>
            <p class="salary-info">{{ career.salary }}</p>
          </div>
        </div>

        <div class="expand-icon">
          <span :class="{ rotated: selectedCareer?.id === career.id }">
            <i class="fas fa-chevron-down"></i>
          </span>
        </div>
      </div>
    </div>

    <!-- No Results -->
    <div v-if="filteredAndSortedCareers.length === 0" class="no-results">
      <i class="fas fa-search"></i>
      <h3>No careers found</h3>
      <p>Try adjusting your search filters</p>
    </div>

    <!-- Next Steps -->
    <div class="next-steps">
      <h2><i class="fas fa-map"></i> Your Career Journey</h2>
      <div class="steps-container">
        <div class="step">
          <div class="step-icon" style="background: linear-gradient(135deg, #1d9e75, #0d3b2e);">
            <i class="fas fa-eye"></i>
          </div>
          <h4>1. Explore</h4>
          <p>Learn about different careers and their requirements</p>
        </div>
        <div class="step">
          <div class="step-icon" style="background: linear-gradient(135deg, #2563eb, #1e40af);">
            <i class="fas fa-tasks"></i>
          </div>
          <h4>2. Assess</h4>
          <p>Take our quiz to find your perfect career match</p>
        </div>
        <div class="step">
          <div class="step-icon" style="background: linear-gradient(135deg, #dc2626, #b91c1c);">
            <i class="fas fa-book"></i>
          </div>
          <h4>3. Learn</h4>
          <p>Discover required skills and subjects</p>
        </div>
        <div class="step">
          <div class="step-icon" style="background: linear-gradient(135deg, #f59e0b, #d97706);">
            <i class="fas fa-rocket"></i>
          </div>
          <h4>4. Succeed</h4>
          <p>Launch your career with confidence</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.career-paths {
  width: 100%;
}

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

.page-header i {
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

/* Filters Section */
.filters-section {
  background: white;
  padding: 2rem;
  border-radius: 12px;
  margin-bottom: 3rem;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
  display: grid;
  grid-template-columns: 1fr auto 1fr auto;
  gap: 2rem;
  align-items: end;
}

.search-box {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  background: #f7faf9;
  padding: 0.8rem 1.2rem;
  border-radius: 8px;
  border: 2px solid #e2e8f0;
  transition: all 0.3s ease;
}

.search-box:focus-within {
  border-color: #1d9e75;
  background: white;
}

.search-box i {
  color: #64748b;
}

.search-box input {
  border: none;
  background: none;
  outline: none;
  width: 100%;
  font-size: 1rem;
}

.filter-controls {
  display: flex;
  gap: 2rem;
}

.filter-group {
  display: flex;
  align-items: center;
  gap: 0.8rem;
}

.filter-group label {
  font-weight: 600;
  color: #0d3b2e;
  white-space: nowrap;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.filter-group select {
  padding: 0.6rem 1rem;
  border: 2px solid #e2e8f0;
  border-radius: 6px;
  color: #0d3b2e;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}

.filter-group select:hover,
.filter-group select:focus {
  border-color: #1d9e75;
  box-shadow: 0 0 0 3px rgba(29, 158, 117, 0.1);
}

.results-count {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #64748b;
  font-weight: 500;
  white-space: nowrap;
}

/* Careers Grid */
.careers-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 2rem;
  margin-bottom: 4rem;
}

.career-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
  border-top: 5px solid #1d9e75;
}

.career-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 35px rgba(0, 0, 0, 0.15);
}

.card-header {
  padding: 1.5rem;
  display: flex;
  gap: 1.2rem;
  border-top: 5px solid;
  background: linear-gradient(135deg, rgba(29, 158, 117, 0.02), rgba(13, 59, 46, 0.02));
}

.card-icon {
  width: 70px;
  height: 70px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.8rem;
  flex-shrink: 0;
  transition: all 0.3s ease;
}

.career-card:hover .card-icon {
  transform: scale(1.1) rotate(5deg);
}

.card-title-section {
  flex: 1;
}

.card-title-section h3 {
  color: #0d3b2e;
  margin-bottom: 0.5rem;
  font-size: 1.1rem;
}

.demand-badges {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.demand-badge,
.growth-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.3rem 0.8rem;
  border-radius: 6px;
  font-size: 0.8rem;
  font-weight: 600;
}

.growth-badge {
  background: #10b98120;
  color: #10b981;
}

.card-description {
  padding: 0 1.5rem;
  color: #64748b;
  font-size: 0.95rem;
  line-height: 1.5;
}

.card-quick-stats {
  display: flex;
  gap: 1rem;
  padding: 1rem 1.5rem;
  border-top: 1px solid #e2e8f0;
  border-bottom: 1px solid #e2e8f0;
}

.quick-stat {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #64748b;
  font-size: 0.9rem;
}

.quick-stat i {
  color: #1d9e75;
  font-weight: 600;
}

.card-details {
  padding: 1.5rem;
  background-color: #f7faf9;
  border-top: 1px solid #e2e8f0;
  animation: slideDown 0.3s ease;
}

@keyframes slideDown {
  from {
    opacity: 0;
    max-height: 0;
  }
  to {
    opacity: 1;
    max-height: 1000px;
  }
}

.detail-section {
  margin-bottom: 1.5rem;
}

.detail-section:last-child {
  margin-bottom: 0;
}

.detail-section h4 {
  color: #0d3b2e;
  margin-bottom: 0.8rem;
  font-size: 0.95rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.detail-section h4 i {
  color: #1d9e75;
}

.detail-section ul {
  list-style: none;
  padding: 0;
}

.detail-section li {
  color: #475569;
  padding: 0.4rem 0;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.detail-section li i {
  color: #1d9e75;
  font-size: 0.8rem;
}

.skills-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.skill-tag {
  background-color: white;
  border: 1.5px solid;
  padding: 0.4rem 0.8rem;
  border-radius: 6px;
  font-size: 0.85rem;
  font-weight: 500;
}

.salary-info {
  color: #1d9e75;
  font-size: 1rem;
  font-weight: 700;
  margin: 0;
}

.expand-icon {
  padding: 1rem;
  text-align: center;
  color: #1d9e75;
  font-weight: bold;
  border-top: 1px solid #e2e8f0;
  background: white;
}

.expand-icon span {
  display: inline-block;
  transition: transform 0.3s ease;
}

.expand-icon span.rotated {
  transform: rotate(180deg);
}

/* No Results -->
.no-results {
  text-align: center;
  padding: 4rem 2rem;
  background: white;
  border-radius: 12px;
  color: #64748b;
}

.no-results i {
  font-size: 3rem;
  color: #d1e8df;
  margin-bottom: 1rem;
  display: block;
}

.no-results h3 {
  color: #0d3b2e;
  margin-bottom: 0.5rem;
}

/* Next Steps */
.next-steps {
  background: white;
  padding: 3rem 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
}

.next-steps h2 {
  color: #0d3b2e;
  font-size: 2rem;
  text-align: center;
  margin-bottom: 3rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.8rem;
}

.steps-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
}

.step {
  text-align: center;
}

.step-icon {
  width: 60px;
  height: 60px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.5rem;
  margin: 0 auto 1.5rem;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.step:hover .step-icon {
  transform: scale(1.1) translateY(-5px);
}

.step h4 {
  color: #0d3b2e;
  margin-bottom: 0.5rem;
}

.step p {
  color: #64748b;
  font-size: 0.9rem;
  line-height: 1.5;
}

/* Responsive */
@media (max-width: 1024px) {
  .filters-section {
    grid-template-columns: 1fr 1fr;
  }

  .careers-grid {
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  }
}

@media (max-width: 768px) {
  .page-header h1 {
    font-size: 1.8rem;
  }

  .filters-section {
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  .filter-controls {
    flex-direction: column;
    gap: 1rem;
  }

  .careers-grid {
    grid-template-columns: 1fr;
  }

  .steps-container {
    grid-template-columns: 1fr;
  }
}
</style>