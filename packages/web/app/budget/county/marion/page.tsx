import Link from 'next/link';
import Footer from '../../../../components/Footer';

export default function MarionCountyBudgetPage() {
  return (
    <>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Marion County Budget Analysis</h1>
        <p className="text-xl text-gray-600 max-w-3xl">
          Comprehensive analysis of Marion County's $1.8 billion annual budget, serving 977,000 residents 
          through essential services including public safety, infrastructure, health services, and judicial operations.
        </p>
      </div>

      {/* Key County Metrics */}
      <div className="grid lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">$1.8B</div>
            <div className="text-sm text-gray-600 mb-4">Total Annual Budget</div>
            <div className="bg-blue-50 p-3 rounded-lg">
              <p className="text-xs text-blue-700">
                Marion County manages the largest local government budget in Indiana, 
                combining county and consolidated city operations.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">977K</div>
            <div className="text-sm text-gray-600 mb-4">Population Served</div>
            <div className="bg-green-50 p-3 rounded-lg">
              <p className="text-xs text-green-700">
                The county serves nearly one million residents through unique 
                Unigov consolidated government structure.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">$1,842</div>
            <div className="text-sm text-gray-600 mb-4">Spending Per Resident</div>
            <div className="bg-purple-50 p-3 rounded-lg">
              <p className="text-xs text-purple-700">
                Efficient local government operations providing comprehensive 
                services at competitive per-capita costs.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-600 mb-2">AA</div>
            <div className="text-sm text-gray-600 mb-4">Credit Rating</div>
            <div className="bg-orange-50 p-3 rounded-lg">
              <p className="text-xs text-orange-700">
                Strong credit rating reflects stable financial management 
                and diversified revenue base in Indiana's economic center.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Budget Categories Overview */}
      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <div className="flex items-center mb-4">
            <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
            <h3 className="text-xl font-semibold text-gray-900">Public Safety</h3>
          </div>
          <p className="text-3xl font-bold text-red-600 mb-2">$565M</p>
          <p className="text-gray-600 text-sm mb-4">31% of total budget</p>
          <div className="bg-red-50 p-3 rounded-lg">
            <p className="text-xs text-red-700">
              <strong>Essential services:</strong> Indianapolis Metropolitan Police (IMPD), Fire Department (IFD), 
              Sheriff's Office, Emergency Medical Services, and 911 dispatch operations.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <div className="flex items-center mb-4">
            <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
            <h3 className="text-xl font-semibold text-gray-900">Infrastructure</h3>
          </div>
          <p className="text-3xl font-bold text-blue-600 mb-2">$412M</p>
          <p className="text-gray-600 text-sm mb-4">23% of total budget</p>
          <div className="bg-blue-50 p-3 rounded-lg">
            <p className="text-xs text-blue-700">
              <strong>City services:</strong> Department of Public Works (DPW) managing 8,000+ lane miles, 
              utilities, waste management, parks, and transportation infrastructure.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <div className="flex items-center mb-4">
            <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
            <h3 className="text-xl font-semibold text-gray-900">Health & Human Services</h3>
          </div>
          <p className="text-3xl font-bold text-green-600 mb-2">$278M</p>
          <p className="text-gray-600 text-sm mb-4">15% of total budget</p>
          <div className="bg-green-50 p-3 rounded-lg">
            <p className="text-xs text-green-700">
              <strong>Community support:</strong> Marion County Health Department, mental health services, 
              community development, housing assistance, and social services programs.
            </p>
          </div>
        </div>
      </div>

      {/* Charts and Visualizations Grid */}
      <div className="grid lg:grid-cols-2 gap-8 mb-8">
        
        {/* Chart 1: Marion County Budget Allocation */}
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Marion County Budget Allocation</h3>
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
                
                {/* Public Safety - 31% */}
                <circle
                  cx="21"
                  cy="21"
                  r="15.915"
                  fill="transparent"
                  stroke="#dc2626"
                  strokeWidth="2"
                  strokeDasharray="31 69"
                  strokeDashoffset="0"
                />
                
                {/* Infrastructure - 23% */}
                <circle
                  cx="21"
                  cy="21"
                  r="15.915"
                  fill="transparent"
                  stroke="#2563eb"
                  strokeWidth="2"
                  strokeDasharray="23 77"
                  strokeDashoffset="-31"
                />
                
                {/* Health/Human Services - 15% */}
                <circle
                  cx="21"
                  cy="21"
                  r="15.915"
                  fill="transparent"
                  stroke="#059669"
                  strokeWidth="2"
                  strokeDasharray="15 85"
                  strokeDashoffset="-54"
                />
                
                {/* Judicial - 12% */}
                <circle
                  cx="21"
                  cy="21"
                  r="15.915"
                  fill="transparent"
                  stroke="#7c3aed"
                  strokeWidth="2"
                  strokeDasharray="12 88"
                  strokeDashoffset="-69"
                />
                
                {/* Debt Service - 8% */}
                <circle
                  cx="21"
                  cy="21"
                  r="15.915"
                  fill="transparent"
                  stroke="#ea580c"
                  strokeWidth="2"
                  strokeDasharray="8 92"
                  strokeDashoffset="-81"
                />
                
                {/* Other - 11% */}
                <circle
                  cx="21"
                  cy="21"
                  r="15.915"
                  fill="transparent"
                  stroke="#6b7280"
                  strokeWidth="2"
                  strokeDasharray="11 89"
                  strokeDashoffset="-89"
                />
              </svg>
              
              {/* Center content */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">$1.8B</div>
                  <div className="text-sm text-gray-600">Annual Budget</div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Legend */}
          <div className="grid grid-cols-2 gap-2 mt-4 text-xs">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-red-600 rounded mr-2"></div>
              <span>Public Safety (31%)</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-blue-600 rounded mr-2"></div>
              <span>Infrastructure (23%)</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-green-600 rounded mr-2"></div>
              <span>Health & Human Serv. (15%)</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-purple-600 rounded mr-2"></div>
              <span>Judicial (12%)</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-orange-600 rounded mr-2"></div>
              <span>Debt Service (8%)</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-gray-600 rounded mr-2"></div>
              <span>Other (11%)</span>
            </div>
          </div>
        </div>

        {/* Chart 2: Revenue Sources */}
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Marion County Revenue Sources</h3>
          <div className="space-y-4">
            
            <div className="flex items-center">
              <div className="w-28 text-sm font-medium text-gray-900">Property Tax</div>
              <div className="flex-1 mx-3">
                <div className="w-full bg-gray-200 rounded-full h-6">
                  <div className="bg-gradient-to-r from-blue-500 to-blue-600 h-6 rounded-full w-[42%] flex items-center justify-center">
                    <span className="text-white text-xs font-bold">42%</span>
                  </div>
                </div>
              </div>
              <div className="w-16 text-xs font-semibold text-gray-900">$756M</div>
            </div>

            <div className="flex items-center">
              <div className="w-28 text-sm font-medium text-gray-900">Local Income Tax</div>
              <div className="flex-1 mx-3">
                <div className="w-full bg-gray-200 rounded-full h-6">
                  <div className="bg-gradient-to-r from-green-500 to-green-600 h-6 rounded-full w-[22%] flex items-center justify-center">
                    <span className="text-white text-xs font-bold">22%</span>
                  </div>
                </div>
              </div>
              <div className="w-16 text-xs font-semibold text-gray-900">$396M</div>
            </div>

            <div className="flex items-center">
              <div className="w-28 text-sm font-medium text-gray-900">Federal Grants</div>
              <div className="flex-1 mx-3">
                <div className="w-full bg-gray-200 rounded-full h-6">
                  <div className="bg-gradient-to-r from-purple-500 to-purple-600 h-6 rounded-full w-[14%] flex items-center justify-center">
                    <span className="text-white text-xs font-bold">14%</span>
                  </div>
                </div>
              </div>
              <div className="w-16 text-xs font-semibold text-gray-900">$252M</div>
            </div>

            <div className="flex items-center">
              <div className="w-28 text-sm font-medium text-gray-900">State Grants</div>
              <div className="flex-1 mx-3">
                <div className="w-full bg-gray-200 rounded-full h-6">
                  <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 h-6 rounded-full w-[8%] flex items-center justify-center">
                    <span className="text-white text-xs font-bold">8%</span>
                  </div>
                </div>
              </div>
              <div className="w-16 text-xs font-semibold text-gray-900">$144M</div>
            </div>

            <div className="flex items-center">
              <div className="w-28 text-sm font-medium text-gray-900">Fees & Other</div>
              <div className="flex-1 mx-3">
                <div className="w-full bg-gray-200 rounded-full h-6">
                  <div className="bg-gradient-to-r from-orange-500 to-orange-600 h-6 rounded-full w-[10%] flex items-center justify-center">
                    <span className="text-white text-xs font-bold">10%</span>
                  </div>
                </div>
              </div>
              <div className="w-16 text-xs font-semibold text-gray-900">$180M</div>
            </div>

            <div className="flex items-center">
              <div className="w-28 text-sm font-medium text-gray-900">Bonds/Debt</div>
              <div className="flex-1 mx-3">
                <div className="w-full bg-gray-200 rounded-full h-6">
                  <div className="bg-gradient-to-r from-gray-500 to-gray-600 h-6 rounded-full w-[4%] flex items-center justify-center">
                    <span className="text-white text-xs font-bold">4%</span>
                  </div>
                </div>
              </div>
              <div className="w-16 text-xs font-semibold text-gray-900">$72M</div>
            </div>
          </div>
        </div>

        {/* Chart 3: Public Safety Breakdown */}
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Public Safety Department Breakdown</h3>
          <div className="space-y-4">
            
            <div className="flex items-center">
              <div className="w-24 text-sm font-medium text-gray-900">IMPD</div>
              <div className="flex-1 mx-3">
                <div className="w-full bg-gray-200 rounded-full h-6">
                  <div className="bg-gradient-to-r from-blue-500 to-blue-600 h-6 rounded-full w-[52%] flex items-center justify-center">
                    <span className="text-white text-xs font-bold">52%</span>
                  </div>
                </div>
              </div>
              <div className="w-16 text-xs font-semibold text-gray-900">$294M</div>
            </div>

            <div className="flex items-center">
              <div className="w-24 text-sm font-medium text-gray-900">Fire Dept</div>
              <div className="flex-1 mx-3">
                <div className="w-full bg-gray-200 rounded-full h-6">
                  <div className="bg-gradient-to-r from-red-500 to-red-600 h-6 rounded-full w-[31%] flex items-center justify-center">
                    <span className="text-white text-xs font-bold">31%</span>
                  </div>
                </div>
              </div>
              <div className="w-16 text-xs font-semibold text-gray-900">$175M</div>
            </div>

            <div className="flex items-center">
              <div className="w-24 text-sm font-medium text-gray-900">Sheriff</div>
              <div className="flex-1 mx-3">
                <div className="w-full bg-gray-200 rounded-full h-6">
                  <div className="bg-gradient-to-r from-purple-500 to-purple-600 h-6 rounded-full w-[12%] flex items-center justify-center">
                    <span className="text-white text-xs font-bold">12%</span>
                  </div>
                </div>
              </div>
              <div className="w-16 text-xs font-semibold text-gray-900">$68M</div>
            </div>

            <div className="flex items-center">
              <div className="w-24 text-sm font-medium text-gray-900">EMS/911</div>
              <div className="flex-1 mx-3">
                <div className="w-full bg-gray-200 rounded-full h-6">
                  <div className="bg-gradient-to-r from-green-500 to-green-600 h-6 rounded-full w-[5%] flex items-center justify-center">
                    <span className="text-white text-xs font-bold">5%</span>
                  </div>
                </div>
              </div>
              <div className="w-16 text-xs font-semibold text-gray-900">$28M</div>
            </div>

          </div>
          
          <div className="mt-4 grid grid-cols-2 gap-4 text-xs">
            <div className="bg-blue-50 p-2 rounded">
              <div className="font-medium text-blue-800">IMPD Officers</div>
              <div className="text-blue-700">1,650 sworn officers serving Indianapolis</div>
            </div>
            <div className="bg-red-50 p-2 rounded">
              <div className="font-medium text-red-800">Fire Stations</div>
              <div className="text-red-700">44 stations across Marion County</div>
            </div>
          </div>
        </div>

        {/* Chart 4: Infrastructure Investment */}
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Infrastructure Investment Priorities</h3>
          <div className="space-y-4">
            
            <div className="flex items-center">
              <div className="w-24 text-sm font-medium text-gray-900">Roads/Streets</div>
              <div className="flex-1 mx-3">
                <div className="w-full bg-gray-200 rounded-full h-6">
                  <div className="bg-gradient-to-r from-gray-500 to-gray-600 h-6 rounded-full w-[45%] flex items-center justify-center">
                    <span className="text-white text-xs font-bold">45%</span>
                  </div>
                </div>
              </div>
              <div className="w-16 text-xs font-semibold text-gray-900">$185M</div>
            </div>

            <div className="flex items-center">
              <div className="w-24 text-sm font-medium text-gray-900">Water/Sewer</div>
              <div className="flex-1 mx-3">
                <div className="w-full bg-gray-200 rounded-full h-6">
                  <div className="bg-gradient-to-r from-blue-500 to-blue-600 h-6 rounded-full w-[28%] flex items-center justify-center">
                    <span className="text-white text-xs font-bold">28%</span>
                  </div>
                </div>
              </div>
              <div className="w-16 text-xs font-semibold text-gray-900">$115M</div>
            </div>

            <div className="flex items-center">
              <div className="w-24 text-sm font-medium text-gray-900">Parks/Rec</div>
              <div className="flex-1 mx-3">
                <div className="w-full bg-gray-200 rounded-full h-6">
                  <div className="bg-gradient-to-r from-green-500 to-green-600 h-6 rounded-full w-[15%] flex items-center justify-center">
                    <span className="text-white text-xs font-bold">15%</span>
                  </div>
                </div>
              </div>
              <div className="w-16 text-xs font-semibold text-gray-900">$62M</div>
            </div>

            <div className="flex items-center">
              <div className="w-24 text-sm font-medium text-gray-900">Buildings</div>
              <div className="flex-1 mx-3">
                <div className="w-full bg-gray-200 rounded-full h-6">
                  <div className="bg-gradient-to-r from-purple-500 to-purple-600 h-6 rounded-full w-[8%] flex items-center justify-center">
                    <span className="text-white text-xs font-bold">8%</span>
                  </div>
                </div>
              </div>
              <div className="w-16 text-xs font-semibold text-gray-900">$33M</div>
            </div>

            <div className="flex items-center">
              <div className="w-24 text-sm font-medium text-gray-900">Technology</div>
              <div className="flex-1 mx-3">
                <div className="w-full bg-gray-200 rounded-full h-6">
                  <div className="bg-gradient-to-r from-orange-500 to-orange-600 h-6 rounded-full w-[4%] flex items-center justify-center">
                    <span className="text-white text-xs font-bold">4%</span>
                  </div>
                </div>
              </div>
              <div className="w-16 text-xs font-semibold text-gray-900">$17M</div>
            </div>

          </div>
          
          <div className="mt-4 grid grid-cols-2 gap-4 text-xs">
            <div className="bg-gray-50 p-2 rounded">
              <div className="font-medium text-gray-800">Road Network</div>
              <div className="text-gray-700">8,100+ lane miles maintained</div>
            </div>
            <div className="bg-green-50 p-2 rounded">
              <div className="font-medium text-green-800">Parks System</div>
              <div className="text-green-700">212 parks covering 11,000+ acres</div>
            </div>
          </div>
        </div>

        {/* Chart 5: Property Tax Analysis */}
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Property Tax Distribution</h3>
          <div className="space-y-4">
            
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="flex justify-between items-center mb-2">
                <span className="text-lg font-semibold text-blue-900">County Operations</span>
                <span className="text-xl font-bold text-blue-600">$285M</span>
              </div>
              <div className="w-full bg-blue-200 rounded-full h-3">
                <div className="bg-blue-600 h-3 rounded-full w-[38%]"></div>
              </div>
              <div className="text-xs text-blue-700 mt-2">
                General county services, courts, public safety
              </div>
            </div>

            <div className="bg-green-50 p-4 rounded-lg">
              <div className="flex justify-between items-center mb-2">
                <span className="text-lg font-semibold text-green-900">School Districts</span>
                <span className="text-xl font-bold text-green-600">$340M</span>
              </div>
              <div className="w-full bg-green-200 rounded-full h-3">
                <div className="bg-green-600 h-3 rounded-full w-[45%]"></div>
              </div>
              <div className="text-xs text-green-700 mt-2">
                IPS, Washington Township, other districts
              </div>
            </div>

            <div className="bg-purple-50 p-4 rounded-lg">
              <div className="flex justify-between items-center mb-2">
                <span className="text-lg font-semibold text-purple-900">Libraries</span>
                <span className="text-xl font-bold text-purple-600">$68M</span>
              </div>
              <div className="w-full bg-purple-200 rounded-full h-3">
                <div className="bg-purple-600 h-3 rounded-full w-[9%]"></div>
              </div>
              <div className="text-xs text-purple-700 mt-2">
                Indianapolis Public Library system
              </div>
            </div>

            <div className="bg-orange-50 p-4 rounded-lg">
              <div className="flex justify-between items-center mb-2">
                <span className="text-lg font-semibold text-orange-900">Other Taxing Units</span>
                <span className="text-xl font-bold text-orange-600">$63M</span>
              </div>
              <div className="w-full bg-orange-200 rounded-full h-3">
                <div className="bg-orange-600 h-3 rounded-full w-[8%]"></div>
              </div>
              <div className="text-xs text-orange-700 mt-2">
                Health district, fire districts, special purposes
              </div>
            </div>

            <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200 mt-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-800">$0.97</div>
                <div className="text-sm text-yellow-700">Average Tax Rate per $100</div>
                <div className="text-xs text-yellow-600 mt-1">
                  Competitive with peer counties, below state average
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Chart 6: Budget Trends */}
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">5-Year Budget Growth Trends</h3>
          <div className="relative h-48">
            <svg className="w-full h-full" viewBox="0 0 400 180">
              {/* Grid lines */}
              <defs>
                <pattern id="grid-mc" width="40" height="36" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 36" fill="none" stroke="#e5e7eb" strokeWidth="0.5"/>
                </pattern>
              </defs>
              <rect width="400" height="180" fill="url(#grid-mc)" />
              
              {/* Budget line */}
              <polyline
                fill="none"
                stroke="#059669"
                strokeWidth="3"
                points="40,130 80,125 120,118 160,110 200,105 240,100 280,95 320,85 360,80"
              />
              
              {/* Data points */}
              <circle cx="40" cy="130" r="3" fill="#059669" />
              <circle cx="80" cy="125" r="3" fill="#059669" />
              <circle cx="120" cy="118" r="3" fill="#059669" />
              <circle cx="160" cy="110" r="3" fill="#059669" />
              <circle cx="200" cy="105" r="3" fill="#059669" />
              <circle cx="240" cy="100" r="3" fill="#059669" />
              <circle cx="280" cy="95" r="3" fill="#059669" />
              <circle cx="320" cy="85" r="3" fill="#059669" />
              <circle cx="360" cy="80" r="3" fill="#059669" />
              
              {/* Y-axis labels */}
              <text x="10" y="25" fontSize="10" fill="#6b7280">$2.0B</text>
              <text x="10" y="50" fontSize="10" fill="#6b7280">$1.8B</text>
              <text x="10" y="75" fontSize="10" fill="#6b7280">$1.6B</text>
              <text x="10" y="100" fontSize="10" fill="#6b7280">$1.4B</text>
              <text x="10" y="125" fontSize="10" fill="#6b7280">$1.2B</text>
              <text x="10" y="150" fontSize="10" fill="#6b7280">$1.0B</text>
              
              {/* X-axis labels */}
              <text x="35" y="170" fontSize="9" fill="#6b7280">2020</text>
              <text x="115" y="170" fontSize="9" fill="#6b7280">2021</text>
              <text x="195" y="170" fontSize="9" fill="#6b7280">2022</text>
              <text x="275" y="170" fontSize="9" fill="#6b7280">2023</text>
              <text x="355" y="170" fontSize="9" fill="#6b7280">2024</text>
            </svg>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-4 text-xs">
            <div className="bg-green-50 p-2 rounded">
              <div className="font-medium text-green-800">Steady Growth</div>
              <div className="text-green-700">4.2% average annual increase</div>
            </div>
            <div className="bg-blue-50 p-2 rounded">
              <div className="font-medium text-blue-800">COVID Impact</div>
              <div className="text-blue-700">Federal aid offset revenue losses</div>
            </div>
            <div className="bg-purple-50 p-2 rounded">
              <div className="font-medium text-purple-800">Recovery</div>
              <div className="text-purple-700">Strong economic rebound in 2023-24</div>
            </div>
          </div>
        </div>

      </div>

      {/* Major Programs Detail */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Major County Programs</h2>
        <div className="grid lg:grid-cols-2 gap-8">
          
          {/* Public Safety Programs */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <h3 className="text-xl font-semibold text-red-900 mb-4">Public Safety Operations</h3>
            
            <div className="space-y-4">
              <div className="bg-red-50 p-4 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-semibold text-red-900">Indianapolis Metropolitan Police</h4>
                  <span className="text-red-700 font-bold">$294M</span>
                </div>
                <p className="text-sm text-red-700">
                  IMPD serves as the unified police force for Indianapolis and Marion County, 
                  with 1,650 sworn officers and 600 civilian staff.
                </p>
                <div className="mt-2 text-xs text-red-600">
                  <strong>Coverage:</strong> 402 sq. miles | Response time avg: 8.2 minutes | Crime reduction programs
                </div>
              </div>

              <div className="bg-orange-50 p-4 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-semibold text-orange-900">Indianapolis Fire Department</h4>
                  <span className="text-orange-700 font-bold">$175M</span>
                </div>
                <p className="text-sm text-orange-700">
                  IFD provides fire suppression, emergency medical services, hazardous materials response, 
                  and technical rescue throughout Marion County.
                </p>
                <div className="mt-2 text-xs text-orange-600">
                  <strong>Operations:</strong> 44 stations | 1,200 firefighters | 85,000 annual emergency calls
                </div>
              </div>

              <div className="bg-purple-50 p-4 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-semibold text-purple-900">Sheriff & Corrections</h4>
                  <span className="text-purple-700 font-bold">$68M</span>
                </div>
                <p className="text-sm text-purple-700">
                  Marion County Sheriff's Office manages the jail, courthouse security, 
                  civil process, and law enforcement in unincorporated areas.
                </p>
                <div className="mt-2 text-xs text-purple-600">
                  <strong>Facilities:</strong> Adult Detention Center | Community Justice Campus | Transport services
                </div>
              </div>
            </div>
          </div>

          {/* Infrastructure & Services */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <h3 className="text-xl font-semibold text-blue-900 mb-4">Infrastructure & City Services</h3>
            
            <div className="space-y-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-semibold text-blue-900">Department of Public Works</h4>
                  <span className="text-blue-700 font-bold">$185M</span>
                </div>
                <p className="text-sm text-blue-700">
                  DPW maintains the city's transportation infrastructure including 8,100+ lane miles 
                  of roads, 65,000+ catch basins, and 2,400+ traffic signals.
                </p>
                <div className="mt-2 text-xs text-blue-600">
                  <strong>Services:</strong> Road maintenance | Snow removal | Traffic engineering | Bridge inspection
                </div>
              </div>

              <div className="bg-green-50 p-4 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-semibold text-green-900">Parks & Recreation</h4>
                  <span className="text-green-700 font-bold">$62M</span>
                </div>
                <p className="text-sm text-green-700">
                  Indy Parks manages 212 parks covering 11,000+ acres, including golf courses, 
                  community centers, pools, and recreational programming.
                </p>
                <div className="mt-2 text-xs text-green-600">
                  <strong>Amenities:</strong> 6 golf courses | 22 community centers | Cultural Trail | Greenways
                </div>
              </div>

              <div className="bg-cyan-50 p-4 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-semibold text-cyan-900">Utilities & Environment</h4>
                  <span className="text-cyan-700 font-bold">$115M</span>
                </div>
                <p className="text-sm text-cyan-700">
                  Water and sewer infrastructure management, stormwater systems, 
                  environmental services, and waste management coordination.
                </p>
                <div className="mt-2 text-xs text-cyan-600">
                  <strong>Infrastructure:</strong> 4,000+ miles water mains | 3,000+ miles sewers | 24 treatment facilities
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Financial Outlook */}
      <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-xl p-8 border border-gray-200">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Marion County's Financial Outlook</h2>
        
        <div className="grid lg:grid-cols-3 gap-6 mb-6">
          <div className="bg-white rounded-lg p-6 shadow-md">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600 mb-2">Stable</div>
              <div className="text-sm text-gray-600 mb-4">Financial Position</div>
              <p className="text-xs text-gray-700">
                Strong property tax base and diversified economy provide stable revenue foundation.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-md">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600 mb-2">Growing</div>
              <div className="text-sm text-gray-600 mb-4">Investment Needs</div>
              <p className="text-xs text-gray-700">
                Infrastructure modernization and public safety expansion require continued strategic investment.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-md">
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600 mb-2">Manageable</div>
              <div className="text-sm text-gray-600 mb-4">Debt Levels</div>
              <p className="text-xs text-gray-700">
                Debt service represents manageable portion of budget with strategic borrowing for capital projects.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-md">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Key Budget Priorities & Challenges</h3>
          <div className="grid lg:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-red-700 mb-3">Challenges</h4>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• Aging infrastructure requiring major investment</li>
                <li>• Rising public safety personnel and equipment costs</li>
                <li>• Property tax circuit breaker limiting revenue growth</li>
                <li>• Federal and state funding uncertainty</li>
                <li>• Urban challenges requiring innovative solutions</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-green-700 mb-3">Opportunities</h4>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• Downtown development increasing property values</li>
                <li>• Public-private partnerships for major projects</li>
                <li>• Federal infrastructure funding opportunities</li>
                <li>• Technology improvements enhancing efficiency</li>
                <li>• Regional collaboration on shared services</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
    <Footer variant="county" />
    </>
  );
}