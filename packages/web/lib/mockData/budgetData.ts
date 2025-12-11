export interface BudgetLineItem {
  id: string;
  department: string;
  category: string;
  subcategory?: string;
  amount: number;
  description: string;
  fiscalYear: number;
  quarterlyBreakdown?: {
    q1: number;
    q2: number;
    q3: number;
    q4: number;
  };
}

export interface GovernmentBudget {
  jurisdiction: string;
  level: 'federal' | 'state' | 'county' | 'city';
  fiscalYear: number;
  totalBudget: number;
  items: BudgetLineItem[];
}

// Indianapolis City Budget Mock Data
export const indianapolisBudget: GovernmentBudget = {
  jurisdiction: "Indianapolis",
  level: "city",
  fiscalYear: 2025,
  totalBudget: 1247000000, // $1.247 billion
  items: [
    {
      id: "ind_001",
      department: "Department of Public Safety",
      category: "Public Safety",
      subcategory: "Police Operations",
      amount: 285000000,
      description: "Police salaries, equipment, training, and operations",
      fiscalYear: 2025,
      quarterlyBreakdown: { q1: 71250000, q2: 71250000, q3: 71250000, q4: 71250000 }
    },
    {
      id: "ind_002",
      department: "Department of Public Safety",
      category: "Public Safety",
      subcategory: "Fire & Emergency",
      amount: 165000000,
      description: "Fire department operations, emergency medical services",
      fiscalYear: 2025,
      quarterlyBreakdown: { q1: 41250000, q2: 41250000, q3: 41250000, q4: 41250000 }
    },
    {
      id: "ind_003",
      department: "Department of Public Works",
      category: "Infrastructure",
      subcategory: "Road Maintenance",
      amount: 145000000,
      description: "Street repairs, snow removal, traffic management",
      fiscalYear: 2025,
      quarterlyBreakdown: { q1: 25000000, q2: 45000000, q3: 45000000, q4: 30000000 }
    },
    {
      id: "ind_004",
      department: "Indianapolis Public Schools",
      category: "Education",
      subcategory: "K-12 Operations",
      amount: 198000000,
      description: "School operations, teacher salaries, educational programs",
      fiscalYear: 2025,
      quarterlyBreakdown: { q1: 49500000, q2: 49500000, q3: 49500000, q4: 49500000 }
    },
    {
      id: "ind_005",
      department: "Parks & Recreation",
      category: "Parks & Recreation",
      subcategory: "Park Operations",
      amount: 87000000,
      description: "Park maintenance, recreational programs, facility operations",
      fiscalYear: 2025,
      quarterlyBreakdown: { q1: 18000000, q2: 25000000, q3: 25000000, q4: 19000000 }
    },
    {
      id: "ind_006",
      department: "Health & Hospital Corporation",
      category: "Health Services",
      subcategory: "Public Health",
      amount: 125000000,
      description: "Public health programs, hospital operations, mental health services",
      fiscalYear: 2025,
      quarterlyBreakdown: { q1: 31250000, q2: 31250000, q3: 31250000, q4: 31250000 }
    },
    {
      id: "ind_007",
      department: "Department of Metropolitan Development",
      category: "Economic Development",
      subcategory: "Business Development",
      amount: 65000000,
      description: "Economic development initiatives, business incentives",
      fiscalYear: 2025,
      quarterlyBreakdown: { q1: 15000000, q2: 18000000, q3: 18000000, q4: 14000000 }
    },
    {
      id: "ind_008",
      department: "Indianapolis Public Library",
      category: "Education",
      subcategory: "Library Services",
      amount: 58000000,
      description: "Library operations, digital services, community programs",
      fiscalYear: 2025,
      quarterlyBreakdown: { q1: 14500000, q2: 14500000, q3: 14500000, q4: 14500000 }
    },
    {
      id: "ind_009",
      department: "Department of Administration",
      category: "Administration",
      subcategory: "General Government",
      amount: 45000000,
      description: "City administration, human resources, information technology",
      fiscalYear: 2025,
      quarterlyBreakdown: { q1: 11250000, q2: 11250000, q3: 11250000, q4: 11250000 }
    },
    {
      id: "ind_010",
      department: "Department of Public Works",
      category: "Infrastructure",
      subcategory: "Water & Sewer",
      amount: 74000000,
      description: "Water treatment, sewer maintenance, utility operations",
      fiscalYear: 2025,
      quarterlyBreakdown: { q1: 18500000, q2: 18500000, q3: 18500000, q4: 18500000 }
    }
  ]
};

