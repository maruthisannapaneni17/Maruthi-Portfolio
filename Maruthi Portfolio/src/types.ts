export interface ProjectImage {
  url: string;
  caption: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  tech: string[];
  features: string[];
  challenge: string;
  solution: string;
  outcome: string;
  category: 'analytics' | 'ml' | 'data-eng';
  mockData: any; // Used for interactive demo inside the project card
  images: ProjectImage[];
  primaryLanguage: string;
  framework: string;
  difficultyLevel: 'Intermediate' | 'Advanced';
}

export interface Experience {
  role: string;
  company: string;
  location?: string;
  period: string;
  highlights: string[];
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  location: string;
  percentage?: string;
  gpa?: string;
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;
  credentialUrl?: string;
  logoType: 'oracle' | 'powerbi' | 'hackerrank' | 'automation' | 'aviatrix';
}

export interface SkillCategory {
  title: string;
  skills: { name: string; level: number }[]; // Level out of 100
}

export const PROJECTS_DATA: Project[] = [
  {
    id: 'retail-sales',
    title: 'Retail Sales Analysis Dashboard',
    subtitle: 'Integrated Data Pipeline & BI Reporting',
    tech: ['Azure Data Lake', 'Azure Synapse', 'Power BI', 'SQL'],
    features: [
      'Customer Purchase Trend Identification',
      'Dynamic Revenue Visualization',
      'Interactive Product Performance Deep-dives',
      'Cloud-Native ETL Data Flow Processing'
    ],
    challenge: 'Handling heterogeneous, siloed retail data streams that lacked central modeling, leading to slow business response times and disjointed KPIs.',
    solution: 'Designed and deployed unified cloud ingestion in Azure Data Lake Gen2. Executed partition queries in Azure Synapse Serverless SQL pools and engineered interactive star-schema models delivered via Power BI.',
    outcome: 'Increased BI report query response speed by 40% and provided actionable insights identifying a 15% margin leak in seasonal product categories.',
    category: 'data-eng',
    primaryLanguage: 'SQL',
    framework: 'Power BI',
    difficultyLevel: 'Intermediate',
    mockData: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      salesValue: [12000, 19000, 15000, 24000, 22000, 30000],
      categories: [
        { name: 'Electronics', percentage: 40 },
        { name: 'Apparel', percentage: 30 },
        { name: 'Home Goods', percentage: 18 },
        { name: 'Others', percentage: 12 }
      ],
      insights: 'Sales surged 25% in June driven by electronics promotions, while apparel margins remained highly stable.'
    },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
        caption: 'Design Concept: Modern Sales & Margin Pipeline Dashboard and KPI metrics representation'
      },
      {
        url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
        caption: 'Operational Layout: Drill-down performance matrices for categories and seasonal trends'
      },
      {
        url: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=1200&q=80',
        caption: 'Reporting Layer: Power BI multi-dimensional rendering powered by Synapse SQL queries'
      }
    ]
  },
  {
    id: 'twitter-sentiment',
    title: 'Twitter Sentiment Analysis Engine',
    subtitle: 'NLP-Powered Social Sentiment Classification',
    tech: ['Python', 'NLP', 'Scikit-Learn', 'Matplotlib', 'Seaborn'],
    features: [
      'Tokenization & Dynamic Text Preprocessing',
      'Tweet Sentiment Classification (Positive, Neutral, Negative)',
      'High-Accuracy ML Text Vectorization',
      'Comprehensive Data Storytelling Visualizations'
    ],
    challenge: 'Dealing with raw, unformatted text containing hashtags, emojis, and slang, which significantly degraded traditional lexicon classification.',
    solution: 'Engineered clean preprocessing pipelines using TF-IDF tokenization, custom stopwords, and implemented optimized machine learning classifiers with hyperparameter tuning.',
    outcome: 'Achieved 87.4% test accuracy for multi-class classification and produced key brand perception insights from over 10,000 parsed tweets.',
    category: 'ml',
    primaryLanguage: 'Python',
    framework: 'Scikit-Learn',
    difficultyLevel: 'Advanced',
    mockData: {
      categories: ['Positive', 'Neutral', 'Negative'],
      percentages: [58, 25, 17],
      totalAnalyzed: 12500,
      vibeCheck: [
        { word: 'excellent', score: 92 },
        { word: 'innovative', score: 85 },
        { word: 'issue', score: -32 },
        { word: 'slow', score: -45 }
      ],
      insights: 'Brand sentiment is overwhelmingly constructive (58% positive). Word association spikes with keywords related to usability.'
    },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=1200&q=80',
        caption: 'User View: Raw feedback stream parsed into positive, negative, and neutral analytics graphs'
      },
      {
        url: 'https://images.unsplash.com/photo-1518186285589-2f7649de83e0?auto=format&fit=crop&w=1200&q=80',
        caption: 'Under the Hood: TF-IDF feature mapping and vectorization spatial coordinates visualization'
      },
      {
        url: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80',
        caption: 'Distribution Metrics: Heatmaps illustrating positive/negative word-clouds and slang frequencies'
      }
    ]
  },
  {
    id: 'student-predictor',
    title: 'Student Placement Predictor',
    subtitle: 'Machine Learning Academic & Skills Career Mapping',
    tech: ['Python', 'Machine Learning', 'Pandas', 'Numpy', 'Scikit-Learn'],
    features: [
      'Multi-Variable Career Placement Probability Forecasting',
      'Core Educational Data Preprocessing & Scaling',
      'Academic and Practical Skill Feature Engineering',
      'Interactive Student Career Success Scoring'
    ],
    challenge: 'Predicting career outcomes accurately from messy historical student records with conflicting attributes and disproportionate class representation.',
    solution: 'Applied modern SMOTE class balancing and robust scaling for GPA/internship metrics. Evaluated Random Forest and Gradient Boosting algorithms with target-weight optimizations.',
    outcome: 'Delivered an analytical model with a 91% F1-score, enabling counseling departments to target support for students identified under low placement thresholds.',
    category: 'ml',
    primaryLanguage: 'Python',
    framework: 'Scikit-Learn',
    difficultyLevel: 'Intermediate',
    mockData: {
      gpaLevels: ['< 6.0', '6.0 - 7.0', '7.0 - 8.0', '8.0+'],
      placementRate: [15, 45, 82, 98],
      topFactors: [
        { factor: 'Technical Skills Grade', impact: 42 },
        { factor: 'Academic GPA', impact: 35 },
        { factor: 'Internship Completed', impact: 15 },
        { factor: 'Soft Skill Certs', impact: 8 }
      ],
      insights: 'A CGPA of above 7.0 coupled with at least one core internship raises baseline student placement probability to 82%.'
    },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1200&q=80',
        caption: 'Placement UI Portal: Live student counseling interactive parameter scoring console'
      },
      {
        url: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
        caption: 'Model Output Evaluation: Validation metrics reporting SMOTE balanced outcomes and variable correlation indicators'
      },
      {
        url: 'https://images.unsplash.com/photo-1507537297725-24a1c029d3ca?auto=format&fit=crop&w=1200&q=80',
        caption: 'Engineering Steps: Academic record data preprocessing clustering and feature relevance matrices'
      }
    ]
  },
  {
    id: 'student-tracker',
    title: 'Student Performance Tracker',
    subtitle: 'Predictive Academic Tracking & Insights System',
    tech: ['Python', 'Machine Learning', 'SQL', 'FastAPI', 'Pandas'],
    features: [
      'Interactive Performance Trajectory Forecasting',
      'Real-time Grade and Study Hours Correlation Analysis',
      'AI-Driven Personalized Study Recommendations',
      'Unified Student Performance Analytics Dashboard'
    ],
    challenge: 'Identifying leading risk factors for academic underperformance early enough to deploy meaningful educational interventions.',
    solution: 'Designed and trained supervised machine learning regressors to forecast end-of-semester CGPA. Integrated active study hour trackers with regression models to simulate academic trajectories.',
    outcome: 'Enabled early precision intervention with a 93% correlation accuracy rating, helping identify at-risk outcomes three weeks before final examinations.',
    category: 'ml',
    primaryLanguage: 'Python',
    framework: 'FastAPI',
    difficultyLevel: 'Advanced',
    mockData: {
      studyHours: [2, 4, 6, 8, 10],
      projectedCgpa: [6.5, 7.2, 7.9, 8.6, 9.4],
      importantMetrics: [
        { name: 'Study Hours Impact', value: 48 },
        { name: 'Attendance Rate', value: 32 },
        { name: 'Prior GPA Strength', value: 20 }
      ],
      insights: 'Study hours between 6-8 per week act as a crucial tipping point, pushing estimated performance into the first-class boundary (7.5+ CGPA) for 88% of monitored subjects.'
    },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=1200&q=80',
        caption: 'Student Cohort Dashboard: Live tracking of student engagement metrics, mock exams, and project submission statuses'
      },
      {
        url: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=1200&q=80',
        caption: 'Predictive Modeling Pane: Real-time scatter visualizations displaying study duration vs graded outcome predictions'
      },
      {
        url: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80',
        caption: 'Operational Reports: Performance clustering map utilizing supervised K-Nearest Neighbors grouping'
      }
    ]
  }
];

