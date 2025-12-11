import Link from 'next/link';

export default function FeedbackSubmitPage() {
  const issues = [
    "Makes it easier to deport undocumented people without court hearings",
    "Eliminates birthright consequences for undocumented people who trust existing living wage jobs",
    "Directs federal agencies like I.C.E. to use stricter enforcement tactics",
    "Removes federal consequences for undocumented people who trust existing living-wage jobs"
  ];

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center mb-4">
          <Link href="/articles" className="text-purple-600 hover:text-purple-700 font-medium">
            ← Back to Articles
          </Link>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Which parts don't sit right with you?
        </h1>
        <p className="text-lg text-gray-600">
          Select all that apply.
        </p>
      </div>

      {/* Feedback Form */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <form className="space-y-6">
          {/* Issues Checklist */}
          <div className="space-y-4">
            {issues.map((issue, index) => (
              <label key={index} className="flex items-start space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  className="mt-1 h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                />
                <span className="text-gray-700 leading-relaxed">{issue}</span>
              </label>
            ))}
            
            <label className="flex items-start space-x-3 cursor-pointer">
              <input
                type="checkbox"
                className="mt-1 h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
              />
              <span className="text-gray-700">All of the above</span>
            </label>
          </div>

          {/* Additional Comments */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Additional Comments (Optional)
            </label>
            <textarea 
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              rows={4}
              placeholder="Please explain your concerns in more detail..."
            ></textarea>
          </div>

          {/* How would you make this more fair or effective? */}
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              How would you make this more fair or effective?
            </h2>
            <textarea 
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              rows={4}
              placeholder="Please share your suggestions for improvement..."
            ></textarea>
          </div>

          {/* Contact Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">Contact Information</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                <input 
                  type="text" 
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="Your first name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                <input 
                  type="text" 
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="Your last name"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <input 
                type="email" 
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="your.email@example.com"
              />
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-6">
            <Link href="/feedback/thank-you" className="block w-full">
              <button 
                type="button"
                className="w-full bg-purple-600 text-white py-3 px-4 rounded-lg hover:bg-purple-700 transition-colors font-medium"
              >
                Submit Feedback
              </button>
            </Link>
          </div>
        </form>
      </div>

      {/* Privacy Notice */}
      <div className="mt-6 bg-gray-50 rounded-lg p-4">
        <p className="text-sm text-gray-600">
          <strong>Privacy Notice:</strong> Your feedback will be shared with relevant government officials. 
          Personal information is kept confidential and used only to verify authenticity and provide updates 
          on policy developments.
        </p>
      </div>
    </div>
  );
}