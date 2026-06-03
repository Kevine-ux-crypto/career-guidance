<script setup>
import { ref, computed } from 'vue'

const searchQuery = ref('')
const selectedCountry = ref('all')
const selectedCareer = ref('all')
const selectedLevel = ref('all')
const selectedJobType = ref('all')
const sortBy = ref('latest')
const expandedJob = ref(null)
const savedJobs = ref([])

const jobs = [
  // Rwanda IT Jobs
  {
    id: 1,
    title: 'Senior Software Engineer',
    company: 'Andela Rwanda',
    country: 'Rwanda',
    city: 'Kigali',
    career: 'IT',
    level: 'Senior',
    type: 'Full-time',
    icon: 'fas fa-laptop-code',
    salary: 'RWF 3,500,000 - 5,500,000',
    posted: '2 days ago',
    description: 'Lead software development projects and mentor junior developers. Building innovative solutions for African markets.',
    requirements: [
      '5+ years of software development experience',
      'Proficiency in Python, JavaScript, or Java',
      'Experience with cloud platforms (AWS/GCP)',
      'Strong problem-solving skills',
      'Team leadership experience'
    ],
    responsibilities: [
      'Design and develop scalable software solutions',
      'Mentor junior developers',
      'Lead code reviews and technical discussions',
      'Collaborate with product and design teams',
      'Contribute to architecture decisions'
    ],
    benefits: [
      'Competitive salary',
      'Health insurance',
      '25 days annual leave',
      'Remote work options',
      'Professional development budget'
    ],
    applicationUrl: 'https://careers.andela.com',
    company_logo: '🏢'
  },
  {
    id: 2,
    title: 'Data Analyst',
    company: 'Tech Solutions Rwanda',
    country: 'Rwanda',
    city: 'Kigali',
    career: 'IT',
    level: 'Mid-level',
    type: 'Full-time',
    icon: 'fas fa-chart-bar',
    salary: 'RWF 2,200,000 - 3,200,000',
    posted: '1 week ago',
    description: 'Analyze data patterns and create actionable insights for business decisions. Use advanced analytics tools and databases.',
    requirements: [
      '3+ years of data analysis experience',
      'Proficiency in SQL and Python/R',
      'Experience with Tableau or Power BI',
      'Statistical knowledge',
      'Excel expertise'
    ],
    responsibilities: [
      'Collect and process large datasets',
      'Create dashboards and reports',
      'Identify data trends and patterns',
      'Present findings to stakeholders',
      'Optimize data collection processes'
    ],
    benefits: [
      'Performance bonuses',
      'Training opportunities',
      'Flexible hours',
      'Gym membership',
      'Team outings'
    ],
    applicationUrl: 'https://techsolutions.rw/careers',
    company_logo: '📊'
  },
  // Uganda Finance Jobs
  {
    id: 3,
    title: 'Financial Analyst',
    company: 'Equity Bank Uganda',
    country: 'Uganda',
    city: 'Kampala',
    career: 'Finance',
    level: 'Mid-level',
    type: 'Full-time',
    icon: 'fas fa-money-bill-wave',
    salary: 'UGX 4,500,000 - 6,500,000',
    posted: '3 days ago',
    description: 'Analyze financial statements, prepare reports, and provide recommendations for investment decisions.',
    requirements: [
      '3+ years in financial analysis',
      'CFA Level 1 or pursuing',
      'Advanced Excel skills',
      'Knowledge of financial modeling',
      'Strong analytical abilities'
    ],
    responsibilities: [
      'Prepare financial forecasts',
      'Analyze investment opportunities',
      'Monitor market trends',
      'Create financial reports',
      'Support executive decision-making'
    ],
    benefits: [
      'Competitive salary',
      'CFA exam sponsorship',
      'Pension scheme',
      'Health insurance family',
      '20 days leave'
    ],
    applicationUrl: 'https://equitybank.ug/careers',
    company_logo: '🏦'
  },
  {
    id: 4,
    title: 'Investment Manager',
    company: 'African Investment Group',
    country: 'Uganda',
    city: 'Kampala',
    career: 'Finance',
    level: 'Senior',
    type: 'Full-time',
    icon: 'fas fa-chart-line',
    salary: 'UGX 8,000,000 - 12,000,000',
    posted: '1 week ago',
    description: 'Manage investment portfolios and develop investment strategies for high-net-worth clients.',
    requirements: [
      '7+ years investment experience',
      'MBA or CFA Level 3',
      'Portfolio management expertise',
      'Risk management knowledge',
      'Client relationship skills'
    ],
    responsibilities: [
      'Manage client portfolios',
      'Develop investment strategies',
      'Monitor market conditions',
      'Client communication',
      'Team management'
    ],
    benefits: [
      'High performance bonus',
      'Equity participation',
      'Executive benefits',
      'Unlimited learning budget',
      'Executive coach'
    ],
    applicationUrl: 'https://africainvestmentgroup.com/careers',
    company_logo: '💼'
  },
  // Kenya Healthcare Jobs
  {
    id: 5,
    title: 'Registered Nurse',
    company: 'Nairobi Medical Center',
    country: 'Kenya',
    city: 'Nairobi',
    career: 'Healthcare',
    level: 'Mid-level',
    type: 'Full-time',
    icon: 'fas fa-stethoscope',
    salary: 'KES 450,000 - 650,000',
    posted: '2 days ago',
    description: 'Provide direct patient care, administer medications, and coordinate with medical team in a modern healthcare facility.',
    requirements: [
      'Valid nursing license',
      '2+ years clinical experience',
      'BScN or equivalent',
      'CPR/BLS certification',
      'Strong patient care skills'
    ],
    responsibilities: [
      'Patient assessment and care',
      'Medication administration',
      'Patient monitoring',
      'Documentation',
      'Team collaboration'
    ],
    benefits: [
      'Competitive salary',
      'Shifts allowance',
      'Health insurance',
      'Professional development',
      '21 days leave'
    ],
    applicationUrl: 'https://nairobimedical.co.ke/careers',
    company_logo: '🏥'
  },
  {
    id: 6,
    title: 'Pharmacist',
    company: 'Kenya Pharmaceutical Solutions',
    country: 'Kenya',
    city: 'Nairobi',
    career: 'Healthcare',
    level: 'Senior',
    type: 'Full-time',
    icon: 'fas fa-capsules',
    salary: 'KES 750,000 - 1,200,000',
    posted: '5 days ago',
    description: 'Manage pharmacy operations, ensure medication safety, and provide pharmaceutical advice to healthcare providers.',
    requirements: [
      'B.Pharm degree',
      'Registration with Pharmacy Board',
      '4+ years experience',
      'Knowledge of pharmacy software',
      'Leadership skills'
    ],
    responsibilities: [
      'Pharmacy management',
      'Medication review',
      'Staff supervision',
      'Drug supply management',
      'Quality assurance'
    ],
    benefits: [
      'Excellent salary',
      'Professional allowance',
      'Health and family insurance',
      'Pension scheme',
      '25 days leave'
    ],
    applicationUrl: 'https://kpharma.co.ke/careers',
    company_logo: '💊'
  },
  // South Africa Engineering Jobs
  {
    id: 7,
    title: 'Civil Engineer',
    company: 'ARUP Southern Africa',
    country: 'South Africa',
    city: 'Johannesburg',
    career: 'Engineering',
    level: 'Mid-level',
    type: 'Full-time',
    icon: 'fas fa-hammer',
    salary: 'ZAR 650,000 - 950,000',
    posted: '4 days ago',
    description: 'Design and oversee infrastructure projects including roads, bridges, and water systems.',
    requirements: [
      'B.Eng Civil Engineering',
      'ECSA registration (PrEng)',
      '5+ years experience',
      'CAD proficiency',
      'Project management skills'
    ],
    responsibilities: [
      'Project design and planning',
      'Site supervision',
      'Quality control',
      'Budget management',
      'Stakeholder communication'
    ],
    benefits: [
      'Competitive salary',
      'Bonus scheme',
      'Health insurance',
      'Professional development',
      '20 days leave'
    ],
    applicationUrl: 'https://arup.com/careers',
    company_logo: '🏗️'
  },
  {
    id: 8,
    title: 'Electrical Engineer',
    company: 'Eskom Contracts Division',
    country: 'South Africa',
    city: 'Cape Town',
    career: 'Engineering',
    level: 'Senior',
    type: 'Full-time',
    icon: 'fas fa-bolt',
    salary: 'ZAR 1,200,000 - 1,800,000',
    posted: '1 week ago',
    description: 'Lead electrical engineering projects for power generation and distribution infrastructure.',
    requirements: [
      'B.Eng Electrical Engineering',
      'PrEng registration',
      '8+ years experience',
      'High voltage expertise',
      'Project leadership'
    ],
    responsibilities: [
      'Technical leadership',
      'Project management',
      'Design and specifications',
      'Team mentoring',
      'Quality assurance'
    ],
    benefits: [
      'Executive salary',
      'Performance bonus',
      'Comprehensive insurance',
      'Pension scheme',
      'Unlimited leave'
    ],
    applicationUrl: 'https://eskom.co.za/careers',
    company_logo: '⚡'
  },
  // Global Remote Jobs
  {
    id: 9,
    title: 'Remote Business Development Manager',
    company: 'TechStartup Global',
    country: 'Global',
    city: 'Remote',
    career: 'Business',
    level: 'Mid-level',
    type: 'Remote',
    icon: 'fas fa-globe',
    salary: 'USD 2,500 - 4,500/month',
    posted: '3 days ago',
    description: 'Develop business partnerships and drive growth across African markets. 100% remote position.',
    requirements: [
      '4+ years business development',
      'African market knowledge',
      'Sales experience',
      'Communication skills',
      'Self-motivated'
    ],
    responsibilities: [
      'Identify market opportunities',
      'Build partnerships',
      'Develop growth strategy',
      'Client management',
      'Reporting and analysis'
    ],
    benefits: [
      'Competitive USD salary',
      'Home office setup',
      'Health insurance',
      'Flexible hours',
      '30 days leave'
    ],
    applicationUrl: 'https://techstartupglobal.com/careers',
    company_logo: '🌐'
  },
  {
    id: 10,
    title: 'Online Content Writer/Educator',
    company: 'Global Learning Platform',
    country: 'Global',
    city: 'Remote',
    career: 'Education',
    level: 'Mid-level',
    type: 'Freelance',
    icon: 'fas fa-pen-fancy',
    salary: 'USD 500 - 2,000/project',
    posted: '1 week ago',
    description: 'Create educational content and online courses for professionals across Africa.',
    requirements: [
      '3+ years writing/teaching',
      'Subject matter expertise',
      'Online course experience',
      'Editing skills',
      'Passion for education'
    ],
    responsibilities: [
      'Write course content',
      'Create video scripts',
      'Design assessments',
      'Student interaction',
      'Content updates'
    ],
    benefits: [
      'Flexible schedule',
      'Remote work',
      'Competitive rates',
      'Portfolio building',
      'Global exposure'
    ],
    applicationUrl: 'https://globallearning.com/careers',
    company_logo: '📚'
  }
]

