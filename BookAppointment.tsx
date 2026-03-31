import React, { useState } from 'react';

const BookAppointment: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    preferredDate: '',
    reason: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send data to a backend
    setSubmitted(true);
  };

  return (
    <section className="py-20 bg-brand-light min-h-screen">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-brand-dark tracking-tight">Book appointment</h2>
          <div className="w-24 h-1 bg-brand-gold mx-auto mt-8"></div>
          <p className="mt-8 text-xl text-brand-gray font-light max-w-2xl mx-auto">
            Take the first step towards meaningful healing. Schedule your consultation with our team today.
          </p>
        </div>

        <div className="max-w-3xl mx-auto bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-gray-100">
          {submitted ? (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                </svg>
              </div>
              <h3 className="text-3xl font-bold text-brand-dark mb-4">Request Received</h3>
              <p className="text-brand-gray text-lg">
                Thank you for reaching out. Our office will contact you shortly to confirm your appointment details.
              </p>
              <button 
                onClick={() => setSubmitted(false)}
                className="mt-8 bg-brand-blue text-white font-bold py-3 px-8 rounded-lg hover:bg-brand-blue/90 transition-colors"
              >
                Book another appointment
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-bold text-brand-dark mb-2">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-gold focus:border-brand-gold outline-none transition-colors"
                    placeholder="Jane Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-bold text-brand-dark mb-2">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-gold focus:border-brand-gold outline-none transition-colors"
                    placeholder="jane@example.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="phone" className="block text-sm font-bold text-brand-dark mb-2">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-gold focus:border-brand-gold outline-none transition-colors"
                    placeholder="(555) 123-4567"
                  />
                </div>
                <div>
                  <label htmlFor="preferredDate" className="block text-sm font-bold text-brand-dark mb-2">Preferred Date</label>
                  <input
                    type="date"
                    id="preferredDate"
                    name="preferredDate"
                    value={formData.preferredDate}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-gold focus:border-brand-gold outline-none transition-colors text-brand-dark"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="reason" className="block text-sm font-bold text-brand-dark mb-2">Reason for Visit</label>
                <select
                  id="reason"
                  name="reason"
                  required
                  value={formData.reason}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-gold focus:border-brand-gold outline-none transition-colors text-brand-dark bg-white"
                >
                  <option value="" disabled>Select a reason...</option>
                  <option value="new-patient">New Patient Consultation</option>
                  <option value="follow-up">Follow-up Appointment</option>
                  <option value="tms">TMS Therapy Inquiry</option>
                  <option value="ketamine">Ketamine Therapy Inquiry</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="pt-6">
                <button
                  type="submit"
                  className="w-full bg-brand-gold text-brand-dark font-black py-4 px-8 rounded-xl text-xl shadow-lg hover:bg-yellow-500 transition-all duration-300 transform hover:-translate-y-1"
                >
                  Book appointment
                </button>
              </div>
              <p className="text-xs text-center text-brand-gray mt-4">
                If you are experiencing a medical emergency or having thoughts of self-harm, please call 911 or go to the nearest emergency room immediately.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default BookAppointment;
