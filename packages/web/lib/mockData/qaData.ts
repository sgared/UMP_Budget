interface QAHistory {
  id: string;
  question: string;
  answer: string;
  confidence: number;
  timestamp: Date;
  category: string;
  sources: string[];
}

interface PopularQuestion {
  question: string;
  count: number;
  category: string;
}

// Mock Q&A responses for budget-related questions
export const mockQAResponses: Record<string, {
  answer: string;
  confidence: number;
  sources: string[];
  category: string;
}> = {
  "how much does indianapolis spend on police": {
    answer: "Indianapolis allocates $285 million for police operations in fiscal year 2025, which represents approximately 23% of the total city budget. This funding covers police salaries, equipment, training, and daily operations across all districts.",
    confidence: 0.95,
    sources: ["Indianapolis 2025 Budget", "Department of Public Safety Budget"],
    category: "Public Safety"
  },
  "what is the education budget for marion county": {
    answer: "Marion County's direct education funding is $42 million for administrative services, while Indianapolis Public Schools receives $198 million. Additionally, the state provides $7.2 billion for K-12 education statewide, with a significant portion allocated to Marion County schools.",
    confidence: 0.92,
    sources: ["Marion County Budget 2025", "IPS Budget Documents", "Indiana Department of Education"],
    category: "Education"
  },
  "how much money goes to parks and recreation": {
    answer: "Parks and recreation funding includes $87 million for Indianapolis city parks and $65 million for Marion County parks, totaling $152 million. This covers park maintenance, recreational programs, facility operations, and community events.",
    confidence: 0.88,
    sources: ["Indianapolis Parks Budget", "Marion County Parks Department"],
    category: "Parks & Recreation"
  },
  "compare police spending to education spending": {
    answer: "In Indianapolis, public safety (police and fire) receives $450 million compared to $256 million for education-related services. However, this comparison should consider that most K-12 education funding comes from state sources rather than local city budgets.",
    confidence: 0.85,
    sources: ["Indianapolis Budget Analysis", "State Education Funding Formula"],
    category: "Comparative Analysis"
  },
  "what percentage of budget goes to infrastructure": {
    answer: "Infrastructure spending accounts for approximately 17.5% of Indianapolis's budget ($219 million) and 16.3% of Marion County's budget ($145 million). This includes road maintenance, water/sewer systems, and transportation projects.",
    confidence: 0.90,
    sources: ["Infrastructure Investment Report", "Public Works Budget"],
    category: "Infrastructure"
  },
  "how has the budget changed over time": {
    answer: "Indianapolis's budget has grown from $1.156 billion in 2021 to $1.247 billion in 2025, representing a 7.9% increase over four years. This translates to an average annual growth rate of approximately 1.9%, which is slightly above inflation.",
    confidence: 0.93,
    sources: ["Historical Budget Documents", "City Financial Reports"],
    category: "Historical Analysis"
  },
  "what are the biggest expenses in the city budget": {
    answer: "The largest expenses in Indianapolis are: 1) Public Safety ($450M, 36%), 2) Education ($256M, 21%), 3) Infrastructure ($219M, 18%), 4) Health Services ($125M, 10%), and 5) Economic Development ($65M, 5%).",
    confidence: 0.96,
    sources: ["Indianapolis Budget Summary", "Department Allocations"],
    category: "Budget Overview"
  },
  "explain the water and sewer budget": {
    answer: "Water and sewer operations receive $74 million in the Indianapolis budget. This funding covers water treatment facilities, sewer maintenance, utility operations, and infrastructure improvements to ensure safe drinking water and proper wastewater management.",
    confidence: 0.89,
    sources: ["Utilities Budget", "Public Works Infrastructure Report"],
    category: "Infrastructure"
  }
};

// Question categories for filtering
export const questionCategories = [
  "Public Safety",
  "Education", 
  "Infrastructure",
  "Health Services",
  "Parks & Recreation",
  "Economic Development",
  "Administration",
  "Judicial",
  "Budget Overview",
  "Historical Analysis",
  "Comparative Analysis"
];

