import Link from 'next/link';

interface FooterProps {
  variant?: 'county' | 'state' | 'federal';
}

export default function Footer({ variant = 'county' }: FooterProps) {
  const getBackgroundClasses = () => {
    switch (variant) {
      case 'federal':
        return 'bg-gradient-to-r from-red-800 via-blue-900 to-red-800';
      case 'state':
        return 'bg-gradient-to-r from-green-800 via-blue-900 to-green-800';
      case 'county':
      default:
        return 'bg-gradient-to-r from-purple-900 via-indigo-900 to-purple-900';
    }
  };

  const getAccentColor = () => {
    switch (variant) {
      case 'federal':
        return 'red';
      case 'state':
        return 'green';
      case 'county':
      default:
        return 'purple';
    }
  };

  const accentColor = getAccentColor();

  return (
    <footer className={`${getBackgroundClasses()} text-white w-full`}>
      {/* Government Level Navigation */}
      <div className="bg-black bg-opacity-20 border-b border-white border-opacity-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-center space-x-8">
            <Link href="/county-home" className={`px-4 py-2 rounded-lg transition-colors font-medium ${variant === 'county' ? 'bg-purple-100 text-purple-800' : 'text-white hover:bg-white hover:bg-opacity-20'}`}>
              County Government
            </Link>
            <Link href="/state-home" className={`px-4 py-2 rounded-lg transition-colors font-medium ${variant === 'state' ? 'bg-green-100 text-green-800' : 'text-white hover:bg-white hover:bg-opacity-20'}`}>
              State Government
            </Link>
            <Link href="/federal-home" className={`px-4 py-2 rounded-lg transition-colors font-medium ${variant === 'federal' ? 'bg-red-100 text-red-800' : 'text-white hover:bg-white hover:bg-opacity-20'}`}>
              Federal Government
            </Link>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div className="col-span-1 md:col-span-2">
            <h3 className={`text-2xl font-bold mb-4 bg-gradient-to-r from-${accentColor}-200 to-indigo-200 bg-clip-text text-transparent`}>
              Union More Perfect
            </h3>
            <p className={`text-${accentColor}-200 mb-4 leading-relaxed`}>
              Empowering citizens through transparency. Bridging the gap between you and your government—because democracy works best when we all participate.
            </p>
            <div className={`flex items-center space-x-2 text-${accentColor}-300`}>
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-sm">Making Government Accessible to All</span>
            </div>
          </div>

          {/* Government Links */}
          <div>
            <h4 className={`text-lg font-semibold mb-4 text-${accentColor}-100`}>Your Government</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/county-home" className={`text-${accentColor}-300 hover:text-white transition-colors flex items-center`}>
                  <span className="mr-2">🏛️</span>
                  County Government
                </Link>
              </li>
              <li>
                <Link href="/state-home" className={`text-${accentColor}-300 hover:text-white transition-colors flex items-center`}>
                  <span className="mr-2">🏢</span>
                  State Government
                </Link>
              </li>
              <li>
                <Link href="/federal-home" className={`text-${accentColor}-300 hover:text-white transition-colors flex items-center`}>
                  <span className="mr-2">🇺🇸</span>
                  Federal Government
                </Link>
              </li>
              <li>
                <Link href="/budget" className={`text-${accentColor}-300 hover:text-white transition-colors flex items-center`}>
                  <span className="mr-2">💰</span>
                  Budget Transparency
                </Link>
              </li>
            </ul>
          </div>

          {/* Civic Resources */}
          <div>
            <h4 className={`text-lg font-semibold mb-4 text-${accentColor}-100`}>Civic Resources</h4>
            <ul className="space-y-2">
              <li>
                <a href="https://vote.gov" target="_blank" rel="noopener noreferrer" className={`text-${accentColor}-300 hover:text-white transition-colors flex items-center`}>
                  <span className="mr-2">🗳️</span>
                  Voter Registration
                </a>
              </li>
              <li>
                <a href="https://www.usa.gov/contact-elected-officials" target="_blank" rel="noopener noreferrer" className={`text-${accentColor}-300 hover:text-white transition-colors flex items-center`}>
                  <span className="mr-2">📞</span>
                  Contact Officials
                </a>
              </li>
              <li>
                <a href="https://www.congress.gov" target="_blank" rel="noopener noreferrer" className={`text-${accentColor}-300 hover:text-white transition-colors flex items-center`}>
                  <span className="mr-2">📜</span>
                  Track Legislation
                </a>
              </li>
              <li>
                <a href="https://www.regulations.gov" target="_blank" rel="noopener noreferrer" className={`text-${accentColor}-300 hover:text-white transition-colors flex items-center`}>
                  <span className="mr-2">⚖️</span>
                  Public Comment
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Civic Engagement Banner */}
        <div className={`border-t border-${accentColor}-700 pt-8 mb-8`}>
          <div className={`bg-${accentColor}-800/50 rounded-lg p-6 backdrop-blur-sm`}>
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="mb-4 md:mb-0">
                <h4 className={`text-xl font-semibold mb-2 text-${accentColor}-100`}>"We the People"</h4>
                <p className={`text-${accentColor}-300 text-sm`}>
                  "...in Order to form a more perfect Union"
                </p>
              </div>
              <div className="flex space-x-4">
                <Link href="/get-started" className={`bg-white text-${accentColor}-900 px-6 py-3 rounded-lg font-semibold hover:bg-${accentColor}-100 transition-colors`}>
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className={`border-t border-${accentColor}-700 pt-6`}>
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className={`text-${accentColor}-300 text-sm`}>
              <p>&copy; {new Date().getFullYear()} Union More Perfect. A project for the people, by the people.</p>
            </div>
            <div className={`flex space-x-6 text-sm text-${accentColor}-300`}>
              <Link href="/about" className="hover:text-white transition-colors">
                About
              </Link>
              <Link href="/privacy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-white transition-colors">
                Terms of Service
              </Link>
              <Link href="/accessibility" className="hover:text-white transition-colors">
                Accessibility
              </Link>
            </div>
          </div>
          <div className={`mt-4 text-center text-xs text-${accentColor}-400`}>
            <p>This platform is non-partisan and committed to serving all Americans.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
