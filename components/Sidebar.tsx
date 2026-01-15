import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Newspaper, 
  TrendingUp, 
  PieChart, 
  Settings,
  X,
  BrainCircuit,
  Radio,
  Scale
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, setIsOpen }) => {
  const links = [
    { name: 'Dashboard', to: '/', icon: <LayoutDashboard size={20} /> },
    { name: 'IPO Discovery', to: '/ipos', icon: <Newspaper size={20} /> },
    { name: 'Compare IPOs', to: '/compare', icon: <Scale size={20} /> },
    { name: 'GMP Tracker', to: '/gmp', icon: <TrendingUp size={20} /> },
    { name: 'Portfolio', to: '/portfolio', icon: <PieChart size={20} /> },
    { name: 'News & Insights', to: '/news', icon: <Radio size={20} /> },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      <div 
        className={`fixed inset-0 z-20 bg-s45-dark/80 backdrop-blur-sm transition-opacity lg:hidden ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setIsOpen(false)}
      />

      {/* Sidebar */}
      <div className={`fixed top-0 left-0 z-30 h-full w-64 transform bg-s45-dark text-white transition-transform duration-300 ease-in-out lg:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'} flex flex-col shadow-xl`}>
        {/* Logo Area */}
        <div className="flex h-20 items-center justify-between px-6 border-b border-s45-teal/20">
          <div className="flex items-center space-x-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-s45-teal to-s45-dark flex items-center justify-center border border-s45-accent/20">
              <BrainCircuit className="text-s45-accent" size={24} />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-white font-serif">S45.AI</span>
              <p className="text-[10px] text-s45-accent/80 uppercase tracking-wider font-medium">IPO Intelligence</p>
            </div>
          </div>
          <button onClick={() => setIsOpen(false)} className="lg:hidden text-gray-400 hover:text-white">
            <X size={24} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 mt-8 px-4 space-y-2">
          {links.map((link) => (
            <NavLink
              key={link.name}
              to={link.to}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group ${
                  isActive
                    ? 'bg-s45-teal text-white shadow-lg shadow-s45-teal/20 border border-s45-accent/20'
                    : 'text-gray-400 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              <span className={({ isActive }) => isActive ? 'text-s45-accent' : 'text-gray-500 group-hover:text-white'}>
                {link.icon}
              </span>
              <span>{link.name}</span>
            </NavLink>
          ))}
        </nav>

        {/* User / Footer */}
        <div className="p-4 border-t border-s45-teal/20 bg-s45-navy">
            <div className="flex items-center space-x-3 px-3 py-2 text-gray-400 hover:text-white cursor-pointer transition-colors rounded-lg hover:bg-white/5">
                <Settings size={20} />
                <span className="text-sm font-medium">Platform Settings</span>
            </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
