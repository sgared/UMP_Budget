'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function ChooseCountyPage() {
  const router = useRouter()
  const [userData, setUserData] = useState<any>(null)
  const [selectedDistrict, setSelectedDistrict] = useState('')

  useEffect(() => {
    const data = localStorage.getItem('onboardingData')
    if (data) {
      setUserData(JSON.parse(data))
    } else {
      router.push('/onboarding/get-started')
    }
  }, [router])

  const countyDistricts = [
    { id: 'district1', name: 'District 1', description: 'Downtown Marion County' },
    { id: 'district2', name: 'District 2', description: 'North Marion County' },
    { id: 'district3', name: 'District 3', description: 'East Marion County' },
    { id: 'district4', name: 'District 4', description: 'West Marion County' }
  ]

  const handleDistrictSelect = (district: any) => {
    setSelectedDistrict(district.id)
    
    // Update user data with selected district
    const updatedData = { ...userData, selectedDistrict: district }
    localStorage.setItem('onboardingData', JSON.stringify(updatedData))
    
    // Route based on government level selected
    const level = userData?.level || 'local'
    if (level === 'state') {
      router.push('/state-home')
    } else {
      router.push('/county-home')
    }
  }

  if (!userData) {
    return <div>Loading...</div>
  }

  return (
    <div className="min-h-screen bg-purple-200 flex justify-center items-center p-2">
      <div className="w-full max-w-3xl bg-white rounded-3xl shadow-2xl overflow-hidden relative">
        {/* Header matching mobile status bar style */}
        <div className="h-16 px-6 flex justify-between items-center text-sm font-semibold text-black bg-gradient-to-r from-purple-100 to-purple-200">
          <button 
            onClick={() => router.back()}
            className="text-purple-600 hover:text-purple-800 transition-colors"
          >
            ← Back
          </button>
          <div className="font-bold text-purple-700">County Selection</div>
          <div className="flex gap-2 items-center text-xs">
            <span>📍</span>
            <span className="text-purple-600">Step 4/4</span>
          </div>
        </div>

        {/* Main Content */}
        <div className="p-4 pt-6">
          <h1 className="text-2xl font-bold text-purple-700 mb-2 text-left">
            Choose your section of
            <br />
            Marion County!
          </h1>
          <p className="text-gray-600 mb-4">
            Select the Marion County district that represents your area. This will help us show you the right county services and representatives:
          </p>

          {/* Grid layout matching the screenshot */}
          <div className={countyDistricts.length > 2 ? "grid grid-cols-1 sm:grid-cols-3 gap-4" : "grid grid-cols-2 gap-4"}>
            {countyDistricts.map((district, index) => (
              <button
                key={district.id}
                onClick={() => handleDistrictSelect(district)}
                className={`
                  w-full p-2 aspect-[7/3] rounded-xl border-2 transition-all duration-200 
                  hover:shadow-lg transform hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-purple-300
                  ${selectedDistrict === district.id 
                    ? 'bg-purple-100 border-purple-400 text-purple-800' 
                    : 'bg-gray-50 border-gray-200 hover:bg-purple-50 hover:border-purple-200 text-gray-700'
                  }
                `}
              >
                <div className="h-full flex flex-col justify-center items-center text-center">
                  <div className="text-lg font-bold mb-1">{district.name}</div>
                  <div className="text-sm opacity-75">{district.description}</div>
                </div>
              </button>
            ))}
          </div>

          {/* Additional Info */}
          <div className="mt-4 bg-green-50 rounded-xl p-2 border border-green-200">
            <p className="text-sm text-green-700 text-center">
              🏛️ Your Marion County district determines your county commissioner and regional services
            </p>
          </div>
        </div>

        {/* Footer with Continue Button */}
        <div className="px-4 pb-4 space-y-3">
          <button 
            onClick={() => {
              const level = userData?.level || 'local'
              if (level === 'state') {
                router.push('/state-home')
              } else {
                router.push('/county-home')
              }
            }}
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white p-4 rounded-xl font-bold text-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-200 shadow-lg"
          >
            Complete Setup
          </button>
          <button 
            onClick={() => {
              const level = userData?.level || 'local'
              if (level === 'state') {
                router.push('/state-home')
              } else {
                router.push('/county-home')
              }
            }}
            className="w-full bg-gray-200 text-gray-600 p-3 rounded-xl hover:bg-gray-300 transition-colors text-sm"
          >
            Skip - I'll set this up later
          </button>
        </div>
      </div>
    </div>
  )
}