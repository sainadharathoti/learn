import React from 'react';
import { Award, Zap, FlaskConical, BookOpen, Lock, X, CheckCircle2 } from 'lucide-react';
import { Badge } from '../types';

interface BadgeModalProps {
  isOpen: boolean;
  onClose: () => void;
  badges: Badge[];
}

export const BadgeModal: React.FC<BadgeModalProps> = ({
  isOpen,
  onClose,
  badges
}) => {
  if (!isOpen) return null;

  const getBadgeIcon = (iconName: string) => {
    switch (iconName) {
      case 'bolt':
        return <Zap className="w-6 h-6 text-[#006c49]" />;
      case 'science':
        return <FlaskConical className="w-6 h-6 text-[#825100]" />;
      case 'menu_book':
        return <BookOpen className="w-6 h-6 text-[#4648d4]" />;
      default:
        return <Award className="w-6 h-6 text-[#4648d4]" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl flex flex-col gap-4 max-h-[85vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b pb-3">
          <div className="flex items-center gap-2">
            <Award className="w-6 h-6 text-[#4648d4]" />
            <h3 className="font-headline text-[18px] font-bold text-[#191c1e]">
              Your Achievements & Badges
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex flex-col gap-3">
          {badges.map((badge) => {
            const isUnlocked = badge.unlocked;

            return (
              <div
                key={badge.id}
                className={`p-3.5 rounded-2xl border flex items-center gap-3.5 transition-all ${
                  isUnlocked
                    ? 'bg-[#f7f9fb] border-[#e0e3e5]'
                    : 'bg-[#eceef0]/50 border-dashed border-[#c7c4d7] opacity-60'
                }`}
              >
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${
                    isUnlocked
                      ? badge.colorTheme === 'secondary'
                        ? 'bg-[#6cf8bb]/30'
                        : badge.colorTheme === 'tertiary'
                        ? 'bg-[#ffddb8]/60'
                        : 'bg-[#6063ee]/20'
                      : 'bg-[#e0e3e5]'
                  }`}
                >
                  {isUnlocked ? getBadgeIcon(badge.icon) : <Lock className="w-6 h-6 text-[#767586]" />}
                </div>

                <div className="flex flex-col flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="text-[14px] font-bold text-[#191c1e]">
                      {badge.title}
                    </h4>
                    {isUnlocked && (
                      <span className="text-[11px] font-semibold text-[#006c49] bg-[#6cf8bb]/40 px-2 py-0.5 rounded-full flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Unlocked
                      </span>
                    )}
                  </div>
                  <p className="text-[12px] text-[#464554] mt-0.5 leading-relaxed">
                    {badge.description}
                  </p>
                  {badge.unlockedAt && (
                    <span className="text-[10px] text-[#767586] font-medium mt-1">
                      Earned {badge.unlockedAt}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <button
          onClick={onClose}
          className="w-full py-3 bg-[#4648d4] text-white font-bold text-[14px] rounded-xl hover:bg-[#3638b2] transition-colors"
        >
          Keep Learning
        </button>
      </div>
    </div>
  );
};
