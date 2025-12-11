import Link from 'next/link';

export default function IndianaStateBudgetPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center mb-4">
          <Link href="/budget" className="text-blue-600 hover:text-blue-700 font-medium">
            ← Back to Budget Overview
          </Link>
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Indiana State Budget Analysis</h1>
        <p className="text-xl text-gray-600 max-w-3xl">
          Comprehensive analysis of Indiana's $38.2 billion biennial budget, serving 6.8 million Hoosiers 
          through essential programs in education, healthcare, infrastructure, and public safety.
        </p>
      </div>

      {/* Key State Metrics */}
      <div className="grid lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">$38.2B</div>
            <div className="text-sm text-gray-600 mb-4">Total Biennial Budget</div>
            <div className="bg-blue-50 p-3 rounded-lg">
              <p className="text-xs text-blue-700">
                Indiana operates on a two-year budget cycle, with careful fiscal management 
                maintaining one of the nation's highest credit ratings.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">$2.9B</div>
            <div className="text-sm text-gray-600 mb-4">Budget Surplus</div>
            <div className="bg-green-50 p-3 rounded-lg">
              <p className="text-xs text-green-700">
                Indiana maintains healthy reserves with over 15% of annual spending 
                held in reserve funds for economic stability.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">$5,618</div>
            <div className="text-sm text-gray-600 mb-4">Spending Per Resident</div>
            <div className="bg-purple-50 p-3 rounded-lg">
              <p className="text-xs text-purple-700">
                Indiana ranks among the most efficient states in government spending 
                per capita while maintaining essential services.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-600 mb-2">AAA</div>
            <div className="text-sm text-gray-600 mb-4">Credit Rating</div>
            <div className="bg-orange-50 p-3 rounded-lg">
              <p className="text-xs text-orange-700">
                All three major credit agencies rate Indiana AAA, 
                the highest possible rating, reflecting strong fiscal management.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Budget Categories Overview */}
      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <div className="flex items-center mb-4">
            <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
            <h3 className="text-xl font-semibold text-gray-900">K-12 Education</h3>
          </div>
          <p className="text-3xl font-bold text-blue-600 mb-2">$7.8B</p>
          <p className="text-gray-600 text-sm mb-4">41% of general fund</p>
          <div className="bg-blue-50 p-3 rounded-lg">
            <p className="text-xs text-blue-700">
              <strong>Foundation funding:</strong> State tuition support for 289 public school districts 
              serving 1 million students, plus funding for special education, transportation, and technology.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <div className="flex items-center mb-4">
            <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
            <h3 className="text-xl font-semibold text-gray-900">Medicaid & Health</h3>
          </div>
          <p className="text-3xl font-bold text-green-600 mb-2">$5.2B</p>
          <p className="text-gray-600 text-sm mb-4">27% of general fund</p>
          <div className="bg-green-50 p-3 rounded-lg">
            <p className="text-xs text-green-700">
              <strong>HIP 2.0 program:</strong> Indiana's innovative Medicaid expansion covering 
              560,000 low-income adults with consumer-directed healthcare plans.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <div className="flex items-center mb-4">
            <div className="w-3 h-3 bg-purple-500 rounded-full mr-2"></div>
            <h3 className="text-xl font-semibold text-gray-900">Higher Education</h3>
          </div>
          <p className="text-3xl font-bold text-purple-600 mb-2">$2.1B</p>
          <p className="text-gray-600 text-sm mb-4">11% of general fund</p>
          <div className="bg-purple-50 p-3 rounded-lg">
            <p className="text-xs text-purple-700">
              <strong>Performance funding:</strong> Support for Purdue, Indiana University, 
              and other state institutions based on graduation rates and workforce alignment.
            </p>
          </div>
        </div>
      </div>

      {/* Charts and Visualizations Grid */}
      <div className="grid lg:grid-cols-2 gap-8 mb-8">
        
        {/* Chart 1: Indiana Budget Allocation */}
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Indiana Budget Allocation</h3>
          <div className="flex items-center justify-center">
            <div className="relative w-64 h-64">
              <svg className="w-64 h-64 transform -rotate-90" viewBox="0 0 42 42">
                {/* Background circle */}
                <circle
                  cx="21"
                  cy="21"
                  r="15.915"
                  fill="transparent"
                  stroke="#f3f4f6"
                  strokeWidth="2"
                />
                
                {/* K-12 Education - 41% */}
                <circle
                  cx="21"
                  cy="21"
                  r="15.915"
                  fill="transparent"
                  stroke="#2563eb"
                  strokeWidth="2"
                  strokeDasharray="41 59"
                  strokeDashoffset="0"
                />
                
                {/* Medicaid - 27% */}
                <circle
                  cx="21"
                  cy="21"
                  r="15.915"
                  fill="transparent"
                  stroke="#059669"
                  strokeWidth="2"
                  strokeDasharray="27 73"
                  strokeDashoffset="-41"
                />
                
                {/* Higher Ed - 11% */}
                <circle
                  cx="21"
                  cy="21"
                  r="15.915"
                  fill="transparent"
                  stroke="#7c3aed"
                  strokeWidth="2"
                  strokeDasharray="11 89"
                  strokeDashoffset="-68"
                />
                
                {/* Public Safety - 7% */}
                <circle
                  cx="21"
                  cy="21"
                  r="15.915"
                  fill="transparent"
                  stroke="#dc2626"
                  strokeWidth="2"
                  strokeDasharray="7 93"
                  strokeDashoffset="-79"
                />
                
                {/* Other - 14% */}
                <circle
                  cx="21"
                  cy="21"
                  r="15.915"
                  fill="transparent"
                  stroke="#6b7280"
                  strokeWidth="2"
                  strokeDasharray="14 86"
                  strokeDashoffset="-86"
                />
              </svg>
              
              {/* Center content */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">$19.1B</div>
                  <div className="text-sm text-gray-600">Annual Budget</div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Legend */}
          <div className="grid grid-cols-2 gap-2 mt-4 text-xs">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-blue-600 rounded mr-2"></div>
              <span>K-12 Education (41%)</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-green-600 rounded mr-2"></div>
              <span>Medicaid (27%)</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-purple-600 rounded mr-2"></div>
              <span>Higher Ed (11%)</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-red-600 rounded mr-2"></div>
              <span>Public Safety (7%)</span>
            </div>
            <div className="flex items-center col-span-2 justify-center">
              <div className="w-3 h-3 bg-gray-600 rounded mr-2"></div>
              <span>Other Programs (14%)</span>
            </div>
          </div>
        </div>

        {/* Chart 2: Revenue Sources */}
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Indiana Revenue Sources</h3>
          <div className="space-y-4">
            
            <div className="flex items-center">
              <div className="w-28 text-sm font-medium text-gray-900">Sales Tax</div>
              <div className="flex-1 mx-3">
                <div className="w-full bg-gray-200 rounded-full h-6">
                  <div className="bg-gradient-to-r from-blue-500 to-blue-600 h-6 rounded-full w-[32%] flex items-center justify-center">
                    <span className="text-white text-xs font-bold">32%</span>
                  </div>
                </div>
              </div>
              <div className="w-16 text-xs font-semibold text-gray-900">$6.1B</div>
            </div>

            <div className="flex items-center">
              <div className="w-28 text-sm font-medium text-gray-900">Income Tax</div>
              <div className="flex-1 mx-3">
                <div className="w-full bg-gray-200 rounded-full h-6">
                  <div className="bg-gradient-to-r from-green-500 to-green-600 h-6 rounded-full w-[28%] flex items-center justify-center">
                    <span className="text-white text-xs font-bold">28%</span>
                  </div>
                </div>
              </div>
              <div className="w-16 text-xs font-semibold text-gray-900">$5.4B</div>
            </div>

            <div className="flex items-center">
              <div className="w-28 text-sm font-medium text-gray-900">Corporate Tax</div>
              <div className="flex-1 mx-3">
                <div className="w-full bg-gray-200 rounded-full h-6">
                  <div className="bg-gradient-to-r from-purple-500 to-purple-600 h-6 rounded-full w-[8%] flex items-center justify-center">
                    <span className="text-white text-xs font-bold">8%</span>
                  </div>
                </div>
              </div>
              <div className="w-16 text-xs font-semibold text-gray-900">$1.5B</div>
            </div>

            <div className="flex items-center">
              <div className="w-28 text-sm font-medium text-gray-900">Gaming</div>
              <div className="flex-1 mx-3">
                <div className="w-full bg-gray-200 rounded-full h-6">
                  <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 h-6 rounded-full w-[6%] flex items-center justify-center">
                    <span className="text-white text-xs font-bold">6%</span>
                  </div>
                </div>
              </div>
              <div className="w-16 text-xs font-semibold text-gray-900">$1.1B</div>
            </div>

            <div className="flex items-center">
              <div className="w-28 text-sm font-medium text-gray-900">Excise Tax</div>
              <div className="flex-1 mx-3">
                <div className="w-full bg-gray-200 rounded-full h-6">
                  <div className="bg-gradient-to-r from-orange-500 to-orange-600 h-6 rounded-full w-[5%] flex items-center justify-center">
                    <span className="text-white text-xs font-bold">5%</span>
                  </div>
                </div>
              </div>
              <div className="w-16 text-xs font-semibold text-gray-900">$950M</div>
            </div>

            <div className="flex items-center">
              <div className="w-28 text-sm font-medium text-gray-900">Other</div>
              <div className="flex-1 mx-3">
                <div className="w-full bg-gray-200 rounded-full h-6">
                  <div className="bg-gradient-to-r from-gray-500 to-gray-600 h-6 rounded-full w-[21%] flex items-center justify-center">
                    <span className="text-white text-xs font-bold">21%</span>
                  </div>
                </div>
              </div>
              <div className="w-16 text-xs font-semibold text-gray-900">$4.0B</div>
            </div>
          </div>
        </div>

        {/* Chart 3: Education Funding Trends */}
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">K-12 Education Funding Growth</h3>
          <div className="relative h-48">
            <svg className="w-full h-full" viewBox="0 0 400 180">
              {/* Grid lines */}
              <defs>
                <pattern id="grid-in" width="40" height="36" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 36" fill="none" stroke="#e5e7eb" strokeWidth="0.5"/>
                </pattern>
              </defs>
              <rect width="400" height="180" fill="url(#grid-in)" />
              
              {/* Funding line */}
              <polyline
                fill="none"
                stroke="#2563eb"
                strokeWidth="3"
                points="40,140 80,130 120,120 160,110 200,105 240,95 280,85 320,75 360,65"
              />
              
              {/* Data points */}
              <circle cx="40" cy="140" r="3" fill="#2563eb" />
              <circle cx="80" cy="130" r="3" fill="#2563eb" />
              <circle cx="120" cy="120" r="3" fill="#2563eb" />
              <circle cx="160" cy="110" r="3" fill="#2563eb" />
              <circle cx="200" cy="105" r="3" fill="#2563eb" />
              <circle cx="240" cy="95" r="3" fill="#2563eb" />
              <circle cx="280" cy="85" r="3" fill="#2563eb" />
              <circle cx="320" cy="75" r="3" fill="#2563eb" />
              <circle cx="360" cy="65" r="3" fill="#2563eb" />
              
              {/* Y-axis labels */}
              <text x="10" y="25" fontSize="10" fill="#6b7280">$8B</text>
              <text x="10" y="50" fontSize="10" fill="#6b7280">$7B</text>
              <text x="10" y="75" fontSize="10" fill="#6b7280">$6B</text>
              <text x="10" y="100" fontSize="10" fill="#6b7280">$5B</text>
              <text x="10" y="125" fontSize="10" fill="#6b7280">$4B</text>
              <text x="10" y="150" fontSize="10" fill="#6b7280">$3B</text>
              
              {/* X-axis labels */}
              <text x="35" y="170" fontSize="9" fill="#6b7280">2016</text>
              <text x="115" y="170" fontSize="9" fill="#6b7280">2018</text>
              <text x="195" y="170" fontSize="9" fill="#6b7280">2020</text>
              <text x="275" y="170" fontSize="9" fill="#6b7280">2022</text>
              <text x="355" y="170" fontSize="9" fill="#6b7280">2024</text>
            </svg>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-4 text-xs">
            <div className="bg-blue-50 p-2 rounded">
              <div className="font-medium text-blue-800">Teacher Pay</div>
              <div className="text-blue-700">Increased by $600M over 4 years</div>
            </div>
            <div className="bg-green-50 p-2 rounded">
              <div className="font-medium text-green-800">Per Student</div>
              <div className="text-green-700">Now $7,800 per student annually</div>
            </div>
            <div className="bg-purple-50 p-2 rounded">
              <div className="font-medium text-purple-800">Next Gen</div>
              <div className="text-purple-700">21st Century Schools grants</div>
            </div>
          </div>
        </div>

        {/* Chart 4: Medicaid Enrollment */}
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Medicaid Enrollment Growth</h3>
          <div className="space-y-6">
            {/* Gauge chart */}
            <div className="text-center">
              <div className="relative w-32 h-32 mx-auto">
                <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 36 36">
                  <path
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="#e5e7eb"
                    strokeWidth="3"
                  />
                  <path
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="#059669"
                    strokeWidth="3"
                    strokeDasharray="82, 100"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center flex-col">
                  <span className="text-lg font-bold text-green-600">1.6M</span>
                  <span className="text-xs text-gray-600">Enrolled</span>
                </div>
              </div>
              <div className="mt-2">
                <div className="text-sm text-gray-600">24% of Indiana residents covered</div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="bg-green-50 p-3 rounded-lg">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-medium text-green-900">HIP 2.0 Adults</span>
                  <span className="text-sm font-bold text-green-700">560K</span>
                </div>
                <div className="text-xs text-green-700">Working adults with consumer-directed health plans</div>
              </div>
              
              <div className="bg-blue-50 p-3 rounded-lg">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-medium text-blue-900">Children & Families</span>
                  <span className="text-sm font-bold text-blue-700">845K</span>
                </div>
                <div className="text-xs text-blue-700">Traditional Medicaid for children and pregnant women</div>
              </div>
              
              <div className="bg-purple-50 p-3 rounded-lg">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-medium text-purple-900">Elderly & Disabled</span>
                  <span className="text-sm font-bold text-purple-700">195K</span>
                </div>
                <div className="text-xs text-purple-700">Long-term care and disability services</div>
              </div>
            </div>
          </div>
        </div>

        {/* Chart 5: State Reserves */}
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Indiana Reserve Funds</h3>
          <div className="space-y-4">
            
            <div className="bg-green-50 p-4 rounded-lg">
              <div className="flex justify-between items-center mb-2">
                <span className="text-lg font-semibold text-green-900">Budget Reserve</span>
                <span className="text-xl font-bold text-green-600">$1.9B</span>
              </div>
              <div className="w-full bg-green-200 rounded-full h-3">
                <div className="bg-green-600 h-3 rounded-full w-[100%]"></div>
              </div>
              <div className="text-xs text-green-700 mt-2">
                Maximum balance reached - 10% of annual appropriations
              </div>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="flex justify-between items-center mb-2">
                <span className="text-lg font-semibold text-blue-900">Stabilization Fund</span>
                <span className="text-xl font-bold text-blue-600">$950M</span>
              </div>
              <div className="w-full bg-blue-200 rounded-full h-3">
                <div className="bg-blue-600 h-3 rounded-full w-[75%]"></div>
              </div>
              <div className="text-xs text-blue-700 mt-2">
                Additional emergency reserves for economic downturns
              </div>
            </div>

            <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-800">15.3%</div>
                <div className="text-sm text-yellow-700">Total Reserves as % of Budget</div>
                <div className="text-xs text-yellow-600 mt-1">
                  Well above 5% minimum recommended by rating agencies
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Chart 6: Per Capita Comparison */}
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Indiana vs. National Averages</h3>
          <div className="space-y-4">
            
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium text-gray-900">Per Capita Spending</span>
                <div className="text-xs">
                  <span className="text-blue-600 font-semibold">IN: $5,618</span> / 
                  <span className="text-gray-500">US: $7,284</span>
                </div>
              </div>
              <div className="flex space-x-2">
                <div className="flex-1 bg-gray-200 rounded-full h-4">
                  <div className="bg-blue-500 h-4 rounded-full w-[77%] flex items-center justify-center">
                    <span className="text-white text-xs font-bold">23% Below</span>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium text-gray-900">State Tax Burden</span>
                <div className="text-xs">
                  <span className="text-green-600 font-semibold">IN: 7.2%</span> / 
                  <span className="text-gray-500">US: 9.9%</span>
                </div>
              </div>
              <div className="flex space-x-2">
                <div className="flex-1 bg-gray-200 rounded-full h-4">
                  <div className="bg-green-500 h-4 rounded-full w-[73%] flex items-center justify-center">
                    <span className="text-white text-xs font-bold">27% Below</span>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium text-gray-900">Education Spending</span>
                <div className="text-xs">
                  <span className="text-purple-600 font-semibold">IN: $7,800</span> / 
                  <span className="text-gray-500">US: $13,187</span>
                </div>
              </div>
              <div className="flex space-x-2">
                <div className="flex-1 bg-gray-200 rounded-full h-4">
                  <div className="bg-purple-500 h-4 rounded-full w-[59%] flex items-center justify-center">
                    <span className="text-white text-xs font-bold">41% Below</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-yellow-50 p-3 rounded-lg border border-yellow-200 mt-4">
              <p className="text-xs text-yellow-700">
                <strong>Efficiency Focus:</strong> Indiana prioritizes fiscal responsibility while maintaining 
                essential services, resulting in lower per capita costs and strong financial reserves.
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* Major Programs Detail */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Major State Programs</h2>
        <div className="grid lg:grid-cols-2 gap-8">
          
          {/* Education Programs */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <h3 className="text-xl font-semibold text-blue-900 mb-4">Education Investment</h3>
            
            <div className="space-y-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-semibold text-blue-900">State Tuition Support</h4>
                  <span className="text-blue-700 font-bold">$6.2B</span>
                </div>
                <p className="text-sm text-blue-700">
                  Formula funding for 289 public school districts based on enrollment and complexity. 
                  Supports 1 million students across Indiana.
                </p>
                <div className="mt-2 text-xs text-blue-600">
                  <strong>Key Metrics:</strong> Average $7,800 per student | Teacher pay increase: $600M over 4 years
                </div>
              </div>

              <div className="bg-purple-50 p-4 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-semibold text-purple-900">Higher Education</h4>
                  <span className="text-purple-700 font-bold">$2.1B</span>
                </div>
                <p className="text-sm text-purple-700">
                  Performance-based funding for state universities, community colleges, and 
                  financial aid programs including 21st Century Scholars.
                </p>
                <div className="mt-2 text-xs text-purple-600">
                  <strong>Coverage:</strong> Purdue, IU, Ball State, ISU | 21st Century Scholars: 43,000 students
                </div>
              </div>

              <div className="bg-green-50 p-4 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-semibold text-green-900">School Innovation</h4>
                  <span className="text-green-700 font-bold">$450M</span>
                </div>
                <p className="text-sm text-green-700">
                  Technology grants, career and technical education, special education services, 
                  and transportation funding for rural districts.
                </p>
              </div>
            </div>
          </div>

          {/* Health & Human Services */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <h3 className="text-xl font-semibold text-green-900 mb-4">Health & Human Services</h3>
            
            <div className="space-y-4">
              <div className="bg-green-50 p-4 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-semibold text-green-900">HIP 2.0 (Medicaid)</h4>
                  <span className="text-green-700 font-bold">$4.2B</span>
                </div>
                <p className="text-sm text-green-700">
                  Indiana's innovative Medicaid expansion with Personal Wellness and Responsibility (POWER) 
                  accounts encouraging preventive care.
                </p>
                <div className="mt-2 text-xs text-green-600">
                  <strong>Coverage:</strong> 560,000 adults | Health Savings Account model | Work requirement waivers
                </div>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-semibold text-blue-900">Child Welfare</h4>
                  <span className="text-blue-700 font-bold">$850M</span>
                </div>
                <p className="text-sm text-blue-700">
                  Department of Child Services protecting children and strengthening families 
                  through investigation, prevention, and treatment services.
                </p>
                <div className="mt-2 text-xs text-blue-600">
                  <strong>Services:</strong> 45,000 children served | Foster care | Adoption support
                </div>
              </div>

              <div className="bg-yellow-50 p-4 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-semibold text-yellow-900">Mental Health</h4>
                  <span className="text-yellow-700 font-bold">$180M</span>
                </div>
                <p className="text-sm text-yellow-700">
                  Comprehensive mental health services including addiction treatment, 
                  crisis intervention, and community mental health centers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Financial Outlook */}
      <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-xl p-8 border border-gray-200">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Indiana's Fiscal Outlook</h2>
        
        <div className="grid lg:grid-cols-3 gap-6 mb-6">
          <div className="bg-white rounded-lg p-6 shadow-md">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600 mb-2">Strong</div>
              <div className="text-sm text-gray-600 mb-4">Credit Rating</div>
              <p className="text-xs text-gray-700">
                AAA rating from all three agencies reflects conservative fiscal management and healthy reserves.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-md">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600 mb-2">Balanced</div>
              <div className="text-sm text-gray-600 mb-4">Growth Strategy</div>
              <p className="text-xs text-gray-700">
                Controlled spending growth with strategic investments in education, infrastructure, and workforce development.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-md">
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600 mb-2">Prepared</div>
              <div className="text-sm text-gray-600 mb-4">Economic Stability</div>
              <p className="text-xs text-gray-700">
                Substantial reserves and diverse economy position Indiana well for future economic challenges.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-md">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Key Budget Challenges & Opportunities</h3>
          <div className="grid lg:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-red-700 mb-3">Challenges</h4>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• Aging population increasing healthcare costs</li>
                <li>• Infrastructure maintenance and modernization needs</li>
                <li>• Education funding pressures from teacher shortage</li>
                <li>• Federal policy changes affecting Medicaid funding</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-green-700 mb-3">Opportunities</h4>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• Economic development through READI grants</li>
                <li>• Workforce development and skills training expansion</li>
                <li>• Technology infrastructure improvements</li>
                <li>• Regional economic development partnerships</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}