// Marion County Budget Mock Data
export const marionCountyBudget: GovernmentBudget = {
  jurisdiction: "Marion County",
  level: "county",
  fiscalYear: 2025,
  totalBudget: 892000000, // $892 million
  items: [
    {
      id: "mc_001",
      department: "Sheriff's Department",
      category: "Public Safety",
      subcategory: "Law Enforcement",
      amount: 185000000,
      description: "County law enforcement, jail operations, courthouse security",
      fiscalYear: 2025,
      quarterlyBreakdown: { q1: 46250000, q2: 46250000, q3: 46250000, q4: 46250000 }
    },
    {
      id: "mc_002",
      department: "Superior Court",
      category: "Judicial",
      subcategory: "Court Operations",
      amount: 125000000,
      description: "Court operations, judicial salaries, court administration",
      fiscalYear: 2025,
      quarterlyBreakdown: { q1: 31250000, q2: 31250000, q3: 31250000, q4: 31250000 }
    },
    {
      id: "mc_003",
      department: "Health Department",
      category: "Health Services",
      subcategory: "Public Health",
      amount: 95000000,
      description: "Public health programs, disease prevention, health inspections",
      fiscalYear: 2025,
      quarterlyBreakdown: { q1: 23750000, q2: 23750000, q3: 23750000, q4: 23750000 }
    },
    {
      id: "mc_004",
      department: "Highway Department",
      category: "Infrastructure",
      subcategory: "Transportation",
      amount: 145000000,
      description: "County roads, bridges, traffic signals",
      fiscalYear: 2025,
      quarterlyBreakdown: { q1: 30000000, q2: 45000000, q3: 45000000, q4: 25000000 }
    },
    {
      id: "mc_005",
      department: "Parks Department",
      category: "Parks & Recreation",
      subcategory: "County Parks",
      amount: 65000000,
      description: "County park operations, recreational facilities",
      fiscalYear: 2025,
      quarterlyBreakdown: { q1: 14000000, q2: 18000000, q3: 18000000, q4: 15000000 }
    },
    {
      id: "mc_006",
      department: "Emergency Management",
      category: "Public Safety",
      subcategory: "Emergency Services",
      amount: 45000000,
      description: "Emergency preparedness, disaster response, 911 operations",
      fiscalYear: 2025,
      quarterlyBreakdown: { q1: 11250000, q2: 11250000, q3: 11250000, q4: 11250000 }
    },
    {
      id: "mc_007",
      department: "Assessor's Office",
      category: "Administration",
      subcategory: "Property Assessment",
      amount: 35000000,
      description: "Property assessments, tax administration",
      fiscalYear: 2025,
      quarterlyBreakdown: { q1: 8750000, q2: 8750000, q3: 8750000, q4: 8750000 }
    },
    {
      id: "mc_008",
      department: "Clerk's Office",
      category: "Administration",
      subcategory: "Records & Licensing",
      amount: 42000000,
      description: "Public records, marriage licenses, election administration",
      fiscalYear: 2025,
      quarterlyBreakdown: { q1: 10500000, q2: 10500000, q3: 10500000, q4: 10500000 }
    },
    {
      id: "mc_009",
      department: "Prosecutor's Office",
      category: "Judicial",
      subcategory: "Legal Services",
      amount: 85000000,
      description: "Criminal prosecution, legal representation",
      fiscalYear: 2025,
      quarterlyBreakdown: { q1: 21250000, q2: 21250000, q3: 21250000, q4: 21250000 }
    },
    {
      id: "mc_010",
      department: "Public Defender",
      category: "Judicial",
      subcategory: "Legal Services",
      amount: 65000000,
      description: "Legal defense for indigent defendants",
      fiscalYear: 2025,
      quarterlyBreakdown: { q1: 16250000, q2: 16250000, q3: 16250000, q4: 16250000 }
    }
  ]
};

