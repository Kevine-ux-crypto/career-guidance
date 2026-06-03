<script setup>
import { ref, computed } from 'vue'

const searchQuery = ref('')
const selectedCountry = ref('all')
const selectedSchoolType = ref('all')
const selectedCareerPath = ref('all')
const sortBy = ref('rating')
const expandedSchool = ref(null)

const schools = [
  // Rwanda Schools
  {
    id: 1,
    name: 'University of Rwanda (UR)',
    country: 'Rwanda',
    city: 'Kigali',
    type: 'University',
    icon: 'fas fa-university',
    rating: 4.8,
    reviews: 450,
    accreditation: 'Nationally Accredited',
    careers: ['IT', 'Engineering', 'Business'],
    programs: ['BSc Computer Science', 'BSc Software Engineering', 'MBA'],
    admissionRequirements: 'High School Diploma, Entrance Exam',
    tuition: 'RWF 2,000,000 - 5,000,000/year',
    scholarships: 'Yes (50% available)',
    website: 'www.ur.ac.rw',
    phone: '+250 788 123 456',
    email: 'admissions@ur.ac.rw',
    established: 2013,
    students: 45000,
    description: 'Leading institution with strong STEM programs'
  },
  {
    id: 2,
    name: 'Kigali Institute of Science and Technology (KIST)',
    country: 'Rwanda',
    city: 'Kigali',
    type: 'University',
    icon: 'fas fa-university',
    rating: 4.7,
    reviews: 380,
    accreditation: 'Internationally Accredited',
    careers: ['IT', 'Engineering', 'Healthcare'],
    programs: ['BSc Information Technology', 'MSc Engineering', 'Diploma Programs'],
    admissionRequirements: 'High School Diploma, Interview',
    tuition: 'RWF 2,500,000 - 6,000,000/year',
    scholarships: 'Yes (Merit-based)',
    website: 'www.kist.ac.rw',
    phone: '+250 788 654 321',
    email: 'admissions@kist.ac.rw',
    established: 2002,
    students: 35000,
    description: 'Specialized in technology and innovation education'
  },
  {
    id: 3,
    name: 'Rwanda Tourism University (RTU)',
    country: 'Rwanda',
    city: 'Huye',
    type: 'University',
    icon: 'fas fa-university',
    rating: 4.6,
    reviews: 250,
    accreditation: 'Nationally Accredited',
    careers: ['Tourism', 'Business', 'Education'],
    programs: ['BSc Hospitality Management', 'Diploma Tourism Studies', 'Certificate Programs'],
    admissionRequirements: 'High School Diploma',
    tuition: 'RWF 1,500,000 - 3,500,000/year',
    scholarships: 'Yes (30% available)',
    website: 'www.rtu.ac.rw',
    phone: '+250 788 987 654',
    email: 'admissions@rtu.ac.rw',
    established: 2008,
    students: 12000,
    description: 'Premier institution for hospitality and tourism'
  },
  {
    id: 4,
    name: 'Gitwe School of Health Sciences',
    country: 'Rwanda',
    city: 'Muhanga',
    type: 'College',
    icon: 'fas fa-hospital',
    rating: 4.5,
    reviews: 320,
    accreditation: 'Nationally Accredited',
    careers: ['Healthcare', 'Education'],
    programs: ['Nursing Diploma', 'Midwifery', 'Laboratory Science'],
    admissionRequirements: 'High School Diploma, Medical exam',
    tuition: 'RWF 1,800,000 - 4,000,000/year',
    scholarships: 'Yes (Health Ministry)',
    website: 'www.gitwe-health.ac.rw',
    phone: '+250 788 111 222',
    email: 'admissions@gitwe-health.ac.rw',
    established: 1995,
    students: 8500,
    description: 'Excellence in healthcare education and training'
  },
  // Uganda Schools
  {
    id: 5,
    name: 'Makerere University',
    country: 'Uganda',
    city: 'Kampala',
    type: 'University',
    icon: 'fas fa-university',
    rating: 4.9,
    reviews: 890,
    accreditation: 'Internationally Accredited',
    careers: ['IT', 'Engineering', 'Business', 'Healthcare', 'Education'],
    programs: ['BSc Computer Science', 'BEng Engineering', 'MBA', 'Medicine'],
    admissionRequirements: 'A-Levels, Entrance Exam',
    tuition: 'UGX 3,000,000 - 20,000,000/year',
    scholarships: 'Yes (Extensive)',
    website: 'www.mak.ac.ug',
    phone: '+256 414 531 000',
    email: 'admissions@mak.ac.ug',
    established: 1922,
    students: 52000,
    description: 'East Africa\'s leading university with global reputation'
  },
  {
    id: 6,
    name: 'Kampala International University',
    country: 'Uganda',
    city: 'Kampala',
    type: 'University',
    icon: 'fas fa-university',
    rating: 4.4,
    reviews: 420,
    accreditation: 'Internationally Accredited',
    careers: ['IT', 'Business', 'Healthcare', 'Engineering'],
    programs: ['BSc Information Technology', 'Bachelor of Medicine', 'Business Administration'],
    admissionRequirements: 'High School Certificate, Interview',
    tuition: 'UGX 5,000,000 - 25,000,000/year',
    scholarships: 'Yes (Partners available)',
    website: 'www.kiu.ac.ug',
    phone: '+256 414 266 266',
    email: 'admissions@kiu.ac.ug',
    established: 1993,
    students: 28000,
    description: 'Private university with diverse programs'
  },
  // Kenya Schools
  {
    id: 7,
    name: 'University of Nairobi',
    country: 'Kenya',
    city: 'Nairobi',
    type: 'University',
    icon: 'fas fa-university',
    rating: 4.7,
    reviews: 750,
    accreditation: 'Internationally Accredited',
    careers: ['IT', 'Engineering', 'Business', 'Education'],
    programs: ['BSc Computer Science', 'BE Civil Engineering', 'MBA'],
    admissionRequirements: 'KCSE Grade C+ and above',
    tuition: 'KES 150,000 - 500,000/year',
    scholarships: 'Yes (Merit & Need)',
    website: 'www.uonbi.ac.ke',
    phone: '+254 20 318 262',
    email: 'admissions@uonbi.ac.ke',
    established: 1956,
    students: 65000,
    description: 'Kenya\'s premier university with excellent programs'
  },
  {
    id: 8,
    name: 'Strathmore University',
    country: 'Kenya',
    city: 'Nairobi',
    type: 'University',
    icon: 'fas fa-university',
    rating: 4.8,
    reviews: 520,
    accreditation: 'Internationally Accredited',
    careers: ['IT', 'Business', 'Engineering'],
    programs: ['BSc Information Technology', 'BSc Business IT', 'MBA Tech'],
    admissionRequirements: 'KCSE C+ or equivalent',
    tuition: 'KES 400,000 - 800,000/year',
    scholarships: 'Yes (Generous)',
    website: 'www.strathmore.edu',
    phone: '+254 20 436 0000',
    email: 'admissions@strathmore.edu',
    established: 1961,
    students: 12000,
    description: 'Leading tech-focused university in East Africa'
  },
  // South Africa Schools
  {
    id: 9,
    name: 'University of Cape Town (UCT)',
    country: 'South Africa',
    city: 'Cape Town',
    type: 'University',
    icon: 'fas fa-university',
    rating: 4.9,
    reviews: 1200,
    accreditation: 'Internationally Accredited',
    careers: ['IT', 'Engineering', 'Business', 'Healthcare', 'Education'],
    programs: ['BSc Computer Science', 'BEng Engineering', 'MBA', 'Medicine'],
    admissionRequirements: 'Matric + University Entrance',
    tuition: 'ZAR 100,000 - 250,000/year',
    scholarships: 'Yes (Extensive)',
    website: 'www.uct.ac.za',
    phone: '+27 21 650 9111',
    email: 'admissions@uct.ac.za',
    established: 1829,
    students: 48000,
    description: 'Africa\'s top-ranked university with global prestige'
  },
  {
    id: 10,
    name: 'WITS University (University of the Witwatersrand)',
    country: 'South Africa',
    city: 'Johannesburg',
    type: 'University',
    icon: 'fas fa-university',
    rating: 4.8,
    reviews: 980,
    accreditation: 'Internationally Accredited',
    careers: ['IT', 'Engineering', 'Business', 'Healthcare'],
    programs: ['BSc Engineering', 'BSc Computer Science', 'MBA'],
    admissionRequirements: 'Matric with 5+ credits',
    tuition: 'ZAR 120,000 - 280,000/year',
    scholarships: 'Yes (Merit-based)',
    website: 'www.wits.ac.za',
    phone: '+27 11 717 1000',
    email: 'admissions@wits.ac.za',
    established: 1922,
    students: 40000,
    description: 'Premier engineering and business institution'
  },
  // Online/International Schools
  {
    id: 11,
    name: 'Coursera Global Programs',
    country: 'Global',
    city: 'Online',
    type: 'Online',
    icon: 'fas fa-laptop',
    rating: 4.6,
    reviews: 15000,
    accreditation: 'Partner Universities Accredited',
    careers: ['IT', 'Business', 'Engineering'],
    programs: ['Google IT Support', 'Data Science', 'Project Management', 'Cloud Computing'],
    admissionRequirements: 'High school diploma or equivalent',
    tuition: 'USD 29 - 200/course',
    scholarships: 'Yes (Coursera Scholarships)',
    website: 'www.coursera.org',
    phone: '+1 800-234-0976',
    email: 'learner-help@coursera.org',
    established: 2012,
    students: 10000000,
    description: 'World\'s largest online learning platform'
  },
  {
    id: 12,
    name: 'edX Online Degrees',
    country: 'Global',
    city: 'Online',
    type: 'Online',
    icon: 'fas fa-laptop',
    rating: 4.7,
    reviews: 8500,
    accreditation: 'University Partner Accredited',
    careers: ['IT', 'Engineering', 'Business', 'Healthcare'],
    programs: ['Computer Science Degree', 'Engineering Programs', 'Data Science'],
    admissionRequirements: 'High school diploma',
    tuition: 'USD 100 - 500/course',
    scholarships: 'Yes (Financial Aid)',
    website: 'www.edx.org',
    phone: '+1 617-253-1000',
    email: 'support@edx.org',
    established: 2012,
    students: 8000000,
    description: 'Top universities online education platform'
  }
]

