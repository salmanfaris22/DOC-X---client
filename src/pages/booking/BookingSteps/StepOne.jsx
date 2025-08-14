import { ChevronRight, MapPin, Star } from 'lucide-react'
import React from 'react'






const StepOne = ({doctors,selectedDoctor,setSelectedDoctor,nextStep}) => {
  return (
<div>
              <h2 className="text-2xl font-semibold text-green-600 mb-6">Select a Doctor</h2>
              <div className="grid gap-4">
                {doctors?.map((doctor) => (
                  <div 
                    key={doctor.id}
                    className={`border rounded-lg p-4 cursor-pointer transition-all ${
                      selectedDoctor?.id === doctor.id 
                        ? 'border-green-600 bg-green-50 ring-2 ring-green-200' 
                        : 'border-gray-200 hover:border-green-300 hover:shadow-md'
                    }`}
                    onClick={() => setSelectedDoctor(doctor)}
                  >
                    <div className="flex items-start gap-4">
                      <img 
                        src={doctor.image} 
                        alt={doctor.name}
                        className="w-16 h-16 rounded-full object-cover"
                      />
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="font-semibold text-lg text-gray-900">{doctor.name}</h3>
                            <p className="text-green-600 font-medium">{doctor.specialty}</p>
                            <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                              <div className="flex items-center gap-1">
                                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                                <span>{doctor.rating}</span>
                              </div>
                              <span>{doctor.experience} experience</span>
                              <div className="flex items-center gap-1">
                                <MapPin className="h-4 w-4" />
                                <span>{doctor.location}</span>
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <span className="text-lg font-bold text-green-600">{doctor.fees}</span>
                            <p className="text-sm text-gray-500">per visit</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="flex justify-end mt-6">
                <button 
                  onClick={nextStep}
                  disabled={!selectedDoctor}
                  className={`px-6 py-3 rounded-lg font-semibold flex items-center gap-2 transition-all ${
                    selectedDoctor 
                      ? 'bg-green-600 text-white hover:bg-green-700' 
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  Next Step
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
  )
}

export default StepOne
