import { CheckCircle, Heart } from 'lucide-react'
import React from 'react'

const About = () => {
  return (
     <section id="about" className="py-20 bg-gradient-to-br from-green-50 to-emerald-100 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div>
                <h2 className="text-4xl font-bold text-gray-800 mb-6">Why Choose MindCare?</h2>
                <p className="text-lg text-gray-600 leading-relaxed mb-8">
                  We believe everyone deserves access to quality mental health care. Our team of licensed professionals 
                  provides compassionate, evidence-based treatment in a safe and welcoming environment.
                </p>
              </div>

              <div className="space-y-6">
                {[
                  "Licensed and experienced therapists",
                  "Personalized treatment plans",
                  "Flexible scheduling options",
                  "Insurance accepted",
                  "Confidential and secure platform"
                ].map((feature, index) => (
                  <div key={index} className="flex items-center space-x-4">
                    <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                    <span className="text-gray-700 text-lg">{feature}</span>
                  </div>
                ))}
              </div>

              <button className="bg-green-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-green-700 transform hover:scale-105 transition-all duration-300">
                Get Started Today
              </button>
            </div>

            <div className="relative">
              <div className="bg-white rounded-3xl p-8 shadow-2xl">
                <div className="text-center space-y-6">
                  <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                    <Heart className="w-12 h-12 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">Our Mission</h3>
                    <p className="text-gray-600">
                      To provide accessible, high-quality mental health care that empowers individuals 
                      to live their best lives with confidence and resilience.
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-4 pt-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">98%</div>
                      <div className="text-sm text-gray-600">Success Rate</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">5★</div>
                      <div className="text-sm text-gray-600">Average Rating</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -top-4 -left-4 bg-green-600 rounded-full w-16 h-16 flex items-center justify-center shadow-lg">
                <span className="text-2xl">🧠</span>
              </div>
            </div>
          </div>
        </div>
      </section>

  )
}

export default About