const countries = ['all', 'Rwanda', 'Uganda', 'Kenya', 'South Africa', 'Global']
const careers = ['all', 'IT', 'Finance', 'Healthcare', 'Engineering', 'Education', 'Business', 'Agriculture', 'Tourism']
const levels = ['all', 'Entry-level', 'Mid-level', 'Senior']
const jobTypes = ['all', 'Full-time', 'Part-time', 'Remote', 'Freelance', 'Contract']

const filteredJobs = computed(() => {
  let result = [...jobs]

  // Search filter
  if (searchQuery.value) {
    result = result.filter(job =>
      job.title.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      job.company.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      job.description.toLowerCase().includes(searchQuery.value.toLowerCase())
    )
  }

  // Country filter
  if (selectedCountry.value !== 'all') {
    result = result.filter(job => job.country === selectedCountry.value)
  }

  // Career filter
  if (selectedCareer.value !== 'all') {
    result = result.filter(job => job.career === selectedCareer.value)
  }

  // Level filter
  if (selectedLevel.value !== 'all') {
    result = result.filter(job => job.level === selectedLevel.value)
  }

  // Job type filter
  if (selectedJobType.value !== 'all') {
    result = result.filter(job => job.type === selectedJobType.value)
  }

  // Sort
  if (sortBy.value === 'salary') {
    result.sort((a, b) => parseInt(b.salary) - parseInt(a.salary))
  } else if (sortBy.value === 'latest') {
    // Keep latest first (already in order)
  }

  return result
})

