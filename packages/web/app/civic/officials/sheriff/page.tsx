import Link from 'next/link';

export default function KerryForestalPage() {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        {/* Top Bar */}
        <div className="flex items-center px-4 py-3 bg-white border-b">
          <Link href="/county-home" className="mr-4 text-gray-600 hover:text-gray-900 text-2xl font-bold">←</Link>
          <span className="ml-2 text-lg font-semibold text-gray-800">City Sheriff</span>
        </div>

        {/* Main Content */}
        <main className="flex-1 w-full max-w-md mx-auto pb-24">
          {/* Photo */}
          <div className="w-32 h-32 bg-gray-200 rounded-full mx-auto mt-6 mb-4 flex items-center justify-center overflow-hidden">
            <img src="/api/placeholder/192/192" alt="Sheriff portrait placeholder" className="w-full h-full object-cover" />
          </div>
          {/* Title */}
          <h1 className="text-2xl font-extrabold text-center text-gray-900 mb-2">Kerry Forestal</h1>
          <p className="text-center text-purple-700 font-semibold mb-6">Marion County Sheriff</p>

          {/* What they do */}
          <section className="mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-2 text-center">What they do</h2>
            <div className="bg-purple-200 rounded-xl px-4 py-3 mb-2 text-sm text-gray-800 text-center font-medium">
              Oversees 960+ deputies, manages $158M budget, operates county jail, court security, civil process, emergency management.
            </div>
          </section>

          {/* Why it matters */}
          <section className="mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-2 text-center">Why It matters</h2>
            <div className="bg-purple-100 rounded-xl px-4 py-3 text-sm text-gray-700 text-center">
              The sheriff impacts public safety, justice reform, and community trust in Marion County.
            </div>
          </section>

          {/* Key Achievements */}
          <section className="mb-8">
            <h3 className="text-lg font-bold text-gray-900 mb-2 text-center">Key Achievements</h3>
            <ul className="space-y-2">
              <li className="bg-purple-50 rounded px-3 py-2 text-xs text-gray-800 text-center">Expanded community policing, reduced response times by 25%</li>
              <li className="bg-purple-50 rounded px-3 py-2 text-xs text-gray-800 text-center">Jail reform: 18% drop in recidivism</li>
              <li className="bg-purple-50 rounded px-3 py-2 text-xs text-gray-800 text-center">Modernized tech, improved accountability</li>
              <li className="bg-purple-50 rounded px-3 py-2 text-xs text-gray-800 text-center">500+ youth mentored in 2024</li>
            </ul>
          </section>

          {/* See Other Rep Button */}
          <button className="w-full bg-purple-700 text-white font-bold py-3 rounded-xl text-lg mb-4 opacity-80">See Other Rep</button>
        </main>

        {/* Bottom Navigation/Footer */}
        <footer className="fixed bottom-0 left-0 right-0 bg-gray-100 border-t flex justify-around items-center h-16 z-10">
          <Link href="/civic" className="flex flex-col items-center text-purple-700 font-bold">
            <span className="material-icons text-2xl">home</span>
            <span className="text-xs">Local</span>
          </Link>
          <Link href="/civic/state" className="flex flex-col items-center text-gray-600">
            <span className="material-icons text-2xl">account_balance</span>
            <span className="text-xs">State</span>
          </Link>
          <Link href="/civic/federal" className="flex flex-col items-center text-gray-600">
            <span className="material-icons text-2xl">flag</span>
            <span className="text-xs">Federal</span>
          </Link>
        </footer>
      </div>
    );
}