// Indiana State Budget Sample
export const indianaStateBudget: GovernmentBudget = {
  jurisdiction: "Indiana",
  level: "state",
  fiscalYear: 2025,
  totalBudget: 18500000000, // $18.5 billion
  items: [
    {
      id: "in_001",
      department: "Department of Education",
      category: "Education",
      subcategory: "K-12 Education",
      amount: 7200000000,
      description: "State funding for K-12 schools, teacher support",
      fiscalYear: 2025,
      quarterlyBreakdown: { q1: 1800000000, q2: 1800000000, q3: 1800000000, q4: 1800000000 }
    },
    {
      id: "in_002",
      department: "Indiana State Police",
      category: "Public Safety",
      subcategory: "State Law Enforcement",
      amount: 485000000,
      description: "State police operations, highway patrol, investigations",
      fiscalYear: 2025,
      quarterlyBreakdown: { q1: 121250000, q2: 121250000, q3: 121250000, q4: 121250000 }
    },
    {
      id: "in_003",
      department: "Department of Transportation",
      category: "Infrastructure",
      subcategory: "Highways & Transportation",
      amount: 2800000000,
      description: "Highway construction, maintenance, transportation projects",
      fiscalYear: 2025,
      quarterlyBreakdown: { q1: 600000000, q2: 800000000, q3: 800000000, q4: 600000000 }
    },
    {
      id: "in_004",
      department: "Family & Social Services",
      category: "Health Services",
      subcategory: "Social Services",
      amount: 3200000000,
      description: "Medicaid, welfare programs, social services",
      fiscalYear: 2025,
      quarterlyBreakdown: { q1: 800000000, q2: 800000000, q3: 800000000, q4: 800000000 }
    },
    {
      id: "in_005",
      department: "Higher Education Commission",
      category: "Education",
      subcategory: "Higher Education",
      amount: 1400000000,
      description: "State university funding, financial aid programs",
      fiscalYear: 2025,
      quarterlyBreakdown: { q1: 350000000, q2: 350000000, q3: 350000000, q4: 350000000 }
    }
  ]
};

// Historical data for trend analysis
export const historicalBudgetData = {
  indianapolis: [
    { year: 2021, totalBudget: 1156000000 },
    { year: 2022, totalBudget: 1189000000 },
    { year: 2023, totalBudget: 1203000000 },
    { year: 2024, totalBudget: 1225000000 },
    { year: 2025, totalBudget: 1247000000 }
  ],
  marionCounty: [
    { year: 2021, totalBudget: 825000000 },
    { year: 2022, totalBudget: 847000000 },
    { year: 2023, totalBudget: 865000000 },
    { year: 2024, totalBudget: 878000000 },
    { year: 2025, totalBudget: 892000000 }
  ],
  indiana: [
    { year: 2021, totalBudget: 17200000000 },
    { year: 2022, totalBudget: 17650000000 },
    { year: 2023, totalBudget: 17900000000 },
    { year: 2024, totalBudget: 18200000000 },
    { year: 2025, totalBudget: 18500000000 }
  ]
};

// Budget anomalies for AI detection demo
export const budgetAnomalies = [
  {
    id: "anom_001",
    itemId: "ind_003",
    type: "spending_spike",
    severity: "medium",
    description: "Road maintenance spending increased 35% from Q1 to Q2",
    detectedDate: "2025-04-15",
    explanation: "Likely due to increased construction activity in spring season"
  },
  {
    id: "anom_002",
    itemId: "mc_004",
    type: "seasonal_variance",
    severity: "low",
    description: "Highway department spending shows expected seasonal pattern",
    detectedDate: "2025-06-01",
    explanation: "Normal increase during construction season"
  },
  {
    id: "anom_003",
    itemId: "in_003",
    type: "budget_overrun",
    severity: "high",
    description: "Transportation department 15% over quarterly allocation",
    detectedDate: "2025-07-20",
    explanation: "Emergency road repairs due to severe weather events"
  }
];

// AI-generated insights
export const budgetInsights = [
  {
    id: "insight_001",
    type: "trend",
    category: "Public Safety",
    title: "Public Safety Spending Trend",
    description: "Public safety represents 36% of Indianapolis budget, showing 3.2% annual growth",
    impact: "medium",
    recommendations: [
      "Consider efficiency improvements in police operations",
      "Evaluate community policing program effectiveness"
    ]
  },
  {
    id: "insight_002",
    type: "comparison",
    category: "Education",
    title: "Education Investment Analysis",
    description: "Indianapolis education spending per capita is 12% above state average",
    impact: "high",
    recommendations: [
      "Continue investment in educational excellence",
      "Monitor outcomes to ensure ROI"
    ]
  },
  {
    id: "insight_003",
    type: "forecast",
    category: "Infrastructure",
    title: "Infrastructure Funding Projection",
    description: "Current infrastructure spending may need 8% increase by 2026 to maintain service levels",
    impact: "high",
    recommendations: [
      "Explore public-private partnerships",
      "Consider infrastructure bonds for major projects"
    ]
  }
];