const toggleJob = (jobId) => {
  expandedJob.value = expandedJob.value === jobId ? null : jobId
}

const toggleSave = (jobId) => {
  const index = savedJobs.value.indexOf(jobId)
  if (index > -1) {
    savedJobs.value.splice(index, 1)
  } else {
    savedJobs.value.push(jobId)
  }
}

const isSaved = (jobId) => {
  return savedJobs.value.includes(jobId)
}
</script>

<template>
  <div class="jobs-container">
    <!-- Header -->
    <div class="page-header">
      <h1><i class="fas fa-briefcase"></i> Jobs & Opportunities Finder</h1>
      <p>Discover career opportunities across Africa and globally - Updated daily</p>
    </div>

    <!-- Filters Section -->
    <div class="filters-section">
      <div class="search-bar">
        <i class="fas fa-search"></i>
        <input v-model="searchQuery" type="text" placeholder="Search jobs by title, company, or keywords...">
      </div>

      <div class="filter-controls">
        <div class="filter-group">
          <label><i class="fas fa-globe"></i> Country/Region:</label>
          <select v-model="selectedCountry">
            <option v-for="country in countries" :key="country" :value="country">
              {{ country === 'all' ? 'All Countries' : country }}
            </option>
          </select>
        </div>

        <div class="filter-group">
          <label><i class="fas fa-briefcase"></i> Career Path:</label>
          <select v-model="selectedCareer">
            <option v-for="career in careers" :key="career" :value="career">
              {{ career === 'all' ? 'All Careers' : career }}
            </option>
          </select>
        </div>

        <div class="filter-group">
          <label><i class="fas fa-level-up-alt"></i> Experience Level:</label>
          <select v-model="selectedLevel">
            <option v-for="level in levels" :key="level" :value="level">
              {{ level === 'all' ? 'All Levels' : level }}
            </option>
          </select>
        </div>

        <div class="filter-group">
          <label><i class="fas fa-clock"></i> Job Type:</label>
          <select v-model="selectedJobType">
            <option v-for="type in jobTypes" :key="type" :value="type">
              {{ type === 'all' ? 'All Types' : type }}
            </option>
          </select>
        </div>

        <div class="filter-group">
          <label><i class="fas fa-sort"></i> Sort By:</label>
          <select v-model="sortBy">
            <option value="latest">Latest Posted</option>
            <option value="salary">Highest Salary</option>
          </select>
        </div>
      </div>

      <div class="results-info">
        <i class="fas fa-info-circle"></i>
        <span>{{ filteredJobs.length }} job{{ filteredJobs.length !== 1 ? 's' : '' }} found</span>
        <span class="saved-count" v-if="savedJobs.length > 0">
          <i class="fas fa-bookmark"></i> {{ savedJobs.length }} saved
        </span>
      </div>
    </div>

    <!-- Jobs List -->
    <div class="jobs-list">
      <div
        v-for="job in filteredJobs"
        :key="job.id"
        class="job-card"
        :class="{ expanded: expandedJob === job.id }"
      >
        <!-- Job Header -->
        <div class="job-header" @click="toggleJob(job.id)">
          <div class="job-icon" :style="{ backgroundColor: '#1d9e7520' }">
            <i :class="job.icon"></i>
          </div>

          <div class="job-title-section">
            <h3>{{ job.title }}</h3>
            <div class="job-company">
              <span class="company-name">{{ job.company }}</span>
              <span class="job-meta-tags">
                <span class="location"><i class="fas fa-map-pin"></i> {{ job.city }}, {{ job.country }}</span>
                <span class="level-badge" :style="{ backgroundColor: job.level === 'Senior' ? '#dc262620' : job.level === 'Mid-level' ? '#f59e0b20' : '#10b98120' }">
                  {{ job.level }}
                </span>
                <span class="type-badge">
                  <i class="fas fa-hourglass-half"></i> {{ job.type }}
                </span>
              </span>
            </div>
          </div>

          <div class="job-salary">
            <div class="salary-amount">{{ job.salary }}</div>
            <div class="posted-time">{{ job.posted }}</div>
          </div>

          <button
            class="save-btn"
            :class="{ saved: isSaved(job.id) }"
            @click.stop="toggleSave(job.id)"
            :title="isSaved(job.id) ? 'Unsave job' : 'Save job'"
          >
            <i :class="isSaved(job.id) ? 'fas fa-bookmark' : 'far fa-bookmark'"></i>
          </button>
        </div>

        <!-- Job Description Preview -->
        <div class="job-preview">
          <p>{{ job.description }}</p>
        </div>

        <!-- Expanded Details -->
        <div v-if="expandedJob === job.id" class="job-details">
          <!-- Requirements -->
          <div class="detail-section">
            <h4><i class="fas fa-check-circle"></i> Requirements</h4>
            <ul>
              <li v-for="req in job.requirements" :key="req">{{ req }}</li>
            </ul>
          </div>

          <!-- Responsibilities -->
          <div class="detail-section">
            <h4><i class="fas fa-tasks"></i> Responsibilities</h4>
            <ul>
              <li v-for="resp in job.responsibilities" :key="resp">{{ resp }}</li>
            </ul>
          </div>

          <!-- Benefits -->
          <div class="detail-section">
            <h4><i class="fas fa-gift"></i> Benefits</h4>
            <div class="benefits-list">
              <span v-for="benefit in job.benefits" :key="benefit" class="benefit-tag">
                <i class="fas fa-star"></i> {{ benefit }}
              </span>
            </div>
          </div>

          <!-- Company & Application -->
          <div class="application-section">
            <div class="company-info">
              <h4><i class="fas fa-building"></i> About This Position</h4>
              <div class="info-grid">
                <div class="info-item">
                  <strong>Experience Level:</strong> {{ job.level }}
                </div>
                <div class="info-item">
                  <strong>Job Type:</strong> {{ job.type }}
                </div>
                <div class="info-item">
                  <strong>Location:</strong> {{ job.city }}, {{ job.country }}
                </div>
                <div class="info-item">
                  <strong>Salary:</strong> {{ job.salary }}
                </div>
              </div>
            </div>

            <div class="action-buttons">
              <button class="btn-apply" @click="window.open(job.applicationUrl, '_blank')">
                <i class="fas fa-external-link-alt"></i> Apply Now
              </button>
              <button class="btn-share">
                <i class="fas fa-share-alt"></i> Share
              </button>
            </div>
          </div>
        </div>

        <!-- Expand Indicator -->
        <div class="expand-indicator" @click="toggleJob(job.id)">
          <i class="fas fa-chevron-down" :class="{ rotated: expandedJob === job.id }"></i>
        </div>
      </div>
    </div>

    <!-- No Results -->
    <div v-if="filteredJobs.length === 0" class="no-results">
      <i class="fas fa-briefcase"></i>
      <h3>No jobs found</h3>
      <p>Try adjusting your search filters to find more opportunities</p>
    </div>

    <!-- Job Search Tips -->
    <div class="tips-section">
      <h2><i class="fas fa-lightbulb"></i> Job Search Tips</h2>
      <div class="tips-grid">
        <div class="tip-card">
          <div class="tip-icon">
            <i class="fas fa-file-alt"></i>
          </div>
          <h4>Optimize Your Resume</h4>
          <p>Tailor your resume to each job description, highlighting relevant skills and experience.</p>
        </div>
        <div class="tip-card">
          <div class="tip-icon">
            <i class="fas fa-network-wired"></i>
          </div>
          <h4>Network Actively</h4>
          <p>Connect with professionals in your field on LinkedIn and attend industry events.</p>
        </div>
        <div class="tip-card">
          <div class="tip-icon">
            <i class="fas fa-graduation-cap"></i>
          </div>
          <h4>Continuous Learning</h4>
          <p>Develop skills required for your target role through online courses and certifications.</p>
        </div>
        <div class="tip-card">
          <div class="tip-icon">
            <i class="fas fa-briefcase"></i>
          </div>
          <h4>Interview Preparation</h4>
          <p>Research companies thoroughly and practice common interview questions.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.jobs-container {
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

/* Filters Section */
.filters-section {
  background: white;
  padding: 2rem;
  border-radius: 12px;
  margin-bottom: 3rem;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
}

.search-bar {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  background: #f7faf9;
  padding: 1rem 1.2rem;
  border-radius: 8px;
  border: 2px solid #e2e8f0;
  margin-bottom: 2rem;
}

.search-bar:focus-within {
  border-color: #1d9e75;
  background: white;
}

.search-bar input {
  border: none;
  background: none;
  outline: none;
  flex: 1;
  font-size: 1rem;
}

.filter-controls {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 1.5rem;
  margin-bottom: 1.5rem;
}

.filter-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.filter-group label {
  font-weight: 600;
  color: #0d3b2e;
  font-size: 0.9rem;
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
}

.filter-group select:focus {
  border-color: #1d9e75;
  box-shadow: 0 0 0 3px rgba(29, 158, 117, 0.1);
}

.results-info {
  display: flex;
  align-items: center;
  gap: 1rem;
  color: #64748b;
  font-weight: 500;
  flex-wrap: wrap;
}

.saved-count {
  background: #1d9e7520;
  color: #1d9e75;
  padding: 0.4rem 0.8rem;
  border-radius: 6px;
  display: flex;
  align-items: center;
  gap: 0.4rem;
}

/* Jobs List */
.jobs-list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  margin-bottom: 4rem;
}

