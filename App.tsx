import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import IPOList from './components/IPOList';
import IPODetail from './components/IPODetail';
import GMPTracker from './components/GMPTracker';
import GMPDetail from './components/GMPDetail';
import Portfolio from './components/Portfolio';
import News from './components/News';
import CompareIPOs from './components/CompareIPOs';
import SubscriptionDetail from './components/SubscriptionDetail';
import AIChat from './components/AIChat';
import { Menu, Search, Bell, UserCircle } from 'lucide-react';

const App: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <Router>
      <div className="flex h-screen bg-[#F9F9F9] overflow-hidden text-s45-dark font-sans">
        <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

        <div className="flex-1 flex flex-col min-w-0 lg:ml-64 transition-all duration-300">
          {/* Top Navigation Bar */}
          <header className="flex items-center justify-between h-20 px-8 bg-white/80 backdrop-blur-md border-b border-s45-border z-10 sticky top-0">
            <div className="flex items-center">
              <button 
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 -ml-2 text-gray-500 hover:text-s45-dark"
              >
                <Menu size={24} />
              </button>
              
              {/* Search */}
              <div className="hidden md:flex items-center ml-6 px-4 py-2.5 bg-s45-offwhite rounded-xl w-72 border border-s45-border focus-within:border-s45-teal/50 focus-within:ring-2 focus-within:ring-s45-teal/10 transition-all">
                <Search size={18} className="text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Search Companies, Symbol..." 
                  className="bg-transparent border-none focus:outline-none text-sm ml-3 w-full text-s45-dark placeholder:text-gray-400"
                />
              </div>
            </div>

            <div className="flex items-center space-x-6">
              <button className="relative text-gray-400 hover:text-s45-teal transition-colors">
                <Bell size={22} />
                <span className="absolute top-0 right-0 h-2 w-2 bg-s45-red rounded-full ring-2 ring-white"></span>
              </button>
              <div className="flex items-center space-x-3 border-l border-s45-border pl-6 cursor-pointer group">
                 <div className="h-9 w-9 bg-s45-teal/10 rounded-full flex items-center justify-center text-s45-teal">
                    <UserCircle size={24} />
                 </div>
                 <div className="hidden sm:block">
                    <p className="text-sm font-semibold text-s45-dark group-hover:text-s45-teal transition-colors">Amit Kumar</p>
                    <p className="text-[10px] text-gray-400 uppercase tracking-wider font-medium">Pro Member</p>
                 </div>
              </div>
            </div>
          </header>

          {/* Main Content Area */}
          <main className="flex-1 overflow-auto p-6 md:p-8 scroll-smooth">
            <div className="max-w-7xl mx-auto pb-20">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/ipos" element={<IPOList />} />
                <Route path="/ipo/:id" element={<IPODetail />} />
                <Route path="/subscription/:id" element={<SubscriptionDetail />} />
                <Route path="/compare" element={<CompareIPOs />} />
                <Route path="/gmp" element={<GMPTracker />} />
                <Route path="/gmp/:id" element={<GMPDetail />} />
                <Route path="/portfolio" element={<Portfolio />} />
                <Route path="/news" element={<News />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </div>
          </main>
        </div>

        {/* Global AI Chat Widget */}
        <AIChat />
      </div>
    </Router>
  );
};

export default App;
