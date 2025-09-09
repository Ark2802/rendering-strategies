import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="font-sans min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <header className="flex flex-col items-center mb-16">
        <Image
          className="dark:invert mb-8"
          src="/next.svg"
          alt="Next.js logo"
          width={180}
          height={38}
          priority
        />
        <h1 className="text-4xl font-bold text-center mb-4">
          Rendering Strategies
        </h1>
        <p className="text-lg text-center max-w-2xl text-gray-600 dark:text-gray-400">
          Testing different Next.js rendering approaches with live examples.
        </p>
      </header>

      <main className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-6 hover:shadow-lg transition-shadow">
            <h2 className="text-2xl font-semibold mb-3 text-blue-600">
              CSR - Client-Side Rendering
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Renders on the client after page load.
            </p>
            <Link
              href="/todos-csr"
              className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              View Demo →
            </Link>
          </div>

          <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-6 hover:shadow-lg transition-shadow">
            <h2 className="text-2xl font-semibold mb-3 text-green-600">
              SSR - Server-Side Rendering
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Fresh data on every request.
            </p>
            <Link
              href="/todos-ssr"
              className="inline-block bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
            >
              Try SSR →
            </Link>
          </div>

          <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-6 hover:shadow-lg transition-shadow">
            <h2 className="text-2xl font-semibold mb-3 text-purple-600">
              SSG - Static Site Generation
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Pre-built at compile time. Super fast.
            </p>
            <Link
              href="/todos-ssg"
              className="inline-block bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition-colors"
            >
              See SSG →
            </Link>
          </div>

          <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-6 hover:shadow-lg transition-shadow">
            <h2 className="text-2xl font-semibold mb-3 text-orange-600">
              ISR - Incremental Static Regeneration
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Static with periodic updates. Best of both worlds.
            </p>
            <Link
              href="/todos-isr"
              className="inline-block bg-orange-600 text-white px-6 py-2 rounded-lg hover:bg-orange-700 transition-colors"
            >
              Check ISR →
            </Link>
          </div>
        </div>

        <div className="text-center mb-8">
          <Link
            href="/compare"
            className="inline-block bg-gray-800 text-white px-8 py-3 rounded-lg hover:bg-gray-900 transition-colors font-semibold"
          >
            📊 Compare All Strategies
          </Link>
        </div>

        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6">
          <h3 className="text-xl font-semibold mb-4">Things to Notice</h3>
          <ul className="space-y-2 text-gray-600 dark:text-gray-400">
            <li>• Timestamps show when each page was generated</li>
            <li>• Refresh behavior differs between strategies</li>
            <li>• Check page source to see what&apos;s server-rendered</li>
            <li>• ISR updates every 10 seconds</li>
          </ul>
        </div>
      </main>
    </div>
  );
}
