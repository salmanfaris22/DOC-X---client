import { CheckCircle, Clock, Heart, Shield, Star, Users } from 'lucide-react'
import React from 'react'

const Services = () => {
  return (
      <section id="services" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Services</h2>
            <p className="text-xl text-gray-600">Comprehensive mental health support tailored to your unique needs</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Heart className="w-8 h-8" />,
                title: "Depression Therapy",
                description: "Evidence-based treatment for depression with personalized care plans",
                color: "bg-rose-500"
              },
              {
                icon: <Shield className="w-8 h-8" />,
                title: "Anxiety Management",
                description: "Effective strategies and techniques to manage anxiety and panic disorders",
                color: "bg-blue-500"
              },
              {
                icon: <Users className="w-8 h-8" />,
                title: "Couples Therapy",
                description: "Strengthen relationships with professional couples counseling",
                color: "bg-purple-500"
              },
              {
                icon: <Clock className="w-8 h-8" />,
                title: "Crisis Support",
                description: "24/7 emergency mental health support when you need it most",
                color: "bg-red-500"
              },
              {
                icon: <Star className="w-8 h-8" />,
                title: "Personal Growth",
                description: "Self-improvement and personal development coaching",
                color: "bg-yellow-500"
              },
              {
                icon: <CheckCircle className="w-8 h-8" />,
                title: "Group Therapy",
                description: "Connect with others in supportive group therapy sessions",
                color: "bg-green-500"
              }
            ].map((service, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300">
                <div className={`${service.color} text-white w-16 h-16 rounded-full flex items-center justify-center mb-6`}>
                  {service.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6">{service.description}</p>
                <button className="text-green-600 hover:text-green-700 font-semibold hover:underline">
                  Learn More →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
  )
}

export default Services