// Popular questions based on mock user analytics
export const popularQuestions: PopularQuestion[] = [
  {
    question: "How much does Indianapolis spend on police?",
    count: 156,
    category: "Public Safety"
  },
  {
    question: "What is the total education budget?",
    count: 142,
    category: "Education"
  },
  {
    question: "How much money goes to road maintenance?",
    count: 127,
    category: "Infrastructure"
  },
  {
    question: "Compare spending between departments",
    count: 118,
    category: "Comparative Analysis"
  },
  {
    question: "What percentage goes to parks?",
    count: 95,
    category: "Parks & Recreation"
  },
  {
    question: "How has the budget changed over the years?",
    count: 87,
    category: "Historical Analysis"
  },
  {
    question: "What are the emergency services costs?",
    count: 76,
    category: "Public Safety"
  },
  {
    question: "Explain the health department budget",
    count: 69,
    category: "Health Services"
  }
];

// Mock Q&A history for demonstration
export const mockQAHistory: QAHistory[] = [
  {
    id: "qa_001",
    question: "How much does Indianapolis spend on police?",
    answer: mockQAResponses["how much does indianapolis spend on police"].answer,
    confidence: mockQAResponses["how much does indianapolis spend on police"].confidence,
    timestamp: new Date("2025-12-10T09:30:00"),
    category: "Public Safety",
    sources: mockQAResponses["how much does indianapolis spend on police"].sources
  },
  {
    id: "qa_002",
    question: "What is the education budget for Marion County?",
    answer: mockQAResponses["what is the education budget for marion county"].answer,
    confidence: mockQAResponses["what is the education budget for marion county"].confidence,
    timestamp: new Date("2025-12-10T08:45:00"),
    category: "Education",
    sources: mockQAResponses["what is the education budget for marion county"].sources
  },
  {
    id: "qa_003",
    question: "Compare police spending to education spending",
    answer: mockQAResponses["compare police spending to education spending"].answer,
    confidence: mockQAResponses["compare police spending to education spending"].confidence,
    timestamp: new Date("2025-12-10T07:20:00"),
    category: "Comparative Analysis", 
    sources: mockQAResponses["compare police spending to education spending"].sources
  },
  {
    id: "qa_004",
    question: "How has the budget changed over time?",
    answer: mockQAResponses["how has the budget changed over time"].answer,
    confidence: mockQAResponses["how has the budget changed over time"].confidence,
    timestamp: new Date("2025-12-09T16:15:00"),
    category: "Historical Analysis",
    sources: mockQAResponses["how has the budget changed over time"].sources
  },
  {
    id: "qa_005",
    question: "What percentage of budget goes to infrastructure?",
    answer: mockQAResponses["what percentage of budget goes to infrastructure"].answer,
    confidence: mockQAResponses["what percentage of budget goes to infrastructure"].confidence,
    timestamp: new Date("2025-12-09T14:30:00"),
    category: "Infrastructure",
    sources: mockQAResponses["what percentage of budget goes to infrastructure"].sources
  }
];

// Suggested follow-up questions based on context
export const followUpSuggestions: Record<string, string[]> = {
  "Public Safety": [
    "How does police spending compare to other cities?",
    "What specific programs are funded by public safety budget?",
    "Has crime rate improved with increased police funding?"
  ],
  "Education": [
    "How does per-student funding compare regionally?",
    "What programs receive the most education funding?",
    "How do test scores correlate with education spending?"
  ],
  "Infrastructure": [
    "What major infrastructure projects are planned?",
    "How is infrastructure funding prioritized?",
    "What is the condition of city infrastructure?"
  ],
  "Health Services": [
    "What health programs receive the most funding?",
    "How does public health spending impact community health?",
    "What mental health services are funded?"
  ]
};

// AI confidence level explanations
export const confidenceExplanations = {
  high: "Based on direct budget documents and official sources",
  medium: "Derived from multiple sources with some interpretation required",
  low: "Estimated based on available data with some uncertainty"
};

// Mock real-time analytics
export const qaAnalytics = {
  totalQuestions: 1847,
  averageConfidence: 0.91,
  topCategories: [
    { name: "Public Safety", percentage: 28 },
    { name: "Education", percentage: 22 },
    { name: "Infrastructure", percentage: 18 },
    { name: "Budget Overview", percentage: 15 },
    { name: "Other", percentage: 17 }
  ],
  responseTime: {
    average: 2.3,
    median: 1.8,
    p95: 4.2
  },
  userSatisfaction: 4.2
};