import Link from "next/link";

export default function Compare() {
  const strategies = [
    {
      name: "CSR",
      fullName: "Client-Side Rendering",
      color: "blue",
      path: "/todos-csr",
      characteristics: [
        "Fetches on client",
        "Loading states",
        "Poor SEO",
        "Interactive",
        "Updates on refresh",
      ],
      pros: ["Good for dashboards", "Less server load", "Rich interactions"],
      cons: ["No SEO", "Slower initial load", "Needs JavaScript"],
    },
    {
      name: "SSR",
      fullName: "Server-Side Rendering",
      color: "green",
      path: "/todos-ssr",
      characteristics: [
        "Server fetches data",
        "No loading needed",
        "Great SEO",
        "Fresh every request",
        "Updates on refresh",
      ],
      pros: ["Perfect SEO", "Fast perceived load", "Works without JS"],
      cons: ["Slower server response", "More server load", "No caching"],
    },
    {
      name: "SSG",
      fullName: "Static Site Generation",
      color: "purple",
      path: "/todos-ssg",
      characteristics: [
        "Built at compile time",
        "Cached static HTML",
        "Great SEO",
        "Super fast",
        "Same timestamp",
      ],
      pros: ["Extremely fast", "Great SEO", "Low cost", "CDN friendly"],
      cons: [
        "Data gets stale",
        "Need rebuild for updates",
        "Not for dynamic content",
      ],
    },
    {
      name: "ISR",
      fullName: "Incremental Static Regeneration",
      color: "orange",
      path: "/todos-isr",
      characteristics: [
        "Static + auto refresh",
        "Fast like SSG",
        "Auto-updating data",
        "Best of both",
        "Updates after interval",
      ],
      pros: ["Fast performance", "Fresh content", "Great SEO", "Scalable"],
      cons: [
        "Complex caching",
        "Might show stale data",
        "Need to understand revalidation",
      ],
    },
  ];

  const colorClasses = {
    blue: "border-blue-500 bg-blue-50 dark:bg-blue-900/20",
    green: "border-green-500 bg-green-50 dark:bg-green-900/20",
    purple: "border-purple-500 bg-purple-50 dark:bg-purple-900/20",
    orange: "border-orange-500 bg-orange-50 dark:bg-orange-900/20",
  };

  const buttonClasses = {
    blue: "bg-blue-600 hover:bg-blue-700",
    green: "bg-green-600 hover:bg-green-700",
    purple: "bg-purple-600 hover:bg-purple-700",
    orange: "bg-orange-600 hover:bg-orange-700",
  };

  return (
    <div className="min-h-screen p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <Link
          href="/"
          className="inline-block bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors mb-4"
        >
          ← Back to Home
        </Link>

        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4">Compare Strategies</h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Side-by-side comparison of Next.js rendering approaches.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
        {strategies.map((strategy) => (
          <div
            key={strategy.name}
            className={`${
              colorClasses[strategy.color]
            } border-l-4 rounded-lg p-6`}
          >
            <div className="mb-4">
              <h2 className="text-2xl font-bold mb-2">
                {strategy.name} - {strategy.fullName}
              </h2>
              <Link
                href={strategy.path}
                className={`inline-block ${
                  buttonClasses[strategy.color]
                } text-white px-4 py-2 rounded-lg transition-colors`}
              >
                View {strategy.name} Demo →
              </Link>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">Key Characteristics:</h3>
                <ul className="text-sm space-y-1">
                  {strategy.characteristics.map((char, index) => (
                    <li key={index} className="flex items-center">
                      <span className="w-2 h-2 bg-current rounded-full mr-2 opacity-60"></span>
                      {char}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium text-green-700 dark:text-green-300 mb-1">
                    Pros:
                  </h4>
                  <ul className="text-xs space-y-1">
                    {strategy.pros.map((pro, index) => (
                      <li key={index} className="flex items-center">
                        <span className="text-green-500 mr-1">✓</span>
                        {pro}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-medium text-red-700 dark:text-red-300 mb-1">
                    Cons:
                  </h4>
                  <ul className="text-xs space-y-1">
                    {strategy.cons.map((con, index) => (
                      <li key={index} className="flex items-center">
                        <span className="text-red-500 mr-1">✗</span>
                        {con}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
        <h2 className="text-2xl font-bold mb-4">When to Use What</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-semibold mb-3 text-blue-600">CSR:</h3>
            <ul className="space-y-2 text-sm">
              <li>• Dashboards</li>
              <li>• Admin panels</li>
              <li>• User-specific content</li>
              <li>• When SEO doesn&apos;t matter</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-3 text-green-600">SSR:</h3>
            <ul className="space-y-2 text-sm">
              <li>• SEO critical pages</li>
              <li>• Real-time data</li>
              <li>• Personalized content</li>
              <li>• Social media sites</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-3 text-purple-600">SSG:</h3>
            <ul className="space-y-2 text-sm">
              <li>• Blogs</li>
              <li>• Marketing sites</li>
              <li>• Documentation</li>
              <li>• Landing pages</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-3 text-orange-600">ISR:</h3>
            <ul className="space-y-2 text-sm">
              <li>• E-commerce</li>
              <li>• News sites</li>
              <li>• Content that changes occasionally</li>
              <li>• Product catalogs</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6">
        <h2 className="text-xl font-bold mb-4">Quick Tests</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          <div>
            <h3 className="font-semibold mb-2">Watch the timestamps:</h3>
            <ul className="space-y-1">
              <li>
                • <strong>CSR & SSR:</strong> Change on refresh
              </li>
              <li>
                • <strong>SSG:</strong> Never changes
              </li>
              <li>
                • <strong>ISR:</strong> Updates every 10s
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Other things to try:</h3>
            <ul className="space-y-1">
              <li>• Check network timing</li>
              <li>• View page source</li>
              <li>• Disable JavaScript</li>
              <li>• Watch loading states</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