const countries = ['all', 'Rwanda', 'Uganda', 'Kenya', 'South Africa', 'Global']
const schoolTypes = ['all', 'University', 'College', 'Vocational', 'Online']
const careerPaths = ['all', 'IT', 'Finance', 'Healthcare', 'Engineering', 'Education', 'Business', 'Agriculture', 'Tourism']

const filteredSchools = computed(() => {
  let result = [...schools]

  // Filter by search query
  if (searchQuery.value) {
    result = result.filter(school =>
      school.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      school.city.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      school.description.toLowerCase().includes(searchQuery.value.toLowerCase())
    )
  }

  // Filter by country
  if (selectedCountry.value !== 'all') {
    result = result.filter(school => school.country === selectedCountry.value)
  }

  // Filter by school type
  if (selectedSchoolType.value !== 'all') {
    result = result.filter(school => school.type === selectedSchoolType.value)
  }

  // Filter by career path
  if (selectedCareerPath.value !== 'all') {
    result = result.filter(school => school.careers.includes(selectedCareerPath.value))
  }

  // Sort
  result.sort((a, b) => {
    if (sortBy.value === 'rating') {
      return b.rating - a.rating
    } else if (sortBy.value === 'reviews') {
      return b.reviews - a.reviews
    } else if (sortBy.value === 'established') {
      return a.established - b.established
    }
    return 0
  })

  return result
})

