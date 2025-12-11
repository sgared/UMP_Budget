import Link from 'next/link';

export default function SenatePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-md mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/civic/representatives/federal" className="p-2">
              <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </Link>
            <h1 className="text-xl font-bold text-gray-900">U.S. Senate</h1>
            <Link href="/account" className="p-2">
              <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 py-6 space-y-6">
        
        {/* What they do */}
        <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl p-6 text-white">
          <h2 className="text-xl font-bold mb-4">What they do</h2>
          <div className="space-y-3 text-purple-100">
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-white rounded-full"></div>
              <span>Pass federal laws & legislation</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-white rounded-full"></div>
              <span>Confirm presidential appointments</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-white rounded-full"></div>
              <span>Control federal spending & budget</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-white rounded-full"></div>
              <span>Try impeachment cases</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-white rounded-full"></div>
              <span>Represent state interests nationally</span>
            </div>
          </div>
        </div>

        {/* Why It matters */}
        <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl p-6 text-white">
          <h2 className="text-xl font-bold mb-4">Why It matters</h2>
          <div className="space-y-3 text-purple-100">
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-white rounded-full"></div>
              <span>Equal representation for all states</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-white rounded-full"></div>
              <span>Checks & balances on executive power</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-white rounded-full"></div>
              <span>Shapes national policy direction</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-white rounded-full"></div>
              <span>Protects minority party rights</span>
            </div>
          </div>
        </div>

        {/* Current Senators */}
        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
              <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <span className="text-sm font-medium text-gray-600">Your Indiana Senators</span>
          </div>
          
          <div className="space-y-4">
            <div className="border-b border-gray-100 pb-3">
              <div className="font-bold text-lg text-gray-900">Todd Young (R)</div>
              <div className="text-sm text-gray-600">Senior Senator</div>
              <div className="text-xs text-gray-500">Term: 2017-2029</div>
            </div>
            
            <div>
              <div className="font-bold text-lg text-gray-900">Mike Braun (R)</div>
              <div className="text-sm text-gray-600">Junior Senator</div>
              <div className="text-xs text-gray-500">Term: 2019-2025</div>
            </div>
            
            <div className="space-y-2 pt-2">
              <div className="bg-gray-900 h-3 rounded w-3/4"></div>
              <div className="bg-gray-900 h-3 rounded w-2/3"></div>
              <div className="bg-gray-900 h-3 rounded w-1/2"></div>
            </div>
          </div>
        </div>

        {/* See Other Rep */}
        <button className="w-full bg-gray-600 text-white py-4 rounded-xl font-semibold text-lg hover:bg-gray-700 transition-colors">
          See Other Rep
        </button>

        {/* Bottom Navigation */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2">
          <div className="max-w-md mx-auto">
            <div className="flex justify-around">
              <Link href="/" className="flex flex-col items-center py-2 px-3">
                <svg className="w-6 h-6 text-gray-400 mb-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
                </svg>
                <span className="text-xs text-gray-400">Home</span>
              </Link>
              
              <Link href="/civic/representatives/local" className="flex flex-col items-center py-2 px-3">
                <svg className="w-6 h-6 text-gray-400 mb-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
                </svg>
                <span className="text-xs text-gray-400">Local</span>
              </Link>
              
              <Link href="/civic/representatives/state" className="flex flex-col items-center py-2 px-3">
                <svg className="w-6 h-6 text-gray-400 mb-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
                <span className="text-xs text-gray-400">State</span>
              </Link>
              
              <Link href="/civic/representatives/federal" className="flex flex-col items-center py-2 px-3">
                <svg className="w-6 h-6 text-purple-600 mb-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/>
                </svg>
                <span className="text-xs text-purple-600 font-semibold">Federal</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}