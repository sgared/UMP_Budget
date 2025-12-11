'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function ChooseCityPage() {
  const router = useRouter()
  const [userData, setUserData] = useState<any>(null)
  const [selectedWard, setSelectedWard] = useState('')

  useEffect(() => {
    const data = localStorage.getItem('onboardingData')
    if (data) {
      setUserData(JSON.parse(data))
    } else {
      router.push('/onboarding/get-started')
    }
  }, [router])

  const wards = [
    { id: 'district1', name: 'District 1', description: 'Downtown & Monument Circle' },
    { id: 'district2', name: 'District 2', description: 'Near Eastside' },
    { id: 'district3', name: 'District 3', description: 'Southside Indianapolis' },
    { id: 'district4', name: 'District 4', description: 'Northside & Broad Ripple' }
  ]

  const handleWardSelect = (ward: any) => {
    setSelectedWard(ward.id)
    
    // Update user data with selected ward
    const updatedData = { ...userData, selectedWard: ward }
    localStorage.setItem('onboardingData', JSON.stringify(updatedData))
    
    // Route to county selection
    router.push('/onboarding/choose-county')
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
          <div className="font-bold text-purple-700">City Selection</div>
          <div className="flex gap-2 items-center text-xs">
            <span>📍</span>
            <span className="text-purple-600">Step 3/4</span>
          </div>
        </div>

        {/* Main Content */}
        <div className="p-4 pt-6">
          <h1 className="text-2xl font-bold text-purple-700 mb-2 text-left">
            Choose your section of
            <br />
            Indianapolis!
          </h1>
          <p className="text-gray-600 mb-4">
            Select the council district that represents your area in Indianapolis:
          </p>

          {/* Responsive grid: 3 columns if more than 2 wards, else 2 columns */}
          <div className={wards.length > 2 ? "grid grid-cols-1 sm:grid-cols-3 gap-4" : "grid grid-cols-2 gap-4"}>
            {wards.map((ward, index) => (
              <button
                key={ward.id}
                onClick={() => handleWardSelect(ward)}
                className={`
                  w-full p-2 aspect-[7/3] rounded-xl border-2 transition-all duration-200 
                  hover:shadow-lg transform hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-purple-300
                  ${selectedWard === ward.id 
                    ? 'bg-purple-100 border-purple-400 text-purple-800' 
                    : 'bg-gray-50 border-gray-200 hover:bg-purple-50 hover:border-purple-200 text-gray-700'
                  }
                `}
              >
                <div className="h-full flex flex-col justify-center items-center text-center">
                  <div className="text-lg font-bold mb-1">{ward.name}</div>
                  <div className="text-sm opacity-75">{ward.description}</div>
                </div>
              </button>
            ))}
          </div>

          {/* Additional Info */}
          <div className="mt-4 bg-blue-50 rounded-xl p-2 border border-blue-200">
            <p className="text-sm text-blue-700 text-center">
              🗺️ Your district determines your Indianapolis City Council representative
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="px-4 pb-4">
          <button 
            onClick={() => router.push('/onboarding/choose-county')}
            className="w-full bg-gray-200 text-gray-600 p-4 rounded-xl hover:bg-gray-300 transition-colors text-sm"
          >
            I'm not sure - Skip for now
          </button>
        </div>
      </div>
    </div>
  )
}