export const EXPERIENCE_DATA: Experience[] = [
  {
    role: 'Data Analyst Intern',
    company: 'Aishwi Technologies',
    location: 'Remote / Hybrid',
    period: '2025 - Present',
    highlights: [
      'Performed structured data cleaning and extensive preprocessing on structured relational databases using Python and SQL.',
      'Analyzed customer data to isolate actionable trends and key patterns, directly supporting leadership analytical decisions.',
      'Developed and optimized live dashboard reports along with advanced Seaborn and Matplotlib visualization pipelines.',
      'Collaborated seamlessly across teams to audit dataset inconsistencies, increasing raw data integrity metrics.'
    ]
  },
  {
    role: 'Data Science Participant',
    company: 'Edunet Foundation (Shell Initiative)',
    location: 'Aids-focused Training Program',
    period: '2024',
    highlights: [
      'Completed industry-grade intensive training focusing on high-impact statistical analysis, predictive modeling, and problem-solving.',
      'Conducted extensive exploratory data analysis (EDA) and visualizations on diverse enterprise-level datasets.',
      'Designed and executed end-to-end analytical solutions leveraging custom SQL logic and optimized python scripts under senior industry mentors.'
    ]
  }
];

export const EDUCATION_DATA: Education[] = [
  {
    degree: 'B.Tech in Artificial Intelligence and Data Science',
    institution: 'Dhanalakshmi Srinivasan University',
    location: 'Trichy, Tamil Nadu',
    period: '2023 - 2027',
    gpa: '7.6 CGPA'
  },
  {
    degree: 'Higher Secondary (Class XII)',
    institution: 'Narayana Junior College',
    location: 'Nellore, Andhra Pradesh',
    period: '2021 - 2023',
    percentage: '89.7%'
  },
  {
    degree: 'Secondary School Certificate (Class X)',
    institution: 'Sri Geethanjali English Medium High School',
    location: 'Nellore, Andhra Pradesh',
    period: '2011 - 2021',
    percentage: '97.5%'
  }
];

