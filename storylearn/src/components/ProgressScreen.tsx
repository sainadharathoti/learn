import React, { useState } from 'react';
import {
  Flame,
  BookOpen,
  Award,
  Clock,
  Zap,
  FlaskConical,
  Lock,
  ArrowRight,
  TrendingUp,
  Share2,
  Calendar
} from 'lucide-react';
import { UserStats, Badge, Story } from '../types';

interface ProgressScreenProps {
  userStats: UserStats;
  badges: Badge[];
  recommendedStories: Story[];
  onSelectStory: (story: Story) => void;
  onViewAllBadges: () => void;
}

export const ProgressScreen: React.FC<ProgressScreenProps> = ({
  userStats,
  badges,
  recommendedStories,
  onSelectStory,
  onViewAllBadges
}) => {
  const [hoveredDay, setHoveredDay] = useState<string | null>(null);

  const getBadgeIcon = (iconName: string) => {
    switch (iconName) {
      case 'bolt':
        return <Zap className="w-8 h-8 text-[#006c49] fill-[#006c49]/20" />;
      case 'science':
        return <FlaskConical className="w-8 h-8 text-[#825100]" />;
      case 'menu_book':
        return <BookOpen className="w-8 h-8 text-[#4648d4]" />;
      default:
        return <Award className="w-8 h-8 text-[#4648d4]" />;
    }
  };

  return (
    <div className="max-w-xl mx-auto px-4 pt-2 pb-28 flex flex-col gap-6">
      {/* Welcome & Streak Header */}
      <section className="flex justify-between items-end">
        <div>
          <p className="text-[14px] text-[#464554]">Welcome back,</p>
          <h1 className="font-headline text-[26px] sm:text-[28px] font-bold text-[#191c1e] mt-0.5">
            Explorer!
          </h1>
        </div>

        <div className="bg-[#ffddb8]/60 border border-[#ffb95f]/60 px-4 py-2 rounded-full flex items-center gap-1.5 shadow-sm hover:scale-105 transition-transform cursor-pointer">
          <span className="text-[#825100] text-[13px] font-bold flex items-center gap-1">
            🔥 {userStats.streakDays} Day Streak
          </span>
        </div>
      </section>

      {/* Stats Bento Grid */}
      <section className="grid grid-cols-2 gap-3">
        {/* Stories Completed */}
        <div className="bg-white rounded-2xl p-4 soft-shadow lift-hover flex flex-col justify-between aspect-square border border-[#e0e3e5]/70">
          <div className="w-10 h-10 rounded-full bg-[#6063ee]/15 text-[#4648d4] flex items-center justify-center mb-3">
            <BookOpen className="w-5 h-5 stroke-[2.2]" />
          </div>
          <div>
            <h3 className="font-headline text-[24px] font-extrabold text-[#191c1e] leading-none">
              {userStats.storiesCompleted}
            </h3>
            <p className="text-[12px] font-bold text-[#767586] mt-1.5">
              Stories Completed
            </p>
          </div>
        </div>

        {/* Avg Score */}
        <div className="bg-white rounded-2xl p-4 soft-shadow lift-hover flex flex-col justify-between aspect-square border border-[#e0e3e5]/70">
          <div className="w-10 h-10 rounded-full bg-[#6cf8bb]/30 text-[#006c49] flex items-center justify-center mb-3">
            <Award className="w-5 h-5 stroke-[2.2]" />
          </div>
          <div>
            <h3 className="font-headline text-[24px] font-extrabold text-[#191c1e] leading-none">
              {userStats.avgScore}%
            </h3>
            <p className="text-[12px] font-bold text-[#767586] mt-1.5">
              Avg Score
            </p>
          </div>
        </div>

        {/* Learning Time (Full Width) */}
        <div className="col-span-2 bg-gradient-to-r from-[#4648d4] to-[#6063ee] rounded-2xl p-4 sm:p-5 soft-shadow lift-hover text-white flex items-center justify-between shadow-[0px_10px_25px_rgba(70,72,212,0.25)]">
          <div>
            <h3 className="font-headline text-[24px] sm:text-[26px] font-extrabold leading-tight">
              {userStats.learningTimeHours} hrs
            </h3>
            <p className="text-[12px] font-medium text-white/90 mt-0.5">
              Learning Time
            </p>
          </div>
          <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
            <Clock className="w-6 h-6 text-white" />
          </div>
        </div>
      </section>

      {/* Your Badges Section */}
      <section className="flex flex-col gap-3">
        <div className="flex justify-between items-center">
          <h2 className="font-headline text-[20px] font-bold text-[#191c1e]">
            Your Badges
          </h2>
          <button
            onClick={onViewAllBadges}
            className="text-[13px] font-bold text-[#4648d4] hover:underline cursor-pointer"
          >
            View All
          </button>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar snap-x">
          {badges.map((badge) => {
            const isUnlocked = badge.unlocked;
            let bgColor = 'bg-[#eceef0]';
            if (isUnlocked) {
              if (badge.colorTheme === 'secondary') bgColor = 'bg-[#6cf8bb]/25 border-emerald-300';
              else if (badge.colorTheme === 'tertiary') bgColor = 'bg-[#ffddb8]/50 border-amber-300';
              else if (badge.colorTheme === 'primary') bgColor = 'bg-[#6063ee]/20 border-indigo-300';
            }

            return (
              <div
                key={badge.id}
                className={`snap-center flex-shrink-0 flex flex-col items-center gap-2 w-[100px] ${
                  !isUnlocked ? 'opacity-50 grayscale' : ''
                }`}
              >
                <div
                  className={`w-20 h-20 rounded-full ${bgColor} flex items-center justify-center border-4 border-white soft-shadow hover:scale-105 transition-transform`}
                  title={badge.description}
                >
                  {isUnlocked ? (
                    getBadgeIcon(badge.icon)
                  ) : (
                    <Lock className="w-8 h-8 text-[#767586]" />
                  )}
                </div>
                <span className="text-[12px] font-bold text-center text-[#191c1e] line-clamp-1">
                  {badge.title}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Weekly Progress Bar Chart */}
      <section className="bg-white rounded-2xl p-5 soft-shadow border border-[#e0e3e5]/70 flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <h2 className="text-[12px] font-bold text-[#767586] uppercase tracking-wider">
            WEEKLY PROGRESS
          </h2>
          <span className="text-[11px] font-semibold text-[#4648d4] bg-[#e1e0ff] px-2 py-0.5 rounded">
            +18% vs last week
          </span>
        </div>

        <div className="flex items-end justify-between h-[120px] px-2 pt-4">
          {userStats.weeklyProgress.map((item, idx) => {
            const isToday = item.isToday;
            const isHovered = hoveredDay === item.day + idx;

            return (
              <div
                key={idx}
                onMouseEnter={() => setHoveredDay(item.day + idx)}
                onMouseLeave={() => setHoveredDay(null)}
                className="flex flex-col items-center gap-2 w-1/8 flex-1 cursor-pointer group"
              >
                <div className="w-full flex justify-center h-full items-end relative">
                  {/* Tooltip */}
                  {(isToday || isHovered) && (
                    <div className="absolute bottom-full mb-1.5 bg-[#191c1e] text-white text-[10px] font-bold py-0.5 px-2 rounded-md shadow-md pointer-events-none whitespace-nowrap z-10">
                      {item.percent}%
                    </div>
                  )}

                  <div
                    className={`w-3.5 sm:w-4 rounded-t-full transition-all duration-300 ${
                      isToday
                        ? 'bg-[#4648d4] shadow-[0_0_12px_rgba(70,72,212,0.45)]'
                        : 'bg-[#6063ee]/25 group-hover:bg-[#6063ee]/50'
                    }`}
                    style={{ height: `${item.percent}%` }}
                  />
                </div>
                <span
                  className={`text-[12px] ${
                    isToday ? 'font-bold text-[#4648d4]' : 'font-medium text-[#767586]'
                  }`}
                >
                  {item.day}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Recommended for You Section */}
      <section className="flex flex-col gap-3">
        <div className="flex justify-between items-center">
          <h2 className="font-headline text-[20px] font-bold text-[#191c1e]">
            Recommended for You
          </h2>
        </div>

        <div className="flex flex-col gap-3">
          {recommendedStories.map((story) => (
            <div
              key={story.id}
              onClick={() => onSelectStory(story)}
              className="bg-white rounded-2xl overflow-hidden soft-shadow lift-hover border border-[#e0e3e5]/70 cursor-pointer group"
            >
              <div
                className="w-full h-[140px] bg-cover bg-center relative"
                style={{ backgroundImage: `url('${story.coverImage}')` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </div>

              <div className="p-4">
                <div className="flex justify-between items-start mb-1.5">
                  <span className="bg-[#ffddb8]/60 text-[#825100] text-[11px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                    {story.category}
                  </span>
                  <span className="text-[12px] font-semibold text-[#767586] flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {story.durationMinutes} min
                  </span>
                </div>

                <h3 className="font-headline text-[17px] font-bold text-[#191c1e] mb-1 group-hover:text-[#4648d4] transition-colors leading-snug">
                  {story.title}
                </h3>
                <p className="text-[13px] text-[#464554] line-clamp-2">
                  {story.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
