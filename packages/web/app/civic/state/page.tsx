import Link from 'next/link';

export default function StateCivicPage() {
  const indianaStateArticles = [
    {
      id: 'business-investment-2024',
      title: 'Indiana Attracts $2.3B in New Business Investment',
      summary: 'State economic development initiatives bring tech companies to Indianapolis area...',
      date: 'November 30, 2024',
      author: 'Economic Development',
      category: 'Economic Development',
      readTime: '4 min read',
      image: '/api/placeholder/400/128',
      imageAlt: 'Indiana Business Development'
    },
    {
      id: 'education-funding-increase',
      title: 'Indiana Legislature Approves $500M Education Funding Increase',
      summary: 'Bipartisan support for increasing K-12 education funding and teacher pay raises...',
      date: 'December 8, 2024',
      author: 'Indiana General Assembly',
      category: 'Education',
      readTime: '5 min read',
      image: '/api/placeholder/400/128',
      imageAlt: 'Indiana State House'
    },
    {
      id: 'infrastructure-improvements',
      title: 'Governor Holcomb Announces $2.8B Infrastructure Plan',
      summary: 'Comprehensive plan to improve roads, bridges, and broadband access across Indiana...',
      date: 'December 1, 2024',
      author: 'Governor\'s Office',
      category: 'Infrastructure',
      readTime: '3 min read',
      image: '/api/placeholder/400/128',
      imageAlt: 'Indiana Infrastructure'
    },
    {
      id: 'healthcare-expansion',
      title: 'Indiana Expands Rural Healthcare Access Program',
      summary: 'New telemedicine initiatives and rural clinic funding to improve healthcare access...',
      date: 'November 25, 2024',
      author: 'Indiana Health Department',
      category: 'Healthcare',
      readTime: '4 min read',
      image: '/api/placeholder/400/128',
      imageAlt: 'Rural Healthcare Clinic'
    }
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Economic Development': return 'bg-green-100 text-green-800';
      case 'Education': return 'bg-blue-100 text-blue-800';
      case 'Infrastructure': return 'bg-orange-100 text-orange-800';
      case 'Healthcare': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center mb-4">
          <Link 
            href="/civic" 
            className="text-blue-600 hover:text-blue-700 font-medium text-sm mr-3"
          >
            ← Back to Civic Hub
          </Link>
          <span className="text-gray-400 text-sm">|</span>
          <span className="text-gray-600 text-sm ml-3">State Level</span>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          🏛️ Indiana State News & Updates
        </h1>
        <p className="text-lg text-gray-600">
          Stay informed about Indiana state government actions and legislation
        </p>
      </div>

      {/* Category Filter */}
      <div className="mb-8">
        <div className="flex flex-wrap gap-2">
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg border border-blue-600">
            All Indiana (4)
          </button>
          <button className="bg-white text-gray-700 border border-gray-300 hover:border-blue-300 px-4 py-2 rounded-lg transition-colors">
            Economic Dev (1)
          </button>
          <button className="bg-white text-gray-700 border border-gray-300 hover:border-blue-300 px-4 py-2 rounded-lg transition-colors">
            Education (1)
          </button>
          <button className="bg-white text-gray-700 border border-gray-300 hover:border-blue-300 px-4 py-2 rounded-lg transition-colors">
            Infrastructure (1)
          </button>
          <button className="bg-white text-gray-700 border border-gray-300 hover:border-blue-300 px-4 py-2 rounded-lg transition-colors">
            Healthcare (1)
          </button>
        </div>
      </div>

      {/* Articles Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6 mb-8">
        {indianaStateArticles.map((article) => (
          <div key={article.id} className="block group">
            <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 border-l-4 border-blue-500">
              {/* Image */}
              <div className="w-full h-32 bg-gray-200 rounded-lg mb-4 overflow-hidden">
                <img 
                  src={article.image} 
                  alt={article.imageAlt} 
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content */}
              <div className="flex items-center mb-3">
                <span className={`px-3 py-1 text-sm font-medium rounded-full mr-3 ${getCategoryColor(article.category)}`}>
                  {article.category}
                </span>
                <span className="text-sm text-gray-500">{article.readTime}</span>
              </div>

              <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 mb-2 transition-colors">
                {article.title}
              </h3>
              
              <p className="text-gray-600 text-sm mb-3 leading-relaxed">
                {article.summary}
              </p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center text-sm text-gray-500 space-x-4">
                  <span>{article.author}</span>
                  <span>•</span>
                  <span>{article.date}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Indiana State Overview */}
      <div className="bg-blue-50 rounded-lg p-6 mb-8">
        <h2 className="text-xl font-semibold text-blue-900 mb-4">
          About Indiana Government
        </h2>
        <div className="grid md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-700 mb-1">6.8M</div>
            <div className="text-sm text-blue-600">Population</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-700 mb-1">150</div>
            <div className="text-sm text-blue-600">Legislature Seats</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-700 mb-1">$37.5B</div>
            <div className="text-sm text-blue-600">State Budget FY 2025</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-700 mb-1">92</div>
            <div className="text-sm text-blue-600">Counties</div>
          </div>
        </div>
      </div>

      {/* Quick Links */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Indiana Government Resources
        </h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link href="/state-home" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
            → Indiana State Home
          </Link>
          <Link href="/articles" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
            → All Articles
          </Link>
          <Link href="/civic/local" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
            → Local Level
          </Link>
          <Link href="/civic/federal" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
            → Federal Level
          </Link>
        </div>
      </div>
    </div>
  );
}