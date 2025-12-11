import Link from 'next/link';

export default function CivicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Navigation */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <h1 className="text-xl font-bold text-gray-900">
                Civic Engagement Hub
              </h1>
            </div>
            <div className="flex items-center space-x-6">
              <Link href="/civic/federal" className="text-gray-600 hover:text-gray-900 font-medium">
                Federal
              </Link>
              <Link href="/civic/state" className="text-gray-600 hover:text-gray-900 font-medium">
                State
              </Link>
              <Link href="/civic/local" className="text-gray-600 hover:text-gray-900 font-medium">
                Local
              </Link>
              <Link href="/account" className="p-2 text-gray-600 hover:text-gray-900">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
      {children}
    </div>
  );
}