export const CERTIFICATIONS_DATA: Certification[] = [
  {
    name: 'Oracle Cloud Infrastructure 2025 Certified Data Science Professional',
    issuer: 'Oracle University',
    year: '2025',
    logoType: 'oracle'
  },
  {
    name: 'Power BI Professional',
    issuer: 'Edureka',
    year: '2024',
    logoType: 'powerbi'
  },
  {
    name: 'Software Engineer Certification',
    issuer: 'HackerRank',
    year: '2024',
    logoType: 'hackerrank'
  },
  {
    name: 'Automation Anywhere Certified Essentials RPA Professional',
    issuer: 'Automation Anywhere',
    year: '2024',
    logoType: 'automation'
  },
  {
    name: 'Aviatrix Certified Engineer — Multi Cloud Network Associate',
    issuer: 'Aviatrix',
    year: '2023',
    logoType: 'aviatrix'
  }
];

export const SKILLS_DATA: SkillCategory[] = [
  {
    title: 'Programming & Web',
    skills: [
      { name: 'Python', level: 90 },
      { name: 'SQL', level: 85 },
      { name: 'MySQL', level: 80 },
      { name: 'HTML & CSS', level: 85 },
      { name: 'JavaScript', level: 75 }
    ]
  },
  {
    title: 'Data & Machine Learning',
    skills: [
      { name: 'Data Cleaning', level: 92 },
      { name: 'Data Analysis', level: 90 },
      { name: 'Predictive Modeling', level: 85 },
      { name: 'Regression Analysis', level: 85 },
      { name: 'Machine Learning', level: 78 }
    ]
  },
  {
    title: 'Visualization & Platforms',
    skills: [
      { name: 'Power BI', level: 88 },
      { name: 'Matplotlib & Seaborn', level: 85 },
      { name: 'Azure Data Lake', level: 80 },
      { name: 'Azure Synapse', level: 75 }
    ]
  },
  {
    title: 'Tools & DevOps',
    skills: [
      { name: 'Git & GitHub', level: 85 },
      { name: 'Excel (Advanced)', level: 82 },
      { name: 'Render', level: 75 }
    ]
  }
];

export const ACHIEVEMENTS_DATA = [
  {
    title: 'VISA Hackathon Participant',
    organization: 'Indian Institute of Technology (IIT) Madras',
    year: '2026',
    description: 'Selected to participate in the competitive VISA Hackathon at IIT Madras, developing real-time Fintech and security solutions.',
    iconType: 'hackathon'
  },
  {
    title: 'IEEE Technical Event Participant',
    organization: 'IEEE Student Branch',
    year: '2025',
    description: 'Active candidate in workshops and technical presentations on emergent Deep Learning models.',
    iconType: 'ieee'
  }
];
