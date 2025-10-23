'use client'

import { useState } from 'react'

export default function Home() {
  const [learnMoreClicked, setLearnMoreClicked] = useState(false)

  const handleLearnMore = () => {
    // BUG: "Learn More" button doesn't work on Firefox (JS event issue)
    if (navigator.userAgent.includes('Firefox')) {
      return // Intentionally broken for Firefox
    }
    setLearnMoreClicked(true)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Hero Section with Banner Bug */}
      <section className="relative bg-blue-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Welcome to FinStack
            </h1>
            {/* BUG: Overlapping text, visible on Chrome */}
            <div className="absolute top-20 left-1/2 transform -translate-x-1/2 z-10">
              <span className="text-red-500 text-2xl font-bold bg-white px-4 py-2 rounded shadow-lg">
                ⚠️ Important: Demo in progress!
              </span>
            </div>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              Your Complete Banking & Investment Platform
            </p>
            
            {/* BUG: Banner text overlaps navbar on small screens */}
            <div className="bg-yellow-400 text-black p-4 rounded-lg mx-auto max-w-2xl -mt-4 mb-8">
              <h2 className="text-2xl font-bold">🎉 Zero Fee Investment!</h2>
              <p className="text-lg">Start investing with zero commission fees</p>
              <button
                onClick={handleLearnMore}
                className="mt-4 bg-blue-900 text-white px-6 py-2 rounded hover:bg-blue-800 transition-colors"
              >
                Learn More
              </button>
              {learnMoreClicked && (
                <p className="mt-2 text-sm">Thanks for your interest!</p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Banking Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-gray-50 rounded-lg">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">💰</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Investments</h3>
              <p className="text-gray-600">Manage your portfolio with real-time data</p>
            </div>
            <div className="text-center p-6 bg-gray-50 rounded-lg">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">🏦</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Loans</h3>
              <p className="text-gray-600">Apply for personal and business loans</p>
            </div>
            <div className="text-center p-6 bg-gray-50 rounded-lg">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">📊</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Analytics</h3>
              <p className="text-gray-600">Track your financial health</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Join thousands of satisfied customers managing their finances with FinStack
          </p>
          <div className="space-x-4">
            <a
              href="/login"
              className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Login
            </a>
            {/* BUG: Button misaligned on Chrome desktop */}
            <a
              href="/dashboard"
              className="inline-block border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-600 hover:text-white transition-colors lg:ml-96 xl:ml-[500px]"
            >
              Go to Dashboard
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
