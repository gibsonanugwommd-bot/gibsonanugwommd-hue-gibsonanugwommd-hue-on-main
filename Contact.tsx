
import React from 'react';

const Contact: React.FC = () => {
  return (
    <section className="py-20 bg-brand-light">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-brand-dark">Contact Us</h2>
            <p className="mt-4 text-lg text-brand-gray">
              We are currently preparing for our launch. For general inquiries, please reach out via the form or email below.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             <div className="bg-white p-8 rounded-xl shadow-md border border-gray-200">
                <h3 className="text-2xl font-bold text-brand-blue mb-6">General Inquiry</h3>
                <form className="space-y-4">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-brand-gray mb-1">Full Name</label>
                        <input type="text" id="name" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-brand-gold focus:border-brand-gold bg-white" placeholder="Your Name" />
                    </div>
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-brand-gray mb-1">Email Address</label>
                        <input type="email" id="email" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-brand-gold focus:border-brand-gold bg-white" placeholder="you@example.com" />
                    </div>
                    <div>
                        <label htmlFor="message" className="block text-sm font-medium text-brand-gray mb-1">Message</label>
                        <textarea id="message" rows={4} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-brand-gold focus:border-brand-gold bg-white" placeholder="How can we help you?"></textarea>
                    </div>
                    <button type="button" className="w-full bg-brand-blue text-white font-bold py-3 px-4 rounded-lg hover:bg-brand-blue/90 transition-colors">
                        Send Message
                    </button>
                </form>
             </div>

             <div className="bg-brand-blue text-white p-8 rounded-xl shadow-md flex flex-col justify-between">
                <div>
                    <h3 className="text-2xl font-bold mb-6 text-white">Contact Information</h3>
                    <div className="space-y-6">
                        <div>
                            <h4 className="font-bold text-brand-gold uppercase text-sm tracking-wider">Communication</h4>
                            <p className="mt-1">Phone: (713) 555-0123</p>
                            <p>Fax: (713) 555-0124</p>
                        </div>
                        <div>
                            <h4 className="font-bold text-brand-gold uppercase text-sm tracking-wider">Email</h4>
                            <p className="mt-1">inquiry@goldstonepsychiatry.com</p>
                        </div>
                         <div>
                            <h4 className="font-bold text-brand-gold uppercase text-sm tracking-wider">Practice Status</h4>
                            <p className="mt-1">Launching Soon</p>
                            <p>Site Under Construction</p>
                        </div>
                    </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
