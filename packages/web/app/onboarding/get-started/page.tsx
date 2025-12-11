'use client'

import { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'

export default function GetStartedPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const level = searchParams.get('level') || 'local'
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    zipCode: '',
    phoneNumber: ''
  })

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleSubmit = () => {
    // Validate form
    if (!formData.firstName || !formData.lastName) {
      alert('Please fill in your name')
      return
    }

    // Use Indianapolis downtown data for the flow
    const locationData = {
      ...formData,
      level,
      zipCode: '46204', // Downtown Indianapolis
      city: 'Indianapolis',
      state: 'Indiana',
      county: 'Marion County',
      year: '2025'
    }

    // Store user data with Indianapolis location info
    localStorage.setItem('onboardingData', JSON.stringify(locationData))
    
    // For state-level, go directly to state home page (no city/county selection needed)
    if (level === 'state') {
      router.push('/state-home')
    } else {
      // Route to verification page for local level
      router.push('/onboarding/verify-representatives')
    }
  }

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'local': return 'from-blue-600 to-purple-600'
      case 'state': return 'from-green-600 to-blue-600'
      case 'federal': return 'from-purple-600 to-indigo-600'
      default: return 'from-purple-600 to-blue-600'
    }
  }

  const getLevelText = (level: string) => {
    switch (level) {
      case 'local': return 'Local'
      case 'state': return 'State'
      case 'federal': return 'Federal'
      default: return 'Government'
    }
  }

  return (
    <div className="h-screen bg-purple-200 flex justify-center items-center p-5 overflow-hidden">
      <div className="w-full max-w-md bg-white rounded-[40px] shadow-2xl overflow-hidden relative max-h-[90vh]">
        {/* Header matching mobile status bar style */}
        <div className="h-16 px-6 flex justify-between items-center text-sm font-semibold text-black bg-gradient-to-r from-purple-100 to-purple-200">
          <div className="font-bold text-purple-700">Union More Perfect</div>
          <div className="flex gap-2 items-center text-xs">
            <span>📍</span>
            <span className="text-purple-600">{getLevelText(level)} Setup</span>
          </div>
        </div>

        {/* Main Content */}
        <div className="p-6 pt-8 overflow-y-auto max-h-[calc(90vh-4rem)]">
          <h1 className="text-2xl font-bold text-purple-700 mb-3 text-left">
            Let's Get Started!
          </h1>
          <p className="text-gray-600 mb-6 text-sm">
            We need your information to show you relevant {level} government information.
          </p>

          <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}>
            <div>
              <input 
                type="text" 
                placeholder="First Name" 
                required 
                value={formData.firstName}
                onChange={(e) => handleInputChange('firstName', e.target.value)}
                className="w-full p-4 text-base border-none bg-gray-50 rounded-xl outline-none text-black placeholder-gray-500 font-normal focus:bg-gray-200 focus:ring-2 focus:ring-purple-300 transition-all"
              />
            </div>
            
            <div>
              <input 
                type="text" 
                placeholder="Last Name" 
                required 
                value={formData.lastName}
                onChange={(e) => handleInputChange('lastName', e.target.value)}
                className="w-full p-4 text-base border-none bg-gray-50 rounded-xl outline-none text-black placeholder-gray-500 font-normal focus:bg-gray-200 focus:ring-2 focus:ring-purple-300 transition-all"
              />
            </div>
            
            <div>
              <input 
                type="text" 
                placeholder="Zip Code" 
                value="46204" 
                readOnly
                className="w-full p-4 text-base border-none bg-gray-100 rounded-xl outline-none text-black placeholder-gray-500 font-normal cursor-not-allowed"
              />
              <p className="text-xs text-gray-500 mt-1">Downtown Indianapolis, Indiana</p>
            </div>
            
            <div>
              <input 
                type="tel" 
                placeholder="Phone Number" 
                value={formData.phoneNumber}
                onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
                className="w-full p-4 text-base border-none bg-gray-50 rounded-xl outline-none text-black placeholder-gray-500 font-normal focus:bg-gray-200 focus:ring-2 focus:ring-purple-300 transition-all"
              />
            </div>

            <button
              type="submit"
              className={`w-full bg-gradient-to-r ${getLevelColor(level)} text-white p-4 text-lg font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] mt-6`}
            >
              Submit
            </button>
          </form>

          {/* Footer */}
          <div className="pt-4 text-center">
            <p className="text-xs text-gray-500 leading-relaxed">
              Your information helps us show you the right representatives and local government services.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}