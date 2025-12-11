import Link from 'next/link';

export default function BudgetLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link href="/" className="text-2xl font-bold text-blue-600">
                UnionMorePerfect
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <Link 
                href="/budget/federal" 
                className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium"
              >
                Federal
              </Link>
              <Link 
                href="/budget/state" 
                className="text-gray-700 hover:text-green-600 px-3 py-2 rounded-md text-sm font-medium"
              >
                State
              </Link>
              <Link 
                href="/budget/local" 
                className="text-gray-700 hover:text-purple-600 px-3 py-2 rounded-md text-sm font-medium"
              >
                Local
              </Link>
              <Link 
                href="/budget/compare" 
                className="bg-purple-600 text-white hover:bg-purple-700 px-3 py-2 rounded-md text-sm font-medium"
              >
                Compare
              </Link>
            </div>
          </div>
        </div>
      </nav>
      {children}
    </div>
  );
}