const toggleSchool = (schoolId) => {
  expandedSchool.value = expandedSchool.value === schoolId ? null : schoolId
}
</script>

<template>
  <div class="schools-container">
    <!-- Header -->
    <div class="page-header">
      <h1><i class="fas fa-university"></i> Schools & Universities Finder</h1>
      <p>Find educational institutions offering programs in your chosen career path - Worldwide</p>
    </div>

    <!-- Filters Section -->
    <div class="filters-section">
      <div class="filter-row">
        <div class="search-box">
          <i class="fas fa-search"></i>
          <input v-model="searchQuery" type="text" placeholder="Search schools by name or location...">
        </div>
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
          <label><i class="fas fa-building"></i> School Type:</label>
          <select v-model="selectedSchoolType">
            <option v-for="type in schoolTypes" :key="type" :value="type">
              {{ type === 'all' ? 'All Types' : type }}
            </option>
          </select>
        </div>

        <div class="filter-group">
          <label><i class="fas fa-briefcase"></i> Career Path:</label>
          <select v-model="selectedCareerPath">
            <option v-for="career in careerPaths" :key="career" :value="career">
              {{ career === 'all' ? 'All Careers' : career }}
            </option>
          </select>
        </div>

        <div class="filter-group">
          <label><i class="fas fa-sort"></i> Sort By:</label>
          <select v-model="sortBy">
            <option value="rating">Highest Rated</option>
            <option value="reviews">Most Reviews</option>
            <option value="established">Oldest First</option>
          </select>
        </div>
      </div>

      <div class="results-info">
        <i class="fas fa-info-circle"></i>
        <span>{{ filteredSchools.length }} school{{ filteredSchools.length !== 1 ? 's' : '' }} found</span>
      </div>
    </div>

    <!-- Schools Grid -->
    <div class="schools-grid">
      <div
        v-for="school in filteredSchools"
        :key="school.id"
        class="school-card"
        :class="{ expanded: expandedSchool === school.id }"
        @click="toggleSchool(school.id)"
      >
        <!-- Card Header -->
        <div class="school-header">
          <div class="school-icon" :style="{ backgroundColor: '#1d9e7520' }">
            <i :class="school.icon"></i>
          </div>
          <div class="school-title-section">
            <h3>{{ school.name }}</h3>
            <div class="school-meta">
              <span class="location"><i class="fas fa-map-pin"></i> {{ school.city }}, {{ school.country }}</span>
              <span class="type-badge">{{ school.type }}</span>
            </div>
          </div>
          <div class="rating-section">
            <div class="stars">
              <i class="fas fa-star"></i>
              <span>{{ school.rating }}/5.0</span>
            </div>
            <div class="reviews-count">{{ school.reviews }} reviews</div>
          </div>
        </div>

        <!-- Quick Info -->
        <div class="quick-info">
          <div class="info-item">
            <i class="fas fa-graduation-cap"></i>
            <span>{{ school.students.toLocaleString() }} students</span>
          </div>
          <div class="info-item">
            <i class="fas fa-calendar"></i>
            <span>Est. {{ school.established }}</span>
          </div>
          <div class="info-item">
            <i class="fas fa-certificate"></i>
            <span>{{ school.accreditation }}</span>
          </div>
        </div>

        <!-- Expanded Details -->
        <div v-if="expandedSchool === school.id" class="school-details">
          <!-- Programs Section -->
          <div class="detail-section">
            <h4><i class="fas fa-book"></i> Programs Offered</h4>
            <div class="programs-list">
              <div v-for="program in school.programs" :key="program" class="program-item">
                <i class="fas fa-graduation-cap"></i> {{ program }}
              </div>
            </div>
          </div>

          <!-- Career Paths -->
          <div class="detail-section">
            <h4><i class="fas fa-briefcase"></i> Career Paths</h4>
            <div class="careers-list">
              <span v-for="career in school.careers" :key="career" class="career-tag">
                {{ career }}
              </span>
            </div>
          </div>

          <!-- Admission & Requirements -->
          <div class="detail-section">
            <h4><i class="fas fa-clipboard"></i> Admission Requirements</h4>
            <p>{{ school.admissionRequirements }}</p>
          </div>

          <!-- Tuition & Scholarships -->
          <div class="detail-section tuition-section">
            <div class="tuition-info">
              <h4><i class="fas fa-money-bill-wave"></i> Tuition Fee</h4>
              <p class="tuition-amount">{{ school.tuition }}</p>
            </div>
            <div class="scholarship-info">
              <h4><i class="fas fa-gift"></i> Scholarships</h4>
              <p>{{ school.scholarships }}</p>
            </div>
          </div>

          <!-- Contact Information -->
          <div class="detail-section">
            <h4><i class="fas fa-phone"></i> Contact Information</h4>
            <div class="contact-details">
              <div class="contact-item">
                <strong>Website:</strong>
                <a :href="'https://' + school.website" target="_blank">{{ school.website }}</a>
              </div>
              <div class="contact-item">
                <strong>Phone:</strong>
                <a :href="'tel:' + school.phone">{{ school.phone }}</a>
              </div>
              <div class="contact-item">
                <strong>Email:</strong>
                <a :href="'mailto:' + school.email">{{ school.email }}</a>
              </div>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="action-buttons">
            <button class="btn-primary" @click.stop="window.open('https://' + school.website, '_blank')">
              <i class="fas fa-external-link-alt"></i> Visit Website
            </button>
            <button class="btn-secondary" @click.stop>
              <i class="fas fa-envelope"></i> Request Info
            </button>
          </div>
        </div>

        <!-- Expand Indicator -->
        <div class="expand-indicator">
          <i class="fas fa-chevron-down" :class="{ rotated: expandedSchool === school.id }"></i>
        </div>
      </div>
    </div>

    <!-- No Results -->
    <div v-if="filteredSchools.length === 0" class="no-results">
      <i class="fas fa-search"></i>
      <h3>No schools found</h3>
      <p>Try adjusting your search filters</p>
    </div>

    <!-- Comparison Tips -->
    <div class="tips-section">
      <h2><i class="fas fa-lightbulb"></i> School Selection Tips</h2>
      <div class="tips-grid">
        <div class="tip-card">
          <div class="tip-icon">
            <i class="fas fa-check-circle"></i>
          </div>
          <h4>Accreditation</h4>
          <p>Ensure the school is accredited by recognized bodies in your country and internationally.</p>
        </div>
        <div class="tip-card">
          <div class="tip-icon">
            <i class="fas fa-graduation-cap"></i>
          </div>
          <h4>Program Alignment</h4>
          <p>Choose programs that align with your career goals and interests.</p>
        </div>
        <div class="tip-card">
          <div class="tip-icon">
            <i class="fas fa-map-pin"></i>
          </div>
          <h4>Location</h4>
          <p>Consider location, cost of living, and accessibility for your situation.</p>
        </div>
        <div class="tip-card">
          <div class="tip-icon">
            <i class="fas fa-star"></i>
          </div>
          <h4>Rankings & Reviews</h4>
          <p>Check school ratings, alumni reviews, and career outcomes data.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.schools-container {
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

.filter-row {
  margin-bottom: 2rem;
}

.search-box {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  background: #f7faf9;
  padding: 0.8rem 1.2rem;
  border-radius: 8px;
  border: 2px solid #e2e8f0;
}

.search-box:focus-within {
  border-color: #1d9e75;
  background: white;
}

.search-box input {
  border: none;
  background: none;
  outline: none;
  flex: 1;
  font-size: 1rem;
}

.filter-controls {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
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
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.9rem;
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
  gap: 0.5rem;
  color: #64748b;
  font-weight: 500;
}

/* Schools Grid */
.schools-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 2rem;
  margin-bottom: 4rem;
}