.job-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
  border-left: 5px solid #1d9e75;
  transition: all 0.3s ease;
}

.job-card:hover {
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.12);
  transform: translateY(-2px);
}

.job-header {
  padding: 1.5rem;
  display: flex;
  gap: 1.5rem;
  align-items: flex-start;
  cursor: pointer;
}

.job-icon {
  width: 70px;
  height: 70px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  color: #1d9e75;
  flex-shrink: 0;
}

.job-title-section {
  flex: 1;
}

.job-title-section h3 {
  color: #0d3b2e;
  margin: 0 0 0.8rem 0;
  font-size: 1.2rem;
  line-height: 1.3;
}

.job-company {
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
}

.company-name {
  color: #475569;
  font-weight: 600;
}

.job-meta-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
  align-items: center;
}

.location {
  color: #64748b;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  gap: 0.3rem;
}

.level-badge,
.type-badge {
  padding: 0.3rem 0.8rem;
  border-radius: 6px;
  font-size: 0.8rem;
  font-weight: 600;
}

.level-badge {
  color: #dc2626;
}

.type-badge {
  background: #f0f9f7;
  color: #1d9e75;
  display: flex;
  align-items: center;
  gap: 0.3rem;
}

.job-salary {
  text-align: right;
}

.salary-amount {
  color: #1d9e75;
  font-size: 1.2rem;
  font-weight: 700;
}

