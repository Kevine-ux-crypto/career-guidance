# Career Guidance Platform - Rwanda

A comprehensive, interactive web application built from the Career Guidance PowerPoint presentation. This platform helps young Rwandans discover suitable career paths, assess their interests through interactive quizzes, and learn about required skills and subjects.

## 🎯 Features

### 1. **Home Page**
- Inspiring hero section with call-to-action buttons
- Overview of why career guidance matters
- Feature cards highlighting key aspects of the application
- Call-to-action section encouraging users to explore

### 2. **Career Paths Explorer**
- 8 high-demand career sectors in Rwanda:
  - Information Technology (IT)
  - Finance & Banking
  - Healthcare & Wellness
  - Engineering & Construction
  - Education
  - Business & Management
  - Agriculture & Agribusiness
  - Tourism & Hospitality

- For each career, users can view:
  - Career description and demand level
  - Specific roles available
  - Key skills required
  - Salary ranges
  - Market outlook

- Interactive expandable cards for easy navigation

### 3. **Career Discovery Quiz**
- 5 comprehensive questions covering:
  - Activity preferences
  - Career motivations
  - Strongest skills
  - Work environment preferences
  - Earning potential importance

- Dynamic scoring system that calculates career matches
- Real-time progress tracking
- Results showing top 3 career matches with compatibility percentages
- Next steps guidance for career planning

### 4. **Subjects & Skills Guide**
- Detailed subject recommendations for each career path
- Subjects categorized by:
  - **Core**: Essential subjects for the career
  - **Supporting**: Important supplementary subjects
  - **Importance levels**: Essential, Important

- Universal skills section covering:
  - Digital skills (Microsoft Office, internet, coding)
  - Communication skills
  - Professional conduct
  - Entrepreneurship

- Academic success tips with practical advice

### 5. **Navigation & User Experience**
- Responsive navigation bar with logo
- Mobile-friendly hamburger menu
- Smooth page transitions
- Sticky navigation for easy access
- Professional footer with branding

## 🎨 Design Features

- **Color Scheme**: Professional greens and teals reflecting Rwanda's development theme
  - Primary: #0D3B2E, #1D9E75
  - Secondary: #F7FAF9, #E8F5F1

- **Responsive Design**: Fully responsive on mobile, tablet, and desktop
- **Modern UI**: Clean cards, smooth animations, and intuitive layouts
- **Emoji Icons**: Visual icons for career categories
- **Accessibility**: Proper semantic HTML and keyboard navigation

## 📦 Project Structure

```
my-career/
├── src/
│   ├── App.vue              # Main application layout and navigation
│   ├── main.js              # Application entry point with routing
│   └── views/
│       ├── Home.vue         # Home page
│       ├── Career path.vue  # Career paths explorer
│       ├── Quiz.vue         # Career discovery quiz
│       └── Subjects.vue     # Subjects and skills guide
├── index.html               # HTML entry point
├── package.json             # Project dependencies
├── vite.config.js           # Vite configuration
└── README.md                # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v20.19.0 or >=22.12.0)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd my-career
```

2. Install dependencies:
```bash
npm install
```

### Running the Development Server

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5174/` (or the next available port).

### Building for Production

Create a production build:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## 🛠️ Technologies Used

- **Vue 3**: Progressive JavaScript framework
- **Vue Router 4**: Client-side routing
- **Vite**: Fast build tool and dev server
- **CSS3**: Modern styling with responsive design

## 📱 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🎓 Career Paths Covered

### High-Demand Sectors:
1. **IT** - Software Development, Data Analysis, Cybersecurity
2. **Finance** - Banking, Investment, Accounting
3. **Healthcare** - Medical, Nursing, Public Health
4. **Engineering** - Civil, Mechanical, Construction
5. **Education** - Teaching, Administration, Curriculum
6. **Business** - Management, Entrepreneurship, Marketing
7. **Agriculture** - Modern farming, Agribusiness
8. **Tourism** - Hospitality, Event Management

## ✨ Key Features

✅ Interactive career exploration  
✅ Personalized career quiz with smart matching  
✅ Comprehensive subject recommendations  
✅ Salary and market outlook information  
✅ Professional soft skills guidance  
✅ Fully responsive mobile design  
✅ Fast, smooth user experience  
✅ Accessibility-friendly interface  

## 📚 Learning Resources

The application provides:
- Career role descriptions
- Required skills and subjects
- Educational pathways
- Professional development tips
- Industry outlook data for Rwanda

## 🎯 Use Cases

This platform is ideal for:
- High school students exploring career options
- Career counselors assisting students
- Young adults planning their futures
- Educational institutions providing guidance
- Government programs promoting career awareness

## 🔄 Quiz Scoring Algorithm

The quiz uses a point-based matching system:
- Each answer maps to relevant career categories
- Points accumulate based on alignment with career requirements
- Top 3 careers are displayed with match percentages
- Results are calculated from 5 key assessment dimensions

## 📄 License

This project is part of Rwanda's Career Guidance Initiative.

## 👥 Team

Built to transform Rwanda's youth into informed, confident young professionals ready for the job market.

## 🙏 Acknowledgments

- Based on the Career Guidance presentation framework
- Designed for Rwanda's growing economy and job market
- Supports national development through career awareness

---

**Your future starts today. Rwanda needs informed, confident young professionals.**