.school-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
  cursor: pointer;
  transition: all 0.3s ease;
  border-top: 5px solid #1d9e75;
}

.school-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 35px rgba(0, 0, 0, 0.15);
}

.school-header {
  padding: 1.5rem;
  display: flex;
  gap: 1rem;
  align-items: flex-start;
}

.school-icon {
  width: 60px;
  height: 60px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.8rem;
  color: #1d9e75;
  flex-shrink: 0;
}

.school-title-section {
  flex: 1;
}

.school-title-section h3 {
  color: #0d3b2e;
  margin: 0 0 0.5rem 0;
  font-size: 1.1rem;
  line-height: 1.3;
}

.school-meta {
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

.type-badge {
  background: #1d9e7520;
  color: #1d9e75;
  padding: 0.3rem 0.8rem;
  border-radius: 6px;
  font-size: 0.8rem;
  font-weight: 600;
}

.rating-section {
  text-align: right;
}

.stars {
  display: flex;
  align-items: center;
  gap: 0.3rem;
  color: #f59e0b;
  font-weight: 600;
}

.reviews-count {
  color: #64748b;
  font-size: 0.8rem;
}

.quick-info {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  padding: 1rem;
  background: #f7faf9;
  border-top: 1px solid #e2e8f0;
  border-bottom: 1px solid #e2e8f0;
}

.info-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #64748b;
  font-size: 0.85rem;
}

