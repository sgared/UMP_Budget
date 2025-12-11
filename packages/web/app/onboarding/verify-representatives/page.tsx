'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

export default function VerifyRepresentativesPage() {
  const router = useRouter()
  const [userData, setUserData] = useState<any>(null)
  const [selectedCity, setSelectedCity] = useState('')

  useEffect(() => {
    const data = localStorage.getItem('onboardingData')
    if (data) {
      setUserData(JSON.parse(data))
    } else {
      router.push('/onboarding/get-started')
    }
  }, [router])

  const cities = [
    'Downtown Indianapolis',
    'Broad Ripple', 
    'Fountain Square',
    'Mass Ave',
    'Irvington',
    'Woodruff Place',
    'Meridian-Kessler'
  ]

  const handleCitySelect = (city: string) => {
    setSelectedCity(city)
    
    // Update user data with selected city
    const updatedData = { ...userData, selectedCity: city }
    localStorage.setItem('onboardingData', JSON.stringify(updatedData))
    
    // Route to city selection
    router.push('/onboarding/choose-city')
  }

  const handleOtherCity = () => {
    // Route to custom city input or broader selection
    router.push('/onboarding/choose-city')
  }

  if (!userData) {
    return <div>Loading...</div>
  }

  return (
    <div className="min-h-screen bg-purple-200 flex justify-center items-center p-5">
      <div className="w-full max-w-4xl bg-white rounded-[40px] shadow-2xl overflow-hidden relative">
        {/* Header matching mobile status bar style */}
        <div className="h-16 px-6 flex justify-between items-center text-sm font-semibold text-black bg-gradient-to-r from-purple-100 to-purple-200">
          <button 
            onClick={() => router.back()}
            className="text-purple-600 hover:text-purple-800 transition-colors"
          >
            ← Back
          </button>
          <div className="font-bold text-purple-700">Verification</div>
          <div className="flex gap-2 items-center text-xs">
            <span>📍</span>
            <span className="text-purple-600">Step 2/4</span>
          </div>
        </div>

        {/* Main Content */}
        <div className="p-8 pt-10">
          <h1 className="text-3xl font-bold text-purple-700 mb-4 text-left">
            Let's Verify Which People Serve/
            <br />
            Represent You!
          </h1>
          <p className="text-gray-600 mb-8">
            Based on your Indianapolis location, we found these neighborhoods and districts:
          </p>

          <div className={cities.length > 2 ? "grid grid-cols-1 sm:grid-cols-3 gap-4" : "space-y-4"}>
            {cities.map((city, index) => (
              <button
                key={index}
                onClick={() => handleCitySelect(city)}
                className={
                  (cities.length > 2
                    ? "w-full p-6 text-left bg-gray-50 rounded-xl border border-gray-200 hover:bg-purple-50 hover:border-purple-200 transition-all duration-200 focus:ring-2 focus:ring-purple-300 focus:outline-none text-base"
                    : "w-full p-4 text-left bg-gray-50 rounded-xl border border-gray-200 hover:bg-purple-50 hover:border-purple-200 transition-all duration-200 focus:ring-2 focus:ring-purple-300 focus:outline-none"
                  )
                }
              >
                <div className="flex items-center justify-between">
                  <span className="text-gray-800 font-medium">{city}</span>
                  <span className="text-purple-600">→</span>
                </div>
              </button>
            ))}
            {/* Other option */}
            <button
              onClick={handleOtherCity}
              className={
                (cities.length > 2
                  ? "w-full p-6 text-left bg-blue-50 rounded-xl border border-blue-200 hover:bg-blue-100 hover:border-blue-300 transition-all duration-200 focus:ring-2 focus:ring-blue-300 focus:outline-none text-base"
                  : "w-full p-4 text-left bg-blue-50 rounded-xl border border-blue-200 hover:bg-blue-100 hover:border-blue-300 transition-all duration-200 focus:ring-2 focus:ring-blue-300 focus:outline-none"
                )
              }
            >
              <div className="flex items-center justify-between">
                <span className="text-blue-800 font-medium">None of these Cities but close</span>
                <span className="text-blue-600">→</span>
              </div>
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="px-8 pb-8">
          <div className="bg-purple-50 rounded-xl p-4 border border-purple-200">
            <p className="text-sm text-purple-700 text-center">
              💡 We use your location to show you the right representatives and local services
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}