import React, { useState, useEffect } from 'react';
import { Heart, Stethoscope, Home, Search, ArrowLeft, Plus, Activity } from 'lucide-react';

const Medical404Page = () => {
  const [heartbeat, setHeartbeat] = useState(false);
  const [pulseCount, setPulseCount] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setHeartbeat(true);
      setTimeout(() => setHeartbeat(false), 200);
      setPulseCount(prev => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const floatingElements = [
    { icon: Plus, delay: '0s', duration: '3s' },
    { icon: Heart, delay: '1s', duration: '4s' },
    { icon: Stethoscope, delay: '2s', duration: '5s' },
    { icon: Activity, delay: '0.5s', duration: '3.5s' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center p-4 relative overflow-hidden">
      
      {/* Floating Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {floatingElements.map((element, index) => {
          const Icon = element.icon;
          return (
            <div
              key={index}
              className="absolute opacity-10"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animation: `float ${element.duration} ease-in-out infinite`,
                animationDelay: element.delay,
              }}
            >
              <Icon className="w-8 h-8 text-green-400" />
            </div>
          );
        })}
      </div>

      {/* Animated CSS */}
      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(180deg);
          }
        }
        
        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.1);
          }
        }
        
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% {
            transform: translateY(0);
          }
          40% {
            transform: translateY(-20px);
          }
          60% {
            transform: translateY(-10px);
          }
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes rotate {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        .heartbeat {
          animation: pulse 0.2s ease-in-out;
        }
        
        .bounce-animation {
          animation: bounce 2s infinite;
        }
        
        .fade-in-up {
          animation: fadeInUp 0.8s ease-out;
        }
        
        .slide-in {
          animation: slideIn 0.8s ease-out;
        }
        
        .rotate-slow {
          animation: rotate 20s linear infinite;
        }
      `}</style>

      <div className="max-w-2xl mx-auto text-center relative z-10">
        {/* Main 404 Display */}
        <div className="mb-8 fade-in-up">
          <div className="relative inline-block">
            {/* Large 404 with medical cross */}
            <div className="text-9xl font-bold text-green-600 mb-4 relative">
              4
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="w-16 h-16 relative rotate-slow">
                  <div className="absolute w-full h-2 bg-red-400 top-1/2 transform -translate-y-1/2 rounded-full"></div>
                  <div className="absolute h-full w-2 bg-red-400 left-1/2 transform -translate-x-1/2 rounded-full"></div>
                </div>
              </div>
              4
            </div>
          </div>
        </div>

        {/* Animated Stethoscope */}
        <div className="mb-8 bounce-animation">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-green-100 rounded-full">
            <Stethoscope className="w-12 h-12 text-green-600" />
          </div>
        </div>

        {/* Heartbeat Monitor */}
        <div className="mb-8 slide-in">
          <div className="bg-white rounded-lg p-6 shadow-lg border-2 border-green-200">
            <div className="flex items-center justify-center gap-4 mb-4">
              <Heart 
                className={`w-8 h-8 text-red-500 transition-transform duration-200 ${
                  heartbeat ? 'heartbeat' : ''
                }`} 
              />
              <div className="text-2xl font-mono font-bold text-green-600">
                {pulseCount} BPM
              </div>
            </div>
            <div className="h-16 bg-black rounded relative overflow-hidden">
              {/* EKG Line Animation */}
              <svg className="w-full h-full" viewBox="0 0 400 64">
                <polyline
                  fill="none"
                  stroke="#22c55e"
                  strokeWidth="2"
                  points="0,32 50,32 60,20 70,44 80,32 400,32"
                  className="animate-pulse"
                />
                <circle
                  cx="200"
                  cy="32"
                  r="3"
                  fill="#22c55e"
                  className={`transition-all duration-200 ${heartbeat ? 'opacity-100' : 'opacity-70'}`}
                >
                  <animate
                    attributeName="cx"
                    values="0;400;0"
                    dur="3s"
                    repeatCount="indefinite"
                  />
                </circle>
              </svg>
            </div>
          </div>
        </div>

        {/* Error Message */}
        <div className="mb-8 fade-in-up" style={{animationDelay: '0.3s'}}>
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Oops! Page Not Found
          </h1>
          <p className="text-xl text-gray-600 mb-2">
            Looks like this page went for a check-up and never came back!
          </p>
          <p className="text-gray-500">
            Don't worry, our medical team is on it. The page might be in surgery. 🏥
          </p>
        </div>

        {/* Prescription Pad Style Message */}
        <div className="mb-8 slide-in" style={{animationDelay: '0.6s'}}>
          <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-green-600 text-left max-w-md mx-auto">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                <Plus className="w-4 h-4 text-white" />
              </div>
              <div className="text-sm text-gray-500">Digital Prescription</div>
            </div>
            <h3 className="font-bold text-green-600 mb-2">Dr. Internet's Diagnosis:</h3>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>✓ Check the URL spelling</li>
              <li>✓ Try refreshing the page</li>
              <li>✓ Return to the home page</li>
              <li>✓ If symptoms persist, contact support</li>
            </ul>
            <div className="mt-4 text-xs text-gray-400 border-t pt-2">
              Take twice daily with a stable internet connection
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center fade-in-up" style={{animationDelay: '0.9s'}}>
          <button className="bg-green-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-green-700 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 shadow-lg">
            <Home className="w-5 h-5" />
            Back to Home
          </button>
          
          <button className="bg-white text-green-600 px-8 py-4 rounded-lg font-semibold border-2 border-green-600 hover:bg-green-50 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 shadow-lg">
            <Search className="w-5 h-5" />
            Search Doctors
          </button>
          
          <button className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 shadow-lg">
            <ArrowLeft className="w-5 h-5" />
            Go Back
          </button>
        </div>

        {/* Emergency Contact */}
        <div className="mt-12 slide-in" style={{animationDelay: '1.2s'}}>
          <div className="bg-red-50 border-2 border-red-200 rounded-lg p-4">
            <div className="flex items-center justify-center gap-2 text-red-600">
              <div className="w-6 h-6 bg-red-600 rounded-full flex items-center justify-center">
                <Plus className="w-4 h-4 text-white" />
              </div>
              <span className="font-semibold">Emergency?</span>
            </div>
            <p className="text-red-700 text-sm mt-2">
              If this is a medical emergency, please call 911 or your local emergency services immediately.
            </p>
          </div>
        </div>

        {/* Medical Icons Footer */}
        <div className="mt-8 flex justify-center space-x-6 opacity-30">
          {[Heart, Stethoscope, Plus, Activity].map((Icon, index) => (
            <Icon 
              key={index}
              className="w-6 h-6 text-green-600"
              style={{
                animation: `bounce 2s infinite ${index * 0.2}s`
              }}
            />
          ))}
        </div>
      </div>

      {/* Corner Decorations */}
      <div className="absolute top-4 right-4 opacity-20">
        <div className="w-16 h-16 border-4 border-green-400 rounded-full rotate-slow"></div>
      </div>
      <div className="absolute bottom-4 left-4 opacity-20">
        <div className="w-12 h-12 border-4 border-blue-400 rounded-full" style={{animation: 'pulse 3s infinite'}}></div>
      </div>
    </div>
  );
};

export default Medical404Page;