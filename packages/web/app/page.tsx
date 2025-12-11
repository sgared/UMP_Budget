'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import Footer from '../components/Footer'

export default function HomePage() {
  const router = useRouter()
  const [showSplash, setShowSplash] = useState(true)
  const [showWelcome, setShowWelcome] = useState(false)
  const [activeTab, setActiveTab] = useState<'landing' | 'home' | 'local' | 'state' | 'federal' | 'mobile' | 'getstarted'>('landing')
  const [selectedLevel, setSelectedLevel] = useState<string>('')

  useEffect(() => {
    // Show splash for 2 seconds, then welcome
    const splashTimer = setTimeout(() => {
      setShowSplash(false)
      setShowWelcome(true)
    }, 2000)

    return () => clearTimeout(splashTimer)
  }, [])

  const GetStartedPage = () => (
    <div className="min-h-screen bg-purple-200 flex justify-center items-center p-5">
      <div className="w-full max-w-md bg-white rounded-[40px] shadow-2xl overflow-hidden relative">
        {/* Header matching mobile status bar style */}
        <div className="h-16 px-6 flex justify-between items-center text-sm font-semibold text-black bg-gradient-to-r from-purple-100 to-purple-200">
          <div className="font-bold text-purple-700">Union More Perfect</div>
          <div className="flex gap-2 items-center text-xs">
            <span>📍</span>
            <span className="text-purple-600">Location Setup</span>
          </div>
        </div>

        {/* Main Content */}
        <div className="p-8 pt-10">
          <h1 className="text-3xl font-bold text-purple-700 mb-4 text-left">
            Let's Get Started!
          </h1>
          <p className="text-gray-600 mb-8">We need your location to show you relevant {selectedLevel} government information.</p>

          <form className="space-y-5">
            <div>
              <input 
                type="text" 
                placeholder="First Name" 
                required 
                className="w-full p-5 text-base border-none bg-gray-50 rounded-xl outline-none text-black placeholder-gray-500 font-normal focus:bg-gray-200 focus:ring-2 focus:ring-purple-300 transition-all"
              />
            </div>

            <div>
              <input 
                type="text" 
                placeholder="Last Name" 
                required 
                className="w-full p-5 text-base border-none bg-gray-50 rounded-xl outline-none text-black placeholder-gray-500 font-normal focus:bg-gray-200 focus:ring-2 focus:ring-purple-300 transition-all"
              />
            </div>

            <div>
              <input 
                type="text" 
                placeholder="Zip Code" 
                required 
                className="w-full p-5 text-base border-none bg-gray-50 rounded-xl outline-none text-black placeholder-gray-500 font-normal focus:bg-gray-200 focus:ring-2 focus:ring-purple-300 transition-all"
              />
            </div>

            <div>
              <input 
                type="tel" 
                placeholder="Phone Number" 
                required 
                className="w-full p-5 text-base border-none bg-gray-50 rounded-xl outline-none text-black placeholder-gray-500 font-normal focus:bg-gray-200 focus:ring-2 focus:ring-purple-300 transition-all"
              />
            </div>

            <button 
              type="submit" 
              className="w-full p-5 text-lg font-semibold text-white bg-gradient-to-r from-purple-600 to-purple-700 border-none rounded-xl mt-8 cursor-pointer hover:from-purple-700 hover:to-purple-800 active:scale-[0.98] transition-all shadow-lg"
              onClick={(e) => {
                e.preventDefault()
                // Navigate to the selected level after form submission
                setActiveTab(selectedLevel as any)
              }}
            >
              Continue to {selectedLevel.charAt(0).toUpperCase() + selectedLevel.slice(1)} Government
            </button>
          </form>

          {/* Back button */}
          <button 
            onClick={() => setActiveTab('home')}
            className="w-full mt-4 p-3 text-purple-600 border border-purple-200 rounded-xl hover:bg-purple-50 transition-all"
          >
            ← Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  )

  const BudgetDashboard = () => (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-purple-100 text-slate-900">
      <div className="bg-gradient-to-r from-purple-600 via-purple-700 to-purple-800 text-white px-6 py-8 shadow-2xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2 flex items-center">
              💰 Your Tax Dollars at Work
            </h1>
            <p className="text-blue-100 text-lg">Understanding how you're governed—one budget at a time</p>
          </div>
          <div className="hidden md:block text-right">
            <div className="text-2xl font-bold">$6.6T</div>
            <div className="text-blue-200 text-sm">Total Combined Budget</div>
          </div>
        </div>
      </div>

      <div className="p-6 pb-24">
        <div className="grid gap-6">
          {/* Quick Stats */}
          <div className="grid md:grid-cols-4 gap-4">
            <div className="bg-white rounded-xl p-4 shadow-lg border-l-4 border-blue-500">
              <div className="text-2xl font-bold text-slate-800">$16.8B</div>
              <div className="text-slate-600 text-sm">Local Budget</div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-lg border-l-4 border-green-500">
              <div className="text-2xl font-bold text-slate-800">$262B</div>
              <div className="text-slate-600 text-sm">State Budget</div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-lg border-l-4 border-purple-500">
              <div className="text-2xl font-bold text-slate-800">$6.3T</div>
              <div className="text-slate-600 text-sm">Federal Budget</div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-lg border-l-4 border-orange-500">
              <div className="text-2xl font-bold text-slate-800">87%</div>
              <div className="text-slate-600 text-sm">Transparency Score</div>
            </div>
          </div>

          {/* Navigation Cards */}
          <div className="bg-white rounded-2xl p-6 shadow-xl border border-slate-200">
            <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center">
              🎯 Quick Navigation
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              <button
                onClick={() => {
                  setSelectedLevel('local')
                  router.push('/onboarding/get-started?level=local')
                }}
                className="group flex flex-col items-center p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl hover:from-blue-100 hover:to-blue-200 transition-all duration-300 border border-blue-200 hover:shadow-lg transform hover:-translate-y-1"
              >
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">🏛️</div>
                <span className="text-lg font-semibold text-slate-700 group-hover:text-blue-700">Local Government</span>
                <span className="text-sm text-slate-500 mt-1 text-center">City & County Services</span>
              </button>
              <button
                onClick={() => {
                  setSelectedLevel('state')
                  router.push('/onboarding/get-started?level=state')
                }}
                className="group flex flex-col items-center p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-xl hover:from-green-100 hover:to-green-200 transition-all duration-300 border border-green-200 hover:shadow-lg transform hover:-translate-y-1"
              >
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">🏛️</div>
                <span className="text-lg font-semibold text-slate-700 group-hover:text-green-700">State Government</span>
                <span className="text-sm text-slate-500 mt-1 text-center">Statewide Programs</span>
              </button>
              <button
                onClick={() => {
                  setSelectedLevel('federal')
                  router.push('/onboarding/get-started?level=federal')
                }}
                className="group flex flex-col items-center p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl hover:from-purple-100 hover:to-purple-200 transition-all duration-300 border border-purple-200 hover:shadow-lg transform hover:-translate-y-1"
              >
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">🇺🇸</div>
                <span className="text-lg font-semibold text-slate-700 group-hover:text-purple-700">Federal Government</span>
                <span className="text-sm text-slate-500 mt-1 text-center">National Programs</span>
              </button>
            </div>
          </div>

          {/* Budget Overview Chart */}
          <div className="bg-white rounded-2xl p-6 shadow-xl border border-slate-200">
            <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center">
              📈 Budget Allocation Overview
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {/* Simple Bar Chart */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-700">Federal</span>
                  <span className="text-sm font-bold text-slate-900">95%</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-3">
                  <div className="bg-gradient-to-r from-purple-500 to-purple-600 h-3 rounded-full w-11/12"></div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-700">State</span>
                  <span className="text-sm font-bold text-slate-900">4%</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-3">
                  <div className="bg-gradient-to-r from-green-500 to-green-600 h-3 rounded-full w-1/12"></div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-700">Local</span>
                  <span className="text-sm font-bold text-slate-900">1%</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-3">
                  <div className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full w-1/24"></div>
                </div>
              </div>

              {/* Summary */}
              <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-xl p-6">
                <h4 className="font-bold text-slate-800 mb-4">💡 Key Insights</h4>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex items-start">
                    <span className="text-purple-500 mr-2">•</span>
                    Federal spending dominates with social programs and defense
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">•</span>
                    State focuses on education and healthcare
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-500 mr-2">•</span>
                    Local government handles daily services
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Action Items */}
          <div className="bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-2xl p-6 shadow-xl">
            <h3 className="text-xl font-bold mb-4 text-purple-100">🚀 Get Involved</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <div className="text-3xl font-bold text-white mb-2">Explore</div>
                <div className="text-blue-100">Navigate through different government levels to understand spending priorities</div>
              </div>
              <div className="flex flex-col sm:flex-row gap-2">
                <button className="bg-white/20 backdrop-blur text-white px-4 py-2 rounded-lg font-medium hover:bg-white/30 transition-colors">
                  📊 View Reports
                </button>
                <button className="bg-white/20 backdrop-blur text-white px-4 py-2 rounded-lg font-medium hover:bg-white/30 transition-colors">
                  📩 Get Updates
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  const LocalPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 text-gray-900">
      {/* Mobile-style header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <button onClick={() => setActiveTab('home')} className="text-purple-600 font-semibold">← Dashboard</button>
        <h2 className="font-bold text-gray-800">Local Government</h2>
        <div className="text-purple-600">📍</div>
      </div>
      
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-8 shadow-lg">
        <h1 className="text-3xl font-bold mb-2">Los Angeles Local Government</h1>
        <p className="text-blue-100 text-lg">City & County Services</p>
      </div>

      <div className="p-6 pb-24">
        <div className="grid gap-6">
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
            <h3 className="text-xl font-bold text-gray-800 mb-4">LA City Services</h3>
            <p className="text-gray-600">Direct services you receive</p>
            <div className="mt-4 space-y-3">
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <div className="flex items-center">
                  <span className="text-2xl mr-3">🎓</span>
                  <span>Public Schools</span>
                </div>
                <span className="font-bold text-blue-600">$12.8B</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <div className="flex items-center">
                  <span className="text-2xl mr-3">👮</span>
                  <span>Police Services</span>
                </div>
                <span className="font-bold text-blue-600">$3.2B</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 bg-blue-100 rounded-xl">
              <div className="text-4xl mb-2">🤵</div>
              <div className="font-bold">Eric Garcetti</div>
              <div className="text-sm text-gray-600">Mayor</div>
            </div>
            <div className="text-center p-4 bg-blue-100 rounded-xl">
              <div className="text-4xl mb-2">👩</div>
              <div className="font-bold">Hilda Solis</div>
              <div className="text-sm text-gray-600">Supervisor</div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl p-6 shadow-xl">
            <h3 className="text-xl font-bold mb-4 text-purple-100">Local Spending</h3>
            <div className="text-4xl font-bold text-white mb-4">$16.8B</div>
            <div className="text-blue-100">Total city and county budget</div>
          </div>
        </div>
      </div>
    </div>
  )

  const StatePage = () => (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-green-50 text-gray-900">
      {/* Mobile-style header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <button onClick={() => setActiveTab('home')} className="text-purple-600 font-semibold">← Dashboard</button>
        <h2 className="font-bold text-gray-800">State Government</h2>
        <div className="text-green-600">🏛️</div>
      </div>
      
      <div className="bg-gradient-to-r from-purple-600 to-green-600 text-white px-6 py-8 shadow-lg">
        <h1 className="text-3xl font-bold mb-2">California State Government</h1>
        <p className="text-green-100 text-lg">Statewide Programs & Services</p>
      </div>

      <div className="p-6 pb-24">
        <div className="grid gap-6">
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
            <h3 className="text-xl font-bold text-gray-800 mb-4">State Programs</h3>
            <p className="text-gray-600">Services funded by state taxes</p>
            <div className="mt-4 space-y-3">
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <span>Higher Education (UC/CSU)</span>
                <span className="font-bold text-green-600">$18.4B</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <span>Healthcare (Medi-Cal)</span>
                <span className="font-bold text-green-600">$24.5B</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 bg-green-100 rounded-xl">
              <div className="text-4xl mb-2">🤵</div>
              <div className="font-bold">Gavin Newsom</div>
              <div className="text-sm text-gray-600">Governor</div>
            </div>
            <div className="text-center p-4 bg-green-100 rounded-xl">
              <div className="text-4xl mb-2">👩</div>
              <div className="font-bold">Dianne Feinstein</div>
              <div className="text-sm text-gray-600">Senator</div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-600 to-green-600 text-white rounded-xl p-6 shadow-xl">
            <h3 className="text-xl font-bold mb-4 text-purple-100">State Spending</h3>
            <div className="text-4xl font-bold text-white mb-4">$262B</div>
            <div className="text-green-100">Total state budget allocation</div>
          </div>
        </div>
      </div>
    </div>
  )

  const FederalPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-purple-100 text-gray-900">
      {/* Mobile-style header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <button onClick={() => setActiveTab('home')} className="text-purple-600 font-semibold">← Dashboard</button>
        <h2 className="font-bold text-gray-800">Federal Government</h2>
        <div className="text-purple-600">🇺🇸</div>
      </div>
      
      <div className="bg-gradient-to-r from-purple-600 to-purple-800 text-white px-6 py-8 shadow-lg">
        <h1 className="text-3xl font-bold mb-2">Federal Government</h1>
        <p className="text-purple-100 text-lg">National Programs & Defense</p>
      </div>

      <div className="p-6 pb-24">
        <div className="grid gap-6">
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Federal Programs</h3>
            <p className="text-gray-600">Services funded by federal taxes</p>
            <div className="mt-4 space-y-3">
              <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                <span>Social Security</span>
                <span className="font-bold text-purple-600">$1.2T</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                <span>Defense Spending</span>
                <span className="font-bold text-purple-600">$816B</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 bg-purple-100 rounded-xl">
              <div className="text-4xl mb-2">🤵</div>
              <div className="font-bold">Joe Biden</div>
              <div className="text-sm text-gray-600">President</div>
            </div>
            <div className="text-center p-4 bg-purple-100 rounded-xl">
              <div className="text-4xl mb-2">👩</div>
              <div className="font-bold">Kamala Harris</div>
              <div className="text-sm text-gray-600">Vice President</div>
            </div>
          </div>

          <div className="bg-purple-600 text-white rounded-xl p-6 shadow-xl">
            <h3 className="text-xl font-bold mb-4 text-purple-100">Federal Spending</h3>
            <div className="text-4xl font-bold text-white mb-4">$6.3T</div>
            <div className="text-purple-100">Total federal budget allocation</div>
          </div>
        </div>
      </div>
    </div>
  )

  const SplashScreen = () => (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="text-center">
        <div className="w-24 h-24 bg-purple-600 rounded-full mx-auto flex items-center justify-center mb-8 animate-bounce">
          <div className="text-white font-bold text-2xl">UMP</div>
        </div>
        <div className="space-y-2">
          <h3 className="text-xl font-bold text-purple-700">Union More Perfect</h3>
          <div className="flex justify-center">
            <div className="w-8 h-2 bg-purple-200 rounded-full overflow-hidden">
              <div className="w-full h-full bg-purple-600 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  const WelcomeScreen = () => (
    <div className="min-h-screen bg-gradient-to-b from-purple-700 to-purple-900 flex flex-col items-center justify-center text-white p-8">
      <div className="max-w-md w-full text-center">
        <div className="mb-8 animate-fadeIn">
          <h1 className="text-6xl font-bold mb-4">UNION</h1>
          <h2 className="text-5xl font-bold mb-12">MORE PERFECT</h2>
        </div>
        
        <div className="space-y-4 mb-12 animate-slideUp">
          <p className="text-2xl font-semibold">Welcome to Civic Engagement</p>
          <p className="text-xl opacity-80">Making Government Transparent</p>
        </div>

        <button 
          onClick={() => setShowWelcome(false)}
          className="w-full bg-white text-purple-900 py-4 rounded-lg font-bold text-lg hover:bg-purple-50 transition-colors"
        >
          Continue
        </button>
      </div>
    </div>
  )

  const LandingPage = () => (
    <main className="h-screen bg-gradient-to-br from-purple-50 via-purple-100 to-purple-200 relative overflow-hidden flex items-center justify-center">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600 rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10 max-w-6xl">
        <div className="text-center">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-slate-800 via-purple-800 to-purple-900 bg-clip-text text-transparent mb-6">
            Union More Perfect
          </h1>
          <p className="text-2xl font-semibold text-purple-700 mb-4">
            Demand More From Your Government
          </p>
          <p className="text-xl text-slate-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Simplify political engagement and strengthen government transparency. Understand how your tax dollars work for you—and demand better governance.
            <span className="block text-lg text-slate-500 mt-3 font-medium">Budget Transparency • Civic Engagement • Accountability</span>
          </p>

          {/* Feature highlights - Mobile-style cards */}
          <div className="grid md:grid-cols-3 gap-6 mt-12 max-w-4xl mx-auto">
            <button
              onClick={() => {
                setSelectedLevel('local')
                router.push('/onboarding/get-started?level=local')
              }}
              className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/50 hover:scale-105 transition-transform cursor-pointer text-left w-full"
            >
              <h3 className="text-xl font-bold text-slate-800 mb-3">Local Government</h3>
              <p className="text-slate-600 text-sm">See where your city and county spend your tax dollars on schools, police, roads, and local services.</p>
              <div className="mt-4 text-purple-600 text-sm font-semibold">Track Your Money →</div>
            </button>
            <button
              onClick={() => {
                setSelectedLevel('state')
                router.push('/onboarding/get-started?level=state')
              }}
              className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/50 hover:scale-105 transition-transform cursor-pointer text-left w-full"
            >
              <h3 className="text-xl font-bold text-slate-800 mb-3">State Government</h3>
              <p className="text-slate-600 text-sm">Follow state spending on education, healthcare, infrastructure, and see how it impacts you.</p>
              <div className="mt-4 text-purple-600 text-sm font-semibold">Follow The Money →</div>
            </button>
            <button
              onClick={() => {
                router.push('/federal-home')
              }}
              className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/50 hover:scale-105 transition-transform cursor-pointer text-left w-full"
            >
              <h3 className="text-xl font-bold text-slate-800 mb-3">Federal Government</h3>
              <p className="text-slate-600 text-sm">Explore federal programs, defense spending, and national priorities.</p>
              <div className="mt-4 text-purple-600 text-sm font-semibold">Explore →</div>
            </button>
          </div>
        </div>
      </div>
    </main>
  )

  if (showSplash) {
    return <SplashScreen />
  }

  if (showWelcome) {
    return <WelcomeScreen />
  }

  if (activeTab === 'getstarted') {
    return <GetStartedPage />
  }

  return (
    <div>
      {activeTab === 'landing' && <LandingPage />}
      {activeTab === 'home' && <BudgetDashboard />}
      {activeTab === 'local' && <LocalPage />}
      {activeTab === 'state' && <StatePage />}
      {activeTab === 'federal' && <FederalPage />}

      {activeTab !== 'landing' && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-2xl">
          <div className="flex">
            {[
              { id: 'landing', icon: '🏠', label: 'Home' },
              { id: 'home', icon: '📊', label: 'Budget' },
              { id: 'local', icon: '📍', label: 'Local' },
              { id: 'state', icon: '🏛️', label: 'State' },
              { id: 'federal', icon: '🇺🇸', label: 'Federal' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as any)}
                className={`flex-1 flex flex-col items-center py-3 px-2 transition-all duration-300 ${
                  activeTab === item.id
                    ? 'border-t-4 border-purple-600 text-purple-700 bg-purple-50'
                    : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                }`}
              >
                <span className="text-xl mb-1">{item.icon}</span>
                <span className={`text-xs font-medium ${activeTab === item.id ? 'font-bold' : ''}`}>
                  {item.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}


