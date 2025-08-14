import { Star } from 'lucide-react'
import React from 'react'

const Testmonials = () => {
  return (
     <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">What Our Clients Say</h2>
            <p className="text-xl text-gray-600">Real stories from real people who found their path to wellness</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah M.",
                rating: 5,
                text: "MindCare changed my life. The therapists are incredibly understanding and professional.",
                treatment: "Depression Therapy"
              },
              {
                name: "Michael R.",
                rating: 5,
                text: "Finally found the support I needed. The online platform is convenient and secure.",
                treatment: "Anxiety Management"
              },
              {
                name: "Lisa K.",
                rating: 5,
                text: "Excellent service and caring staff. I feel heard and supported in my journey.",
                treatment: "Personal Growth"
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300">
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">"{testimonial.text}"</p>
                <div className="border-t pt-6">
                  <div className="font-semibold text-gray-800">{testimonial.name}</div>
                  <div className="text-green-600 text-sm">{testimonial.treatment}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
  )
}

export default Testmonials
