
import React from 'react';
import { Button } from '../shared/ui.jsx';

export default function LandingPage() {
  return (
    <div className="bg-white">
      {/* Navigation - Simple */}
      <nav className="flex items-center justify-between px-6 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-medical-600 rounded flex items-center justify-center text-white font-bold">H</div>
          <span className="text-xl font-bold text-gray-900 tracking-tight">HealthCore</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
          <a href="#features" className="hover:text-medical-600">Features</a>
          <a href="#about" className="hover:text-medical-600">Our Clinic</a>
          <a href="#contact" className="hover:text-medical-600">Contact</a>
        </div>
        <Button onClick={() => window.location.hash = '#/website'}>Book Now</Button>
      </nav>

      {/* Hero */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="relative z-10">
            <h1 className="text-6xl font-black text-gray-900 leading-tight mb-6">
              Compassionate Care, <br />
              <span className="text-medical-600 italic">Advanced Technology.</span>
            </h1>
            <p className="text-xl text-gray-600 mb-10 max-w-lg">
              Experience healthcare redefined. Our specialists provide personalized treatment plans using the latest medical breakthroughs.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button className="h-14 px-8 text-lg" onClick={() => window.location.hash = '#/website'}>Make an Appointment</Button>
              <Button variant="secondary" className="h-14 px-8 text-lg">View Services</Button>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -top-20 -right-20 w-96 h-96 bg-medical-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse"></div>
            <img 
              src="https://picsum.photos/seed/doctor1/800/600" 
              alt="Medical Professional" 
              className="relative z-10 rounded-2xl shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <div className="bg-gray-50 py-12 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-xs font-bold uppercase tracking-widest text-gray-400 mb-8">Trusted by leading medical associations</p>
          <div className="flex flex-wrap justify-center gap-12 opacity-50 grayscale">
            <div className="font-bold text-2xl">CLINIC_PLUS</div>
            <div className="font-bold text-2xl">MED_CORP</div>
            <div className="font-bold text-2xl">LIFE_HEALTH</div>
            <div className="font-bold text-2xl">GLOBAL_CARE</div>
          </div>
        </div>
      </div>

      {/* Features */}
      <section id="features" className="py-24 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose HealthCore?</h2>
          <p className="text-gray-600">The patient-first approach to modern medicine.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-12">
          {[
            { title: 'Expert Doctors', desc: 'World-class specialists with decades of combined experience across various fields.' },
            { title: 'Modern Facilities', desc: 'Equipped with the latest diagnostic and therapeutic technology available today.' },
            { title: '24/7 Support', desc: 'Urgent care and virtual consultations available whenever you need us.' }
          ].map((feat, i) => (
            <div key={i} className="text-center p-8 rounded-xl hover:bg-medical-50 transition-colors">
              <div className="w-16 h-16 bg-medical-600 text-white rounded-2xl flex items-center justify-center mx-auto mb-6 text-2xl font-bold">0{i+1}</div>
              <h3 className="text-xl font-bold mb-3">{feat.title}</h3>
              <p className="text-gray-600">{feat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-medical-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-medical-500 rounded flex items-center justify-center text-white font-bold">H</div>
              <span className="text-xl font-bold tracking-tight">HealthCore</span>
            </div>
            <p className="text-medical-200 max-w-sm">
              Providing enterprise-level medical excellence for families and individuals. Committed to your well-being.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3 text-medical-200">
              <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Services</a></li>
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Newsletter</h4>
            <div className="flex flex-col gap-3">
              <input type="email" placeholder="Email address" className="bg-medical-800 border-medical-700 p-3 rounded-lg text-sm" />
              <Button className="w-full">Subscribe</Button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
