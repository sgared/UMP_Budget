'use client'

import Footer from '../../../components/Footer';

export default function FederalBudgetPage() {
  return (
    <>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header Section */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Federal Budget Dashboard FY 2025
        </h1>
        <p className="text-xl text-gray-600 mb-6">
          Comprehensive analysis of $6.3 trillion in federal spending across all departments and programs
        </p>
        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
          <p className="text-blue-700 text-sm">
            <strong>What is the Federal Budget?</strong> The federal budget represents all money the U.S. government spends in a fiscal year, 
            including mandatory programs, discretionary spending, and interest on debt. This affects everything from Social Security payments 
            to national defense and infrastructure investments.
          </p>
        </div>
      </div>

      {/* Top Level Financial Stats */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl p-6 text-white relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-sm font-medium text-blue-200 mb-1">Total Budget</h3>
            <p className="text-2xl font-bold mb-2">$6.3T</p>
            <div className="flex items-center text-blue-200 text-xs">
              <span className="mr-2">📊</span>
              <span>FY 2025 Total</span>
            </div>
          </div>
          <div className="absolute -right-8 -bottom-8 text-6xl text-blue-300 opacity-20">💰</div>
        </div>
        
        <div className="bg-gradient-to-br from-red-500 to-red-700 rounded-xl p-6 text-white relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-sm font-medium text-red-200 mb-1">Budget Spent</h3>
            <p className="text-2xl font-bold mb-2">$4.2T</p>
            <div className="w-full bg-red-300 bg-opacity-30 rounded-full h-2 mb-2">
              <div className="bg-white h-2 rounded-full w-[67%]"></div>
            </div>
            <div className="text-red-200 text-xs">67% of year elapsed</div>
          </div>
          <div className="absolute -right-8 -bottom-8 text-6xl text-red-300 opacity-20">📈</div>
        </div>
        
        <div className="bg-gradient-to-br from-purple-500 to-purple-700 rounded-xl p-6 text-white relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-sm font-medium text-purple-200 mb-1">Revenue</h3>
            <p className="text-2xl font-bold mb-2">$4.4T</p>
            <div className="flex items-center text-purple-200 text-xs">
              <span className="mr-2">💳</span>
              <span>Total collected</span>
            </div>
          </div>
          <div className="absolute -right-8 -bottom-8 text-6xl text-purple-300 opacity-20">💵</div>
        </div>
        
        <div className="bg-gradient-to-br from-yellow-500 to-orange-600 rounded-xl p-6 text-white relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-sm font-medium text-yellow-200 mb-1">Annual Deficit</h3>
            <p className="text-2xl font-bold mb-2">$1.9T</p>
            <div className="w-full bg-yellow-300 bg-opacity-30 rounded-full h-2 mb-2">
              <div className="bg-white h-2 rounded-full w-[22%]"></div>
            </div>
            <div className="text-yellow-200 text-xs">22% increase from 2024</div>
          </div>
          <div className="absolute -right-8 -bottom-8 text-6xl text-yellow-300 opacity-20">⚠️</div>
        </div>
      </div>

      {/* Spending Breakdown */}
      <div className="space-y-8">
        
        {/* Budget Categories Overview */}
        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center mb-4">
              <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
              <h3 className="text-xl font-semibold text-gray-900">Mandatory Spending</h3>
            </div>
            <p className="text-3xl font-bold text-green-600 mb-2">$3.8T</p>
            <p className="text-gray-600 text-sm mb-4">60% of total budget</p>
            <div className="bg-green-50 p-3 rounded-lg">
              <p className="text-xs text-green-700">
                <strong>Required by law:</strong> Social Security, Medicare, Medicaid, unemployment insurance, and other entitlement programs. 
                These payments are automatic and don't require annual approval.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center mb-4">
              <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
              <h3 className="text-xl font-semibold text-gray-900">Discretionary Spending</h3>
            </div>
            <p className="text-3xl font-bold text-red-600 mb-2">$1.8T</p>
            <p className="text-gray-600 text-sm mb-4">29% of total budget</p>
            <div className="bg-red-50 p-3 rounded-lg">
              <p className="text-xs text-red-700">
                <strong>Annual decisions:</strong> Defense, education, transportation, scientific research, and other programs 
                that Congress must approve each year through appropriations bills.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center mb-4">
              <div className="w-3 h-3 bg-orange-500 rounded-full mr-2"></div>
              <h3 className="text-xl font-semibold text-gray-900">Interest Payments</h3>
            </div>
            <p className="text-3xl font-bold text-orange-600 mb-2">$640B</p>
            <p className="text-gray-600 text-sm mb-4">10% of total budget</p>
            <div className="bg-orange-50 p-3 rounded-lg">
              <p className="text-xs text-orange-700">
                <strong>Debt service:</strong> Interest paid to bondholders who lent money to the government. 
                This is the fastest-growing category due to increasing debt and rising interest rates.
              </p>
            </div>
          </div>
        </div>

        {/* Charts and Visualizations Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          
          {/* Chart 1: Budget Allocation Pie Chart */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Federal Budget Allocation</h3>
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
                  
                  {/* Social Security - 22% */}
                  <circle
                    cx="21"
                    cy="21"
                    r="15.915"
                    fill="transparent"
                    stroke="#059669"
                    strokeWidth="2"
                    strokeDasharray="22 78"
                    strokeDashoffset="0"
                  />
                  
                  {/* Medicare - 16% */}
                  <circle
                    cx="21"
                    cy="21"
                    r="15.915"
                    fill="transparent"
                    stroke="#2563eb"
                    strokeWidth="2"
                    strokeDasharray="16 84"
                    strokeDashoffset="-22"
                  />
                  
                  {/* Defense - 13% */}
                  <circle
                    cx="21"
                    cy="21"
                    r="15.915"
                    fill="transparent"
                    stroke="#dc2626"
                    strokeWidth="2"
                    strokeDasharray="13 87"
                    strokeDashoffset="-38"
                  />
                  
                  {/* Interest - 10% */}
                  <circle
                    cx="21"
                    cy="21"
                    r="15.915"
                    fill="transparent"
                    stroke="#ea580c"
                    strokeWidth="2"
                    strokeDasharray="10 90"
                    strokeDashoffset="-51"
                  />
                  
                  {/* Medicaid - 10% */}
                  <circle
                    cx="21"
                    cy="21"
                    r="15.915"
                    fill="transparent"
                    stroke="#7c3aed"
                    strokeWidth="2"
                    strokeDasharray="10 90"
                    strokeDashoffset="-61"
                  />
                  
                  {/* Other - 29% */}
                  <circle
                    cx="21"
                    cy="21"
                    r="15.915"
                    fill="transparent"
                    stroke="#6b7280"
                    strokeWidth="2"
                    strokeDasharray="29 71"
                    strokeDashoffset="-71"
                  />
                </svg>
                
                {/* Center content */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900">$6.3T</div>
                    <div className="text-sm text-gray-600">Total Budget</div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Legend */}
            <div className="grid grid-cols-2 gap-2 mt-4 text-xs">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-green-600 rounded mr-2"></div>
                <span>Social Security (22%)</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-blue-600 rounded mr-2"></div>
                <span>Medicare (16%)</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-red-600 rounded mr-2"></div>
                <span>Defense (13%)</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-orange-600 rounded mr-2"></div>
                <span>Interest (10%)</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-purple-600 rounded mr-2"></div>
                <span>Medicaid (10%)</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-gray-600 rounded mr-2"></div>
                <span>Other (29%)</span>
              </div>
            </div>
          </div>

          {/* Chart 2: Revenue vs Spending Comparison */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Revenue vs Spending</h3>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-green-700">Revenue</span>
                  <span className="text-sm font-bold text-green-600">$4.4T</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-6">
                  <div className="bg-gradient-to-r from-green-400 to-green-600 h-6 rounded-full w-[70%] flex items-center justify-center">
                    <span className="text-white text-xs font-bold">Revenue: $4.4T</span>
                  </div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-red-700">Spending</span>
                  <span className="text-sm font-bold text-red-600">$6.3T</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-6">
                  <div className="bg-gradient-to-r from-red-400 to-red-600 h-6 rounded-full w-full flex items-center justify-center">
                    <span className="text-white text-xs font-bold">Spending: $6.3T</span>
                  </div>
                </div>
              </div>

              <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-medium text-red-900">Annual Deficit</span>
                  <span className="text-lg font-bold text-red-700">$1.9T</span>
                </div>
                <p className="text-xs text-red-700">
                  The government spends $1.90 trillion more than it collects, adding to the national debt.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="text-center">
                  <div className="text-lg font-bold text-green-600">30%</div>
                  <div className="text-xs text-gray-600">Deficit as % of spending</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-blue-600">6.0%</div>
                  <div className="text-xs text-gray-600">Deficit as % of GDP</div>
                </div>
              </div>
            </div>
          </div>

          {/* Chart 3: Historical Deficit Trend */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Federal Deficit Trend (2015-2025)</h3>
            <div className="relative h-48">
              <svg className="w-full h-full" viewBox="0 0 400 180">
                {/* Grid lines */}
                <defs>
                  <pattern id="grid" width="40" height="36" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 36" fill="none" stroke="#e5e7eb" strokeWidth="0.5"/>
                  </pattern>
                </defs>
                <rect width="400" height="180" fill="url(#grid)" />
                
                {/* Deficit line */}
                <polyline
                  fill="none"
                  stroke="#ef4444"
                  strokeWidth="3"
                  points="40,120 80,110 120,140 160,60 200,50 240,45 280,55 320,70 360,85"
                />
                
                {/* Data points */}
                <circle cx="40" cy="120" r="3" fill="#ef4444" />
                <circle cx="80" cy="110" r="3" fill="#ef4444" />
                <circle cx="120" cy="140" r="3" fill="#ef4444" />
                <circle cx="160" cy="60" r="3" fill="#ef4444" />
                <circle cx="200" cy="50" r="3" fill="#ef4444" />
                <circle cx="240" cy="45" r="3" fill="#ef4444" />
                <circle cx="280" cy="55" r="3" fill="#ef4444" />
                <circle cx="320" cy="70" r="3" fill="#ef4444" />
                <circle cx="360" cy="85" r="3" fill="#ef4444" />
                
                {/* Y-axis labels */}
                <text x="15" y="25" fontSize="10" fill="#6b7280">$3T</text>
                <text x="15" y="50" fontSize="10" fill="#6b7280">$2T</text>
                <text x="15" y="75" fontSize="10" fill="#6b7280">$1T</text>
                <text x="15" y="100" fontSize="10" fill="#6b7280">$0</text>
                <text x="15" y="125" fontSize="10" fill="#6b7280">-$1T</text>
                <text x="15" y="150" fontSize="10" fill="#6b7280">-$2T</text>
                
                {/* X-axis labels */}
                <text x="35" y="170" fontSize="9" fill="#6b7280">2015</text>
                <text x="115" y="170" fontSize="9" fill="#6b7280">2017</text>
                <text x="195" y="170" fontSize="9" fill="#6b7280">2019</text>
                <text x="275" y="170" fontSize="9" fill="#6b7280">2021</text>
                <text x="355" y="170" fontSize="9" fill="#6b7280">2023</text>
              </svg>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-4 text-xs">
              <div className="bg-yellow-50 p-2 rounded">
                <div className="font-medium text-yellow-800">COVID Impact</div>
                <div className="text-yellow-700">2020-2021 saw record deficits due to pandemic spending</div>
              </div>
              <div className="bg-blue-50 p-2 rounded">
                <div className="font-medium text-blue-800">Economic Growth</div>
                <div className="text-blue-700">Strong economy reduced deficits 2017-2019</div>
              </div>
              <div className="bg-red-50 p-2 rounded">
                <div className="font-medium text-red-800">Structural Issues</div>
                <div className="text-red-700">Deficits persist even with economic recovery</div>
              </div>
            </div>
          </div>

          {/* Chart 4: Department Spending Breakdown */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Discretionary Spending by Department</h3>
            <div className="space-y-3">
              <div className="flex items-center">
                <div className="w-24 text-xs font-medium text-gray-900">Defense</div>
                <div className="flex-1 mx-2">
                  <div className="w-full bg-gray-200 rounded-full h-4">
                    <div className="bg-gradient-to-r from-red-500 to-red-600 h-4 rounded-full w-[45%] flex items-center justify-end pr-1">
                      <span className="text-white text-xs font-bold">45%</span>
                    </div>
                  </div>
                </div>
                <div className="w-16 text-xs font-semibold text-gray-900">$816B</div>
              </div>

              <div className="flex items-center">
                <div className="w-24 text-xs font-medium text-gray-900">Health/HHS</div>
                <div className="flex-1 mx-2">
                  <div className="w-full bg-gray-200 rounded-full h-4">
                    <div className="bg-gradient-to-r from-blue-500 to-blue-600 h-4 rounded-full w-[12%] flex items-center justify-end pr-1">
                      <span className="text-white text-xs font-bold">12%</span>
                    </div>
                  </div>
                </div>
                <div className="w-16 text-xs font-semibold text-gray-900">$216B</div>
              </div>

              <div className="flex items-center">
                <div className="w-24 text-xs font-medium text-gray-900">Education</div>
                <div className="flex-1 mx-2">
                  <div className="w-full bg-gray-200 rounded-full h-4">
                    <div className="bg-gradient-to-r from-green-500 to-green-600 h-4 rounded-full w-[8%] flex items-center justify-end pr-1">
                      <span className="text-white text-xs font-bold">8%</span>
                    </div>
                  </div>
                </div>
                <div className="w-16 text-xs font-semibold text-gray-900">$144B</div>
              </div>

              <div className="flex items-center">
                <div className="w-24 text-xs font-medium text-gray-900">Veterans</div>
                <div className="flex-1 mx-2">
                  <div className="w-full bg-gray-200 rounded-full h-4">
                    <div className="bg-gradient-to-r from-purple-500 to-purple-600 h-4 rounded-full w-[7%] flex items-center justify-end pr-1">
                      <span className="text-white text-xs font-bold">7%</span>
                    </div>
                  </div>
                </div>
                <div className="w-16 text-xs font-semibold text-gray-900">$126B</div>
              </div>

              <div className="flex items-center">
                <div className="w-24 text-xs font-medium text-gray-900">Transport</div>
                <div className="flex-1 mx-2">
                  <div className="w-full bg-gray-200 rounded-full h-4">
                    <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 h-4 rounded-full w-[4%] flex items-center justify-end pr-1">
                      <span className="text-white text-xs font-bold">4%</span>
                    </div>
                  </div>
                </div>
                <div className="w-16 text-xs font-semibold text-gray-900">$72B</div>
              </div>

              <div className="flex items-center">
                <div className="w-24 text-xs font-medium text-gray-900">Homeland</div>
                <div className="flex-1 mx-2">
                  <div className="w-full bg-gray-200 rounded-full h-4">
                    <div className="bg-gradient-to-r from-orange-500 to-orange-600 h-4 rounded-full w-[3%] flex items-center justify-end pr-1">
                      <span className="text-white text-xs font-bold">3%</span>
                    </div>
                  </div>
                </div>
                <div className="w-16 text-xs font-semibold text-gray-900">$54B</div>
              </div>

              <div className="flex items-center">
                <div className="w-24 text-xs font-medium text-gray-900">Other</div>
                <div className="flex-1 mx-2">
                  <div className="w-full bg-gray-200 rounded-full h-4">
                    <div className="bg-gradient-to-r from-gray-500 to-gray-600 h-4 rounded-full w-[21%] flex items-center justify-center">
                      <span className="text-white text-xs font-bold">21%</span>
                    </div>
                  </div>
                </div>
                <div className="w-16 text-xs font-semibold text-gray-900">$378B</div>
              </div>
            </div>
          </div>

          {/* Chart 5: Tax Revenue Sources */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Federal Revenue Sources ($4.4T)</h3>
            <div className="relative">
              {/* Stacked bar visualization */}
              <div className="w-full bg-gray-200 rounded-lg h-16 flex overflow-hidden">
                <div className="bg-gradient-to-r from-blue-500 to-blue-600 w-[50%] flex items-center justify-center">
                  <span className="text-white text-xs font-bold">Individual Income Tax</span>
                </div>
                <div className="bg-gradient-to-r from-green-500 to-green-600 w-[36%] flex items-center justify-center">
                  <span className="text-white text-xs font-bold">Payroll Tax</span>
                </div>
                <div className="bg-gradient-to-r from-purple-500 to-purple-600 w-[10%] flex items-center justify-center">
                  <span className="text-white text-xs font-bold">Corp</span>
                </div>
                <div className="bg-gradient-to-r from-gray-500 to-gray-600 w-[4%] flex items-center justify-center">
                  <span className="text-white text-xs font-bold">Other</span>
                </div>
              </div>
              
              {/* Legend with amounts */}
              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="flex items-center justify-between bg-blue-50 p-2 rounded">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-blue-600 rounded mr-2"></div>
                    <span className="text-xs font-medium">Individual Income</span>
                  </div>
                  <span className="text-xs font-bold text-blue-600">$2.2T (50%)</span>
                </div>
                <div className="flex items-center justify-between bg-green-50 p-2 rounded">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-green-600 rounded mr-2"></div>
                    <span className="text-xs font-medium">Payroll Taxes</span>
                  </div>
                  <span className="text-xs font-bold text-green-600">$1.6T (36%)</span>
                </div>
                <div className="flex items-center justify-between bg-purple-50 p-2 rounded">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-purple-600 rounded mr-2"></div>
                    <span className="text-xs font-medium">Corporate Tax</span>
                  </div>
                  <span className="text-xs font-bold text-purple-600">$420B (10%)</span>
                </div>
                <div className="flex items-center justify-between bg-gray-50 p-2 rounded">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-gray-600 rounded mr-2"></div>
                    <span className="text-xs font-medium">Other Revenue</span>
                  </div>
                  <span className="text-xs font-bold text-gray-600">$180B (4%)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Chart 6: Debt and Interest Growth */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">National Debt & Interest Payments</h3>
            <div className="space-y-6">
              {/* Debt gauge */}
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
                      stroke="#ef4444"
                      strokeWidth="3"
                      strokeDasharray="85, 100"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center flex-col">
                    <span className="text-lg font-bold text-red-600">126%</span>
                    <span className="text-xs text-gray-600">of GDP</span>
                  </div>
                </div>
                <div className="mt-2">
                  <div className="text-2xl font-bold text-red-600">$33.7T</div>
                  <div className="text-sm text-gray-600">Total National Debt</div>
                </div>
              </div>

              {/* Interest trends */}
              <div className="space-y-3">
                <div className="bg-yellow-50 p-3 rounded-lg">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-medium text-yellow-900">Interest Rate</span>
                    <span className="text-sm font-bold text-yellow-700">4.8%</span>
                  </div>
                  <div className="text-xs text-yellow-700">Average rate on federal debt (up from 1.6% in 2021)</div>
                </div>
                
                <div className="bg-orange-50 p-3 rounded-lg">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-medium text-orange-900">Annual Interest</span>
                    <span className="text-sm font-bold text-orange-700">$640B</span>
                  </div>
                  <div className="text-xs text-orange-700">Projected to exceed $1T by 2030 if trends continue</div>
                </div>
              </div>
            </div>
          </div>

          {/* Chart 7: Spending Growth Rates */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Program Growth Rates (Annual %)</h3>
            <div className="space-y-4">
              
              <div className="flex items-center">
                <div className="w-28 text-sm font-medium text-gray-900">Interest on Debt</div>
                <div className="flex-1 mx-3">
                  <div className="w-full bg-gray-200 rounded-full h-6">
                    <div className="bg-gradient-to-r from-red-500 to-red-600 h-6 rounded-full w-[87%] flex items-center justify-center">
                      <span className="text-white text-xs font-bold">+35% annually</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center">
                <div className="w-28 text-sm font-medium text-gray-900">Medicare</div>
                <div className="flex-1 mx-3">
                  <div className="w-full bg-gray-200 rounded-full h-6">
                    <div className="bg-gradient-to-r from-orange-500 to-orange-600 h-6 rounded-full w-[23%] flex items-center justify-center">
                      <span className="text-white text-xs font-bold">+8%</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center">
                <div className="w-28 text-sm font-medium text-gray-900">Social Security</div>
                <div className="flex-1 mx-3">
                  <div className="w-full bg-gray-200 rounded-full h-6">
                    <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 h-6 rounded-full w-[17%] flex items-center justify-center">
                      <span className="text-white text-xs font-bold">+6%</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center">
                <div className="w-28 text-sm font-medium text-gray-900">Medicaid</div>
                <div className="flex-1 mx-3">
                  <div className="w-full bg-gray-200 rounded-full h-6">
                    <div className="bg-gradient-to-r from-purple-500 to-purple-600 h-6 rounded-full w-[13%] flex items-center justify-center">
                      <span className="text-white text-xs font-bold">+4%</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center">
                <div className="w-28 text-sm font-medium text-gray-900">Defense</div>
                <div className="flex-1 mx-3">
                  <div className="w-full bg-gray-200 rounded-full h-6">
                    <div className="bg-gradient-to-r from-blue-500 to-blue-600 h-6 rounded-full w-[8%] flex items-center justify-center">
                      <span className="text-white text-xs font-bold">+2%</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center">
                <div className="w-28 text-sm font-medium text-gray-900">Discretionary</div>
                <div className="flex-1 mx-3">
                  <div className="w-full bg-gray-200 rounded-full h-6">
                    <div className="bg-gradient-to-r from-gray-500 to-gray-600 h-6 rounded-full w-[3%] flex items-center justify-center">
                      <span className="text-white text-xs font-bold">+0%</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>
            <div className="mt-4 bg-red-50 p-3 rounded-lg">
              <p className="text-xs text-red-700">
                <strong>Sustainability Alert:</strong> Interest payments growing faster than the economy means 
                an increasing share of federal resources go to debt service rather than programs.
              </p>
            </div>
          </div>

          {/* Chart 8: Per Capita Impact */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Federal Budget Impact Per Person</h3>
            <div className="grid grid-cols-2 gap-6">
              
              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-4">Spending Per American</h4>
                <div className="space-y-3">
                  <div className="bg-green-50 p-3 rounded-lg">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-medium text-green-900">Social Security</span>
                      <span className="text-sm font-bold text-green-700">$4,200</span>
                    </div>
                  </div>
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-medium text-blue-900">Medicare</span>
                      <span className="text-sm font-bold text-blue-700">$3,000</span>
                    </div>
                  </div>
                  <div className="bg-red-50 p-3 rounded-lg">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-medium text-red-900">Defense</span>
                      <span className="text-sm font-bold text-red-700">$2,450</span>
                    </div>
                  </div>
                  <div className="bg-orange-50 p-3 rounded-lg">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-medium text-orange-900">Interest</span>
                      <span className="text-sm font-bold text-orange-700">$1,920</span>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-4">Taxes Per American</h4>
                <div className="space-y-3">
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-medium text-blue-900">Income Tax</span>
                      <span className="text-sm font-bold text-blue-700">$6,600</span>
                    </div>
                  </div>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-medium text-green-900">Payroll Tax</span>
                      <span className="text-sm font-bold text-green-700">$4,800</span>
                    </div>
                  </div>
                  <div className="bg-purple-50 p-3 rounded-lg">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-medium text-purple-900">Corporate Tax</span>
                      <span className="text-sm font-bold text-purple-700">$1,260</span>
                    </div>
                  </div>
                  
                  <div className="bg-red-50 p-3 rounded-lg border border-red-200">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-medium text-red-900">Deficit Per Person</span>
                      <span className="text-sm font-bold text-red-700">$5,700</span>
                    </div>
                    <div className="text-xs text-red-700 mt-1">Added to national debt annually</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-6 bg-yellow-50 p-4 rounded-lg border border-yellow-200">
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-800">$19,000</div>
                <div className="text-sm text-yellow-700">Total Federal Spending Per American</div>
                <div className="text-xs text-yellow-600 mt-1">Based on 333 million U.S. population</div>
              </div>
            </div>
          </div>

        </div>

        {/* Detailed Department Breakdown */}
        <div className="grid lg:grid-cols-2 gap-8">
          
          {/* Bar Chart with Details */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Major Program Spending</h3>
            <div className="space-y-6">
              
              {/* Social Security */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-900">Social Security</span>
                  <span className="text-sm font-bold text-green-600">$1.4T (22%)</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-4">
                  <div className="bg-gradient-to-r from-green-500 to-green-600 h-4 rounded-full w-[22%] flex items-center justify-end pr-2">
                    <span className="text-white text-xs font-bold">22%</span>
                  </div>
                </div>
                <div className="bg-green-50 p-3 rounded-lg">
                  <p className="text-xs text-green-700">
                    <strong>Beneficiaries:</strong> 67 million Americans receive retirement, disability, or survivor benefits. 
                    Average monthly payment: $1,907. Funded by payroll taxes from workers and employers.
                  </p>
                </div>
              </div>

              {/* Medicare */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-900">Medicare</span>
                  <span className="text-sm font-bold text-blue-600">$1.0T (16%)</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-4">
                  <div className="bg-gradient-to-r from-blue-500 to-blue-600 h-4 rounded-full w-[16%] flex items-center justify-end pr-2">
                    <span className="text-white text-xs font-bold">16%</span>
                  </div>
                </div>
                <div className="bg-blue-50 p-3 rounded-lg">
                  <p className="text-xs text-blue-700">
                    <strong>Coverage:</strong> Health insurance for 65+ million seniors and disabled individuals. 
                    Covers hospital care (Part A), medical services (Part B), and prescription drugs (Part D).
                  </p>
                </div>
              </div>

              {/* Defense */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-900">Defense</span>
                  <span className="text-sm font-bold text-red-600">$816B (13%)</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-4">
                  <div className="bg-gradient-to-r from-red-500 to-red-600 h-4 rounded-full w-[13%] flex items-center justify-end pr-1">
                    <span className="text-white text-xs font-bold">13%</span>
                  </div>
                </div>
                <div className="bg-red-50 p-3 rounded-lg">
                  <p className="text-xs text-red-700">
                    <strong>Operations:</strong> Military personnel (1.4M active duty), weapons systems, research & development, 
                    overseas operations, and veteran benefits. Largest discretionary spending category.
                  </p>
                </div>
              </div>

              {/* Interest on Debt */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-900">Interest on Debt</span>
                  <span className="text-sm font-bold text-orange-600">$640B (10%)</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-4">
                  <div className="bg-gradient-to-r from-orange-500 to-orange-600 h-4 rounded-full w-[10%] flex items-center justify-end pr-1">
                    <span className="text-white text-xs font-bold">10%</span>
                  </div>
                </div>
                <div className="bg-orange-50 p-3 rounded-lg">
                  <p className="text-xs text-orange-700">
                    <strong>National Debt:</strong> $33+ trillion total debt. Interest rates rising from near 0% to 5%+ 
                    means dramatically higher payments. Crowds out funding for other priorities.
                  </p>
                </div>
              </div>

              {/* Medicaid */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-900">Medicaid</span>
                  <span className="text-sm font-bold text-purple-600">$616B (10%)</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-4">
                  <div className="bg-gradient-to-r from-purple-500 to-purple-600 h-4 rounded-full w-[10%] flex items-center justify-end pr-1">
                    <span className="text-white text-xs font-bold">10%</span>
                  </div>
                </div>
                <div className="bg-purple-50 p-3 rounded-lg">
                  <p className="text-xs text-purple-700">
                    <strong>Joint Program:</strong> Federal-state partnership providing healthcare for 85+ million low-income individuals. 
                    Federal government pays 50-83% depending on state poverty levels.
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Revenue Sources */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Federal Revenue Sources ($4.4T)</h3>
            <div className="space-y-6">
              
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-900">Individual Income Tax</span>
                  <span className="text-sm font-bold text-blue-600">$2.2T (50%)</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div className="bg-blue-500 h-3 rounded-full w-[50%]"></div>
                </div>
                <div className="bg-blue-50 p-3 rounded-lg">
                  <p className="text-xs text-blue-700">
                    Progressive tax rates from 10% to 37%. Top 10% of earners pay ~70% of total income taxes. 
                    Includes taxes on wages, investments, and business income.
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-900">Payroll Taxes</span>
                  <span className="text-sm font-bold text-green-600">$1.6T (36%)</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div className="bg-green-500 h-3 rounded-full w-[36%]"></div>
                </div>
                <div className="bg-green-50 p-3 rounded-lg">
                  <p className="text-xs text-green-700">
                    Social Security (12.4%) and Medicare (2.9%) taxes on wages up to $160,200. 
                    Split 50/50 between employee and employer. Self-employed pay full amount.
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-900">Corporate Income Tax</span>
                  <span className="text-sm font-bold text-purple-600">$420B (10%)</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div className="bg-purple-500 h-3 rounded-full w-[10%]"></div>
                </div>
                <div className="bg-purple-50 p-3 rounded-lg">
                  <p className="text-xs text-purple-700">
                    21% flat rate on corporate profits. Many deductions available. 
                    Effective rates vary widely by industry and company size.
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-900">Other Revenue</span>
                  <span className="text-sm font-bold text-gray-600">$180B (4%)</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div className="bg-gray-500 h-3 rounded-full w-[4%]"></div>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-xs text-gray-700">
                    Estate taxes, excise taxes (gas, tobacco, alcohol), customs duties, 
                    Federal Reserve earnings, and fees for government services.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Detailed Program Analysis */}
        <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Budget Impact Analysis</h3>
          <div className="grid md:grid-cols-2 gap-8">
            
            <div>
              <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <span className="text-green-500 mr-2">📈</span>
                Fastest Growing Programs
              </h4>
              <div className="space-y-4">
                <div className="bg-red-50 p-4 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-red-900">Interest on Debt</span>
                    <span className="text-red-600 font-bold">+35% annually</span>
                  </div>
                  <p className="text-xs text-red-700">
                    Rising from $400B in 2021 to projected $640B in 2025. Federal Reserve interest rate increases 
                    mean much higher costs to service existing debt.
                  </p>
                </div>
                
                <div className="bg-orange-50 p-4 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-orange-900">Medicare</span>
                    <span className="text-orange-600 font-bold">+8% annually</span>
                  </div>
                  <p className="text-xs text-orange-700">
                    Aging population (10,000 Americans turn 65 daily) plus rising healthcare costs. 
                    Medicare trust fund projected to be insolvent by 2031 without reform.
                  </p>
                </div>
                
                <div className="bg-yellow-50 p-4 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-yellow-900">Social Security</span>
                    <span className="text-yellow-600 font-bold">+6% annually</span>
                  </div>
                  <p className="text-xs text-yellow-700">
                    Baby boomer retirements increasing beneficiary rolls. Trust fund projected to be 
                    depleted by 2034, triggering automatic 20% benefit cuts without Congressional action.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <span className="text-blue-500 mr-2">💡</span>
                Key Budget Challenges
              </h4>
              <div className="space-y-4">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="font-medium text-blue-900 mb-2">Structural Deficit</div>
                  <p className="text-xs text-blue-700">
                    Even with economic growth, spending on mandatory programs grows faster than revenue. 
                    Without changes, annual deficits will exceed $2 trillion by 2030.
                  </p>
                </div>
                
                <div className="bg-purple-50 p-4 rounded-lg">
                  <div className="font-medium text-purple-900 mb-2">Demographic Pressure</div>
                  <p className="text-xs text-purple-700">
                    Ratio of workers to retirees falling from 3.4:1 in 2000 to projected 2.4:1 by 2035. 
                    Fewer workers supporting each Social Security and Medicare beneficiary.
                  </p>
                </div>
                
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="font-medium text-gray-900 mb-2">Crowding Out Effect</div>
                  <p className="text-xs text-gray-700">
                    Growing mandatory spending and interest payments leave less room for discretionary investments 
                    in education, infrastructure, research, and other growth-enhancing programs.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Historical Context */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 border border-gray-100">
          <h4 className="text-lg font-semibold text-gray-900 mb-4">Historical Perspective</h4>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">20%</div>
              <div className="text-sm text-gray-600 mb-2">of GDP (2025)</div>
              <p className="text-xs text-gray-700">
                Federal spending as share of economy. Historical average is 20.3% since 1970.
              </p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">18%</div>
              <div className="text-sm text-gray-600 mb-2">of GDP (2025)</div>
              <p className="text-xs text-gray-700">
                Federal revenue as share of economy. Below the 18.5% historical average.
              </p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600">126%</div>
              <div className="text-sm text-gray-600 mb-2">of GDP (2025)</div>
              <p className="text-xs text-gray-700">
                National debt as share of economy. Highest level since World War II.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
    <Footer variant="federal" />
    </>
  );
}