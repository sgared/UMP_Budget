import Link from 'next/link';
import { componentColors } from '../theme/colors';

export default function SitemapPage() {
  const pageCategories = [
    {
      title: "Core Pages",
      description: "Main application entry points",
      icon: "🏠",
      color: "deepPurple",
      pages: [
        {
          title: 'Home',
          path: '/',
          description: 'Landing page with overview of budget transparency and civic engagement',
          icon: '🏛️'
        },
        {
          title: 'Sitemap',
          path: '/sitemap',
          description: 'Developer navigation hub with all available pages',
          icon: '🗺️'
        }
      ]
    },
    {
      title: "Budget Analysis",
      description: "Government spending transparency tools",
      icon: "💰",
      color: "warmGold",
      pages: [
        {
          title: 'Budget Overview',
          path: '/budget',
          description: 'Main budget analysis section with spending breakdowns and insights',
          icon: '📊'
        },
        {
          title: 'Federal Budget',
          path: '/budget/federal',
          description: 'Detailed federal government spending analysis and department breakdowns',
          icon: '�🇸'
        },
        {
          title: 'State Budgets',
          path: '/budget/state',
          description: 'State-level spending on education, healthcare, transportation, and public safety',
          icon: '🏛️'
        },
        {
          title: 'Local Budgets',
          path: '/budget/local',
          description: 'City and county spending on local services, police, fire, and infrastructure',
          icon: '🏢'
        },
        {
          title: 'Budget Comparison',
          path: '/budget/compare',
          description: 'Compare spending across federal, state, and local government levels',
          icon: '⚖️'
        }
      ]
    },
    {
      title: "Civic Engagement",
      description: "Citizen participation and democracy tools",
      icon: "🗳️",
      color: "brightIndigo",
      pages: [
        {
          title: 'Civic Hub',
          path: '/civic',
          description: 'Citizen participation tools, representative information, and voting resources',
          icon: '🤝'
        },
        {
          title: 'Federal Civic',
          path: '/civic/federal',
          description: 'Connect with federal officials and participate in national politics',
          icon: '🇺🇸'
        },
        {
          title: 'State Civic',
          path: '/civic/state',
          description: 'Engage with state government and state-level political processes',
          icon: '🏛️'
        },
        {
          title: 'Local Civic',
          path: '/civic/local',
          description: 'Participate in city, county, and school district governance',
          icon: '🏢'
        }
      ]
    },
    {
      title: "Account Management",
      description: "Personal civic engagement tracking",
      icon: "👤",
      color: "darkViolet",
      pages: [
        {
          title: 'Profile',
          path: '/account',
          description: 'Personal civic engagement dashboard and activity tracking',
          icon: '📊'
        },
        {
          title: 'My Representatives',
          path: '/account/representatives',
          description: 'Track and contact your federal, state, and local representatives',
          icon: '🏛️'
        },
        {
          title: 'Running for Office',
          path: '/account/running',
          description: 'Information and resources for political candidates',
          icon: '🗳️'
        },
        {
          title: 'My Responses',
          path: '/account/responses',
          description: 'Track your submitted responses and feedback',
          icon: '💬'
        }
      ]
    },
    {
      title: "Articles & News",
      description: "Policy updates and civic information",
      icon: "📰",
      color: "iceBlue",
      pages: [
        {
          title: 'Article Hub',
          path: '/articles',
          description: 'Browse categorized articles on government policy and civic issues',
          icon: '📖'
        },
        {
          title: 'Community Responses',
          path: '/responses',
          description: 'View community responses and engagement with policy discussions',
          icon: '💬'
        }
      ]
    },
    {
      title: "Civic Calendar",
      description: "Government meetings and civic events",
      icon: "📅",
      color: "lavender",
      pages: [
        {
          title: 'Calendar',
          path: '/calendar',
          description: 'View upcoming government meetings, hearings, and civic engagement opportunities',
          icon: '📅'
        }
      ]
    },
    {
      title: "Feedback System",
      description: "Submit and track civic feedback",
      icon: "💭",
      color: "deepPurple",
      pages: [
        {
          title: 'Submit Feedback',
          path: '/feedback/submit',
          description: 'Submit feedback and suggestions on government policies',
          icon: '📝'
        },
        {
          title: 'Thank You',
          path: '/feedback/thank-you',
          description: 'Confirmation page with next steps for civic engagement',
          icon: '🙏'
        }
      ]
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      // Core Pages - Deep Purple theme
      deepPurple: {
        border: 'border-purple-900 border-opacity-20',
        bg: 'bg-purple-50',
        text: 'text-purple-900',
        hover: 'hover:border-purple-900 hover:border-opacity-30 hover:bg-purple-100',
        button: 'bg-purple-800 hover:bg-purple-900',
        style: { borderColor: '#4A1A5C33', backgroundColor: '#F3F4F6' }
      },
      // Budget Analysis - Warm Gold theme
      warmGold: {
        border: 'border-yellow-400 border-opacity-40',
        bg: 'bg-yellow-50',
        text: 'text-yellow-900',
        hover: 'hover:border-yellow-500 hover:bg-yellow-100',
        button: 'bg-yellow-600 hover:bg-yellow-700',
        style: { borderColor: '#F5A62333', backgroundColor: '#FFFBEB' }
      },
      // Civic Engagement - Bright Indigo theme
      brightIndigo: {
        border: 'border-indigo-400 border-opacity-40',
        bg: 'bg-indigo-50',
        text: 'text-indigo-900',
        hover: 'hover:border-indigo-500 hover:bg-indigo-100',
        button: 'bg-indigo-600 hover:bg-indigo-700',
        style: { borderColor: '#6C7CE833', backgroundColor: '#EEF2FF' }
      },
      // Account Management - Dark Violet theme
      darkViolet: {
        border: 'border-teal-600 border-opacity-30',
        bg: 'bg-teal-50',
        text: 'text-teal-900',
        hover: 'hover:border-teal-700 hover:bg-teal-100',
        button: 'bg-teal-700 hover:bg-teal-800',
        style: { borderColor: '#2E5B4A33', backgroundColor: '#F0FDFA' }
      },
      // Articles - Ice Blue theme
      iceBlue: {
        border: 'border-blue-300 border-opacity-50',
        bg: 'bg-blue-50',
        text: 'text-blue-900',
        hover: 'hover:border-blue-400 hover:bg-blue-100',
        button: 'bg-blue-500 hover:bg-blue-600',
        style: { borderColor: '#B8E0FF66', backgroundColor: '#EFF6FF' }
      },
      // Calendar/Feedback - Lavender theme
      lavender: {
        border: 'border-pink-300 border-opacity-50',
        bg: 'bg-pink-50',
        text: 'text-pink-900',
        hover: 'hover:border-pink-400 hover:bg-pink-100',
        button: 'bg-pink-500 hover:bg-pink-600',
        style: { borderColor: '#D4A5D433', backgroundColor: '#FDF2F8' }
      }
    };
    return colors[color as keyof typeof colors] || colors.deepPurple;
  };

  const totalPages = pageCategories.reduce((total, category) => total + category.pages.length, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Simple header */}
      <nav className="bg-white shadow-sm border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link href="/" className="text-2xl font-bold text-gray-900 hover:text-blue-600 transition-colors">
                UnionMorePerfect
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <Link 
                href="/budget" 
                className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Budget
              </Link>
              <Link 
                href="/civic" 
                className="text-gray-700 hover:text-green-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Civic
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero section */}
      <div className="relative overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl md:text-6xl">
              <span className="block">Developer</span>
              <span className="block text-blue-600">Navigation Hub</span>
            </h1>
            <p className="mt-3 max-w-md mx-auto text-base text-gray-500 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
              Explore all {totalPages} pages in the UnionMorePerfect application. Organized by category for easy navigation.
            </p>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Page categories */}
        <div className="space-y-12">
          {pageCategories.map((category, categoryIndex) => {
            const colorClasses = getColorClasses(category.color);
            
            return (
              <div key={categoryIndex} className="relative">
                {/* Category header */}
                <div className="text-center mb-8">
                  <div className="flex items-center justify-center mb-4">
                    <div className={`p-3 rounded-full ${colorClasses.bg} ${colorClasses.border} border-2`}>
                      <span className="text-2xl">{category.icon}</span>
                    </div>
                  </div>
                  <h2 className={`text-3xl font-bold ${colorClasses.text} mb-2`}>
                    {category.title}
                  </h2>
                  <p className="text-gray-600 max-w-2xl mx-auto">
                    {category.description}
                  </p>
                </div>

                {/* Page links grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {category.pages.map((page, pageIndex) => (
                    <Link
                      key={pageIndex}
                      href={page.path}
                      className={`
                        group block p-4 bg-white border-2 ${colorClasses.border} rounded-lg 
                        ${colorClasses.hover} transition-all duration-200 hover:shadow-md
                      `}
                    >
                      <div className="flex items-center mb-2">
                        <span className="text-lg mr-2">{page.icon}</span>
                        <h3 className="text-lg font-semibold text-gray-900 group-hover:text-gray-700">
                          {page.title}
                        </h3>
                      </div>
                      <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                        {page.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <code className="text-xs bg-gray-100 px-2 py-1 rounded font-mono text-gray-700">
                          {page.path}
                        </code>
                        <svg className={`w-4 h-4 ${colorClasses.text} opacity-0 group-hover:opacity-100 transition-opacity`} fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Development info section */}
        <div className="mt-16 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-8">
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center p-2 bg-blue-100 rounded-full mb-4">
              <span className="text-2xl">🔧</span>
            </div>
            <h3 className="text-2xl font-bold text-blue-900 mb-2">Development Information</h3>
            <p className="text-blue-700">Technical details and useful links</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-semibold text-blue-900 mb-3">Tech Stack</h4>
              <div className="space-y-2 text-sm text-blue-800">
                <div className="flex justify-between">
                  <span>Framework:</span>
                  <span className="font-medium">Next.js 14 with App Router</span>
                </div>
                <div className="flex justify-between">
                  <span>Styling:</span>
                  <span className="font-medium">Tailwind CSS</span>
                </div>
                <div className="flex justify-between">
                  <span>Language:</span>
                  <span className="font-medium">TypeScript (Strict Mode)</span>
                </div>
                <div className="flex justify-between">
                  <span>Server:</span>
                  <span className="font-medium">localhost:3000</span>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold text-blue-900 mb-3">SEO & Discovery</h4>
              <div className="space-y-3">
                <a 
                  href="/sitemap.xml" 
                  target="_blank"
                  className="flex items-center justify-between p-3 bg-white border border-blue-200 rounded-lg hover:border-blue-300 transition-colors text-sm"
                >
                  <span className="text-blue-800">Dynamic XML Sitemap</span>
                  <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </a>
                <a 
                  href="/robots.txt" 
                  target="_blank"
                  className="flex items-center justify-between p-3 bg-white border border-blue-200 rounded-lg hover:border-blue-300 transition-colors text-sm"
                >
                  <span className="text-blue-800">Robots Configuration</span>
                  <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}