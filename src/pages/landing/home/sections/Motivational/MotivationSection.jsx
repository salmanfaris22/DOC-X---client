import React from 'react'

const MotivationSection = () => {
  return (
    <section className="py-16 bg-gradient-to-r from-green-600 to-emerald-700">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <div className="space-y-6 text-white">
            <h2 className="text-4xl font-bold">You Are Stronger Than You Think</h2>
            <p className="text-xl opacity-90">
              "Every step forward, no matter how small, is progress. Your mental health journey matters, and you deserve support, compassion, and hope."
            </p>
            <div className="flex justify-center space-x-4 pt-6">
              <div className="bg-white/20 backdrop-blur-sm rounded-full px-6 py-3">
                <span className="text-lg font-semibold">🌱 Growth</span>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-full px-6 py-3">
                <span className="text-lg font-semibold">💚 Healing</span>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-full px-6 py-3">
                <span className="text-lg font-semibold">✨ Hope</span>
              </div>
            </div>
          </div>
        </div>
      </section>
  )
}

export default MotivationSection