.posted-time {
  color: #94a3b8;
  font-size: 0.85rem;
}

.save-btn {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 1.5rem;
  color: #cbd5e1;
  transition: all 0.3s ease;
  padding: 0.5rem;
}

.save-btn:hover {
  color: #f59e0b;
  transform: scale(1.2);
}

.save-btn.saved {
  color: #f59e0b;
}

.job-preview {
  padding: 0 1.5rem 1rem;
  border-top: 1px solid #e2e8f0;
  padding-top: 1rem;
}

.job-preview p {
  color: #64748b;
  margin: 0;
  line-height: 1.6;
}

.job-details {
  padding: 1.5rem;
  background: #f7faf9;
  border-top: 1px solid #e2e8f0;
  animation: slideDown 0.3s ease;
}

@keyframes slideDown {
  from { opacity: 0; }
  to { opacity: 1; }
}

.detail-section {
  margin-bottom: 2rem;
}

.detail-section h4 {
  color: #0d3b2e;
  margin-bottom: 1rem;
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
  margin: 0;
}

.detail-section li {
  color: #475569;
  padding: 0.6rem 0;
  padding-left: 1.8rem;
  position: relative;
}

.detail-section li:before {
  content: '✓';
  position: absolute;
  left: 0;
  color: #1d9e75;
  font-weight: bold;
}

