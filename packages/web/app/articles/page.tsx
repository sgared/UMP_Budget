import Link from 'next/link';

export default function ArticlesPage() {
  const articles = [
    {
      id: 1,
      title: "President Trump Signs Executive Order #450",
      summary: "This order does the following: Makes it easier to deport undocumented people without court hearings...",
      date: "December 10, 2024",
      category: "Federal",
      readTime: "3 min read",
      author: "Government Press Office",
      featured: true
    },
    {
      id: 2,
      title: "Understanding Your Local Government",
      summary: "Learn how city councils work and how you can participate in local decision-making processes.",
      date: "December 8, 2024", 
      category: "Local",
      readTime: "5 min read",
      author: "Civic Education Team",
      featured: false
    },
    {
      id: 3,
      title: "State Budget Process Explained",
      summary: "How state budgets are created, debated, and passed - and where citizens can have input.",
      date: "December 5, 2024",
      category: "State", 
      readTime: "4 min read",
      author: "Budget Analysis Team",
      featured: false
    },
    {
      id: 4,
      title: "2025 Election Calendar",
      summary: "Important dates for upcoming federal, state, and local elections in your area.",
      date: "December 1, 2024",
      category: "Elections",
      readTime: "2 min read", 
      author: "Elections Office",
      featured: false
    }
  ];

  const categories = [
    { name: "All", count: articles.length, color: "gray" },
    { name: "Federal", count: 1, color: "green" },
    { name: "State", count: 1, color: "blue" },
    { name: "Local", count: 1, color: "purple" },
    { name: "Elections", count: 1, color: "red" }
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Federal': return 'bg-green-100 text-green-800';
      case 'State': return 'bg-blue-100 text-blue-800';
      case 'Local': return 'bg-purple-100 text-purple-800';
      case 'Elections': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          📰 Articles & Updates
        </h1>
        <p className="text-lg text-gray-600">
          Stay informed about government actions, policy changes, and civic opportunities
        </p>
      </div>

      {/* Category Filter */}
      <div className="mb-8">
        <div className="flex flex-wrap gap-2">
          {categories.map((category, index) => (
            <button
              key={index}
              className={`px-4 py-2 rounded-lg border transition-colors ${
                index === 0 
                  ? 'bg-purple-600 text-white border-purple-600' 
                  : 'bg-white text-gray-700 border-gray-300 hover:border-purple-300'
              }`}
            >
              {category.name} ({category.count})
            </button>
          ))}
        </div>
      </div>

      {/* Featured Article */}
      {articles.find(a => a.featured) && (
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Featured</h2>
          {articles
            .filter(article => article.featured)
            .map((article) => (
              <Link key={article.id} href={`/articles/${article.id}`} className="block group">
                <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow border-l-4 border-purple-600">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <span className={`inline-block px-3 py-1 text-sm font-medium rounded-full mb-3 ${getCategoryColor(article.category)}`}>
                        {article.category}
                      </span>
                      <h3 className="text-2xl font-bold text-gray-900 group-hover:text-purple-600 mb-2 transition-colors">
                        {article.title}
                      </h3>
                      <p className="text-gray-600 mb-3 leading-relaxed">
                        {article.summary}
                      </p>
                      <div className="flex items-center text-sm text-gray-500 space-x-4">
                        <span>{article.author}</span>
                        <span>•</span>
                        <span>{article.date}</span>
                        <span>•</span>
                        <span>{article.readTime}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-purple-600 font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                    Read Full Article →
                  </div>
                </div>
              </Link>
            ))}
        </div>
      )}

      {/* Recent Articles */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Articles</h2>
        <div className="space-y-6">
          {articles
            .filter(article => !article.featured)
            .map((article) => (
              <Link key={article.id} href={`/articles/${article.id}`} className="block group">
                <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center mb-3">
                        <span className={`px-3 py-1 text-sm font-medium rounded-full mr-3 ${getCategoryColor(article.category)}`}>
                          {article.category}
                        </span>
                        <span className="text-sm text-gray-500">{article.readTime}</span>
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 group-hover:text-purple-600 mb-2 transition-colors">
                        {article.title}
                      </h3>
                      <p className="text-gray-600 mb-3">
                        {article.summary}
                      </p>
                      <div className="flex items-center text-sm text-gray-500 space-x-4">
                        <span>{article.author}</span>
                        <span>•</span>
                        <span>{article.date}</span>
                      </div>
                    </div>
                    <div className="text-purple-600 opacity-0 group-hover:opacity-100 transition-opacity ml-4">
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
        </div>
      </div>

      {/* Load More */}
      <div className="mt-8 text-center">
        <button className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors">
          Load More Articles
        </button>
      </div>
    </div>
  );
}