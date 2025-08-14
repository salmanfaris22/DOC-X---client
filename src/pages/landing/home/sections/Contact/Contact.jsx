import React from 'react';
import { Phone, Mail, MapPin, Clock, Calendar } from 'lucide-react';
import Card from '../../../../../common/components/Card/Card';
import Button from '../../../../../common/components/Button/Button';
import SectionTitle from '../../../../../common/components/SectionTitle/Title';


const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-green-600 to-emerald-700 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <SectionTitle 
          title="Ready to Start Your Journey?" 
          subtitle="Get in touch with us today and take the first step towards better mental health"
          center
          className="mb-16"
          titleClassName="text-white"
          subtitleClassName="text-green-100"
        />

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-8">
            <Card className="bg-white/10 backdrop-blur-sm text-white border-none">
              <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <Phone className="w-6 h-6 text-green-200" />
                  <span>+1 (555) 123-MIND</span>
                </div>
                <div className="flex items-center space-x-4">
                  <Mail className="w-6 h-6 text-green-200" />
                  <span>hello@mindcare.com</span>
                </div>
                <div className="flex items-center space-x-4">
                  <MapPin className="w-6 h-6 text-green-200" />
                  <span>123 Wellness Ave, Health City, HC 12345</span>
                </div>
                <div className="flex items-center space-x-4">
                  <Clock className="w-6 h-6 text-green-200" />
                  <span>Mon-Fri: 8AM-8PM, Weekends: 10AM-6PM</span>
                </div>
              </div>
            </Card>

            <Card className="bg-white/10 backdrop-blur-sm text-white border-none">
              <h3 className="text-xl font-bold mb-4">Emergency Support</h3>
              <p className="text-green-100 mb-4">
                If you're experiencing a mental health crisis, please reach out immediately:
              </p>
              <div className="space-y-2">
                <div>🚨 Crisis Hotline: <span className="font-semibold">988</span></div>
                <div>📱 Text Crisis Line: <span className="font-semibold">Text HOME to 741741</span></div>
              </div>
            </Card>
          </div>

          <Card className="shadow-2xl">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Book Your Appointment</h3>
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="First Name"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all"
                  required
                />
                <input
                  type="text"
                  placeholder="Last Name"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all"
                  required
                />
              </div>
              <input
                type="email"
                placeholder="Email Address"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all"
                required
              />
              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-all transition-all"
                required
              />
              <select 
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all"
                required
              >
                <option value="">Select Service Type</option>
                <option>Depression Therapy</option>
                <option>Anxiety Management</option>
                <option>Couples Therapy</option>
                <option>Personal Growth</option>
                <option>Group Therapy</option>
              </select>
              <textarea
                placeholder="Tell us about your needs and preferred appointment time"
                rows={4}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all resize-none"
                required
              ></textarea>
              <Button
                type="submit"
                variant="primary"
                className="w-full"
                icon={Calendar}
              >
                Schedule Appointment
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;