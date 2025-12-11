'use client'

import Link from 'next/link';
import Footer from '../../../components/Footer';

export default function StateBudgetPage() {
  return (
    <>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header Section */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Indiana State Budget Dashboard FY 2025
        </h1>
        <p className="text-xl text-gray-600 mb-6">
          Comprehensive analysis of Indiana's $19.1 billion annual budget, serving 6.8 million Hoosiers 
          with efficient government operations and strategic investments in education, healthcare, and economic development.
        </p>
        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
          <p className="text-blue-700 text-sm">
            <strong>What is the State Budget?</strong> Indiana's state budget represents all money the state government spends 
            annually, including K-12 education funding, Medicaid programs, higher education, public safety, infrastructure, and state operations. 
            Indiana operates under a constitutional requirement to maintain a balanced budget with strong reserve funds.
          </p>
        </div>
      </div>

      {/* Top Level Financial Stats */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl p-6 text-white relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-sm font-medium text-blue-200 mb-1">Annual Budget</h3>
            <p className="text-2xl font-bold mb-2">$19.1B</p>
            <div className="flex items-center text-blue-200 text-xs">
              <span className="mr-2">📊</span>
              <span>FY 2025 Indiana</span>
            </div>
          </div>
          <div className="absolute -right-8 -bottom-8 text-6xl text-blue-300 opacity-20">💰</div>
        </div>
        
        <div className="bg-gradient-to-br from-green-500 to-green-700 rounded-xl p-6 text-white relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-sm font-medium text-green-200 mb-1">Budget Reserves</h3>
            <p className="text-2xl font-bold mb-2">$2.9B</p>
            <div className="w-full bg-green-300 bg-opacity-30 rounded-full h-2 mb-2">
              <div className="bg-white h-2 rounded-full w-[85%]"></div>
            </div>
            <div className="text-green-200 text-xs">15.3% reserve ratio - AAA rated</div>
          </div>
          <div className="absolute -right-8 -bottom-8 text-6xl text-green-300 opacity-20">🏆</div>
        </div>
        
        <div className="bg-gradient-to-br from-purple-500 to-purple-700 rounded-xl p-6 text-white relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-sm font-medium text-purple-200 mb-1">Revenue</h3>
            <p className="text-2xl font-bold mb-2">$19.3B</p>
            <div className="flex items-center text-purple-200 text-xs">
              <span className="mr-2">💳</span>
              <span>Total collected</span>
            </div>
          </div>
          <div className="absolute -right-8 -bottom-8 text-6xl text-purple-300 opacity-20">💵</div>
        </div>
        
        <div className="bg-gradient-to-br from-yellow-500 to-orange-600 rounded-xl p-6 text-white relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-sm font-medium text-yellow-200 mb-1">Budget Balance</h3>
            <p className="text-2xl font-bold mb-2">+$200M</p>
            <div className="w-full bg-yellow-300 bg-opacity-30 rounded-full h-2 mb-2">
              <div className="bg-white h-2 rounded-full w-[75%]"></div>
            </div>
            <div className="text-yellow-200 text-xs">Constitutional balanced budget</div>
          </div>
          <div className="absolute -right-8 -bottom-8 text-6xl text-yellow-300 opacity-20">⚖️</div>
        </div>
      </div>

      {/* Spending Categories Overview */}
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
              <strong>Largest priority:</strong> State tuition support for 289 public school districts, 
              teacher funding, and educational programs serving over 1 million Indiana students.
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
              <strong>Healthcare coverage:</strong> HIP 2.0 program covering 560,000 low-income adults 
              with innovative health savings account model and traditional Medicaid services.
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
              <strong>Performance-based funding:</strong> Support for Purdue, Indiana University, 
              and other state institutions with metrics tied to graduation rates and student success.
            </p>
          </div>
        </div>
      </div>

      {/* Charts and Visualizations Section */}
      <div className="space-y-8">
        
        {/* Charts Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          
          {/* Chart 1: Indiana Budget Allocation Pie Chart */}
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
                  
                  {/* Higher Education - 11% */}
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
                  
                  {/* Public Safety - 8% */}
                  <circle
                    cx="21"
                    cy="21"
                    r="15.915"
                    fill="transparent"
                    stroke="#dc2626"
                    strokeWidth="2"
                    strokeDasharray="8 92"
                    strokeDashoffset="-79"
                  />
                  
                  {/* Other Programs - 13% */}
                  <circle
                    cx="21"
                    cy="21"
                    r="15.915"
                    fill="transparent"
                    stroke="#6b7280"
                    strokeWidth="2"
                    strokeDasharray="13 87"
                    strokeDashoffset="-87"
                  />
                </svg>
                
                {/* Center content */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900">$19.1B</div>
                    <div className="text-sm text-gray-600">Indiana Budget</div>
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
                <span>Public Safety (8%)</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-gray-600 rounded mr-2"></div>
                <span>Other (13%)</span>
              </div>
            </div>
          </div>

          {/* Chart 2: Revenue Sources Breakdown */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Indiana Revenue Sources</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-blue-700">Sales Tax</span>
                  <span className="text-sm font-bold text-blue-600">$6.1B (32%)</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-4">
                  <div className="bg-gradient-to-r from-blue-400 to-blue-600 h-4 rounded-full w-[32%] flex items-center justify-center">
                    <span className="text-white text-xs font-bold">32%</span>
                  </div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-green-700">Individual Income Tax</span>
                  <span className="text-sm font-bold text-green-600">$5.4B (28%)</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-4">
                  <div className="bg-gradient-to-r from-green-400 to-green-600 h-4 rounded-full w-[28%] flex items-center justify-center">
                    <span className="text-white text-xs font-bold">28%</span>
                  </div>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-purple-700">Federal Transfers</span>
                  <span className="text-sm font-bold text-purple-600">$2.9B (15%)</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-4">
                  <div className="bg-gradient-to-r from-purple-400 to-purple-600 h-4 rounded-full w-[15%] flex items-center justify-center">
                    <span className="text-white text-xs font-bold">15%</span>
                  </div>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-orange-700">Corporate Income Tax</span>
                  <span className="text-sm font-bold text-orange-600">$1.5B (8%)</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-4">
                  <div className="bg-gradient-to-r from-orange-400 to-orange-600 h-4 rounded-full w-[8%] flex items-center justify-center">
                    <span className="text-white text-xs font-bold">8%</span>
                  </div>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">Other Revenue</span>
                  <span className="text-sm font-bold text-gray-600">$3.4B (17%)</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-4">
                  <div className="bg-gradient-to-r from-gray-400 to-gray-600 h-4 rounded-full w-[17%] flex items-center justify-center">
                    <span className="text-white text-xs font-bold">17%</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 bg-green-50 p-3 rounded-lg border-l-4 border-green-500">
              <p className="text-xs text-green-700">
                <strong>Balanced Revenue Mix:</strong> Indiana maintains diverse revenue sources with 
                heavy reliance on consumption taxes and balanced income tax structure.
              </p>
            </div>
          </div>

          {/* Chart 3: Education Funding Breakdown */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Education Funding Breakdown ($7.8B)</h3>
            <div className="space-y-4">
              <div className="flex items-center">
                <div className="w-24 text-xs font-medium text-gray-900">Basic Grant</div>
                <div className="flex-1 mx-2">
                  <div className="w-full bg-gray-200 rounded-full h-4">
                    <div className="bg-gradient-to-r from-blue-500 to-blue-600 h-4 rounded-full w-[62%] flex items-center justify-end pr-1">
                      <span className="text-white text-xs font-bold">62%</span>
                    </div>
                  </div>
                </div>
                <div className="w-16 text-xs font-semibold text-gray-900">$4.8B</div>
              </div>

              <div className="flex items-center">
                <div className="w-24 text-xs font-medium text-gray-900">Complexity</div>
                <div className="flex-1 mx-2">
                  <div className="w-full bg-gray-200 rounded-full h-4">
                    <div className="bg-gradient-to-r from-green-500 to-green-600 h-4 rounded-full w-[15%] flex items-center justify-end pr-1">
                      <span className="text-white text-xs font-bold">15%</span>
                    </div>
                  </div>
                </div>
                <div className="w-16 text-xs font-semibold text-gray-900">$1.2B</div>
              </div>

              <div className="flex items-center">
                <div className="w-24 text-xs font-medium text-gray-900">Special Ed</div>
                <div className="flex-1 mx-2">
                  <div className="w-full bg-gray-200 rounded-full h-4">
                    <div className="bg-gradient-to-r from-purple-500 to-purple-600 h-4 rounded-full w-[12%] flex items-center justify-end pr-1">
                      <span className="text-white text-xs font-bold">12%</span>
                    </div>
                  </div>
                </div>
                <div className="w-16 text-xs font-semibold text-gray-900">$940M</div>
              </div>

              <div className="flex items-center">
                <div className="w-24 text-xs font-medium text-gray-900">Career Tech</div>
                <div className="flex-1 mx-2">
                  <div className="w-full bg-gray-200 rounded-full h-4">
                    <div className="bg-gradient-to-r from-orange-500 to-orange-600 h-4 rounded-full w-[6%] flex items-center justify-end pr-1">
                      <span className="text-white text-xs font-bold">6%</span>
                    </div>
                  </div>
                </div>
                <div className="w-16 text-xs font-semibold text-gray-900">$470M</div>
              </div>

              <div className="flex items-center">
                <div className="w-24 text-xs font-medium text-gray-900">Other</div>
                <div className="flex-1 mx-2">
                  <div className="w-full bg-gray-200 rounded-full h-4">
                    <div className="bg-gradient-to-r from-gray-500 to-gray-600 h-4 rounded-full w-[5%] flex items-center justify-end pr-1">
                      <span className="text-white text-xs font-bold">5%</span>
                    </div>
                  </div>
                </div>
                <div className="w-16 text-xs font-semibold text-gray-900">$390M</div>
              </div>
            </div>

            <div className="mt-4 bg-blue-50 p-3 rounded-lg">
              <p className="text-xs text-blue-700">
                <strong>Formula-based funding:</strong> Indiana uses a complexity index to ensure adequate 
                funding for schools serving disadvantaged students while maintaining equity across districts.
              </p>
            </div>
          </div>

          {/* Chart 4: Medicaid Enrollment Growth */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Medicaid Enrollment Trend</h3>
            <div className="relative h-48">
              <svg className="w-full h-full" viewBox="0 0 400 180">
                {/* Grid lines */}
                <defs>
                  <pattern id="grid" width="40" height="36" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 36" fill="none" stroke="#e5e7eb" strokeWidth="0.5"/>
                  </pattern>
                </defs>
                <rect width="400" height="180" fill="url(#grid)" />
                
                {/* Traditional Medicaid line */}
                <polyline
                  fill="none"
                  stroke="#059669"
                  strokeWidth="3"
                  points="40,120 80,115 120,110 160,105 200,100 240,95 280,90 320,85 360,80"
                />
                
                {/* HIP 2.0 line */}
                <polyline
                  fill="none"
                  stroke="#2563eb"
                  strokeWidth="3"
                  points="160,140 200,120 240,100 280,85 320,70 360,60"
                />
                
                {/* Data points */}
                <circle cx="40" cy="120" r="3" fill="#059669" />
                <circle cx="80" cy="115" r="3" fill="#059669" />
                <circle cx="120" cy="110" r="3" fill="#059669" />
                <circle cx="160" cy="105" r="3" fill="#059669" />
                <circle cx="200" cy="100" r="3" fill="#059669" />
                <circle cx="240" cy="95" r="3" fill="#059669" />
                <circle cx="280" cy="90" r="3" fill="#059669" />
                <circle cx="320" cy="85" r="3" fill="#059669" />
                <circle cx="360" cy="80" r="3" fill="#059669" />

                <circle cx="160" cy="140" r="3" fill="#2563eb" />
                <circle cx="200" cy="120" r="3" fill="#2563eb" />
                <circle cx="240" cy="100" r="3" fill="#2563eb" />
                <circle cx="280" cy="85" r="3" fill="#2563eb" />
                <circle cx="320" cy="70" r="3" fill="#2563eb" />
                <circle cx="360" cy="60" r="3" fill="#2563eb" />
                
                {/* Y-axis labels */}
                <text x="15" y="25" fontSize="10" fill="#6b7280">600k</text>
                <text x="15" y="60" fontSize="10" fill="#6b7280">450k</text>
                <text x="15" y="95" fontSize="10" fill="#6b7280">300k</text>
                <text x="15" y="130" fontSize="10" fill="#6b7280">150k</text>
                <text x="15" y="165" fontSize="10" fill="#6b7280">0k</text>
                
                {/* X-axis labels */}
                <text x="35" y="170" fontSize="9" fill="#6b7280">2015</text>
                <text x="115" y="170" fontSize="9" fill="#6b7280">2017</text>
                <text x="195" y="170" fontSize="9" fill="#6b7280">2019</text>
                <text x="275" y="170" fontSize="9" fill="#6b7280">2021</text>
                <text x="355" y="170" fontSize="9" fill="#6b7280">2023</text>
              </svg>
            </div>

            <div className="mt-4 flex justify-between">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-green-600 rounded mr-2"></div>
                <span className="text-xs">Traditional Medicaid</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-blue-600 rounded mr-2"></div>
                <span className="text-xs">HIP 2.0 (Adults)</span>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-4 text-xs">
              <div className="bg-green-50 p-2 rounded">
                <div className="font-medium text-green-800">Traditional Growth</div>
                <div className="text-green-700">Steady enrollment of children, elderly, disabled</div>
              </div>
              <div className="bg-blue-50 p-2 rounded">
                <div className="font-medium text-blue-800">HIP 2.0 Success</div>
                <div className="text-blue-700">Innovative model covers working adults</div>
              </div>
            </div>
          </div>

          {/* Chart 5: Budget Reserves History */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Budget Reserves & Financial Strength</h3>
            
            {/* Reserve Gauge */}
            <div className="flex justify-center mb-6">
              <div className="relative">
                <svg width="200" height="120" viewBox="0 0 200 120">
                  {/* Background arc */}
                  <path
                    d="M 20 100 A 80 80 0 0 1 180 100"
                    fill="none"
                    stroke="#e5e7eb"
                    strokeWidth="12"
                  />
                  {/* Progress arc (15.3% = about 55 degrees out of 180) */}
                  <path
                    d="M 20 100 A 80 80 0 0 1 115 30"
                    fill="none"
                    stroke="#059669"
                    strokeWidth="12"
                  />
                  {/* Center text */}
                  <text x="100" y="85" textAnchor="middle" className="text-2xl font-bold" fill="#059669">15.3%</text>
                  <text x="100" y="100" textAnchor="middle" className="text-sm" fill="#6b7280">Reserve Ratio</text>
                </svg>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">$2.9B</div>
                <div className="text-sm text-gray-600">Total Reserves</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">AAA</div>
                <div className="text-sm text-gray-600">Credit Rating</div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 text-xs">
              <div className="bg-green-50 p-3 rounded">
                <div className="font-medium text-green-800">Financial Stability</div>
                <div className="text-green-700">Reserves exceed 15% benchmark for financial security</div>
              </div>
              <div className="bg-blue-50 p-3 rounded">
                <div className="font-medium text-blue-800">Credit Excellence</div>
                <div className="text-blue-700">AAA rating from Moody's, S&P, and Fitch rating agencies</div>
              </div>
            </div>
          </div>

          {/* Chart 6: Per Capita Spending Comparison */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Per Capita Spending vs. Neighboring States</h3>
            <div className="space-y-4">
              <div className="flex items-center">
                <div className="w-20 text-xs font-medium text-gray-900">Illinois</div>
                <div className="flex-1 mx-2">
                  <div className="w-full bg-gray-200 rounded-full h-4">
                    <div className="bg-gradient-to-r from-red-400 to-red-600 h-4 rounded-full w-[85%] flex items-center justify-end pr-1">
                      <span className="text-white text-xs font-bold">$4,850</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center">
                <div className="w-20 text-xs font-medium text-gray-900">Michigan</div>
                <div className="flex-1 mx-2">
                  <div className="w-full bg-gray-200 rounded-full h-4">
                    <div className="bg-gradient-to-r from-orange-400 to-orange-600 h-4 rounded-full w-[78%] flex items-center justify-end pr-1">
                      <span className="text-white text-xs font-bold">$4,450</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center">
                <div className="w-20 text-xs font-medium text-gray-900">Ohio</div>
                <div className="flex-1 mx-2">
                  <div className="w-full bg-gray-200 rounded-full h-4">
                    <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 h-4 rounded-full w-[68%] flex items-center justify-end pr-1">
                      <span className="text-white text-xs font-bold">$3,890</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center border-2 border-blue-500 rounded-lg p-1">
                <div className="w-20 text-xs font-bold text-blue-900">Indiana</div>
                <div className="flex-1 mx-2">
                  <div className="w-full bg-blue-100 rounded-full h-4">
                    <div className="bg-gradient-to-r from-blue-500 to-blue-700 h-4 rounded-full w-[50%] flex items-center justify-end pr-1">
                      <span className="text-white text-xs font-bold">$2,810</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center">
                <div className="w-20 text-xs font-medium text-gray-900">Kentucky</div>
                <div className="flex-1 mx-2">
                  <div className="w-full bg-gray-200 rounded-full h-4">
                    <div className="bg-gradient-to-r from-green-400 to-green-600 h-4 rounded-full w-[45%] flex items-center justify-end pr-1">
                      <span className="text-white text-xs font-bold">$2,570</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 bg-blue-50 p-3 rounded-lg border-l-4 border-blue-500">
              <p className="text-xs text-blue-700">
                <strong>Efficient Government:</strong> Indiana delivers essential services at lower per-capita cost 
                while maintaining strong credit ratings and adequate reserve funds.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Marion County Connection Section */}
      <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-8 mb-8 border border-gray-200">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Local Government in Indiana</h2>
        <div className="grid lg:grid-cols-2 gap-8">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Marion County (Indianapolis)</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-white rounded-lg shadow-sm">
                <span className="text-sm font-medium text-purple-900">Total Budget</span>
                <span className="text-sm font-bold text-purple-700">$1.4B annually</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-white rounded-lg shadow-sm">
                <span className="text-sm font-medium text-blue-900">Population Served</span>
                <span className="text-sm font-bold text-blue-700">968,000 residents</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-white rounded-lg shadow-sm">
                <span className="text-sm font-medium text-green-900">Property Tax Rate</span>
                <span className="text-sm font-bold text-green-700">2.44% effective rate</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Other Major Counties</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between p-2 bg-white rounded">
                <span>Lake County (Gary/Hammond)</span>
                <span className="font-semibold">$890M</span>
              </div>
              <div className="flex justify-between p-2 bg-white rounded">
                <span>Allen County (Fort Wayne)</span>
                <span className="font-semibold">$650M</span>
              </div>
              <div className="flex justify-between p-2 bg-white rounded">
                <span>Hamilton County (Carmel/Fishers)</span>
                <span className="font-semibold">$580M</span>
              </div>
              <div className="flex justify-between p-2 bg-white rounded">
                <span>St. Joseph County (South Bend)</span>
                <span className="font-semibold">$420M</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 text-center">
          <Link 
            href="/budget/county/marion"
            className="inline-flex items-center px-6 py-3 bg-purple-600 text-white text-lg font-semibold rounded-lg hover:bg-purple-700 transition-colors"
          >
            📊 Explore Marion County Budget Details →
          </Link>
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-8 text-center border border-gray-200">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Explore More Government Budget Analysis</h2>
        <p className="text-lg text-gray-600 mb-6 max-w-3xl mx-auto">
          Dive deeper into specific areas of Indiana government spending and explore how your tax dollars 
          are allocated across different levels of government, from state programs to local county services.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 justify-center max-w-4xl mx-auto">
          <Link 
            href="/budget/state/indiana"
            className="inline-flex items-center px-6 py-4 bg-blue-600 text-white text-lg font-semibold rounded-lg hover:bg-blue-700 transition-colors"
          >
            📊 Complete Indiana Analysis
          </Link>
          <Link 
            href="/budget/county/marion"
            className="inline-flex items-center px-6 py-4 bg-purple-600 text-white text-lg font-semibold rounded-lg hover:bg-purple-700 transition-colors"
          >
            🏢 Marion County Budget
          </Link>
          <Link 
            href="/budget/federal"
            className="inline-flex items-center px-6 py-4 bg-green-600 text-white text-lg font-semibold rounded-lg hover:bg-green-700 transition-colors"
          >
            🇺🇸 Federal Budget Analysis
          </Link>
        </div>
        
        <div className="mt-8 text-center">
          <div className="inline-flex items-center px-4 py-2 bg-yellow-100 text-yellow-800 text-sm rounded-full">
            <span className="mr-2">💡</span>
            <span>Understanding budgets helps you make informed decisions as a citizen and voter</span>
          </div>
        </div>
      </div>
    </div>
    <Footer variant="state" />
    </>
  );
}