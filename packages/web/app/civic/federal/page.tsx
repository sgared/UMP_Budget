import Link from 'next/link';

export default function FederalCivicPage() {
  const federalArticles = [
    {
      id: 'infrastructure-investment-act',
      title: 'President Biden Signs Infrastructure Investment Act',
      summary: '$1.2 trillion investment in roads, bridges, broadband, and clean energy infrastructure...',
      date: 'December 15, 2024',
      author: 'White House',
      category: 'Federal Policy',
      readTime: '4 min read',
      image: '/api/placeholder/400/128',
      imageAlt: 'White House'
    },
    {
      id: 'defense-budget-2025',
      title: 'Pentagon Announces 2025 Defense Budget Priorities',
      summary: '$816 billion defense budget focuses on modernizing military technology and cybersecurity...',
      date: 'December 10, 2024',
      author: 'Department of Defense',
      category: 'Defense',
      readTime: '5 min read',
      image: '/videos/defense-budget-briefing.mp4',
      imageAlt: 'Defense Budget Briefing',
      isVideo: true
    },
    {
      id: 'social-security-increase-2025',
      title: 'Social Security Benefits Increase 3.2% for 2025',
      summary: 'Cost of living adjustment affects 67 million Social Security beneficiaries...',
      date: 'December 5, 2024',
      author: 'Social Security Administration',
      category: 'Social Programs',
      readTime: '3 min read',
      image: '/api/placeholder/400/128',
      imageAlt: 'Social Security Administration'
    },
    {
      id: 'healthcare-reform-2024',
      title: 'Congress Passes Bipartisan Healthcare Reform',
      summary: 'New legislation aims to reduce prescription drug costs and expand Medicare coverage...',
      date: 'November 28, 2024',
      author: 'U.S. Congress',
      category: 'Healthcare',
      readTime: '6 min read',
      image: '/api/placeholder/400/128',
      imageAlt: 'Congress Building'
    }
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Federal Policy': return 'bg-green-100 text-green-800';
      case 'Defense': return 'bg-red-100 text-red-800';
      case 'Social Programs': return 'bg-blue-100 text-blue-800';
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
            className="text-green-600 hover:text-green-700 font-medium text-sm mr-3"
          >
            ← Back to Civic Hub
          </Link>
          <span className="text-gray-400 text-sm">|</span>
          <span className="text-gray-600 text-sm ml-3">Federal Level</span>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          🏛️ Federal Government News & Updates
        </h1>
        <p className="text-lg text-gray-600">
          Stay informed about federal policy, legislation, and government actions
        </p>
      </div>

      {/* Category Filter */}
      <div className="mb-8">
        <div className="flex flex-wrap gap-2">
          <button className="bg-green-600 text-white px-4 py-2 rounded-lg border border-green-600">
            All Federal (4)
          </button>
          <button className="bg-white text-gray-700 border border-gray-300 hover:border-green-300 px-4 py-2 rounded-lg transition-colors">
            Federal Policy (1)
          </button>
          <button className="bg-white text-gray-700 border border-gray-300 hover:border-green-300 px-4 py-2 rounded-lg transition-colors">
            Defense (1)
          </button>
          <button className="bg-white text-gray-700 border border-gray-300 hover:border-green-300 px-4 py-2 rounded-lg transition-colors">
            Social Programs (1)
          </button>
          <button className="bg-white text-gray-700 border border-gray-300 hover:border-green-300 px-4 py-2 rounded-lg transition-colors">
            Healthcare (1)
          </button>
        </div>
      </div>

      {/* Articles Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6 mb-8">
        {federalArticles.map((article) => (
          <div key={article.id} className="block group">
            <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 border-l-4 border-green-500">
              {/* Media */}
              <div className="w-full h-32 bg-gray-200 rounded-lg mb-4 overflow-hidden">
                {article.isVideo ? (
                  <video 
                    className="w-full h-full object-cover" 
                    poster="/api/placeholder/400/128"
                    controls={false}
                    muted
                  >
                    <source src={article.image} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                ) : (
                  <img 
                    src={article.image} 
                    alt={article.imageAlt} 
                    className="w-full h-full object-cover"
                  />
                )}
              </div>

              {/* Content */}
              <div className="flex items-center mb-3">
                <span className={`px-3 py-1 text-sm font-medium rounded-full mr-3 ${getCategoryColor(article.category)}`}>
                  {article.category}
                </span>
                <span className="text-sm text-gray-500">{article.readTime}</span>
              </div>

              <h3 className="text-lg font-semibold text-gray-900 group-hover:text-green-600 mb-2 transition-colors">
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

      {/* Federal Government Overview */}
      <div className="bg-green-50 rounded-lg p-6 mb-8">
        <h2 className="text-xl font-semibold text-green-900 mb-4">
          About Federal Government
        </h2>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-700 mb-1">3</div>
            <div className="text-sm text-green-600">Branches of Government</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-700 mb-1">535</div>
            <div className="text-sm text-green-600">Congress Members</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-700 mb-1">$6.3T</div>
            <div className="text-sm text-green-600">Federal Budget FY 2025</div>
          </div>
        </div>
      </div>

      {/* Quick Links */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Federal Government Resources
        </h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link href="/federal-home" className="text-green-600 hover:text-green-700 text-sm font-medium">
            → Federal Home Page
          </Link>
          <Link href="/articles" className="text-green-600 hover:text-green-700 text-sm font-medium">
            → All Articles
          </Link>
          <Link href="/budget/federal" className="text-green-600 hover:text-green-700 text-sm font-medium">
            → Federal Budget
          </Link>
          <Link href="/civic/state" className="text-green-600 hover:text-green-700 text-sm font-medium">
            → State Level
          </Link>
        </div>
      </div>
    </div>
  );
}