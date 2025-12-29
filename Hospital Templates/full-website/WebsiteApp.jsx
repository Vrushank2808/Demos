
import React from 'react';
import { Routes, Route, Link, NavLink } from 'react-router-dom';
import { Button, Card, Input } from '../shared/ui.jsx';

const NavItem = ({ to, children }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `px-4 py-2 text-sm font-medium transition-colors ${
        isActive ? 'text-medical-600 border-b-2 border-medical-600' : 'text-gray-600 hover:text-medical-600'
      }`
    }
  >
    {children}
  </NavLink>
);

const Home = () => (
  <div className="space-y-20 pb-20">
    {/* Hero */}
    <div className="relative h-[600px] flex items-center justify-center">
      <img 
        src="https://picsum.photos/seed/clinic/1600/900" 
        className="absolute inset-0 w-full h-full object-cover brightness-[0.4]"
        alt="Clinic"
      />
      <div className="relative z-10 text-center text-white px-6">
        <h1 className="text-5xl md:text-7xl font-bold mb-6">Advanced Medical Solutions</h1>
        <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto opacity-90">Providing excellence in specialized healthcare for over 25 years.</p>
        <div className="flex justify-center gap-4">
          <Button className="h-14 px-10">Our Services</Button>
          <Button variant="outline" className="h-14 px-10 border-white text-white hover:bg-white hover:text-medical-900">Meet the Team</Button>
        </div>
      </div>
    </div>

    {/* Services Overview */}
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
        <div>
          <span className="text-medical-600 font-bold tracking-widest uppercase text-sm">Expertise</span>
          <h2 className="text-4xl font-bold text-gray-900 mt-2">Specialized Medical Services</h2>
        </div>
        <Link to="/website/services" className="text-medical-600 font-semibold hover:underline">View all services →</Link>
      </div>
      <div className="grid md:grid-cols-4 gap-6">
        {['Cardiology', 'Neurology', 'Pediatrics', 'Oncology'].map((s) => (
          <Card key={s} className="group hover:-translate-y-2 transition-transform cursor-pointer">
            <img src={`https://picsum.photos/seed/${s}/400/300`} className="w-full h-48 object-cover" />
            <div className="p-6">
              <h3 className="text-lg font-bold mb-2 group-hover:text-medical-600 transition-colors">{s} Department</h3>
              <p className="text-sm text-gray-500">Comprehensive diagnostic and treatment services for {s.toLowerCase()} patients.</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  </div>
);

const Services = () => (
  <div className="max-w-7xl mx-auto px-6 py-16">
    <h1 className="text-4xl font-bold mb-12">Our Specialized Care</h1>
    <div className="grid md:grid-cols-2 gap-8">
      {[1, 2, 3, 4, 5, 6].map(i => (
        <div key={i} className="flex gap-6 p-6 bg-white rounded-xl shadow-sm border border-gray-100 items-start">
          <div className="w-16 h-16 bg-medical-50 rounded-lg flex-shrink-0 flex items-center justify-center text-medical-600">
             <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-2">Service Package {i}</h3>
            <p className="text-gray-600 mb-4 text-sm leading-relaxed">
              Detailed description of our clinical service and what it includes for the patient. High quality medical standards guaranteed.
            </p>
            <Button variant="secondary" className="text-sm">Learn More</Button>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const Booking = () => (
  <div className="max-w-3xl mx-auto px-6 py-16">
    <Card className="p-8">
      <h1 className="text-3xl font-bold mb-2">Request an Appointment</h1>
      <p className="text-gray-500 mb-8">Fill out the form below and our staff will contact you to confirm.</p>
      <form className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <Input label="Full Name" placeholder="John Doe" />
          <Input label="Email Address" type="email" placeholder="john@example.com" />
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          <Input label="Phone Number" placeholder="+1 (555) 000-0000" />
          <Input label="Preferred Date" type="date" />
        </div>
        <div>
          <label className="text-sm font-medium text-gray-700 mb-1.5 block">Select Department</label>
          <select className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-medical-500 outline-none">
            <option>General Consultation</option>
            <option>Cardiology</option>
            <option>Pediatrics</option>
            <option>Neurology</option>
          </select>
        </div>
        <div className="pt-4">
          <Button className="w-full h-12">Submit Booking Request</Button>
        </div>
      </form>
    </Card>
  </div>
);

export default function WebsiteApp() {
  return (
    <div className="bg-white min-h-screen">
      {/* Clinic Header */}
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link to="/website" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-medical-600 rounded-full flex items-center justify-center text-white font-bold">HC</div>
            <span className="text-2xl font-bold text-gray-900">HealthCore Clinic</span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-2">
            <NavItem to="/website">Home</NavItem>
            <NavItem to="/website/services">Services</NavItem>
            <NavItem to="/website/doctors">Doctors</NavItem>
            <NavItem to="/website/blog">News</NavItem>
            <div className="w-px h-6 bg-gray-200 mx-4" />
            <Link to="/website/booking">
              <Button>Book Appointment</Button>
            </Link>
          </nav>

          <button className="md:hidden p-2 text-gray-600">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
          </button>
        </div>
      </header>

      <main>
        <Routes>
          <Route index element={<Home />} />
          <Route path="services" element={<Services />} />
          <Route path="booking" element={<Booking />} />
          <Route path="doctors" element={<div className="p-20 text-center">Doctors list coming soon.</div>} />
          <Route path="blog" element={<div className="p-20 text-center">Health news and updates.</div>} />
        </Routes>
      </main>

      <footer className="bg-gray-50 border-t pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-2">
              <h3 className="text-xl font-bold mb-4">HealthCore Enterprise</h3>
              <p className="text-gray-500 max-w-sm">We provide high-quality medical services using cutting-edge technology and a team of dedicated healthcare professionals.</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Clinic Hours</h4>
              <p className="text-sm text-gray-600">Mon - Fri: 8:00 AM - 8:00 PM</p>
              <p className="text-sm text-gray-600">Sat: 9:00 AM - 5:00 PM</p>
              <p className="text-sm text-gray-600">Sun: Closed</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <p className="text-sm text-gray-600">123 Medical Plaza, Health City</p>
              <p className="text-sm text-gray-600">+1 (555) 000-HELP</p>
              <p className="text-sm text-gray-600">contact@healthcore.com</p>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center border-t pt-10 text-xs text-gray-400">
            <p>© 2024 HealthCore Clinic. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
              <a href="#">Patient Rights</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
