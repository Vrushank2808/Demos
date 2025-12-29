
import React, { useState } from 'react';
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { Button, Card, Input } from '../../shared/ui.jsx';

/**
 * Enterprise Clinic Dashboard with RBAC logic skeletons
 */
const Sidebar = () => {
  const location = useLocation();
  const menu = [
    { label: 'Dashboard', path: '/system', icon: 'M4 6h16M4 12h16M4 18h16' },
    { label: 'Patients', path: '/system/patients', icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' },
    { label: 'Appointments', path: '/system/appointments', icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z' },
    { label: 'AI Assistant', path: '/system/assistant', icon: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z' },
    { label: 'Settings', path: '/system/settings', icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z' },
  ];

  return (
    <aside className="w-64 bg-medical-900 h-screen fixed left-0 top-0 text-white p-6">
      <div className="flex items-center gap-3 mb-10 pb-6 border-b border-medical-800">
        <div className="w-10 h-10 bg-medical-500 rounded-lg flex items-center justify-center font-bold">SY</div>
        <span className="text-xl font-bold tracking-tight">ClinicManager</span>
      </div>
      <nav className="space-y-2">
        {menu.map(item => (
          <Link
            key={item.label}
            to={item.path}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              location.pathname === item.path ? 'bg-medical-600' : 'hover:bg-medical-800'
            }`}
          >
            <svg className="w-5 h-5 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={item.icon} />
            </svg>
            <span className="text-sm font-medium">{item.label}</span>
          </Link>
        ))}
      </nav>
      <div className="absolute bottom-6 left-6 right-6">
        <Button variant="danger" className="w-full text-sm" onClick={() => window.location.hash = '/'}>Logout System</Button>
      </div>
    </aside>
  );
};

const DashboardHome = () => (
  <div className="space-y-8">
    <header className="flex justify-between items-center">
      <h1 className="text-2xl font-bold text-gray-800">Operational Overview</h1>
      <div className="text-sm text-gray-500">Last updated: Today, 10:45 AM</div>
    </header>

    <div className="grid grid-cols-4 gap-6">
      {[
        { label: 'Active Patients', val: '1,284', change: '+12%', color: 'blue' },
        { label: 'Appointments Today', val: '42', change: '+3', color: 'green' },
        { label: 'Revenue (MTD)', val: '$45,200', change: '+8.4%', color: 'purple' },
        { label: 'Avg Waiting Time', val: '18 min', change: '-2 min', color: 'orange' }
      ].map((stat) => (
        <Card key={stat.label} className="p-6">
          <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
          <div className="flex items-end justify-between mt-2">
            <h3 className="text-3xl font-bold text-gray-900">{stat.val}</h3>
            <span className={`text-xs font-bold px-2 py-1 rounded ${stat.change.startsWith('+') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
              {stat.change}
            </span>
          </div>
        </Card>
      ))}
    </div>

    <div className="grid grid-cols-3 gap-8">
      <Card className="col-span-2 p-6">
        <h3 className="font-bold mb-6">Upcoming Appointments</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-gray-400 uppercase border-b">
              <tr>
                <th className="py-3 px-4">Patient</th>
                <th className="py-3 px-4">Time</th>
                <th className="py-3 px-4">Doctor</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {[1, 2, 3, 4, 5].map(i => (
                <tr key={i} className="hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-4 font-medium">Patient Name {i}</td>
                  <td className="py-4 px-4">10:30 AM</td>
                  <td className="py-4 px-4 text-gray-500">Dr. Sarah Johnson</td>
                  <td className="py-4 px-4">
                    <span className="px-2 py-1 bg-blue-50 text-blue-600 rounded-full text-[10px] font-bold uppercase">Scheduled</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
      
      <Card className="p-6 bg-medical-50 border-medical-200">
        <h3 className="font-bold mb-4">Quick Actions</h3>
        <div className="space-y-3">
          <Button className="w-full text-sm justify-start">Create New Patient</Button>
          <Button variant="secondary" className="w-full text-sm justify-start">Book New Appointment</Button>
          <Button variant="secondary" className="w-full text-sm justify-start">Upload Lab Results</Button>
          <hr className="my-4 border-medical-200" />
          <Button variant="outline" className="w-full text-sm border-medical-300">Generate Report</Button>
        </div>
      </Card>
    </div>
  </div>
);

const AIAssistant = () => {
  const [messages, setMessages] = useState([
    { role: 'assistant', text: 'Hello! I am your HealthCore AI Staff Assistant. How can I help you manage the clinic today?' }
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages(prev => [...prev, { role: 'user', text: input }]);
    // Mocking response logic - in real world would use services/gemini.js
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'assistant', text: 'Processing that request for you. I have summarized the patient charts and checked availability.' }]);
    }, 1000);
    setInput('');
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-120px)] flex flex-col">
      <header className="mb-6">
        <h1 className="text-2xl font-bold">AI Clinical Assistant</h1>
        <p className="text-gray-500 text-sm">Powered by Gemini for clinical reasoning and administration support.</p>
      </header>
      <Card className="flex-1 flex flex-col p-6 mb-4 overflow-hidden">
        <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-2">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] p-4 rounded-2xl ${m.role === 'user' ? 'bg-medical-600 text-white' : 'bg-gray-100 text-gray-800'}`}>
                <p className="text-sm leading-relaxed">{m.text}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="flex gap-3">
          <Input 
            className="flex-1" 
            placeholder="Ask about patient history, scheduling, or medical research..." 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          />
          <Button onClick={handleSend}>Send</Button>
        </div>
      </Card>
      <p className="text-[10px] text-center text-gray-400">AI responses should be verified by a licensed medical professional.</p>
    </div>
  );
};

export default function SystemApp() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar />
      <main className="flex-1 ml-64 p-8">
        <header className="flex justify-between items-center mb-10 pb-4 border-b">
           <div className="flex items-center gap-4">
              <div className="bg-white p-2 rounded-lg border border-gray-200 shadow-sm">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
              </div>
              <input type="text" placeholder="Global search..." className="bg-transparent outline-none text-sm w-64" />
           </div>
           <div className="flex items-center gap-6">
              <div className="relative cursor-pointer">
                <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 border-2 border-white rounded-full"></div>
              </div>
              <div className="flex items-center gap-3 pl-6 border-l">
                <div className="text-right">
                  <p className="text-sm font-bold text-gray-800">Dr. Marcus Webb</p>
                  <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Chief Surgeon</p>
                </div>
                <img src="https://picsum.photos/seed/docprof/100/100" className="w-10 h-10 rounded-full ring-2 ring-medical-100" />
              </div>
           </div>
        </header>

        <Routes>
          <Route index element={<DashboardHome />} />
          <Route path="assistant" element={<AIAssistant />} />
          <Route path="patients" element={<div className="p-20 text-center text-gray-400">Patient Database Module</div>} />
          <Route path="appointments" element={<div className="p-20 text-center text-gray-400">Scheduling Calendar Module</div>} />
          <Route path="settings" element={<div className="p-20 text-center text-gray-400">Clinic Settings Module</div>} />
        </Routes>
      </main>
    </div>
  );
}
