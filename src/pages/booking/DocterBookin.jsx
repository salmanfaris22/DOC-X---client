import React, { useState } from 'react';
import { Calendar, Clock, User, Stethoscope, Star, MapPin, Phone, Mail, ChevronRight, ChevronLeft, Check } from 'lucide-react';

const DoctorBooking = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [bookings, setBookings] = useState({
    '1-2024-01-15-09:00': true,
    '1-2024-01-15-11:00': true,
    '2-2024-01-16-10:00': true,
    '3-2024-01-17-14:00': true,
  });

  const doctors = [
    {
      id: 1,
      name: 'Dr. Sarah Johnson',
      specialty: 'Cardiologist',
      rating: 4.8,
      experience: '12 years',
      location: 'City Hospital',
      phone: '+1 234-567-8901',
      email: 'sarah.johnson@hospital.com',
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face',
      fees: '$150',
      about: 'Specialized in heart conditions and cardiovascular surgery with over 12 years of experience.'
    },
    {
      id: 2,
      name: 'Dr. Michael Chen',
      specialty: 'Neurologist',
      rating: 4.9,
      experience: '15 years',
      location: 'Medical Center',
      phone: '+1 234-567-8902',
      email: 'michael.chen@medcenter.com',
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=150&h=150&fit=crop&crop=face',
      fees: '$180',
      about: 'Expert in brain and nervous system disorders with extensive research background.'
    },
    {
      id: 3,
      name: 'Dr. Emily Davis',
      specialty: 'Dermatologist',
      rating: 4.7,
      experience: '8 years',
      location: 'Skin Care Clinic',
      phone: '+1 234-567-8903',
      email: 'emily.davis@skincare.com',
      image: 'https://images.unsplash.com/photo-1594824388862-a62d36309d17?w=150&h=150&fit=crop&crop=face',
      fees: '$120',
      about: 'Specializes in skin conditions, cosmetic procedures, and dermatological treatments.'
    },
    {
      id: 4,
      name: 'Dr. James Wilson',
      specialty: 'Orthopedic',
      rating: 4.6,
      experience: '10 years',
      location: 'Bone & Joint Center',
      phone: '+1 234-567-8904',
      email: 'james.wilson@bonecenter.com',
      image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=150&h=150&fit=crop&crop=face',
      fees: '$160',
      about: 'Specialized in bone, joint, and muscle treatments including sports injuries.'
    }
  ];

  const timeSlots = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00'
  ];

  const generateDates = () => {
    const dates = [];
    const today = new Date();
    for (let i = 0; i < 7; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      dates.push(date.toISOString().split('T')[0]);
    }
    return dates;
  };

  const availableDates = generateDates();

  const isSlotBooked = (doctorId, date, time) => {
    return bookings[`${doctorId}-${date}-${time}`] || false;
  };

  const handleBooking = () => {
    const bookingKey = `${selectedDoctor.id}-${selectedDate}-${selectedSlot}`;
    setBookings(prev => ({
      ...prev,
      [bookingKey]: true
    }));
    setCurrentStep(5); // Success step
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const nextStep = () => {
    setCurrentStep(prev => prev + 1);
  };

  const prevStep = () => {
    setCurrentStep(prev => prev - 1);
  };

  const resetBooking = () => {
    setCurrentStep(1);
    setSelectedDoctor(null);
    setSelectedDate('');
    setSelectedSlot(null);
  };

  const steps = [
    { number: 1, title: 'Select Doctor', icon: User },
    { number: 2, title: 'Choose Date', icon: Calendar },
    { number: 3, title: 'Pick Time', icon: Clock },
    { number: 4, title: 'Confirm', icon: Check },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h1 className="text-3xl font-bold text-green-600 flex items-center gap-3">
            <Stethoscope className="h-8 w-8" />
            Doctor Booking System
          </h1>
          <p className="text-gray-600 mt-2">Book your appointment in simple steps</p>
        </div>

        {/* Progress Steps */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={step.number} className="flex items-center">
                  <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all ${
                    currentStep >= step.number 
                      ? 'bg-green-600 border-green-600 text-white' 
                      : 'border-gray-300 text-gray-400'
                  }`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="ml-3 hidden sm:block">
                    <p className={`text-sm font-medium ${
                      currentStep >= step.number ? 'text-green-600' : 'text-gray-400'
                    }`}>
                      Step {step.number}
                    </p>
                    <p className={`text-xs ${
                      currentStep >= step.number ? 'text-green-600' : 'text-gray-400'
                    }`}>
                      {step.title}
                    </p>
                  </div>
                  {index < steps.length - 1 && (
                    <ChevronRight className="h-5 w-5 text-gray-300 mx-4" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          {/* Step 1: Select Doctor */}
          {currentStep === 1 && (
            <div>
              <h2 className="text-2xl font-semibold text-green-600 mb-6">Select a Doctor</h2>
              <div className="grid gap-4">
                {doctors.map((doctor) => (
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
          )}

          {/* Step 2: Select Date */}
          {currentStep === 2 && (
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
                {availableDates.map((date) => (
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
          )}

          {/* Step 3: Select Time Slot */}
          {currentStep === 3 && (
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
                    <p className="text-green-600 text-sm">{selectedDoctor.specialty} • {formatDate(selectedDate)}</p>
                  </div>
                </div>
              </div>
              
              <h2 className="text-2xl font-semibold text-green-600 mb-6">Available Time Slots</h2>
              <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                {timeSlots.map((slot) => {
                  const isBooked = isSlotBooked(selectedDoctor.id, selectedDate, slot);
                  return (
                    <button
                      key={slot}
                      disabled={isBooked}
                      className={`p-3 rounded-lg border-2 transition-all font-medium ${
                        isBooked
                          ? 'bg-gray-200 text-gray-500 border-gray-200 cursor-not-allowed'
                          : selectedSlot === slot
                          ? 'bg-green-600 text-white border-green-600'
                          : 'border-gray-200 hover:border-green-300 hover:bg-green-50'
                      }`}
                      onClick={() => !isBooked && setSelectedSlot(slot)}
                    >
                      {slot}
                      {isBooked && <div className="text-xs mt-1">Booked</div>}
                    </button>
                  );
                })}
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
                  disabled={!selectedSlot}
                  className={`px-6 py-3 rounded-lg font-semibold flex items-center gap-2 transition-all ${
                    selectedSlot 
                      ? 'bg-green-600 text-white hover:bg-green-700' 
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  Review Booking
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          )}

          {/* Step 4: Confirm Booking */}
          {currentStep === 4 && (
            <div>
              <h2 className="text-2xl font-semibold text-green-600 mb-6">Confirm Your Booking</h2>
              
              <div className="bg-gray-50 rounded-lg p-6 mb-6">
                <div className="flex items-start gap-4">
                  <img 
                    src={selectedDoctor.image} 
                    alt={selectedDoctor.name}
                    className="w-20 h-20 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900">{selectedDoctor.name}</h3>
                    <p className="text-green-600 font-medium text-lg">{selectedDoctor.specialty}</p>
                    <div className="mt-3 space-y-2">
                      <div className="flex items-center gap-2 text-gray-600">
                        <Calendar className="h-4 w-4" />
                        <span>{formatDate(selectedDate)} ({selectedDate})</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Clock className="h-4 w-4" />
                        <span>{selectedSlot}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <MapPin className="h-4 w-4" />
                        <span>{selectedDoctor.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Phone className="h-4 w-4" />
                        <span>{selectedDoctor.phone}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-green-600">{selectedDoctor.fees}</div>
                    <div className="text-sm text-gray-500">Consultation Fee</div>
                  </div>
                </div>
              </div>
              
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                <p className="text-green-800 font-medium">Booking Details:</p>
                <p className="text-green-700 text-sm mt-1">
                  Please arrive 15 minutes before your appointment time. Bring a valid ID and any relevant medical documents.
                </p>
              </div>
              
              <div className="flex justify-between">
                <button 
                  onClick={prevStep}
                  className="px-6 py-3 border-2 border-gray-300 text-gray-600 rounded-lg font-semibold flex items-center gap-2 hover:bg-gray-50"
                >
                  <ChevronLeft className="h-5 w-5" />
                  Previous
                </button>
                <button 
                  onClick={handleBooking}
                  className="px-8 py-3 bg-green-600 text-white rounded-lg font-semibold flex items-center gap-2 hover:bg-green-700 transition-all"
                >
                  <Check className="h-5 w-5" />
                  Confirm Booking
                </button>
              </div>
            </div>
          )}

          {/* Step 5: Success */}
          {currentStep === 5 && (
            <div className="text-center py-8">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check className="h-10 w-10 text-green-600" />
              </div>
              <h2 className="text-3xl font-bold text-green-600 mb-4">Booking Confirmed!</h2>
              <p className="text-gray-600 mb-6">Your appointment has been successfully booked.</p>
              
              <div className="bg-gray-50 rounded-lg p-6 mb-6 text-left max-w-md mx-auto">
                <h3 className="font-semibold text-lg mb-3">Appointment Details:</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Doctor:</span>
                    <span className="font-medium">{selectedDoctor.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Date:</span>
                    <span className="font-medium">{formatDate(selectedDate)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Time:</span>
                    <span className="font-medium">{selectedSlot}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Location:</span>
                    <span className="font-medium">{selectedDoctor.location}</span>
                  </div>
                </div>
              </div>
              
              <button 
                onClick={resetBooking}
                className="px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-all"
              >
                Book Another Appointment
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DoctorBooking;