.benefits-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
}

.benefit-tag {
  background: white;
  border: 1.5px solid #1d9e75;
  color: #1d9e75;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.application-section {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  margin-top: 1.5rem;
  border: 2px solid #e2e8f0;
}

.company-info h4 {
  color: #0d3b2e;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.company-info h4 i {
  color: #1d9e75;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.info-item {
  color: #475569;
  font-size: 0.9rem;
}

.info-item strong {
  color: #0d3b2e;
}

.action-buttons {
  display: flex;
  gap: 1rem;
}

.btn-apply,
.btn-share {
  flex: 1;
  padding: 0.8rem 1.5rem;
  border: none;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.btn-apply {
  background: linear-gradient(135deg, #1d9e75, #0d3b2e);
  color: white;
}

.btn-apply:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(29, 158, 117, 0.3);
}

.btn-share {
  background: #f0f9f7;
  color: #1d9e75;
  border: 2px solid #1d9e75;
}

.btn-share:hover {
  background: #1d9e75;
  color: white;
}

.expand-indicator {
  padding: 1rem;
  text-align: center;
  color: #1d9e75;
  cursor: pointer;
}

.expand-indicator i {
  transition: transform 0.3s ease;
}

.job-card.expanded .expand-indicator i {
  transform: rotate(180deg);
}

/* No Results */
.no-results {
  text-align: center;
  padding: 4rem 2rem;
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
}

.no-results i {
  font-size: 3rem;
  color: #d1e8df;
  display: block;
  margin-bottom: 1rem;
}

.no-results h3 {
  color: #0d3b2e;
  margin-bottom: 0.5rem;
}

.no-results p {
  color: #64748b;
  margin: 0;
}

/* Tips Section */
.tips-section {
  background: white;
  padding: 3rem 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
}

.tips-section h2 {
  color: #0d3b2e;
  font-size: 2rem;
  text-align: center;
  margin-bottom: 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.8rem;
}

.tips-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 2rem;
}

