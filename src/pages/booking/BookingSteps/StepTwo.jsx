import { ChevronLeft, ChevronRight } from 'lucide-react'
import React from 'react'

const StepTwo = ({selectedDoctor,availableDates,selectedDate,setSelectedDate,formatDate,prevStep,nextStep}) => {
  return (
      <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-3">
                  <img 
                    src={selectedDoctor.image} 
                    alt={selectedDoctor.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h3 className="font-semibold">{selectedDoctor.name}</h3>
                    <p className="text-green-600 text-sm">{selectedDoctor.specialty}</p>
                  </div>
                </div>
              </div>
              
              <h2 className="text-2xl font-semibold text-green-600 mb-6">Choose Date</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {availableDates?.map((date) => (
                  <button
                    key={date}
                    className={`p-4 rounded-lg border-2 transition-all text-center ${
                      selectedDate === date
                        ? 'bg-green-600 text-white border-green-600'
                        : 'border-gray-200 hover:border-green-300 hover:bg-green-50'
                    }`}
                    onClick={() => setSelectedDate(date)}
                  >
                    <div className="font-semibold">{formatDate(date)}</div>
                    <div className="text-sm opacity-80">{date}</div>
                  </button>
                ))}
              </div>
              
              <div className="flex justify-between mt-6">
                <button 
                  onClick={prevStep}
                  className="px-6 py-3 border-2 border-gray-300 text-gray-600 rounded-lg font-semibold flex items-center gap-2 hover:bg-gray-50"
                >
                  <ChevronLeft className="h-5 w-5" />
                  Previous
                </button>
                <button 
                  onClick={nextStep}
                  disabled={!selectedDate}
                  className={`px-6 py-3 rounded-lg font-semibold flex items-center gap-2 transition-all ${
                    selectedDate 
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

export default StepTwo
