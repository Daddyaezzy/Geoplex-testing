import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, Briefcase, Activity, Truck, Wrench, 
  ShieldAlert, DollarSign, Users, ShoppingCart, 
  Search, Bell, Zap, Settings, ChevronDown, Menu, X,
  Sun, Moon
} from 'lucide-react';
import { motion } from 'framer-motion';

interface ShellProps {
  children: React.ReactNode;
}

const Shell: React.FC<ShellProps> = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const location = useLocation();

  useEffect(() => {
    // Check initial document class or local storage could be added here
    if (document.documentElement.classList.contains('dark')) {
      setIsDarkMode(true);
    } else {
      setIsDarkMode(false);
    }
  }, []);

  const toggleTheme = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    if (newMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const navItems = [
    { name: 'Mission Control', path: '/', icon: LayoutDashboard },
    { name: 'Commercial', path: '/commercial', icon: Briefcase },
    { name: 'Job Cycle', path: '/jobs', icon: Activity },
    { name: 'Assets', path: '/assets', icon: Wrench },
    { name: 'HSE', path: '/hse', icon: ShieldAlert },
    { name: 'HR & Crew', path: '/hr', icon: Users },
    { name: 'Field Ops', path: '/ops', icon: Truck },
    { name: 'Finance', path: '/finance', icon: DollarSign },
    { name: 'Procurement', path: '/procurement', icon: ShoppingCart },
  ];

  return (
    <div className="flex h-screen bg-void text-secondary font-sans overflow-hidden transition-colors duration-300">
      {/* Mobile Menu Toggle */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 bg-surface rounded-md border border-border text-primary">
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar - Command Rail */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-40 w-64 bg-void border-r border-border flex flex-col transform transition-transform duration-300 ease-in-out
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Logo */}
        <div className="h-16 flex items-center px-6 border-b border-border">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold tracking-widest text-primary">GEOPLEX</span>
            <span className="px-1.5 py-0.5 rounded bg-neon-green/20 text-neon-green text-[10px] font-bold border border-neon-green/30">WORK OS</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group
                  ${isActive ? 'bg-surface text-primary border border-border shadow-lg shadow-black/5 dark:shadow-black/20' : 'text-tertiary hover:text-primary hover:bg-hover'}
                `}
              >
                <Icon size={18} className={isActive ? 'text-neon-blue' : 'group-hover:text-neon-blue transition-colors'} />
                <span className="font-medium text-sm">{item.name}</span>
                {isActive && <motion.div layoutId="active-pill" className="ml-auto w-1.5 h-1.5 rounded-full bg-neon-blue" />}
              </NavLink>
            );
          })}
        </nav>

        {/* Bottom Actions */}
        <div className="p-4 border-t border-border space-y-2">
           {/* Theme Toggle */}
           <button 
             onClick={toggleTheme}
             className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-secondary hover:text-primary hover:bg-hover transition-colors"
           >
             {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
             <span className="font-medium text-sm">{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>
           </button>

          <div className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-hover cursor-pointer transition-colors">
            <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-neon-blue to-neon-purple flex items-center justify-center text-white text-xs font-bold shadow-md">
              JS
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-medium text-primary truncate">John Smith</p>
              <p className="text-xs text-tertiary truncate">Lead Architect</p>
            </div>
            <Settings size={16} className="text-tertiary" />
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        {/* Topbar - HUD */}
        <header className="h-16 bg-void/80 backdrop-blur-md border-b border-border flex items-center justify-between px-6 z-30 sticky top-0 transition-colors duration-300">
          {/* Search */}
          <div className="hidden md:flex items-center w-96 bg-surface rounded-lg border border-border px-3 py-1.5 focus-within:border-neon-blue transition-colors">
            <Search size={16} className="text-tertiary mr-2" />
            <input 
              type="text" 
              placeholder="Type / to search jobs, assets, or people..." 
              className="bg-transparent border-none outline-none text-sm text-primary w-[80%] placeholder-tertiary"
            />
          </div>

          <div className="flex items-center gap-4 ml-auto">
            {/* Workspace Switcher */}
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border hover:bg-surface cursor-pointer transition-colors">
              <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse"></span>
              <span className="text-sm font-medium text-secondary">Geoplex Nigeria</span>
              <ChevronDown size={14} className="text-tertiary" />
            </div>

            {/* Quick Actions */}
            <button className="p-2 rounded-lg hover:bg-surface text-tertiary hover:text-neon-orange transition-colors">
              <Zap size={20} />
            </button>

            {/* Notifications */}
            <button className="p-2 rounded-lg hover:bg-surface text-tertiary hover:text-primary transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-neon-red rounded-full ring-2 ring-void"></span>
            </button>
          </div>
        </header>

        {/* Route Content */}
        <div className="flex-1 overflow-y-auto p-6 scroll-smooth">
          <div className="max-w-7xl mx-auto space-y-6">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Shell;