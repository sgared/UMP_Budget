'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import Footer from '../../components/Footer'

export default function FederalHomePage() {
  const [userData, setUserData] = useState<any>(null)
  const router = useRouter()

  useEffect(() => {
    const data = localStorage.getItem('onboardingData')
    if (data) {
      setUserData(JSON.parse(data))
    }
  }, [])

  const federalOfficials = [
    {
      name: 'Donald Trump',
      position: 'President of the United States',
      department: 'Executive Branch',
      image: '👨‍💼',
      contact: 'president@whitehouse.gov'
    },
    {
      name: 'JD Vance',
      position: 'Vice President',
      department: 'Executive Branch',
      image: '👨‍💼',
      contact: 'vice.president@whitehouse.gov'
    },
    {
      name: 'Mike Johnson',
      position: 'Speaker of the House',
      department: 'House of Representatives',
      image: '👨‍✈️',
      contact: 'speaker@house.gov'
    }
  ]

  const upcomingMeetings = [
    {
      title: 'Congressional Session',
      date: 'January 9, 2025',
      time: '12:00 PM',
      topic: 'State of the Union Preparation'
    },
    {
      title: 'Senate Budget Committee',
      date: 'January 16, 2025', 
      time: '10:00 AM',
      topic: 'Federal Budget Review'
    }
  ]

  return (
    <div className="min-h-screen bg-purple-50 relative">
      
      <div className="relative z-10">
        {/* Header - Full width */}
        <div className="bg-gradient-to-r from-red-500 via-white to-blue-500 text-white relative">
          {/* Dark overlay for better text contrast */}
          <div className="absolute inset-0 bg-black bg-opacity-40"></div>
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
              <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold mb-2 text-white">
                  Welcome to Federal Government
                </h1>
                <p className="text-white text-lg font-medium">
                  Federal Officials
                </p>
              </div>
              <div className="hidden md:block text-right">
                <div className="mb-2">
                  <div className="text-sm text-white mb-1">Trump Administration</div>
                  <div className="text-lg font-bold text-white">22% Complete</div>
                </div>
                <div className="w-32 bg-white/30 rounded-full h-2 mb-1">
                  <div className="bg-white h-2 rounded-full w-[22%]"></div>
                </div>
                <div className="text-white text-xs">325 days in office</div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Light purple background wrapper for main content */}
        <div className="bg-purple-50 min-h-screen w-4/5 mx-auto relative">
          {/* Main Content */}
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Your Representatives */}
            <div className="mb-8">
          <div className="grid md:grid-cols-3 gap-4">
            {federalOfficials.map((official, index) => (
              <div key={index} className="bg-gradient-to-br from-purple-600 via-purple-500 to-purple-700 rounded-lg shadow-md p-4 relative">
                {/* Dark overlay for better text contrast */}
                <div className="absolute inset-0 bg-black bg-opacity-40 rounded-lg"></div>
                <div className="text-center relative z-10">
                  <div className="w-16 h-16 bg-gray-300 rounded-full mx-auto mb-3 flex items-center justify-center">
                    <span className="text-gray-500 text-sm">Photo</span>
                  </div>
                  <h3 className="text-base font-semibold text-white">{official.name}</h3>
                  <p className="text-white font-medium text-sm">{official.position}</p>
                  <p className="text-xs text-white/90">{official.department}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Articles */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Federal Government News</h2>
            <div className="flex space-x-4">
              <Link href="/county-home" className="text-gray-600 hover:text-blue-600 px-3 py-1 rounded-md transition-colors font-medium text-sm">
                County
              </Link>
              <Link href="/state-home" className="text-gray-600 hover:text-blue-600 px-3 py-1 rounded-md transition-colors font-medium text-sm">
                State
              </Link>
              <div className="bg-blue-100 px-3 py-1 rounded-md">
                <span className="text-blue-800 font-medium text-sm">Federal</span>
              </div>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="w-full h-32 bg-gray-200 rounded-lg mb-4 overflow-hidden">
                <img 
                  src="/api/placeholder/400/128" 
                  alt="White House" 
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">President Biden Signs Infrastructure Investment Act</h3>
              <p className="text-gray-600 text-sm mb-3">$1.2 trillion investment in roads, bridges, broadband, and clean energy infrastructure...</p>
              <p className="text-xs text-gray-500 mb-3">December 15, 2024 • White House</p>
              <button 
                onClick={() => router.push('/articles/infrastructure-investment-act')}
                className="text-blue-600 hover:text-blue-700 font-medium text-sm"
              >
                Read More →
              </button>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="w-full h-32 bg-gray-200 rounded-lg mb-4 overflow-hidden">
                <video 
                  className="w-full h-full object-cover" 
                  poster="/api/placeholder/400/128"
                  controls={false}
                  muted
                >
                  <source src="/videos/defense-budget-briefing.mp4" type="video/mp4" />
                </video>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Pentagon Announces 2025 Defense Budget Priorities</h3>
              <p className="text-gray-600 text-sm mb-3">$816 billion defense budget focuses on modernizing military technology and cybersecurity...</p>
              <p className="text-xs text-gray-500 mb-3">December 10, 2024 • Department of Defense</p>
              <button 
                onClick={() => router.push('/articles/defense-budget-2025')}
                className="text-blue-600 hover:text-blue-700 font-medium text-sm"
              >
                Read More →
              </button>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="w-full h-32 bg-gray-200 rounded-lg mb-4 overflow-hidden">
                <img 
                  src="/api/placeholder/400/128" 
                  alt="Social Security Administration" 
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Social Security Benefits Increase 3.2% for 2025</h3>
              <p className="text-gray-600 text-sm mb-3">Cost of living adjustment affects 67 million Social Security beneficiaries...</p>
              <p className="text-xs text-gray-500 mb-3">December 5, 2024 • Social Security Administration</p>
              <button 
                onClick={() => router.push('/articles/social-security-increase-2025')}
                className="text-blue-600 hover:text-blue-700 font-medium text-sm"
              >
                Read More →
              </button>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="w-full h-32 bg-gray-200 rounded-lg mb-4 overflow-hidden">
                <img 
                  src="/api/placeholder/400/128" 
                  alt="Congress Building" 
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Congress Passes Bipartisan Healthcare Reform</h3>
              <p className="text-gray-600 text-sm mb-3">New legislation aims to reduce prescription drug costs and expand Medicare coverage...</p>
              <p className="text-xs text-gray-500 mb-3">November 28, 2024 • U.S. Congress</p>
              <button 
                onClick={() => router.push('/articles/healthcare-reform-2024')}
                className="text-blue-600 hover:text-blue-700 font-medium text-sm"
              >
                Read More →
              </button>
            </div>
          </div>
        </div>

        {/* Federal Budget Dashboard */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Federal Budget Dashboard</h2>
          
          {/* Top Level Stats */}
          <div className="grid md:grid-cols-4 gap-4 mb-6">
            <div className="bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl p-6 text-white relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-sm font-medium text-blue-200 mb-1">Total Budget</h3>
                <p className="text-2xl font-bold mb-2">$6.3T</p>
                <div className="flex items-center text-blue-200 text-xs">
                  <span className="mr-2">📊</span>
                  <span>FY 2025</span>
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
                <h3 className="text-sm font-medium text-purple-200 mb-1">Cash Available</h3>
                <p className="text-2xl font-bold mb-2">$2.1T</p>
                <div className="flex items-center text-purple-200 text-xs">
                  <span className="mr-2">💳</span>
                  <span>Remaining funds</span>
                </div>
              </div>
              <div className="absolute -right-8 -bottom-8 text-6xl text-purple-300 opacity-20">💵</div>
            </div>
            
            <div className="bg-gradient-to-br from-yellow-500 to-orange-600 rounded-xl p-6 text-white relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-sm font-medium text-yellow-200 mb-1">Deficit</h3>
                <p className="text-2xl font-bold mb-2">$1.9T</p>
                <div className="w-full bg-yellow-300 bg-opacity-30 rounded-full h-2 mb-2">
                  <div className="bg-white h-2 rounded-full w-[22%]"></div>
                </div>
                <div className="text-yellow-200 text-xs">22% increase from last year</div>
              </div>
              <div className="absolute -right-8 -bottom-8 text-6xl text-yellow-300 opacity-20">⚠️</div>
            </div>
          </div>

          {/* Department Breakdown */}
          <div className="space-y-6">
            {/* Top Row - Monthly Spending and Budget Performance */}
            <div className="grid lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Monthly Spending</h4>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">This Month</span>
                      <span className="font-medium">$525B</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full w-[83%]"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">Last Month</span>
                      <span className="font-medium">$510B</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-gray-400 h-2 rounded-full w-[81%]"></div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Budget Performance</h4>
                <div className="text-center">
                  <div className="relative w-24 h-24 mx-auto mb-3">
                    <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 36 36">
                      <path
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="#e5e7eb"
                        strokeWidth="2"
                      />
                      <path
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="#dc2626"
                        strokeWidth="2"
                        strokeDasharray="22, 100"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-xl font-bold text-red-600">22%</span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600">Behind budget targets due to deficit</p>
                </div>
              </div>
            </div>

            {/* Bottom Row - Bar Chart and Donut Chart */}
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Bar Graph View */}
              <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                <h3 className="text-xl font-semibold text-gray-900 mb-6">Department Allocations - Bar Chart</h3>
                <div className="space-y-4">
                  {/* Social Security */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-900">Social Security</span>
                      <span className="text-sm font-bold text-green-600">$1.4T (22%)</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-4">
                      <div className="bg-gradient-to-r from-green-500 to-green-600 h-4 rounded-full w-[22%] flex items-center justify-end pr-2">
                        <span className="text-white text-xs font-bold">22%</span>
                      </div>
                    </div>
                  </div>

                  {/* Medicare */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-900">Medicare</span>
                      <span className="text-sm font-bold text-blue-600">$1.0T (16%)</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-4">
                      <div className="bg-gradient-to-r from-blue-500 to-blue-600 h-4 rounded-full w-[16%] flex items-center justify-end pr-2">
                        <span className="text-white text-xs font-bold">16%</span>
                      </div>
                    </div>
                  </div>

                  {/* Defense */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-900">Defense</span>
                      <span className="text-sm font-bold text-red-600">$816B (13%)</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-4">
                      <div className="bg-gradient-to-r from-red-500 to-red-600 h-4 rounded-full w-[13%] flex items-center justify-end pr-1">
                        <span className="text-white text-xs font-bold">13%</span>
                      </div>
                    </div>
                  </div>

                  {/* Interest on Debt */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-900">Interest on Debt</span>
                      <span className="text-sm font-bold text-orange-600">$640B (10%)</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-4">
                      <div className="bg-gradient-to-r from-orange-500 to-orange-600 h-4 rounded-full w-[10%] flex items-center justify-end pr-1">
                        <span className="text-white text-xs font-bold">10%</span>
                      </div>
                    </div>
                  </div>

                  {/* Education */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-900">Education</span>
                      <span className="text-sm font-bold text-purple-600">$79B (1.3%)</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-4">
                      <div className="bg-gradient-to-r from-purple-500 to-purple-600 h-4 rounded-full w-[1.3%]">
                        <span className="text-white text-xs font-bold ml-1">1.3%</span>
                      </div>
                    </div>
                  </div>

                  {/* Other Programs */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-900">Other Programs</span>
                      <span className="text-sm font-bold text-gray-600">$2.4T (38%)</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-4">
                      <div className="bg-gradient-to-r from-gray-500 to-gray-600 h-4 rounded-full w-[38%] flex items-center justify-center">
                        <span className="text-white text-xs font-bold">38%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Donut Chart View */}
              <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                <h3 className="text-xl font-semibold text-gray-900 mb-6">Department Allocations - Donut Chart</h3>
                <div className="flex items-center justify-between">
                  {/* Donut Chart */}
                  <div className="relative w-40 h-40">
                    <svg className="w-40 h-40 transform -rotate-90" viewBox="0 0 42 42">
                      {/* Background circle */}
                      <circle
                        cx="21"
                        cy="21"
                        r="15.915"
                        fill="transparent"
                        stroke="#e5e7eb"
                        strokeWidth="3"
                      />
                      
                      {/* Social Security - 22% */}
                      <circle
                        cx="21"
                        cy="21"
                        r="15.915"
                        fill="transparent"
                        stroke="#059669"
                        strokeWidth="3"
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
                        strokeWidth="3"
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
                        strokeWidth="3"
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
                        strokeWidth="3"
                        strokeDasharray="10 90"
                        strokeDashoffset="-51"
                      />
                      
                      {/* Others combined - 39% */}
                      <circle
                        cx="21"
                        cy="21"
                        r="15.915"
                        fill="transparent"
                        stroke="#6b7280"
                        strokeWidth="3"
                        strokeDasharray="39 61"
                        strokeDashoffset="-61"
                      />
                    </svg>
                    
                    {/* Center content */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-lg font-bold text-gray-900">$6.3T</div>
                        <div className="text-xs text-gray-600">Total</div>
                      </div>
                    </div>
                  </div>

                  {/* Legend */}
                  <div className="flex-1 ml-6 space-y-2">
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-600 rounded mr-2"></div>
                      <span className="text-xs text-gray-900 flex-1">Social Sec</span>
                      <span className="text-xs font-semibold text-gray-900">22%</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-blue-600 rounded mr-2"></div>
                      <span className="text-xs text-gray-900 flex-1">Medicare</span>
                      <span className="text-xs font-semibold text-gray-900">16%</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-red-600 rounded mr-2"></div>
                      <span className="text-xs text-gray-900 flex-1">Defense</span>
                      <span className="text-xs font-semibold text-gray-900">13%</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-orange-600 rounded mr-2"></div>
                      <span className="text-xs text-gray-900 flex-1">Interest</span>
                      <span className="text-xs font-semibold text-gray-900">10%</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-gray-600 rounded mr-2"></div>
                      <span className="text-xs text-gray-900 flex-1">Other</span>
                      <span className="text-xs font-semibold text-gray-900">39%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Button */}
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
              <button 
                onClick={() => router.push('/budget/federal')}
                className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                View Complete Budget Analysis →
              </button>
            </div>
          </div>
        </div>

        {/* Upcoming Meetings */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Upcoming Federal Meetings</h2>
          <div className="bg-white rounded-lg shadow-md">
            {upcomingMeetings.map((meeting, index) => (
              <div key={index} className="p-6 border-b border-gray-200 last:border-b-0">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{meeting.title}</h3>
                    <p className="text-gray-600">{meeting.topic}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">{meeting.date}</p>
                    <p className="text-sm text-gray-600">{meeting.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Actions</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <Link href="/budget/federal" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors text-center">
              View Federal Budget
            </Link>
            <Link href="/civic" className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors text-center">
              Contact Congress
            </Link>
            <Link href="/feedback/submit" className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors text-center">
              Submit Feedback
            </Link>
          </div>
        </div>
        </div>
        </div>
        
        {/* Footer */}
        <Footer variant="federal" />
      </div>
    </div>
  );
}