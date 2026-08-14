import React from 'react';
import { Home, Search, PlusCircle, BookOpen, LineChart } from 'lucide-react';
import { ActiveTab } from '../types';

interface BottomNavBarProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
  hasActiveLearning?: boolean;
}

export const BottomNavBar: React.FC<BottomNavBarProps> = ({
  activeTab,
  onTabChange,
  hasActiveLearning = true
}) => {
  const tabs = [
    { id: 'home' as ActiveTab, label: 'Home', icon: Home },
    { id: 'explore' as ActiveTab, label: 'Explore', icon: Search },
    { id: 'create' as ActiveTab, label: 'Create', icon: PlusCircle, isCenter: true },
    { id: 'learning' as ActiveTab, label: 'Learning', icon: BookOpen, badge: hasActiveLearning },
    { id: 'progress' as ActiveTab, label: 'Progress', icon: LineChart }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-[#f7f9fb]/95 backdrop-blur-lg border-t border-[#e0e3e5] shadow-[0px_-6px_25px_rgba(0,0,0,0.04)] py-2 px-3 flex justify-around items-center max-w-lg mx-auto md:max-w-xl md:rounded-t-2xl">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex flex-col items-center justify-center transition-all duration-200 relative px-3 py-1 rounded-2xl ${
              isActive
                ? 'bg-[#6063ee] text-white shadow-[0px_4px_12px_rgba(96,99,238,0.35)] scale-105'
                : 'text-[#464554] hover:text-[#191c1e] hover:bg-[#eceef0]'
            }`}
          >
            <div className="relative">
              <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
              {tab.badge && !isActive && (
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#4648d4] rounded-full ring-2 ring-white" />
              )}
            </div>
            <span
              className={`text-[11px] mt-0.5 tracking-tight ${
                isActive ? 'font-bold' : 'font-medium'
              }`}
            >
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
