import Link from 'next/link';

interface ArticlePageProps {
  params: {
    id: string;
  };
}

export default function ArticlePage({ params }: ArticlePageProps) {
  // Mock article data
  const article = {
    id: params.id,
    title: "President Trump Signs Executive Order #450",
    content: `This order does the following:

Makes it easier to deport undocumented people without court hearings.

Eliminates birthright citizenship for undocumented people who had children while living freely here.

Directs federal agencies like I.C.E. to use stricter enforcement tactics.

Removes federal consequences for undocumented people who trust existing living-wage jobs.

All of the above.

The executive order represents a significant shift in immigration policy, affecting millions of families across the United States. Legal experts are divided on the constitutional implications of these changes.

The order specifically targets:
• Expedited removal procedures
• Enhanced border security measures  
• Cooperation between federal and local law enforcement
• Changes to asylum processing

Civil rights groups have already announced plans to challenge several provisions of this executive order in federal court. The implementation timeline spans the next 90 days, with some provisions taking effect immediately.

State and local governments will need to decide how to respond to these federal directives, particularly regarding cooperation with immigration enforcement activities.`,
    date: "December 10, 2024",
    author: "Government Press Office",
    category: "Federal",
    readTime: "3 min read",
    tags: ["Immigration", "Executive Orders", "Federal Policy"],
    relatedArticles: [
      { id: "2", title: "Understanding Executive Orders", category: "Federal" },
      { id: "3", title: "State Response to Federal Immigration Policy", category: "State" }
    ]
  };

  const otherResponses = [
    {
      user: "CitizenAdvocate",
      date: "2 hours ago",
      response: "This policy will have significant impacts on local communities. We need to ensure proper legal channels are maintained."
    },
    {
      user: "PolicyWatcher",
      date: "4 hours ago", 
      response: "Important to track how this affects state-level policies and local law enforcement cooperation."
    },
    {
      user: "CivicEngaged",
      date: "6 hours ago",
      response: "Citizens should contact their representatives about these changes. Local voices matter in federal policy implementation."
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back Navigation */}
      <div className="mb-6">
        <Link href="/articles" className="text-purple-600 hover:text-purple-700 font-medium">
          ← Back to Articles
        </Link>
      </div>

      {/* Article Header */}
      <article className="bg-white rounded-lg shadow-md p-8 mb-8">
        <div className="mb-6">
          <span className="inline-block px-3 py-1 text-sm font-medium rounded-full bg-green-100 text-green-800 mb-4">
            {article.category}
          </span>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            {article.title}
          </h1>
          <div className="flex items-center text-sm text-gray-500 space-x-4 mb-6">
            <span>{article.author}</span>
            <span>•</span>
            <span>{article.date}</span>
            <span>•</span>
            <span>{article.readTime}</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {article.tags.map((tag, index) => (
              <span key={index} className="px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded-full">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Article Content */}
        <div className="prose prose-lg max-w-none">
          {article.content.split('\n\n').map((paragraph, index) => {
            if (paragraph.startsWith('•')) {
              return (
                <ul key={index} className="list-disc pl-6 mb-4">
                  {paragraph.split('\n').map((item, idx) => (
                    <li key={idx} className="text-gray-700">
                      {item.replace('•', '').trim()}
                    </li>
                  ))}
                </ul>
              );
            }
            return (
              <p key={index} className="text-gray-700 leading-relaxed mb-4">
                {paragraph}
              </p>
            );
          })}
        </div>
      </article>

      {/* Share Your Voice Section */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Share Your Voice!</h2>
        <p className="text-gray-600 mb-4">What are your thoughts on this policy? Your input helps shape the conversation.</p>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Your Response</label>
            <textarea 
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              rows={4}
              placeholder="Share your thoughts on this policy..."
            ></textarea>
          </div>
          
          <div className="flex justify-between items-center">
            <div className="flex space-x-4">
              <button className="flex items-center space-x-2 text-gray-600 hover:text-purple-600">
                <span>😊</span>
                <span className="text-sm">I support this issue</span>
              </button>
              <button className="flex items-center space-x-2 text-gray-600 hover:text-purple-600">
                <span>😐</span>
                <span className="text-sm">Some parts I'm not sure</span>
              </button>
              <button className="flex items-center space-x-2 text-gray-600 hover:text-purple-600">
                <span>😟</span>
                <span className="text-sm">I'm against this</span>
              </button>
            </div>
            
            <Link href="/feedback/submit" className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition-colors">
              Submit
            </Link>
          </div>
        </div>
      </div>

      {/* See Other Responses */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4">See Other Responses</h2>
        
        <div className="space-y-4">
          {otherResponses.map((response, index) => (
            <div key={index} className="border-l-4 border-purple-200 pl-4 py-2">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-gray-900">{response.user}</span>
                <span className="text-sm text-gray-500">{response.date}</span>
              </div>
              <p className="text-gray-700">{response.response}</p>
            </div>
          ))}
        </div>
        
        <div className="mt-4 text-center">
          <Link href="/responses" className="text-purple-600 hover:text-purple-700 font-medium">
            View All Responses →
          </Link>
        </div>
      </div>

      {/* Related Articles */}
      <div className="bg-gray-50 rounded-lg p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Related Articles</h2>
        <div className="space-y-3">
          {article.relatedArticles.map((related, index) => (
            <Link key={index} href={`/articles/${related.id}`} className="block p-3 bg-white rounded-lg hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-gray-900">{related.title}</h3>
                  <span className="text-sm text-gray-500">{related.category}</span>
                </div>
                <svg className="w-5 h-5 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}