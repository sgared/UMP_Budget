'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import Footer from '../../components/Footer'

export default function CountyHomePage() {
  const [userData, setUserData] = useState<any>(null)
  const router = useRouter()

  useEffect(() => {
    const data = localStorage.getItem('onboardingData')
    if (data) {
      setUserData(JSON.parse(data))
    }
  }, [])

  const countyServices = [
    {
      title: 'Marion County Sheriff',
      icon: '👮‍♂️',
      budget: '$198M',
      description: 'Law enforcement and jail operations',
      link: '/county/sheriff'
    },
    {
      title: 'Public Health Services',
      icon: '🏥',
      budget: '$124M',
      description: 'Marion County Public Health Department',
      link: '/county/health'
    },
    {
      title: 'Social Services',
      icon: '🤝',
      budget: '$89M',
      description: 'Family and social support services',
      link: '/county/social'
    },
    {
      title: 'Parks & Recreation',
      icon: '🌳',
      budget: '$67M',
      description: 'County parks and Eagle Creek',
      link: '/county/parks'
    }
  ]

  const countyOfficials = [
    {
      name: 'Ryan Mears',
      position: 'Marion County Prosecutor',
      district: userData?.selectedDistrict?.name || 'District 1',
      image: '👨‍💼',
      contact: 'prosecutor@indy.gov'
    },
    {
      name: 'Kerry Forestal',
      position: 'Marion County Sheriff', 
      department: 'Law Enforcement',
      image: '👨‍✈️',
      contact: 'sheriff@indy.gov'
    },
    {
      name: 'Dr. Virginia Caine',
      position: 'Public Health Director',
      department: 'Marion County Health',
      image: '👩‍⚕️',
      contact: 'health.director@indy.gov'
    }
  ]

  const upcomingMeetings = [
    {
      title: 'County Board Meeting',
      date: 'Dec 18, 2024',
      time: '7:00 PM',
      topic: 'Budget Review & Public Comment'
    },
    {
      title: 'Planning Commission',
      date: 'Dec 22, 2024', 
      time: '6:00 PM',
      topic: 'Zoning & Development Review'
    }
  ]

  return (
    <div className="min-h-screen bg-purple-50 relative">
      
      <div className="relative z-10">
        {/* Header - Full width */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white relative">
          {/* Dark overlay for better text contrast */}
          <div className="absolute inset-0 bg-black bg-opacity-40"></div>
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold mb-2 text-white">
                  Welcome to Marion County
                </h1>
                <p className="text-white text-lg font-medium">
                  County Officials
                </p>
              </div>
              <div className="hidden md:block text-right">
                <div className="mb-2">
                  <div className="text-sm text-white mb-1">Current Term</div>
                  <div className="text-lg font-bold text-white">67% Complete</div>
                </div>
                <div className="w-32 bg-white/30 rounded-full h-2 mb-1">
                  <div className="bg-white h-2 rounded-full w-[67%]"></div>
                </div>
                <div className="text-white text-xs">980 days in office</div>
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
            {countyOfficials.map((official, index) => {
              let linkPath = '#';
              if (official.name === 'Ryan Mears') {
                linkPath = '/civic/representatives/local/prosecutor';
              } else if (official.name === 'Kerry Forestal') {
                linkPath = '/civic/officials/sheriff';
              }
              
              return (
                <Link key={index} href={linkPath}>
                  <div className="bg-gradient-to-br from-purple-600 via-purple-500 to-purple-700 rounded-lg shadow-md p-4 relative hover:shadow-lg transition-shadow cursor-pointer">
                    {/* Dark overlay for better text contrast */}
                    <div className="absolute inset-0 bg-black bg-opacity-40 rounded-lg"></div>
                    <div className="text-center relative z-10">
                      <div className="w-16 h-16 bg-gray-300 rounded-full mx-auto mb-3 flex items-center justify-center">
                        <span className="text-gray-500 text-sm">Photo</span>
                      </div>
                      <h3 className="text-base font-semibold text-white">{official.name}</h3>
                      <p className="text-white font-medium text-sm">{official.position}</p>
                      <p className="text-xs text-white/90">{official.district || official.department}</p>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Articles */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Marion County News</h2>
            <div className="flex space-x-4">
              <div className="bg-purple-100 px-3 py-1 rounded-md">
                <span className="text-purple-800 font-medium text-sm">County</span>
              </div>
              <Link href="/state-home" className="text-gray-600 hover:text-purple-600 px-3 py-1 rounded-md transition-colors font-medium text-sm">
                State
              </Link>
              <Link href="/federal-home" className="text-gray-600 hover:text-purple-600 px-3 py-1 rounded-md transition-colors font-medium text-sm">
                Federal
              </Link>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="w-full h-32 bg-gray-200 rounded-lg mb-4 overflow-hidden">
                <img 
                  src="/api/placeholder/400/128" 
                  alt="Marion County Courthouse" 
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Marion County Approves $89M Infrastructure Investment</h3>
              <p className="text-gray-600 text-sm mb-3">County commissioners approve major road repairs and bridge improvements across Indianapolis districts...</p>
              <p className="text-xs text-gray-500 mb-3">December 8, 2024 • Marion County Board</p>
              <button 
                onClick={() => router.push('/articles/marion-infrastructure-investment')}
                className="text-purple-600 hover:text-purple-700 font-medium text-sm"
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
                  <source src="/videos/sheriff-community-meeting.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Sheriff Forestal Launches New Community Safety Initiative</h3>
              <p className="text-gray-600 text-sm mb-3">Marion County Sheriff announces expanded community policing program for 2025...</p>
              <p className="text-xs text-gray-500 mb-3">December 5, 2024 • Sheriff's Office</p>
              <button 
                onClick={() => router.push('/articles/sheriff-community-safety')}
                className="text-purple-600 hover:text-purple-700 font-medium text-sm"
              >
                Read More →
              </button>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="w-full h-32 bg-gray-200 rounded-lg mb-4 overflow-hidden">
                <img 
                  src="/api/placeholder/400/128" 
                  alt="Marion County Health Department" 
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Marion County Health Department Expands Mental Health Services</h3>
              <p className="text-gray-600 text-sm mb-3">Dr. Virginia Caine announces new mental health clinics opening in underserved areas...</p>
              <p className="text-xs text-gray-500 mb-3">November 28, 2024 • Public Health</p>
              <button 
                onClick={() => router.push('/articles/mental-health-expansion')}
                className="text-purple-600 hover:text-purple-700 font-medium text-sm"
              >
                Read More →
              </button>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="w-full h-32 bg-gray-200 rounded-lg mb-4 overflow-hidden">
                <img 
                  src="/api/placeholder/400/128" 
                  alt="Eagle Creek Park" 
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Eagle Creek Park Receives $12M Renovation Funding</h3>
              <p className="text-gray-600 text-sm mb-3">Marion County parks department announces major improvements to trails and facilities...</p>
              <p className="text-xs text-gray-500 mb-3">November 22, 2024 • Parks & Recreation</p>
              <button 
                onClick={() => router.push('/articles/eagle-creek-renovation')}
                className="text-purple-600 hover:text-purple-700 font-medium text-sm"
              >
                Read More →
              </button>
            </div>
          </div>
        </div>

        {/* Marion County Budget Dashboard */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Marion County Budget Dashboard</h2>
          
          {/* Top Level Stats */}
          <div className="grid md:grid-cols-4 gap-4 mb-6">
            <div className="bg-gradient-to-br from-purple-500 to-purple-700 rounded-xl p-6 text-white relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-sm font-medium text-purple-200 mb-1">Total Budget</h3>
                <p className="text-2xl font-bold mb-2">$1.8B</p>
                <div className="flex items-center text-purple-200 text-xs">
                  <span className="mr-2">📊</span>
                  <span>FY 2025</span>
                </div>
              </div>
              <div className="absolute -right-8 -bottom-8 text-6xl text-purple-300 opacity-20">💰</div>
            </div>
            
            <div className="bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl p-6 text-white relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-sm font-medium text-blue-200 mb-1">Budget Spent</h3>
                <p className="text-2xl font-bold mb-2">$1.2B</p>
                <div className="w-full bg-blue-300 bg-opacity-30 rounded-full h-2 mb-2">
                  <div className="bg-white h-2 rounded-full w-[67%]"></div>
                </div>
                <div className="text-blue-200 text-xs">67% of year elapsed</div>
              </div>
              <div className="absolute -right-8 -bottom-8 text-6xl text-blue-300 opacity-20">📈</div>
            </div>
            
            <div className="bg-gradient-to-br from-green-500 to-green-700 rounded-xl p-6 text-white relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-sm font-medium text-green-200 mb-1">Cash Available</h3>
                <p className="text-2xl font-bold mb-2">$600M</p>
                <div className="flex items-center text-green-200 text-xs">
                  <span className="mr-2">💳</span>
                  <span>Remaining funds</span>
                </div>
              </div>
              <div className="absolute -right-8 -bottom-8 text-6xl text-green-300 opacity-20">💵</div>
            </div>
            
            <div className="bg-gradient-to-br from-yellow-500 to-orange-600 rounded-xl p-6 text-white relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-sm font-medium text-yellow-200 mb-1">Emergency Reserve</h3>
                <p className="text-2xl font-bold mb-2">$180M</p>
                <div className="w-full bg-yellow-300 bg-opacity-30 rounded-full h-2 mb-2">
                  <div className="bg-white h-2 rounded-full w-[85%]"></div>
                </div>
                <div className="text-yellow-200 text-xs">85% funded</div>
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
                      <span className="font-medium">$150M</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-purple-600 h-2 rounded-full w-[75%]"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">Last Month</span>
                      <span className="font-medium">$145M</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-gray-400 h-2 rounded-full w-[72%]"></div>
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
                        stroke="#7c3aed"
                        strokeWidth="2"
                        strokeDasharray="85, 100"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-xl font-bold text-purple-600">85%</span>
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
                  {/* General Operations */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-900">General Operations</span>
                      <span className="text-sm font-bold text-purple-600">$504M (28%)</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-4">
                      <div className="bg-gradient-to-r from-purple-500 to-purple-600 h-4 rounded-full w-[28%] flex items-center justify-end pr-2">
                        <span className="text-white text-xs font-bold">28%</span>
                      </div>
                    </div>
                  </div>

                  {/* Education Support */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-900">Education Support</span>
                      <span className="text-sm font-bold text-blue-600">$396M (22%)</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-4">
                      <div className="bg-gradient-to-r from-blue-500 to-blue-600 h-4 rounded-full w-[22%] flex items-center justify-end pr-2">
                        <span className="text-white text-xs font-bold">22%</span>
                      </div>
                    </div>
                  </div>

                  {/* Infrastructure */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-900">Infrastructure</span>
                      <span className="text-sm font-bold text-green-600">$324M (18%)</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-4">
                      <div className="bg-gradient-to-r from-green-500 to-green-600 h-4 rounded-full w-[18%] flex items-center justify-end pr-2">
                        <span className="text-white text-xs font-bold">18%</span>
                      </div>
                    </div>
                  </div>

                  {/* Sheriff's Department */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-900">Sheriff's Department</span>
                      <span className="text-sm font-bold text-red-600">$198M (11%)</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-4">
                      <div className="bg-gradient-to-r from-red-500 to-red-600 h-4 rounded-full w-[11%] flex items-center justify-end pr-1">
                        <span className="text-white text-xs font-bold">11%</span>
                      </div>
                    </div>
                  </div>

                  {/* Public Health */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-900">Public Health</span>
                      <span className="text-sm font-bold text-yellow-600">$124M (7%)</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-4">
                      <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 h-4 rounded-full w-[7%]">
                        <span className="text-white text-xs font-bold ml-1">7%</span>
                      </div>
                    </div>
                  </div>

                  {/* Other Categories */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-900">Other Services</span>
                      <span className="text-sm font-bold text-gray-600">$246M (14%)</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-4">
                      <div className="bg-gradient-to-r from-gray-500 to-gray-600 h-4 rounded-full w-[14%] flex items-center justify-end pr-1">
                        <span className="text-white text-xs font-bold">14%</span>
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
                      
                      {/* General Operations - 28% */}
                      <circle
                        cx="21"
                        cy="21"
                        r="15.915"
                        fill="transparent"
                        stroke="#9333ea"
                        strokeWidth="3"
                        strokeDasharray="28 72"
                        strokeDashoffset="0"
                      />
                      
                      {/* Education Support - 22% */}
                      <circle
                        cx="21"
                        cy="21"
                        r="15.915"
                        fill="transparent"
                        stroke="#2563eb"
                        strokeWidth="3"
                        strokeDasharray="22 78"
                        strokeDashoffset="-28"
                      />
                      
                      {/* Infrastructure - 18% */}
                      <circle
                        cx="21"
                        cy="21"
                        r="15.915"
                        fill="transparent"
                        stroke="#059669"
                        strokeWidth="3"
                        strokeDasharray="18 82"
                        strokeDashoffset="-50"
                      />
                      
                      {/* Sheriff - 11% */}
                      <circle
                        cx="21"
                        cy="21"
                        r="15.915"
                        fill="transparent"
                        stroke="#dc2626"
                        strokeWidth="3"
                        strokeDasharray="11 89"
                        strokeDashoffset="-68"
                      />
                      
                      {/* Others combined - 21% */}
                      <circle
                        cx="21"
                        cy="21"
                        r="15.915"
                        fill="transparent"
                        stroke="#6b7280"
                        strokeWidth="3"
                        strokeDasharray="21 79"
                        strokeDashoffset="-79"
                      />
                    </svg>
                    
                    {/* Center content */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-lg font-bold text-gray-900">$1.8B</div>
                        <div className="text-xs text-gray-600">Total</div>
                      </div>
                    </div>
                  </div>

                  {/* Legend */}
                  <div className="flex-1 ml-6 space-y-2">
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-purple-600 rounded mr-2"></div>
                      <span className="text-xs text-gray-900 flex-1">General Ops</span>
                      <span className="text-xs font-semibold text-gray-900">28%</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-blue-600 rounded mr-2"></div>
                      <span className="text-xs text-gray-900 flex-1">Education</span>
                      <span className="text-xs font-semibold text-gray-900">22%</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-600 rounded mr-2"></div>
                      <span className="text-xs text-gray-900 flex-1">Infrastructure</span>
                      <span className="text-xs font-semibold text-gray-900">18%</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-red-600 rounded mr-2"></div>
                      <span className="text-xs text-gray-900 flex-1">Sheriff</span>
                      <span className="text-xs font-semibold text-gray-900">11%</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-gray-600 rounded mr-2"></div>
                      <span className="text-xs text-gray-900 flex-1">Other</span>
                      <span className="text-xs font-semibold text-gray-900">21%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Button - Direct to Marion County Budget */}
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
              <button 
                onClick={() => router.push('/budget/county/marion')}
                className="w-full bg-purple-600 text-white px-4 py-3 rounded-lg hover:bg-purple-700 transition-colors font-medium"
              >
                📊 View Complete Budget Analysis →
              </button>
            </div>
          </div>
        </div>

        {/* Budget Allocation Visualization */}
        <div className="mb-8">
          <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Marion County Budget Allocation</h3>
            <p className="text-gray-600 text-center mb-8">Visual breakdown of $1.8B total budget across all departments</p>
            
            <div className="flex flex-wrap justify-center items-center gap-8 mb-8">
              {/* Large circles for major departments */}
              <div className="flex flex-col items-center">
                <div className="relative">
                  <div className="w-32 h-32 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center text-white font-bold shadow-lg">
                    <div className="text-center">
                      <div className="text-lg">28%</div>
                      <div className="text-xs">General Ops</div>
                    </div>
                  </div>
                  <div className="absolute inset-0 rounded-full border-4 border-purple-200 animate-pulse"></div>
                </div>
                <div className="mt-3 text-center">
                  <div className="font-semibold text-gray-900">General Operations</div>
                  <div className="text-sm text-gray-600">$504M</div>
                </div>
              </div>

              <div className="flex flex-col items-center">
                <div className="relative">
                  <div className="w-28 h-28 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white font-bold shadow-lg">
                    <div className="text-center">
                      <div className="text-lg">22%</div>
                      <div className="text-xs">Education</div>
                    </div>
                  </div>
                </div>
                <div className="mt-3 text-center">
                  <div className="font-semibold text-gray-900">Education Support</div>
                  <div className="text-sm text-gray-600">$396M</div>
                </div>
              </div>

              <div className="flex flex-col items-center">
                <div className="relative">
                  <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center text-white font-bold shadow-lg">
                    <div className="text-center">
                      <div className="text-lg">18%</div>
                      <div className="text-xs">Infrastructure</div>
                    </div>
                  </div>
                </div>
                <div className="mt-3 text-center">
                  <div className="font-semibold text-gray-900">Infrastructure</div>
                  <div className="text-sm text-gray-600">$324M</div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap justify-center items-center gap-6 mb-6">
              {/* Medium circles for significant departments */}
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 bg-gradient-to-br from-red-400 to-red-600 rounded-full flex items-center justify-center text-white font-bold shadow-md">
                  <div className="text-center">
                    <div className="text-sm">11%</div>
                    <div className="text-xs">Sheriff</div>
                  </div>
                </div>
                <div className="mt-2 text-center">
                  <div className="font-medium text-gray-900 text-sm">Sheriff's Dept</div>
                  <div className="text-xs text-gray-600">$198M</div>
                </div>
              </div>

              <div className="flex flex-col items-center">
                <div className="w-18 h-18 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center text-white font-bold shadow-md">
                  <div className="text-center">
                    <div className="text-sm">7%</div>
                    <div className="text-xs">Health</div>
                  </div>
                </div>
                <div className="mt-2 text-center">
                  <div className="font-medium text-gray-900 text-sm">Public Health</div>
                  <div className="text-xs text-gray-600">$124M</div>
                </div>
              </div>

              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-gradient-to-br from-indigo-400 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold shadow-md">
                  <div className="text-center">
                    <div className="text-sm">5%</div>
                    <div className="text-xs">Social</div>
                  </div>
                </div>
                <div className="mt-2 text-center">
                  <div className="font-medium text-gray-900 text-sm">Social Services</div>
                  <div className="text-xs text-gray-600">$89M</div>
                </div>
              </div>

              <div className="flex flex-col items-center">
                <div className="w-14 h-14 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full flex items-center justify-center text-white font-bold shadow-md">
                  <div className="text-center">
                    <div className="text-sm">4%</div>
                    <div className="text-xs">Parks</div>
                  </div>
                </div>
                <div className="mt-2 text-center">
                  <div className="font-medium text-gray-900 text-sm">Parks & Rec</div>
                  <div className="text-xs text-gray-600">$67M</div>
                </div>
              </div>

              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-pink-600 rounded-full flex items-center justify-center text-white font-bold shadow-md">
                  <div className="text-center">
                    <div className="text-xs">5%</div>
                    <div className="text-xs">Other</div>
                  </div>
                </div>
                <div className="mt-2 text-center">
                  <div className="font-medium text-gray-900 text-sm">Other Services</div>
                  <div className="text-xs text-gray-600">$90M</div>
                </div>
              </div>
            </div>

            {/* Total Budget Summary */}
            <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-6 text-center">
              <div className="text-3xl font-bold text-purple-800 mb-2">$1.8B</div>
              <div className="text-gray-700 font-medium">Total Marion County Budget</div>
              <div className="text-sm text-gray-600 mt-1">Circle sizes represent proportional budget allocation</div>
            </div>
          </div>
        </div>

        {/* Upcoming Meetings */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Upcoming County Meetings</h2>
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
        <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Actions</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <Link href="/budget" className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors text-center">
              View Budget Details
            </Link>
            <Link href="/civic" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors text-center">
              Get Involved
            </Link>
            <Link href="/feedback/submit" className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors text-center">
              Submit Feedback
            </Link>
          </div>
        </div>
        </div>
        </div>
        
        {/* Footer */}
        <Footer variant="county" />
      </div>
    </div>
  );
}