.tip-card {
  text-align: center;
  padding: 2rem;
  background: #f7faf9;
  border-radius: 10px;
  transition: all 0.3s ease;
}

.tip-card:hover {
  transform: translateY(-4px);
  background: white;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
}

.tip-icon {
  font-size: 2.5rem;
  color: #1d9e75;
  margin-bottom: 1rem;
}

.tip-card h4 {
  color: #0d3b2e;
  margin-bottom: 0.8rem;
}

.tip-card p {
  color: #64748b;
  font-size: 0.95rem;
  line-height: 1.5;
  margin: 0;
}

/* Responsive */
@media (max-width: 1024px) {
  .job-header {
    flex-direction: column;
  }

  .job-salary {
    text-align: left;
  }

  .job-meta-tags {
    flex-direction: column;
    align-items: flex-start;
  }
}

@media (max-width: 768px) {
  .page-header h1 {
    font-size: 1.8rem;
  }

  .filter-controls {
    grid-template-columns: 1fr;
  }

  .job-header {
    flex-wrap: wrap;
  }

  .job-title-section {
    order: 1;
    flex-basis: 100%;
  }

  .job-icon {
    order: 0;
  }

  .save-btn {
    order: 2;
  }

  .job-salary {
    order: 3;
    flex-basis: 100%;
  }

  .action-buttons {
    flex-direction: column;
  }

  .tips-grid {
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  }
}
</style>