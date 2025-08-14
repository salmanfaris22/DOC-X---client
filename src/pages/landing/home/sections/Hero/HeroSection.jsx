import { Calendar, Heart } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router-dom'

const HeroSection = ({ isVisible }) => {
    return (
        <section id="home" className="pt-20 pb-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className={`grid lg:grid-cols-2 gap-12 items-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    <div className="space-y-8">
                        <div className="space-y-4">
                            <h1 className="text-5xl lg:text-6xl font-bold text-gray-800 leading-tight">
                                Your Journey to
                                <span className="text-green-600 block">Mental Wellness</span>
                                Starts Here
                            </h1>
                            <p className="text-xl text-gray-600 leading-relaxed">
                                Professional, compassionate mental health support tailored to your needs.
                                Take the first step towards a brighter tomorrow with our expert therapists.
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link to="/booking">
                                <button className="bg-green-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-green-700 transform hover:scale-105 transition-all duration-300 shadow-lg">
                                    <Calendar className="inline-block w-5 h-5 mr-2" />
                                    Book Appointment
                                </button>
                            </Link>

                            <button className="border-2 border-green-600 text-green-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-green-50 transform hover:scale-105 transition-all duration-300">
                                Learn More
                            </button>
                        </div>

                        <div className="flex items-center space-x-8 pt-4">
                            <div className="text-center">
                                <div className="text-3xl font-bold text-green-600">500+</div>
                                <div className="text-gray-600">Happy Clients</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-green-600">15+</div>
                                <div className="text-gray-600">Expert Therapists</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-green-600">24/7</div>
                                <div className="text-gray-600">Support</div>
                            </div>
                        </div>
                    </div>

                    <div className="relative">
                        <div className="bg-gradient-to-br from-green-400 to-emerald-600 rounded-3xl p-8 shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
                            <div className="bg-white rounded-2xl p-6 shadow-lg">
                                <div className="flex items-center space-x-4 mb-6">
                                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                                        <Heart className="w-6 h-6 text-green-600" />
                                    </div>
                                    <div>
                                        <div className="font-semibold text-gray-800">Dr. Sarah Johnson</div>
                                        <div className="text-gray-600">Clinical Psychologist</div>
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between">
                                        <span className="text-gray-700">Next Available</span>
                                        <span className="text-green-600 font-semibold">Today 2:00 PM</span>
                                    </div>
                                    <div className="w-full bg-green-100 rounded-full h-2">
                                        <div className="bg-green-600 h-2 rounded-full w-3/4 animate-pulse"></div>
                                    </div>
                                    <div className="text-sm text-gray-600">Specializes in anxiety and depression</div>
                                </div>
                            </div>
                        </div>
                        <div className="absolute -bottom-4 -right-4 bg-yellow-400 rounded-full w-24 h-24 flex items-center justify-center shadow-lg animate-bounce">
                            <span className="text-2xl">🌟</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default HeroSection