.info-item i {
  color: #1d9e75;
}

.school-details {
  padding: 1.5rem;
  background: white;
  border-top: 1px solid #e2e8f0;
  animation: slideDown 0.3s ease;
}

@keyframes slideDown {
  from { opacity: 0; }
  to { opacity: 1; }
}

.detail-section {
  margin-bottom: 1.5rem;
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

.programs-list,
.careers-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
}

.program-item {
  background: #f7faf9;
  padding: 0.6rem 1rem;
  border-radius: 6px;
  color: #475569;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.program-item i {
  color: #1d9e75;
}

.career-tag {
  background: #1d9e7520;
  color: #1d9e75;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  font-size: 0.9rem;
  font-weight: 500;
}

.detail-section p {
  color: #475569;
  margin: 0;
  line-height: 1.5;
}

.tuition-section {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
}

.tuition-info,
.scholarship-info {
  background: #f7faf9;
  padding: 1rem;
  border-radius: 8px;
  border-left: 4px solid #1d9e75;
}

.tuition-amount {
  color: #1d9e75;
  font-weight: 700;
  font-size: 1.1rem !important;
  margin: 0.5rem 0 0 0 !important;
}

.contact-details {
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 0.8rem;
}

.contact-item strong {
  color: #0d3b2e;
  min-width: 70px;
}

