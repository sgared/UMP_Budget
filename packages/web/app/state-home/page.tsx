'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import Footer from '../../components/Footer'

export default function StateHomePage() {
  const [userData, setUserData] = useState<any>(null)
  const router = useRouter()

  useEffect(() => {
    const data = localStorage.getItem('onboardingData')
    if (data) {
      setUserData(JSON.parse(data))
    }
  }, [])

  const stateOfficials = [
    {
      name: 'Eric Holcomb',
      position: 'Governor of Indiana',
      department: 'Executive Office',
      image: '👨‍💼',
      contact: 'governor@in.gov'
    },
    {
      name: 'Todd Young',
      position: 'U.S. Senator',
      department: 'U.S. Senate',
      image: '👨‍✈️',
      contact: 'senator.young@senate.gov'
    },
    {
      name: 'Mike Braun',
      position: 'U.S. Senator',
      department: 'U.S. Senate',
      image: '👨‍💼',
      contact: 'senator.braun@senate.gov'
    }
  ]

  const upcomingMeetings = [
    {
      title: 'Indiana General Assembly',
      date: 'January 8, 2025',
      time: '10:00 AM',
      topic: '2025 Legislative Session Opening'
    },
    {
      title: 'State Budget Committee',
      date: 'January 15, 2025', 
      time: '2:00 PM',
      topic: 'Education Funding Review'
    }
  ]

  return (
    <div className="min-h-screen bg-purple-50 relative">
      
      <div className="relative z-10">
        {/* Header - Full width */}
        <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white relative">
          {/* Dark overlay for better text contrast */}
          <div className="absolute inset-0 bg-black bg-opacity-40"></div>
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
            <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2 text-white">
                Welcome to Indiana State Government
              </h1>
              <p className="text-white text-lg font-medium">
                State Officials
              </p>
            </div>
            <div className="hidden md:block text-right">
              <div className="mb-2">
                <div className="text-sm text-white mb-1">Holcomb Administration</div>
                <div className="text-lg font-bold text-white">89% Complete</div>
              </div>
              <div className="w-32 bg-white/30 rounded-full h-2 mb-1">
                <div className="bg-white h-2 rounded-full w-[89%]"></div>
              </div>
              <div className="text-white text-xs">1,460 days in office</div>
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
            {stateOfficials.map((official, index) => (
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
            <h2 className="text-2xl font-bold text-gray-900">Indiana State News</h2>
            <div className="flex space-x-4">
              <Link href="/county-home" className="text-gray-600 hover:text-green-600 px-3 py-1 rounded-md transition-colors font-medium text-sm">
                County
              </Link>
              <div className="bg-green-100 px-3 py-1 rounded-md">
                <span className="text-green-800 font-medium text-sm">State</span>
              </div>
              <Link href="/federal-home" className="text-gray-600 hover:text-green-600 px-3 py-1 rounded-md transition-colors font-medium text-sm">
                Federal
              </Link>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="w-full h-32 bg-gray-200 rounded-lg mb-4 overflow-hidden">
                <img 
                  src="/api/placeholder/400/128" 
                  alt="Indiana State Capitol" 
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Indiana General Assembly Opens 2025 Session</h3>
              <p className="text-gray-600 text-sm mb-3">Governor Holcomb outlines legislative priorities including education funding and infrastructure...</p>
              <p className="text-xs text-gray-500 mb-3">January 8, 2025 • General Assembly</p>
              <button 
                onClick={() => router.push('/articles/general-assembly-2025')}
                className="text-green-600 hover:text-green-700 font-medium text-sm"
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
                  <source src="/videos/education-funding-announcement.mp4" type="video/mp4" />
                </video>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">State Announces $500M Education Investment</h3>
              <p className="text-gray-600 text-sm mb-3">Indiana commits additional funding for K-12 schools and teacher pay increases...</p>
              <p className="text-xs text-gray-500 mb-3">December 15, 2024 • Education Department</p>
              <button 
                onClick={() => router.push('/articles/education-investment-2025')}
                className="text-green-600 hover:text-green-700 font-medium text-sm"
              >
                Read More →
              </button>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="w-full h-32 bg-gray-200 rounded-lg mb-4 overflow-hidden">
                <img 
                  src="/api/placeholder/400/128" 
                  alt="Indiana Highway Construction" 
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">I-465 Expansion Project Receives Full Funding</h3>
              <p className="text-gray-600 text-sm mb-3">Major highway improvements around Indianapolis to begin in spring 2025...</p>
              <p className="text-xs text-gray-500 mb-3">December 10, 2024 • Transportation</p>
              <button 
                onClick={() => router.push('/articles/i465-expansion')}
                className="text-green-600 hover:text-green-700 font-medium text-sm"
              >
                Read More →
              </button>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="w-full h-32 bg-gray-200 rounded-lg mb-4 overflow-hidden">
                <img 
                  src="/api/placeholder/400/128" 
                  alt="Indiana Economic Development" 
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Indiana Attracts $2.8B in New Business Investment</h3>
              <p className="text-gray-600 text-sm mb-3">State economic development initiatives bring tech companies to Indianapolis area...</p>
              <p className="text-xs text-gray-500 mb-3">November 30, 2024 • Economic Development</p>
              <button 
                onClick={() => router.push('/articles/business-investment-2024')}
                className="text-green-600 hover:text-green-700 font-medium text-sm"
              >
                Read More →
              </button>
            </div>
          </div>
        </div>

        {/* Indiana State Budget Dashboard */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Indiana State Budget Dashboard</h2>
          
          {/* Top Level Stats */}
          <div className="grid md:grid-cols-4 gap-4 mb-6">
            <div className="bg-gradient-to-br from-green-500 to-green-700 rounded-xl p-6 text-white relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-sm font-medium text-green-200 mb-1">Total Budget</h3>
                <p className="text-2xl font-bold mb-2">$37.5B</p>
                <div className="flex items-center text-green-200 text-xs">
                  <span className="mr-2">📊</span>
                  <span>FY 2025</span>
                </div>
              </div>
              <div className="absolute -right-8 -bottom-8 text-6xl text-green-300 opacity-20">💰</div>
            </div>
            
            <div className="bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl p-6 text-white relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-sm font-medium text-blue-200 mb-1">Budget Spent</h3>
                <p className="text-2xl font-bold mb-2">$25.2B</p>
                <div className="w-full bg-blue-300 bg-opacity-30 rounded-full h-2 mb-2">
                  <div className="bg-white h-2 rounded-full w-[67%]"></div>
                </div>
                <div className="text-blue-200 text-xs">67% of year elapsed</div>
              </div>
              <div className="absolute -right-8 -bottom-8 text-6xl text-blue-300 opacity-20">📈</div>
            </div>
            
            <div className="bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-xl p-6 text-white relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-sm font-medium text-emerald-200 mb-1">Cash Available</h3>
                <p className="text-2xl font-bold mb-2">$12.3B</p>
                <div className="flex items-center text-emerald-200 text-xs">
                  <span className="mr-2">💳</span>
                  <span>Remaining funds</span>
                </div>
              </div>
              <div className="absolute -right-8 -bottom-8 text-6xl text-emerald-300 opacity-20">💵</div>
            </div>
            
            <div className="bg-gradient-to-br from-yellow-500 to-orange-600 rounded-xl p-6 text-white relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-sm font-medium text-yellow-200 mb-1">Emergency Reserve</h3>
                <p className="text-2xl font-bold mb-2">$3.8B</p>
                <div className="w-full bg-yellow-300 bg-opacity-30 rounded-full h-2 mb-2">
                  <div className="bg-white h-2 rounded-full w-[89%]"></div>
                </div>
                <div className="text-yellow-200 text-xs">89% funded</div>
              </div>
              <div className="absolute -right-8 -bottom-8 text-6xl text-yellow-300 opacity-20">🛡️</div>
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
                      <span className="font-medium">$3.1B</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-green-600 h-2 rounded-full w-[82%]"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">Last Month</span>
                      <span className="font-medium">$2.9B</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-gray-400 h-2 rounded-full w-[77%]"></div>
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
                        stroke="#059669"
                        strokeWidth="2"
                        strokeDasharray="89, 100"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-xl font-bold text-green-600">89%</span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600">On track with budget targets</p>
                </div>
              </div>
            </div>

            {/* Bottom Row - Bar Chart and Donut Chart */}
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Bar Graph View */}
              <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                <h3 className="text-xl font-semibold text-gray-900 mb-6">Department Allocations - Bar Chart</h3>
                <div className="space-y-4">
                  {/* Education */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-900">Education</span>
                      <span className="text-sm font-bold text-blue-600">$8.9B (24%)</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-4">
                      <div className="bg-gradient-to-r from-blue-500 to-blue-600 h-4 rounded-full w-[24%] flex items-center justify-end pr-2">
                        <span className="text-white text-xs font-bold">24%</span>
                      </div>
                    </div>
                  </div>

                  {/* Healthcare */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-900">Healthcare</span>
                      <span className="text-sm font-bold text-green-600">$7.5B (20%)</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-4">
                      <div className="bg-gradient-to-r from-green-500 to-green-600 h-4 rounded-full w-[20%] flex items-center justify-end pr-2">
                        <span className="text-white text-xs font-bold">20%</span>
                      </div>
                    </div>
                  </div>

                  {/* Transportation */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-900">Transportation</span>
                      <span className="text-sm font-bold text-orange-600">$5.2B (14%)</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-4">
                      <div className="bg-gradient-to-r from-orange-500 to-orange-600 h-4 rounded-full w-[14%] flex items-center justify-end pr-2">
                        <span className="text-white text-xs font-bold">14%</span>
                      </div>
                    </div>
                  </div>

                  {/* Public Safety */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-900">Public Safety</span>
                      <span className="text-sm font-bold text-red-600">$4.1B (11%)</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-4">
                      <div className="bg-gradient-to-r from-red-500 to-red-600 h-4 rounded-full w-[11%] flex items-center justify-end pr-1">
                        <span className="text-white text-xs font-bold">11%</span>
                      </div>
                    </div>
                  </div>

                  {/* Social Services */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-900">Social Services</span>
                      <span className="text-sm font-bold text-purple-600">$3.0B (8%)</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-4">
                      <div className="bg-gradient-to-r from-purple-500 to-purple-600 h-4 rounded-full w-[8%]">
                        <span className="text-white text-xs font-bold ml-1">8%</span>
                      </div>
                    </div>
                  </div>

                  {/* Other Services */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-900">Other Services</span>
                      <span className="text-sm font-bold text-gray-600">$8.8B (23%)</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-4">
                      <div className="bg-gradient-to-r from-gray-500 to-gray-600 h-4 rounded-full w-[23%] flex items-center justify-end pr-1">
                        <span className="text-white text-xs font-bold">23%</span>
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
                      
                      {/* Education - 24% */}
                      <circle
                        cx="21"
                        cy="21"
                        r="15.915"
                        fill="transparent"
                        stroke="#2563eb"
                        strokeWidth="3"
                        strokeDasharray="24 76"
                        strokeDashoffset="0"
                      />
                      
                      {/* Healthcare - 20% */}
                      <circle
                        cx="21"
                        cy="21"
                        r="15.915"
                        fill="transparent"
                        stroke="#059669"
                        strokeWidth="3"
                        strokeDasharray="20 80"
                        strokeDashoffset="-24"
                      />
                      
                      {/* Transportation - 14% */}
                      <circle
                        cx="21"
                        cy="21"
                        r="15.915"
                        fill="transparent"
                        stroke="#ea580c"
                        strokeWidth="3"
                        strokeDasharray="14 86"
                        strokeDashoffset="-44"
                      />
                      
                      {/* Public Safety - 11% */}
                      <circle
                        cx="21"
                        cy="21"
                        r="15.915"
                        fill="transparent"
                        stroke="#dc2626"
                        strokeWidth="3"
                        strokeDasharray="11 89"
                        strokeDashoffset="-58"
                      />
                      
                      {/* Others combined - 31% */}
                      <circle
                        cx="21"
                        cy="21"
                        r="15.915"
                        fill="transparent"
                        stroke="#6b7280"
                        strokeWidth="3"
                        strokeDasharray="31 69"
                        strokeDashoffset="-69"
                      />
                    </svg>
                    
                    {/* Center content */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-lg font-bold text-gray-900">$37.5B</div>
                        <div className="text-xs text-gray-600">Total</div>
                      </div>
                    </div>
                  </div>

                  {/* Legend */}
                  <div className="flex-1 ml-6 space-y-2">
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-blue-600 rounded mr-2"></div>
                      <span className="text-xs text-gray-900 flex-1">Education</span>
                      <span className="text-xs font-semibold text-gray-900">24%</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-600 rounded mr-2"></div>
                      <span className="text-xs text-gray-900 flex-1">Healthcare</span>
                      <span className="text-xs font-semibold text-gray-900">20%</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-orange-600 rounded mr-2"></div>
                      <span className="text-xs text-gray-900 flex-1">Transport</span>
                      <span className="text-xs font-semibold text-gray-900">14%</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-red-600 rounded mr-2"></div>
                      <span className="text-xs text-gray-900 flex-1">Safety</span>
                      <span className="text-xs font-semibold text-gray-900">11%</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-gray-600 rounded mr-2"></div>
                      <span className="text-xs text-gray-900 flex-1">Other</span>
                      <span className="text-xs font-semibold text-gray-900">31%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Button */}
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
              <button 
                onClick={() => router.push('/budget/state')}
                className="w-full bg-green-600 text-white px-4 py-3 rounded-lg hover:bg-green-700 transition-colors font-medium"
              >
                View Complete Budget Analysis →
              </button>
            </div>
          </div>
        </div>

        {/* Upcoming Meetings */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Upcoming State Meetings</h2>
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
        <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Actions</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <Link href="/budget/state" className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors text-center">
              View State Budget
            </Link>
            <Link href="/civic" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors text-center">
              Get Involved
            </Link>
            <Link href="/feedback/submit" className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors text-center">
              Contact Representatives
            </Link>
          </div>
        </div>
        </div>
        </div>
        
        {/* Footer */}
        <Footer variant="state" />
      </div>
    </div>
  )
}