.contact-item a {
  color: #1d9e75;
  text-decoration: none;
  word-break: break-all;
}

.contact-item a:hover {
  text-decoration: underline;
}

.action-buttons {
  display: flex;
  gap: 1rem;
  margin-top: 1.5rem;
  padding-top: 1.5rem;
  border-top: 1px solid #e2e8f0;
}

.btn-primary,
.btn-secondary {
  flex: 1;
  padding: 0.8rem;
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

.btn-primary {
  background: #1d9e75;
  color: white;
}

.btn-primary:hover {
  background: #0d3b2e;
}

.btn-secondary {
  background: #f0f9f7;
  color: #1d9e75;
  border: 2px solid #1d9e75;
}

.btn-secondary:hover {
  background: #1d9e75;
  color: white;
}

.expand-indicator {
  padding: 0.8rem;
  text-align: center;
  color: #1d9e75;
  border-top: 1px solid #e2e8f0;
}

.expand-indicator i {
  transition: transform 0.3s ease;
}

.school-card.expanded .expand-indicator i {
  transform: rotate(180deg);
}

/* No Results */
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
  display: block;
  margin-bottom: 1rem;
}

.no-results h3 {
  color: #0d3b2e;
  margin-bottom: 0.5rem;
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
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
  background: white;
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
  .schools-grid {
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  }

  .tuition-section {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .page-header h1 {
    font-size: 1.8rem;
  }

  .filter-controls {
    grid-template-columns: 1fr;
  }

  .schools-grid {
    grid-template-columns: 1fr;
  }

  .quick-info {
    grid-template-columns: 1fr;
  }

  .action-buttons {
    flex-direction: column;
  }

  .tips-grid {
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  }
}
</style>